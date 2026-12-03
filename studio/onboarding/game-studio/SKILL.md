---
name: game-studio
description: Set up Codex Game Studio for a new game or an existing workspace, then route to installed game workflows. Use to make a game, enable the toolkit, or map a legacy Game Studio workflow name to its Codex replacement.
---

# Game Studio

## Legacy Game Studio names

When the request explicitly refers to a legacy **Game Studio** workflow, use this
mapping before setup. These are retired names, not installed aliases or intercepted
Codex slash commands:

| Old workflow | Installed replacement |
| --- | --- |
| changelog | `$game-studio-write-changelog` |
| help | `$game-studio-next-step` |
| settings | `$game-studio-project-settings` |

Read the corresponding installed Skill and carry the user's arguments unchanged,
including an empty argument, multiword context, version/sprint or `--local` setting.
Briefly name the replacement, then follow its actual workflow. Do not invent a
nested-Skill tool or repeat its work here. If the replacement is missing, report
the missing capability and setup/upgrade remedy rather than claiming it ran.
Do not reinitialize an attached project just to route a name. Ambiguous requests
about Codex's own help or settings are not Game Studio migration requests; clarify
the intended product when necessary. Native host commands keep their own behavior.

## Set up a game workspace

Use the user's current game directory. Inspect its files before choosing `init`
for an empty directory or `attach` for an existing project. Preserve the chosen
engine and existing code.

For a legacy project without project.yaml, preview
`game-studio config migrate --project <directory> --dry-run` before attachment.
If conversion is needed, review the mapped settings/warnings, apply it within the
confirmed migration scope, and read the resulting migration report. Keep legacy
files; `--finalize` is a separate deletion decision, never part of attachment.
If preview reports no migration needed, continue setup normally. A conflict needs
reconciliation, not a generated default config that hides the original settings.

Run `game-studio version --json` and `game-studio --help`. The installed CLI is
the authority for available commands; don't invent operations from a future
release. If the command is missing, report that the toolkit must be installed
using its distribution instructions. Do not fetch an unverified package.

Confirm only the missing creative goal, engine choice, and material scope
decisions. An already approved implementation authorizes normal file changes
and local checks within that scope. Continue without per-file permission prompts.

Preview integration with `game-studio init <directory> --engine web --dry-run`
or `game-studio attach --project <directory> --dry-run`. Apply when that scope is
already authorized. Report collisions instead of overwriting them. Follow the
CLI's runtime restoration instructions; project setup never implies permission
to publish, change Git remotes, or install system dependencies.

After attachment, read the installed `.agents/skills/game-studio-*` Skill most
relevant to the task. A new Codex session may be needed for discovery. Use
`node .game-studio/run.cjs doctor --json` to distinguish available operations
from missing dependencies. Hook installation is not proof of hook trust or
execution. Do not promise a game was play-tested without observed evidence.
