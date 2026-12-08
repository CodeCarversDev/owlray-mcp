# Contributing

Thanks for helping improve the OwlRay MCP documentation. This repository holds
the docs and companion client files, such as the optional reviewer definition,
and will hold TypeScript connection examples.
The server is not here — its source is private — so some requests take a
different path.

## What we accept

| Change                                             | How                                                                                                   |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Typos, broken links, unclear steps                 | Pull request                                                                                          |
| Fixes to a TypeScript example                      | Pull request; the example must still typecheck and run                                                |
| Improvements to companion files (skills, agents)   | Pull request, once they exist                                                                         |
| A bug in the MCP server: wrong result, error, auth | Issue                                                                                                 |
| A client you got working that isn't listed         | Issue with the client name and version; we list a client as tested only after we certify it ourselves |
| A feature request                                  | Issue                                                                                                 |
| A security problem                                 | Never an issue: follow [SECURITY.md](SECURITY.md)                                                     |

A change to what the documentation promises — supported clients, prices,
permissions or the workflow — goes through our internal spec process first. We
may ask to hold a pull request until that is done, or rework it ourselves.

## Reporting a bug

Include:

- the MCP client and its version, and your operating system;
- the tool you called and the error or unexpected result;
- the approximate time in UTC;
- what you expected to happen.

Leave out access tokens, names of real people, brief content and download
links. Redact before you post.

## Pull requests

- Keep each pull request small and about one thing, and explain why in its
  description.
- Write in English and follow the writing rules in [AGENTS.md](AGENTS.md); they
  apply to people as much as to agents.
- Run `pnpm install`, then `pnpm format` and `pnpm check`, before you open
  the pull request.
- Use fictional, role-based example subjects, never a real person.
- Examples read configuration from environment variables. Never commit
  credentials.

By submitting a contribution you agree that it is licensed under the Apache
License 2.0, as section 5 of [LICENSE](LICENSE) describes. The OwlRay name and
logo are not licensed; see [NOTICE](NOTICE).
