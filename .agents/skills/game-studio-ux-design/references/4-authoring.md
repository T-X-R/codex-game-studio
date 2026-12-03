# Incremental section authoring and recovery

Read only the active mode's section instructions. Shared depth guides are loaded
by current heading range, not whole and not across unrelated modes. Read the
current phase reference again after compaction/resumption.

For each section: expose its context/constraints, resolve open questions, present
2–4 meaningful approaches when choices remain, obtain the consequential decision,
draft, apply the selected review cadence, then save. Do not ask again for answers
already supplied. Show the reasoning before concise choices. Generic taste or
"standard layout" is not a substitute for the user's actual visual direction.

Collaborative mode presents the draft with a clear approval choice naming the
section and target path, with revise/rethink options; do not write before that
approval. Guided mode reuses settled decisions and authorized write scope without
a second permission question for each save. Autonomous mode can record bounded
assumptions within the agreed task, but cannot invent owner agreement, change
committed tiers or bypass always-ask categories. No answer is not consent.

Keep design sections incremental; do not present the entire undecided spec as a
finished artifact. Before each edit reread the target and anchor on the unique
section heading plus actual body. Preserve completed sections and concurrent
changes. A declined/read-only write has no document or checkpoint mutation.
Additional pattern-library or related-spec changes need their own existing or
new explicit scope; the current screen assignment does not grant that scope.

## Durable coordinator checkpoint

After the skeleton and each completed section, read the installed
`studio/docs/recovery.md` through `node .game-studio/run.cjs resource path studio/docs/recovery.md --json`.
Use `node .game-studio/run.cjs checkpoint show --json`, preserve relevant existing
notes/decisions, and save a unique project-relative checkpoint draft through the
CLI transaction using its observed whole-record hash (`missing` only when absent).
Follow installed help for `checkpoint save` arguments. Remove only that temporary
draft after a successful save. Do not directly rewrite the shared active.md or
bypass a conflict. Child consultants never update the coordinator checkpoint.

Record actual mode/name/path, completed section names, next incomplete section,
key decisions/provenance, unresolved context/conflicts and document/checkpoint
save outcomes. Use exact observed branch/stage values, not invented status.
On resume inspect the file and checkpoint separately; continue the next real
incomplete section rather than trusting a claim that all work was saved.
