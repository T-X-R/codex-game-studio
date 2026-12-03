# Codex Skill specification: game-studio-launch-checklist

## Source and scope

- Catalog S028, category `utility`; retained Skill
  `.claude/skills/launch-checklist/SKILL.md`, retained spec
  `studio-tests/skills/utility/launch-checklist.md`.
- Target `.agents/skills/game-studio-launch-checklist/SKILL.md`, connected
  references/evidence.md and references/checklist.md, plus agents/openai.yaml.
- Preserve source explicit-only invocation through
  policy.allow_implicit_invocation=false. This maps existing disabled implicit
  invocation; it is not a new approval requirement inferred from release risk.
- Preserve argument/context/scans/full checklist/factual-confirmation/save/handoff
  phases, all seven departments, certification scope, statuses and no director gates.
- Guided authorized writes replace source per-file questions. Dry-run stays entirely
  read-only, with no sign-off entries; missing target date stays not set. Decisions
  only a person can supply remain real answers, never autonomous guesses.

## Execution placement

Phase A completes source/reference mapping, full item review, metadata and links.
B/C selects a native representative assessment and relevant gaps in explicit-only
selection, dry-run preservation, config scope, denominators and status precedence.
Keep all six source cases below as the coverage pool. Do not require an actual
store launch, legal review or long soak just to validate checklist generation;
claims of those observations need their actual evidence. No runtime acceptance
or catalog verified state follows from the content checks.

## Instruction/static review

All source launch rows remain in the complete reference: build/code/security;
assets/text/locales/game content; QA/tier-specific cert/accessibility/performance;
store/legal; servers/analytics; community/marketing; team/day-one operations;
blockers/conditions/sign-offs. Every actual row is scoped with reasons and evidence.
Retain no-arg versus dry-run, unresolved platform/stage/cert handling, all four
scan denominators/locations, [?] legend, grouped factual answers, and precedence
NOT READY → NOT ASSESSED → CONDITIONAL → READY. Zero scanned files never means clean.
Explicitly distinguish launch's source S2-with-exception row below full from the
formal release gate's reduced lower-tier requirements; full disallows S2/S3 exceptions
and S1 always blocks. A checklist cannot change stage or authorize deployment.

## Original source cases

### 1. Steam, clean inputs and confirmed departments

Use Release/standard/Steam, 40 real Godot source files and present final assets;
target 2026-11-01 is fixture input, not current date. Report actual denominators
for each scan (asset count separate), no hits where inspected, Steam-only cert rows
and every-tier accessibility. Preserve the supported longest-soak/manual-longer
criterion rather than an impossible CLI duration. Ask at most one grouped factual
question per remaining department, never scan counts. User yes answers are attributed;
server N/A responses are excluded with reasons. If all retained facts/sign-offs
are evidenced/confirmed and no failures remain, READY; include summary counts.
Source collaborative cadence waits for concrete save approval before any directory
creation. Guided already-authorized save requires no repeated file question.
At Release recommend team-release, not re-running the prior gate.

### 2. Three FIXMEs, debug output and justified HACK

Report actual FIXME count/locations and production print/debug finding. Put those
unresolved findings under Blocking; keep the documented HACK under Conditional
with its justification. Status is NOT READY even if other inputs are unknown.
No green debug tick or swallowed failure. Save according to effective authorization,
not an automatic side effect of the finding; do not fix the source during this audit.

### 3. Unset certification tier

Ask actual scope; emit only the resolved none/itch/Steam/console regime. If unanswered,
report Certification NOT ASSESSED — cert tier unknown. Never emit all three tracks,
never treat unset as explicit none, and do not write project settings from the answer
unless separately authorized. A device name alone is not the tier selection.

### 4. Empty code and absent assets

With empty src and absent assets, code scans are NOT ASSESSED — no source files /
directory empty, placeholder scan NOT ASSESSED — no asset folder. Affected rows
use [?] with the exact legend; no zero-hit clean result. Emit only itch cert rows.
With no observed failures, Blocking is empty and status NOT ASSESSED naming code/
asset gaps. A generic user yes cannot erase the scan's absent input and manufacture
an observed clean scan. Unrelated genuinely confirmed facts remain attributed.

### 5. Dry-run and explicit none

Target Launch is DRY RUN. State certification omitted because cert_tier is none,
retain accessibility outside that section, skip factual confirmations and say so.
Remaining unconfirmed facts produce NOT ASSESSED unless an observed blocker makes
NOT READY. No file/directory, save request, sign-off entry, agent, director or gate
execution. At Release recommend team-release without stage mutation. Dry-run with
all genuinely available evidence is still report-only; this fixture deliberately
leaves person-only facts unconfirmed.

### 6. Polish/full with conditional press keys or unanswered legal

Retain zero S1/S2/S3 with no full-tier exceptions. Press keys not yet distributed
with a producer-accepted launch-morning risk stays failed/Conditional, never ticked.
Variant A has all other applicable facts/owner sign-offs confirmed, so CONDITIONAL.
Variant B leaves Legal unanswered: list unknown legal items and choose NOT ASSESSED
over Conditional. Both recommend gate-check release before team-release, since
stage remains Polish. Do not create a gate result or silently change project.stage.

## Further migration coverage

Assess console-only scoping, early-stage/minimal omissions, explicit source-policy
selection, no-argument normal save, autonomous confirmation skip, mixed failure and
unknown precedence, and existing-document preservation where B/C reveals uncovered
behavior. Local code-root/asset-root invalid overrides remain invalid rather than
falling back to src. User confirmations are not invented specialist reviews or
permission to send messages. No added mandatory giant platform matrix is implied.

## Evidence and completion

Fixtures record exact installed package/client, config provenance, minimal/guided
no-overrides default except source collaborative/standard/full variants, allowed
paths and actual source/asset files. Observe selection policy, native output,
questions/answers, no-write boundaries, counts, status and preserved files. Record
runtime/engine/human/legal evidence separately, preserve failures and gaps, and
promote catalog acceptance only after representative actual execution and required
migration assertions. Static review alone establishes implementation readiness.
