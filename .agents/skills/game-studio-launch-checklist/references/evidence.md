# Launch scope and evidence

## Scoping and certification

Apply effective stage, rigor and workflow rather than emitting every department's
full process by default. State omissions and why; missing data is not an omission.
Launch-focused preparation at Polish still assesses relevant launch prerequisites,
with release-gate advancement named separately. An earlier-stage/internal assessment
cannot be presented as readiness for an unassessed public release.

Certification mapping ports only the source effects-map section needed here:

| Tier | Requirement scope |
| --- | --- |
| none | Explicit internal/alpha/jam decision; omit certification and explain |
| itch | Build size, page/media/tags, honest age/content tags, upload/delivery evidence (including the configured butler flow if used), downloadable/browser build tested |
| steam | Steamworks integration, store/depot/install, achievements, system requirements, common content rules |
| console | Applicable TRC/TCR/XR/Lotcheck, save/controller/suspend rules, age-rating boards |
| unset | Ask; if unresolved, certification NOT ASSESSED, never none or every track |

Accessibility remains at every tier. Device/platform requirements and cert_tier
are separate. Apply actual applicable requirements with evidence; do not invent
proprietary certification access, current store limits or legal approvals.

The launch checklist retains its source stricter pre-launch S2 row: below full,
open S2 needs a documented exception/accepted risk and is Conditional, not a green
zero-bug tick; S3 is reported according to actual policy. Full prohibits open S1,
S2 and S3 without exceptions. S1 blocks every tier. The release readiness gate has
its own workflow reductions; do not rewrite that gate from this checklist or claim
its verdict follows automatically. Read the actual gate via
`node .game-studio/run.cjs resource path studio/docs/phase-gates/gate-release.md --json`
when resolving its distinct requirements.

## Establish every scan's denominator

Read `node .game-studio/run.cjs config get engine_row --json`.
The resolved row is data.settings.engine_row.value; use available code_root and
asset_root values with their states/reasons. It owns engine/default/override/root
validation; do not silently substitute src when root resolution fails. For a '.'
root, exclude the runtime's excluded_code_directories and
actual generated/dependency data from game-source enumeration.

Use `node .game-studio/run.cjs check --kind markers --json` for code-marker/debug
observations and the actual source-file denominator. Its matches include raw text,
so inspect comments/strings and production use before applying the criteria below.
It does not cover the separate asset-placeholder or hardcoded-value scans.

For each scan, enumerate eligible real input files before searching and report
`scanned [N] files, [M] hits` plus relevant locations/context. Keep code and asset
counts distinct and identify access/partial-search limitations:

1. TODO/FIXME/HACK in source comments; count each class and locations. TODOs require
   resolution or documented exceptions, FIXME zero, HACK documented justification.
   Classify genuine production findings rather than matching explanatory docs.
2. Debug output in production code: console.log, print() and engine-specific debug
   calls. Inspect context; don't classify intended user-visible output as debug.
3. Placeholder assets: placeholder, temp_, WIP_ names/references and inspectable
   metadata. State whether file names or contents were examined; binaries not inspected
   cannot be claimed visually/audio-final merely from a zero textual hit.
4. Hardcoded test/dev values: localhost, test credential indicators and debug flags.
   Inspect actual use, redact sensitive values and name file/location without leaking them.

Unresolved/invalid code root, no source files, missing asset folder and empty directory
are NOT ASSESSED with that reason, not `0 hits`. Corresponding checklist rows use
`[?]` and the required legend. A clean nonempty scan proves only its search scope;
it does not prove all art/audio finality, legal compliance or every runtime path.

## Other evidence and human facts

Use actual candidate/build/platform-specific logs and QA records; missing/stale/all-
skipped results are unknown, not green. `bug stats --json` reports original record
statuses, missing paths and unknown severity/status; inspect relevant records and
apply actual thresholds. Missing bug records are not zero open bugs.

Accept user factual attestations as attributed confirmations, not automatic technical
execution. An answer cannot erase a known observed failure without new evidence or
an allowed documented risk. Group unresolved facts by the seven sections, including
relevant owner sign-offs. Never tick a sign-off because a role is named or a file exists.

For soak coverage, use the longest duration the installed soak workflow actually
supports, or an evidenced longer manual run if sessions demand it. Do not invent
an unsupported CLI duration or count a short smoke as extended soak. Actual store
installs, licensed assets, privacy/legal review, native locales, on-call schedules,
press keys, pricing and server readiness need their respective evidence or explicit
user confirmation; collecting that fact does not execute the action.

Known failures without permitted workaround/accepted risk are Blocking. A justified
HACK, allowed S2 exception or planned press-key distribution with named accepted
risk is Conditional. Missing scans or unanswered facts are Not Assessed. Status
precedence never hides a blocker behind those gaps.
