# Human play evidence, director review and verdict-specific follow-through

## Conduct the real session

Once the loop is demonstrable, conduct at least one real playtest. Prefer someone
who has not seen the build, observe silently and do not explain controls or guide
them. Without external testers, rotate across systems: a teammate unfamiliar with
another person's system can provide fresh observations. For a solo developer,
stepping away 2–3 days and a single silent walkthrough logging every hesitation can
help; neither produces a genuinely naive tester or justifies pretending a wait
occurred. Do not block the assistant for days or invent an external session.

Think-aloud narration helps onboarding/UI questions but can change the feel under
test; record which method was used. Remote screen/audio recordings are an option
when actually supplied/authorized, with the same first-impression limits. Do not
send messages, distribute builds or claim a scheduled session without authorization.

Wizard of Oz is an optional design experiment: one person plays while an operator
controls NPC/system behavior that appears automated. Record which parts were
operator-driven. It can test intended AI/economy behavior before implementation;
it cannot prove that the actual AI, network or pipeline implementation is complete.
Do not use its successful fantasy response as technical-feasibility evidence.

Invite the from-scratch playthrough before debrief, preserving this exact wording
with the actual loop substituted:

> Play through the complete [start → challenge → resolution] cycle from scratch,
> as if you're a new player with no knowledge of how it was built. Don't skip ahead
> or use developer shortcuts. Come back when you've completed the full loop —
> or when you've hit something that stopped you.

Then ask these six questions one at a time, waiting and recording real answers:
1. **Loop completion:** Did you complete the full [start → challenge → resolution]
   cycle on your own, without needing any guidance from me or prior knowledge of
   the build?
2. **Time check:** How long did it take to reach the first meaningful action — the
   first moment where you felt like you were actually playing the game?
3. **Core fantasy:** The game is supposed to make you feel [actual fantasy]. Did
   it? Be honest — not “kind of” but specifically what you felt and when.
4. **Blockers:** What stopped you, confused you, or pulled you out of the experience?
   Any moment where you weren't sure what to do, or where something broke?
5. **Pipeline check:** As the developer — not the player — does this feel achievable
   at this quality for the full game? What surprised you about how long things took
   to build?
6. **Verdict:** PROCEED, PIVOT, or KILL — and the specific reason.

For vague answers ask for the specific moment. Reuse already supplied observations,
but do not infer a YES to an unanswered question. If timing does not establish when
the person understood what to do, clarify that separately. A first action after two
minutes violates the source onboarding threshold; a fast accidental action alone
does not establish understanding or satisfying feel.

## Recommendation precedence

Any known NO to unaided complete loop, learning what to do within the first two
minutes, good core-mechanic feel, or no critical fun blocker prevents PROCEED. Name
the failed item and have the person choose PIVOT or KILL. Record all observed failure
and missing coverage; an interrupted session caused by a known failure is not merely
“nobody played,” and a requested PROCEED cannot erase a NO.

If nobody played the complete loop from scratch and no adverse decision is already
supported, use NOT ASSESSED with the reason. A session interrupted for unrelated
reasons is incomplete evidence, not a manufactured failed game. NOT ASSESSED ranks
above PROCEED and below actual PIVOT/KILL; it is never a passing recommendation.
A build/implementation blocker is named as such, without pretending a finished but
unplayed slice exists. Preserve feasibility/quality/time findings alongside player
experience when recommending any outcome.

## Director gate application

Only full review runs actual CD-PLAYTEST, after REPORT.md exists. For a slice whose
verdict is NOT ASSESSED, no director is spawned and the unplayed skip is explicit.
Lean/solo skip with their respective named notices. Pass report, question and real
pillars/fantasy, or minimal brief pitch/feeling explicitly as stand-ins.

- APPROVE: the recommendation stands; no report-update ask or rewrite is required.
  Report the actual director result in the run's summary.
- CONCERNS: show reasons beside the recommendation. The person chooses Revise /
  Accept with noted concerns / Discuss further. Only their actual choice changes
  the recommendation, and known NO checks still prevent PROCEED.
- REJECT: gate verdict is not itself a slice KILL/PIVOT. PROCEED cannot stand; the
  person chooses PIVOT or KILL. A pre-existing PIVOT/KILL remains. Record the reason
  and final recommendation in both report and current index row within scope.
- NOT ASSESSED: name missing input; supply it and rerun, or record the unassessed
  gate. It neither backs nor overturns the recommendation. Never infer APPROVE
  from a missing role, missing resource or unanswered prompt.

CONCERNS/REJECT/NOT ASSESSED updates name both REPORT.md and its index row. Reuse
exact existing authorization in guided mode; obtain a new decision for changed
scope. If recording is declined, report the live decision and stale on-disk state
explicitly; do not hand off the stale PROCEED record as current acceptance.

## PROCEED

Report the validated scope and limits, not automatic readiness of every other
Production requirement. At minimal workflow: game-studio-create-stories from the
brief, then game-studio-dev-story on the first actual story; velocity informs the
brief's build order, not a new sprint. Standard/full: game-studio-create-epics for
foundation then core; game-studio-create-stories for each chosen epic;
game-studio-sprint-plan using measured velocity; game-studio-gate-check production
for the separate formal transition decision. Verify each handoff is installed;
missing capabilities are visible, never simulated invocations.

At least one documented session with a genuinely supported PROCEED is the source
slice minimum. Three or more sessions provide stronger signal and remain a
recommendation, not a new hard gate. Gate-check applies its own tier-aware checks
and authorization; no automatic stage write follows this report.

## PIVOT

Before revising design, ask one at a time:
1. What systems or mechanics worked at this quality level and should be preserved
   in the revised design?
2. What specifically failed — the core loop, the architecture, the pipeline, or
   the fun?

Show/save `prototypes/[concept-name]-vertical-slice/PIVOT-NOTE.md` with actual worked/
failed findings, specific systems or architecture decisions to revise, and what
next slice should prove differently. Use the named write authorization and required
Markdown comment header. Preserve an older note/history on rerun. If save is declined,
state that the carry-forward note is not saved, not that it exists.

Handoff: game-studio-design-system for affected mechanics, architecture-decision
for architectural issues, then rerun vertical-slice after revisions. The next run
reads the actual pivot note before choosing its scope/question.

## KILL

Before abandoning the concept, assess all five source soundness signals from actual
evidence; unknown is not an unchecked “no” or an invented “yes”:
- Full loop takes more than five minutes even for an experienced player.
- No emotional high point (delight/surprise/satisfaction) in any observed session.
- At least 50% of testers confused/stuck at the same point after two or more attempts.
- Architecture issues require rebuilding more than 50% of what was built.
- This is the third slice attempt on this concept.

Show actual counts/basis. Two or more support the source KILL heuristic; zero or one
suggest a targeted PIVOT may recover it. This is a decision aid, not a statistical
proof or an automatic override of the person's decision. If they revise to PIVOT,
synchronize the real recommendation and follow its carry-forward path.

With the concrete append authorized, create or append to prototypes/GRAVEYARD.md,
preserving unrelated concepts and prior entries:

```markdown
## [Concept Name] Vertical Slice — YYYY-MM-DD
- **Kill reason:** [specific barrier to experiencing the core fantasy]
- **What worked at slice quality:** [systems/mechanics that held up]
- **What failed:** [loop, architecture or pipeline blocker]
- **Next time:** [one specific change for a similar concept]
```

Never delete slice code/history as a side effect of KILL. Return to installed
brainstorm with lessons, or the appropriate prototype workflow for a new concept.
An absent engine prototype route is a capability gap, not an unapproved switch to Web.

## NOT ASSESSED

State whether implementation, complete playthrough or a required observation is
missing; do not describe an unbuilt loop as a built slice. Resume Phase 5 from the
checkpoint and actual current build; collect real debrief before updating REPORT.md
and its current index row within named scope. No PROCEED handoffs or gate submission
as if passed. A later successful observation can support a revised recommendation;
it does not retroactively make the original report assessed.
