# Goal inference and personal date choices

Use the actual helper/effective settings and their provenance first. This table is
retained from source start Phase 4 so cut does not depend on an unmigrated start
section. Infer only when goal is unset/unknown; use In your words, never genre alone.

| Person's words | Guessed goal |
| --- | --- |
| Game jam or theme with deadline | jam |
| Learning, first game, practice, course/class | learn |
| Portfolio, job, showing work | portfolio |
| Selling, Steam, price, commercial, wishlists | sell |
| Early Access | early_access |
| Publisher, pitch, funding | publisher |
| Mobile, phone, iOS/Android, app store | mobile |
| An explicit purpose none of these fits | other |
| Fun, self/friends, no fitting signal | hobby |

Selling goals win over other guesses; early_access/publisher win over general sell.
If both specific selling goals are plausible, do not silently select a materially
different deadline purpose: surface the concrete uncertainty. Guessed goal is shown
as guessed and never persisted merely because the person did not object.

Only the person's explicit change authorizes writing project.goal. Name project.yaml,
then use actual runtime commands, quoting the chosen enum as an argument:

```sh
node .game-studio/run.cjs config set project.goal <goal> --dry-run --json
node .game-studio/run.cjs config set project.goal <goal> --json
node .game-studio/run.cjs config get project.goal --json
```

Preserve other keys and local overrides, explain actual sources/warnings; do not
silently change another file to defeat a shadowed/invalid setting. A rejected setting
is an error, not permission for direct YAML editing. This independently requested
single-key write is not silently added to the later brief/story/polish commit.

For sell ask when to release; for early_access ask when its launch is; for publisher
ask when the pitch/demo is. Record `what` as release, Early Access launch or pitch/demo
as actually chosen. Turn relative dates/months into an explicit proposed ISO date,
show the interpretation and obtain the decision rather than hiding an assumed year,
hemisphere or day of month. Never impose deadlines on hobby/other goals.

Read recorded dates and passed rows. Keep current dates unless asked to move them;
a passed freeze gets one informational sentence, a passed target needs a new target.
An unreadable Dates line is shown as unreadable; preserve it until an explicit
replacement decision, not a guessed parse. Resolve the actual local date/timezone
for this run; --today is a reproducible override, not a way to hide a missed target.

After the target decision:

```sh
node .game-studio/run.cjs cut read --project <game-root> --target <YYYY-MM-DD> --json
```

Use the returned proposed freeze: today plus floor(0.7 × days until target), as
computed by the helper. Do not invent a second calculation with different rounding.
Ask **Freeze on <date>?** with **Freeze then / Another date**, explaining that from
then the plan is polish/fixes only, no new features, but the date is currently only
recorded and not enforced. Validate another actual date through preview; freeze must
be before target, target after today. `target_past` requires a new target. A recorded
freeze can be past; preserve the person's valid choice and show that fact.
