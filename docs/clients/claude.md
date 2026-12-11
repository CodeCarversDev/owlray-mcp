# Claude

> **Status: tested.**
>
> - **Investigation and downloads:** Claude, with Claude Opus 5.5, completed
>   an investigation on December 10, 2026, from start to a verified brief, and
>   both files were downloaded.
> - **Client version:** the Claude release current on December 10, 2026.
> - **MCP protocol revision:** not recorded for this test.

These notes cover Claude's chat app with OwlRay added as a custom connector.
Claude Code has [its own page](claude-code.md).

Read the [FCRA notice](https://www.owlray.ai/fcra) before you connect. OwlRay
must not be used for employment, credit, insurance, housing or any other
decision the FCRA regulates.

## Add the connector

1. Open **Settings → Connections** in OwlRay, choose **Chat app** and copy the
   server URL. Use it exactly as settings shows it; it carries no secret.
2. In Claude, open **Settings → Plugins → Add → Add custom connector**, paste
   the URL and name the connector OwlRay. On a team plan, the workspace owner
   adds it.

## Sign in

Claude sends you to OwlRay in your browser. Sign in and approve the access
Claude asks for. Let Claude manage the credentials; do not copy tokens into a
chat. Once you approve, the connection appears in **Settings → Connections** in
OwlRay.

To disconnect, remove the connector in Claude or revoke the connection from
**Settings → Connections** in OwlRay.

## Check the connection

Start a new chat with the OwlRay connector enabled and ask:

> Use OwlRay's `owlray_account` tool to check that my connection works. Do not
> start an investigation.

That tool is read-only and cannot buy credits. The public tool contract is in
the [tool reference](../reference/tools.md).

## Approve the work

Review any tool approval requests Claude presents. In particular,
`owlray_start_investigation` charges credits at acceptance, and
`owlray_cancel_investigation` ends a run. Agree with Claude on the subject and
whether to start or cancel before it uses those tools.

An investigation is a long loop of tool calls. If Claude stops before the run
finishes, ask it to continue the existing run in the same chat. OwlRay runs
have no deadline; do not start a replacement just because Claude stopped. See
[run failures and task packets](../contracts/run-failures-and-tasks.md).

## What still needs you

- **The subject.** You confirm who the investigation is about in your browser,
  signed in to OwlRay, before paid search. Claude cannot confirm for you.
- **The reviewers.** OwlRay asks Claude to run its independent reviewers, and
  Claude may do so only if you authorize it. See
  [independent reviewers](../guides/reviewers.md).
- **Downloads.** Ask Claude to export the brief for its PDF and Markdown. A
  download address is short-lived; asking again renews it at no charge, and the
  brief stays on OwlRay either way. See
  [saving the brief](../guides/saving-briefs.md).
- **Billing.** The connection cannot buy credits or change your plan. See
  [credits and refunds](../pricing.md).

[How an investigation runs](../guides/how-an-investigation-runs.md) walks
through the whole run and what to do if it seems stuck.
