---
name: game-studio-patch-notes
description: Draft player-facing game patch notes for a specific version using verified changelog/history, project tone and optional templates. Use for brief, detailed or commentary notes, not marketing strategy or publication.
---

# Draft game patch notes

Read `node .game-studio/run.cjs config get modes.automation --json` from the game
root. No review-mode lookup, director gate or required community consultation is
part of generation. Use a supplied version and brief/detailed/full style; detailed
is the default. Ask for a missing version before dependent work. Treat version as
a label, not executable shell text or an unchecked path; clarify an unsafe or
ambiguous output path rather than writing outside the project.

Resolve/read `node .game-studio/run.cjs resource path studio/docs/release-history.md --json`
and follow the shared provenance policy. Do not claim the workflow ran if its
runtime/resource is unavailable. A bounded recent sample may orient the request,
but classify the actual selected release range and report used/total commits.

## Gather supported change data

Prefer the requested version's entry in docs/CHANGELOG.md. Also inspect an existing
versioned changelog under production/releases/[version]/ when supplied by the
project (the retained source used both changelog.md and write-changelog.md names);
identify which source is authoritative and reconcile duplicates/conflicts. Fall
back to the previous release tag through current tag/HEAD when no changelog exists.
Use relevant sprint retrospectives, design/balance/ and QA fix records as context.

An empty/unavailable git history is not a wrong-history finding: a trustworthy
versioned changelog can still supply data. Without usable changelog, history or
explicit change list, report **BLOCKED — No changelog data found for [version]**,
recommend generating its changelog first, and write nothing. A nonempty selected
history containing zero Game commits follows the distinct provenance BLOCKED path.
Do not transform maintenance-only history into plausible player changes.

## Apply tone, template and style

Read [tone and formats](references/formats.md) before drafting. Look for project
tone/voice/style in docs/technical-preferences.md, docs/PATCH-NOTES-STYLE.md and
design/community/tone-guide.md. Resolve actual conflicting guidance rather than
silently selecting one; otherwise apply the supplied project guidance over the
default player-friendly, non-technical, upbeat but non-hyperbolic voice.

Check docs/patch-notes-template.md, then docs/templates/patch-notes-template.md.
These are project-owned counterparts of the prior template locations. Use the
explicitly selected template, otherwise prefer the first present location and
report it. A template overrides brief/detailed/full structure, including an
explicit --style request; preserve its header/footer and map every player-visible
category to an equivalent or closest section without dropping it. Report that
the template replaced the requested style. Do not create or edit the template here.

## Compile, review and save

Keep New Content, Gameplay Changes, Quality of Life, Bug Fixes grouped by system,
Performance and Known Issues. Preserve actual balance old/new values and rationale;
translate bugs into player experience, not technical cause. Pure refactors,
dependency upgrades without an evidenced effect, internal IDs and framework changes
do not become player benefits. Full-style commentary needs supported developer
rationale, not invented quotes or an imagined development history.

Present notes, counts by category and excluded internal changes for review. Save
the same approved content to docs/patch-notes/[version].md and the archive copy
production/releases/[version]/patch-notes.md when standard save scope is authorized.
Reuse guided permission; if save scope is undecided, name both paths in the request.
Explicit collaborative mode retains draft review. A read-only request or declined
save writes neither file. Preserve unrelated content and resolve conflicting
existing versions before overwrite; verify both copies match after saving and
report any incomplete write honestly rather than claiming both succeeded.

End **COMPLETE** with generated/saved status and actual paths, or generated/not saved.
Zero supported player-facing changes should be stated plainly, with exclusions;
never invent entries just to fill the template. Saving notes is not committing,
tagging, publishing, release approval or sending an announcement.

Suggest the installed release-checklist before publication and optional community
manager tone review, without invoking gates, spawning reviewers or sending messages
here. An unavailable next-step capability stays explicit; no review is invented.
