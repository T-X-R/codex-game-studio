# Agent Memory Rules

## Applicability

Apply when reading or writing explicitly authorized durable agent notes or project
session state, wherever the host/user actually provides them. The original
per-agent notes directory was host-private and ignored; Codex has no implied
replacement or automatic memory storage supplied by this toolkit. See [index](index.md).

## Scope and authorization

Memory is working guidance, not a project artifact or a substitute for a declined
write. Do not record information the user declined to have written. Follow the
host's actual memory API/path and authorization requirements; never create or edit
global/personal Codex memory merely because a project rule grants permission.
If the host only permits memory changes on explicit request, that restriction
applies. Do not invent a per-agent memory path or claim persistent recall exists.
Host-private notes should not ship with the game or enter version control.

The source distinguished private memory, session checkpoints and an orchestrated
child's named new artifact. Preserve their boundaries in Codex:
- Private notes remain private, authorized working guidance, never covert project
  changes or permission to record declined content.
- Session recovery belongs to production/session-state/active.md. Use the actual
  checkpoint show/save interface with its observed hash and bounded owned region;
  preserve prior/unrelated content instead of directly replacing the whole file.
  A checkpoint is not permission to append arbitrary text through a bypass.
- A delegated new artifact must stay at the orchestrator's named production/docs/
  tests path in the approved phase. The child may not choose additional paths or
  overwrite existing work under a new-file authorization.

These boundaries do not restore blanket per-file approval prompts. Effective
guided automation reuses confirmed task scope; collaborative/always-ask policies
and explicit read-only constraints still apply. No special memory exemption can
expand authority to source, design, docs, production or asset changes.

## Never record a temporary absence as a durable fact

A template or newly attached workspace may initially have no game code, GDDs,
engine, assets or performance tests. These are transient states the toolkit is
intended to change; a durable “there is no game here” can wrongly block later work.

- Prefer a method over a state: “Verify the engine project and captured profile
  before profiling; report missing evidence instead of estimating” remains useful.
- If state must be recorded, include its invalidation condition on the same line,
  e.g. `INVALIDATED WHEN: project.yaml declares an engine, or the resolved code
  root contains game code.` A later reader must know whether the note still holds.
- Never record absence of a game, assets, tests or config as a settled project
  property. Date observations and recheck the inputs relevant to the current task.

## Disclose the write

Say that a memory/note was recorded and where. An unmentioned write cannot be
corrected by the user. Use the actual host disclosure mechanism if required;
never claim a write that was only proposed. The same evidence principle is
obligation 3 in [Skill and gate authoring](skill-authoring.md).

## Verify before trusting recalled state

A recalled note reflects its time of writing. Recheck named files, paths,
settings and counts before acting on them. Memory starts investigation; it does
not establish current evidence or override the current user's instructions.
