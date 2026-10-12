# Security policy

OwlRay handles information about real people, so we treat security reports as
a priority.

## Reporting a vulnerability

Report privately through GitHub:
[report a vulnerability](https://github.com/CodeCarversDev/owlray-mcp/security/advisories/new)
on this repository. Please do not open a public issue, pull request or
discussion about a security problem.

Include:

- what you found and why it matters;
- steps to reproduce, with the affected endpoint or file;
- the MCP client and version you used, if relevant;
- the time of your requests in UTC, so we can find them in our logs.

Leave out access tokens, download links and any information about a person. If your report needs them, say so and we will arrange a safe way to
share them.

We will acknowledge your report, keep you informed while we investigate, and
tell you when it is fixed. We credit reporters who want to be credited.

## Scope

In scope:

- the hosted OwlRay MCP endpoint at `https://app.owlray.ai/mcp` and its OAuth
  protected-resource metadata;
- the OAuth authorization, consent, refresh and revocation flow for MCP
  connections;
- access across accounts: reading, answering or exporting anything that
  belongs to another account;
- escalation beyond the permissions a connection was granted, including source
  text in a task that changes what an agent is allowed to do;
- leaks of credentials, information about a person, or download links;
- documentation, examples and companion files in this repository that would
  put a user at risk if followed.

Out of scope:

- vulnerabilities in MCP clients themselves; report those to their vendors;
- the accuracy of a brief's content, which is product feedback: write to
  [hello@owlray.ai](mailto:hello@owlray.ai);
- denial of service, spam, social engineering and physical attacks;
- findings with no demonstrated security impact, such as a missing header on
  its own.

## Testing rules

- Test only with accounts and connections you own.
- Do not access, change or keep data that is not yours. If you reach someone
  else's data, stop, do not share it, and tell us.
- Do not run investigations about other people to test the service. If your
  research needs a completed run, make yourself the subject or ask us first.
- Do not degrade the service for other users.

## Supported versions

The MCP server is a hosted service, so only the current version is supported.
Documentation fixes apply to the `main` branch of this repository.
