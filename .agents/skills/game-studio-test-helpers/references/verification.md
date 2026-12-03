# Focused verification and actual use

Read the relevant installed game-studio-test-setup engine reference for known runner
requirements and interpret actual output. Do not copy its entire scaffold or invoke
its missing-only script as if it generated domain helper functions. To inspect a
bundled resource use `node .game-studio/run.cjs resource path <resource-id> --json`;
execute the returned path only with its actual documented arguments.

Existing portable capabilities:
- config get / engine inspect: configured engine, versions, roots and prerequisites.
- studio/scripts/md-section.mjs: bounded complete GDD section reads; inspect --help
  rather than invent a top-level command or a fixed excerpt that omits a formula.
- studio/scripts/test-scaffold.mjs: actual infrastructure scaffolding under
  game-studio-test-setup; it creates no domain-specific assertion/factory library.
- The bounded CLI test command runs an inspected configured or explicitly selected
  command, records process/log evidence, and requires a fresh output directory:

```sh
node .game-studio/run.cjs test --kind test --output production/evidence/helpers-[unique-run] --dry-run --json
node .game-studio/run.cjs test --kind test --output production/evidence/helpers-[unique-run] --json
```

Use actual help/schema if the attached version differs. Its --command override can
select a relevant existing runner script; do not fabricate npm scripts/filter flags.
Use project-appropriate shell quoting, bounded timeout and actual executable paths.
A dry run is a command plan, not a test. Framework installation/download, licensing,
CI secrets, assembly restructuring and existing test rewrites remain separate scope.

Within the authorized helper implementation, check generated source for confirmed
assertion APIs, valid imports/types, actual paths and all required cleanup. Use the
available engine parser/compiler and a relevant bounded helper consumer test where
needed to verify observable behavior. A useful check confirms in-range success and
out-of-range recorded test failure, event detection for real arity and listener
cleanup, scene readiness/cleanup or world teardown; assert-true or file existence is
not helper behavior evidence. Deliberately failing probe expectations should run in
isolated owned fixtures and be removed/kept as designed, never leave the game's suite
red as an unreported side effect. Do not add a generic verification framework.

Keep runner execution distinct from scaffold success:
- Godot: fresh import/class cache and actual installed gdUnit4 path are prerequisites.
  No tests discovered is NOT ASSESSED even with exit0; parse/load failures are not
  passing tests. Preserve original runner code/logs, including leaked-node warnings.
- Unity: actual package and assembly references; validate the relevant EditMode and,
  only if shared/needed, PlayMode separately. Use fresh result XML, not stale files;
  testcasecount0 is NOT ASSESSED. Missing licensed editor/compile result stays explicit.
- Unreal: actual compiled Editor target/module and configured distinct automation
  filter; “No automation tests matched” is NOT ASSESSED, Result={Fail} is failure.
  Headless execution does not establish visuals or human play.
- Web: actual runner/script and required browser. No test files/tests found is NOT
  ASSESSED. A unit-only run does not verify browser fixtures; a missing browser is
  not permission for unapproved downloads or a fake pass.

If a relevant engine/runner is unavailable, retain complete generated code that can
be responsibly authored from verified APIs, report what was checked and the exact
unexecuted verification; do not label runtime acceptance passed. If APIs themselves
cannot be confirmed, the entrypoint's earlier no-generation rule applies. A later
real failure in new helpers must be fixed before claiming those outputs ready.

Read back each actual new file and report created/skipped paths plus a concrete
usage example. Verify pre-existing files remain unchanged. Source COMPLETE concerns
actual requested file creation, not a claim of working CI or platform acceptance.
