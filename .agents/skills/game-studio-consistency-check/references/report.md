# Consistency check report

Show the complete report before any proposed write:

- Date, mode, registry entry counts by all four kinds; actual in-scope GDD count
  and filenames. Name unavailable/unreadable files and incremental basis/warnings.
- Scope: all sections, required sections only at standard, or per-GDD tiers with
  every override named. Include **Not checked at this tier** (name, GDD, section,
  or none) whenever any GDD is below full.
- A findings table/checklist with severity, name/kind, registry/source value,
  conflicting GDD/section/line and value, evidence, proposed resolution and state.
- **Conflicts Found (must resolve before architecture)**: each CONFLICT, both
  claims, owner, affected document and proposed change.
- **Stale Registry Entries**: registered versus current source values, actual
  history evidence or missing provenance; propose registry/referenced_by checks.
- **Unverifiable References**: each mention without comparable attributes, and
  missing evidence that prevents an assessment. These are not clean entries.
- **Clean Entries**: N entries actually verified across the scanned GDDs, with
  comparable-value count and scope. No hits cannot count as an agreed value.

Report verdict:

- **CONFLICTS FOUND** when at least one confirmed cross-GDD conflict exists;
  list resolution steps and retain all unassessed coverage.
- **NOT ASSESSED** when nothing was compared, or missing required evidence
  prevents a clean conclusion. The precondition stops (empty registry, unknown
  selected name, empty GDD scope) write nothing and name the reason. A set of
  references with no stated attributes is not a comparable-value denominator.
- **PASS** only when checked comparable values agree across at least one GDD,
  with no unresolved conflict or stale mismatch. Label any intentional narrower
  tier/scope and unverifiable references; do not claim whole-project agreement.

Stale-only results remain explicitly stale and unresolved, never a false PASS:
use NOT ASSESSED for registry agreement pending the correction, then COMPLETE
only after authorized corrections and validation. The source's three report
verdicts do not have a stale-only enum; retaining the finding is more important
than assigning it an unqualified clean verdict.

If corrections were performed, close with **COMPLETE** only for the actual
completed check/corrections; it is not architecture acceptance. Confirmed
conflicts still unresolved close **BLOCKED — N conflicts need manual resolution
before architecture begins**. For an unchanged read-only clean review, keep
PASS; no write is needed to earn a different completion label.
