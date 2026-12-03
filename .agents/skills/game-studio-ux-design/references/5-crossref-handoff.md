# Cross-reference check and handoff

## Check before ready-for-review status

1. Map every applicable GDD UI Requirement to a specific element/section and show
   covered/total counts. For HUD retain unmatched systems until headless status
   has been established; missing requirements do not count as coverage.
2. Reference patterns by exact name. For a new pattern offer addition to the
   library, recording a gap, or documenting it as a deliberate one-off. Do not
   silently edit another document or force every pattern to be shared.
3. Match every entry/exit with related screens' navigation. Flag mismatches.
4. Address the committed project accessibility tier and actual feature targets;
   expose gaps or absent commitment in Open Questions.
5. Specify an empty state for every data-dependent element. List omissions.

Present GDD coverage, new patterns, navigation mismatches, accessibility gaps and
missing empty states. These author checks do not constitute independent review,
implementation, screen-reader behavior or human accessibility acceptance.

For accessibility mode, cross-reference every actual system in the feature
matrix, align feature targets with the explicit tier decision, and keep audit/test
results unexecuted until observed. For patterns, check actual usage and consistent
behavior across referencing screens. Use the mode's real target path throughout.

## Completion and next choices

When the requested sections are written and decisions resolved under the chosen
mode, update the checkpoint through the authoring reference's transaction with
actual Complete or In Review authoring status, file and next action. Describe
remaining external review separately. If sections or required decisions remain,
report partial work rather than printing COMPLETE automatically.

Before next-step options state:
"Validate this spec with the UX review workflow before it enters the implementation
pipeline. The Production gate requires key screen specs to have passed UX review
at full workflow; that review is recommended at standard."
At minimal, do not invent a mandatory screen-spec/review pipeline for voluntary
work. Author completion does not change a game stage or an Approved status.

Offer available actions: run the installed `$game-studio-ux-review` for the target;
design another screen then review; update the pattern library within authorization;
or Stop here. If review is unavailable, report the missing workflow and required
validation instead of claiming invocation. If another screen is chosen, remind
that the applicable review precedes `$game-studio-gate-check production`, retaining
full-required versus standard-recommended wording. Gate-check only assesses its
actual phase requirements; do not claim all are satisfied by this document.

Name related specs that should link here, but change them only within explicit
scope. End successful authoring with `COMPLETE` qualified by target and actual
review status. A saved draft or authored test plan is not implementation readiness.
