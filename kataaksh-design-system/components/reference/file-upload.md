---
title: "File upload"
slug: file-upload
group: Inputs
origin: derived
summary: "Drop files, or choose them, and watch them arrive."
related: [progress, field, button]
---

# File upload

Drop files, or choose them, and watch them arrive.

## Styles
- Dashed area, radius 12, icon and two lines. It turns blue while a file is over it.
- Each file is a row: icon, name, size or progress, remove.

## Usage
### Use
- Attachments, imports.
### Not for
- A profile photo: use an avatar with an Edit button.

## Rules
- **Must** State the limit before people pick a file.
- **Must** Keep the failed file in the list, with the reason and the fix.

## Accessibility
- The area is a button, so the keyboard works. Progress is announced.

## Edge cases
| Scenario | Fix |
|---|---|
| Too big | "Over 10 MB. Try a smaller file." |

## API
| Prop | Type | Default |
|---|---|---|
| `max` | `number (bytes)` | `required` |
| `accept` | `string` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-disabled` | #b4b4b4 | #606060 |
| `--k-blue-bg` | #e9f4ff | rgb(0 145 255 / .18) |
| `--k-blue` | #0091ff | same |
| `--k-progress-fill` | #0091ff | same |
| `--k-red-tx` | #c62a2f | #ff968c |
