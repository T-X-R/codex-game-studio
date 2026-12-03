---
name: game-studio-quick-design
description: Author a lightweight spec for a small tuning change, behavioral tweak, mechanic addition or standalone system, then hand it to a story. Use for changes below full-GDD scope; includes separately authorized updates to affected GDD sections.
---

# Write a small change's design specification

Output `design/quick-specs/[kebab-case-title]-[YYYY-MM-DD].md` using the actual date.
This workflow specifies changes; it does not implement code, tune live data or
silently create/edit stories. It has no director or specialist delegation. Quick
specs bypass game-studio-design-review and game-studio-review-all-gdds by design;
review mode does not affect the workflow.

Read effective `modes.automation`, `modes.automation_always_ask` and `modes.workflow`
with separate `node .game-studio/run.cjs config get <key> --json` queries; no review-mode
query or branch. Once the system identity is known, resolve workflow with supported
`--system <actual-system-id>` where an override applies. Keep provenance/warnings;
use effective workflow, not rigor alone, for the later readiness handoff.
Collaborative retains classification/draft/output decisions; guided reuses settled
scope and named writes, asking unresolved consequential choices. Autonomous can
continue an already scoped spec but cannot invent consent to a scope expansion or
an always-ask decision. Do not convert absent/dismissed answers into approval.

## 1 — Classify before drafting

With no description, ask plainly for the change and wait; do not guess it from
files or present a classification before there is a request. Classify the actual
change, not just the example's name:

| Category | Scope |
| --- | --- |
| Tuning | Existing numbers/balance values only, no behavioral rule change |
| Tweak | Small existing-system behavioral change, no new states, branches or systems |
| Addition | Small mechanic in an existing system, possibly 1–2 new states/interactions |
| New Small System | Standalone feature without a GDD, under approximately one implementation week |

Examples: jump height 5→6 or patrol speed −10% are Tuning; existing dash frame
invincibility/cancel permissions may be Tweaks; parry window or charged attack may
be Additions; achievement popup or simple visual day/night cycle may be small
systems. Inspect actual effect: an example does not override its category limits.
Most tweaks take hours; one week is the source ceiling for a new small system,
not a fabricated estimate or a mandatory timebox for every request.

If it changes core rules substantially, adds significant cross-system dependencies,
is likely over one week, or otherwise exceeds the limits below, stop before drafting:
**REDIRECTED — use game-studio-design-system for this change.**
Otherwise present inferred type and reason and obtain/reuse its concrete confirmation.
Preserve choices: accept inferred type / Tuning / Tweak / Addition / New Small System /
Too large, redirect. If a host question UI cannot show all six, use clear labeled
text choices; do not silently remove options. In collaborative mode confirmation
precedes the context scan. A supplied exact classification can be reused in guided
mode; conflicting scope still requires resolution.

## 2 — Scan the relevant context

Read actual headings and complete relevant sections, avoiding arbitrary fixed-length
snippets that can omit a rule. Find the closest system GDD under design/gdd/ and its
affected sections. If none exists, read the brief's relevant lines and the actual
story touched; say `No GDD for [system] — using the brief and [story path]` and use
`design/game-brief.md` as GDD Reference. Absence of a GDD alone is not a redirect.
For a genuinely new small system with no prior story, say that explicitly rather
than inventing one; missing necessary design facts remain questions or stated limits.

Read systems-index.md when present for dependency graph/layer/priority. Otherwise
say `No systems index found — skipping dependency tier check.` and continue; do not
create it as a hidden effect. Read prior quick specs for this system and list each
path as agrees, conflicts or superseded by the proposed change. Even an agreeing
cooldown spec must be named; “no conflicts” is not a list of prior evidence.

For Tuning inspect actual parameter data: assets/data/ or the existing Web data/config
file (often data/config.json), plus the GDD's documented range. Record the actual
path, current value and source. A fixture without a data file cannot supply a verified
value/path; distinguish story-described value from observed storage and resolve the
implementation destination explicitly. Do not invent a data file merely to fill a
placeholder or modify it while writing the spec.

Report found GDD/brief/story, relevant section, every prior spec and its relationship,
index presence and parameter source. Surface contradictory current values/rules
before silently choosing a new baseline.

## 3 — Draft the complete category-specific format

Load only the matching complete template:
- [Tuning](assets/tuning.md): metadata, Parameter/Old/New/Rationale table, mapped
  GDD knob and range, within/edge/outside assessment, reason for any proposed range
  extension, and criteria for actual data read, observable change and no regression.
  Missing GDD/range is explicitly undocumented, not an invented range or false
  inside/outside verdict. A proposed extension is not already an approved GDD edit.
- [Tweak/Addition](assets/tweak-addition.md): metadata, 1–2 sentence summary,
  motivation/player problem and relevant feedback or MDA aesthetic, exact old rule
  with document/section, precise replacement, complete rules/states/parameter ranges,
  affected-system impact/action table, testable and regression criteria, and whether
  a GDD update is required with exact file/section/text. With brief/story fallback,
  quote that actual source and label it instead of pretending it is GDD text.
- [New Small System](assets/small-system.md): scope/actual estimate, understandable
  overview, implementation-ready core rules, knobs with default/range/feel-curve-gate
  category/rationale and real data/config destination, functional/edge/experiential/
  regression criteria, systems-index assessment. Player Fantasy, full Formulas and
  Edge Cases are omitted only if unnecessary; include them when the system needs
  them. Unknown estimates or numeric decisions stay unresolved until justified.

Do not invent precise requirements or player feedback to make a template look filled.
A testable experiential criterion names what a real playtest must observe, not a claim
that the spec already feels good. A New Small System that belongs in the systems
index triggers the full-design redirect below: preserve the proposed layer/priority
as handoff information, not a shortcut that adds the system silently.

## 4 — Present, approve and file

Present the full draft and exact intended path, then Approve/write as shown /
Revise with the person's changes / Grew too large, redirect. Revise and re-present
until the actual design decision is settled. Redirect returns **REDIRECTED** with
no quick-spec file, even when a draft was already shown.

Write the approved spec within explicit scope. In guided mode one decision covering
both draft and destination is sufficient; collaborative retains the named write
choice if not already covered. Respect declined/read-only requests and preserve
existing files; resolve same-day path collisions instead of overwriting unrelated
work. Create design/quick-specs only for an authorized save.

Any required GDD edit is separate scope, after the quick spec is saved: show exact
old versus new section text and named GDD path, then use the actual approval or ask
for it if absent. Edit only that section and preserve unrelated rules. Writing the
quick spec is not permission to edit a GDD, data, systems index or story. If no GDD
exists, do not propose an edit to an imaginary one. Record a pending/adverse design
conflict so implementation cannot silently treat contradictory requirements as settled.

## 5 — Handoff and limits

After a successful save, report:

```text
Quick Design Spec written to: design/quick-specs/[filename].md
Type: [Tuning / Tweak / Addition / New Small System]
System: [actual system]
GDD update: [Required — pending approval / Applied / Not required]
Verdict: COMPLETE — quick design spec written
```

COMPLETE is spec delivery, not implemented behavior or approval of pending GDD
changes. If saving was declined, say draft shown/nothing written; do not use the
written-file completion claim. Reference this spec in the story's GDD Reference
when the story is authored or its update is separately authorized.

At effective workflow minimal, hand off directly to installed game-studio-dev-story
for the actual story. At standard/full, game-studio-story-readiness precedes dev-story.
Do not fabricate a story path; if absent, hand off to actual story authoring first.
Check installed capabilities before invoking, and disclose unavailable handoffs.

Redirect to game-studio-design-system if the change grows into an index-worthy new
system, materially changes cross-system contracts, introduces mechanics affecting
the game's MDA aesthetic balance, changes core rules substantially, or exceeds about
one implementation week. This is a scope judgment, not mechanical hour counting.
The category's lightweight path never waives these explicit source scope limits.
