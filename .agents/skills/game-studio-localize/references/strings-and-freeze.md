# String tables, read-only checks and freeze

Use the entrypoint's effective configuration/root/authorization contract. English is
the source. Other locales are reviewed through diffs, never edited by this workflow.

## Scan — read-only

Search resolved source for player-facing literals not passed through the project's
localization API (tr/Tr/NSLocalizedString/GetText are examples to verify), concatenation
needing parameterization, positional placeholders instead of named ones and formats
mixing numbers/dates/currencies without locale-aware handling. Check locale-sensitive
date/time and numbers, text embedded in images/textures, left-to-right layout/assembly
assumptions, gender/plural assumptions and punctuation embedded in code. A localized
sentence containing punctuation is not itself defective; identify what prevents
locale-specific text/formatting. Inspect assets when needed rather than claiming a
text search found every embedded string. Report each finding's file and line, or
asset path plus observed limitation where line numbers do not apply. Unresolved code
root leaves the code scan NOT ASSESSED, never “no hardcoded strings”. Write nothing.

## Extract — source diff only

Scan localized references and unkeyed source text, compare actual English table,
and propose new keys as category.subcategory.description, for example
ui.hud.health_label, dialogue.npc.merchant.greeting, menu.main.play_button.
Each entry's context includes screen/scene, maximum characters, placeholder meaning
and relevant gender/plural information. Do not assign a missing UI limit arbitrarily.
Preserve the table's actual schema and existing keys; flag duplicates/conflicting
source text rather than silently replace an existing entry.

Present the exact proposed addition diff and target
`assets/data/strings/strings-en.json`. In collaborative mode ask “May I write these
new entries to assets/data/strings/strings-en.json?” unless that exact scope is
already authorized. Guided mode reuses authorized extraction scope. Apply only the
approved additions, not a generated full replacement, and report COMPLETE only when
saved. Existing-key modifications detected during extraction are separate proposed
diffs, not implicitly included in “new entries”. Resolve their actual edit scope and
preserve source history needed for retranslation before changing them.

Always read `production/localization/freeze-status.md` before writing. If ACTIVE,
include that file and its Post-Freeze Changes updates in the same concrete write set.
Record each actually added/modified key, date and change; warn that freeze is active,
name the number of violations and retranslation/vendor notification need. A frozen
source edit needs conscious owner authorization within the actual automation rules;
never silently bypass freeze or claim an unimplemented filesystem lock stopped it.
If only additions are authorized, existing-key diffs remain unapplied and distinctly
reported; do not log an unapplied change as completed.

## Validate — read-only

Read every actual locale table and group findings by locale and severity:
- Completeness: exact source keys missing/empty in the target locale.
- Placeholders: omitted or additional names against source, including plural forms.
- Length: translated text exceeds the per-element limit recorded in source context;
  no known limit means that check is NOT ASSESSED, not “within limit”.
- Plurals: categories/forms required by the actual locale and message formatter,
  checked against matching authoritative data; no invented universal plural count.
- Orphans: table keys not referenced by resolved code, accounting for actual dynamic
  lookup/asset manifests. Unresolved roots or dynamic usage without evidence mean
  candidates/unassessed coverage, not proven unused keys.
- Staleness: source revision later than translated revision, using actual revision/
  baseline/history. Unknown history is NOT ASSESSED rather than “no stale strings”.
- Encoding and font coverage: invalid encoding or unsupported glyph/atlas/shaping;
  non-ASCII text alone is not an error. Font/render evidence absent means uncertain.

Validation does not mutate source, translations, code or reports, and does not prove
visual fit or native-language quality in-game.

## Status — read-only

If the source table is absent, the entire status output is
`NOT ASSESSED — no string table found`; no zero matrix or prefilled 100% row.
Otherwise count source and target entries; distinguish present/translated, missing
and stale rather than double-counting stale as a separate extra key. State the
coverage formula and denominator (for example translated/source total), whether stale
entries count toward it, and show stale separately. Empty denominator is N/A, not
100%. Unknown stale counts remain unknown. Every number, including the source row,
comes from actual files/history, not a template default.

Output:
- Localization Status, generated date and freeze Active/Not yet called/Lifted.
- Table columns Locale, Total, Translated, Missing, Stale, Coverage, including en
  (source) and each actual locale.
- Issues: hardcoded source strings from a real scan, limit violations, placeholder
  mismatches, orphan keys and strings added/modified after freeze. Name unrun checks
  instead of manufacturing zero issue counts. Write nothing.

## Freeze call / lift / check

`freeze` or `freeze call` records the source baseline; `freeze lift` lifts it;
`freeze check` reports actual changes without mutation. Freeze is a workflow status,
not an installed file lock/hook. Read current status first. If already ACTIVE, show
called date and actual new/modified count; missing baseline means count unknown,
not zero. Do not silently restart the baseline and erase violations.

Before a new freeze, present all six source checklist items with actual status:
1. All planned UI screens implemented.
2. Dialogue final, no planned narrative revision.
3. System/error/tutorial strings complete.
4. Actual scan found zero hardcoded strings.
5. Actual validation has no source placeholder mismatch.
6. Marketing/store/achievement strings final.

Resolve the owner's decision: “Call string freeze now? This writes
production/localization/freeze-status.md (Status: ACTIVE) and establishes the source
freeze baseline.” Options call now / still adding strings; reuse an explicit prior
call instruction rather than ask again. Unassessed checks stay visible; do not claim
completed checklist evidence solely because freeze was requested.

Write authorized `production/localization/freeze-status.md` with:
- Title String Freeze Status; Status ACTIVE; Called date; Called by actual user;
  Total strings at freeze from source count.
- Identifiable source baseline (existing immutable source revision or scoped per-key
  source hashes in this record) so later added/modified counts can be reproduced.
  This closes the source's otherwise uncomputable violation count without adding
  a separate database/service. Never include source secrets in a report.
- Post-Freeze Changes section, populated by future actual extract writes.

Lift requires the actual owner's choice and named file scope. Set Status LIFTED,
record reason/date and retain prior baseline/change history. Explain that modified
strings need retranslation and the translation team needs notification; don't send
that notification automatically. Later extraction checks ACTIVE as described above.
