# The research index (`/research/`)

Plain-English summaries of the Barth syndrome and tafazzin literature, written for
families rather than clinicians. Each entry states the stage of evidence the result
actually rests on, because that is the part that gets lost when this research is
repeated secondhand.

Added November 2026. These are the decisions behind it, so whoever picks it up next
does not have to reverse-engineer them.

## Files

| File | Role |
| --- | --- |
| `src/data/research.mjs` | The data. One `PAPERS` array, plus `TIERS`, `LANES`, `LAST_REVIEWED`. |
| `src/pages/research.astro` | The page. |
| `src/pages/research/authors.astro` | `/research/authors/` — every author A–Z with their papers. |
| `src/styles/research.module.scss` | Its stylesheet. |
| `src/components/Rail.astro` | Shared. Gained optional props for this page; see below. |

## The data contract

Every field in a `PAPERS` entry:

| Field | Meaning |
| --- | --- |
| `pmid` | PubMed ID. Links to the abstract. |
| `title` | **Keeps the journal's own spelling.** A paper published as "remodelling" is cited that way. Do not Americanize titles. |
| `journal` | Full journal name. |
| `date` | The raw PubMed `pubdate`, kept so the date rule below can be re-applied. |
| `published` | The display date. See the date rule. |
| `dateNote` | Optional. Present only when `published` differs from the issue date, and says why. |
| `year` | Derived from `published`, not from `date`. Drives the Year facet and the grouping. |
| `doi` | Optional. |
| `pmc` | Optional PMC id. Its presence is what renders the "free full text" link. 87 of 119 entries have one. |
| `stage` | The label shown on the entry. Keep it under ~35 characters. |
| `tier` | The evidence rung: `0` review, `1` cells, `2` animals, `3` people, `4` approved. Must stay consistent with `stage` — it drives the facet and the color. |
| `lane` | Topic. Must be one of `LANES`. |
| `summary` | 2–4 sentences, American spelling. |
| `authors` | Display byline: `Vernon`, `Chan & Duncan`, or `Russo et al.` Readers track labs, so this leads the citation line ahead of the journal. |
| `authorList` | Full author list as PubMed gives it. Only `/research/authors/` reads it. |
| `xref` | Optional `{ pmid, phrase }`. See cross-references below. |
| `notes` | The caveat or context worth carrying away. Usually a limitation, but it may be positive — it is whatever a reader should take away besides the finding. Renamed from `limit`, and the label on the page is "Notes", so it is no longer only for negatives. |

`PAPERS` is stored in **display order, newest first**. The page groups by year in array
order, so appending to the end puts new papers at the bottom of the oldest year. Insert
in date order instead.

### The date rule

PubMed's `pubdate` is the journal's *issue* date, and an issue date can run ahead of the
calendar — a December 10 issue can be mailed in November. Left alone this puts entries in
the future, which looks broken and is.

So: `published` is the issue date, **unless that date is in the future**, in which case it
is the e-publication date (`esummary`'s `epubdate` — when the paper actually appeared) and
`dateNote` records the discrepancy. One entry currently needs this (PMID 43008700).

Deliberately *not* done: preferring `epubdate` everywhere. 46 papers have an earlier
`epubdate`, and using it throughout would move 18 of them into a different year and pull
12 outside the stated 2022–2026 range, contradicting the method note at the bottom of the
page. The narrow rule fixes the visible defect without destabilizing the corpus.

### The WWTR1 problem

A PubMed search for `tafazzin OR "Barth syndrome"` returns a large minority of papers about
a completely different gene also abbreviated **TAZ** — *WWTR1*, a Hippo-pathway/cancer gene.
About a fifth of raw hits. They must be filtered out; a paper on YAP/TAZ in hepatocellular
carcinoma is not Barth research and listing it as such discredits the page. The filter keys
on requiring a Barth/cardiolipin term and excluding Hippo-pathway context.

### Cross-references

A summary that refers back to another paper ("following their earlier work", "the same
group's earlier report") should link to that paper's entry. `xref` carries the target
`pmid` and the exact `phrase` to turn into a link; the page splits the summary on that
phrase and wraps it in an anchor to `#p<pmid>`.

Only set `xref` where the link is confirmed, normally by author overlap between the two
records. Four are wired today. A fifth summary (PMID 36628843) refers to work that predates
the index, so it is deliberately left unlinked — a wrong link here is worse than none.

### The author index

`/research/authors/` builds itself from `authorList` at build time: 740 people across the
119 papers, A–Z by surname, each with their papers linked back to `#p<pmid>` on the main
index. Authors on four or more papers are pulled out at the top, which is the quickest way
to see which labs are actually working on this.

PubMed names are "Surname Initials" and are not disambiguated. The same person can appear
twice under different initials (Vernon HJ and Vernon H are one researcher), and two people
can share a name. The page says so rather than guessing; merging them automatically would
silently conflate distinct researchers.

## Page decisions

**Everything renders server-side.** All 119 entries are in the HTML; the facets narrow them
by toggling `hidden`. The page is therefore complete with JavaScript off, the data ships
once rather than twice, and it is fully indexable. Do not refactor this into client-side
rendering from a JSON fetch — it would cost all three properties for no gain at this size.

**Entry order on the page:** date, title, stage and topic pills, then byline and citation
on their own line, then the summary, then Notes. Single column at every width, and the list
runs the full column rather than sitting in a fixed measure.

A two-column variant was tried, with Notes in a right margin top-aligned to the summary. It
was reverted: most Notes run one or two lines against a summary of eight or more, so the
margin column sat mostly empty and the rule beside it read as a stray vertical line. If you
revisit it, the fix is a much narrower notes column and no left rule, not a wider one.

A "How to read the stage label" explainer box sat above the list and was removed. The pills
carry the same information inline, and the box pushed the first entry below the fold.

**Stage labels must stay short.** They are set in a pill with the text centered. Long
parenthetical qualifiers used to run to 138 characters, which forced the page to 963px wide
on a 390px phone. The pill now wraps as a backstop, but put the detail in `summary` or
`notes`, not in `stage`.

**Colors come from the existing funder palette** (`--gov`, `--corp`, `--npo`) rather than a
new hue, so the page sits inside the site's existing world. The tier ramp is cells → animals
→ people → approved, which is the evidence ladder, not funder type.

**No paper is currently tier 4.** The "Approved" facet therefore does not render. The ladder
still explains that rung because it describes the scale. If a paper about the approved drug
should count as tier 4 rather than as a trial or commentary, that is a judgment call nobody
has made yet.

## Changes to `Rail.astro`

Six optional props and one slot, all defaulting to the previous behavior, so no other page
changes. Verified by diffing the built HTML for `/`, `/calendar/`, `/therapies/` and
`/what-is-barth-syndrome/`.

| Prop | Why |
| --- | --- |
| `lastUpdated`, `footNote` | This page is maintained on its own cycle. Without these the rail printed the funding index's August date on a page compiled in November, contradicting its own footer. |
| `searchPlaceholder`, `searchLabel` | "Search the index…" is wrong here. |
| `headlineTag`, `headlineClass` | The rail carries this page's `h1` and subtitle, so the heading has to be a real `h1`, and the 44px figure treatment is too heavy for words. |
| `filters` slot | Supplies this page's three facet groups in place of the funding index's five. When the slot is absent the original five render and the index's own script fills them, exactly as before. |

Also: the "Subscribe to this view" link is now scoped to `view === "index"`. It was
previously shown on any page with filters, which would have offered a calendar feed of the
funding data from the research page, where it means nothing.

## Keeping it current

A weekly scheduled task (`bsf-research-index-update`, Mondays) sweeps PubMed and adds new
entries, following `docs/research-briefs-guide.md`. Papers screened out are recorded in
`docs/research-excluded.json` so they are not re-screened. Useful facts for whoever
runs it by hand instead:

- PubMed E-utilities is reachable and reliable:
  `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=%22Barth+syndrome%22+OR+tafazzin&mindate=YYYY/MM/DD&maxdate=YYYY/MM/DD&datetype=pdat&retmax=200&retmode=json`
  then `esummary` for dates and `efetch` for abstracts.
- Free full text, when it exists, comes from Europe PMC:
  `https://www.ebi.ac.uk/europepmc/webservices/rest/<PMCID>/fullTextXML`. It is slow and
  rate-limits; budget retries.
- Publisher PDF endpoints — MDPI, bioRxiv, and PMC's own `/pdf/` route — are blocked or
  return interstitials. Do not burn a run retrying them.

**House style for a summary.** Write from the paper's published abstract and claim nothing
beyond it. Name the species in the sentence itself ("in mice", "in patient-derived cells"),
not only in the `stage` field. Never write "could treat" or "offers hope" about preclinical
work. Record null results as plainly as positive ones — they shape the field as much. No
medical advice, ever; the page says so twice and means it.
