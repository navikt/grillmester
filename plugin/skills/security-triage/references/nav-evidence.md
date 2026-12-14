# Nav and Nais evidence

## Contents

- [Resolve the team and workload inventory](#resolve-the-team-and-workload-inventory)
- [Choose the reader and suppression scope](#choose-the-reader-and-suppression-scope)
- [Verify an image finding](#verify-an-image-finding)
- [Select a manual check](#select-a-manual-check)

## Resolve the team and workload inventory

A team named in the request is the scope. Never replace it with the user's
own memberships, and do not treat a GitHub team and a Nais team with
different names as the same team unless the user confirms it. Use requested
repositories or workloads the same way. Read the user's Nais team
memberships only when no team is named, for example for “my team” without a
team selected earlier in this review. Use the sole membership, or a
user-selected default among multiple memberships. Ask for the slug if the
choice remains ambiguous.
Prefer a read-only GraphQL selection of membership slugs
(`me → User → teams → nodes → team → slug`). Page through the memberships
before assuming there is only one. Use `get_nais_context` only if the reader
can return just the slugs to the session. Otherwise ask for the team slug.

For a whole team, reconcile these inventories using a stable repository ID
or canonical repository name:

1. Page through `Team.workloads` in the requested environments. Include
   apps and jobs. Keep the environment, kind, name, and deployed digest
   where available. Show production separately.
2. For each workload, read `vulnerabilityOverview` and
   `vulnerabilityCoverage` (status, image digest, scan time, whether a scan
   error is present). Keep workloads without a scan and workloads whose
   source is unknown. Nais removed the team-level vulnerability summaries.
3. Prefer the GitHub team the user supplies. The deprecated Nais link
   `externalResources.gitHubTeam.slug` is only a lead to confirm with the
   user. Compare the GitHub inventory with the Nais team's `repositories`
   and the repositories recorded on deployments. Nais registration grants
   [permission to deploy](https://docs.nais.io/tutorials/hello-nais/#authorize-the-repository-for-deployment).
   An unused-looking grant is an ownership lead. Before prioritizing its
   removal, check intended use, deployment history and evidence of
   unnecessary privilege. A deployment identifies the repository that
   triggered it. If another repository built the image, follow build
   provenance to the source. Use the ownership checks in
   [GitHub evidence](github-evidence.md) before counting source alerts.

## Choose the reader and suppression scope

Use the existing Nais MCP connection. In nav-pilot, the registered server is
`io.github.nais/nais-mcp`; cplt brokers access with the user's login and
passes on only the tools the user consented to from Nav's MCP registry.
Check which read tools the session offers. If
`get_workload_vulnerability_report` and `get_workload_vulnerability_status`
are missing, use read-only GraphQL through `execute_graphql` and check each
query with `validate_graphql` against the active schema. If the source is
unavailable, use an already authorized Nais CLI reader or a dated, masked
team extract. Record the missing fields or workloads. Leave login,
installation and permission changes outside the review.
[MCP through cplt](https://ki-utvikling.nav.no/nav-pilot/guider/mcp-gjennom-cplt)
· [Nais MCP tools](https://github.com/nais/cli/blob/main/MCP.md)

Include both assessed (suppressed) and unassessed findings from the first read,
unless the user explicitly asks to exclude assessed findings. GraphQL excludes
assessed findings by default. To include both, use
`vulnerabilityOverview(filter: {suppressed: INCLUDE})` and
`vulnerabilityFindings(filter: {suppressed: INCLUDE})` in GraphQL. Without
the filter, GraphQL excludes findings with an assessment, while the compact
MCP report includes them. The `nais vulnerability` CLI commands (alias
`vulns`) also exclude them by default; pass `--suppressed=include` there.
For an explicit exclusion, use `suppressed: EXCLUDE` on both GraphQL reads
and `suppressed: "exclude"` in the MCP report. Apply the chosen filter to
every page of both GraphQL reads. Use the same suppression scope for counts
and details. Record the effective scope in coverage, or mark it as unknown.
Mark the reconciliation as partial if you cannot confirm that the overview
and finding list use the same scope.
See the [Nais API filter default](https://github.com/nais/api/blob/23bc0ed87013881aa0c2cc088b93563943a0f32b/internal/v0s/queries.go#L38-L41),
the [GraphQL filter schema](https://github.com/nais/api/blob/23bc0ed87013881aa0c2cc088b93563943a0f32b/internal/graph/schema/v0s.graphqls#L244-L276)
and the [MCP report filter](https://github.com/nais/cli/blob/1ec455529af714a5c9901349d6a33ee26b6423fa/MCP.md#L112-L117).
Assessments belong to workloads, even when they share an image digest. With
`EXCLUDE`, list only workloads where the finding remains unassessed; keep
workloads whose assessment excluded the finding in coverage, not on that
finding's reconciliation row.

## Verify an image finding

For each affected workload, record its environment, deployed digest, scan
time and state, advisory, installed package and version, available fix and
any suppression. Use the SBOM to check package presence. Use a current
vulnerability scan of that **same digest** to establish whether the advisory
matches. Trace the installed package to the runtime base or an application
dependency before grouping work. A build-only dependency has a different
verification path. Reachability needs evidence from the consuming code or
configuration. [Nais vulnerability management](https://docs.nais.io/services/vulnerabilities/)
· [SBOM and attestations](https://docs.nais.io/services/vulnerabilities/how-to/sbom/)

Start with workload coverage and package totals. Direct calls to
`get_workload_vulnerability_report` with `include_details` off and to
`get_workload_vulnerability_status` are allowed. Their compact responses hold
counts, digests, repository, commit and timestamps, but no advisory text or
free-text suppression reasons. Check scan time and whether a coverage
error is present, even for `SCANNED`, which keeps the findings of the last
successful scan after a failed rescan. Record only that an error exists,
never its text, and keep that text out of the report. `PENDING`, `NO_SBOM`,
`FAILED` and `UNRESOLVED_IMAGE` leave the workload unchecked; its zero known
findings are not a clean result. For a known-exploitation signal without
advisory text, use the compact report's `only_known_exploited` filter or its
`known_exploited_findings` facet.

For an individual advisory, use read-only GraphQL with a narrow field
selection, or a dated extract filtered before it reaches the model. A field
selection limits `data`, not the raw text in `errors`.
The MCP detail response includes advisory text and free-text suppression
reasons even when filtered by package. Keep `include_details` off in direct
MCP calls. When data must be filtered before it reaches the model, use a
reader that can do so or a pre-filtered extract. If safe detail is
unavailable, record the coverage gap.

Inspect the active schema for the application or job. Page through
`vulnerabilityFindings` with the same filter on every page. These reads follow
current deployments, so record each workload's deployed digest and latest
deployment time before paging and compare both afterwards. Check that every
digest in the pages is the one recorded for its workload. If anything changed
or cannot be read, read the affected workload again or mark the reconciliation
partial. For the CRITICAL and HIGH reconciliation across a team,
`Team.vulnerabilityFindings` with the `environments` filter and `severities:
[CRITICAL, HIGH]` selects the matching findings of every workload at once, and
its `summary` gives server-side counts. Use that severity filter for the
reconciliation rows only. Use the overviews and package totals without a
severity filter, and with the selected suppression scope, for coverage. They
cannot show which advisory matches an installed version or whether a fix
exists, so read findings narrowly at any severity where they could change the
ranking, such as a package shared by several workloads. Count what an action
removes only from findings whose advisory places the target version outside
every affected range, or from a package removal shown to eliminate them. A
fixed version on another release line does not show that the target version is
fixed. Check known-exploited findings at every severity with
`onlyKnownExploited: true` and no severity filter, since KEV listing does not
depend on severity. Match the workload, image digest, advisory ID or alias and
installed package URL. Select the fixed version, `knownExploited`, `epss {
score date }` and `suppression { state }` for that workload. Leave out
advisory descriptions, suppression reasons, actor details and other free text.
On an error or partial data, do not repeat the error text or read a missing
answer as zero. Mark the affected lookup as could not be confirmed and keep
the known coverage. For one digest, count distinct advisory/package-version
pairs and keep the dependency paths needed to choose a fix. Count each image
scan once across replicas.

For a shared base or library, check each consumer's build input and rollout.
Close an image finding only when the same scan state holds both before and
after you read its advisory: the workload runs the expected digest, coverage
is `SCANNED` with no current scan error, and the latest successful scan of
that digest came after the rollout. `get_workload_vulnerability_status` checks
the digest, the successful scan and the error, and its `verified: true` does
not mean zero findings. Without that tool, read the state from
`vulnerabilityCoverage`. On either path, compare the scan time with the
rollout yourself. Between the two reads, look the advisory up by its ID or
alias in the findings for that digest, with suppressed findings included,
regardless of severity. If you narrow by package, use the version-independent
package key, not the old package URL, and check which versions the new digest
contains. An empty result counts only for that digest and scan. If either read
shows another digest, another scan time, another status or a current error,
treat the findings as last known and leave closure open. A pending scan, stale
digest or missing SBOM leaves the corresponding claim open. A library or
workflow without a workload needs consumer evidence.

Nav's Golden Path recommends a minimal, distroless runtime image and shows
Chainguard from Nav's pull-through registry. The playbook also documents
public Chainguard images for runtimes outside the subscription. For another
base, check maintenance, patch delivery and the team's requirements. The old
`navikt/baseimages` are retired. Chainguard does not backport fixes to older
patch or minor versions, so a tag that names only the major version picks up
fixes through regular rebuilds. Check a recent rebuild that pulled the
updated base and reached production. For a pinned digest, verify how the pin
gets updated. Nav documents Digestabot for digest-only changes on a
Chainguard tag in its registry; Dependabot does not propose them.
[Choice of base image](https://github.com/navikt/security-playbook/blob/main/docs/08-sikker-utvikling/baseimages.md)
· [Chainguard images and updates](https://github.com/navikt/security-playbook/blob/main/docs/10-verktoy/chainguard-dockerimages.md)

## Select a manual check

Use [Nav's Golden Path](https://sikkerhet.nav.no/docs/goldenpath/) to choose
a check that could change a priority.

- For a privileged API, compare its actual callers with the effective
  `accessPolicy`, then check which identity can perform the operation on the
  requested resource. [Nais Zero Trust](https://docs.nais.io/workloads/explanations/zero-trust/).
- For sensitive logging, trace a field through the formatter and all sinks
  in configuration or a synthetic test. Team Logs is the private destination
  for necessary sensitive logging. Check for unintended copies in ordinary
  logs. [Nais logging](https://docs.nais.io/observability/logging/).
- For a workflow that publishes or deploys, check which jobs can use write
  permissions or credentials, how third-party actions are locked, and which
  workflow revision the latest relevant zizmor or CodeQL analysis covered.
  [Nav's GitHub guidance](https://github.com/navikt/security-playbook/blob/main/docs/08-sikker-utvikling/github.md).
- For a production credential, read the manifest's secret bindings and
  identify which workloads receive it. Use names and configuration metadata
  only. [Nais Secrets](https://docs.nais.io/services/secrets/).

For a seemingly obsolete service, establish whether it still runs, has
consumers or holds deploy access. The Security Champion helps the team
follow up. Assign the action to the control owner. For remaining risk,
record the decision owner, a safe decision reference and a review trigger.
[Security Champion guidance](https://github.com/navikt/security-playbook/blob/main/docs/security-champion-rolle.md) ·
[TryggNok](https://github.com/navikt/security-playbook/blob/main/docs/08-sikker-utvikling/tryggnok.md)
