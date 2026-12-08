# Codex CLI

> **Status: tested.**
>
> - **Investigation and downloads:** Codex CLI 0.174.0 completed an
>   investigation on December 8, 2026, from start to a verified brief, and
>   saved both files, each matching the export's size and SHA-256.
> - **MCP protocol revision:** 2025-06-18, as OwlRay negotiated it with Codex
>   CLI 0.174.0 on December 8, 2026.

Read the [FCRA notice](https://www.owlray.ai/fcra) before you connect. OwlRay
must not be used for employment, credit, insurance, housing or any other
decision the FCRA regulates.

## Add the server

Open **Settings → Connections** in OwlRay and copy the Codex command. It has
this shape:

```sh
codex mcp add owlray --url <endpoint>
```

Use the endpoint exactly as settings shows it. The command carries no secret.
Codex saves the server in `~/.codex/config.toml`. The syntax was checked
against Codex CLI `0.174.0`.

## Sign in

If adding the server starts OAuth, follow the browser steps. Otherwise run:

```sh
codex mcp login owlray
```

Sign in to OwlRay and approve the requested access. Let Codex manage the
credentials; do not copy tokens into a project or a chat.

## Check the connection

```sh
codex mcp get owlray
```

Check that the server is enabled and uses `streamable_http`. This checks the
saved configuration; it does not prove authentication or a working tool call.

Start a new Codex session and use `/mcp` to inspect the active servers. Ask:

> Use OwlRay's `owlray_account` tool to check that my connection works. Do not
> start an investigation.

That tool is read-only and cannot buy credits. A successful response checks
authenticated access without starting a paid run. The public tool contract is
in the [tool reference](../reference/tools.md).

## Approve the work

Review any tool approval requests Codex presents. In particular,
`owlray_start_investigation` charges credits at acceptance, and
`owlray_cancel_investigation` ends a run. Agree with your agent on the subject
and whether to start or cancel before it invokes those tools.

An investigation requires repeated task calls. If a permission request blocks
the next call, resolve it and ask the agent to continue the existing run.
OwlRay runs have no deadline; do not start a replacement just because the
agent stopped for approval. See
[run failures and task packets](../contracts/run-failures-and-tasks.md).

## What still needs you

- **The subject.** You confirm who the investigation is about in your browser,
  signed in to OwlRay, before paid search. Your agent cannot confirm for you.
- **The reviewers.** Codex runs OwlRay's independent reviewers as sub-agents
  only if you authorize it. See [independent reviewers](../guides/reviewers.md).
- **Downloads.** Saving the PDF and Markdown requires network access and
  permission to write the destination files. MCP access does not grant those
  permissions. See [saving the brief](../guides/saving-briefs.md).
- **Billing.** The connection cannot buy credits or change your plan. See
  [credits and refunds](../pricing.md).

[How an investigation runs](../guides/how-an-investigation-runs.md) walks
through the whole run and what to do if it seems stuck.

## Disconnect or troubleshoot

Run `codex mcp logout owlray` to remove the stored OAuth credentials, or
`codex mcp remove owlray` to remove the server configuration. Revoke access
from **Settings → Connections** in OwlRay.

If the tools are missing after setup, open a new Codex session. If sign-in is
required, run the login command again. If OwlRay reports that the connection
was revoked, review it in OwlRay's settings before trying to sign in again.

If registration reports that it cannot write `~/.codex/config.toml`, run it
from a terminal permitted to write your Codex configuration.

See [OpenAI's MCP documentation](https://developers.openai.com/codex/mcp/)
for Codex configuration and OAuth details. These notes cover Codex CLI;
other Codex surfaces need their own verification.
