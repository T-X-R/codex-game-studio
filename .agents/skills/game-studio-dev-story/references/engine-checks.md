# Parse, compile and engine checks

Actually run applicable commands with a bounded process and retained logs. Report
command/exit/error lines, actual engine version and configured target. No executable
or required dependency means `parse NOT VERIFIED — <reason>`. A real compile error
is a failed check and INCOMPLETE, not unavailable. An import/build success alone
is not passing behavioral tests or an observed playable scene.

## Godot

Select the executable named by commands.test only when its actual filename is a
Godot executable (a wrapper such as bash run-tests.sh is not the editor); otherwise
engine.path, then godot on PATH. Preserve quoted paths, inspect the configured
command rather than executing guessed fragments, and do not scan the whole disk.
Run `<godot> --headless --path . --import` once. For changed GDScript then run
`<godot> --headless --path . -s <resolved-godot-parse-check.gd> -- res://<changed.gd>...`.
Resolve `studio/scripts/godot-parse-check.gd` first. It starts the project/autoloads;
use authorized game execution. It prints `ok:`/`PARSE FAIL:`; exit 1 means a load
failure, exit 2 no scripts. Import alone is not this check; --check-only omits
registered autoloads and is not a substitute. No changed .gd: say N/A for this
GDScript step rather than invoking it empty. C# requires the actual configured
.NET build/editor check, GDExtension its real native target build; no GDScript
probe can certify them. Retain actual compatibility gaps if that toolchain is absent.

## Unity

Run actual commands.smoke (normally editor batch compile with -batchmode -quit
-projectPath . -logFile -); error CS lines/nonzero exit are failures. A batch
compile cannot capture a rendered player scene.
For capture read [run and observe](run-and-observe.md). Discover an existing
ScreenshotOnArg.cs first, use it if compatible, never overwrite a custom one.
If absent and capture preparation is authorized, write the exact source bootstrap
from that reference under the resolved Unity scripts root (default
Assets/Scripts/ScreenshotOnArg.cs), compile/build it and launch the built player.
An explicit refusal means NOT VERIFIED — ScreenshotOnArg.cs not written; never
make the forbidden file just to improve the result.

## Unreal

Build the actual editor target, using the pinned project toolchain and recorded
Command Line guidance in docs/engine-reference/unreal/current-best-practices.md.
These are templates, not claims the paths/version exist:
- Windows: `<UE root>/Engine/Binaries/DotNET/UnrealBuildTool/UnrealBuildTool.exe`
  `<Project>Editor Win64 Development -Project=<absolute-project.uproject>`.
- Linux: `<UE root>/Engine/Build/BatchFiles/Linux/Build.sh`
  `<Project>Editor Linux Development -Project=<absolute-project.uproject>`.
- macOS: `<UE root>/Engine/Build/BatchFiles/Mac/Build.sh`
  `<Project>Editor Mac Development -Project=<absolute-project.uproject>`.
Quote executable/project paths appropriately. Nonzero/Result: Failed is failure.
Capture from the actual map through the render-capable launch in run and observe.

## Web

After every story run the game's existing `npm run smoke` when declared. The
bundled scaffold performs TypeScript typecheck, single-file build and Playwright
@boot; inspect the actual script before claiming those steps. Missing node_modules:
`parse NOT VERIFIED — npm ci has not run`; authorized setup may install the pinned
lock through the project's normal path, not silently upgrade tooling.
No smoke script: use configured commands.smoke, else the project's build. Distinguish
compilation-only evidence from @boot/render execution. `npm run build:single` alone
proves neither a started page nor same-seed equivalence. A dev server commands.run
never substitutes for an exiting parse command; use a bounded managed launch for
actual browser observation when needed. No blind assumption every Web game has
build:single or the bundled runner.
