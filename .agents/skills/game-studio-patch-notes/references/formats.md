# Patch-note formats

Project tone guidance changes language, not facts. A project template changes
structure and takes precedence over these built-in styles. Preserve its header
and footer, map all supported categories to equivalent/closest sections, and name
which template replaced the requested style. Do not inject developer-commentary
sections into a template that does not call for them merely because full was requested.

## Brief

Use '# Patch [Version] — [Title]' followed by **New**, **Changes**, **Fixes** and
**Known Issues**, with concise bullets. Changes retain relevant balance old/new
values. Use an evidenced theme/title or the version itself, not invented content.

## Detailed (default)

Use '# Patch [Version] — [Title]' and the actual date, then:
- Highlights: one or two sentences summarizing supported important changes.
- New Content: feature subheadings and brief player-facing descriptions.
- Gameplay Changes: a Balance table (Change | Before | After | Reason), then
  Mechanics bullets explaining the actual behavior changes.
- Quality of Life: convenience/UI/accessibility changes with useful context.
- Bug Fixes: group player-experienced problems by relevant systems such as Combat,
  UI and Networking; do not fabricate empty fixes just to use every example group.
- Performance: supported improvements players can notice; no unmeasured gains.
- Known Issues: remaining problems and verified workarounds when available.

## Full

Include the Detailed structure plus Developer Commentary by topic: why a change
was made, alternatives considered and lessons learned, grounded in supplied notes
or authorized developer input. The source style uses first-person team voice;
follow the project's actual author/voice preference. Do not present invented text
as an actual quotation or claim developer experience not supplied by the evidence.

## Translation checks

Remove developer-only jargon, system internals, ticket/sprint IDs, file paths and
names from the player notes. 'Fixed null reference in inventory manager' can
become 'Fixed a crash when opening inventory' only if that symptom is supported.
A pure damage-code refactor cannot become improved hit detection without evidence;
allocation reduction alone cannot become a measured frame-rate gain. Keep internal
refactors and unsupported effects in the separate exclusion report. Preserve
balance numbers and distinguish source rationale from missing explanation.

Check tone, template completeness, category counts, player-facing relevance,
known-issue honesty and identical save copies. No format can supply facts missing
from the actual release data.
