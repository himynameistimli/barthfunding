// Looks up where each lab head works and writes src/data/lab-affiliations.json.
//
//   node scripts/lab-affiliations.mjs
//
// A lab head is the last-listed author of a paper in src/data/research.mjs. For
// each one this takes the affiliation PubMed records for them on their most
// recent paper that has one. PubMed only stored the first author's affiliation
// before about 2014, so when the lab head has none on any paper, the first
// author's affiliation on their newest paper is used instead and marked
// `via: "first author"`: usually the same institution, but not guaranteed.
//
// Re-run after adding papers. Sends no personal details to PubMed.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { PAPERS } from "../src/data/research.mjs";

const out = resolve(dirname(fileURLToPath(import.meta.url)), "../src/data/lab-affiliations.json");
const EFETCH = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi";
const sleep = ms => new Promise(r => setTimeout(r, ms));

const decode = s => s
  .replace(/<[^>]+>/g, "")
  .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'")
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
  .replace(/\s+/g, " ").trim();

async function fetchBatch(ids) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(EFETCH, {
        method: "POST",
        headers: { "User-Agent": "research-index-script/1.0", "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ db: "pubmed", retmode: "xml", id: ids.join(",") })
      });
      if (res.ok) return await res.text();
    } catch { /* retry */ }
    await sleep(2000 * (attempt + 1));
  }
  throw new Error(`efetch failed for ${ids.length} records`);
}

// pmid -> [{ name, affiliations }] in author order.
const authorsByPmid = new Map();
const pmids = PAPERS.map(p => p.pmid);
for (let i = 0; i < pmids.length; i += 150) {
  const xml = await fetchBatch(pmids.slice(i, i + 150));
  for (const art of xml.split("<PubmedArticle>").slice(1)) {
    const pmid = (art.match(/<PMID[^>]*>(\d+)<\/PMID>/) || [])[1];
    const list = (art.match(/<AuthorList[\s\S]*?<\/AuthorList>/) || [""])[0];
    const authors = [];
    for (const a of list.match(/<Author[\s>][\s\S]*?<\/Author>/g) || []) {
      const last = (a.match(/<LastName>([\s\S]*?)<\/LastName>/) || [])[1];
      const coll = (a.match(/<CollectiveName>([\s\S]*?)<\/CollectiveName>/) || [])[1];
      const init = (a.match(/<Initials>([\s\S]*?)<\/Initials>/) || [])[1] || "";
      const name = last ? `${decode(last)} ${decode(init)}`.trim() : coll ? decode(coll) : "";
      if (!name) continue;
      const affiliations = (a.match(/<Affiliation>[\s\S]*?<\/Affiliation>/g) || []).map(decode);
      authors.push({ name, affiliations });
    }
    if (pmid) authorsByPmid.set(pmid, authors);
  }
  await sleep(400);
}

// Reduce "Department of X, Y University School of Medicine, City, Country. a@b.c"
// to the institution: the comma-separated part that names a university or hospital.
const RANK = [
  [/universit|hospital|h[oô]pital|klinik|clinic|medical cent(er|re)|ospedale|children's|\bmit\b|polytechnic|\beth\b/i, 3],
  [/institut|college|academy|national|school of medicine|faculty of medicine|\bnih\b|\binserm\b|\bcnrs\b|laborator/i, 2],
  [/foundation|therapeutics|pharma|\binc\b|\bltd\b|\bllc\b|\bgmbh\b|biosciences|center|centre/i, 1]
];
const DEPT = /^(departments?|departamento|divisions?|section|unit|laboratory|lab|program|programme|graduate)\b|\b(department|unit)$/i;
function institution(raw) {
  const clean = raw
    .replace(/\S+@\S+/g, "")
    .replace(/electronic address:?/gi, "")
    .replace(/\s+/g, " ")
    .replace(/[\s.;,]+$/, "");
  const parts = clean.split(/[,;]/).map(s => s.trim()).filter(x => x && !/^(inc|llc|ltd|gmbh|co|corp|and)\.?$/i.test(x));
  let best = "", bestScore = 0;
  for (const part of parts) {
    if (DEPT.test(part) &&
        !/universit|hospital/i.test(part)) continue;
    const score = (RANK.find(([re]) => re.test(part)) || [null, 0])[1];
    if (score > bestScore) { best = part; bestScore = score; }
  }
  const pick = best || parts.find(x => !DEPT.test(x)) || parts[0] || "";
  return pick.replace(/^(and|the|from the|at the)\s+/i, "").replace(/^\d+\s*/, "").slice(0, 90);
}

// PAPERS is newest first, so the first hit per lab is its most recent.
const labs = {};
const fallback = {};
for (const p of PAPERS) {
  const lab = (p.authorList || []).at(-1);
  if (!lab || labs[lab]) continue;
  const authors = authorsByPmid.get(p.pmid) || [];
  const own = authors.findLast(a => a.name === lab)?.affiliations[0];
  if (own) {
    labs[lab] = { institution: institution(own), full: own, pmid: p.pmid, year: p.year, via: "last author" };
  } else if (!fallback[lab] && authors[0]?.affiliations[0]) {
    const first = authors[0].affiliations[0];
    fallback[lab] = { institution: institution(first), full: first, pmid: p.pmid, year: p.year, via: "first author" };
  }
}
for (const [lab, v] of Object.entries(fallback)) if (!labs[lab]) labs[lab] = v;

const sorted = Object.fromEntries(Object.entries(labs).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(out, JSON.stringify(sorted, null, 1) + "\n");
const total = new Set(PAPERS.map(p => (p.authorList || []).at(-1)).filter(Boolean)).size;
const n = Object.values(sorted);
console.log(`${total} lab heads: ${n.filter(x => x.via === "last author").length} with their own affiliation, ` +
  `${n.filter(x => x.via === "first author").length} from the first author, ${total - n.length} with none`);
