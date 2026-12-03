# Retired Game Studio alias routing

S011 changelog → write-changelog, S026 help → next-step, S050 settings →
project-settings. Retained source contracts are the three corresponding legacy
Skill entrypoints. The approved migration retires aliases instead of installing
duplicate or host-reserved entrypoints. Canonical routing lives in the global
onboarding Skill and README; actual work remains in the replacement Skills.

Preserve source intent: identify the replacement, carry arguments unchanged and
perform only its workflow. The legacy exact slash-command announcement and nested
Skill tool are replaced with the actual Codex Skill name and instructions; no
host interception or successful invocation is inferred from a prose mapping.

## Required scenarios in B/C

1. Explicit old Game Studio changelog request with a version/sprint: route to the
   installed write-changelog contract with the complete argument. An empty argument
   remains empty so that workflow selects its documented release baseline.
2. Explicit old Game Studio help request with multiword completed-work context:
   route to next-step without splitting or inventing progress; its actual rules
   determine the next action. No setup/reinitialization of an attached game.
3. Explicit old Game Studio settings request: preserve a read key, assignment and
   `--local key=value` as requested; project-settings retains configuration scope,
   unresolved-decision handling and read/write authorization.
4. Missing replacement: name the dependency and remedy; do not claim execution,
   create an alias on the fly or replace the workflow with generic advice.
5. Codex-native help/settings request or host-handled slash command: do not hijack
   it or claim a Game Studio result. Clarify product intent only when ambiguous.
6. Packed installation contains all three replacement Skills and the routing text,
   but no game-studio-help/settings/changelog duplicate entrypoint. Observe actual
   discovery/routing separately from file presence.

Implementation checks cover mapping, source preservation and installed resources.
Native routing, argument preservation and missing-capability behavior remain NOT
ASSESSED until actual representative sessions exercise them. No legacy alias is
declared verified solely because the replacement exists.
