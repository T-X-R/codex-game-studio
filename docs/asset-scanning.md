# Read-only asset observations

Development builds provide `game-studio check --kind assets --files --json`.
This replaces the source asset-scan helper with portable observations, not an
asset-quality verdict. It does not modify, convert or execute assets.

The effective engine and asset/code roots use the existing configuration resolver.
`--engine godot|unity|unreal|web` explicitly selects observation rules. Unknown or
unresolved roots return `not_assessed` (exit 3); a missing asset root returns exit
4. Existing empty roots retain zero denominators and unavailable check states.

Optional arguments:

- `--category art` restricts the category; Godot supports art/audio/vfx/shaders/data.
- Repeat `--budget KEY=SIZE` for extension, type or `all` budgets, in that priority.
  Sizes are bytes, optionally suffixed K (1024) or M (1048576). Duplicate keys fail.
- `--max-dim N` compares measured texture dimensions with a positive maximum.
- `--sample-rates 44100,48000` compares observed audio Hz with allowed values.
- `--name-regex '^[a-z0-9_]+[.][a-z0-9]+$'` supplies a C-locale POSIX naming rule.
- `--files` includes measured per-file facts.

Only pass standards actually established for the project. Missing budgets or rules
remain unassessed. Godot's general lowercase naming rule is measurable; underspecified
art/audio naming templates remain `not_checkable`. JavaScript-specific regex groups,
shorthand classes and backreferences are rejected rather than reinterpreted.

Each check reports `ran`, `not_run` or `not_checkable`, with a reason. Nullable hit
counts distinguish unavailable comparisons from measured zero. `qualityAssessed`
is always false. Findings are grouped as NAMING, POT, SIZE, DIM, RATE, NOTREAD,
ORPHAN, MISSING and DYNAMIC; the consuming workflow assigns its own verdict.

PNG dimensions read the 24-byte signature/IHDR header, not image integrity. Other
formats retain NOTREAD dimension observations. An already installed `file` tool
can supply audio rates; missing/failed/unsupported probes remain explicit. Nothing
installs a decoder. Unreal containers do not expose original format/dimensions.
Full format, duration, data/schema validity and modification time are not assessed.

Godot reference observations require actual code under the resolved code root.
The scoped source/scene/resource corpus excludes framework and imported caches;
self-references do not prove use. Static missing paths retain first locations and
reference counts; directory prefixes can cover assets, while dynamic patterns stay
unresolved. Potential orphans are not deletion recommendations. Other engines need
additional reference evidence from their consuming workflow.

Core tests use Node and controlled optional-tool observations. The separately run
`node toolkit/test/asset-scan-parity.mjs` compares a real upstream Bash fixture and
is not a native Windows core dependency. Actual platform/engine/Skill acceptance
remains distinct from these helper observations.
