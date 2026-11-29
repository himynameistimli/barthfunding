// Plain-English definitions for technical terms that recur in the research
// briefs. The research page underlines the first use of each term in a summary
// and shows the definition on hover, focus or tap.
//
// `match` lists the spellings to look for (case-insensitive, whole words; a
// trailing "s" is allowed). Keep definitions to one or two sentences, general
// enough to be true in every brief that uses the term, and free of advice.

export const GLOSSARY = [
  // ── the disease and its biochemistry ──
  { key: "tafazzin", match: ["tafazzin", "TAFAZZIN", "TAZ"], def: "The protein, and the gene that makes it, that is faulty in Barth syndrome. Tafazzin finishes building cardiolipin, a fat needed by mitochondria. The gene was formerly called TAZ or G4.5." },
  { key: "cardiolipin", match: ["cardiolipin"], def: "A fat found almost only in the inner membrane of mitochondria. It helps hold the energy-producing machinery in shape. In Barth syndrome there is too little of the finished form." },
  { key: "mlcl", match: ["monolysocardiolipin", "MLCL"], def: "A part-built form of cardiolipin with three fatty-acid tails instead of four. It builds up in Barth syndrome, and its ratio to cardiolipin is used in diagnosis." },
  { key: "remodeling", match: ["cardiolipin remodeling", "cardiolipin remodelling", "remodeling", "remodelling"], def: "The finishing step in which a newly made cardiolipin molecule has its fatty-acid tails swapped for the right ones. Tafazzin carries out this step." },
  { key: "mitochondria", match: ["mitochondria", "mitochondrion", "mitochondrial"], def: "Small structures inside cells that turn food and oxygen into usable energy. Heart and muscle cells contain very many of them." },
  { key: "cristae", match: ["cristae"], def: "The folds of the inner mitochondrial membrane, where most of the cell's energy is produced." },
  { key: "respiratory-chain", match: ["respiratory chain", "electron transport chain"], def: "A set of protein complexes in the inner mitochondrial membrane that pass electrons along to make the cell's energy currency, ATP." },
  { key: "supercomplex", match: ["supercomplex", "supercomplexes"], def: "Respiratory chain complexes joined together into larger working units. Cardiolipin helps hold them together." },
  { key: "atp", match: ["ATP"], def: "Adenosine triphosphate, the molecule cells use as their immediate source of energy." },
  { key: "ros", match: ["reactive oxygen species", "oxidative stress"], def: "Chemically reactive by-products of energy production. In excess they damage cell components, which is called oxidative stress." },
  { key: "mitophagy", match: ["mitophagy"], def: "The cell's way of removing damaged mitochondria by breaking them down and recycling the parts." },
  { key: "apoptosis", match: ["apoptosis"], def: "Programmed cell death, an orderly process by which a cell dismantles itself." },
  { key: "phospholipid", match: ["phospholipid"], def: "The family of fats that cell membranes are built from. Cardiolipin is one of them." },
  { key: "linoleic-acid", match: ["linoleic acid"], def: "A fatty acid from the diet that makes up most of the tails of normal cardiolipin in heart and muscle." },
  { key: "3mga", match: ["3-methylglutaconic acid", "3-methylglutaconic aciduria"], def: "An organic acid that is often raised in the urine of people with Barth syndrome. It can point toward the diagnosis but is not always present." },
  { key: "transacylase", match: ["transacylase", "acyltransferase"], def: "An enzyme that moves a fatty-acid tail from one fat molecule to another. Tafazzin is one." },
  { key: "abhd18", match: ["ABHD18"], def: "An enzyme that trims a tail from newly made cardiolipin, producing monolysocardiolipin. Blocking it is being studied as a possible approach in Barth syndrome." },

  // ── clinical terms ──
  { key: "cardiomyopathy", match: ["cardiomyopathy", "cardiomyopathies"], def: "Disease of the heart muscle that makes the heart pump less well." },
  { key: "dcm", match: ["dilated cardiomyopathy"], def: "A form of heart muscle disease in which the main pumping chamber is enlarged and contracts weakly." },
  { key: "hcm", match: ["hypertrophic cardiomyopathy"], def: "A form of heart muscle disease in which the heart wall is abnormally thick." },
  { key: "lvnc", match: ["left ventricular noncompaction", "noncompaction", "non-compaction", "hypertrabeculation"], def: "A heart muscle pattern in which the wall of the main pumping chamber looks spongy, with deep recesses, instead of solid." },
  { key: "ejection-fraction", match: ["ejection fraction"], def: "The share of blood in the heart's main pumping chamber that is pushed out with each beat. It is a standard measure of how well the heart pumps." },
  { key: "arrhythmia", match: ["arrhythmia", "arrhythmias"], def: "An abnormal heart rhythm: too fast, too slow or irregular." },
  { key: "heart-failure", match: ["heart failure"], def: "A state in which the heart cannot pump enough blood to meet the body's needs." },
  { key: "neutropenia", match: ["neutropenia"], def: "A low number of neutrophils, the white blood cells that fight bacterial infection." },
  { key: "neutrophil", match: ["neutrophil", "neutrophils"], def: "The most common type of white blood cell, and the first to respond to bacterial infection." },
  { key: "gcsf", match: ["G-CSF", "granulocyte colony-stimulating factor"], def: "A medicine that prompts the bone marrow to make more neutrophils." },
  { key: "myopathy", match: ["myopathy", "skeletal myopathy"], def: "Disease of the muscles, causing weakness or easy tiring." },
  { key: "ecmo", match: ["ECMO"], def: "A machine that temporarily takes over the work of the heart and lungs." },
  { key: "x-linked", match: ["X-linked"], def: "Carried on the X chromosome. Males have one X, so a single faulty copy causes the condition; females with one faulty copy are usually carriers." },
  { key: "carrier", match: ["carrier", "carriers"], def: "A person who has one faulty copy of a gene, can pass it on, and usually has no symptoms." },
  { key: "variant", match: ["variant", "variants", "mutation", "mutations"], def: "A change in the DNA sequence of a gene. Some variants cause disease and many do not." },
  { key: "phenotype", match: ["phenotype", "phenotypes"], def: "The observable features of a condition in a person, animal or cell, as opposed to the underlying gene change." },
  { key: "biomarker", match: ["biomarker", "biomarkers"], def: "Something that can be measured, for example in blood, that reflects a disease or the effect of a treatment." },
  { key: "natural-history", match: ["natural history"], def: "How a condition develops over time without a specific treatment. Knowing it is needed to judge whether a treatment helps." },

  // ── study types and trial words ──
  { key: "case-report", match: ["case report", "case series"], def: "A description of one patient or a few. It can raise a question but cannot show how common something is or what causes it." },
  { key: "cohort", match: ["cohort", "registry"], def: "A group of patients followed or recorded over time. It shows patterns but, without a comparison group, cannot prove that a treatment caused a change." },
  { key: "randomized", match: ["randomized", "randomised"], def: "Participants are assigned to treatment or comparison by chance, so the groups differ only in what they receive." },
  { key: "placebo", match: ["placebo", "placebo-controlled"], def: "A look-alike treatment with no active ingredient, used so the effect of the real treatment can be told apart from expectation." },
  { key: "double-blind", match: ["double-blind", "blinded"], def: "Neither participants nor the researchers assessing them know who is receiving the real treatment." },
  { key: "crossover", match: ["crossover"], def: "A trial design in which each participant receives both the treatment and the comparison, one after the other." },
  { key: "open-label", match: ["open-label"], def: "Everyone knows the participant is on the treatment. Without a blinded comparison, improvements are harder to attribute to the drug." },
  { key: "six-minute-walk", match: ["6-minute walk test", "six-minute walk test", "6-minute walk", "six-minute walk"], def: "A test of how far a person can walk in six minutes, used as a measure of exercise capacity." },
  { key: "endpoint", match: ["primary endpoint", "endpoint", "endpoints"], def: "The outcome a trial sets out in advance to measure. The primary endpoint is the one the trial is judged by." },
  { key: "accelerated-approval", match: ["accelerated approval"], def: "A United States route that lets a drug for a serious condition be approved on an early measure thought likely to predict benefit, with a confirmatory study required afterwards." },

  // ── laboratory models and methods ──
  { key: "knockdown", match: ["knockdown"], def: "An animal or cell in which a gene's activity has been turned down but not removed." },
  { key: "knockout", match: ["knockout", "knock-out"], def: "An animal or cell in which a gene has been removed or switched off completely." },
  { key: "ipsc", match: ["iPSC", "iPSCs", "induced pluripotent stem cell", "induced pluripotent stem cells"], def: "Stem cells made in the laboratory from a person's skin or blood cells. They can be turned into heart or other cells carrying that person's genes." },
  { key: "cardiomyocyte", match: ["cardiomyocyte", "cardiomyocytes"], def: "A heart muscle cell." },
  { key: "fibroblast", match: ["fibroblast", "fibroblasts"], def: "A common connective-tissue cell, usually grown from a small skin sample for laboratory study." },
  { key: "lymphoblast", match: ["lymphoblast", "lymphoblasts", "lymphoblastoid"], def: "White blood cells from a patient that have been made to keep dividing in the laboratory." },
  { key: "yeast", match: ["yeast"], def: "A single-celled organism with a tafazzin gene of its own, widely used to study how the protein works. Results in yeast do not always carry over to people." },
  { key: "drosophila", match: ["Drosophila", "fruit fly", "fruit flies"], def: "The fruit fly, a laboratory animal with a tafazzin gene, used to study the effects of losing it." },
  { key: "zebrafish", match: ["zebrafish"], def: "A small fish used in research because its embryos are transparent and develop quickly." },
  { key: "aav", match: ["AAV", "AAV9", "adeno-associated virus"], def: "A harmless virus used as a carrier to deliver a working copy of a gene into cells. AAV9 is a type that reaches heart and muscle." },
  { key: "gene-therapy", match: ["gene therapy", "gene replacement"], def: "Treatment that delivers a working copy of a gene into a patient's cells. For Barth syndrome it has so far been tested in animals and cells." },
  { key: "crispr", match: ["CRISPR", "gene editing", "genome editing"], def: "A laboratory method for cutting and changing DNA at a chosen place in the genome." },
  { key: "elamipretide", match: ["elamipretide", "SS-31"], def: "A small peptide drug that binds cardiolipin in mitochondria. It received accelerated approval in the United States for Barth syndrome in 2025." },
  { key: "bezafibrate", match: ["bezafibrate"], def: "A cholesterol-lowering drug that also prompts cells to make more mitochondria. It has been studied as a possible treatment in Barth syndrome." },
  { key: "mass-spec", match: ["mass spectrometry", "lipidomics"], def: "A method that identifies and measures molecules by their mass. Lipidomics uses it to measure many fats at once." },
  { key: "sequencing", match: ["exome sequencing", "genome sequencing", "whole-exome sequencing", "whole-genome sequencing"], def: "Reading a person's DNA to look for disease-causing changes: the exome is the part that codes for proteins, the genome is all of it." },
];
