# OwlRay MCP

Use an agent you already work with to produce an OwlRay brief. The OwlRay MCP
server lets your agent do the reasoning for an investigation, while OwlRay does
the public-record search, keeps the verification bookkeeping and publishes a
sourced brief.

> **Status: in progress.** Claude Code is tested; each client page states
> exactly what was tested and with which version. Other setup guides are
> published as each client completes certification.

## Clients

- [Claude Code](docs/clients/claude-code.md) — tested: adding the server,
  signing in and approving its tools.
- [Codex CLI](docs/clients/codex.md) — untested connectivity notes:
  adding the server, signing in and checking authenticated access.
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
