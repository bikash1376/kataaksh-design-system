---
title: "Source chip"
slug: source-chip
group: AI
origin: derived
summary: "The place an answer came from."
related: [message, reasoning]
---

# Source chip

The place an answer came from.

## Styles
- 18px square, 11px/600 number, `--k-bg-mute`, right after the sentence.
- Opens a 288px card 6px below the number, centred on it, growing out of it. With no room below, it opens above.

## Usage
### Use
- Every fact in an AI answer.
### Not for
- General advice with no source. Say that instead.

## Rules
- **Must** Link to the exact task, message or page.
- **Must** Say when it was checked.
- **Never** Show a source the answer did not use.

## Accessibility
- A button: "Source 1: Legal sign-off on terms".

## Edge cases
| Scenario | Fix |
|---|---|
| The reader has no access | "A private list", with Ask for access |

## API
| Prop | Type | Default |
|---|---|---|
| `n` | `number` | `required` |
| `source` | `Source` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-bg-press` | #e8e8e8 | #323232 |
| `--k-ink-2` | #646464 | #b4b4b4 |
