# Read an existing HTML game's source

Development builds include `game read`; this command is not in the published
`v0.1.0-alpha.0` archive. It supplies observations to `game-studio-reverse-document`
without copying, executing or modifying the game.

```sh
node .game-studio/run.cjs game read prototypes/demo --json
node .game-studio/run.cjs game read standalone.html --json
node .game-studio/run.cjs game read . --project <game-root> --json
```

A folder selects `index.html`; a file must be HTML. Paths stay inside the selected
project. Missing or unsuitable input is `ASSESSMENT_INCOMPLETE`, exit 3. Symlinked
entry paths are rejected; unsafe referenced dependencies are reported as
`uninspected`, never followed outside the project. Invalid UTF-8 is explicit.

`data.rows` preserves ordered source observation families:

| Rows | Observed data |
| --- | --- |
| page, title | Selected page and title text |
| script, minified | Inline/local/module inventory, lines/bytes and minification reason |
| network, missing | Remote references or absent local dependencies, with requester |
| server, loop, input | First lexical locations of network APIs, scheduling and input markers |
| count | Occurrences of Math.random, Date.now and performance.now in readable scripts |
| save, sound | Matching storage/audio lines; audio elements in the page |
| other | Worker/service-worker/frame observations; their content is not traversed |
| states, todo, tune | Bounded quoted state names, TODO-like snippets and uppercase numeric declarations |
| files | Number of readable scripts and their lines |

Inline and page-loaded local scripts are inspected, plus one level of static
relative imports from those external scripts. Remote code is never fetched;
bare imports, inline imports, deeper module dependencies, workers and frames are
outside this scan. Query/hash suffixes on page references are removed for local
lookup. A leading URL slash uses the served game folder, as the original helper did.

Bundler markers and the retained line-length heuristic identify minified scripts.
Those scripts stay in the inventory but do not contribute behavior counts. If
nothing is readable, absent counts are not invented zeros. `loop none` must be
interpreted alongside `coverage.behaviorObserved`, readable/minified counts and
explicit coverage limits. It does not prove the whole game has no loop.

This is a lexical scan, including matching comments/strings, not a JavaScript AST
or browser parser. Markers do not prove implemented mechanics, actual controls,
network traffic, determinism, audible sound or player experience. Use actual source
context and authorized browser observations in the consuming workflow.
`qualityAssessed: false` is retained in every successful observation result.

The port deliberately handles multiple/multiline script tags, normalizes `./`
references and still reports page audio/frames when no script is readable. These
fix missing source observations; ordinary fixtures retain exact ordered Bash rows.
