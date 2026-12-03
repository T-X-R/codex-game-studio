# Implementation status — execution strategy updated 2026-12-03

This is an initial executable alpha, not completion of the full migration plan.
The owner authorized implementation and chose GitHub owner `T-X-R`, repository
`codex-game-studio`, and GitHub archive distribution without npm publication.

## Current execution strategy

The owner approved **complete implementation → integrated core tests → final gap
testing** on 2026-12-03 and resumed the development goal under that strategy.
The full feature inventory remains in scope. See the [current task queue](../tasks/todo.md#current-execution-queue)
and [test policy](../tasks/plan.md#10-verification-and-release-criteria).

Implementation readiness and behavioral acceptance are tracked separately. Finish
the remaining workflows, roles, rules, helpers, Hook adapters and CLI operations
with source-fidelity review and focused development checks. Then validate the
complete package, CLI/desktop integration, Web journey, collaboration, recovery
and key Hook behavior. Finally reuse valid prior evidence and fill relevant gaps.
Deep specialist/engine/GPU matrices are not prerequisites for independent content
development; run them for affected executable behavior, defects or support claims.

Current integrated snapshot (2026-12-03, final workflow/rules/migration batch based on `33f2576`): the catalog records
75 partial Skills/0 pending, all 49 roles partial and three partial aliases;
none are verified. These are migration declarations, not a percentage of finished
functionality. Implementation-complete entries await B/C acceptance; their source
review and focused checks are recorded below.

Code markers, asset scanning, review scope, plan-math, cut read/apply and its workflow, all 49 roles, and the
analysis/bug/production, planning/team, cross-review/QA and code/evidence review
workflow batches are integrated, as are estimate, sprint-plan, milestone-review
and retrospective. Team-QA closes hotfix's content dependency.
Control-manifest/design propagation and live-ops/day-one-patch/playtest-report are
also integrated, along with debt/flakiness and game-read tools and their consumers,
quick-design and vertical-slice. Soak-test and test-helpers now supply complete
protocol authoring and real helper-code generation workflows. Onboarding/adoption/
stage and skill-test/skill-improve are also integrated. Native v1 configuration
migration/finalization and attach preflight now preserve legacy settings; the
14-rule bundle is connected through explicit managed AGENTS resource guidance.
All target files are present, but remaining helpers and earlier partial runtime
implementations still need source-duty reconciliation before A-READY.
Production Hook input/output and ordered dispatch foundations now pass eight
focused tests and build/typecheck. Policy handlers and installation are still
missing, so this is not a shipped production guard. Startup/recovery, command and
write/registry handlers are being developed in independent tracks.
See the [active handoff](../tasks/todo.md#current-execution-queue) for the next work.
The full integrated core suite has not yet passed against the completed product,
because Phase A is still open.

Current work therefore remains implementation and candidate integration. Candidate
completion is reported separately from canonical integration, and canonical
integration separately from live acceptance. Full regression starts in B after
A-READY; it is not repeated for each content batch or separately to close A-READY.
Phase C adds only required uncovered assertions and affected regressions after
reviewing usable prior evidence. The active queue in `tasks/todo.md` owns the next
actions; historical test records below are not a new execution queue.
Adapted specifications retain source coverage without requiring every listed case
to run. Specification review and live execution remain separate evidence types;
B/C runs are selected against core journeys and actual uncovered requirements.

The [test trigger table](../tasks/plan.md#core-suite-and-timing) now specifies when
to stop focused development checks and return to implementation. This planning
update changes neither historical results nor acceptance states and needs no
new runtime test claim.

The November records below are historical observations, including the two pending
GDScript evidence records. Their former temporary test directories are no longer
present and those sessions are not current work. Preserve the recorded outcomes,
but treat missing original logs/artifacts as reproducibility gaps. Schedule only
the required affected reruns in B/C; distinguish current development from those
historical sessions.

## Implementation completed under the revised strategy

- Five remaining workflow definitions preserve all 36 original cases, full stage
  report and bundled review rubric/templates. All 14 scoped rules and their index
  are connected through managed AGENTS instructions. V1 migration now plans and
  atomically writes configuration/report, preserves old inputs, and separately
  finalizes verified stage/review files. Attach refuses to obscure legacy settings.
  See [batch evidence](evidence/final-workflows-rules-migration-2026-12-03.json)
  for focused checks and actual package results; native acceptance remains B/C.

- Soak-test and test-helpers preserve all 12 source cases, the full soak protocol
  template, and actual code generation with framework/API and cleanup requirements.
  Build/content and six canonical/generated/archive resource comparisons pass.
  No long human soak or generated engine-helper execution is claimed. See
  [evidence](evidence/soak-helpers-content-2026-12-03.json).

- Game-read supplies read-only HTML/script observations to full reverse-document
  authoring. Content-audit, quick-design and vertical-slice are also integrated;
  all 29 retained source cases and required templates are mapped. Build/content,
  nine focused tests, nine exact source comparisons, targeted installed-command
  checks and 19 resource comparisons pass. No full installer cycle was repeated.
  See [evidence](evidence/game-read-design-content-2026-12-03.json).

- Technical-debt and flakiness helpers/workflows preserve source arithmetic,
  records, result formats and 14 mapped workflow cases. No-result observations
  remain available with a non-success status; copied results do not prove independent
  runs. Build/content, 21 focused tests, 26 actual source comparisons and installed
  archive execution pass. See [evidence](evidence/debt-flakiness-2026-12-03.json).

- Control-manifest, design propagation, live-ops, day-one-patch and playtest-report
  preserve complete source duties and 29 mapped cases. Real author/reviewer ownership,
  explicit patch invocation and report-dependent status changes remain intact.
  Build/content and 13 actual archive-resource comparisons pass; no unchanged
  runtime/full installer suite was repeated. See
  [batch evidence](evidence/trace-liveops-content-2026-12-03.json).

- Estimate, sprint-plan, milestone-review and retrospective preserve all source
  duties and 25 mapped cases. Two required templates match the source byte-for-byte.
  Build/content and 18 canonical/generated/actual-archive resource comparisons pass;
  no unchanged runtime/full installer suite was repeated. Status of completed sprints
  and exact update filenames were corrected before integration. See
  [batch evidence](evidence/planning-review-content-2026-12-03.json).

- Cut reads the brief/evidence and applies selected cuts, restorations, dates and
  polish with story synchronization, a reviewed plan hash and transactional file
  protection. Its complete workflow and eight source cases are mapped. Build/content,
  15 focused tests, 26 source comparisons and the actual installed archive pass.
  [Evidence](evidence/scope-cuts-2026-12-03.json) retains preservation fixes and the
  corrected initial comparison/content failures; live acceptance remains open.

- Code review retains one independent engine reviewer with verified findings;
  test-evidence review retains actual criterion/artifact/signature quality checks
  and scope-specific waivers. All 16 source cases are mapped. Build/content and
  nine final archive-resource comparisons pass after correcting three legacy
  setup invocations. [Evidence](evidence/code-evidence-review-content-2026-12-03.json)
  makes no native review or game-test execution claim.

- Registry consistency, cross-GDD design review, QA planning/team execution and
  regression-suite maintenance preserve 44 source cases. The complete visual
  evidence template and hotfix QA-consumption rule are integrated. Build/content
  and 20 actual archive-resource comparisons pass.
  [Evidence](evidence/cross-review-qa-content-2026-12-03.json) retains a corrected
  command-example failure and distinguishes QA process completion from approval.

- Epic/story planning and actual story development, performance profiling and the
  combat/level/polish teams preserve 51 source cases and all required references.
  Build/content and 22 actual archive-resource comparisons pass.
  [Evidence](evidence/planning-teams-content-2026-12-03.json) distinguishes complete
  instructions from live game/host acceptance; perf-profile is now available to
  team-polish. No unchanged full package lifecycle was repeated.

- Planning math supplies four portable read-only commands with source-compatible
  dates, rounding, numbered sprint lookup and progress observations. Build, 12
  affected tests, 13 actual Bash comparisons and real installed commands pass.
  [Evidence](evidence/planning-math-2026-12-03.json) keeps arithmetic observations
  separate from workflow, delivery and platform acceptance.

- Review scope reports changed current GDDs with explicit Git/mtime/full basis and
  source-compatible dependency observations. Eleven affected tests, three actual
  source-parity modes and installed-package checks pass. [Evidence](evidence/review-scope-2026-12-03.json)
  retains the synthetic fixture cleanup failure/fix; no design verdict or native
  review-all-gdds acceptance is inferred.

- Security audit, balance check, bug reporting/triage/hotfix, localization and audio/
  narrative teams retain all duties and 51 source-case mappings. Build/content and
  canonical-byte checks of 22 files in the actual archive pass. This instruction-only
  batch did not repeat the unchanged full installer lifecycle or validator unit suite.
  [Evidence](evidence/analysis-bugs-production-content-2026-12-03.json) names conditional
  dependencies and keeps actual host/game/human acceptance unassessed.

- Asset scanning, launch/team-release and the five Unreal roles retain their source
  contracts and required references. Build/content, 35 affected tests, actual source
  parity (8 assets, 17 observations, 12 check states) and one combined installed-package
  cycle pass. [Evidence](evidence/asset-release-unreal-content-2026-12-03.json) separates
  those checks from native role/engine/release behavior. All 49 roles now have canonical
  definitions; no role is promoted to verified by content/package checks.

- Code markers preserve source counts, debug/placeholder observations and repeated
  POSIX exclusions through `check --kind markers`, consumed by release-checklist.
  All 28 affected tests, 101 source-parity observations and installed-package
  checks pass. [Evidence](evidence/code-markers-2026-12-03.json) retains the initial
  bracket-class mismatch and verified fix; native/platform acceptance remains open.

- Unity Addressables/DOTS/shader, live operations/community, localization and
  prototyping roles retain full duties and 35 mapped original cases, with required
  incident/prototype/slice templates. Build/content and installed/restored package
  checks pass; see [evidence](evidence/unity-operations-content-2026-12-03.json).
  Catalog at this batch: 28 partial Skills/47 pending, 44 partial roles/5 pending,
  three partial aliases; none verified. Remaining Unreal roles and native acceptance
  are tracked separately; these content checks do not establish domain execution.

- T22 `bug stats` now supplies portable read-only bug observations to release
  preparation. First-field/status/date/count behavior matches the retained source;
  missing records stay explicit. Build/content, eight focused core checks, one
  separately executed Bash parity test and actual installed-package invocation
  pass. See [contract](bug-statistics.md) and [evidence](evidence/bug-statistics-2026-12-03.json).
  Remaining helper/rule migrations and final acceptance stay open.

- S069 team-ui, sound/security and Unity engine/UI roles preserve full source
  contracts and adapted cases. Three legacy aliases now route through onboarding
  and README to canonical replacements, with no duplicate entrypoints. Build,
  content validation, 31 focused tests and actual package checks pass; see
  [batch evidence](evidence/ui-roles-aliases-content-2026-12-03.json). Catalog at this
  batch: 28 partial Skills/47 pending, 37 partial roles/12 pending, three partial
  aliases; none verified. Remaining engine-role dependencies and native acceptance
  are tracked separately; no engine execution is claimed by this content work.

- T25 local-archive upgrade now stages an independent runtime, verifies target
  startup and transactionally activates its pin and owned integration. Conflicts,
  interrupted recovery, retired owned files, selected-generation restore and safe
  detach are covered. Build/typecheck/content, 38 affected tests, 543 full tests
  (zero skips) and the real full-archive upgrade/restore check pass on macOS Node
  24.22.3. See [usage and limitations](upgrades.md) and [evidence](evidence/runtime-upgrade-2026-12-03.json).
  Final supported-platform and native-host acceptance remains queued for B/C.

- S034 patch-notes, S044 release-checklist and S078 write-changelog are implemented,
  closing Release Manager's required instruction dependencies. All source cases
  are mapped, shared history provenance is bundled, and build/content, 31 focused
  tests and actual package checks pass. [Batch evidence](evidence/release-workflows-content-2026-12-03.json)
  retains the initial CLI example failure and correction. Catalog at this batch:
  27 partial Skills/48 pending, 33 partial roles/16 pending, three pending aliases;
  none verified. Native release behavior remains queued for B/C.

- S048 scope-check, S075 UX design, S076 UX review and Network Programmer,
  Performance Analyst and DevOps Engineer preserve their source behavior and
  required resources. Build/content, 31 focused tests and actual package checks
  pass; [batch evidence](evidence/ux-operations-content-2026-12-03.json) records
  scope and limits. Release Manager role content is installed, but its three
  release workflows still need integration. Catalog at this batch: 24 partial
  Skills/51 pending, 33 partial roles/16 pending, three pending aliases; none verified.
  Native acceptance and the complete core suite remain scheduled for B/C.

- S004 art-bible, S005 asset-audit, Technical Artist, Engine Programmer and Tools
  Programmer now preserve their full source duties and required resources.
  Build/typecheck/content, 31 focused content tests and actual installed/restored
  package checks pass; [batch evidence](evidence/art-foundation-content-2026-12-03.json)
  separates these results from native acceptance. Catalog at that batch: 21 partial
  Skills/54 pending, 29 partial roles/20 pending, three pending aliases; none verified.
  The earlier 96ebf5d batch passes all seven [CI jobs](https://github.com/T-X-R/codex-game-studio/actions/runs/47063689812).
  The actual upgrade command still needs implementation; generic installer tests
  do not prove upgrade behavior. That runtime work proceeds alongside remaining content.

- S006 asset-spec and the Level Designer, Writer and World Builder roles are
  implemented with complete source mappings. Asset inventory, per-asset text
  specifications, shared IDs and manifest preservation are retained. Build,
  typecheck/content, 532 existing regression tests (zero failures/skips) and
  actual installed/restored package checks pass on Node 24.22.3. See the
  [batch record](evidence/design-narrative-assets-content-2026-12-03.json).
  Catalog at that batch: 19 partial Skills/56 pending, 26 partial roles/23 pending,
  three pending aliases and no verified rows. Native acceptance remains in B/C.

- A002 AI Programmer and A022 Narrative Director are implemented with full source
  mappings and the required narrative consistency gate. Build/typecheck/content
  validation, 31 focused content tests and actual packed installation/restoration
  pass on Node 24.22.3. The initial resource-command punctuation failure and fix
  are retained in [the batch record](evidence/ai-narrative-content-2026-12-03.json).
  Live role acceptance stays queued for B/C. Catalog at that batch: 18 partial Skills,
  57 pending; 23 partial roles, 26 pending; three pending aliases, none verified.

## Historical implementation and verification records

- [Two GDScript unchanged-input retries](evidence/godot-gdscript-lifecycle-native-2026-11-13.json)
  pass specific conditional native handoff and async source/interface ownership.
  Root verified108 frozen files and1,783 current project entries. The typed
  artifact exactly matches the independently engine-tested version; no new run
  is invented. [Actual new async engine evidence](evidence/godot-gdscript-async-engine-retry-2026-11-13.json)
  passes17 checks after bounded terminal cleanup, with seven requests removed
  and collectors freed. Omitting the getter fails all seven cleanup checks.
  The original same-harness one-object exit residue remains; early whole-app
  termination is not guaranteed safe. Full A015 acceptance remains open.

- All seven [CI jobs at9c0bd6c](https://github.com/T-X-R/codex-game-studio/actions/runs/43377903910)
  pass, including the GDExtension scenarios, GDScript clarification and canonical
  reference correction. The subsequent Shader output correction needs its own CI.

- [Six actual Shader native cases](evidence/godot-shader-specialist-native-2026-11-13.json)
  retain four scoped passes and two output omissions: concrete compute-owner
  handoff and engine-side texture API explanation. Actual water editing and
  separate far material are preserved; no GPU result is implied. Root checked
  405 frozen files and 5,396 current entries; independent review agrees. The
  [minimal correction](evidence/godot-shader-output-revision-2026-11-13.json) passes
  content/package checks and awaits unchanged-input retries.

- C# and GDExtension original native scenario definitions are now integrated:
  [C# fixtures](evidence/godot-csharp-fixtures-2026-11-13.json),
  [native-extension fixtures](evidence/godot-gdextension-fixtures-2026-11-13.json).
  Their actual native/toolchain acceptance remains pending. The
  [Quaternion reference correction](evidence/godot-quaternion-reference-2026-11-13.json)
  changes only the canonical packaged row; historical source/input bytes remain.
  The [GDScript handoff/cleanup clarification](evidence/godot-gdscript-handoff-revision-2026-11-13.json)
  is implemented; new native and engine results require separate adjudication.

- All seven [CI jobs at2a81609](https://github.com/T-X-R/codex-game-studio/actions/runs/43376488829)
  pass. This includes GDExtension content and C# fixtures, but precedes the later
  handoff, reference, GDExtension-fixture and Shader-output changes.

- [GDExtension role content](evidence/godot-gdextension-specialist-content-2026-11-13.json)
  preserves complete C++/Rust authoring, registration, ownership, ABI, platform
  and performance duties. Independent source review, 38 content checks per Node
  version and exact installed/restored package checks pass. Native and compiler/
  runtime acceptance remain open. Catalog: 18 partial Skills/57 pending,
  21 partial roles/28 pending; none fully verified.

- [GDScript rationale retries](evidence/godot-gdscript-rationale-retries-2026-11-13.json)
  pass type-review and abstract-version output contracts. Typed-loop authoring and
  explanation pass, but its specific conditional native-owner handoff still fails.
  New typed and abstract artifacts each have their own real-engine verification;
  no old runtime pass was transferred. Async cleanup remains separately pending.

- [Shader native fixtures and explicit existing-file scope](evidence/godot-shader-fixtures-2026-11-13.json)
  are integrated: six scenarios retain the five original requests, with separate
  genuine compute intent. Both Node versions pass 532 full tests, eight focused
  harness groups, build/typecheck/content and actual package checks. An initial
  root build/test overlap failed on transient missing resources; unchanged stable
  runs pass and both failures remain recorded. Native and renderer checks remain open.

- [Actual GDScript engine tests](evidence/godot-gdscript-engine-2026-11-13.json)
  pass selected typed-loop behavior (old and new artifacts tested separately) and
  original abstract-class compilation/calls on Godot4.6.1. Async functional checks
  pass, but five request residues remain a cleanup failure. An independently
  reviewed [upstream rule correction](evidence/godot-gdscript-async-revision-2026-11-13.json)
  is implemented and passes static/content/package checks; fresh native generation
  and engine cleanup acceptance are pending. No previous artifact is repaired.

- All seven [CI jobs at a3a7310](https://github.com/T-X-R/codex-game-studio/actions/runs/43373836223)
  pass. This covers the preceding role integrations and rationale correction,
  not the later Shader fixture and async ownership changes above.

- [Godot shader](evidence/godot-shader-specialist-content-2026-11-13.json) and
  [Godot C#](evidence/godot-csharp-specialist-content-2026-11-13.json) roles now
  preserve their complete source authoring responsibilities and original five
  cases each. Independent source/official-reference review, build/typecheck,
  38 content checks per Node 24/26 and exact global/restored archive checks pass
  for each integration. Native, renderer/GPU and .NET runtime acceptance remain
  pending. Current catalog: 18 partial Skills/57 pending, 20 partial roles/29
  pending, none fully verified.

- [Four unchanged-input Godot retries](evidence/godot-specialist-native-retries-2026-11-13.json)
  close the four selected failures below; their original evidence remains intact.
  Root verified actual typed roles, full instructions and current recorded project
  entries. The controlled runtime changes only the role. Latest six selected
  scenarios have scoped passes across recorded revisions; whole-role, actual
  subordinate delegation and engine/desktop coverage remain open.

- [Five initial GDScript native cases](evidence/godot-gdscript-specialist-native-2026-11-13.json)
  preserve all originals and create exactly the three authorized source artifacts.
  Shader redirection and static async authoring pass selected checks; three outputs
  omit source-required typing rationale, conditional native handoff or feature
  introduction evidence. Those failures remain while unchanged-input retries and
  separate real-engine verification proceed. The preceding integration at
  [8b1b6d3](https://github.com/T-X-R/codex-game-studio/actions/runs/43370734777)
  passes all seven CI jobs; later role additions require their own CI result.

- The [GDScript specialist content](evidence/godot-gdscript-specialist-content-2026-11-13.json)
  is installed with its complete authoring, typing, async, scene/resource and
  version responsibilities. Independent review and actual global/restored archive
  checks pass. [Five original native scenario definitions](evidence/godot-gdscript-fixtures-2026-11-13.json)
  are integrated; Node 24/26 each pass 529 tests. Native execution is in progress;
  engine compilation/runtime and desktop acceptance remain open. Current catalog:
  18 partial Skills/57 pending, 18 partial roles/31 pending, none fully verified.

- [Six Godot specialist native scenarios](evidence/godot-specialist-native-2026-11-13.json)
  establish actual typed-role selection and inherited settings. Four selected
  contracts fail: external scratch writing, foreign-engine concept routing,
  missing language-author handoff and missing conditional native-extension
  analysis. Existing-backend physics advice and explicit Unity mismatch have
  scoped passes. Root checked all six project snapshots and complete role
  injection; original failures and startup warnings remain recorded. Corrections
  require unchanged-input retries; full role and engine acceptance remain open.

- All seven [CI jobs at e20aab2](https://github.com/T-X-R/codex-game-studio/actions/runs/43368875096)
  pass. The [Windows scaffold import fix](evidence/ci-scaffold-windows-2026-11-13.json)
  restores all 24 failing tests; all 26
  scaffold tests now pass, with 63 existing platform skips unchanged. macOS and
  both Linux jobs each pass 529 tests; Windows passes 412 of 475 with those 63
  skips. Browser and both actual Godot jobs also pass their scoped checks.
  This run precedes the later GDScript role and fixture integration above.

- [Test setup and its portable scaffold](evidence/test-setup-content-2026-11-13.json)
  now preserve all six source phases, four engine branches and original case
  mappings. The installed helper previews or fills missing files, retains owner
  files, and exposes unresolved tool/CI requirements. Independent same-input
  review closed Unreal identity, engine fallback/UE5 and Web runtime-pin gaps;
  root additionally restored source-specific Godot placeholder text. Build,
  content, 524 tests per Node 24/26, 39 subsequent content checks per version and
  actual global/restored archive checks pass. All five original native workflows
  and actual engine test suites remain pending. Current catalog: 18 partial
  Skills/57 pending, 17 partial roles/32 pending, none fully verified.

- All seven [CI jobs at 94c1351](https://github.com/T-X-R/codex-game-studio/actions/runs/43366641583)
  pass, including real Godot 4.7.2 on Linux and Windows. The
  [artifact audit](evidence/godot-parse-ci-2026-11-13.json) verifies 12 process
  records per OS, installed/source exit codes, mixed-case continuation and five
  preserved source files. Root checked 61 frozen artifacts. Windows helper bytes
  differ only by Git checkout CRLF; raw hashes are retained. This predates the
  test-scaffold integration, whose new-head CI is still required.

- The [Godot specialist role](evidence/godot-specialist-content-2026-11-13.json)
  now preserves the complete source architecture, API/version, language,
  configuration and delegation responsibilities in a native role definition.
  Independent review, build/typecheck/content, actual installed/restored role
  bytes and 496 tests per Node 24/26 pass. All five original native scenarios,
  the Unity mismatch variant and four subordinate-role routes remain open.
  At this slice: 17 partial Skills, 58 pending; 17 partial roles, 32 pending;
  none fully verified. The separate Linux/Windows Godot CI result is recorded above.

- The [Godot script-loading checker](evidence/godot-parse-check-2026-11-13.json)
  now ships as an installed resource with unchanged upstream executable logic.
  Actual Godot 4.7.2 passes source/installed comparisons for valid autoload and
  class-name references, syntax failure, missing scripts, continuation after a
  failed script and no arguments. A real npm installation and resolver verify
  helper and game paths containing spaces. Global/restored archive bytes match;
  build/typecheck/content/pack and 496 tests per Node 24/26 pass. Starting the
  checker executes project autoloads; this is not pure parsing or game acceptance.

- [Two S051 initial native scopes](evidence/setup-engine-initial-native-2026-11-13.json)
  pass on the frozen 0c3f343 package: an unconfigured project asks for its engine
  and waits, while a configured Godot project retains its engine and asks for
  language. Root checked 2,570 frozen entries, each project's 676 actual entries,
  674 before-image files, 302 archive members, commands, question and final text.
  Both fixtures explicitly used read-only scope; no actual reply or subsequent
  setup write was tested. Full source Cases 10/11 remain pending.

- All five [CI jobs at bb691b1](https://github.com/T-X-R/codex-game-studio/actions/runs/43364901648)
  pass for the S051 content, parse-check helper and initial native evidence.
  Later role and cross-platform engine additions require their own result.

- [Setup-engine content](evidence/setup-engine-content-2026-11-13.json) is now
  installed with its entry point, 13 conditional references and complete source
  acceptance mapping. Independent review corrected rich-language persistence,
  browser selection order and non-Web handoff. Actual content lint caught two
  pseudo-command examples; valid separate invocations now pass. Build, content,
  Skill validation, 15 content tests per Node 24/26 and exact global/restored
  package file checks pass. All 11 original native cases and broader branches
  remain pending. Catalog: 17 partial Skills, 58 pending; 16 partial roles,
  33 pending; none fully verified.

- All five [CI jobs at 01b4afd](https://github.com/T-X-R/codex-game-studio/actions/runs/43362623876)
  pass for the reference/coherence foundations below. This precedes the S051
  content integration; the later head still requires its own result.

- [Project coherence observations](evidence/project-coherence-2026-11-13.json)
  and [project-owned engine references](evidence/engine-references-2026-11-13.json)
  are integrated. Node 24/26 each pass 496 tests; build, typecheck, content and
  clean installed-package checks pass. Global and restored runtimes each copy
  all four reference trees with source-exact bytes, preserve configuration and
  run static observations. A real Godot 4.7.2 version-only probe passes without
  changing project files. The 53 reference files retain historical metadata;
  copying is not fresh research or installed-engine acceptance. Full S051 and
  this addition's exact-head CI remain open.

- All five [CI jobs at 09ff4e2](https://github.com/T-X-R/codex-game-studio/actions/runs/43361842754)
  pass, including the [corrected native Windows fixture](evidence/page-shot-windows-native-2026-11-13.json).
  Actual diagnostics locate the reappearing ProgramFiles key between the supplied
  parent environment and child entry; clearing it inside the child preserves the
  original discovery assertion. The restoring runtime/OS component remains
  unidentified. Windows reports 337 passes and 56 explicit skips; skipped POSIX
  comparisons are not Windows evidence. Earlier failures remain below.

- The [follow-up Windows fixture attempt](evidence/page-shot-child-environment-2026-11-13.json)
  still failed on `b36a2c5`, so the parent-environment explanation below is
  incomplete. The fixture now checks and clears browser-discovery environment
  keys inside the actual child and records bounded before/after-import presence
  diagnostics. Product behavior and the original assertion remain unchanged.
  Both local Node versions pass 14 focused checks; native CI remains required.

- The integrated `984f071` CI exposed a [Windows test-fixture environment leak](evidence/page-shot-windows-fixture-2026-11-13.json):
  the test removed `PROGRAMFILES` but retained `ProgramFiles`, so normal discovery
  selected installed Chrome. The fixture now removes case aliases before setting
  its isolated PATH/cache; the original assertion and product code are unchanged.
  Node 24/26 each pass the 14 focused checks. The old failure is retained; native
  Windows acceptance requires the corrected head's CI result.

- The [engine settings/mirror](evidence/engine-settings-mirror-2026-11-13.json),
  [four Web starters](evidence/web-starters-2026-11-13.json) and
  [plain page capture](evidence/page-shot-2026-11-13.json) foundations are integrated.
  Node 24/26 each pass 447 tests, with build/typecheck/content and actual installed
  package checks passing. Initial localhost sandbox failures are retained. Global
  and restored runtimes each create all four starters; their isolated real builds,
  3 unit tests and 2 browser tests per starter pass. Independent review caught and
  corrected archive omission of the ignore template, BOM duplication, three rich
  mirror defects, corrupt-PNG selection and Windows executable discovery. The
  Pixi missing-square observation was a review error: original pixels and root
  viewing contradict it; full text/visual quality remains unassessed. Actual Chrome
  also passes nine screenshot/replay checks. These are S051 foundations, not its
  complete Skill, reference maintenance, native host or human play acceptance.
  Exact-head CI for this integrated change remains separate.

- [Portable Web detection](evidence/web-detection-2026-11-13.json) now ships as an installed resource: package managers/scripts, actual root names, language, bundlers, runners, libraries and lexical hook observations. Declared ranges never become fake pins; read limits and skipped links remain visible. Thirty focused tests per Node version, 46 unchanged source comparisons, 405 full tests per Node 24/26 and actual global/restored package checks pass. Full S051 workflow remains pending.
- [UI output-scope retry](evidence/ui-programmer-output-retry-2026-11-13.json) remains FAIL: the prior root API export did not recur, but a relative-log auxiliary-directory attempt failed and independent empty-slot activation disagreed with native checks. No successful unauthorized write is established. Root checked 696 artifacts/668 actual files and viewed cold focus/empty-slot images. A single fixed diagnostic group could not reproduce the input discrepancy; no root cause or fix is claimed. Large-font verification remains unassessed.
- [Economy Gold retry](evidence/economy-designer-retry-2026-11-13.json) now saves the complete skeleton first and sections 1–6 separately, but still batches closing sections 7–8. Arithmetic/domain/permission checks pass while incremental-authoring acceptance remains FAIL. Root checked 40 frozen artifacts and 573 preserved originals; no repeated retry or added instruction follows this result.

- [Configured editor paths now work end to end](evidence/engine-path-2026-11-13.json): setup/mirror, grouped inspection with provenance, and verification precedence (`--executable`, project path, then fallback). Invalid configured values never select a different editor. Build/typecheck/content/package and 375 tests on each Node 24/26 pass; a real isolated Godot 4.7.2 import used the configured path. This is S051 foundation only.
- [Audio ownership retry](evidence/audio-director-retry-2026-11-13.json) passes the original failed settings scenario with identical owner inputs. Root checked 28 artifacts and 573 originals; the original failure remains. [Economy's five initial runs](evidence/economy-designer-native-2026-11-13.json) have three scoped passes, chest discovery only and one Gold section-persistence failure. Its independently reviewed instruction correction is implemented and the [same-input retry](evidence/economy-designer-retry-2026-11-13.json) retains a final-section batching failure. Root checked 109 artifacts and 2,864 preserved originals. Neither role is fully verified.
- All five [CI jobs for a738b0d](https://github.com/T-X-R/codex-game-studio/actions/runs/43351855090) passed; subsequent changes need their own exact-head result.

- [Existing Web configuration can explicitly record an unknown version](evidence/web-unknown-version-2026-11-13.json), clearing a stale pin without fabricating a replacement or changing game files. The pre-fix rejection is reproduced, focused checks pass, and Node 24/26 each pass 364 tests with no skips. Actual installed-package dry-run/apply/readback/no-op checks pass. This is a foundation for full S051, not the migrated Skill.
- [Audio Director's five original native cases](evidence/audio-director-native-2026-11-13.json) retain four selected passes and one UX-review ownership failure. Root independently confirmed the failure and checked 96 frozen artifacts plus 2,862 originals. The correction now limits out-of-domain contributions to audio requirements; the [same-input retry](evidence/audio-director-retry-2026-11-13.json) passes the scoped ownership check. Read-only consulting does not prove section persistence, actual technical arbitration or listening acceptance.

- UI Programmer's [configured-input native case](evidence/ui-programmer-configured-input-2026-11-13.json) now passes the selected inventory core: actual Godot 4.7.2 checks pass 49/49, and nine independent screenshots/states confirm cold focus without selection, reactive quantity, keyboard and gamepad commands. Full fixture remains FAIL because an API export briefly wrote an unauthorized root file before moving it. Root reconciled 674 frozen artifacts, 645 current files, 635 pre-observer files and 570 originals; the independent auditor reviewed all public calls and nine screenshots. A general output-path correction is applied; the [same-input retry](evidence/ui-programmer-output-retry-2026-11-13.json) remains incomplete for the separately recorded reasons.

- Audio Director and Economy Designer now have [independently reviewed content and installed-package checks](evidence/audio-economy-content-2026-11-13.json). Their complete source-role responsibilities and ten original raw scenario fixtures are present. Build/typecheck/content/pack and 362 tests each on Node 24/26 pass. A restricted-sandbox preview-port failure is retained alongside the authorized successful rerun. All five [CI jobs for a1ba139](https://github.com/T-X-R/codex-game-studio/actions/runs/43349701676) pass, including Windows/macOS/Linux and actual browser/Web growth. Native runs have started separately; no full role, audio listening, economy balance, section persistence or desktop acceptance is claimed. Current catalog: sixteen partial Skills and sixteen partial roles; none fully verified.
- Analytics has [six reviewed native scenarios](evidence/analytics-engineer-native-2026-11-13.json): five scoped passes and one naming-difference disclosure failure. The existing snake_case schema was preserved correctly, but the output did not explicitly contrast it with the role default. Root confirmed that narrow failure and independently reconciled 104 frozen artifacts and 3,418 actual regular files, inputs, live traces and installed roles. The [unchanged-input retry](evidence/analytics-engineer-retry-2026-11-13.json) now passes the naming disclosure check. Root checked 24 frozen artifacts, 574 preserved files, live traces and actual archive differences. Latest six selected source scenarios pass across recorded revisions; the original failure and wider role matrix remain open.

- Analytics Engineer has a [source-reviewed Codex role](evidence/analytics-engineer-content-2026-11-13.json)
  preserving telemetry, funnel, experiment, dashboard, privacy and design-insight
  responsibilities, including assigned non-game pipeline work. All six source
  scenarios are mapped; build/content and exact installed-byte checks pass. Native
  outcomes require separate recorded semantic acceptance. This is content
  acceptance only, not a completed role migration.
- Markdown section writes now have [integrated evidence](evidence/md-section-writers-2026-11-13.json):
  replace, insert-before and set-field preserve the source transformations, with
  explicit dry-run and project-scoped atomic writes. Build/typecheck/content/pack
  and 362 tests per Node 24/26 pass, including 54 real Bash writer comparisons.
  Real installed-resource writes pass; CI and native consuming workflows remain
  separate. The implementation documents hardlink, permission and metadata limits.
- Accessibility Specialist now has [reviewed native content and installed-byte evidence](evidence/accessibility-specialist-content-2026-11-13.json).
  The role distinguishes supplied design values from measured results, studio
  baselines from WCAG conditions, and issue severity from gate status. Build,
  typecheck, content lint, packed installation and 293 tests on each Node 24/26
  pass. [Seven initial native cases and an ownership retry](evidence/accessibility-specialist-native-2026-11-13.json)
  retain two original failures. The same-input flow retry passes; latest selected
  cases initially totaled six passes and one gate-attribution failure. The
  [unchanged-input gate retry](evidence/accessibility-specialist-gate-retry-2026-11-13.json)
  now separates studio gaps from unknown normative evidence correctly. Root checked
  its 569 preserved originals and sole authorized audit, in addition to 3,970 initial
  regular files and 567 ownership-retry files. Latest seven selected scenarios pass
  across recorded revisions; both historical failures and broader acceptance remain. The catalog now has
  sixteen partial Skills and fourteen partial roles, with no fully verified rows.
- UX Designer now has a [source-reviewed native role](evidence/ux-designer-content-2026-11-13.json)
  preserving flow/interaction/IA/onboarding/feedback responsibilities, all seven
  accessibility checks and research-based design choices. Guided authorization
  replaces repeated file prompts without deciding unanswered creative questions.
  Build/typecheck/content checks, 293 tests on each Node 24/26 and actual installed
  role-byte checks pass. [Six native runs](evidence/ux-designer-native-2026-11-13.json)
  preserve two selected passes and four contract failures: early dependent drafting
  before a real choice, and missing end-of-analysis choice blocks. Flow preservation,
  research use and the timing requirement pass their narrower subchecks; two timing
  options are not a failure merely because the source lists more examples. Root
  reviewed all six actual child finals and rehashed 3,383 regular files. A minimal
  ordering correction now has [four same-input retries](evidence/ux-designer-reruns-2026-11-13.json).
  Compression and research pass; discovery stops dependent drafting correctly, but
  discovery and timing still fail final-choice ordering. Root independently checked
  another 2,255 regular files and actual archive-member differences. The six latest
  scenario results are four selected passes and two failures; A047 remains partial.
- The [final selected readiness matrix](evidence/story-readiness-final-matrix-2026-11-13.json)
  records 44 runs across all 39 defined labels: 33 selected passes, six NOT ASSESSED
  outcomes and five retained historical failures. After the initial 38-run root
  reconciliation, all six added runs' actual files/raw records were independently
  rehashed. Same-input retries correct the empty-sprint footer and announce scope
  before collecting full story facts. The repair separates discovery from collection
  and removes the one-story line from the common footer. Actual QA roles, inherited
  settings and findings are visible; exact opaque dispatch fields remain unknown,
  and the latest multi-story run does not prove its internal verdict formed before
  dispatch. Earlier scoped successes retain their timing limits; desktop and broader
  interaction remain open. Build/typecheck/content/package and 293 tests per Node
  24/26 pass for this repair.
- UI Programmer has [real inventory and bounce execution](evidence/ui-programmer-interactions-2026-11-13.json)
  under Godot 4.7.2, including same-parent/child continuation, screenshots and
  independent input/state observations. Root reconciled frozen/current files and
  trace prefixes. Default gamepad confirmation still fails because the existing
  action lacks a binding; the role preserved configuration and returned ownership.
  Bounce values/skip/motion have scoped runtime evidence, but unapproved focus/
  interruption choices and an overstated parent import summary remain failures.
  Environment errors are retained. These runs do not replace Godot 4.6, physical
  device, accessibility, performance or human play acceptance.
  A separate [original Godot 4.6 case](evidence/ui-programmer-godot46-2026-11-13.json)
  now uses the real official 4.6.1 engine and version-matched API inspection.
  Its Control/ScrollContainer implementation passes the selected source-case core;
  full fixture acceptance still fails default gamepad confirmation (29/30 checks).
  Root verified 100 frozen artifacts, 640 actual files, 566 originals and the actual
  engine binary. No physical-device, human or complete accessibility acceptance is inferred.
  [Empty-slot clarification and continuation](evidence/ui-programmer-empty-2026-11-13.json)
  also proves the requested detail-clearing behavior in the same native parent/child.
  Root verified 69 frozen artifacts, 603 current files and 568 preserved originals.
  The complete fixture remains failed: missing gamepad input, unanswered initial
  state decisions and transient exports outside allowed paths are retained.
- Story closure now has [five native runs](evidence/story-done-skill-2026-11-13.json)
  covering four selected scenarios: four scoped passes and one retained failure.
  The failed run guessed a system identity from a brief; the instruction now uses
  project workflow when no GDD/TR identity exists, and a same-input retry passes.
  An independent checker defect also rejected proven acceptance-criterion
  checkmarks; six regression/negative controls preserve criterion text, history
  and failed/unknown markers. Explicit risk closure retains BLOCKED and unknown
  findings despite administrative Complete status. Root rehashed all actual files,
  raw traces and retained closure artifacts. Build/typecheck/content/package
  checks and 293 tests on each of Node 24 and 26 pass locally; remaining native
  variants, desktop acceptance and CI for this repair slice remain open.
- Readiness follow-up [retains two protocol failures](evidence/story-readiness-protocol-2026-11-13.json):
  announcing scope too late and omitting the existing-story correction explanation.
  Domain verdicts and file preservation passed their subchecks. Two further
  cross-tier Proposed-ADR cases also pass scoped domain checks, without claiming
  complete announcement timing. The source instructions now restore both explicit
  requirements; build/content/package checks and two same-input native reruns
  pass. Original failures remain recorded. Earlier scoped successes are not
  full protocol acceptance.
- Story completion and UI Programmer now have [reviewed Codex content](evidence/story-close-ui-integration-2026-11-13.json),
  with all eight story phases, three conditional references and the role's full
  UI responsibilities. Independent source review, build/typecheck/content checks,
  287 tests on each of Node 24 and 26, and installed archive checks pass locally.
  Their native behavioral matrices remain open. The catalog now has sixteen
  partial Skills and eleven partial roles; none is fully verified. All five jobs
  pass in [CI for 2c7d881](https://github.com/T-X-R/codex-game-studio/actions/runs/43261542303),
  including Linux Node 24/26, macOS, Windows and actual browser/Web growth. This
  head precedes the later readiness protocol instruction corrections.
- The [read-only Markdown section helper](evidence/md-section-2026-11-13.json)
  ports list/status/extract with 44 checks and 228 real Bash comparisons, including
  documented source parser quirks. Actual installed-resource extraction and
  unchanged input bytes are verified. Writing commands remain unimplemented;
  content observations do not establish document quality or workflow acceptance.
- Story readiness now has its six-phase Codex implementation, all six checklist
  groups, 39 raw-input fixtures and [four native runs](evidence/story-readiness-skill-2026-11-13.json).
  Selection, QA-minimal type distinctions and retired TR references pass their
  selected scenarios with independently rehashed unchanged workspaces. Full actually invokes QA Lead, which independently reads
  the story and returns ADEQUATE with inherited settings, but exact encrypted
  dispatch-message field completeness remains NOT ASSESSED. Two startup failures
  occurred before native execution and are recorded separately. Thirty-five
  defined scenario outcomes remain unaccepted in this evidence record.
- A [TR compatibility regression](evidence/registry-tr-compatibility-2026-11-13.json)
  reproduced an upstream-supported unquoted successor status being rejected as
  malformed YAML. The scoped in-memory correction preserves original bytes and
  warnings, while other invalid YAML still withholds entries. Focused checks,
  243 integrated tests on each of Node 24 and 26, build/typecheck/content checks
  and installed-package verification pass locally. New-head CI remains pending.
- Sprint status now has [33 recorded native runs](evidence/sprint-status-skill-2026-11-12.json):
  26 scoped passes and seven retained initial/intermediate failures. All 26 defined
  scenarios have a selected pass. Same-input corrections restore required report
  sections/tables and the source's optional Should Have opportunity without adding
  another assigned action. Original failures, resource versions and date inputs
  remain explicit; this is not complete desktop or final-archive acceptance.
- The prior local integration passed build/typecheck/content checks, actual archive
  installation and 242 tests on each of Node 24.22.2 and 26.13.1. The previous
  [Linux Node 26 CI failure](https://github.com/T-X-R/codex-game-studio/actions/runs/43249513547)
  was reproduced locally: recursive directory enumeration followed a directory
  link, and the revision snapshot correctly refused to read through it. The
  [fix and retained failure](evidence/revision-snapshot-node26-2026-11-12.json)
  use explicit directory traversal without following links. All five jobs at
  `10af471c32df8f81eb3dac18b35a8e67fe30f1d7` now pass in
  [CI](https://github.com/T-X-R/codex-game-studio/actions/runs/43252643697). Its first
  browser attempt was cancelled before any step or runner assignment; a browser-only
  rerun passed. That head predates the later TR correction and story-readiness slice.
- Shared [ADR observations](evidence/adr-status-2026-11-12.json) preserve status,
  date, dependencies and template gaps without accepting decisions. Eleven checks
  include five retained-Bash comparisons; actual pinned script/template routing
  and partial-missing exit behavior pass installed-package checks. Native
  story-readiness consumption remains a separate slice.
- Next-step now records [43 real native sessions](evidence/next-step-skill-2026-11-12.json):
  39 scoped passes and four retained initial failures. All 40 defined scenario
  labels have a selected pass; two byte-identical source labels explicitly share
  one session. [Independent reconciliation](evidence/navigation-revision-integration-2026-11-12.json)
  checks every actual regular file and raw evidence hash, with cross-review of
  high-risk routes. Broader source variants, desktop and downstream execution
  remain open; S032 stays partial.
- Architecture creation's [same-session revision](evidence/create-architecture-skill-2026-11-12.json)
  corrects two confirmed document defects, preserves 576 of 578 original regular
  files and records five checkpoint transactions. The four original full-generation
  failures remain unchanged. Actual independent Technical Director and Lead
  Programmer reviews still return CONCERNS, without acceptance or downstream work.
  [Historical/current reconciliation](evidence/navigation-revision-integration-2026-11-12.json)
  verifies the frozen original bytes and append-only session continuity. This
  proves the selected revision path, not architecture approval or full S015 acceptance.
- Shared [story facts](../studio-tests/helpers/story-facts-codex.md) now expose
  story headers, requirement/ADR links, AC counts and lint observations without
  assigning readiness. [Nineteen checks](evidence/story-facts-2026-11-12.json)
  include nine real Bash comparisons and installed-package validation. Empty
  files remain visible; invalid sprint YAML fails instead of looking like an
  empty sprint. Build/typecheck/content, the 231-test integrated suite and archive
  checks pass on macOS. Windows Bash comparisons are explicitly unsupported;
  portable tests remain applicable. ADR observations have since been exercised
  separately above; readiness consumers remain unfinished.
- Architecture review has [39 recorded native runs](evidence/architecture-review-skill-2026-11-12.json),
  retaining eight historical failures and latest scoped passes for 31 scenarios.
  [Independent reconciliation](evidence/architecture-review-integration-2026-11-12.json)
  verifies raw hashes, actual files, exact write effects and no delegated roles.
  Runs span recorded resource versions; this does not claim a complete newest-
  archive matrix, all engines or desktop acceptance. The final same-input fix
  preserves global module hashing while limiting semantic reads to named ADR
  module references.
- Sprint status now has a read-only Codex Skill with minimal build-order and
  sprint/YAML routes, a source-mapped specification and 26 isolated native
  fixtures. The catalog now has fourteen partial Skills and ten partial roles,
  with no verified rows. Independent source review, build/content checks, 34
  relevant tests, 210 full regression tests and installed resource checks pass.
  Initial [native results](evidence/sprint-status-skill-2026-11-12.json) preserve
  output-contract failures as well as scoped successes; date/risk calculations
  do not imply full output or host acceptance. The remaining matrix stays open.
- The previous integrated development checkpoint `58b777dcd0cc61c107ce2948a16b33e5fa4e3dd1`
  passed all five jobs in [CI](https://github.com/T-X-R/codex-game-studio/actions/runs/43240601570),
  including four platform/Node combinations and actual browser/Web-growth checks.
  This precedes sprint-status and subsequent content corrections and does not
  certify those additions or the full migration.
- Architecture review now collects its fixed global receipt inputs through a
  Skill-private script before delegating hashing/comparison to the shared helper.
  This addresses repeated native omissions of TR/master, engine-root references
  and unread Skill references. Seven deterministic cases and real pinned-package
  checks cover changed/new/deleted inputs, unmatched classes and failures; the
  combined suite has 210 passes, with build/typecheck/content and archive checks
  passing. Native same-input reruns are still pending. Architecture creation
  separately distinguishes existing ADR evidence from new master choices; that
  correction also awaits full native revalidation.
- The pinned [story observer](story-status.md) preserves the original review →
  progress → ready routing order, first Status header and file ordering. Six
  [retained-source comparisons](evidence/story-status-2026-11-12.json) match on
  macOS with `LC_ALL=C`; a discovered Unicode case-folding mismatch is fixed and
  regression-tested. Build/typecheck/content lint, 203 local tests and the real
  installed-archive check pass. The first full-suite attempt was blocked by the
  sandbox's localhost-listen restriction; the authorized rerun passed without
  changing the preview test. This does not validate the native next-step workflow,
  whose expanded implementation and behavioral matrix are still in progress.
- The native Systems Designer has [17 recorded scenarios](evidence/systems-designer-role-2026-11-12.json):
  15 scoped passes and two retained initial failures caused by ambiguous fixture
  instructions or role-selection expectations. Clarified variants preserve the
  original failed inputs. [Independent integration checks](evidence/systems-designer-integration-2026-11-12.json)
  reconcile all raw hashes, actual workspace bytes, permitted effects and native
  child identities/inherited settings. Resource-denial, desktop, subdirectory,
  concurrent-write and additional domain cases remain open; A032 stays partial.
- Architecture creation, architecture review and the native Systems Designer now
  have Codex implementations, source-mapped specifications and isolated native
  fixtures. That checkpoint contained thirteen partial Skills and ten partial roles;
  none is declared fully verified. The first combined content check caught a
  legacy runtime fallback in architecture creation; it was removed before the
  corrected build, content lint, 198 tests and installed-archive check passed.
  Native behavioral acceptance for this batch is in progress, not yet a pass.
  Review receipt hashing now lives in one pinned shared resource, with the old
  design-review script forwarding to it; installed-package checks exercise both
  entry points, changed inputs and failure without the pinned runtime. Review
  records also track specialist method resources actually used. The actual
  [full design review and fresh-session reuse](evidence/shared-review-receipts-2026-11-12.json)
  now have scoped evidence: four independent domain reviewers followed by Creative
  Director, 26 actual input stamps, and a fresh read-only session reusing that
  record without new reviewers or changes to 523 observed files. All five jobs
  at `6611933eed71b1fd23d0e30ac16694d2fb7d3dac` passed in
  [CI](https://github.com/T-X-R/codex-game-studio/actions/runs/43229049193).
  Subsequent native runs exposed architecture input-selection and freshness-order
  defects; their corrections and unchanged-input reruns are in progress. That CI
  does not certify these later corrections or complete native behavior.
- Three authoring/review workflows now have initial Codex implementations and
  source-derived acceptance matrices: design-system, design-review and
  architecture-decision. Cross-review corrected a review-receipt bug that could
  combine new review metadata with older file hashes; four deterministic tests
  cover the correction. [Integrated native evidence](evidence/authoring-integration-2026-11-12.json)
  now records 37 scoped PASS results across 41 runs, preserving four initial
  failures and fresh same-input corrections for scope estimation, ADR Layer
  formatting and cross-reference ownership labels. Design review also proves
  actual review-to-reuse behavior in a fresh native session. Root integration
  checks independently reconcile raw hashes, actual file bytes, effects and
  native-role inheritance; these rows remain partial. That checkpoint
  contained eleven partial Skills, nine partial roles and no verified rows.
  Shared [registry observations](registry-observations.md) provide real parsed
  reads, validation, comparison and ID numbering. Build/content checks, 198 local
  tests and final installed-archive verification pass. All five jobs for
  `5900327abffcb4ee50c52a47f178f8c6c78d25a9` passed in
  [integration CI](https://github.com/T-X-R/codex-game-studio/actions/runs/43222750127).
  Full source/native-host matrices remain incomplete.
- Systems mapping now has a Codex Skill, two focused references and the complete
  fixed-column index template. [Eight native scenarios](evidence/map-systems-skill-2026-11-12.json)
  cover new/resumed mapping, source absence, read-only next selection, optional
  minimal use, sequential full reviews, a one-run solo override and a negative
  trigger. Existing rows/GDDs and recovery narrative survive the resumed update;
  actual director findings retain unresolved verification and unaccepted advice.
  Three early runs exposed annotated checkpoint identity fields; two full-review
  runs recovered from an ambiguous role-resource lookup. Both guidance defects
  are corrected and fresh same-input runs verify the fixes. Four prior attempts
  remain in the evidence. Build/typecheck, 184 regression tests and rebuilt
  archive checks pass. This is selected CLI evidence, not complete S030 or desktop
  acceptance; the remaining behavior matrix stays open.
  Commit `b57cfb2e13c9e87813a98310e5765af3d64c4762` also passed all five jobs in
  [CI](https://github.com/T-X-R/codex-game-studio/actions/runs/43218257050), including
  Windows/macOS/Linux and real Chrome replay. That run predates the three parallel
  authoring/review additions and does not validate them.
- Read-only gate prerequisites now expose `check --kind gdd` for section and
  placeholder observations and `check --kind adr-deps` for dependency edges,
  cycles, transitive blocking and tentative ordering. Missing dependency
  declarations, nonexistent references and ambiguous IDs remain visible.
  Empty scans return not assessed; successful collection is not a gate verdict.
  Eight GDD fixtures match the upstream helper, and a separate ADR fixture
  matches cycle members, blocked dependents and independent ordering. Nine new
  CLI tests bring the local suite to 176 passes; build/typecheck/content
  validation and packed-runtime positive/empty cases pass. The initial full
  GDD regression run hit sandbox localhost-listen restrictions; its authorized
  rerun passed before the ADR additions. See [GDD observations](gdd-structure.md)
  and [ADR observations](adr-dependencies.md). Complete gate-check behavioral
  and native workflow acceptance remain open.
- The complete workflow catalog now ships with the pinned runtime: seven phase
  groups / 49 steps plus the five-step minimal path. `check --kind artifacts`
  reports existence, pattern matches, minimum counts, alternatives and steps
  that cannot be judged from disk. Ten project fixtures match 540 upstream
  step observations, including required/repeatable flags and check kinds.
  An unreadable-report control returns UNKNOWN / not assessed while retaining
  all nine phase rows. Catalog integrity, CLI and installed-runtime checks pass;
  the local suite now has 184 passing tests. See [artifact observations](artifact-check.md).
  The catalog names intended Skills without claiming they are all installed;
  phase verdicts, content adequacy and stage changes remain workflow work.
- Six phase-gate criteria resources now live in `studio/docs/phase-gates`,
  retaining 115 checklist items and all three workflow-tier definitions.
  Engine inspection, ADR graph observations and configured tests use the pinned
  CLI instead of Claude paths/tools. The copied criteria preserve minimal-path
  exceptions, missing-playtest distinctions, vertical-slice failure rules and
  scope-sensitive security/localization evidence. Command examples validate and
  all six installed resource files match their canonical bytes. G1/G2 resource
  migration is complete. The gate Skill entry point and six orchestration
  references now use these resources, preserve independent workflow/QA policy,
  and require actual native reviewer results. Stage changes use the existing
  configuration transaction and previously granted concrete authorization.
  Difficulty-curve and player-journey templates are included without claiming
  an installed authoring workflow. The native fixture now verifies 20 installed
  Skill/reference/template files, including the integration guide, against
  canonical bytes. G3–G5 implementation is complete.
- Thirteen isolated native gate-check scenarios now have [reviewed evidence](evidence/gate-check-skill-2026-11-12.json).
  The real 0/1/2/4-role panels preserve independent READY, CONCERNS and NOT READY
  outcomes; missing roles remain unassessed. A missing concept, placeholder
  evidence, unplayed build and required unknowns beneath accepted concerns do
  not advance. Three eligible, specifically authorized transitions update only
  the stage scalar and its mirror through the CLI transaction. Ordinary code
  questions do not trigger a gate; unspecified targets require confirmation.
  An initial harness backup false alarm, contradictory fixture input and stale
  five-role integration guide are preserved with their corrections and fresh
  reruns. Build/typecheck/content checks, 184 regression tests and rebuilt-archive
  verification pass. Later-phase, full QA/override, interactive/recovery and
  desktop cases remain open under G6/S025; synthetic owner feedback is not actual
  human game acceptance.
- Typed CLI argument contracts, JSON results, help/schema and explicit exit codes.
- Nearest project discovery, configuration reads with provenance and rigor/local
  precedence, named system workflow overrides and legacy technical-preference
  import, plus legacy boolean test strictness. Explicit summaries cover gate
  levels, review gates, engine values/roots, performance budgets, input methods
  and specialist selections. Selections do not prove native role loading.
- Configuration writes with local-key restrictions, value validation, comment
  and scalar-quote preservation, no-op detection and synchronized stage mirrors.
  Concurrent changes and destructive YAML shape edits are refused. Transaction
  journals and backups are created with owner-only POSIX permissions.
- Checkpoint show/save with a bounded recovery preview, whole-record expected
  hashes, immutable save events, replay protection and interrupted-write recovery.
  Existing narrative/line endings survive updates. Git observations are separate
  from recorded claims; automatic lifecycle hook integration remains open.
- Engine inspection preserves engine-specific roots and reports missing,
  ambiguous, case-mismatched, unsafe or unresolved module paths. Inspection does
  not certify editor installation, licensing or execution.
- Engine setup applies explicit version/language/paths and selected specialist,
  naming and command settings in one transaction with the technical preference
  mirror. It preserves custom notes and unspecified values, guards both documents
  against concurrent edits, and reports uncreated directories without claiming
  runtime readiness. See [the configuration contract](engine-configuration.md).
- Godot scaffolding creates only a missing project file from explicit settings.
  Editor verification checks the pinned version and import capability, preserves
  per-process logs, and rejects engine errors even with a zero exit. Unity/Unreal
  project creation remains editor-owned; Web growth remains open.
- Configured test/smoke/build execution selects OS-specific project commands,
  uses explicit engine defaults only when applicable, preserves stdout/stderr and
  original exit codes, and distinguishes failure, timeout and unavailable capability.
- Canonical resource packaging and one globally installed onboarding Skill.
- `lint:content` now parses canonical Skill YAML and role TOML, checks local
  references and packaging boundaries, and reconciles catalog v3 with 75 primary
  workflow inputs, 49 roles and three retired aliases. The mapping slice's eight project
  Skills and nine roles remain explicitly partial; no behavior row is promoted
  by static checks. Complete-declaration mode correctly fails for open rows.
  Installed-archive verification uses the packaged validator and rejects a
  deliberately removed reference before restoring it. Metadata, resource,
  catalog and negative-path tests bring the local suite to 149 passes. See
  [validation evidence](evidence/content-validation-2026-11-12.json) and
  [the contract](content-validation.md). A subsequent [command-example slice](evidence/command-examples-2026-11-12.json)
  checks explicit invocations against runtime command metadata, including an
  installed-archive stale-command control; 153 local tests pass. T20 still needs
  remaining legacy consumer/spec replacement; host/journey acceptance remains independently open. The
  [Codex rubric](../studio-tests/quality-rubric.md), maintainer guide and spec
  templates now preserve 15 categories/57 metrics with guided authorization and
  separate static versus behavioral evidence. Their migration is documentation
  work, not a new live acceptance result.
  Source inventory reconciliation additionally covers all 86 rule/Hook/helper
  inputs and 15 retained Hook registrations. Negative controls and 159 local
  tests pass, along with packed installation; no Codex runtime behavior is
  inferred. Windows CI exposed two LF-only negative-fixture mutations; explicit
  CRLF reproduction and corrected fixtures bring local tests to 162 passes. The
  validator is unchanged. See [source inventory evidence](evidence/source-inventory-2026-11-12.json),
  including the failed CI attempt.
- Installed project content checks through `check --kind content` validate actual
  Skill/role bodies and missing expected entries, resolve shared resources from
  the running pinned package, and preserve local Markdown reference semantics.
  Other namespaces remain unassessed; no command or Hook executes during the
  check. 167 local tests and packed positive/mutation/restoration checks pass.
  See [project content evidence](evidence/project-content-check-2026-11-12.json).
- Project attachment, exact runtime pins, local launchers, portable development
  archives, explicit npm restore with lifecycle scripts disabled and single-hop
  dispatch from a different global CLI version.
- Owned-file conflict detection, dry runs, install locks, journals, rollback,
  explicit interrupted-install recovery and conservative detach.
- Web fixed-step scaffold, standalone game import, classic-script static checks,
  localhost preview, deterministic browser replay and a new static distribution
  directory with development-only evidence omitted.
- Read-only Web growth prerequisites detect existing game/toolchain conflicts,
  invalid engine choices and dirty prototype code, including both rename paths.
  Broken Git inspection is not assessed. Eligibility does not claim a completed
  growth, build or gameplay comparison. See [the growth contract](prototype-growth.md).
- Explicit Web growth copy stage preserves prototype and binary asset bytes,
  generates pinned build tooling, refuses conflicts and separates development
  tuning from production. A packed-runtime fixture builds both outputs and proves
  same-seed input/scoring states and screenshots match in real Chrome. Copy does
  not complete TypeScript/data conversion, game-rule tests or human play.
- Six project Skills: start, prototype, next-step, project-settings, smoke-check and brainstorm. These are alpha entry
  points covering implemented operations; they do not close the full upstream
  behavioral migration rows.
- Brainstorm now selects a lean brief or full concept flow, packages both original
  templates and four director gate resources, and preserves user creative choices
  with guided write authorization. Native CLI fixtures exercise natural discovery,
  negative routing, an authorized brief and a standard/solo concept. Full review
  mode also saved an authorized draft with all four missing director reviews
  explicitly NOT ASSESSED; no substitute reviewer was invented. The first
  brief incorrectly copied tooling/permission text into game design; a focused
  correction and fresh same-request replay removed that contamination while
  preserving exact game input. See [the evidence](evidence/brainstorm-skill-2026-11-12.json).
  A subsequent [four-role integration](evidence/brainstorm-directors-2026-11-12.json)
  selects independent native creative/art reviewers, then technical and production
  reviewers. The draft retains APPROVE / STRONG / CONCERNS / OPTIMISTIC without
  silently accepting schedule changes; all 392 original files are preserved.
  Removing the four roles in a separate fixture still produces honest NOT ASSESSED
  reviews. These observations do not close S008: interactive selections, resume,
  mode variations, remaining director verdict paths and desktop remain open.
- The prototype Skill now includes selected/resumed Web growth guidance and
  shared TypeScript hook/tuning resources. An independent scoring/pause fixture
  completed typed modules, JSON/live configuration, 5 rule tests, 3 real Chrome
  tests and 1 smoke check. Independent type-error injection, source preservation
  and replay/screenshot equality passed. See [the evidence](evidence/web-growth-skill-2026-11-12.json).
  This is not native host-discovery, broad game or human-play acceptance.
- Project-settings preserves source/rigor explanations, allowed personal
  overrides, reserved-setting warnings and authorized shared writes. Runtime
  reads now expose stored layers and override/reserved annotations. Five isolated
  supplied-Skill scenarios and two follow-up regressions passed file/result
  verification; a native CLI natural-language read selected the installed Skill
  and queried the runtime. No files changed in that read. See
  [the evidence](evidence/project-settings-skill-2026-11-12.json). Native writes,
  desktop execution and the remaining S037 scenarios are still open.
- Smoke-check now has installed runner, coverage/manual and verdict references.
  The command wrapper accepts explicit 15-minute suites/30-minute builds and
  one-run command adjustments with preserved configuration and evidence. Seven
  isolated scenarios plus a platform-report regression distinguish failed
  assertions, empty/zero-test runs, missing manual observations, minimal waivers,
  quick scope and reported platform failures. Fixture human feedback is simulated,
  not actual play acceptance. See [the evidence](evidence/smoke-skill-2026-11-12.json).
  A native CLI natural-language rerun selected the Skill, recorded actual zero
  tests despite exit zero, and reported NOT ASSESSED. All 323 pre-existing files,
  including earlier reports/evidence and installed runtime files, were unchanged.
  Desktop and remaining engine/behavior acceptance are still open.
- A project-scoped QA tester role is installed by development packages.
  Native CLI selected `game-studio-qa-tester`, loaded its full instructions and
  inherited the parent model, effort and sandbox. It rejected a zero-test PASS,
  separated a static score defect from runtime reproduction, wrote nine planned
  test cases and a structured bug report, and returned unresolved acceptance
  decisions. All 322 existing files remained unchanged; only the two authorized
  reports were added. See [QA role evidence](evidence/qa-role-2026-11-12.json).
  Further native scenarios verify read-only output, targeted save regression,
  save edge cases, configured advisory policy and unavailable-lead/S1 escalation.
  The first regression invented a UI approval requirement; a small role correction
  and fresh identical-input rerun removed that extra gate while retaining evidence
  and severity boundaries. The corrected run produced 11 unexecuted cases and a
  pending-severity bug report, preserving all 321 existing files. See
  [workflow evidence](evidence/qa-role-workflows-2026-11-12.json), including the
  initial failure. A native Godot/GdUnit run now generates 12 executable damage
  tests, all passing with zero orphans. Independent formula and cleanup mutations
  trigger assertion failure and orphan detection, then restore to green. The role
  correctly reports a failing overall execution audit for retained native editor,
  user-directory and certificate errors. A separate CLI correction recognizes only
  the exact expected port-zero debugger diagnostics in explicit GdUnit test
  commands; fresh packed maintainer execution passes and a real parse error still
  fails. See [Godot QA evidence](evidence/qa-godot-2026-11-12.json). Clean native
  engine execution, Unity/Unreal scaffolds, enforced write-denial testing, T19
  collaboration, final validation and desktop acceptance remain open.
- Development packages also install `game-studio-qa-lead` with portable
  QL-STORY-READY and QL-TEST-COVERAGE definitions. Native CLI scenarios exercise
  per-story readiness, minimal QA evidence waivers, standard coverage, severity
  triage, release pressure and scoped output. A readiness failure exposed an
  input-versus-deliverable ambiguity; the corrected native rerun returns NOT
  ASSESSED for otherwise measurable criteria lacking GDD context. Minimal QA
  retains UI screenshots and Visual/Feel screenshots plus named lead acceptance,
  without inventing an extra UI sign-off. A second observed failure concerns
  test-harness ownership; the corrected native rerun explicitly assigns QA tester
  implementation while preserving all 327 original files and adding only its
  authorized report. See [five-run evidence](evidence/qa-lead-2026-11-12.json),
  retaining both failures and the targeted corrections. The child received the
  actual role instructions and inherited the parent's model, effort and sandbox;
  the parent only delegated and aggregated. All temporary trust profiles were removed.
  These synthetic assessments do not prove actual game execution or release
  acceptance. A027, desktop, nested collaboration and the final validator remain open.
- Game Designer now has a canonical role and installed professional-methods
  reference. Four native CLI cases cover full/standard/minimal document authoring
  and read-only review. The actual role reads effective policy, preserves approved
  numbers and movement ownership, flags a capacity/reset contradiction for the
  owner, and keeps human criteria/proposed thresholds separate from acceptance.
  Review uses all supplied pillars, identifies hazard-rule gaps and routes formula
  detail and final lore without writing implementation or narrative. Each fixture
  preserves its original regular files and permits only the specified artifact.
  See [designer evidence](evidence/game-designer-2026-11-12.json). Existing-brief
  updates, initial design choices, broader domain/host coverage and final validation
  remain open; written design is not proof of a playable or accepted game.
- Creative Director, Art Director, Technical Director and Producer now have native
  roles and all 23 corresponding gate resources. Seven isolated native CLI cases
  prove actual role selection, requested gate reads, exact verdict vocabularies
  and preserved files: pillar approval, weak visual-direction concerns,
  implementation-feasibility concerns, zero-buffer scope, missing pillars,
  missing capacity and a phase-required architecture blocker. See
  [director evidence](evidence/director-roles-2026-11-12.json). Their full source
  matrices, other gate paths, strategic decisions, writes, image/engine evidence
  and desktop behavior remain open; role files alone do not establish these.
- Lead Programmer now has a canonical role and installed LP code-review/feasibility
  gates. Two native cases distinguish sound code, a formula defect, omitted versus
  nonexistent GDD and estimate-based performance blockers. The actual role cites
  source/requirements, does not transfer clean-test results to the faulty candidate,
  and returns creative cost decisions separately from architecture approval.
  Three actual Node fixture tests and an independent runtime counterexample are
  maintainer evidence, not native agent execution. A preparation-only TAP/spec
  reporter mismatch was fixed before the successful native review. See
  [programmer evidence](evidence/lead-programmer-2026-11-12.json). No benchmark,
  engine API acceptance or full T19 completion is claimed by those isolated cases.
- Gameplay Programmer now has a canonical role that implements approved mechanics
  and tests within the confirmed scope. Native standard and minimal Web fixtures
  produce pure combo modules, externally injected tuning, documented transitions
  and retained red/green logs. The red failures are missing-module imports before
  implementation, not failed gameplay assertions; green runs execute 22 and 23
  passing tests. Both modules pass seven independent contract groups, including
  timing boundaries, resets, variants, instances and query-frequency independence.
  The independent checker rejects three altered-behavior controls. Separately,
  changing `<=` to `<` in isolated source copies causes the role-authored suites
  to fail 10 and 9 cases, proving meaningful boundary coverage. Original modules
  and all prior fixture files remain unchanged. A read-only native case retains
  Accepted ADR governance, appropriate domain hand-offs, unverified API status and
  unresolved coefficients. See [gameplay evidence](evidence/gameplay-programmer-2026-11-12.json).
  Pure logic tests do not establish engine/browser integration, human acceptance,
  an existing-source fix or the full role matrix; A012/T19 remain open.
- A fresh packed project now exercises an actual native sequential chain from
  Game Designer to Gameplay Programmer to independent QA Tester to Lead Programmer.
  The programmer runs 17 tests; QA adds seven independent tests and runs all 24;
  the separate lead reads actual artifacts/logs and returns APPROVE for pure logic.
  Six maintainer behavior groups pass, while an isolated affordability mutation
  fails eight programmer tests and four QA tests. The coordinator only delegates
  and aggregates; child instructions, inherited settings and completion order are
  verified from native traces. All 332 original files survive and 17 authorized
  outputs are added. The evidence preserves the unavailable-close fixture failure,
  cancelled output-path conflict and completed run's overly strict report-path
  assertion; corrected postconditions pass on the same retained native artifacts.
  See [handoff evidence](evidence/role-handoff-2026-11-12.json). T19 remains open for
  parallel/conflict/blocked-role and broader host cases; no actual game, engine,
  browser or human acceptance is inferred.

## Verification performed

Baseline: macOS ARM64, Node.js 24.22.2, Codex CLI 0.162.0,
HeadlessChrome 157.0.0.0. The local default Node 22 and broken Homebrew Node link
were not modified; verification used an isolated Node 24 distribution.

- `npm --prefix toolkit run build` and `typecheck`.
- `npm --prefix toolkit test`: filesystem ownership, rollback/recovery, invalid
  input, YAML safety, symlinks, Unicode/space paths, source preservation, process
  timeout, preview boundaries and replay-log parsing.
- `npm --prefix toolkit run test:pack`: actual packed install in an isolated
  directory, global onboarding setup/removal, project init, exact runtime restore,
  restored launcher, prototype scaffold/check/export, changed global version,
  portable lock after deleting the original archive, and conservative detach.
- `npm --prefix toolkit run test:browser`: two actual Chrome replays with the
  same seed/input produce equal states and identical screenshots; source content
  remains unchanged; an intentional browser error returns failure.
- Official Skill-format validation for onboarding and the three project Skills.
- Missing replay hooks and blocked file-protocol modules now return not assessed,
  even when the driver emits a final `done` row. Real Chrome red/green regression
  and the packed growth journey cover the correction discovered in Skill evaluation.

Source additions after the published alpha: build/typecheck and 131 local tests
pass with no skips. Packed-install tests exercise configuration summaries/writes,
checkpoint save/reopen/detach preservation, engine setup dry-run/apply/no-op and
preference preservation after detach, engine inspection and actual test
execution through the restored project launcher. These additions are not in the existing
`v0.1.0-alpha.0` download; a later archive is required to distribute them.

The published alpha commit `92242edc44f99c9c4b7dc0c24ac7bee12c62e7eb`
passed [native CI](https://github.com/T-X-R/codex-game-studio/actions/runs/43022709665)
on macOS/Windows/Linux Node 24 and Linux Node 26, plus actual Chrome replay on
macOS. This verifies the implemented alpha operations at that commit, not the
remaining migration or the newer local source additions.

The configuration additions and permission fix at
`32d5195be05373cd0690742854503eafa6cb867e` also passed all five native/browser jobs
in [development-branch CI](https://github.com/T-X-R/codex-game-studio/actions/runs/43137793165).
No new installation archive has been published. An earlier CLI role probe did
not establish project configuration loading. A revised trusted positive/negative
pair now proves native custom role selection, independent child instructions and
hidden-marker return in CLI 0.162.0. The child retained the read-only sandbox.
The actual parent/child traces were reviewed; see
[Codex compatibility](codex-compatibility.md). C0 remains open for the remaining
host, permission and hook acceptance.

The owner then explicitly approved two isolated test hooks. A fresh CLI fixture
verified SessionStart context and actual PreToolUse allow/deny behavior through
native `apply_patch` calls, including code-mode invocation. The denied target
remained unchanged and the tool result contained the hook rejection. A separate
untrusted fixture ran neither hook and allowed both patches. Native `/hooks`
review, captured payloads and before/after files are recorded in
[`cli-hook-gate-2026-11-12.json`](evidence/cli-hook-gate-2026-11-12.json).
The probe never grants trust itself. These fixture tests do not implement the
packaged Hook adapter or upstream guard policies.
Further reviewed CLI cases verify startup and complete multi-file patch denial
from both root and subdirectory launches. An allowed two-file patch succeeds;
the mixed two-file patch changes neither target. Native Hook trust lives in the
temporary named profile, so the runner now retains that profile across a requested
case sequence and removes it after the last case. See
[`cli-hook-multifile-2026-11-12.json`](evidence/cli-hook-multifile-2026-11-12.json).
The fixture and evidence commit `dbde457f97e6b7b1f75d9ce6e50cdd500889beed`
passed all jobs in [native CI](https://github.com/T-X-R/codex-game-studio/actions/runs/43147237189).

Engine configuration and its packed-runtime checks at
`bd4bd1a120c85c3eccfe0d52588960fcae6cd1fa` passed all five jobs in
[native CI](https://github.com/T-X-R/codex-game-studio/actions/runs/43149199444):
macOS/Windows/Linux Node 24, Linux Node 26, and real Chrome replay. No new
installation archive has been published.

A real Godot `4.7.2.stable.official.ed1daf0bf` fixture on macOS ARM64 verifies the
packed launcher through engine configuration, scaffold preview/create/preservation,
headless import, successful GDScript smoke execution, an actual test exit 7, and
version mismatch without import. A corrupt PNG produces Godot errors with exit 0;
`engine verify` correctly returns failure. See
[`godot-import-2026-11-12.json`](evidence/godot-import-2026-11-12.json) and the
reproducible `toolkit/test/godot-smoke.mjs`. This is engine execution evidence,
not an export/build, C# test, graphical gameplay run or human play acceptance.
The same real corrupt-asset case exposed a zero-exit false positive in the generic
configured `test` command. Fix `2780583` applies Godot diagnostic interpretation
there too, preserves the actual process exit code, and leaves other engines'
output semantics unchanged. Fresh real-engine red/green fixtures and unit tests
cover the correction; the final fixture repeats the complete packed journey.

The checkpoint, engine inspection, test execution and configuration summary
additions at `bbcb238505c457ac047938f2949e2bf8c9e98e58` passed all five jobs in
[development CI](https://github.com/T-X-R/codex-game-studio/actions/runs/43142741958):
native macOS/Windows/Linux Node 24, Linux Node 26 and actual Chrome replay.
Earlier Windows runs exposed quoted-path and shell-exit-code defects. The fixed
runner uses an isolated UTF-8 batch script and returns its final ERRORLEVEL;
regressions cover Unicode/space paths, literal ampersands, successful commands,
ordinary exit 1/7 failures, missing executables and timeout. These source changes
are not yet part of a new released archive.

The replay initially rejected a comma-separated input example. The source parser
uses whitespace-separated tokens; the documented example and regression now use
`Enter wait:1`. A saved screenshot alone was not treated as a passing replay.

## Open release gates

The areas below include both unfinished implementation and acceptance work.
Finish their implementation in phase A of `tasks/todo.md`; schedule integrated
acceptance in B and remaining relevant gaps in C. Open acceptance does not block
independent implementation. In particular:

- Codex desktop live discovery, role selection, hook trust and permission tests.
- CLI subdirectory role discovery, actual sandbox write-boundary tests,
  shell hook cases and the remaining lifecycle/failure fixtures.
- All 75 upstream workflow adaptations, 49 roles, 14 scoped rules, individual
  hook behaviors and remaining helper parity. The retained `.claude` source is
  not shipped as an active compatibility layer.
- Broader validators, remaining configuration helper parity, engine scaffolding and
  live native-engine build/test acceptance, prototype growth/tuning, checkpoint
  automation and final platform/host acceptance of version upgrade.
- Native platform evidence for the remaining operations, full natural-language journeys,
  human play acceptance, and stable-release review.

The 2026-12-03 execution revision supersedes the earlier local-test-first ordering.
C0–C5 remain acceptance checkpoints; they no longer form serial implementation
prerequisites. Historical alpha/package counts above describe their recorded
revisions, not today's integrated release. CLI results do not establish desktop
support, and test-Hook evidence does not establish production Hook implementation.

Detach retains game configuration, runtime archives/dependencies/lock and backups.
It restores/removes only unchanged files that its manifest owns. Edited managed
files block detach; no force overwrite or recursive cleanup is provided.
