# Present summary, preview and save the complete plan

Present this compact summary after the audit, with actual counts and unknowns:

```text
Adoption Audit Summary
Phase detected: <configured or adoption fallback, with provenance/uncertainty>
Engine: <name/version or NOT CONFIGURED>
GDDs audited: N (X compliant, Y with required gaps; advisory/unknown separately)
ADRs audited: N (X compliant, Y with required gaps; advisory/unknown separately)
Stories audited: N
BLOCKING: N — actual workflow failures
HIGH: N — missing safety/bootstrap capability
MEDIUM: N — degraded tracking/quality
LOW: N — optional improvements
Estimated remediation: <transparent item estimates and rough total>
Compatibility: <assessed scope; compatible or gaps or NOT ASSESSED>
```

A time estimate is not a measured runtime or completion promise. Show the arithmetic
or leave it qualitative when sessions cannot honestly convert to minutes.

Before writing, show a **Gap Preview** listing every actual BLOCKING issue by path
and problem (not just its count), then HIGH/MEDIUM/LOW counts. If a prior plan
exists, name it and say this is a fresh current-state audit, not a historical diff.

Preserve the choices: write docs/adoption-plan-<date>.md; show the full plan as a
fenced Markdown preview without writing yet; or cancel/manual handling. After a
preview-only choice, wait for a write/cancel decision. Guided mode may reuse prior
specific authorization to produce this plan; no repeated confirmation is needed
for routine writes within that scope. A new scope, always-ask action or read-only
request still governs. Recheck an existing same-date file before updating and
preserve unrelated/concurrent edits.

## Full plan template

```markdown
# Adoption Plan

> **Generated**: [date]
> **Project phase**: [phase and uncertainty if any]
> **Engine**: [name/version or Not configured]
> **Toolkit version**: [actual installed version]
> **Audit scope / workflow**: [selected mode / effective tier and overrides]

Work through the dependency order. Re-run $game-studio-adopt for a fresh audit.

## Step 1: Fix Blocking Gaps
[Per issue: path, problem, exact fix/manual steps, rough time, checkbox]

## Step 2: Fix High-Priority Gaps
[Per issue: same fields; dependencies explicit]

## Step 3: Bootstrap Infrastructure
[Minimal: Not on the minimal path — the brief's Build order is the plan.
Next: $game-studio-create-stories, or $game-studio-dev-story when stories exist.]
[Non-minimal: only relevant outstanding steps below, after ADR-format prerequisites.]

### 3a. Register existing requirements
[$game-studio-architecture-review; tr-registry.yaml; rough one session; checkbox]

### 3b. Create control manifest
[$game-studio-create-control-manifest; versioned manifest; rough 30 min; checkbox]

### 3c. Create sprint tracking file
[$game-studio-sprint-plan update for an existing plan; rough 5 min; checkbox]

### 3d. Set authoritative project stage
[Separate $game-studio-gate-check into confirmed current phase; none at Concept.
Actual gate evidence/authorization required; stage and mirror verified separately.]

## Step 4: Medium-Priority Gaps
[Per issue, GDD before ADR before story]

## Step 5: Optional Improvements
[Per LOW/advisory issue; no invented mandatory work]

## What to Expect from Existing Stories
[Absent new tracking fields retain legacy compatibility subject to current
readiness rules. They lack staleness tracking. Never regenerate active/done work.]

## Unassessed Inputs and Dependencies
[Exact checks that could not run; no zero-gap compatibility claim from them]

## Re-run
[Re-run $game-studio-adopt after the relevant repairs/bootstrap. A new audit
reports current facts; checking a box is not validation that a repair worked.]
```

Save only the approved complete plan, verify it, then report actual review mode
and source: derived from rigor or explicitly pinned as the resolver reports.
**Do not write review_mode** in project.yaml, project.local.yaml or a legacy mirror.
If the user wants a change, explain `$game-studio-project-settings` for a deliberate
rigor change or explicit local review override; this report does not make either.
