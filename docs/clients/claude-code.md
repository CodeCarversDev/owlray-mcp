# Claude Code

> **Status: tested.**
>
> - **Investigation:** Claude Code 2.1.287 and 2.1.288 completed an
>   investigation on October 2, 2026, from start to a verified brief.
> - **Downloads:** Claude Code 2.1.296, on MCP protocol revision 2025-11-25,
>   exported that brief on October 12, 2026, and saved both files, each
>   matching the export's size and SHA-256.
> - **Reviews in sub-agents:** Claude Code 2.1.339 completed an investigation
>   on December 8, 2026, with its reviews in sub-agents, as
>   [independent reviewers](../guides/reviewers.md) describes, and saved both
>   files, each matching the export's size and SHA-256.

Read the [FCRA notice](https://www.owlray.ai/fcra) before you connect. OwlRay
must not be used for employment, credit, insurance, housing or any other
decision the FCRA regulates.

## Add the server

Open **Settings → Connections** in OwlRay and copy the Claude Code command. It
has this shape:

```sh
claude mcp add --transport http owlray <endpoint>
```

Use the endpoint exactly as settings shows it. The command carries no secret.
By default Claude Code adds the server to the current project only; add
`--scope user` to the command to use OwlRay in every project.

## Sign in

Adding the server saves its address; it does not sign you in. Start Claude
Code, run `/mcp`, select `owlray` and follow the steps in your browser: sign in
to OwlRay and approve the access Claude Code asks for. If your browser does not
open, copy the URL Claude Code shows. From a terminal, `claude mcp login owlray`
does the same.

Claude Code stores the token and refreshes it. To disconnect, choose **Clear
authentication** in `/mcp` or run `claude mcp logout owlray`. You can also
revoke the connection from **Settings → Connections** in OwlRay.

## Approve OwlRay's tools

An investigation is a long loop of tool calls: claim a task, read its input,
submit an answer, ask for the next one. When Claude Code asks whether it may
use an OwlRay tool, approve it. If Claude Code offers to remember the choice,
accepting it means fewer questions for the rest of the run.

If a call is blocked, for example because auto mode's safety check is
unavailable, the run is not lost. It waits with no deadline; approve the tool
and let your agent continue.

### Optional: approve them ahead of time

To stop being asked during a run, add these rules to `~/.claude/settings.json`,
merging them into any `permissions` lists you already have:

```json
{
  "permissions": {
    "allow": ["mcp__owlray"],
    "ask": [
      "mcp__owlray__owlray_start_investigation",
      "mcp__owlray__owlray_cancel_investigation"
    ]
  }
}
```

The `allow` rule covers every OwlRay tool. The `ask` rule keeps Claude Code
asking you before the two that matter most: `owlray_start_investigation`, which
charges credits, and `owlray_cancel_investigation`, which ends a run. Claude
Code checks `ask` rules before `allow` rules, so those two still prompt. Leave
the `ask` rule out only if you want your agent to start and cancel runs without
asking you.

Both rules assume you named the server `owlray` in `claude mcp add`. See Claude
Code's [permission documentation](https://code.claude.com/docs/en/permissions)
for how rules are evaluated.

## What still needs you

Approving the tools does not approve anything outside them:

- **The subject.** Before any paid search, you confirm who the investigation is
  about in your browser, signed in to OwlRay. Your agent cannot do this for
  you.
- **The reviewers.** OwlRay asks Claude Code to run its independent reviewers
  as sub-agents, on Haiku and Sonnet, and your agent may do so only if you
  authorize it. See
  [independent reviewers](../guides/reviewers.md), which also has an optional
  reviewer definition for Claude Code.
- **Downloads.** Saving the brief's PDF and Markdown needs network access to
  the download URL and permission to write the files. Claude Code asks for
  those separately. See [saving the brief](../guides/saving-briefs.md).
- **Billing.** The connection cannot buy credits or change your plan. See
  [credits and refunds](../pricing.md).

[How an investigation runs](../guides/how-an-investigation-runs.md) walks
through the whole run and what to do if it seems stuck.
