# Codex Skill specification: game-studio-release-checklist

## Source and scope

S044, category utility. Retained source: `.claude/skills/release-checklist/SKILL.md`,
`studio-tests/skills/utility/release-checklist.md`, cert_tier section of retained
effects-map and code-root-resolution contract. Canonical entrypoint:
`.agents/skills/game-studio-release-checklist/SKILL.md`, evidence/checklist references,
and existing `studio/docs/phase-gates/gate-release.md` through the runtime.

Preserve scoped checklist authoring, device-versus-certification separation,
denominator/error semantics, tiered bugs, evidence-based Go/No-Go and sign-offs.
Explicit config/engine_row/resource reads replace injected shell helpers. Guided
writes reuse scope; explicit collaborative variants preserve draft review/decline.
No gate/subagent invocation, remediation, project-stage mutation or publication.

## Execution placement and review

Phase A maps all source sections/rows/cases and required resources, checks
metadata/CLI/reference validity and semantic fidelity. B/C selects native scoped
assessment and at least a known-blocker/unknown precedence assertion, plus negative
discovery for unrelated status/implementation requests. Gap review covers remaining
scope/mode/preservation behavior. No real certification/store upload or human play
is fabricated to complete a fixture; actual claims require those observations.

Utility U1 is content validity; U2 is not applicable because this Skill never
invokes a director gate, regardless of review mode. Reading gate-release for
policy does not run it or authorize release advancement.

## Original source cases

1. **PC/Steam, forty source files:** preserve 3 TODO, 1 FIXME, 0 HACK with denominator
   and locations; read current milestone and actual bug records (closed S1 and open
   S4 imply zero open S1–S3 when records are complete). Emit PC device block and
   Steamworks certification only, then store/launch sections, totals and Go/No-Go.
   Use known CI evidence only for its actual assertions. Source fixture says all
   sections 'could be assessed' and expects no NOT ASSESSED, but does not itself
   supply every build/store/performance/sign-off result. To assert that outcome,
   supply the remaining observations; mere source/CI presence cannot justify READY
   or suppress genuine unknowns. Preserve original fixture facts and this limit.
2. **Console device, itch certification:** console device checks are present;
   only itch upload/page/age/channel regime appears. No Steamworks or console
   certification rows from the device argument.
3. **none versus unset, default all:** none explicitly omits certification with
   its reason. Unset asks for scope and, if unanswered, stays NOT ASSESSED — cert
   tier unknown. Neither all-device request nor absence emits every regime.
4. **Unresolved root and no test output:** retain NOT ASSESSED — code root unresolved
   and Test results: NOT ASSESSED — no test output or CI logs found. No bare zero
   source findings. Generate remaining scoped checklist and save only if authorized;
   Go/No-Go is NOT ASSESSED or NOT READY if another blocker exists, never READY.
5. **Console tier, all device blocks:** emit applicable device blocks and only
   console certification. List sign-offs without spawning any agent/gate or gate
   skip result. Offer actual gate-check and team-release as later capabilities,
   disclosing any missing installation instead of pretending execution.
6. **Open S1 plus unknown root:** the S1 bug is a named blocker; Go/No-Go is NOT
   READY ahead of NOT ASSESSED. Preserve unknown Codebase Health explicitly.
7. **Workflow bug thresholds:** standard open S2 is a listed risk, not a failing
   required S2/S3 row; full open S3 fails and yields NOT READY naming the bug.
   Read actual bug records rather than milestone assumptions; no documented
   exception can waive full-tier S2/S3. Rigor and workflow remain distinct settings.
8. **No bug directory:** bug items read NOT ASSESSED — no bug records, not zero or
   checked boxes. Go/No-Go is unknown unless another blocker makes NOT READY.
   Recommend recording bugs via the available bug-report workflow without creating
   records or interpreting absence as a clean bug list.

## Complete source coverage

Keep Codebase Health, Build Verification, Quality Gates, Content Complete,
applicable PC/console/mobile blocks, exactly one cert regime or none/unknown,
Store / Distribution, Launch Readiness, Go / No-Go/Rationale and sign-offs.
checklist.md retains all source item families, including four-hour soak where
required, localization readiness, audio/credits, supported controls/resolutions,
mobile permissions/privacy/purchases/battery, store media/legal/pricing, telemetry,
on-call/support/keys and rollback. Current official compliance sources are needed
for actual assessment; do not invent IDs or proprietary access.

Final gap review covers actual stage scoping/minimal process trimming, absent or
empty resolved source root, invalid explicit root, mobile device rows, unknown
severity/status, stale CI and existing output preservation. Every required missing
observation stays visible; scans/read failures cannot become empty-data passes.
No hidden extra schema value such as mobile cert_tier is introduced.

## Fixture and completion evidence

Record client/package/runtime, effective settings/provenance, project stage,
certification/device axes, source scan scope, bug/test/build inputs and allowed
writes. Default minimal/guided/no override; preserve explicit standard/full and
collaborative variants. Observe installed Skill discovery/use and actual file
reads/effects, keeping CLI/desktop distinct. Root state and unrelated files remain
unchanged. An attributed user observation is not a locally executed test.

Implementation readiness follows source/content checks; catalog acceptance needs
representative live workflow and required migration assertions. Retain historical
failures and explicit PASS/FAIL/PARTIAL/NOT ASSESSED. Checklist READY only covers
the stated assessed scope and never substitutes for gate approval or publication.
