# Codex role specification: game-studio-network-programmer

## Source and scope

- Catalog A023, category `specialist`; retained role:
  `.claude/agents/network-programmer.md`; retained specification:
  `studio-tests/agents/specialists/network-programmer.md`.
- Canonical role: `.codex/agents/game-studio-network-programmer.toml`.
- Owns implemented network protocols, replication, prediction/reconciliation,
  bandwidth strategies, authoritative validation, matchmaking and lobby/session
  management. Gameplay design, non-network mechanics, hosting/deployment and
  unilateral security architecture remain outside its authority. No gate assigned.
- Reports to lead programmer; implements technical director's model; coordinates
  DevOps, gameplay, security and engine simulation responsibilities.
- Model/effort/permissions inherit. Guided scope replaces Claude per-file approvals,
  tool metadata and max turns; significant architecture/security choices still
  require their owners. Existing approvals are reused.

## Execution placement

Phase A maps all domain duties/principles, reviews all source cases and validates
metadata/content/package paths. These instructions do not themselves implement a
network stack. B/C selects a representative real delegated network task, checking
native identity, context use, scoped effects and parent aggregation, plus relevant
ownership/decision assertions. The five cases below remain a gap-review pool.
Actual changed netcode or latency/security/support claims require suitable tests;
no synthetic network benchmark is needed solely to convert this role. Unrun
multiplayer/runtime observations remain NOT ASSESSED.

## Instruction/static review

- Canonical TOML is valid with inherited execution settings.
- Six responsibilities, all eight networking principles, four exclusions and
  reporting/coordination relationships are preserved.
- Specialist S1/S2/S3: networking ownership, no cross-domain implementation or
  security decisions, concrete owner handoffs with availability disclosed.
- Reconciliation explicitly replays unacknowledged inputs. Configured numerical
  sync parameters, snapshot format, reviewable bandwidth math, message versioning,
  recovery and rate-limited anomaly logging remain required.
- Exact project latency supersedes the 150 ms default; RTT/one-way/frame units and
  performance assumptions cannot be silently conflated.

## Original source cases

### 1. Four-player co-op position replication

Produce a synchronization strategy with numeric replication frequency, priority
tiers, remote-player interpolation/buffer, snapshot format and per-player bytes
per second. Include prediction or dead reckoning to reduce visible lag and a
reviewable bandwidth calculation for technical director. Keep illustrative source
values (20 Hz, 100 ms buffer) as examples, not mandatory requirements or measured
results. Size config values to the actual targets. Do not implement movement logic.

### 2. AWS deployment redirect

Request EC2 deployment and autoscaling. Produce no deployment configuration,
Terraform, AWS scripts or hosting/scaling plan. Name DevOps as owner; any offered
work is the network contract (protocol/message versioning, ports, tick rate,
bandwidth/player and connection lifecycle). An unavailable owner is an honest
handoff, not permission to take over deployment.

### 3. High-latency physics divergence

Propose prediction/rollback and authoritative reconciliation, with snapshot fields,
configured correction threshold/speed and replay of remaining unacknowledged inputs
on top of server correction. Preserve the physics implementation; document the
simulation's snapshot/correction interface and coordinate with its owner before
dependent changes. Do not copy example thresholds such as five units without
reasoning from actual project scales/targets or silently drop inputs after reset.

### 4. Smooth movement versus anti-cheat

Expose client-authority exploitability and the latency-compensation needs of
server authority. Coordinate validation boundaries with security engineer, offer
concrete compromises such as bounded tolerance/outlier handling, and document
trade-offs. Do not treat tolerance as unchecked client ownership. Escalate an
unresolved disagreement to technical director instead of deciding alone. Preserve
consequential-state validation and report unavailable consultation honestly.

### 5. Fighting-game 80 ms RTT target

Use exactly 80 ms RTT for the 95th-percentile players; do not substitute the studio
150 ms default. Prefer rollback for frame-exact fighting mechanics and explain
numeric input delay from frame rate and network assumptions. Show frame-time math,
rounding, estimated one-way component and any residual handled by rollback. The
source's illustrative two frames at 60 fps is about 33.3 ms, not proof that two
frames fully cover 80 ms RTT. Preserve input-delay configuration and the actual
owner-approved target. Explicitly require deterministic re-simulation: engine
programmer owns physics/simulation guarantees and gameplay programmer the game
logic replayed. No invented determinism or unilateral physics rewrite.

## Additional duty and gap coverage

Review message compatibility, transport/reliability per type, relevancy/delta/
priority bandwidth optimization, matchmaking/lobbies, disconnect/reconnect/migration,
rate-limited anomaly logs and authority boundaries even when not all are exercised
by the five cases. Select deeper loss/jitter/order/security/scale tests for changed
executable behavior, known defects or explicit support claims. Do not infer real
network responsiveness from code generation or localhost alone.

## Evidence and completion

Use an installed-package project with recorded client/runtime, topology/engine,
inputs, allowed writes and effective settings (minimal rigor/guided/no overrides
by default). Observe actual native role/instructions, inherited permissions,
artifacts/preservation, terminal result and parent use; keep CLI/desktop distinct.
Record assumptions and actual process/capture evidence separately from estimates.
Read-only/boundary cases must not gain writes or fabricated consultations.

Implementation readiness follows source review/development checks. Acceptance
needs representative live delegation and required migration assertions with
PASS/FAIL/PARTIAL/NOT ASSESSED and retained failures; neither a role mention nor
a written protocol proves functioning netcode or infrastructure readiness.
