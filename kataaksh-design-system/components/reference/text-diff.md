---
title: "Text diff"
slug: text-diff
group: Data
origin: derived
summary: "What changed between two versions of a text."
related: [rich-text-editor, message]
---

# Text diff

What changed between two versions of a text.

## Styles
- Removed words on red tint with a line through, added words on green tint. Word counts on top.

## Usage
### Use
- AI edits before they are accepted, doc history.
### Not for
- Code: use a line diff.

## Rules
- **Must** Compare whole words, not letters.
- **Must** Put Accept and Reject beside it when the change is not made yet.

## Accessibility
- `del` and `ins`, with "Removed" and "Added" for screen readers.

## Edge cases
| Scenario | Fix |
|---|---|
| Nearly everything changed | Show the two versions side by side |

## API
| Prop | Type | Default |
|---|---|---|
| `before, after` | `string` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-red-bg` | #ffefef | rgb(229 72 77 / .18) |
| `--k-red-tx` | #c62a2f | #ff968c |
| `--k-green-bg` | #e9f9ee | rgb(48 164 108 / .2) |
| `--k-green-tx` | #18794e | #5bd68c |
