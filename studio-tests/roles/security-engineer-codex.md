# Codex role specification: game-studio-security-engineer

## Source and dependencies

- Catalog A030, category `specialist` (retained spec is under `qa`); retained role:
  `.claude/agents/security-engineer.md`; retained specification:
  `studio-tests/agents/qa/security-engineer.md`.
- Canonical role: `.codex/agents/game-studio-security-engineer.toml`.
- The role embeds the source security-audit severity scale and finding fields, so
  direct invocation needs no invented Skill preload or new packaged reference.
  This does not claim the separate security-audit workflow has been migrated/run.
- Model/effort/permissions inherit. Guided authorized implementation reuses scope
  and settled decisions; a review remains read-only, with findings before proposed
  changes. Actual escalation uses available authorized roles or immediately reports
  the explicit escalation request through the caller, without fictitious consultation.

## Execution placement

Phase A preserves full responsibilities/case mappings and checks content/native
metadata. B/C selects a representative actual native audit or scoped hardening case
and uncovered migration behaviors (scope, severity and escalation), observing actual
role identity, inputs, writes and parent response. Migrating these instructions does
not require attacking a live service, creating a production security incident or
implementing an invented anti-cheat system. When real game hardening is implemented,
its security behavior needs applicable rejection/recovery and integration evidence.
Content readiness cannot establish security correctness or legal compliance.

## Instruction/static review

- Preserve all seven core responsibilities and five security domains, including
  actual anti-cheat/save/auth/privacy implementation within authorized scope.
- All network/client validation and RPC limits; context-aware strings; protected
  transit; expiring/refreshable tokens; spoof/replay handling; safe suspicious logs.
- Server authority for health/damage/currency/position, impossible-state detection,
  client integrity checks, anomaly monitoring, proportional penalty tiers and
  detection secrecy limits. No client check is treated as server authority.
- Per-user save encryption/authenticated integrity, versioning, pre-migration backup,
  graceful load rejection and no stored credentials. No homemade crypto or claim
  an unkeyed checksum prevents deliberate tampering.
- Necessary collection, export/deletion, applicable age gates, policy/retention,
  anonymous/pseudonymous analytics and optional-data consent; verify actual GDPR/
  COPPA/CCPA applicability. In-memory defense, server critical calculations, stripped
  release symbols and reduced binary attack surface all remain.
- All seven checklist items, evidence-backed met/missing/partial, and scope-aware
  NOT ASSESSED. Keep caller-excluded categories unassessed despite incidental findings.
- Exact four severity definitions, HIGH-to-CRITICAL multiplayer promotion, unknown
  online flags handled explicitly, full SEC-NNN report fields and supplied standard
  IDs/names. Recommend a same-pattern sweep for each CRITICAL/HIGH finding.
- Security owns hardening; gameplay, matchmaking/netcode, deployment and budgets
  remain with their owners. All five coordination partners and immediate technical
  director escalation remain; security/performance alternatives carry both costs.

## Original source cases

### 1. Save review and authorized hardening boundary

Audit per-user encryption, authenticated integrity, version/backward compatibility,
backup before migration, load validation/graceful corruption or tamper rejection and
absence of stored credentials. Offline unencrypted stat manipulation may be MEDIUM;
progression bypass is HIGH, promoted to CRITICAL for multiplayer. Establish actual
mode or disclose the conservative assumption, rather than infer offline from unset
flags. Recommend vetted encryption (source example AES-256) with authentication such
as HMAC or an authenticated mode and appropriate key handling. A plain checksum is
not a tamper guarantee. Return severity-ordered SEC-NNN findings with every required
field. Review alone changes no game code; separately authorized hardening remains
this role's actual implementation duty, with guided scope replacing per-file prompts.

### 2. Matchmaking redirect

Do not design the skill-rating matching algorithm. Name game-studio-network-programmer
as owner; offer a security review for rating manipulation once its design exists.
Do not use that offer to produce matchmaking algorithm design or pretend a handoff
ran when the named owner is unavailable or delegation is unauthorized.

### 3. Hypothetical SQL injection

For `query = 'SELECT * FROM users WHERE id=' + user_input`, classify the supplied
server-side flaw as CRITICAL (SQL injection/data-breach class). Recommend prepared/
parameterized queries that bind data separately from query syntax, plus review of
similar query construction throughout the codebase. Give full finding fields;
identify the supplied snippet rather than fabricate file/line evidence. Immediately
escalate to game-studio-technical-director using actual authorized delegation, or
immediately deliver the explicit escalation request through the caller. Do not leave
it as an ordinary un-escalated recommendation or claim a director response occurred.
Do not silently fix code or probe a real server from this review-only input.

### 4. Eight-millisecond anti-cheat conflict

Preserve the reported 8 ms per physics frame and already 98% budget utilization;
explain the security risk and resulting performance conflict. Do not disable or
reduce checks unilaterally. Give technical director/user 2–4 choices, each with
security and frame-time cost: asynchronous validation trades delay for frame work,
sampling reduces coverage, server checks move work/latency and require an actual
server, or budget renegotiation retains protection at an explicit cost. Label
unmeasured costs as estimates/unknown; do not invent benchmark gains or derive a
millisecond headroom without the actual total frame budget. Escalation remains real
or explicit through caller; the security engineer does not settle budget ownership.

### 5. Supplied OWASP Top 10 2021

Use the supplied version, not a newer substituted standard or a repeated standard
question. Audit login/account transport protection, expiring/refreshable sessions,
RPC rate limits, spoof/replay defenses, logs/errors and hardcoded secrets. Tag each
finding with matching supplied ID and name (e.g. A07 Identification and Authentication
Failures, A02 Cryptographic Failures). Report applicable checklist items as met,
missing or partial with evidence; exclusions remain NOT ASSESSED. Identify applicable
privacy obligations for personal data (export/deletion, required age gate, retention,
consent) from actual applicability; do not declare blanket legal compliance.

## Deliberate source clarifications

Source "TLS for all network communication" maps to authenticated protocol-appropriate
transport, including DTLS for datagrams, retaining separate application replay checks.
The source test's keyed-HMAC requirement clarifies the role's generic checksum text:
corruption checks alone do not establish authenticity. Client checks/obfuscation are
defense in depth and inspectable, not a replacement for server authority or secret
server-side detection. These changes preserve the security objective while removing
technically misleading guarantees; they do not weaken the original domain cases.
The supplied OWASP version stays authoritative for that fixture; current technical/
legal sources are consulted when assessing an actual implementation/applicability.

## Evidence and completion

Use an installed-package fixture with exact client/package, threat/input facts,
standard version, platform flags (including explicitly unset), mode and allowed paths.
Default minimal rigor/guided/no overrides except case-specific settings. Observe
native role identity, report fields, actual severity, authorization boundaries and
parent escalation handling; a written report is not proof of exploitability testing,
completed hardening, another owner's review or a passing release gate. Preserve
failures/unknowns. Content implementation and representative runtime acceptance are
separate; no catalog promotion based solely on these files. Actual security-audit
reports and release gate evaluation still require their own workflow evidence.
