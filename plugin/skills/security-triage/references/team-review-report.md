# Team review report

Use this format when the report is the basis for a team discussion, such as a
portfolio triage or a repeat review. The team should be able to read the
summary, follow the causes and record a decision for each action.

## Sections, in order

1. **Frame.** Team and how it was chosen, scope with exclusions, sources with
   retrieval date, and method, including the references used.
2. **Summary.** A few numbered points. Lead with the priority decision, then
   what the raw counts mean and which gaps hide findings.
3. **Connections.** Root causes and what they explain, as described below.
4. **Decision list.** One row per action, as described below.
5. **Details per action.** The evidence, affected assets and closure check
   behind each row, keyed by the same action ID.
6. **Changes since the last review**, when there is one. Distinguish new,
   changed, still open and verified resolved findings, and the status of
   earlier task proposals.
7. **Ownership to clarify**, when any candidate remains unconfirmed.
8. **Controls that held, open questions and what the triage does not cover.**
9. **Appendices.** The coverage table and per-advisory or per-queue extracts
   the decisions rely on. Keep raw values out, as the skill requires.

## Connections

Show the few root causes that explain most findings: a dependency, a
transitive path, a base image, a build setup or a coverage gap. For each,
state what it explains, how many findings and which assets it covers, and
which action addresses it. A diagram can help when causes share consumers.
Name repositories that recur across causes, since one change per repository
can address several.

Separate findings present in the deployed image or artifact from raw
counts on the code host. Break the remainder into its main categories, such
as build graph only, development tooling, dev-only workloads, or packages
absent from the image. Name findings that the code host misses, too. A raw
alert count is no measure of risk on its own.

Derive every count from the rows behind it, as the skill requires. For each
action, state how many findings it removes and how many remain.

## Decision list

Number the actions in recommended order. State why the first outranks the
alternatives and what could change the order.

Keep the agent's proposal apart from the team's decision. Proposal columns:
action, affected assets, evidence, recommendation, and proposed owner and
date. Decision columns, left for the team: decision, owner, date and
rationale. Pre-fill the decision as Not decided. Never fill the team's
columns from the agent's proposal. When an action spans several
repositories or workloads, add a matrix with a decision row for each.

| Decision | Meaning | Required |
|---|---|---|
| Do | The team carries out the action. | Owner and date |
| Defer | The team decides later. | New review date |
| Accept risk | The team lives with the finding for now. | Rationale and new review date |
| Dismiss | The finding does not apply. | Rationale. Dismiss the alert at its source with the same rationale. |
| Not decided | Default. | – |

Write the values in the report's language. Explain the table once,
above the list. Link earlier task proposals when they match an action.

## Ownership to clarify

List each candidate whose ownership is unconfirmed with the evidence that
made it a candidate, such as access, admin rights, a topic or a path rule,
and who can confirm. Leave its findings out of the ranking, the summary and
the totals. An independently verified urgent exposure still goes to the
top of the report.
