# Credits and refunds

OwlRay counts in whole credits, drawn from the same balance whichever way an
investigation runs.

| How the investigation runs                  | Credits |
| ------------------------------------------- | ------- |
| With your own agent, through the MCP server | 2       |
| By OwlRay itself, started on the web        | 3       |

Through MCP, the reasoning and the reviews run on your own agent, under your
client's own plan and usage limits; OwlRay runs no model for the
investigation. The credits cover OwlRay's public-record search, the
verification bookkeeping and the published brief.

Plans and their monthly credits are listed on
[OwlRay's pricing](https://www.owlray.ai/#pricing). `owlray_account` reports
your balance, what each kind of investigation costs and how many of each your
balance affords. The MCP connection cannot buy credits or change your plan; do
that in a browser, signed in to OwlRay.

## When the credits are charged

`owlray_start_investigation` charges the credits when OwlRay accepts the
investigation, before you confirm who it is about. Repeating a start with the
same `startKey` and the same subject returns the original investigation
without a second charge.

Your last credits still start an investigation. If your balance is below the
price but not zero, the investigation takes what is left and your balance ends
at zero. With no credits, a start is refused. `owlray_account` counts a
remainder short of a price as one more investigation.

## Refunds

The charge comes back once, in full, if the investigation is cancelled, or
ends as `Failed`, before any of its public-record searches has received an
answer. A refund returns exactly what the start took, so an investigation
started on your last credit returns that credit. Once a search has received an
answer, with or without results, the charge is kept.

In practice:

- **While you choose the subject**, cancelling always returns the charge. You
  can cancel there in your browser, or ask your agent to.
- **Once you confirm the subject**, there is no going back in the browser.
  OwlRay starts searching as soon as it accepts your agent's
  [reviewer setup](guides/reviewers.md), and from the first answer the charge
  is kept. Your agent can still cancel with `owlray_cancel_investigation`,
  which stops the work; the charge comes back only if no search has answered
  yet, for example when the reviewer setup was never accepted.
- **If OwlRay stops an investigation because of its own spending limit**, the
  charge comes back.

Confirm the subject only when you are sure you want the investigation.

`owlray_get_investigation` reports what became of the charge in
`charge.refund`:

| `charge.refund` | Meaning                                              |
| --------------- | ---------------------------------------------------- |
| `none`          | Nothing is decided yet: the investigation is running |
| `refunded`      | The charge came back                                 |
| `retained`      | The charge stands                                    |

Investigations from before the current refund rule may still report
`refund_pending_reconciliation`.

## No deadline

An unfinished investigation stays resumable until it completes or you cancel
it. Waiting for you to confirm the subject, for a tool approval or for your
agent to come back costs nothing more. Do not start a new investigation to
continue one that stopped: a new one charges again.
