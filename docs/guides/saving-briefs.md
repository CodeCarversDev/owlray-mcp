# Saving the brief

A completed brief stays on OwlRay. Your agent can also save it as a PDF and a
Markdown file on your computer. This needs network access to the download
addresses and permission to write the files, which your client grants
separately from the OwlRay connection. OwlRay never sees or writes your files.

## What the export returns

`owlray_export_brief` returns the brief's `platformUrl` and one descriptor per
file:

| Field                     | Meaning                                                       |
| ------------------------- | ------------------------------------------------------------- |
| `kind`                    | `pdf` or `markdown`                                           |
| `status`                  | `ready`, `pending` (still being made) or `failed`             |
| `fileName`, `contentType` | The suggested file name and its type                          |
| `byteSize`, `sha256`      | The exact size and SHA-256 of the file, on `ready` only       |
| `url`, `expiresAt`        | A download address and when it stops working, on `ready` only |

A download address is short-lived; the tool description in the
[tool reference](../reference/tools.md) states how long. Calling
`owlray_export_brief` again renews it at no charge.

## How your agent saves each file

1. Save into the directory you chose, or `./owlray-reports/` when you did not
   choose one.
2. Download into a new temporary file in that directory, created so that it
   cannot replace an existing file.
3. Compare the temporary file's size and SHA-256 with the descriptor. Only when
   both match, rename it to its final name.
4. Never overwrite an existing file and never follow a symbolic link. If the
   name is taken, use an unused one, for example by adding a number before the
   extension.
5. Report each file's outcome with its actual local path.

## When something goes wrong

| What happened                  | What your agent does                                                       |
| ------------------------------ | -------------------------------------------------------------------------- |
| The download address expired   | Calls `owlray_export_brief` again and retries; nothing is charged or rerun |
| A file is `pending`            | Waits and asks for the export again                                        |
| A file is `failed`             | Reports it; you can download or retry it from the brief's page on OwlRay   |
| Size or SHA-256 does not match | Deletes the temporary file and reports the mismatch; never keeps the file  |
| Writing is denied              | Reports it, and which file it could not save                               |
| Only one file was saved        | Reports exactly which one; never says both were saved                      |

Whatever happens locally, the brief stays available at its `platformUrl` on
OwlRay.

## Ask for it

You can ask your agent in your own words, for example:

> Save the OwlRay brief's PDF and Markdown into `./owlray-reports/`. Verify
> each file's size and SHA-256 before keeping it, never overwrite a file, and
> tell me where each one was saved.
