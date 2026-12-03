---
name: game-studio-onboard
description: Generate a game contributor's onboarding document from actual project state, conventions, priorities and role definitions. Use for a new programmer, designer, narrative, QA or production contributor, a named area, or general project orientation.
---

# Orient a contributor from the actual project

Accept a role/area or give general orientation. Read applicable AGENTS.md and:

```sh
node .game-studio/run.cjs config get modes.automation --json
node .game-studio/run.cjs config get modes.automation_always_ask --json
node .game-studio/run.cjs engine inspect --json
```

Keep settings provenance, warnings and actual code/test root resolution. This
utility invokes no agents or director gates, regardless of review mode.

## Establish available inputs and scan the area

Record FOUND or ABSENT for project instructions, the named native role definition,
relevant area files, sprint/milestone records and Git history; retain unreadable or
unresolved reasons separately. A section lacking its evidence is **NOT ASSESSED —
NO DATA**. If every substantive input is absent, stop with that whole verdict,
list missing inputs and actual producers; do not fill or save a fictional report.

Read the matching installed `.codex/agents/game-studio-<role>.toml` when a role is
specified. Resolve aliases from actual installed roles, not invented filenames.
AGENTS.md and role definitions are installation inputs, not artifacts another
workflow authors; report a missing applicable definition as an installation gap.
Read definitions for responsibilities and reporting relationships without spawning
that role. Do not infer a manager from a generic job title.

- Programmer: inspect the resolved code root for architecture, patterns and key
  files. If unresolved, Project Architecture and code-fed Key Files say **NOT
  ASSESSED — code root unresolved**; do not choose `src/` by habit.
- Designer: inspect `design/`, naming each real GDD and design document found.
- Narrative: inspect `design/narrative/` for world and story documents.
- QA: inspect the actual test root (`tests/` when resolved there), distinguishing
  test files from executed coverage. `$game-studio-test-setup` creates a missing
  test setup; files alone never prove a pass or coverage percentage.
- Production: inspect `production/` for current sprint and milestone context.
- General/no role: list `design/`, `docs/architecture/`, `production/` and the
  resolved code root; read `production/session-state/active.md` if present.
  Suggest a role-focused next pass without making it a prerequisite.
- A custom area follows its actual bounded paths; clarify an ambiguous area
  instead of silently scanning a different one.

Read recent Git history when available. Commits indicate recent changes, not
completion or acceptance. Missing Git data is unavailable history, not no changes.

## Write a complete orientation

Use all sections below. Populate with paths and observed content; mark missing
sections explicitly instead of leaving template placeholders. Suggestions for a
small first task are not assignments or invented backlog items.

```markdown
# Onboarding: [Role/Area]

## Project Summary
[2–3 sentences: the game and its evidenced current state]

## Your Role
[Actual responsibilities and reporting relationships; unknowns explicit]

## Project Architecture
[Relevant architecture for this role]

### Key Directories
| Directory | Contents | Your Interaction |
| --- | --- | --- |

### Key Files
| File | Purpose | Read Priority |
| --- | --- | --- |

## Current Standards and Conventions
[Applicable AGENTS.md and actual role conventions]

## Current State of Your Area
[Built, in progress and planned, with paths. Name every discovered design doc
for a designer, or say the completed area scan found none.]

## Current Sprint Context
[Actual current work and expectations; no sprint evidence stays unassessed]

## Key Dependencies
[Roles/systems this work interacts with, supported by project artifacts]

## Common Pitfalls
[Project-specific pitfalls supported by standards/code/history]

## First Tasks
1. [Documents to read]
2. [Code/content to review]
3. [Small task supported by the actual backlog, or no task identified]

## Questions to Ask
[Unresolved facts a new contributor needs]
```

Present the document and save within concrete authorization to
`production/onboarding/onboard-<role-or-general>-<date>.md`, creating its directory
if needed. Use a safe filename for a custom area. Guided mode reuses an agreed
report-write scope; collaborative mode asks “May I write this to [actual path]?”
after showing the content. Always-ask categories and read-only requests prevail.
Re-read an existing target and preserve unrelated/concurrent content. Verify an
actual write before saying **COMPLETE — onboarding document saved**. If declined,
return the generated document in the conversation, explicitly unsaved; generation
can be COMPLETE without claiming the file exists.

Suggest sharing the document with the contributor before their first session,
`$game-studio-sprint-status` for actual sprint progress and `$game-studio-next-step`
for the next action. Sharing is a recommendation, not authority to send messages.
