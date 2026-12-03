# Run and observe the changed player surface

A parse check is not a run. Every story that changes something player-observable
must be launched into that state, captured and actually inspected. Tests/compile
cannot prove text fits. Use the effective evidence policy from Phase 6: minimal
QA waives automated tests, never these screenshots. Default Visual/Feel/UI evidence
is blocking; explicit per-type advisory policy is recorded without claiming a pass.

## Procedure

1. Use the actual configured commands.run/editor/player and windowed 1280×720
   unless the project specifies another target. Engine headless/batch/null-RHI
   modes skip rendering and cannot supply visual evidence. A headless Chromium
   browser renders real frames and is the Web exception.
2. Launch directly into the scene/map/state the story changes: a title-screen
   image does not prove a shop/depth-2 surface. Use a scene/map argument, existing
   debug state route or actual interaction; record how it was reached. Any needed
   bootstrap is a disclosed scoped change, not hidden engine configuration.
3. Allow real frames (the source uses 60 as a starting point), capture and end the
   bounded process. Frame count alone doesn't prove the requested state loaded.
4. Open the actual retained image through the host image viewer; compare visible
   criteria for clipping, overflow, missing elements, alignment, colors and
   legibility. A screenshot file without inspection is not your OBSERVED claim.
5. Capture directly under production/qa/evidence/<story-slug>/, where the slug is
   the story filename without .md; create the directory in authorized scope.
   Use distinct image filenames for each touched screen/state. Keep original
   images, command/log and build identity. Save actual output of the resolved
   review-receipts `hash <each changed file>` to stamp.txt after the final change.
   Missing paths/hash failures are not a complete stamp; later code edits stale it.
6. Print exactly one plain `Run result:` line in the final footer. The checkpoint
   also stores its value for this story; do not duplicate the line in other prose.

A still proves only visible layout/presence/state. Timing, responsiveness, weight,
animation curves/audio sync require video/play evidence; the feel half remains
DEFERRED to actual playtesting/team-QA. Never label a failed visible criterion
DEFERRED to hide it. Failed render/state means defect or NOT VERIFIED as observed.

## Godot 4

With the selected editor and actual scene:

```text
<godot> --path . --windowed --resolution 1280x720 --write-movie production/qa/evidence/<story>/01-scene.png --quit-after 60 res://scenes/<scene>.tscn
```

Movie Maker's PNG sequence appends eight digits (01-scene00000000.png etc.); inspect
the actual output and last relevant frame, not a nonexistent unnumbered PNG. Audio
may be written beside it. Movie frames follow project viewport size; --resolution
sizes the window only, so read the log's recording dimensions. Do not silently
change viewport config to make evidence look right. --fixed-fps may be applied by
Movie Maker: retained frames do not certify natural interactive timing.
When scene launch cannot reach the desired condition, a scoped existing capture
trigger can await RenderingServer.frame_post_draw, then save the viewport image
and quit. Verify behavior against the pinned version, not a historical test claim.

## Unity

Use a built player or actual editor play mode, never -batchmode/-nographics for
images. Player example (adapt actual OS/build):

```text
<player> -screen-width 1280 -screen-height 720 -screen-fullscreen 0 --scene Shop --screenshot <absolute-image.png> --after 60
```

-screen-* are Unity arguments. --scene, --screenshot and --after require the
following bootstrap; Unity does not implement them automatically. Discover any
existing ScreenshotOnArg.cs first and preserve it. When absent, the approved
capture-preparation scope creates this source under the resolved scripts root,
then rebuilds the player. It boots without scene edits, only with --screenshot.
The scene must be in build settings and the output parent directory must exist.

```csharp
using System.Collections;
using UnityEngine;
using UnityEngine.SceneManagement;

// Run-and-observe capture: Game.exe --scene Shop --screenshot C:/abs/shop.png --after 60
public class ScreenshotOnArg : MonoBehaviour
{
    [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
    static void Boot()
    {
        if (Arg("--screenshot") == null) return;
        var go = new GameObject(nameof(ScreenshotOnArg));
        DontDestroyOnLoad(go);
        go.AddComponent<ScreenshotOnArg>();
    }

    static string Arg(string name)
    {
        var args = System.Environment.GetCommandLineArgs();
        for (int i = 0; i < args.Length - 1; i++)
            if (args[i] == name) return args[i + 1];
        return null;
    }

    IEnumerator Start()
    {
        var scene = Arg("--scene");
        if (!string.IsNullOrEmpty(scene)) yield return SceneManager.LoadSceneAsync(scene);
        int after = int.TryParse(Arg("--after"), out var n) ? n : 60;
        for (int i = 0; i < after; i++) yield return null;
        yield return new WaitForEndOfFrame();
        ScreenCapture.CaptureScreenshot(Arg("--screenshot"));
        for (int i = 0; i < 3; i++) yield return null;   // the file is written after the frame
        Application.Quit();
    }
}
```

Pass an absolute path; relative bases differ between player/editor. Wait for actual
file creation and inspect it; the script's three-frame delay is not proof the
write completed on every platform. Retain capture/scene/build errors as evidence,
not a success inferred from launching. Do not overwrite user scripts to install
this helper. An absent/declined helper leaves NOT VERIFIED unless a genuinely
available capture method succeeds.

## Unreal

Use the actual editor target and map URL, windowed standalone render:

```text
<UnrealEditor> <absolute-project.uproject> /Game/Maps/Shop -game -windowed -ResX=1280 -ResY=720
```

The map is positional after the .uproject. On Windows **only when using Git Bash /
MSYS**, set MSYS_NO_PATHCONV=1 or pass `-ExecCmds="open /Game/Maps/Shop"` to avoid
map URL path conversion. Codex is not assumed to run Git Bash. Supply the already
resolved absolute project path, not a platform-specific pwd substitution.
Linux typically uses Engine/Binaries/Linux/UnrealEditor; macOS uses the actual
bundle/editor or a command verified for this pin. Do not assume a documented
bundle path is an executable command. Follow pinned engine-reference Command Line.

Capture through a dev actor after the wanted state renders, or
`-ExecCmds="HighResShot 1280x720 filename=<absolute-image.png>"` when that state is
ready immediately. Size precedes filename; without filename the engine writes its
Saved/Screenshots/<platform>/ path, which must be retained in the story evidence.
Do not place Quit in the same ExecCmds list: it can quit before writing. Use an
actually available bounded process controller or a delayed in-game quit. A timeout
that ends the capture window is not a successful build/test; verify the retained
image separately and disclose termination. The Blueprint Take High Res Screenshot
node is editor-only; do not presume it works in -game. Null-RHI and unattended
alone are not render evidence. Startup dialogs or wrong maps remain unverified.

## Web

For a compatible game with a single-file build, build it, then use the actual
installed capture command with a meaningful seed/input sequence reaching the
changed state:

```sh
node .game-studio/run.cjs capture dist-single --seed 7 --log "Enter ArrowRight:1 wait:1" --output production/qa/evidence/<story>/run-01 --json
```

Use a new output directory per attempt. Standalone prototypes use their own folder.
The command creates report.json, browser.log and screenshot.png when available,
using a temporary game copy and isolated profile. Read actual exitCode,
replayComplete, notAssessed, uncaught and RUN rows; exit zero is recording success,
not visual or human-play acceptance. Open screenshot.png. Hookless imports use
--hookless consistently and cannot prove hidden-state equivalence; workers,
CSS animations and pointer-lock limits must stay visible.

The CLI has no arbitrary --query/--wait/--profile/--file-access switch. Do not invent
these source page-shot flags on capture. If the game needs a direct scene query,
persistent-save behavior, arbitrary interaction or unsupported module layout,
use an available native browser/runner against the project's real build or managed
local server, drive the actual state, retain screenshot/log and explain coverage.
A folder build's /assets URLs often require serving; failing file:// loading is not
a game-quality verdict. Never call a never-exiting server the parse check. Stop
only the server you started. No render-capable browser or unreachable state means
NOT VERIFIED. Do not automatically install browsers outside existing setup scope.

CLI capture currently uses software WebGL at 1280×720; GPU equivalence and hardware
performance are not assessed by it. Its fresh profile cannot establish persistence
across app launches. Use a properly scoped available runner when that criterion
requires persistent storage. No broad speed claim is inferred from software runs.

## OS capture, display and permission limits

An actual OS screenshot may be a fallback with the game visibly on top. It captures
what is present, not a named game state; identify the method and relevant region.
A Linux display-less environment may require an installed virtual display such as
xvfb-run; engine --headless is not equivalent. Diagnose actual display/socket/GPU
errors without attributing them to the game. Codex host permissions vary: use only
the authorized tool/sandbox flow. Never assume a permission bypass, retry outside
sandbox automatically or edit host permissions. Report refused/unavailable launch
as NOT VERIFIED, retaining the error. Missing PATH entry alone is not proof no
engine exists: inspect the configured path first, without an unbounded disk search.

## Final result vocabulary

- `Run result: OBSERVED — <actual visible outcome> — <retained path>`.
- `Run result: NOT VERIFIED — <specific missing/failed launch, capture or observation>`.
- `Run result: N/A — <why this change has no player-observable surface>`.

“It's a Logic story” is not an N/A reason: a damage formula often changes a displayed
number. A pure invisible save-format/data migration may qualify with explanation.
Record defects even when the surface was observed; OBSERVED is not PASS. No source
Windows/version experiments are claimed as current Codex cross-platform support.
