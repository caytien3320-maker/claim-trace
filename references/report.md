# Report shape

Write the report in the user's language. Keep verdict tokens and claim ids unchanged so the ledger stays comparable across runs.

## Ledger fields

Each claim record contains:

- `id`
- `type` — from `verdicts.md`
- `locator` — where the claim appears
- `claim` — the atomic wording
- `verdict` — from `verdicts.md`
- `evidence` — locators actually read
- `note` — mismatch, gap, ambiguity, or narrower supported wording

## Report

```markdown
# Claim trace

**Claim source:**
**Evidence set:**
**Date:**
**Scope:**

## Conclusion

[One paragraph: which headline claims hold, which fail, and what that means for the decision.]

## Counts

| Verdict | Count |
| --- | --- |
| supported | |
| partial | |
| contradicted | |
| missing | |
| unverifiable | |
| not_auditable | |

## Critical findings

### Contradicted
- **Cxx** claim
  - Claim says:
  - Evidence says:
  - Locators:

### Missing
- **Cxx** claim
  - Searched:
  - Result:

## Ledger

| id | type | claim | verdict | evidence |
| --- | --- | --- | --- | --- |

## Source defects

Identity failures, retracted works, and bibliography mismatches. Keep these separate from claim-support failures.

## Not checked

Artifacts not available, lookups that failed, and claims left out of scope.

## Static-audit limit

This audit checks accessible artifacts. Agreement between text and code is not a rerun. A number is reproduced only when a result artifact or an authorized execution produced it.
```

Lead with the conclusion. Put contradicted and missing headline claims before the full ledger. Do not pad the report with process narration.
