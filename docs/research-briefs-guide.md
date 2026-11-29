# Writing research briefs

The rules for adding a paper to `src/data/research.mjs`. Used by the weekly
scheduled sweep and by anyone adding entries by hand. Readers are affected families
and non-specialists, so accuracy and restraint matter more than polish.

## Finding candidates

PubMed E-utilities, no API key needed. Send a generic User-Agent and no email or
other personal detail. Search (POST the term to `esearch.fcgi`, `db=pubmed`,
`retmode=json`, `retmax=500`, with `datetype=edat` and `reldate=90` so late
additions are caught):

```
"Barth syndrome"[tiab] OR "Barth syndrome"[mesh] OR tafazzin[tiab]
OR "3-methylglutaconic aciduria type II"[tiab]
OR "X-linked cardioskeletal myopathy"[tiab]
OR (BTHS[tiab] AND (cardiolipin[tiab] OR cardiomyopath*[tiab] OR mitochondri*[tiab]))
OR (TAZ[tiab] AND cardiolipin[tiab])
```

A candidate is new when its PMID is neither in `src/data/research.mjs` nor in
`docs/research-excluded.json`. Fetch new ones with `efetch.fcgi`
(`retmode=xml`) for title, journal, PubDate, author list, DOI, PMC id, publication
types, MeSH and abstract.

A PubMed record with publication type "Preprint" is left out when the journal
version is already indexed (record it in the excluded file as a duplicate). When a
journal version of an indexed preprint appears, add the journal version and remove
the preprint entry.

## Entry shape

Copy the shape of the existing entries exactly (field order, two-space indent, JSON
string quoting):

```js
  {
    pmid: "12345678",
    title: "The paper's own title, journal spelling kept, no final period",
    headline: "Lay restatement of the finding",
    journal: "Full journal name",
    date: "2026 Nov 12",            // PubMed PubDate as given
    published: "November 12, 2026", // or "November 2026", or "2026"
    year: 2026,
    authors: "Surname et al.",      // "Surname", "A & B", or "A et al."
    authorList: ["Surname AB", "Other CD"],
    doi: "10.xxxx/...",             // omit the line if none
    pmc: "PMC1234567",              // omit the line if none
    stage: "Mouse",
    tier: 2,
    lane: "Disease mechanism",
    summary: "...",
    notes: "..."
  },
```

`PAPERS` is stored newest first by `published`; insert each new entry in date
order, not at the end. If PubDate is in the future, follow the date rule in
`docs/research-index.md`. Existing entries are not reworded.

An optional `xref: [{ pmid, phrase }]` line goes just before `summary` when the
summary refers to a specific earlier paper and that paper is confirmed from the
PubMed reference list or correction record; `phrase` must occur exactly once in
the summary. Leave it out when unsure.

## Hard rule

State only what the record's abstract (or, with no abstract, its title) says.
Do not add findings, numbers, drug names, outcomes or context from your own
knowledge of the paper or the field. If the abstract does not say it, it does not
go in. Do not look anything up.

## Fields you write

See the entry shape above; `exclude` is a decision, not a field in the data.

### exclude
Leave a paper out of the index, and record its PMID and a short reason in
`docs/research-excluded.json`, only when:
- the paper is about the unrelated gene also abbreviated TAZ (WWTR1, the
  Hippo-pathway / YAP partner, a cancer and development gene), or
- neither the title, the abstract nor the MeSH terms concern Barth syndrome,
  tafazzin, cardiolipin remodeling, or 3-methylglutaconic aciduria type II at
  all (a false hit).

- Barth syndrome or tafazzin is only a passing mention: named once in a list of
  conditions, genes or examples, with no result, case, or discussion about it
  (for example a gene-panel or screening study whose abstract lists Barth
  syndrome among many diagnoses and says nothing more). Reason: "passing mention".

Keep, do not exclude: reviews and textbooks-style overviews that cover Barth
syndrome among other conditions (say in the summary that Barth is one part);
tafazzin studied outside Barth syndrome (say "Not Barth-related:" at the start
of the summary, as in the breast-cancer example); corrections and errata;
non-English papers that have an English abstract; papers with no abstract.

### headline
The finding restated for a lay reader, 8 to 16 words, sentence case, no final
period. It must not claim more than the summary. Name the setting when it is not
people: "in Barth mice", "in patient cells", "in yeast", "in fruit flies". Say
plainly when a result was negative. For reviews start with "A review of ..." or
similar; for case reports describe the case ("A boy with ..."). No jargon the
summary has to explain. No double quotes inside it.

### stage and tier
`stage` is one of these strings exactly, and `tier` is the number that goes
with it:

| stage | tier |
|---|---|
| Human — clinical trial | 3 |
| Human — observational/registry | 3 |
| Human — case report | 3 |
| Patient cells | 1 |
| Cell/biochemical | 1 |
| Mouse | 2 |
| Zebrafish | 2 |
| Fly | 2 |
| Review/commentary | 0 |
| Methods/diagnostic | 0 |

- "Human — case report": one patient or a small family / case series described
  clinically, including new-mutation reports.
- "Human — observational/registry": cohorts, natural history, surveys, genetic
  series, studies measuring things in groups of patients (including tissue or
  blood taken from patients and analyzed as a clinical study).
- "Patient cells": experiments on cells or cell lines derived from patients
  (lymphoblasts, fibroblasts, iPSCs).
- "Cell/biochemical": yeast, bacteria, cultured non-patient cells, purified
  proteins, test-tube biochemistry, structural or computational work.
- "Mouse", "Zebrafish", "Fly": animal models. Other animals (rat, worm) use
  "Mouse" only if rodents; otherwise "Cell/biochemical" and say the organism in
  the summary.
- "Review/commentary": reviews, editorials, letters, conference reports,
  corrections, book chapters.
- "Methods/diagnostic": a paper whose point is a diagnostic test or lab method.
- If a study spans several, use the highest rung where the key result was shown.

### lane
Exactly one of:
"Elamipretide", "ABHD18", "Gene therapy (AAV-TAZ)", "Gene editing",
"Compensatory agent", "Clinical/natural history", "Disease mechanism",
"Diagnosis & biomarkers", "Quality of life", "Other"

- "Compensatory agent": any drug, supplement, diet or intervention tested to
  offset the defect other than the three named above (e.g. bezafibrate,
  linoleic acid, enzyme replacement, exercise training as an intervention).
- "Clinical/natural history": how the disease presents and progresses, patient
  series, management, transplant, case reports that are mainly clinical.
- "Diagnosis & biomarkers": new mutations and how they were identified, tests,
  markers, diagnostic pitfalls.
- "Disease mechanism": what tafazzin and cardiolipin do and what goes wrong.
- "Quality of life": psychosocial, family, education, daily living.
- "Other": anything that fits none, including not-Barth-related tafazzin work.

### summary
70 to 130 words, plain American English, one paragraph, no bullet points, no
line breaks. Say who or what was studied (how many patients, which animal or
cell), what was done, and what was found, with the paper's own numbers where the
abstract gives them. Explain each technical term the first time in a short
parenthesis or clause, the way the examples do (cardiolipin is "the fat that
gives mitochondrial membranes their shape"; neutropenia is "low numbers of
infection-fighting white cells"). Where the result was negative or partial, say
so plainly. Where it helps, end with what it means for families, without
overstating. Do not use the word "novel". Do not start every summary the same
way. Write "tafazzin" for the protein and TAFAZZIN (or TAZ, as the paper has it)
for the gene.

No abstract: begin the summary with "Abstract not available; summary based on
title only." and then one sentence saying what kind of paper the title
indicates. Do not guess findings.

Non-English paper: mention the language in the notes ("Published in German;
summary from the English abstract.").

Older papers describe the state of knowledge at the time. Do not correct them
with later knowledge, and do not mention later drugs or approvals.

### notes
One sentence, 12 to 35 words: the caveat or context a reader should carry away
besides the finding. Usually a limitation (one patient; mice only; yeast, not
human cells; a review, not new data; no control group), stated specifically for
this paper rather than generically.
