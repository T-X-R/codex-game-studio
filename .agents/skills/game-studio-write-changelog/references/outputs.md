# Changelog categories and output contract

Categorize every supported game change into New Features, Improvements, Bug Fixes,
Balance Changes, Technical Debt / Refactoring, Known Issues or Miscellaneous.
Technical Debt / Refactoring means internal restructuring with no supported fix,
feature or tuning effect. Do not rebrand it as a player improvement. A vague game
change with no justified category belongs in Miscellaneous. Count commits with no
task/story reference (such as STORY identifiers, TR identifiers or issue numbers)
separately; missing references do not prevent content categorization.

## Internal changelog

Use this structure, with actual data or explicit unavailable values:

- Internal Changelog: [Version or identified range]; date; covered sprint(s);
  commit count and first/last identifiers.
- New Features: technical description, affected systems, commits, owner and design
  link when available.
- Improvements: technical change/reason, commits and owner.
- Bug Fixes: bug ID when known, description/root cause, actual fix, commits/owner.
- Balance Changes: old → new values, design intent and owner.
- Technical Debt / Refactoring: what was cleaned up and why, with commits.
- Miscellaneous: supported changes whose category is unclear, with commits.
- Known Issues: honest remaining issue, severity and ETA only if known.
- Metrics: total commits, files changed, lines added, lines removed, and
  `Commits without task reference: [N]`.

Compute metrics from actual selected game changes and state the counting basis
(e.g. summed per-commit lines versus net range diff); do not report framework-only
files as game-change metrics. Missing attribution or rationale is not license to
invent a name or motive. Group merges/reverts/fixups by the resulting actual change.

## Player-facing changelog

Use 'What is New in [Version]' (or the identified period) and New Features,
Improvements, Bug Fixes, Balance Changes, Known Issues. Explain what players can
do or experience, without internal identifiers, developer names or code paths.
Group related entries instead of enumerating commits. Bug fixes describe the
experienced problem; balance entries preserve before/after values and supported
reasoning. Mention workarounds and feedback/report destinations only when supplied
or verified. Do not fabricate promotional praise, fixes or dates from internal
cleanup. Pure Technical Debt / Refactoring and unsupported Miscellaneous effects
are excluded from player copy and reported separately to the requester.

Produce both audiences even when only the internal version is authorized to save.
Use empty-section statements when useful rather than inventing changes to fill a
format. A user-provided alternate change list must be labeled as the source and
must not acquire invented git statistics.
