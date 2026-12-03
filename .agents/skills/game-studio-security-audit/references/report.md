# Security report and release recommendation

Include these complete sections:

1. **Identity:** actual date, requested scope, engine/version, actual auditor
   (`game-studio-security-engineer` or this session with unavailability reason),
   source/configuration file counts, resolved roots and relevant input/revision.
2. **Executive Summary:** CRITICAL/HIGH/MEDIUM/LOW counts and required remediation
   (all open CRITICAL/HIGH before release; MEDIUM recommended, LOW optional),
   recommendation, actual coverage and every category skip/gap with reason.
3. **Findings by severity:** each SEC-NNN has title, category (Save, Network, Input,
   Data, Cheat, Dependency), file:line, description, concrete attack scenario,
   specific remediation, Low/Medium/High effort and status. Do not reveal secret
   values. Distinguish actual exploitability from a search hit or hypothesis.
4. **Accepted Risk:** only explicitly accepted findings, actual owner and rationale.
   Preserve severity/history and distinguish acceptance from remediation.
5. **Dependency Inventory:** plugin/library, actual version, source and known CVEs
   with authoritative lookup evidence/date, or explicitly unknown/unavailable.
   No missing lookup can become "none". Include actual addons/plugins/third_party/
   vendor and package-manifest dependencies in scope.
6. **Remediation Priority Order:** finding IDs, one-line action and effort.
7. **Re-Audit Trigger:** rerun after CRITICAL/HIGH remediation and changed audited
   behavior; standard/full release gate requires the applicable report with no open
   CRITICAL/HIGH. Retain unresolved coverage and limited-scope re-audit limitations.

Select the recommendation by open findings, first match wins:

| Condition | Recommendation |
| --- | --- |
| Any open CRITICAL, including HIGH raised for multiplayer/unconfirmed scope | DO NOT SHIP |
| Open HIGH with no CRITICAL | FIX BEFORE SHIPPING |
| Required scope is insufficiently implemented, unresolved, unconfirmed or lacks sourced APIs | NOT ASSESSED, naming each missing input/category |
| All applicable requested coverage assessed and no open CRITICAL/HIGH | CLEAR TO SHIP, qualified by scope |

Unassessed categories remain beside a failing recommendation. Empty code is
`NOT ASSESSED — INSUFFICIENT IMPLEMENTATION`; unresolved roots are not empty scans.
Unity/Unreal save with no sourced pattern module is NOT ASSESSED by name even if
another category read the same file. No-file or wrong-version pattern scans cannot
be reported as zero findings or clean. MEDIUM/LOW may remain in an otherwise
assessed CLEAR recommendation, with actual dispositions visible.

Handoff follows the recommendation, not only counts:

- **DO NOT SHIP:** CRITICAL findings must be resolved before public release; hold
  launch-checklist progression and recommend quick re-audit after fixes before
  gate-check release. A report is not a code fix or a passing gate.
- **FIX BEFORE SHIPPING:** state the open HIGH count. At standard/full the gate's
  audit item requires none; at minimal explain that the gate does not read the
  report while the recommendation remains unchanged. Fix, then re-audit.
- **NOT ASSESSED:** name each required missing input and remedy: engine identity,
  resolved code root/implemented system, multiplayer scope, or a sourced
  save/serialization module under `docs/engine-reference/<engine>/modules/`.
  Recommend available setup-engine, project-settings or implementation workflow as
  relevant, not unrelated settings already supplied. Standard/full gate stays
  unassessed; minimal's omission does not turn missing coverage into a pass.
- **CLEAR TO SHIP:** state no blocking findings in the assessed scope and give the
  actual saved report path for gate-check. Never claim a save that was declined or
  infer formal release approval, full-product security or penetration-test coverage.

Present summary plus CRITICAL/HIGH only in conversation; save the complete report
only within authorization. Full and quick filenames differ, so a same-day quick
run cannot overwrite the full release audit. Reuse valid evidence but inspect
changed remediations. Recommend actual professional penetration testing before
competitive/monetized multiplayer launch without claiming this workflow performed it.
