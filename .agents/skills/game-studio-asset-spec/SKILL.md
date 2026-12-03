---
name: game-studio-asset-spec
description: Create or update a game's visual asset inventory and per-asset specifications with image-generation prompt text for a system, level, character or entity. Use after art direction is established; delivered-asset audits and live image generation are separate work.
---

# Specify game assets

Produce one spec per target under `design/assets/specs/<target-name>-assets.md`
and maintain `design/assets/asset-manifest.md`. Preserve the game's approved art
direction, asset identities and existing work. This workflow authors prompt text;
it does not call image APIs, generate media, or publish assets. It produces an
artifact, not a director-gate verdict.

## 1. Resolve the request and working mode

Accept `system:<name>`, `level:<name>`, `character:<name>` or `entity:<name>`;
entities use the character/profile path. Normalize target names to kebab-case
without losing their display names. `--review full|lean|solo` is an optional
one-run override, not a command-line flag to pass to the toolkit or save in config.

Read the restored project's effective settings and provenance:

```sh
node .game-studio/run.cjs config get --json
```

Use `modes.rigor`, `modes.review_mode`, `modes.automation` and
`modes.automation_always_ask`. Absent review overrides resolve through rigor:
minimal → solo, standard → lean, full → full. Respect actual local/project
precedence. If the launcher/config cannot be read, identify what is missing;
do not pretend defaults were resolved or silently change project settings.

Without a target, read `design/assets/entity-inventory.md` first, otherwise the
manifest. Propose the first Needed item without a spec and offer that item,
another item, or stop. Reuse an already authorized sequence rather than asking
again at every item. If neither record exists, follow the
[inventory flow](references/inventory.md). If every listed item is specced,
report that fact and offer an explicit revision or audit rather than inventing
another item. A UI-screen interaction/layout request belongs to UX design;
asset specifications can cover that screen's visual assets once its needs are known.

Read available context before asking for missing information. In collaborative
mode, retain Identify → Confirm → Generate → Review → Approve → Write: show the
inventory/asset list before its choice, then the complete draft before approval;
name each spec/manifest destination in the write/update question. Guided mode
settles asset scope and consequential art decisions, then carries the approved
work through spec and manifest writes without repeated file approval. Autonomous
mode records bounded assumptions within the task and effective always-ask policy;
it never invents user confirmation. Reuse decisions and authorization already
given. Missing answers do not authorize dependent work. Read-only requests produce
proposals without writing inventory, specs or manifest.

## 2. Gather the visual and technical context

Find headings and read complete relevant sections, not arbitrary short excerpts:

- **Art direction:** `design/art/art-bible.md`: Visual Identity Statement,
  Shape Language, semantic Color System, Section 8 Asset Standards (dimensions,
  formats, polycount and texture tiers), and Section 9 references when relevant.
  If absent, stop asset drafting and recommend art-bible authoring, except on
  the minimal path with an actual `design/game-brief.md`. There use its **Label**
  line, or older **Art & audio direction**, and state: "Anchored to the brief's
  one-line art direction; colour, shape and asset-standard rules below are
  proposals, not constraints." Offer an art bible once as optional. Do not invent
  a missing direction or cite nonexistent bible sections/tiers.
- **Technical constraints:** effective `performance.*`, `naming.*` and engine
  name/version. For absent or empty performance/naming keys, read project-owned
  `docs/technical-preferences.md` per key. Missing budgets/naming remain unknown,
  not invented standards. Read matching engine references for specific claims.
- **System:** `design/gdd/<target>.md`, especially Visual/Audio Requirements.
  If missing or placeholder-only, offer manual visual needs or completion via
  the design-system workflow; wait for the missing needs before dependent specs.
- **Level:** `design/levels/<target>.md`: art requirements, asset list, VFX,
  and the art-director production concept from its Step 4 where present.
- **Character/entity:** `design/narrative/characters/<target>.md`, matching
  narrative documents or entity-inventory entry: visual description, role and
  distinguishing features. If no profile exists, ask for a short description,
  skip, or stop. A supplied sentence is sufficient source; match its detail
  rather than forcing a character-document prerequisite.
- **Existing work:** this target's spec, manifest and relevant other specs.
  Identify shareable assets before drafting duplicates. A rerun proposes only
  added/changed needs and preserves existing blocks, IDs and statuses.

Present a context summary naming target type/name, actual source, art-bible or
brief anchor, identified needs, existing specs and shared assets. Distinguish
confirmed constraints from proposals and unresolved inputs.

## 3. Identify and agree the asset list

Extract explicit and implied assets from the source, grouping them as Sprite/2D,
VFX/Particles, Environment, UI, Audio and 3D where applicable:

- Systems: sprites, icons, UI feedback, particle events, SFX and other audiovisual cues.
- Levels: unique props, atmospheric VFX, lighting, ambient sound, backgrounds/skyboxes and materials.
- Characters: required animation sheets (idle/walk/attack/death as applicable), portraits, ability VFX and UI representations.

Show the grouped list, including reused assets and proposed additions. Resolve
scope before generating dependent specs: proceed with the agreed list, remove,
add or adjust categories. Existing task approval counts; do not force a new
confirmation for an unchanged list. For audio, produce sonic descriptions and
technical fields only, never image-generation prompts.

## 4. Draft with the selected specialists

These are drafting consultations, not gates. Check actual role availability;
the effective review choice does not itself expand host permissions.

- **Full:** request `game-studio-art-director` and
  `game-studio-technical-artist` concurrently when available and authorized.
  Give both the agreed list, context, constraints and response-only scope;
  the coordinator owns final specs, ID allocation and manifest writes.
- **Lean:** request only `game-studio-art-director` and name technical-artist
  as skipped, with technical constraints not validated.
- **Solo:** draft from the actual bible or brief; name both skipped roles and
  state technical constraints were not validated. Do not imply independent review.

The art director receives visual identity, colors, shapes, source requirements and
reference art. Request a 2–3 sentence description per asset, actual bible section
anchors or the brief line, and ready-to-use prompt text containing style,
composition, palette, lighting and negative prompts. Audio gets sonic character.
The technical artist receives the standards, budgets, naming and pinned engine;
request exact dimensions/polycount, formats/export settings, texture tier, naming,
engine constraints and applicable LOD requirements. Match established tiers;
new dimensions or budgets are proposals, not invented constraints.

Collect available responses before combining them. Surface conflicts, such as
an art preference exceeding a texture budget, to the user/appropriate decision
owner; do not silently select one. If a role is unavailable or BLOCKED, name the
role and reason immediately. Retain useful partial work: without technical review,
use art output and mark technical limits unvalidated; without art review, derive
only from the actual bible/brief and say "Art director not consulted — verify
against the art direction before production." Missing context or unresolved
conflicts remain explicit in the partial draft rather than fabricated values.

## 5. Review, persist and reconcile

Read the [output and manifest contract](references/spec-and-manifest.md) before
assigning IDs or writing. Present the full per-asset draft. Offer approval,
specific-asset revision, or a changed direction according to the effective mode.
Minor text revisions stay in this session; consult the relevant specialist again
only when the changed direction actually needs it.

Write/update one target spec, then reconcile its manifest block and counts within
the authorized scope. Preserve existing content and shared identities; never
overwrite the whole manifest or a rerun's whole spec. Report saved paths, new or
reused IDs, unresolved choices and skipped/blocked reviews. A partial draft is
not production approval; text prompts are not generated media.

Offer another system, level, character/entity, or delivered-asset audit, with
stop as a valid choice. Use installed `$game-studio-asset-spec`,
`$game-studio-asset-audit`, `$game-studio-art-bible`, `$game-studio-design-system`
and `$game-studio-ux-design` destinations only when actually available; otherwise
explain the needed next work without claiming the missing workflow ran.
