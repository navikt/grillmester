# GitHub evidence

## Contents

- [Establish which repositories the team maintains](#establish-which-repositories-the-team-maintains)
- [Check each queue separately](#check-each-queue-separately)
- [Check build hygiene and delivery controls](#check-build-hygiene-and-delivery-controls)
- [Check an advisory that could change the order](#check-an-advisory-that-could-change-the-order)

## Establish which repositories the team maintains

For a named selection, use the repositories the user requested. For a whole
team, start with a dated team inventory or the organization's maintained
ownership register. If the register uses a GitHub custom property, check its
definition, coverage and defaults before treating a missing value as evidence.
[GitHub custom properties](https://docs.github.com/en/rest/orgs/custom-properties)

Where the register is incomplete, page through the GitHub team's repository
list. The list also contains repositories the team can only access, so it
gives candidates, not ownership. Count a repository's alerts in the team's
ranking and totals only when CODEOWNERS, the register or the team itself
confirms that the team maintains it. A Nais deployment of one of the team's
workloads shows which repository the workload comes from, not who maintains
it. Keep that workload's exposure in the team's view, record the maintainer
separately and propose the owner of a fix from that. Search the organization's
CODEOWNERS files for the exact team handle to find candidates beyond that
list, and read each effective file on its default branch. Record any limits on
the search. Check [CODEOWNERS
errors](https://docs.github.com/en/rest/repos/repos#list-codeowners-errors)
when a rule conflicts with permissions. Reconcile the results with Nais
deployments and deploy grants and the team's own catalog. Include shared
libraries and reusable workflows. A path-specific rule names an owner for that
path. Admin access, a topic, a deploy grant or a dependency in a README can
suggest a candidate. Confirm maintenance with the team or an authoritative
record before including its alerts in the totals. Record shared ownership,
deferred work and unresolved candidates separately. A dated transfer or
retirement decision can supersede an older declaration. List archived
repositories outside the totals unless the user included them. Surface an
independently verified urgent exposure even while its maintainer is being
resolved.
[Team repositories](https://docs.github.com/en/rest/teams/teams#list-team-repositories)
· [CODEOWNERS](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)

## Check each queue separately

Check the session's read tools. A Copilot CLI launch can limit the built-in
GitHub server to repository, code and PR tools, as nav-pilot's standard
setup does. Team repository lists and security alert queues then need other
readers. Use an authenticated read through `gh api` where the session
already permits it, or a dated, masked extract from someone with access.
Request only fields needed for the decision. Keep source snippets, secret
values and personal data out of alert output. Record the source, retrieval
date, repository, filters and coverage.
[GitHub tools in the nav-pilot launcher](https://github.com/navikt/copilot/blob/main/cli/nav-pilot/internal/provider/copilot_launch.go)

For current Dependabot, code scanning and secret scanning queues, use
`state=open` on every list page. For an extract, check its filter or select
open rows by state before counting. If neither is known, report the count as
unknown. Use historical states separately when following up earlier decisions.

| Source | Evidence to keep |
|---|---|
| Dependabot alerts | Advisory ID or alias, ecosystem, package, manifest, affected range and available fix. Record `dependency.scope` (`runtime`, `development` or missing) and `dependency.relationship`. Treat a missing scope as possibly runtime. A `development` scope counts as development unless a package list puts the affected version in the image. Look up the resolved version and dependency path in the lockfile, dependency graph or build records. Separate application, build and test uses. |
| Open Dependabot PRs | Count open PRs by the Dependabot app once per repository. Keep PR numbers, creation dates and proposed updates. A grouped PR can address several alerts. Match the package, manifest and fixed version before linking them. Routine updates also appear here. |
| Code scanning | Record the rule, tool, affected path and revision. Rank by `rule.security_severity_level` (`critical`, `high`, `medium`, `low`). `rule.severity` (`error`, `warning`, `note`) describes the rule, not the security risk, so do not use it to select or rank alerts. List every open `critical` and `high` alert, including those in test, mock and fixture paths. In a list request, `severity=critical` and `severity=high` filter on security severity. Check the last successful applicable analysis, configuration and language coverage. An uploaded image scan can repeat a Nais finding. |
| Secret scanning | Read only masked metadata. The GitHub REST endpoints support `hide_secret=true`. Require masking before retrieval on every list, pagination and detail request. If the reader cannot guarantee this, leave the queue unread or use an already masked extract. Before the result reaches the model, select only alert ID, type, state and GitHub’s `validity` (`active`, `inactive` or `unknown`). Treat missing validity as `unknown`. |

Use successful, current, fully paginated reads for exact counts. If retrieval
stops, say which repositories or pages were covered, give the known lower
bound and record where to resume. Respect rate-limit retry windows. On a
403 or 404, report the cause only if the response establishes it. Visibility
of a repository and visibility of each alert queue can differ.

An empty queue needs a coverage check. Inspect effective scanning settings,
including inherited settings, the latest relevant analysis and resolved
dependency data where applicable. An absent workflow file alone cannot
establish that a scanner is disabled. A merged update PR still needs
verification against the affected build or deployment.

Escalate an active credential immediately with its alert ID and the team's
incident route. For unknown validity, ask the owner to assess the exposure.
Use GitHub's recorded validity throughout. Never test a credential. An alert
ID, type or validity alone cannot locate the value in Git history. Any
history cleanup needs separate evidence, a decision by the repository owner
and its own scope.

[Dependabot alerts](https://docs.github.com/en/rest/dependabot/alerts)
· [Code scanning](https://docs.github.com/en/rest/code-scanning/code-scanning)
· [Secret scanning](https://docs.github.com/en/rest/secret-scanning/secret-scanning)
· [Rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

## Check build hygiene and delivery controls

For each repository that builds a production workload, check its build
hygiene: how often its production images are rebuilt and when they were
last rolled out, whether Dependabot security updates are enabled, and the
age of the oldest open Dependabot PR. A scheduled workflow trigger shows
the planned rebuild cadence, and successful build records show the observed
one. Report them separately. A Nais deployment records the rollout time.
Reading the security update setting
(`GET /repos/{owner}/{repo}/automated-security-fixes`) needs admin read
access. Report each fact for each such repository, and write unknown for
one you could not read. Propose an action when stale images, disabled
updates or an old PR queue explain findings or gaps.

Check delivery controls where they affect a decision. For an empty
dependency graph, inspect the repository's dependency submission and its
last successful run. For a shared delivery workflow, check the actual
caller revision, job token permissions and required checks. For an Actions
lockfile, check which actions it covers and whether the lock matches the
workflow. External reusable workflow calls and container images need their
own immutable references.

## Check an advisory that could change the order

If the affected range, fixed version or exploitation signal is disputed,
use a connected, approved advisory reader or the maintainer's published
advisory. For a public lookup, send only the public advisory ID or alias.
Keep repository names, internal package paths and image digests inside
the review. Record the source and date, check for a withdrawn or updated
advisory, and match its ecosystem and affected range to the installed version.
KEV and EPSS can inform urgency. Neither establishes local reachability.
[GitHub advisories](https://docs.github.com/en/rest/security-advisories/global-advisories)
· [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
· [FIRST EPSS](https://www.first.org/epss/)
