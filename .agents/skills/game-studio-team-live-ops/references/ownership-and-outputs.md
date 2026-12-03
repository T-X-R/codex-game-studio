# Working artifacts and final season documents

Use a safe season slug derived from the supplied name (lowercase, spaces to hyphens,
remove path separators); do not treat user text as a path or shell fragment. Resolve
actual season number/name from request or existing season metadata, asking if unclear.
Do not overwrite an unrelated season or silently allocate a conflicting number.

| Phase | Owner | Exact working destination under production/live-ops/[season-slug]/ |
| --- | --- | --- |
| 1 | live-ops-designer | brief.md |
| 2 | narrative-director | narrative.md |
| 3 | economy-designer | economy.md |
| 4 | analytics-engineer | analytics.md |
| 5 | writer, directed/reviewed by narrative-director | narrative-text.md |
| 5 | writer | copy.md |
| 6 | community-manager | comms.md |

The Phase 5 ownership adaptation preserves source final text while respecting that
narrative director directs final dialogue and writer writes it. Record attribution
honestly. If no narrative text is needed, explicitly record applicability and reason;
do not invent scripts to fill a slot. Size-collapsed outputs retain the named phase
and destination, naming supplied author/material and the active routing contact.
Do not claim excluded specialists performed fresh reviews or authored new content.

Each delegated scope names its exact new draft and allowed edits. Existing artifacts
require checking whether the request authorizes revision, not assuming every existing
file can be overwritten. Children own no final design files. Coordinator compiles:

- `design/live-ops/seasons/S[N]_[name].md`: season brief and content/resource scope,
  narrative framing/lore hooks, reward tables and economy/currency/pricing/pity rules,
  content inventory with actual prose or durable links to produced drafts, ethics
  review/exception/skipped-policy flag, approval and remaining production decisions.
- `design/live-ops/seasons/S[N]_[name]_analytics.md`: success metrics/targets,
  experiments and telemetry requirements, with actual implementation state identified.
- `design/live-ops/seasons/S[N]_[name]_comms.md`: communication calendar and drafted
  launch/platform/touchpoint copy, known-issues placeholder and publishing handoff.

The three documents must retain Phase 5 content; a file list alone cannot replace
required player-facing text. Include actual artifact paths and unresolved gaps in
handoff. Final plan approval permits the agreed handoff, not operational deployment,
spending, economy mutations or outbound communication beyond the user's scope.
