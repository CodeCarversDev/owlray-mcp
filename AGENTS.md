# OwlRay MCP — agent entry point

This public repository is the documentation home of the OwlRay MCP server:
setup guides, the tool reference, TypeScript connection examples and
companion client files such as reviewer agent definitions. It contains no
server code. The server runs inside the OwlRay app, whose source is private.

OwlRay turns public signals about a person or company into a sourced brief.
Through MCP, the user's own agent does the reasoning while OwlRay does the
searching, the verification bookkeeping and the publication.

## Where truth lives

| Topic                                                        | Authority                                                                     |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| Server behavior, tool names and descriptions, prices, limits | The OwlRay application, through its `tools/list` output and initialization    |
| What these docs must promise                                 | The OwlRay application's own product specifications, maintained by its team   |
| Voice, product intent and refusals                           | OwlRay's product guidelines, summarized under [Writing rules](#writing-rules) |
| How this repository is organized and checked                 | This file                                                                     |

A change to what the docs promise — supported clients, prices, permissions,
the workflow, limits, anything a user relies on — is decided in the OwlRay
application first and implemented here. Typos, broken links, formatting and
clarifications that change no promise do not need that.

## Hard rules

- Never retype a number, tool name or tool description from memory. Copy it
  from the server's own contract: its `tools/list` output or the
  [generated tool export](docs/reference/tools.json). When the source is not
  available to you, leave a visible gap instead of guessing.
- A client is **tested** only with certification evidence: the client version,
  the MCP protocol revision, a completed investigation and both downloads
  verified. A client that only connects is listed as untested connectivity,
  never as supported. Do not imply universal compatibility.
- Every client connects to the one endpoint the app's settings shows, copied
  from there. Examples use the `<endpoint>` placeholder, never a retyped host.
  Pages in this repository are not an MCP endpoint. The one exception is
  `server.json`, the MCP Registry entry: its `remotes` URL must be the endpoint
  the app serves, and its `version` the one the server reports.
- No credentials in examples: no access tokens, refresh tokens, client secrets
  or API keys, not even fake-looking ones. TypeScript examples read their
  configuration from environment variables and leave token storage to the
  client or SDK.
- Never document a way around a safeguard: browser identity confirmation,
  client sandboxing or scopes. A permission rule that pre-approves OwlRay's own
  tools is documented as the user's choice, naming the tools that charge or
  cancel and how to keep approving those by hand; never suggest a mode or
  setting that approves every tool of every server. MCP grants no billing
  management; do not suggest otherwise.
- Never name an internal pipeline stage, role or reviewer type. Use the public
  task `kind` and the opaque slot labels the server publishes. Every file here
  is public, including companion files a user copies to their machine.
- Example subjects are fictional and role-based ("a contractor in Denver"),
  never a real person. Never paste real brief content, subject data or signed
  download links.

## Writing rules

- Public content is written in English.
- The brand is spelled **OwlRay**. Headings use sentence case.
- Calm and plain: say what happens, what it costs and what can fail. OwlRay is
  ordinary research, never surveillance: no "discover anyone", no dramatic
  framing, no emoji.
- Be exact about limits and uncertainty: what OwlRay verifies, what it records
  as client-reported and unverified, and what the user must do in a browser.
- Wherever setup begins, link the [FCRA notice](https://www.owlray.ai/fcra):
  OwlRay must not be used for employment, credit, insurance, housing or any
  other decision the FCRA regulates.

## TypeScript examples

Examples are code, not prose: each one must typecheck and run against the
current server contract. Use TypeScript ESM on Node LTS, pnpm, and the official
MCP TypeScript SDK. Keep each example minimal and single-purpose, and state the
SDK and protocol versions it was tested with on the page that embeds it.

## Checks

Run `pnpm install`, then `pnpm check` before proposing a change. It uses Node
22 or later and Prettier, pinned in `package.json`, and fails when:

- `docs/reference/tools.md` differs from what `tools.json` generates;
- a relative link points to a missing file or heading;
- a file is not formatted. Run `pnpm format` to fix it; `tools.json` is left
  as the server exported it.

`docs/reference/tools.json` is the server's own tool export. Replace it only
with the export of the server version these docs describe, never by hand, then
run `pnpm docs:tools` to regenerate the tool reference. Never edit
`docs/reference/tools.md` directly.

Preview rendered Markdown as well; `pnpm check` does not judge prose or
formatting. TypeScript examples, when they arrive, add their typecheck here.
