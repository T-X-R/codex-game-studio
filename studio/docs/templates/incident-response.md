# Incident Response: [Incident Title]

Use this template for an actual incident report or a clearly labeled planning draft.
Fill only observed or owner-confirmed facts; leave unknowns explicit. Template rows
are examples, not evidence that detection, deployment, recovery or messages occurred.
Technical owners supply root cause and mitigation; community manager owns player copy.
Drafting the document does not authorize deployment, messages or compensation.

**Document state**: [Draft / Active record / Final report]  
**Severity**: [S1-Critical / S2-High / S3-Medium / S4-Low; owner and basis]  
**Status**: [Active / Mitigated / Resolved / Post-Mortem Complete / Not yet established]  
**Detected**: [Date Time UTC or unknown]  
**Resolved**: [Date Time UTC or ONGOING]  
**Duration**: [Observed detection-to-resolution duration or ongoing]  
**Incident Commander**: [Actual name/role or unassigned]

## Impact Summary

[Two or three sentences about what players experienced, using confirmed impact.]

- **Players affected**: [Count/percentage, source and uncertainty]
- **Platforms affected**: [PC / Console / Mobile / confirmed scope]
- **Regions affected**: [Confirmed regions or unknown]
- **Revenue impact**: [Estimate and basis, if applicable]

## Timeline

Record actual events and their evidence; move planned actions to the follow-up list.

| Time (UTC) | Event | Action Taken | Evidence / owner |
| --- | --- | --- | --- |
| [Actual time] | [Detection via monitoring/report] | [Actual commander assignment] | [Record] |
| [Actual time] | [Root cause identified, if confirmed] | [Actual response] | [Technical owner] |
| [Actual time] | [Mitigation deployed, if observed] | [What was deployed] | [Deployment evidence] |
| [Actual time] | [Service restored / fix confirmed] | [Actual verification/monitoring] | [QA/operations evidence] |
| [Actual time] | [All-clear declared] | [Post-mortem scheduling] | [Decision record] |

## Root Cause

### What Happened

[Technical owner's confirmed chain of events; distinguish hypothesis from established cause.]

### Why It Happened

[Confirmed systemic causes: process, test or safeguard failures. Do not invent blame.]

### Contributing Factors

- [Confirmed factor and evidence]
- [Additional factor, or investigation still open]

## Mitigation and Resolution

### Immediate Actions (during incident)

1. [Actual containment action, owner and result]
2. [Actual restoration action, owner and result]
3. [Actual verification of resolution and limitations]

### Follow-Up Actions (after resolution)

1. [Permanent fix if mitigation was a workaround; owner/status]
2. [Additional tests/monitoring; owner/status]
3. [Process changes; owner/status]

## Player Communication

Keep exact approved copy and actual delivery evidence separate. Community goals:
initial acknowledgment within 30 minutes of detection and status every 30–60 minutes
while active. These are targets, not claims of elapsed monitoring or completed posts.
Use a confirmed ETA or say no confirmed ETA; do not invent a promise to fill a field.

### Initial Acknowledgment

**Delivery state**: [Draft / Approved / Sent]  
**Channel**: [Planned or actual channel]  
**Messaging approval / action authorization**: [Actual scope/record or pending]  
**Sent**: [Actual UTC time and evidence only if sent]

> [Exact player-facing acknowledgment; only confirmed impact and investigation status]

### Status Updates

Repeat for each update:

**Delivery state**: [Draft / Approved / Sent]  
**Channel**: [Planned or actual channel]  
**Messaging approval / action authorization**: [Record or pending]  
**Sent**: [Actual UTC time and evidence only if sent]

> [Specific confirmed status, supported ETA or no confirmed ETA, approved next update]

### Resolution Notice

**Delivery state**: [Draft / Approved / Sent]  
**Channel**: [Planned or actual channel]  
**Messaging approval / action authorization**: [Record or pending]  
**Sent**: [Actual UTC time and evidence only if sent]  
**Resolution evidence**: [Owner/QA/operations record]

> [Verified resolution and only approved compensation commitments]

### Compensation (if applicable)

- **What**: [Proposed or approved benefit; valuation from economy owner]
- **Who**: [Actual intended eligible cohort]
- **When**: [Approved delivery date/method, or pending decision]
- **Rationale**: [Relationship to actual player impact]
- **State / evidence**: [Proposed / Approved / Delivered; evidence for actual delivery]

## Prevention

### What We Are Changing

| Action Item | Owner | Deadline | Status |
| --- | --- | --- | --- |
| [Preventive measure] | [Actual owner] | [Agreed date or pending] | [TODO / Done with evidence] |
| [Monitoring / tests / runbook change] | [Actual owner] | [Agreed date or pending] | [Status] |

### Process Improvements

- [Process change]
- [Monitoring/alerting improvement]
- [Testing improvement]

## Lessons Learned

### What Went Well

- [Observed positive aspect, such as fast detection supported by timestamps]

### What Went Poorly

- [Observed problem and impact]

### Where We Got Lucky

- [Evidence of factors that reduced impact by chance; remaining hidden risks]

## Sign-Offs

Mark only actual received reviews; document authorship is not sign-off.

- [ ] Technical Director — root cause accurate, prevention plan sufficient
- [ ] QA Lead — test coverage gaps addressed
- [ ] Producer — timeline and communication reviewed
- [ ] Community Manager — player communication reviewed

File the report in `production/hotfixes/` under the project's agreed naming, link it
from the fix version's release notes, and cross-link `production/community/crisis-log.md`
when maintaining communication history. A plan or draft alone is not a resolved incident.
