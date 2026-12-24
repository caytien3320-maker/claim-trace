# Tracing evidence

Use this file when locating evidence. Verdict meanings stay in `verdicts.md`.

Label every source as one of: paper, cited work, code, config, README, comment, log, result file, data, or inference. Keep those labels distinct in the ledger.

## Citation identity and support

1. Collect the in-text citation and the bibliography entry, footnote, or URL.
2. Resolve identity from a retrievable record. Prefer the identifier in the entry. Useful endpoints:
   - DOI: `https://api.crossref.org/works/<doi>` then DataCite `https://api.datacite.org/dois/<doi>` then OpenAlex
   - arXiv: `https://export.arxiv.org/api/query?id_list=<id>`
   - PMID: NCBI E-utilities esummary
   - Title-only: Crossref or OpenAlex search, then compare title, first author, and year
3. Record the matched title, first author, year, identifier, and source of the record.
4. Open the abstract or full text. Find the shortest passage that could support the citing sentence. Record the locator.
5. If only a landing page or snippet is available, say so. Snippets are not enough for method, number, or limitation claims.

Lookup traps:

- Crossref or arXiv can return a live response for a bad id. Check that a real title came back.
- A nearby arXiv or PMID number is a different work. Do not "correct" an id by guessing.
- Preprint and published versions can differ. Match the version the artifact cites.
- Dataset and software DOIs often live in DataCite, not Crossref.

## Method and code

Map the repository before searching every file:

- entry points: README reproduce commands, `train`/`eval`/`main` scripts, notebooks, console scripts
- configs: YAML, JSON, TOML, Hydra, argparse defaults
- launchers: shell, Makefile, Slurm, sweep files
- results: `results/`, `outputs/`, `logs/`, `wandb/`, CSV, JSON
- data loading and metric code

Select the path that would produce the claimed result. Match dataset, model, method variant, and metric names. Record rejected candidates when the choice is not obvious.

Trace the whole path that yields the claim: data preparation, training or inference, checkpoint selection, metric computation, and aggregation.

For every scientific input the claim depends on:

- Resolve the effective value. Later layers win: function default, parser default, base config, experiment config, CLI or shell override, runtime reassignment.
- Record the code default and the experiment value as separate facts when they differ.
- Record where the value is consumed, not only where it is declared.
- Expand derived values: global batch size, steps versus epochs, warmup ratio versus warmup steps.
- Include hard-coded thresholds, seeds, sample counts, temperatures, top-k, and similar constants.
- Capture the metric as implemented: library function, averaging, filtering, rounding, percent scaling, and aggregation across seeds.

Config traps:

- YAML says one value, the training file hard-codes another
- a shell script overrides the config
- several configs exist and only one matches the claim
- a parsed flag is never read on the selected path
- notebooks store code in JSON cells

Paper-to-code and code-to-paper both belong in one ledger. Classify the resulting match with `verdicts.md`.

README, comments, and issue threads can explain intent. Label them as README or comment evidence, distinct from paper, code, and result evidence.

## Numbers, logs, and calculations

1. Find the claim's table, figure, abstract sentence, or README line.
2. Search result files and logs for the printed value and for the raw value before rounding.
3. Read the metric and aggregation code. Confirm the logged value is the metric the claim names.
4. Check that the protocol completed: required seeds, splits, sample counts, and datasets.
5. Scan logs for skipped batches, truncated data, NaN or Inf, fallback paths, ignored settings, or evaluation subsets.
6. If the claim is a derived value (percent change, ratio, average of averages), recompute it from the source numbers and show the arithmetic.

A number found only in a plot image is not a logged result.

## Specifications and shortcuts

Read the task statement, benchmark rules, or evaluation section. Then inspect the solution path for:

- reading ground truth, hidden labels, or evaluator source to obtain answers
- hardcoded outputs for known cases
- metric redefinition, swapped labels, or dropped failures
- train/test leakage
- using a different checkpoint, prompt, or sample count from the one claimed

A high score with a spec break does not support a claim that the task was solved as specified.

## Search discipline

- Prefer Grep and Read over inference.
- Search synonyms and alternate spellings: `lr` / `learning_rate`, `2e-5` / `0.00002`, `F1` / `f1_score`.
- Quote only short spans needed to identify the value. Do not stitch distant quotes into one span.
- If Grep returns nothing, record the queries that failed.
- Do not treat a clean build, a plausible narrative, or an agent's summary as evidence.
