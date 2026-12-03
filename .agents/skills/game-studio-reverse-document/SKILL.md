---
name: game-studio-reverse-document
description: Write missing game design documents, architecture records, prototype concepts or a browser game's brief from existing implementation, preserving evidence, confirmed intent and explicit unknowns. Use when built code or a prototype lacks documentation; do not invent a design from stubs.
---

# Document what exists and distinguish it from intent

Accept `<design|architecture|concept|brief> <path>`. Reuse a clear type/path from
context; resolve ambiguity before selecting a different artifact. Gameplay/UI
usually suggests design, core/AI/network technical decisions architecture, and a
prototype concept, but the user's explicit type controls. `brief` reads an existing
browser HTML game. No director gate or specialist delegation is part of this Skill.
The source's read-only comment describes analysis, not a prohibition on its actual
authorized documentation outputs.

Read applicable AGENTS.md and effective settings with provenance/warnings:

```sh
node .game-studio/run.cjs config get modes.automation --json
node .game-studio/run.cjs config get modes.automation_always_ask --json
node .game-studio/run.cjs config get modes.workflow --json
node .game-studio/run.cjs config get engine_row --json
```

Map a design target to its actual system filename stem, then resolve its effective
tier with `config get modes.workflow --system <system-stem> --json` through that
same runtime. This applies per-system overrides; querying an unexpanded parent
mapping is not equivalent. Preserve whole-code-root versus single-system identity.
An unresolved engine/root is a limitation, not permission to assume Godot/src.
Architecture, concept and browser brief shapes are tier-independent.

1. For **brief**, read [from an existing browser game](references/from-a-game.md).
   It replaces the ordinary analysis/draft phases; the authoring, provenance and
   permission rules below still apply. Do not load it for other types.
2. Otherwise read [analysis and sufficiency](references/analysis.md): inspect actual
   implementation, count real signals, ask about intent and show findings. Thin
   implementation stops without a fabricated skeleton or COMPLETE verdict.
3. Read [documents and provenance](references/documents.md). Load the selected
   bundled template and produce the complete artifact, not only a findings summary.
   Design uses full eight sections, standard five plus conditional Formulas, or a
   minimal one-page brief. Preserve unresolved intent in the document itself.
4. Present the draft, actual target(s), additions, incomplete sections and unanswered
   questions. Guided mode reuses concrete authorization for requested documentation;
   collaborative mode asks before writing. Always-ask choices and explicit read-only
   instructions prevail. New files do not create a blanket extra approval rule.
   Recheck existing output, show its changes and preserve user edits/history/banner.
5. Save and verify only the agreed document(s) and browser read record, when relevant.
   Return **COMPLETE — document generated** with actual paths; declined writes are
   **BLOCKED — user declined write**. Read-only delivery does not claim a saved file.
   Partial failure names what was actually saved and what remains.

After saving, recommend specific observed follow-up: balance-check for numeric
concerns, architecture-decision for an unresolved technical choice, code review or
implementation of named gaps, extension when partial work is finished. Check actual
installed workflow availability. Do not automatically change code, tune formulas,
create stories, register inferred facts, accept an ADR, append a checkpoint or
commit. Unconfirmed ideas stay questions/proposals rather than new requirements.
