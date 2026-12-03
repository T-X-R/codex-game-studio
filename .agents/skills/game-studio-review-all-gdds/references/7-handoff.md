# Handoff based on the actual result

After authorized writes, or immediately after a read-only result, state the
verdict, actual coverage, saved/unsaved artifacts and unresolved decisions.
Build only applicable options:

- A brief Warning-level edit: offer the specific quick fix and effort. Blocking
  design conflicts need the owner's decision, not an automatic quick fix.
- Each flagged GDD: offer `game-studio-design-review` for that actual path.
- A next system marked exactly `Not Started` in the actual systems index: offer
  `game-studio-design-system` with that system; omit when none exists.
- `game-studio-create-architecture`: only PASS or CONCERNS after **both** passes.
- `game-studio-gate-check` for Systems Design: only PASS after **both** passes.
- Stop here.

FAIL/NOT ASSESSED and one-pass focus runs offer neither architecture nor gate
advancement. Recommend the furthest applicable action without hiding warnings;
this recommendation does not execute another workflow or advance stage.

Use actual available question UI or ordinary chat for unresolved choices; never
require a particular host widget. Collaborative mode retains its closing choice.
Guided mode asks when the next action is a consequential unresolved choice,
otherwise completes the agreed work and gives a concise next recommendation.
Autonomous mode prints the verdict/recommendation and records the decision only
through an authorized checkpoint/output, not an invented logging function.
An explicit stop/read-only instruction takes precedence over soliciting more work.

Before presenting a runnable Skill invocation, verify the exact installed name
or exposed host capability. If missing, name the required action and dependency
without pretending it can run. No publish, commit or settings change is implied.
