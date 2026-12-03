# Translator production, cultural review, VO, RTL and QA

Use entrypoint context, ownership and authorization. Report targets use actual locale
and date; resolve unspecified locales rather than reviewing an invented market.
No translation delivery, audio generation, external vendor messaging or shipping is
implicit in a localization task.

## Brief

Read relevant GDD headings/sections for genre, tone, setting and characters, the
English source table and existing `design/narrative/` lore. Fill the entire
[translator brief template](../assets/translator-brief.md), preserving:
- Game Overview: 2–3 paragraphs, genre/tone/audience.
- Tone and Voice: actual overall tone, player address/formality, profanity policy
  and humor adaptation direction. Template examples are not decisions for this game.
- Character Glossary: Name, Role, Personality, Notes including translation/
  transliteration rules. World Glossary: Term, Meaning, Notes.
- Actual Do Not Translate list, Placeholder Reference with meaning/examples,
  per-element character limits and the source ±30% length planning guideline where
  no limit exists. This guideline neither creates a hard limit nor proves UI fit.
- Contact from actual supplied information, otherwise a labeled placeholder;
  delivery JSON schema matching strings-en.json.

Present the draft and write `production/localization/translator-brief-<locale>-<date>.md`
within authorized scope. Collaborative mode's named write question remains when not
already approved. This prepares the vendor deliverable; it does not send it.

## Cultural review

Delegate only to game-studio-localization-lead with target locales, source strings
and relevant actual assets. Preserve all six source inspection areas:
1. Symbols/gestures: thumbs-up, OK/peace signs; religious/spiritual symbols in art,
   UI/audio; national flags, map representations/disputed territories.
2. Colors: potential mourning/political/luck/danger associations and alert/warning
   meaning in the intended context.
3. Numbers: context-sensitive uses of 4, 13, 666 in room numbers, items or prices.
4. Humor/idioms: idioms, bodily/toilet humor and dark humor that may translate poorly
   or offend the target audience.
5. Violence/ratings: blood, gore, drugs and possible regional variants, including
   applicable DE/AU/CN/AE market questions.
6. Names/representations: negative/offensive meanings and stereotyped portrayal of
   nationalities, religions or ethnic groups.

These are prompts for contextual review, not universal cultural rules. Do not repeat
the source's broad country-based humor assertions as fact. Cite actual locale/content
context, qualified reviewer input and current primary rating/platform requirements
where necessary. Unsupported medical/legal or classification conclusions remain
unassessed; no content is banned solely because a color/number appears.

Report table: Finding | Locale(s) Affected | Severity | Recommended Action.
BLOCKING means must fix before shipping that locale; ADVISORY recommends change;
NOTE is informational. Name actual asset/string and evidence. Present the report and
write `production/localization/cultural-review-<date>.md` only within scope. No director
gate or generic gate-skip message. Unavailable reviewer/asset evidence is named,
not a made-up clean cultural report.

## Voice-over pipeline

Select scan, script, validate or integrate explicitly; absent subtask needs a real
choice, not an implicit recording or code operation.

**Scan:** Read strings and narrative, identify every dialogue.* key/source line and
character, match recorded files under actual VO locale layout. Output VO Recording
Manifest with date and Key | Character | Source Line | Status (Recorded / Needs
recording, or evidence gap). File existence establishes presence, not performance
quality or synchronization. Do not write a manifest unless requested/scoped.

**Script:** Group each character's script by scene. Include character/personality,
full line, unusual-name pronunciation, per-line emotion/director notes and preceding
conversation context such as what the player just said. Preserve stable string key
and locale for file matching. Present and write the authorized combined character
scripts at `production/localization/vo-scripts-<locale>-<date>.md`. Raw dialogue alone
is insufficient. Do not invent an actor recording or pronunciation canon.

**Validate:** Enumerate .wav/.ogg under `assets/audio/vo/<locale>/` (or the explicit
mapped directory), compare with the actual manifest/script and naming convention.
Report missing recordings, extra files without string keys and naming violations.
Missing manifest/schema is NOT ASSESSED for affected comparisons, not zero errors.

**Integrate:** Inspect resolved code and applicable asset references for VO paths,
verify each exists in the locale directory and report broken links. This is verification,
not automatic asset/code mutation. Unresolved code root remains NOT ASSESSED for code
references. Opaque engine assets need actual supported inspection; do not byte-edit
binary assets or pretend text search proved all references. Scan/validate/integrate
are read-only unless a separate explicit artifact-write scope is supplied.

## RTL check

Use effective engine/version and actual UI framework. Check Arabic, Hebrew, Persian,
Urdu or the requested RTL locale, rather than deriving language from an asset name.
API/package examples must be verified for the actual project; do not prescribe a
universal Unity “RTL Support” package or unverified engine flag. Read project-owned
engine references and matching official docs when needed.

Retain all source checks:
- Layout: actual engine RTL direction/mirroring, containers versus hardcoded positions,
  progress/health bars and directional indicators. Some semantic directions must
  remain unchanged; verify intended behavior rather than mirroring every icon.
- Text: font coverage, Arabic joining/ligatures, bidi ordering and locale-appropriate
  numerals where required. Arabic script does not itself imply one numeral preference.
- Assembly: left-to-right concatenation and named placeholders under actual bidi
  sentence structure, not naive reversal of character order.
- Assets: directional/asymmetric icons needing variants and text embedded in images.
- Static search candidates: supported scene/prefab direction flags; HBoxContainer,
  LinearLayout or HorizontalBox where that framework actually uses them; `+`
  concatenation near dialogue/UI code. Verify findings in actual markup/runtime.

Report BLOCKING unreadable content versus ADVISORY cosmetic issues and every check
that lacks render/input evidence. Static flags cannot prove legible shaping/mirroring.
Present and write `production/localization/rtl-check-<date>.md` within named scope;
no automatic layout rewrite, dependency installation or engine claim from a grep.

## QA and locale sign-off

After translations are delivered, delegate to game-studio-localization-lead with
actual target locales, all screens/flows from GDD or existing content-audit output,
current validate findings and cultural review when present. It produces a plan and
assesses available actual playthrough evidence; missing tests are not invented.

All six source areas remain:
1. Functional: every string displays without truncation, placeholder or encoding errors.
2. UI overflow: translated text fits actual bounds even when within character limit.
3. Context: source 10% string sample reviewed in-game for accuracy/natural phrasing;
   report sample count, selection and actual qualified reviewer, not an unsupported
   universal guarantee from the percentage.
4. Cultural: all BLOCKING cultural findings verified resolved.
5. VO: if present, actual subtitle/lip-sync timing acceptable after translation;
   absent VO is not applicable with evidence, not an unperformed check marked pass.
6. Platform: applicable localization/rating text/legal notice requirements, including
   relevant ESRB/PEGI/CERO references, checked against actual current official scope.
   Never label generic notes platform certification or manufacture legal approval.

Produce one `production/localization/loc-qa-<locale>-<date>.md` with this full contract:

```markdown
# Localization QA Verdict — <Locale>
**Status**: PASS / PASS WITH CONDITIONS / NOT ASSESSED / FAIL
**Reviewed by**: <actual reviewer>
**Date**: <date>

## Findings
| ID | Area | Description | Severity | Status |
| --- | --- | --- | --- | --- |
| LOC-001 | <area> | <actual key/screen and observation> | BLOCKING / ADVISORY / NOTE | Open / Resolved / Not assessed |

## Conditions (if PASS WITH CONDITIONS)
- <actual condition, owner and evidence needed before ship>

## Sign-Off
- [ ] All BLOCKING findings resolved
- [ ] Producer approves shipping <Locale>
```

First match wins: **FAIL** if any BLOCKING finding remains open; otherwise **NOT
ASSESSED** if a required check could not run, translations are undelivered or the
locale has not been played; otherwise **PASS WITH CONDITIONS** for remaining
conditions; otherwise **PASS**. Name each unrun check. A clean table, a generated
QA plan or a screenshot cannot establish complete playthrough/linguistic acceptance.
Producer's checkbox reflects a real separate shipping decision, never role self-signoff.

Present findings/verdict and settle named write scope before saving; guided mode
reuses actual authorization, collaborative asks when not already granted. The source
Polish → Release requirement is mandatory at workflow full, recommended standard,
dropped minimal: every translated shipped locale needs PASS/PASS WITH CONDITIONS
when that requirement applies. FAIL blocks that locale only; other passed locales
may proceed under actual release decisions. NOT ASSESSED has not passed. Pass
report paths to `$game-studio-gate-check release`, retaining unresolved conditions;
this Skill never ships a locale itself.
