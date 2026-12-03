# Project toolkit upgrades

The development CLI supports explicit local-archive upgrades. This command is not
available in the previously published alpha. Use an upgrade-capable CLI, Node.js
24–26 and npm. The target package must be `@t-x-r/game-studio`, match the requested
exact version, and declare `gameStudio.installationSchema: 1`. Other installation
schemas, project schema migrations and downgrades are unsupported.

```sh
game-studio upgrade --project ./my-game --to <exact-version> --archive /absolute/path/to/game-studio.tgz --dry-run
game-studio upgrade --project ./my-game --to <exact-version> --archive /absolute/path/to/game-studio.tgz
```

Preview reads the archive and current ownership state, lists file changes and
staging effects, and performs no writes or npm execution. The same-version,
same-archive operation is idempotent after activation. A different archive under
an already recorded version is a conflict, not an implicit replacement.

## Staging and activation

Upgrade checks modified owned files, unowned conflicts, paths and archive metadata
before staging. It installs dependencies with lifecycle scripts disabled in a new
`.game-studio/runtimes/<id>/` directory. It checks installed package bytes, the npm
lock and a real target CLI `version --json` result before activating anything.
Add `--offline` to use only the local archive and npm cache; without it, npm may
fetch dependencies. A staging failure leaves the active installation unchanged.

The target archive supplies the Skills, roles, launcher and managed AGENTS/ignore
blocks. The existing installation journal applies those changes together with the
pin, generation pointer and ownership manifest. Retired, unchanged owned files
return to their original content or are removed. User game files and unrelated
settings are preserved. Conflicting edits require resolution rather than force
overwrite. Installation locks also serialize explicit restore and recovery.

Finish existing game commands first. Current CLI/launcher invocations refuse an
in-progress activation, but older processes already running cannot be stopped
retroactively. This is not a claim of coordination with arbitrary external editors
or durability against every operating-system power failure.

## Restore, recovery and removal

Commit `.game-studio/runtime.json`, the project pin, launcher and manifest, and the
active generation's `package.json`, `package-lock.json` and `runtime.tgz`. The
managed ignore block excludes generation `node_modules`. These files let another
checkout restore the selected generation without the original download location:

```sh
game-studio restore --project ./my-game
game-studio doctor --project ./my-game
```

Restore follows the selected generation and refuses malformed or mismatched
pointers; it never falls back to stale root `node_modules`. A missing dependency
cache can make `--offline` restoration unavailable.

If activation is interrupted, wait for its writer to exit, then inspect and recover:

```sh
game-studio recover --project ./my-game --dry-run
game-studio recover --project ./my-game
```

Recovery uses recorded before-images and preserves subsequent conflicting edits.
It does not implement an arbitrary downgrade. Previous runtime generations and
rollback backups are retained. Detach restores/removes only unchanged owned
integration and preserves game data, runtimes and backups; it is not a runtime
garbage collector.
