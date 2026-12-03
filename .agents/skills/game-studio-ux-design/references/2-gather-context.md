# Context and retrofit

Read relevant context before design questions once the mode is known. Use headings
and relevant ranges for GDD/art documents, not indiscriminate full-tree reads.

## Context inputs

1. Read `design/gdd/game-concept.md` or the minimal project's
   `design/game-brief.md`. If neither exists, warn that the brainstorm workflow
   establishes the missing foundation and continue only if the user explicitly
   asks to design without it. Do not invent a concept.
2. Read `design/player-journey.md` when present: relevant phase, arrival emotion,
   player need and critical moments. When absent, mark journey context unknown,
   explain the assumptions, and put an Open Question in the eventual target.
   Resolve `studio/templates/player-journey.md` through the pinned resource
   command for a separate hand-authored journey task. This workflow reads the
   journey; sending the user back to this context step cannot create it.
3. Collect GDD UI Requirements that name this screen/category. For HUD, enumerate
   all actual system GDDs first, then scan their UI Requirements headings together.
   Exclude concept, systems index, pillars, gameplay tags, entity registry,
   fixture-swap ledger, sound bible and cross-review reports from the denominator.
   Report total systems, matched requirement sections and unmatched systems.
   Confirm an unmatched system is genuinely headless before excluding its needs;
   an old GDD without a UI heading is not evidence of no HUD requirements. Read
   full matched section ranges where a short search excerpt truncates requirements.
4. Inspect existing `design/ux/*.md` targets and read related entry/exit/navigation
   sections. Read the interaction-pattern library's names/one-line catalog first;
   look up specific pattern detail only when authoring its use.
5. Read relevant visual direction from `design/art/art-bible.md` and the committed
   `design/accessibility-requirements.md`. Preserve those choices; unresolved
   conflicts remain visible rather than being silently redefined by a template.

## Input methods, once per session

Use effective `platform.primary_input`, `platform.gamepad_support`,
`platform.touch_support` and `platform.targets`, retaining source provenance.
Derive keyboard/mouse for PC or Web targets, gamepad for Full/Partial support,
touch for Full/Partial support and include the declared primary input. Match
supported labels case-insensitively without inventing support from a platform
name alone. Where project platform configuration is absent, read the Input &
Platform section and explicit Input Methods from `docs/technical-preferences.md`.
Do not discard explicit None/unsupported choices or confuse partial support with
complete coverage. Conflicting sources need resolution, not a union that silently
adds a new supported platform.

If neither source establishes inputs, ask once: keyboard/mouse, gamepad, both,
touch, or all; keep the answer for the entire session. Suggest the installed setup
workflow for separately authorized persistent configuration. Do not ask again per
section or screen and do not write configuration as an authoring side effect.

## Context summary and existing file

Show target/mode, journey phases or unknown, GDD requirement count/names, related
screens, known patterns, committed accessibility tier or gap and supported inputs.
Offer additional context before beginning when that decision is still open;
guided mode reuses an explicit instruction to proceed. Accessibility is a distinct
mode in the summary, not mislabeled as a single-screen spec.

Inspect the actual mode target before creating anything, including the root-level
accessibility path. If it exists, read it and compare its substantive sections to
the active mode skeleton. Classify Complete / Empty / Placeholder using actual
content, including subheadings with unresolved placeholders and the pattern-entry
placeholder. Present the table and count; fill only incomplete sections. Skip
skeleton creation, preserve complete content/tier/cross-references and unrelated
notes byte-for-byte. A short substantive section is not incomplete merely because
it is short. An explicit requested revision of completed content has its own scope.

For a new target proceed to the selected skeleton. A missing concept decision or
unresolved prerequisite affecting the design must be settled before dependent
content; independent context gathering may continue.
