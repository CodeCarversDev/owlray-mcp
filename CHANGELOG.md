# Changelog

Changes to the OwlRay MCP server contract and to this documentation, newest
first. The server reports its instructions version in
`serverInfo.instructionsVersion`; an entry names that version when it changed.

## 2026-12-10: documentation

- Claude and ChatGPT are tested as custom connectors: each completed an
  investigation and both files were downloaded. See
  [Claude](docs/clients/claude.md) and [ChatGPT](docs/clients/chatgpt.md).

## 2026-12-08: documentation

- The charge comes back only when an investigation is cancelled while you
  choose the subject. After you confirm it, the charge is kept; a failed run
  is recovered with up to three free retries, then support. Plan purchases and
  renewals go to support. See [credits and refunds](docs/pricing.md).
- Codex CLI 0.174.0 is tested: a completed investigation and both downloads
  verified, on MCP protocol revision 2025-06-18. See
  [Codex CLI](docs/clients/codex.md).
- Claude Code 2.1.339 completed an investigation with its reviews in
  sub-agents. See [Claude Code](docs/clients/claude-code.md).
- Security reports go by email; see [SECURITY.md](SECURITY.md).

## 2026-12-07: two-credit MCP runs

- An investigation through MCP charges two credits, or the last credit when
  only one is left. One started on the web still charges three.
- A refund returns exactly what the start took.
- `owlray_account` counts a remainder short of a price as one more
  investigation.

See [credits and refunds](docs/pricing.md).

## Instructions version 12: 2026-11-12

- OwlRay sets no lease limit. `processing` carries only `retryAfterMs`; its
  `reason` (`worker_processing`, `lease_cap`) is gone.
- `concurrency` carries only `moreAvailable`; `parallelizable` and
  `maxActiveLeases` are gone.
- `owlray_next_task` accepts an optional `kind` to lease only that kind of
  task.
- A sub-agent given an `analysis` task claims the next `analysis` task itself
  after submitting.

## Instructions version 11: 2026-11-04

- Agents work in parallel by default, one sub-agent per lease.

## Instructions version 10: 2026-10-21

- A failed run reports `retry`, and `owlray_retry_investigation` retries it
  from where it stopped, free, up to three times.
- Failure reasons no longer say a run cannot be resumed or tell the user to
  start a new one.

## Instructions version 9: 2026-10-16

- `owlray_start_investigation` requires a company or a country with the name;
  a start without either is refused and charges nothing.
- An investigation whose subject matches no one reports `no_identity_match`
  with `identityGuidance`.

## Instructions version 8: 2026-10-06

- A `review` task may cover a batch of claims, answered in one submission
  with one vote per claim.

## Instructions version 7: 2026-10-05

- A ready task can be claimed while OwlRay validates earlier answers.
- `processing` carries a `reason`, removed again in version 12.

## Instructions version 6: 2026-10-05

- Task descriptors carry `kind` instead of `role`.
- `reviewerKey` is an opaque slot label on a `review` task and `null` on every
  other kind.
- `concurrency.moreAvailable` replaces `concurrency.siblingsRemaining`.
