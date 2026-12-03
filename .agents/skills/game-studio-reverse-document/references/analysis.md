# Read implementation, then ask why

Enumerate the selected file/directory and read the actual relevant implementation
in complete heading/function ranges. A directory target includes its files and
cross-file interactions; inventory unreadable/binary/generated/minified files and
unread ranges by name. Do not silently treat an unexamined dependency as understood.
Use actual configured roots: Godot often src/, Unity Assets/, Unreal Source/<Module>/,
Web its configured source/data. Prototype paths are valid independent targets.
Read existing documentation/README as named evidence, not text to paste as user intent.

| Type | Required analysis |
| --- | --- |
| design | Mechanics/rules/formulas; tuning values with use sites; state machines, abilities, progression; handled edge cases; system dependencies. |
| architecture | Patterns (ECS, singleton, observer, injection etc.); threading/serialization decisions; dependencies and coupling; performance characteristics, constraints and trade-offs. Distinguish algorithmic analysis from measured runtime results. |
| concept | Core mechanic, emergent behavior, what worked/did not, feasibility and player fantasy/feel. Outcomes, fun and player experience need actual feedback/observations; source code alone does not prove them. |

Ask about the decision code cannot explain: pacing versus resource depth, pillar
versus supporting mechanic, intentional scaling versus accidental tuning; why a
locator/injected dependency/memory strategy was chosen; intended stealth pillar
or an exploit accepted as a feature. Reuse already answered intent; do not ask a
stock questionnaire disconnected from actual findings. Never write guessed history
as alternatives the author actually considered or accepted trade-offs.

## Sufficiency before findings/draft

Count **Mechanics** (named behavior with observable rules, not stubs; technical
behavior may supply this signal for architecture), **Formulas** (expressions computing
values from inputs) and **Values** (tuning constants with use sites). Assess actual
non-boilerplate lines. If all three counts are zero **or** there are fewer than
approximately20 non-boilerplate lines, stop before the findings/draft/write phases:

“<path> does not contain enough implementation to reverse-document. Found: N
mechanics, N formulas, N tuning values. Reverse-documentation infers design from
behavior; a document here would invent it. Use game-studio-design-system for a
design that exists only in your head.”

Name counts and the actual thin-source reason. The source's thin-input branch
ends here without a completion verdict; do not produce a skeleton, ask to save or
call it COMPLETE. A missing/unreadable source similarly cannot supply findings.

When sufficient, show **MECHANICS IMPLEMENTED**, **FORMULAS DISCOVERED**, tuning
values and **UNCLEAR INTENT AREAS**, with actual file:line references. Every heading
remains; an empty category says **none found in the source**. Two mechanisms and no
formula produce exactly that evidence, not a formula invented to fill a template.

Present these findings and give the user the actual intent questions before drafting.
If they answer, separate their intended behavior from the current implementation.
If they explicitly request drafting without answers, carry each unanswered question
verbatim into the draft as **INTENT UNKNOWN — inferred from implementation, not
confirmed**. Silence is not confirmation: keep any required question pending; do not
publish a resolved-intent draft while awaiting the answer. Confirmed intent which
differs from code is a named follow-up, not permission to change the code here.
