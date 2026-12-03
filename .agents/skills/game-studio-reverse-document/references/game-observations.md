# Browser observation boundary

`game read` must supply actual read-only observations, not a playable/quality verdict.
Keep its JSON envelope, rows, warnings and exit state. Missing/unreadable input is
unassessed, not a game with zero features. The legacy observer's responsibilities:

| Row | Meaning to retain |
| --- | --- |
| page / title | Actual selected HTML page and title, or no title. |
| script | Each inline block or local script/module, line count and external-file bytes. |
| minified | Exact script/block and bundler/minification reason; its rules were not read. |
| network / server / missing | URL and requester; actual server API and file:line; missing local reference/import and requester. No remote fetching or game execution. |
| loop | requestAnimationFrame/setInterval/setTimeout locations, or none in inspected readable scripts. |
| input | Observed event, file:line and named key/code values, not inferred controls. |
| count | Actual Math.random / Date.now / performance.now occurrences, not a determinism verdict. |
| save / sound | localStorage/indexedDB, AudioContext/new Audio and audio-tag observations. |
| other | Workers, shared workers, service workers and iframes, explicitly not inspected. |
| states | Observed quoted state/scene/mode/screen values, with source caps/limitations. |
| todo / tune | TODO/FIXME/coming-soon snippets; named uppercase numeric tuning values and locations. |
| files | Scripts and lines actually read; distinguish available from unreadable/minified. |

Read script imports only within the actual observer's reported depth; its initial
local scripts plus one-level relative module scan is not a transitive dependency
analysis. Preserve minification signals: bundler markers, average line length over
300, or longest over2000 with fewer than20 lines. The source caps states at20,
TODO rows at10 and tuning rows at40; outputs are observations within that scope,
not a complete semantic program model. Named random/time calls count occurrences;
several save/sound observations count matching lines. Keep the helper's raw units.
Additional readable source ranges can support the document, but are recorded as
additional reading, not fabricated rows or a broader completed automated scan.

`check <folder> --kind prototype` only parses supported classic scripts and cannot
supply this contract. Browser captures and human play acceptance are separate
observations; do not run them just to claim missing evidence exists.
