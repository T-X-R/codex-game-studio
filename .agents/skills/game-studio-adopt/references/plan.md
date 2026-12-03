# Classify and build the ordered adoption plan

Keep findings within the selected artifact scope and tier. Count issues, not
missing files repeatedly under every consumer. Advisory optional-document findings
remain distinct from required gaps; unsuccessful observations stay unassessed.

| Severity | Meaning and examples |
| --- | --- |
| BLOCKING | Currently breaks reliable workflow interpretation: required ADR Status missing, index parenthetical statuses, engine unconfigured when required ADRs exist, legacy configuration needing conversion |
| HIGH | Safety checks or bootstrap cannot work: required ADR Engine Compatibility/Dependencies, required GDD Acceptance Criteria, missing TR registry/control manifest/engine reference |
| MEDIUM | Quality or tracking degraded: required numeric Formulas, full-tier Tuning Knobs, story TR references, sprint status, traceability |
| LOW | Optional retrofits such as Manifest Version or extra Open Questions |

Zero BLOCKING/HIGH means compatible only for the assessed scope, with no required
unknowns. If required checks did not run, state compatibility NOT ASSESSED; zero
observed findings alone cannot establish compatibility.

For each issue include a checkbox, actual path, plain problem, exact available
Skill invocation or explicit manual steps, dependencies and a rough estimate
(5 min / 30 min / one session as appropriate, labeled as an estimate).

Order BLOCKING → HIGH → MEDIUM → LOW. Within HIGH put infrastructure before
content work except where a specific dependency requires fixing ADR format first.
Within MEDIUM order GDD → ADR → story. Legacy conversion comes before all other
repairs because they consume config; parenthetical index statuses come next, ahead
of other format fixes. This reconciles the source's “parenthetical first” rule
with its more specific “migration first” branch.

Show every bad parenthetical cell and exact replacement. Offer that small fix
before plan writing when it is the next eligible repair. Preserve its substantive
note elsewhere in the same row/document rather than discarding meaning; show that
change in the preview. An offer or plan-writing choice does not authorize edits.

- Each ADR missing Status gets its own
  `$game-studio-architecture-decision retrofit <actual-adr-path>` item.
- Each GDD missing required sections gets its own
  `$game-studio-design-system retrofit <actual-gdd-path>` item naming the sections.
- Check a suggested Skill is installed. A missing workflow remains a dependency;
  do not claim its command ran or invent a replacement.

## Infrastructure dependency sequence

For non-minimal workflow and relevant scope, preserve this order for outstanding
work; already satisfied steps are recorded, not rerun just for ceremony:

1. Correct required ADR formats before building the registry.
2. `$game-studio-architecture-review` registers existing requirements into
   docs/architecture/tr-registry.yaml.
3. `$game-studio-create-control-manifest` creates the manifest and version stamp.
4. `$game-studio-sprint-plan update` creates/updates sprint tracking from a real
   existing sprint. If none exists, name the prerequisite new sprint decision
   instead of pretending update can invent the plan.
5. Offer `$game-studio-gate-check <current-stage>` as the separate gate into the
   observed/confirmed phase. At Concept there is no gate into Concept. A stage
   write still needs that workflow's evidence and explicit authority; a missing
   stage alone is not proof of a successful gate.

At minimal, prescribe none of this sequence: the brief's Build order is the plan;
next is `$game-studio-create-stories` if no stories exist, otherwise
`$game-studio-dev-story`. A narrow gdds/adrs/stories audit does not silently authorize
an all-project bootstrap; list any necessary out-of-scope dependency as such.

Preserve existing-story compatibility accurately: absent new TR/Manifest Version
fields use the current readiness workflow's legacy waiver/advisory rules; they
cannot provide staleness tracking until supplied. They do not waive unreadable
registries, invalid present references, missing acceptance criteria or other core
readiness requirements. Do not regenerate stories already in progress or done.
