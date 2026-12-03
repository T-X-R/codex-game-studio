---
name: game-studio-project-stage-detect
description: Assess a game's configured and observed development stage from design, code, production, architecture, test and prototype artifacts, with tier-aware gaps and role-specific next steps. Use to understand an existing project's state; this workflow does not advance its stage.
---

# Detect project state without changing it

Accept an optional programmer, designer or producer focus; otherwise assess the
whole project. Read applicable AGENTS.md and effective configuration:

```sh
node .game-studio/run.cjs config get modes.workflow --json
node .game-studio/run.cjs config get modes.automation --json
node .game-studio/run.cjs config get modes.automation_always_ask --json
node .game-studio/run.cjs status --json
node .game-studio/run.cjs engine inspect --json
```

Retain values, provenance and warnings. `status` reports recorded settings; it does
not detect a stage. This utility has no child agents, director gate or review-mode
selection. It neither sets project.stage nor changes a mirror/checkpoint.

1. Read [scan and classification](references/scan.md). Run the actual artifact
   observations first, then inspect the evidence those observations cannot judge.
   Always separate configured stage from observed stage, including unknown roots.
2. Read [gaps and recommendations](references/gaps.md). Apply the effective workflow
   tier before calling absence a gap. Ask about the actual required gaps (external
   tracking, intentionally deferred documentation, prototype-first work), reusing
   known answers. Do not quietly repair them during detection.
3. Resolve the complete report template:

   ```sh
   node .game-studio/run.cjs resource path studio/templates/project-stage-report.md --json
   ```

   Fill every section with evidence or an explicit unavailable reason. Do not
   invent completeness percentages; show numerator/denominator only where actual
   requirements define one. Test-file coverage is a labeled proxy, not executed
   test coverage. Include configured/observed mismatch and role recommendations.
4. Choose confidence by first applicable condition: **FAIL** for established
   critical gaps blocking progress; **CONCERNS** for gathered ambiguous signals or
   non-exempt stage disagreement; **NOT ASSESSED** when a required check could not
   run; otherwise **PASS**. Preserve unknowns even when a stronger problem takes
   precedence. Expected minimal-workflow configured-stage lag alone is exempt.
5. Present the report and save only within concrete authorization to
   `production/project-stage-report.md`. Guided mode reuses authorized report scope;
   collaborative mode asks after showing it. Always-ask/read-only constraints
   prevail. Recheck an existing report and retain unrelated/concurrent changes.
   A declined write leaves the report in the conversation, explicitly unsaved.
   Verify the file before claiming it was saved. Return the confidence and relevant
   follow-up Skills, not a phase-advance verdict or an automatically run gate.
