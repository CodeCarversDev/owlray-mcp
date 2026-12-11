# ChatGPT

> **Status: tested.**
>
> - **Investigation and downloads:** ChatGPT, with Sol, completed an
>   investigation on December 10, 2026, from start to a verified brief, and
>   both files were downloaded.
> - **Client version:** the ChatGPT release current on December 10, 2026.
> - **MCP protocol revision:** not recorded for this test.

These notes cover ChatGPT's chat app with OwlRay added as a custom MCP server.
Codex has [its own page](codex.md).

Read the [FCRA notice](https://www.owlray.ai/fcra) before you connect. OwlRay
must not be used for employment, credit, insurance, housing or any other
decision the FCRA regulates.

## Add the connector

1. Open **Settings → Connections** in OwlRay, choose **Chat app** and copy the
   server URL. Use it exactly as settings shows it; it carries no secret.
2. In ChatGPT, open **Plugins → Add → Add custom MCP server**, paste the URL
   and name it OwlRay. On a team plan, the workspace owner adds it.

## Sign in

ChatGPT sends you to OwlRay in your browser. Sign in and approve the access
ChatGPT asks for. Let ChatGPT manage the credentials; do not copy tokens into a
chat. Once you approve, the connection appears in **Settings → Connections** in
OwlRay.

To disconnect, remove the server in ChatGPT or revoke the connection from
**Settings → Connections** in OwlRay.

## Check the connection

Start a new chat with OwlRay enabled and ask:

> Use OwlRay's `owlray_account` tool to check that my connection works. Do not
> start an investigation.

That tool is read-only and cannot buy credits. The public tool contract is in
the [tool reference](../reference/tools.md).

## Approve the work

Review any tool approval requests ChatGPT presents. In particular,
`owlray_start_investigation` charges credits at acceptance, and
`owlray_cancel_investigation` ends a run. Agree with ChatGPT on the subject and
whether to start or cancel before it uses those tools.

An investigation is a long loop of tool calls. If ChatGPT stops before the run
finishes, ask it to continue the existing run in the same chat. OwlRay runs
have no deadline; do not start a replacement just because ChatGPT stopped. See
[run failures and task packets](../contracts/run-failures-and-tasks.md).

## What still needs you

- **The subject.** You confirm who the investigation is about in your browser,
  signed in to OwlRay, before paid search. ChatGPT cannot confirm for you.
- **The reviewers.** OwlRay asks ChatGPT to run its independent reviewers, and
  ChatGPT may do so only if you authorize it. See
  [independent reviewers](../guides/reviewers.md).
- **Downloads.** Ask ChatGPT to export the brief for its PDF and Markdown. A
  download address is short-lived; asking again renews it at no charge, and the
  brief stays on OwlRay either way. See
  [saving the brief](../guides/saving-briefs.md).
- **Billing.** The connection cannot buy credits or change your plan. See
  [credits and refunds](../pricing.md).

[How an investigation runs](../guides/how-an-investigation-runs.md) walks
through the whole run and what to do if it seems stuck.
