# OwlRay MCP

Use an agent you already work with to produce an OwlRay brief. The OwlRay MCP
server lets your agent do the reasoning for an investigation, while OwlRay does
the public-record search, keeps the verification bookkeeping and publishes a
sourced brief.

> **Status:** Claude Code, Codex CLI, Claude and ChatGPT are tested; each
> client page states exactly what was tested and with which version. Other
> clients are untested until we certify them.

## Quick start

Read the [FCRA notice](https://www.owlray.ai/fcra) first. Then open
**Settings → Connections** in OwlRay.

- **Claude or ChatGPT:** choose **Chat app**, copy the server URL and add it as
  a custom connector named OwlRay. The client pages give the menu path.
- **Claude Code or Codex:** choose **Coding agent** and copy the command for
  your client. It has one of these shapes:

  ```sh
  claude mcp add --transport http owlray <endpoint>
  codex mcp add owlray --url <endpoint>
  ```

Sign in when your client asks, in your browser, and approve the access. Then
ask your agent to check the connection with `owlray_account`, which only reads
your balance and charges nothing. Each client page has the full steps.

## Clients

- [Claude Code](docs/clients/claude-code.md) — tested: adding the server,
  signing in, a completed investigation with reviews in sub-agents and both
  downloads.
- [Codex CLI](docs/clients/codex.md) — tested: adding the server, signing in,
  a completed investigation and both downloads.
- [Claude](docs/clients/claude.md) — tested: adding the custom connector,
  signing in, a completed investigation and both downloads.
- [ChatGPT](docs/clients/chatgpt.md) — tested: adding the custom MCP server,
  signing in, a completed investigation and both downloads.
- [Other MCP clients](docs/clients/other-clients.md) — what a client needs to
  connect, and why connecting is not enough to finish an investigation.

## Guides

- [How an investigation runs](docs/guides/how-an-investigation-runs.md) — the
  steps, what each next action means and what to do if a run seems stuck.
- [Independent reviewers](docs/guides/reviewers.md) — the sub-agents your
  agent runs, what you authorize and how to fix a setup OwlRay cannot use.
- [Saving the brief](docs/guides/saving-briefs.md) — downloading the PDF and
  Markdown safely and verifying them.
- [Credits and refunds](docs/pricing.md) — what an investigation costs, when
  the charge comes back and why there is no deadline.

## Server contract

- [Run failures and task packets](docs/contracts/run-failures-and-tasks.md)
- [Tool reference](docs/reference/tools.md), generated from the
  [tool export](docs/reference/tools.json)
- [Changelog](CHANGELOG.md) — what changed in each server instructions
  version

## Responsible use

OwlRay uses only public information. It is not a consumer reporting agency
under the U.S. Fair Credit Reporting Act, and a brief is not a consumer report.
Do not use it to evaluate a person for employment, credit, insurance, housing,
government benefits or licenses, education, or any other purpose the FCRA
regulates. Read the [FCRA notice](https://www.owlray.ai/fcra) before you connect.

## Links

- [OwlRay](https://www.owlray.ai)
- [Privacy policy](https://www.owlray.ai/privacy)
- [Terms](https://www.owlray.ai/terms)
- [Security policy](SECURITY.md)
- [Contributing](CONTRIBUTING.md)

## License

The contents of this repository are licensed under the
[Apache License 2.0](LICENSE). OwlRay and the OwlRay logo are trademarks of
CodeCarvers and are not covered by that license; see [NOTICE](NOTICE).
