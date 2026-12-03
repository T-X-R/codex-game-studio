# Code marker observations

`check --kind markers` reports source markers and debug/placeholder text without
judging code quality or release readiness. It does not edit source files.

```sh
game-studio check --kind markers --project ./my-game --json
game-studio check src scripts --kind markers --long 500 --exclude 'src/generated/*' --exclude 'scripts/vendor/*' --project ./my-game --json
```

With no paths, the existing engine resolver selects the effective code root.
Unknown, ambiguous or invalid roots return exit 3 / `not_assessed` with a reason.
A known absent/empty directory returns zero observations and explicit missing paths,
not a clean-code verdict. A flat implicit root excludes the toolkit's configured
framework/dependency directories. Explicit paths preserve the caller's scope, recurse
and deduplicate; paths outside the project or through symlinks are refused.

The retained source extensions are `.gd`, `.cs`, `.cpp`, `.cc`, `.c`, `.h`, `.hpp`,
`.rs`, `.py`, `.js`, `.ts`, `.lua`, `.java` and `.kt` (case sensitive). Results contain:

- Scanned file/line denominators, including empty source files.
- Every capital whole-word TODO, FIXME and HACK occurrence with path/line.
- The first source-defined language-specific debug call per line.
- The first case-insensitive placeholder, temp_ or wip_ occurrence per line.
- Files strictly longer than `--long` lines (default 500).

These are text observations: comments and strings count; this is not a language
parser, function-length validator or proof of dead/debug behavior at runtime.
`qualityAssessed` stays false. The consuming workflow classifies relevance and
applies its actual policy. Read errors remain errors rather than empty scans.

Repeated `--exclude` patterns compose. Matching preserves the source's anchored,
byte-oriented C-locale conversion: `*` spans folders, `?` matches one byte and
bracket expressions support C-locale POSIX classes such as `[[:digit:]]`.
Non-ASCII filenames therefore need enough bytes when using `?`; this is not a
Unicode-character glob. Malformed or unknown character classes fail explicitly.
The source conversion is not a general shell expansion engine. `--long` and
`--exclude` apply only to marker checks; other check kinds retain their own limits.

The optional maintainer command `node toolkit/test/code-markers-parity.mjs` compares
real upstream Bash observations. Native runtime and core tests require Node, not Bash.
