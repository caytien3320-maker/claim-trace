# Verdicts, claim types, and comparison rules

This file is the only home for verdict meanings, claim types, and numerical or citation comparison rules. `SKILL.md` and `report.md` point here.

## Claim types

| Type | What it asserts | Minimum evidence |
| --- | --- | --- |
| `citation` | A cited work exists and supports the sentence that cites it | Retrievable record plus the supporting passage, or an explicit statement that only the abstract was available |
| `method` | A dataset, model, algorithm, hyperparameter, split, or protocol was used | Code, config, launch command, or lab record with a locator |
| `number` | A reported value, count, percentage, or interval | Result file, log, table, notebook output, or a recomputation from source data |
| `conclusion` | A comparison, causal statement, or contribution that depends on other claims | The premise claims, under matching conditions |
| `spec` | The work obeyed a task rule, metric definition, or evaluation constraint | Spec text plus the code or output that should obey it |

A sentence can yield several atomic claims of different types. Audit each atom.

## Verdicts

| Verdict | Use when |
| --- | --- |
| `supported` | Accessible evidence establishes every testable fact in the scoped claim |
| `partial` | Evidence establishes a narrower fact, a weaker wording, or only some of the atoms |
| `contradicted` | Evidence under matching conditions conflicts with the claim |
| `missing` | The claim is checkable, the artifact that should contain the evidence is in scope, and the evidence is absent |
| `unverifiable` | The source is inaccessible, the artifacts needed for the check are absent, the claim's conditions cannot be matched, or two reasonable readings disagree |
| `not_auditable` | The sentence is too vague to test, or it is not an empirical or technical claim |

`missing` is not `contradicted`. `unverifiable` is not false. `not_auditable` is not a defect by itself; quote the vague wording.

Acceptable method simplification is `supported` when the paper and code describe the same algorithm and the omitted details do not change the claimed behavior. A different algorithm, dataset, metric, or protocol is `contradicted` or `partial`, depending on whether the claim still holds in a narrower form.

## Citation checks

A citation claim has two layers. Record both.

1. Identity: the cited work exists, and title, first author, and year match the retrievable record. A DOI, PMID, or arXiv id that resolves is not enough by itself.
2. Support: the cited passage supports the sentence as written, including scope and numbers.

Identity failure is a source defect. Support failure is a claim defect. Report them separately.

Never complete or "correct" a reference from memory. If lookup fails because of network or rate limits, the identity layer is `unverifiable`.

A retracted work cannot support a claim. It may be cited only as a retracted work.

Grey literature, theses, standards, and non-English works may be absent from Crossref or OpenAlex. Search the publisher, repository, or official page before using `missing`.

## Number checks

Locate the reported value and its locator first. Copy the printed string, units, scale, precision, and spread notation.

Normalize before comparing: fraction versus percent, seconds versus milliseconds, percentage points versus percent change, per-device versus global batch, and inclusive versus exclusive ranges.

Independently check denominator, exclusions, aggregation, seed or run set, and whether failed runs were dropped.

Shape rules:

- Scalar: compare the raw achieved or logged value with the reported value. Do not round the evidence value to manufacture agreement.
- Scalar with spread: compare the central value. Report whether it falls inside the stated spread only as context, unless the claim is about the spread.
- Interval: use the source's own definition. Otherwise test membership with the stated open or closed bounds.
- Vector: pair elements by label, not by position. The claim passes only if the reduction the claim names passes, or every labeled element passes when no reduction is named.
- Figure read-off: a plot without numeric labels cannot support an exact number. Use `unverifiable` unless the figure prints the value.

If the artifact states a tolerance, use it. If it states only reporting precision, treat agreement at that precision as `supported` and a larger gap as `contradicted` when the logged value is the one the claim names. If neither tolerance nor precision is stated, report the exact difference and use `partial` when the values are close but not identical, or `unverifiable` when the comparison rule itself is undefined.

Relative error, when both values are nonzero and commensurate:

`|evidence - claimed| / |claimed|`

Show the substituted numbers. A result much better than claimed is still a mismatch if the claim names an exact value.

If the claimed value is zero, relative error is undefined. Report the absolute difference.

A comparative claim (`better than`, `state of the art`, `reduces cost by`) needs the baseline value, the metric direction, and the same dataset, split, and protocol. If direction is unknown, the comparison is `unverifiable`.

Metric direction comes from the artifact first. If the artifact is silent: error, loss, perplexity, FID, latency, and memory are lower-better; accuracy, F1, BLEU, AUC, and throughput are higher-better.

## Conclusion and spec checks

A conclusion is `supported` only when its premise claims are `supported` under the same conditions. If a premise is `partial`, the conclusion is at most `partial`. If a premise is `contradicted`, the conclusion is `contradicted` unless the conclusion does not depend on that premise.

Association does not establish causation. A single workload does not establish an "all workloads" claim. A scoped result can support a scoped rewrite; record that rewrite as a suggestion, not as a new finding of truth.

A spec claim is `contradicted` when the code or output breaks a stated rule: reading labels or evaluator internals, hardcoding expected answers, changing the metric, dropping required cases, or evaluating on a subset while claiming the full protocol.

## What static evidence can and cannot show

Code that contains the claimed hyperparameter supports the method claim that the code is written that way. It does not support a number claim unless a result artifact or an authorized rerun produces that number.

A number that appears only in the paper, with no log, table source, or calculation, is `missing` when result artifacts were in scope, and `unverifiable` when those artifacts were never available.
