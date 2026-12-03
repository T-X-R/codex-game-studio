# Producer assessment before the recommendation

- Solo: no child; write exactly **PR-MILESTONE skipped — Solo mode.**
- Lean: no child; write exactly **PR-MILESTONE skipped — Lean mode.**
- Full: resolve the actual installed gate:

```sh
node .game-studio/run.cjs resource path studio/docs/director-gates/pr-milestone.md --json
```

Use the host's native delegation capability to run `game-studio-producer` with
**PR-MILESTONE**. The actual child reads the returned gate path itself. Pass the
milestone name/target date, completion fraction and percentage with denominator,
blocked-story count and sources, velocity data/limitations and cut candidates.
Pass missing data explicitly. Inherit caller model/reasoning/permissions; do not
map legacy aliases or broaden access. The child reviews read-only; the coordinator
owns the report. Wait for and preserve its real verdict and rationale. Missing
role/tool, failed child or unavailable gate is NOT ASSESSED with the limitation;
do not impersonate the Producer or turn a simulated response into live evidence.

Show the returned **ON TRACK / AT RISK / OFF TRACK / NOT ASSESSED** inline before
finalizing the coordinator's recommendation. A skipped gate has no Producer verdict.

| Actual Producer result | Required handling |
| --- | --- |
| ON TRACK | Inform the recommendation from the review evidence; no extra risk-framing question. This does not override a real quality finding. |
| OFF TRACK | Present the jeopardy and the intended NO-GO. Obtain the consequential choice: A accept NO-GO; B explicitly override to CONDITIONAL GO and document accepted risks; C stop to address blockers. Never GO against OFF TRACK. CONDITIONAL GO requires explicit B, not an inferred autonomous preference. |
| AT RISK | Present mitigations and resolve: A CONDITIONAL GO with the Producer's conditions; B NO-GO because conditions cannot be met; C GO with explicit risk acceptance. Preserve the actual decision and conditions. |
| NOT ASSESSED | Name the missing input; retry if supplied. Never interpret it as ON TRACK or recommend GO. Use NOT ASSESSED, or CONDITIONAL GO / NO-GO only where the coordinator's own evidence supports it. Do not ask AT RISK/OFF TRACK framing questions as if an assessment occurred. |

Reuse an already explicit applicable owner decision. Otherwise return the unresolved
choice to the user under the effective automation/always-ask policy. Routine guided
writing authority does not accept delivery risks. A stop returns BLOCKED without
saving a report. The formal phase gate remains a separate handoff after this review.
