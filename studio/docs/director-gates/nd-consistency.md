> Gate definition. The invoking workflow supplies this resource and context to the selected native role; the coordinator aggregates its result.

# ND-CONSISTENCY — Narrative Director Consistency Check

Agent: `game-studio-narrative-director` | Model/permissions: inherited

**Trigger**: After writer deliverables (dialogue, lore, item descriptions) are
authored, or when a design decision has narrative implications.

**Context to pass**:
- Document or content file path(s)
- Narrative bible or tone guide path (if exists)
- Relevant world-building rules
- Character or faction profiles affected

**Prompt**:
> Review this narrative content for internal consistency and adherence to
> established world rules. Are character voices consistent with their established
> profiles? Does the lore contradict any established facts? Is the tone consistent
> with the game's narrative direction? Return APPROVE, CONCERNS [specific
> inconsistencies to fix], or REJECT [contradictions that break the narrative
> foundation].

**Verdicts**: APPROVE / CONCERNS / REJECT

Start with `ND-CONSISTENCY: VERDICT`. An APPROVE names the established facts
checked and answers the applicable questions above. CONCERNS and REJECT name
the specific inconsistencies/contradictions, not only a verdict word.

Use NOT ASSESSED, naming the input, when required review context is missing or
unreadable and no actual inconsistency was found. A discovered problem takes the
gate's adverse verdict even if other input is missing. An artifact explicitly
reported absent is a finding when required by the gate; an optional tone guide
that does not exist does not itself fail the review. Do not reconstruct missing
canon or character voice from the submitted text or memory.

A verdict grants no file-write, stage-change or publication authority. Verify
native role availability before delegation; a named role is not an executed review.
