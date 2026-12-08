# How an investigation runs

An investigation through MCP is a conversation between your agent and OwlRay
that can last a long time. Your agent does the reasoning; OwlRay searches
public records, checks the answers and publishes the brief. A few steps need
you.

## The steps

1. **Start.** Your agent calls `owlray_start_investigation` with the subject:
   a first and last name plus a company or a country. A city, a phone or a
   public profile URL is optional and helps OwlRay tell the person apart from
   others with the same name. Your agent passes the subject exactly as you
   gave it and adds no detail you did not state. A start without a company or
   a country is refused and charges nothing. A start charges two credits, or
   your last credit when only one is left; see
   [credits and refunds](../pricing.md).
2. **Confirm the subject.** OwlRay shows you the people who could match. You
   confirm who the investigation is about in your browser, signed in to
   OwlRay. No tool can confirm it for you, and OwlRay runs no public-record
   search before you do.
3. **Set up the reviewers.** Your agent tells OwlRay how it will run the
   independent reviewers as sub-agents. OwlRay waits until it can use that
   setup. See [independent reviewers](reviewers.md).
4. **Work the tasks.** OwlRay hands your agent tasks: claim one, read its
   packet, submit an answer. OwlRay validates each answer and allows one
   correction. The [task contract](../contracts/run-failures-and-tasks.md)
   describes the loop in detail.
5. **Read and save the brief.** When the investigation completes, the brief is
   on OwlRay. Your agent can read it with `owlray_get_brief` and save its PDF
   and Markdown; see [saving the brief](saving-briefs.md).

## What the investigation needs next

`owlray_get_investigation` reports `nextAction`:

| `nextAction`            | What it means                                                             | Who acts                                                                        |
| ----------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `claim_task`            | A task is ready                                                           | Your agent claims it with `owlray_next_task`                                    |
| `processing`            | OwlRay is working, or every ready task is already leased                  | Your agent waits `retryAfterMs` and asks again                                  |
| `confirm_identity`      | The subject needs confirming                                              | You, in your browser                                                            |
| `no_identity_match`     | OwlRay found no one matching the subject                                  | You decide; your agent relays `identityGuidance.message`                        |
| `review_setup_required` | The last reviewer setup could not be used; `reviewSetup.reasons` says why | You and your agent; see [reviewers](reviewers.md#when-the-setup-cannot-be-used) |
| `role_unavailable`      | The investigation needs work no connected agent can supply                | No one through MCP; follow it on OwlRay                                         |
| `none`                  | The investigation has ended                                               | Read the brief, or relay `failure.reason` if it `Failed`                        |

When the subject needs confirming, `owlray_next_task` returns the address of
the page where you confirm it.

## When no one matches

If OwlRay finds no one matching the subject, the investigation reports
`no_identity_match` and searches nothing more. `identityGuidance.missingAnchors`
lists the details the start left out, and `identityGuidance.message` says what
to do next. Your agent relays that message to you:

- **An investigation your agent started** can be cancelled for a refund
  through MCP, with your agreement. A new investigation with more details
  charges again.
- **An investigation started on the OwlRay website** is cancelled there, on
  its own page, not through MCP. Start the new search there too.

## If it seems stuck

- **Your client asked to approve a tool.** The investigation is not lost: it
  waits with no deadline. Approve the tool and ask your agent to continue the
  same investigation.
- **Your agent stopped or lost the conversation.** Ask it to continue the
  existing investigation. `owlray_list_investigations` lists the ones your
  account owns, newest first.
- **Sign-in expired or the connection was revoked.** Sign in again from your
  client; the client pages say how. If you revoked the connection in
  **Settings → Connections**, review it there before signing in again.
- **It ended as `Failed`.** `failure.reason` says what happened. If
  `retry.available` is true, your agent can retry it for free, after asking
  you, up to three times; it resumes from where it stopped. If it still cannot
  finish, write to [support@owlray.ai](mailto:support@owlray.ai). Starting
  again instead is a new investigation and charges again.

Never start a second investigation to unblock the first: it charges again and
the first keeps waiting.
