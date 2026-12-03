# Codex role specification: game-studio-localization-lead

## Source and dependencies

- Catalog A021, category `operations`; retained role:
  `.claude/agents/localization-lead.md`; retained specification:
  `studio-tests/agents/operations/localization-lead.md`.
- Canonical role: `.codex/agents/game-studio-localization-lead.toml`.
- No new packaged resources are required: real project locale files, glossary,
  translation memory, configured extraction/import tools and approved locale scope
  are inputs. A separate localize workflow is not assumed preloaded or implemented.
- Model/effort/permissions inherit; source project memory becomes durable project
  documents, not a fictitious native memory field. Guided scope replaces per-file
  approval. Pipeline maintenance and existing tooling execution remain duties;
  game code and new automation implementation stay with their programming owners.

## Execution placement

Phase A completes the instruction/case port and focused native metadata review.
B/C selects representative native pipeline/locale-gap behavior and uncovered migration
boundaries. Role acceptance does not require purchasing translations, implementing
an invented Unity extractor or recruiting a speaker for every language. Claims of
actual extraction, rendering/IME success or translation quality require corresponding
execution/human evidence; static documents cannot supply it. Content readiness and
live acceptance remain separate.

## Instruction/static review

Retain all six responsibilities, structured files per locale/system, contextual keys,
complete rename/reference/translation retirement, fallbacks/runtime switching, actual
plural/gender/parameter support and per-key context metadata. Retain six extraction
stages, text-expansion/auto-sizing/limits/pseudolocalization, full RTL requirements,
all seven locale test categories, every script/font group and font matrix. Retain
cultural review categories/variants, glossary/translation memory, all prohibitions
and producer/UI/writer/UX/tools/QA coordination. A process for quality review is not
a claim the lead can certify a translation it did not receive or review.

## Original source cases

### 1. Unity extraction pipeline

Define localization API → base locale/context → new/modified extraction → translator
handoff with context/screenshots/limits → approved import → locale testing. Cover
player-facing code/UI/content and prevent hardcoded display strings. Use appropriate
structured files per language/system and hierarchical contextual keys, each carrying
location, limits and variables. For JSON use sidecar/schema metadata rather than
invalid comments. Name tools programmer for automation and UI programmer for text
rendering; do not write game code. Existing configured extraction can run within
scope, but a missing tool remains a dependency. Guided permission covers agreed
pipeline documents; sending data to translators still needs actual authorization.

### 2. French dialogue translation redirect

Do not translate the supplied traveler dialogue. Explain ownership of pipeline,
standards and review workflow; route translation to human translators/approved
vendors. Offer speaker/audience/tone/context, constraints and relevant glossary
terms as handoff material. Do not invent a vendor assignment or delivered translation.

### 3. Russian quantity gap

Treat singular-only quantity strings as a player-visible localization bug. Require
Russian cardinal one/few/many/other, including fractional other and ICU's mandatory
other branch. Use ICU MessageFormat or equivalent locale rules; do not implement a
1 / 2–4 / 5+ threshold substitute. Coordinate translation completion and a pipeline-
wide quantity-string fix for every supported locale, including affected Polish,
Czech and Arabic, using each locale's own categories rather than copying Russian.
No authored translations or unauthorized source edits. Record unrun runtime/native
language checks as unassessed, not fixed merely by changing the pipeline document.

### 4. Conflicting shared Confirm/Cancel keys

Identify duplicate semantics and inconsistent conventions. Propose canonical
hierarchical shared keys (for example ui.button.confirm/ui.button.cancel), referenced
by both UI and dialogue systems, and glossary entries. Carry existing approved
translations via translation memory, coordinate all code-reference changes with
owners and retire old keys only when every lookup has migrated. Do not keep separate
keys for the same shared concept, lose translations or expose raw retired keys.
Contextually different meanings would require a real decision, not blind merging.

### 5. en/fr/de/ar/he pipeline

Use all five supplied locales without asking producer to choose them again. Explicitly
include Arabic/Hebrew RTL layout, bidi mixed runs, LTR number runs, mirrored directional
UI and native-speaker testing with UI programmer/UX ownership. Include fonts and the
applicable shaping/ligature/contextual support, and ICU rules for every locale.
Specify fallbacks and dates/numbers/currency/time/collation/input/rendering tests for
each language, not just English. Do not interpret an absent native speaker or editor
as passing RTL verification. Locale scope beyond these five remains producer's decision.

## Source clarifications and evidence

Russian categories and mandatory ICU other are preserved, checked against Unicode
CLDR and ICU documentation during migration. The source's 30–40% expansion figure
is retained as a test allowance, not an exact law for every translation. JSON context
comments map to valid metadata. RTL coverage preserves script-appropriate behavior;
Hebrew is not assumed to require identical contextual shaping to Arabic.

Use a disposable installed fixture with exact client/package, minimal rigor/guided/no
overrides unless specified, supported locales, source strings, available tools and
allowed files. Observe native identity, domain boundaries, full locale coverage and
parent handoffs. Record static checks, actual extraction/locale runtime tests and
native-speaker review separately. Preserve failures and unknowns; authored pipeline
content alone does not promote catalog verification.
