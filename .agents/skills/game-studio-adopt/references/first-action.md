# Offer one next repair after the plan is saved

Choose the first applicable branch; reuse an already selected repair and its exact
authorization. A plan write authorizes no additional repair by itself.

1. **Legacy conversion needed:** show its actual dry-run and the two output paths,
   offer conversion, and follow [migration](migration.md). If the native helper is
   unavailable, name that blocker instead of hand-migrating or claiming execution.
2. **Parenthetical index statuses:** name the count, exact cells and replacements;
   offer fix now, manual handling, or leave the plan. If a pre-save fix already ran,
   re-observe it and move to the next real issue; never execute it twice blindly.
3. **Missing ADR Status:** name each affected path, explain unreliable status checks,
   and offer retrofit first ADR, all sequentially, or manual handling. Use the real
   architecture-decision retrofit workflow; do not mark an ADR Accepted to make
   adoption look successful.
4. **Required GDD Acceptance Criteria missing:** name paths and highest-priority GDD,
   offer that GDD, all sequentially, or manual handling through design-system retrofit.
5. **Other BLOCKING/HIGH:** offer start the first ordered item, show that item first,
   or leave the plan. A preview is not execution approval.
6. **No BLOCKING/HIGH and all required checks assessed:** state compatible for this
   scope and offer a walkthrough of medium improvements, a broader
   `$game-studio-project-stage-detect`, or leave the plan.

If unknown required inputs prevent compatibility, say so and offer resolving the
specific missing input rather than the clean-compatible branch. Execute only the
chosen action, preserving the selected workflow's own consequential decisions.
Do not chain through the entire plan without scope authorization. Return the actual
saved plan path, performed action/result (or declined/unavailable), and how to
rerun `$game-studio-adopt`; no fabricated migration or stage advancement.
