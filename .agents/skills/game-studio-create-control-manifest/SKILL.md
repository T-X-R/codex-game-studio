---
name: game-studio-create-control-manifest
description: Generate or regenerate a game control manifest from governing ADRs, project preferences and pinned engine references, with sourced rules by layer and applicable technical review. Use when the user wants implementation rules from architecture decisions or an update after ADR changes.
---

# Create Control Manifest

The control manifest is a flat rules sheet for programmers: what to do and what
never to do, by architectural layer, taken from the Accepted ADRs, the project's
technical preferences and the engine reference docs. The ADRs say *why*; the
manifest says *what*.

**Writes:** `docs/architecture/control-manifest.md`, within the approved write scope.
**When:** after `$game-studio-architecture-review` passes and the ADRs are Accepted. Run it
again whenever an ADR is accepted or revised.

Read [runtime and authorization](references/runtime.md) before Phase 1.
Accept optional `update` and `--review full|lean|solo`; update regenerates from
current inputs, not an incremental append of stale rules.

## Phase 1: Load the inputs

### ADRs

`node <adr-status-path> --project .` reads every `docs/architecture/adr-*.md` in one
pass. Its JSON `adrs` array is the total denominator; `counts` records accepted,
proposed, deprecated, superseded, unfilled, other and no_status. Each row has
actual status/layer. Do not confuse zero Accepted with zero ADRs. Establish the denominator first: decide from the counts, before
reading any ADR:

| Counts | Meaning | Action |
|---|---|---|
| `adrs 0` | No ADRs. | "No ADRs found — run `$game-studio-architecture-decision` before building a control manifest." Stop. |
| `accepted` ≥ 1 | Normal. | The Accepted rows are the set **A**. Name every other ADR, with its status, in the Phase 4 preview: the user approves a manifest knowing what it leaves out. |
| `accepted 0`, some with a status | No Accepted ADRs. | "[N] ADRs found, none Accepted. A manifest built from Proposed ADRs would encode decisions that may still change." Ask whether to go on with the Proposed ones or stop. **Never write an empty manifest silently.** |
| every ADR `no_status` | **Malformed ADRs, not an empty Accepted set.** | "[N] ADRs found, none has a `## Status` section, so acceptance cannot be told. Run `$game-studio-architecture-decision retrofit [file]` on each." Stop. Never treat them as Accepted. |

Each stop above ends with `Verdict: BLOCKED — [the reason]`. Note the number and
title of every ADR a rule comes from. Unreadable/ambiguous statuses are not Accepted.
With zero Accepted, only actual Proposed rows can be selected by an explicit
choice; Deprecated/Superseded/UNFILLED/OTHER are never promoted into that set.
No Proposed rows either: stop rather than offering to create an empty manifest.
If Proposed-only generation is chosen, label the selected set **Provisional**,
show actual zero Accepted count and each source’s Proposed status. The generated
header and prose say Provisional, not Active/from Accepted. This does not accept
any ADR or clear downstream architectural blockers. Never overwrite an existing
Active manifest with Provisional rules without that explicit consequential choice.

### Project config

- Effective `naming.*` and `performance.*` from the pinned config reader, with
  each key’s actual provenance. Its supported legacy fallback is already resolved;
  do not hand-merge a second conflicting source.
- Approved libraries and forbidden patterns from
  `docs/technical-preferences.md` (not migrated to `project.yaml`).

### Engine reference

- `docs/engine-reference/[engine]/VERSION.md` for the engine and version.
- `docs/engine-reference/[engine]/deprecated-apis.md`: these become forbidden APIs.
- `docs/engine-reference/[engine]/current-best-practices.md`, when it exists.

### What exists already

`docs/architecture/control-manifest.md` present: this run regenerates it; read it
before the Phase 5 write, which replaces it. `production/epics/*/EPIC.md` present:
epics exist. Phase 6 picks its next step from both.

Report: "Loaded [A] Accepted ADRs of [N], engine: [name + version]."

## Phase 2: Extract the rules from each ADR

For each selected ADR (normally Accepted set **A**), read only four sections, never the whole file:

```
node <md-section-path> --project . extract docs/architecture/[adr-file].md "Decision"
```

and the same for `Alternatives Considered`, `Performance Implications` and `Engine
Compatibility`. Context, Consequences, Migration Plan and Validation Criteria say why
a decision was made; the manifest records what to do. A section an ADR lacks: note
it for that ADR and go on. A section missing from **every** selected ADR: report "No
selected ADR has a `[section]` section — the manifest's [category] rules will be
empty. Verify this is intended." Read beyond the four only when a section points
outside itself ("subject to the constraints in Context"), and then that one section.

From each ADR:

- **Required patterns** (Decision): every "must", "should", "required to",
  "always", and every pattern or approach it mandates, including any `### Implementation
  Guidelines` inside it. Never look for that sub-heading alone: many ADRs state
  their mandates directly under Decision, and a scan for the sub-heading alone
  yields an empty section.
- **Forbidden approaches** (Alternatives Considered): every rejected alternative,
  with why it was rejected as the rule ("never use X because Y"), and any named
  anti-pattern.
- **Performance guardrails** (Performance Implications): budgets ("max N ms per
  frame for this system") and memory limits.
- **Engine API constraints** (Engine Compatibility): post-cutoff APIs that need
  verifying, behaviour that differs from what a model would assume, fields or
  methods that changed in the pinned version.

**Layer.** Each rule goes under the layer of the system it governs, the ADR's
`layer` column where it has one:

- **Foundation:** scene management, event architecture, save/load, engine start-up
- **Core:** core gameplay loop, main player systems, physics and collision
- **Feature:** secondary systems and mechanics, AI
- **Presentation:** rendering, audio, UI, VFX, shaders

An ADR that spans layers puts its applicable rule in each one. Preserve scope,
conditions and normative strength: a conditional should is not a universal must;
a rejected alternative is forbidden in its actual decision context, not every
possible subsystem. Unknown layer is unresolved, not guessed from its title.
Keep engine API constraints and any guardrails for all four layers, including
Feature and Presentation even though older output examples omitted those headings.

## Phase 3: Add the global rules

Rules for every layer, each with its source (the `project.yaml` key,
`technical-preferences.md`, or the engine-reference file), as a layer rule has:

- **Naming** from `naming.*`: classes, variables, signals and events, files,
  constants.
- **Performance budgets** from `performance.*`: target frame rate, frame budget,
  draw calls, memory ceiling.
- **Forbidden APIs** from `deprecated-apis.md`, **only those that apply to what this
  project builds.** Never copy the table whole: its `GodotPhysics3D → Jolt Physics
  3D` row is 3D-only, and a 2D project does not use that engine. When you cannot
  tell whether an entry applies (2D or 3D, a module the project may not include),
  scope the rule ("when using 3D physics: …") or leave it out and list it as
  unresolved. `$game-studio-create-stories` reads this file, and rules that do not apply are
  rules nobody reads.
- **Required patterns** from `current-best-practices.md`, when it exists.
- **Forbidden patterns** from `technical-preferences.md`, copied as written.

## Phase 4: Show the summary, then the review

```
## Control Manifest Preview
Engine: [name + version]
ADRs covered: [ADR numbers]
ADRs left out: [ADR-NNNN ([status]), … — every ADR not in A, or "None"]
Rules extracted:
  - Foundation layer: [N] required, [M] forbidden, [P] guardrails
  - Core layer: [N] required, [M] forbidden, [P] guardrails
  - Feature layer: …
  - Presentation layer: …
  - Global: [N] naming conventions, [M] forbidden APIs, [P] approved libraries
Unresolved: [engine entries left out because whether they apply is unclear, or "None"]
```

Show the summary before writing. Resolve any unsettled scope/rules with Yes —
review and write / Add rules / Remove rules / Stop to review ADRs. Existing approved
generation scope can proceed without a duplicate permission prompt; new/removed
mandatory rules need actual sourced decisions, not arbitrary omissions. An added
rule must trace to an actual approved source or remain a proposed unresolved item.

**The technical review.** Use the effective review gate from the runtime reference. `skill-gates=skip`
(solo or lean): no agent; note `TD-MANIFEST skipped — [Solo | Lean] mode`.
`skill-gates=run`: hand the review to the `game-studio-technical-director` native role with gate
**TD-MANIFEST** (resolved `studio/docs/director-gates/td-manifest.md`; the agent reads it
itself). Brief:

- **Objective:** check the extracted rules before they are written.
- **Give it:** the preview above with the full rule list, the ADRs covered, the
  engine version, and the rules taken from technical preferences or the engine
  reference.
- **Check:** every mandatory ADR pattern is captured and stated accurately; the
  forbidden approaches are complete and correctly attributed; no rule lacks a source
  ADR or preference document; the guardrails agree with the ADRs' constraints.
- **Return:** APPROVE, CONCERNS, REJECT, or NOT ASSESSED naming a missing input.
- **Boundaries:** it writes no file.

Act on the verdict:

- **APPROVE:** go to Phase 5.
- **CONCERNS:** ask: "The technical director raised concerns. How do you want to go
  on?" Options: Revise the flagged rules / Accept and go on / Discuss further.
- **REJECT:** write nothing; fix the flagged rules, show the summary again and rerun the review before writing.
  A revised CONCERNS branch likewise reruns review; no stale APPROVE carries over.
- **NOT ASSESSED:** it is not an approval (see the runtime review contract). Name
  what was missing, then supply it and run the review again; or, when the user
  chooses to go on without it, go to Phase 5 and state `TD-MANIFEST: NOT ASSESSED —
  [input]` in the reply and the final verdict line.

## Phase 5: Write the control manifest

Present the complete draft when requested and the exact target/write scope.
Reuse authorized generation/update; otherwise offer Write / Full draft first /
More changes and wait for the actual decision. Before replacing an existing
manifest reread its current contents and preserve any concurrent/user changes by
reconciliation. This Skill regenerates only the manifest, not stories or ADRs.
Use [complete output template](references/manifest.md), filling actual sourced
rules and explicit “None recorded / unresolved” where applicable, never examples
or placeholders as facts. Read the existing manifest before replacement and show
material rule additions/removals, especially new forbidden entries.

Manifest Version and Last Updated use the same actual generation date, retaining
the source contract. A same-day regeneration can change rules without changing
that date: explicitly record/review the rule delta and warn which existing story
summaries may be stale; date equality alone cannot prove freshness. Do not alter
story stamps to conceal changed rules or invent a new version schema here.

## Phase 6: Next steps

- No epics yet: "Run `$game-studio-create-epics layer: foundation`, then `$game-studio-create-stories
  [epic-slug]`: stories embed this manifest's rules and version."
- A regeneration: "Updated. Recommend informing the team about the changed rules, above all any
  new Forbidden entries."

No external message is sent by this workflow. Verify actual downstream Skill
availability before offering invocation; missing capability is named, not claimed
executed. If epics already exist on a first generation, recommend applying the
manifest to the next story/readiness work, not recreating existing epics.

Every rule traces to an ADR, a technical preference or an engine reference doc;
none is invented, and none is paraphrased in a way that changes its meaning. End
with `Verdict: COMPLETE — [Active | Provisional] control manifest written` only after the actual write, or `Verdict:
BLOCKED — user declined the write` when declined.

Include Review: [actual TD-MANIFEST verdict / named skip], saved path and unresolved
inputs/rules. A write failure is BLOCKED with its actual reason, not user-declined.
