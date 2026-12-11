# Other MCP clients

> **Status: not supported.** Only Claude Code, Codex CLI, Claude and ChatGPT
> have completed an investigation; their pages say what has been tested.
> Another client may connect, but connecting does not mean it can complete an
> investigation.

Read the [FCRA notice](https://www.owlray.ai/fcra) before you connect. OwlRay
must not be used for employment, credit, insurance, housing or any other
decision the FCRA regulates.

## What a client needs to connect

OwlRay applies the same sign-in and the same checks to every client; it does
not refuse one by name. A client connects when it supports:

- **Streamable HTTP** to the endpoint shown in **Settings → Connections**.
  Copy it from there; this documentation is not an MCP endpoint.
- **OAuth sign-in in a browser**, with PKCE. The client discovers OwlRay's
  sign-in service from the endpoint's OAuth protected-resource metadata.
- **Client ID Metadata Documents** to identify itself. OwlRay's sign-in
  service does not offer dynamic client registration, so a client that can
  only register dynamically cannot sign in.

The scopes a connection asks for, and which tools need each one, are in the
[tool reference](../reference/tools.md). Reading your balance or your
briefs needs none of the investigation workflow below.

## What a client needs to finish an investigation

Connecting is not enough. To complete an investigation, a client must also:

- start fresh sub-agents for OwlRay's independent reviewers, with at least two
  different models, and report a review profile OwlRay accepts; see
  [independent reviewers](../guides/reviewers.md);
- keep working through a long loop of tool calls, possibly over a long time;
- download two files and write them to your disk; see
  [saving the brief](../guides/saving-briefs.md).

The setup task lists the accepted profiles in `context.profiles`. A client
without an accepted profile stops at the reviewer setup, with
`unsupported_profile_version` among the reasons, before any public-record
search. The reviewer setup comes after you confirm the subject, so by then the
charge is kept even if you cancel; see [credits and refunds](../pricing.md).
Use a client listed in this documentation for an investigation you pay for.

## Tell us

If you need a client that is not listed, open an issue with the client's name
and version; see [CONTRIBUTING](../../CONTRIBUTING.md). We list a client only
after we have tested it ourselves.
