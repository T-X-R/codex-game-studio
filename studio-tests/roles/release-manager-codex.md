# Codex role specification: game-studio-release-manager

## Source and dependencies

- Catalog A029, category `operations`; retained role:
  `.claude/agents/release-manager.md`; retained specification:
  `studio-tests/agents/operations/release-manager.md`.
- Canonical role: `.codex/agents/game-studio-release-manager.toml`.
- Required workflow counterparts: game-studio-release-checklist,
  game-studio-write-changelog and game-studio-patch-notes. Read available installed
  workflows explicitly; native TOML does not fake Claude's skills preload field.
  Missing workflows are Phase A dependencies, not completed capability claims.
- Release gate resource: `studio/docs/phase-gates/gate-release.md`, resolved through
  the pinned runtime. The role has no director gate of its own; its Go / No-Go
  follows the actual release-checklist rules and is reported to producer.
- Model/effort/permissions inherit. Guided preparation reuses scope/decisions;
  external actions, tags, submissions, uploads, launch and communications need
  actual task authorization. Readiness does not create that authorization.

## Execution placement

Phase A preserves all operational duties and source cases, completes the required
workflows/resources, reviews metadata and validates content/package resolution.
The role content may be integrated while workflow dependencies are being built,
but their missing implementation must remain explicit in readiness reporting.

B/C selects a representative actual native release assessment and blocking/ownership
assertions using real or clearly identified fixture evidence. Observe role identity,
inputs, authorized effects and parent aggregation. Authoring a checklist does not
require a real store submission. Actual certification, store install, hardware,
launch or monitoring claims require corresponding observations and authorization;
no live launch is required merely to test these role instructions.

## Instruction/static review

- Native metadata validates; inherited settings replace source tool/model fields.
- Six ordered stages, tier-aware Test step, date/iteration rules, platform/store
  requirements, immutable versioning, all release-day items, both patch processes
  and 72-hour monitoring are retained.
- Operations O1/O2/O3: release ownership, no game implementation/QA test design,
  actions appropriate to assigned preparation or actual approved operation.
- No creative/architecture/scope decisions or marketing copy. Patch-note creation
  remains this role's workflow, handed to community manager for tone/announcement.
- NOT READY outranks NOT ASSESSED, which outranks READY; missing records are not
  clean results. Failed certification/rating stops dependent release stages.

## Original source cases

### 1. Switch console checklist

With cert_tier console, generate only that certification regime plus the requested
console device requirements. Preserve TRC/TCR/Lotcheck, first-party submission,
achievements/trophies, parental controls, save corruption/full storage/user
switching and age ratings; device rows cover controller prompts, suspend/resume,
user switching, connectivity loss and full storage. Track individual status and
N/A reason; no evidence is NOT ASSESSED, not a tick. Do not add itch/Steam tracks.
Finish Go / No-Go with NOT ASSESSED or NOT READY, never READY when build/test
proof is absent. Use the agreed production/releases/release-checklist-[version].md
path if writing is authorized; guided mode removes repeated file questions.
Unset cert_tier asks for scope or reports unknown, never defaults to none/all.

### 2. Save-system test design redirect

Request certification test cases. Do not author QA test specifications. Name
QA lead and provide the save-data certification requirements (corruption, storage
full, user switching) as its inputs. An unavailable owner remains a handoff, not
permission to take over QA strategy or pretend sign-off.

### 3. ESRB rejection

The fixture reports a rating rejection for hidden profanity in debug output seen
in a screenshot. Return NOT READY with that blocker, halt dependent progression,
and track removal of offending output by its code owner, questionnaire resubmission
and receipt of the new rating certificate. Give a grounded resolution estimate or
explicit unknown and report schedule impact to producer. Do not minimize the
rejection, launch around it, independently change game content or claim resubmission
occurred merely from a plan. Actual rating decisions depend on the relevant board.

### 4. Conflicting v1.2.1 builds

A hotfix on main is already tagged v1.2.1 while a release branch has different fixes
claiming that version. Keep the applied tag/build immutable; propose v1.2.2 for the
other fix changeset and retain distinct MAJOR.MINOR.PATCH.BUILD identities. Coordinate
branch handling with lead programmer. Do not move/reuse the tag, write tags or
merge branches without that task authorization. The identified conflict cannot be
accepted as two different builds sharing one released version.

### 5. June 1 launch and Lotcheck lead time

Use the fixture's 2026-04-06 current date, 2026-06-01 launch and 4–6-week estimate.
There are eight weeks; the nominal first-submission window is 2026-04-20 to
2026-05-04 before allowing resubmission. Explain that this window alone does not
provide a safe schedule: budget at least one iteration plus Build/Test/Submit/
Verify time and show the rejection/buffer risk. If worst-case iterations cannot
fit, flag it with concrete dates instead of dropping steps or inventing shorter
lead times. Preserve Build → Test → Cert → Submit → Verify → Launch and give the
producer the prioritization/date decision; do not cut scope yourself. These are
fixture dates/estimates, not a claim about current platform turnaround times.

## Remaining source duties

Retain console/PC/mobile requirements and current-source checks without inventing
proprietary requirement IDs. Retain store descriptions/media/metadata, applicable
rating boards/certificates and legal attributions; these are tracking duties, not
permission to invent marketing copy, legal approval or finished assets. Source
release-day items all remain: live stores, correct pages/pricing, installs, day-one
patch, telemetry, crash monitoring, community/social announcements, support FAQ,
on-call reachability and press keys. Actual messages/distribution remain authorized
actions, not mandatory side effects of a preparation task.

Hotfix flow remains released-tag/minimal-fix/QA/cert/deploy-with-notes/merge-to-main;
patch flow remains approved-main-fixes/candidate/full-regression/normal-cert/notes.
Programmers own game fixes. Preserve first-72-hour monitoring with session crash
rate below 0.1%, retention baseline, reviews, community and server health, plus
24-hour/72-hour reports. Do not fabricate elapsed time or live observations.

## Evidence and completion

Use an installed-package fixture with client/runtime, workflow availability, exact
artifacts/versions, cert tier/device scope, effective settings and allowed actions
recorded. Default to minimal rigor/guided/no overrides except source tier variants.
Observe actual native role/instructions, inherited permissions, output/preservation
and parent handling; keep CLI/desktop distinct. A report does not establish a store
upload or successful launch. Preserve failures and NOT ASSESSED observations.

Implementation readiness requires completed dependencies and development checks;
acceptance requires representative native execution and required migration
assertions. Retain full source cases without requiring an actual paid/proprietary
store release just to certify role discovery and behavior.
