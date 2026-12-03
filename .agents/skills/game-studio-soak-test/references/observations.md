# Observation and analysis rules

## Memory guidance: unit-preserving baseline comparisons

Record the unit each actual tool displays, never assume or convert it. Record exact
counter identity/measurement interval at T+0 and keep them consistent at subsequent
checkpoints. Growth ratios/deltas compare the same metric within this session;
configured ceiling in a different unit/metric is not directly comparable. Unknown
or zero baseline does not permit an invented percentage; record raw observations
and the unavailable ratio. Threshold crossing is an alert for analysis, not a
synthetic confirmed diagnosis.

These tool/panel/counter names are NOT SOURCEABLE from the retained engine references;
the tester must confirm and record their actual editor/monitor at T+0:

| Engine | Pointer to confirm and metrics to record | Alert rule |
| --- | --- | --- |
| Godot 4 | Debugger → Monitors; Memory → Static Memory, Object Count → Objects; Static Memory in displayed unit, Object Count, Orphan Nodes | Memory >20% over T+0 after first 15 minutes; inspect sustained growth rather than one expected load spike. Orphan Nodes should return to T+0 after scene unload; a rising residual floor is a leak indicator even without a ratio. |
| Unity | Window → Analysis → Memory Profiler; Total Reserved Memory, GC Allocated, Object Count, units/interval as displayed | GC Allocated grows monotonically across at least three checkpoints; compare like-for-like counter semantics, not mixed intervals. |
| Unreal | stat memory readout; Physical Memory Used and Available in displayed units | Physical Memory Used >20% above T+0 over the full soak, no invented absolute 50 MB threshold. |

For another configured engine/runner, including Web, identify its actual available
measurement tool and evidence; do not transfer Godot counters or browser-process
memory to game heap without a stated basis. Missing instrumentation stays NOT
ASSESSED for memory. A memory-only protocol does not certify fun/stability coverage.

## Stability and player observations

At every applicable checkpoint, record whether any crash/hang/freeze happened since
the last checkpoint; frame rate versus the actual configured budget (or budget not
set); audio desync/silence; HUD rendering; input loss/lag spikes. Capture observed
worst FPS and checkpoint. Memory focus need not require subjective balance questions.

Balance/all asks: core mechanic still rewarding Y/N; perceived difficulty too easy /
appropriate / too hard; “I've seen this before” moments/content exhaustion; frustration
and cause; peak engagement and cause. These are human observations, not inferred from
test assertions, action counts or screenshots. Keep free notes and compare known
playtest issues to new observations without erasing recurring regressions.

## Analysis after the actual session

Retain memory-by-checkpoint and delta/hour extrapolation, leak assessment and estimated
time to OOM; crashes/hangs/worst-FPS/degradation summary; fun curve, fatigue onset,
exhaustion point and difficulty arc; SOAK-### issues with S1–S4/checkpoint/description.
Compute a slope only from actual elapsed time and comparable readings; retain units
(e.g. displayed-unit/hour). OOM estimate needs an applicable known ceiling in the
same unit/counter and positive sustained growth; otherwise “not applicable / not
assessed — missing basis”. An extrapolation is an estimate, not a measured deadline.
Missing observations remain unknown, not zero; never prefill leak=no, crashes=0 or
fun=engaged throughout while generating the protocol.

Verdict precedence for the requested scope: **FAIL > NOT ASSESSED > PASS WITH
CONCERNS > PASS**. Real confirmed leak, stability breach or severe fun fatigue is
FAIL even if it ends the run early. Otherwise incomplete checkpoints/duration,
unexecuted protocol or missing required measurement prevent either pass value:
“NOT ASSESSED — reached T+[N] of [duration]; checkpoints [list] not reached”. A
crash's unrelated cause does not erase the actual stability incident; if an external
interruption produced no in-scope failure, retain the incomplete assessment. Full
completion without demonstrated failure can support PASS WITH CONCERNS for minor
drift/fatigue, or PASS when the applicable observed dimensions meet the intended
criteria. Unselected focus dimensions are not assessed, never implicitly passed.
Tester/QA-review identities and dates are filled only by the actual participants;
this planning utility neither invokes a gate nor supplies their approval.
