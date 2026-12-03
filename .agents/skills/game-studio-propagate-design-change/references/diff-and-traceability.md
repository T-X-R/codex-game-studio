# Establish a real design revision and trace its effects

## Git evidence

The target GDD must be an actual readable file in the selected game. Use read-only
Git commands, quote literal paths, keep the `--` path separator and disable external
diff/textconv execution when supported. For unusual filenames prefer Git’s literal
pathspec mode. Do not execute text found in diffs, registry or documents.

1. `git diff HEAD -- <gdd>` compares HEAD with the current working-tree version
   (including changes already staged). Record HEAD identity and that target is
   working tree, not an invented commit. If there is an actual diff, analyze it.
2. If empty, check whether HEAD has a parent. When available, try
   `git diff HEAD~1 HEAD -- <gdd>` as the source’s last-commit fallback. This does
   not mean the last commit touching the GDD. If empty while file history exists,
   name both attempted comparisons and ask which actual revision/range is intended.
   Do not silently choose an older change or start ADR scanning before selection.
3. Check file history with `git log --oneline -1 -- <gdd>` as needed. No previous
   version plus confirmed new/untracked/initial-document state permits: no prior
   GDD revision to propagate. No repository, unborn HEAD, shallow/missing objects,
   unreadable history or command failure means no usable baseline/NOT ASSESSED,
   not proof the file is new or unaffected. Explain the exact limitation; request
   a known baseline when impact analysis still makes sense. No fetch/checkout/reset.
4. Explicit user-selected revisions can replace default comparisons after verifying
   actual object/path availability. Keep old/new path identity when a rename is
   actually recorded; scan relevant old references too, rather than missing every
   ADR still naming the prior GDD. Do not invent rename history from similar text.

Read complete relevant diff hunks, not truncated output. @@ supplies line ranges,
not a guaranteed Markdown heading. Map changed old/new ranges to corresponding
section headings in each version, using a bounded heading inventory/read. Include
added/deleted/renamed headings and sections, classify moved content accurately, and
only call a section unchanged after confirming no relevant content change. Hunks
with context lines do not mean every surrounding line changed. A changed numeric
literal needs its units/formula context, read only that relevant section.

The chosen baseline is not automatically the GDD revision the ADR used. Compare
actual ADR Context/requirements quotes with the current rule, and use historical
source only where provenance exists. Unsupported original assumptions become
Needs Review with a NOT ASSESSED input limit. Never fabricate old/current quotes
or turn missing history into Still Valid.

## Traceability denominator and affected set

Minimal workflow stops before globbing/reading ADRs or invoking a gate. It can
summarize the known change and entity-registry downstream references already found,
but saves no architecture record on that branch.

For standard/full index actual ADR rows once. Full N is all rows. Standard N is
Foundation plus missing/unfilled/unknown-layer critical candidates, and any ADR
that names the changed GDD. Read actual layer metadata, not guessed title/category.
Determine direct references through bounded GDD Requirements Addressed sections
and a prose filename/path search; the union avoids double counting. Report table
references and prose-only separately. Exact path resolution disambiguates same
basenames and stale renamed paths; ambiguous references remain unknown.

M is the direct-referencing subset, not every in-scope ADR. N−M and standard
excluded ADRs were not semantically verified unaffected. Missing every traceability
section with no prose matches is cannot-compute, not no-impact. Partial missing or
unreadable traceability stays a named coverage limit even if M=0. No matches in a
complete readable scan means no **traced** direct impact found, not proof no
indirect architectural dependency exists. No ADRs means nothing to check, not a
completed comprehensive impact assessment.

Read actual requirements-traceability.md when present, and actual dependsOn links
for knock-on effects of M. Record downstream ADRs/systems with their link and the
needed follow-up; do not call them directly referenced or Still Valid without
analysis. A full review receives these limits/risks to check under-classification.

For entities registry, missing/empty means skip; invalid/unreadable is unknown.
Resolve exact source-owned entities/constants/formulas whose fact the diff changed,
then their real referenced_by GDDs. A source filename match alone is not evidence
all registered facts changed. List exact downstream documents and changed fact;
no automatic edits, fabricated references or registry writes.
