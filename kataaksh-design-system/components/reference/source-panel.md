---
title: "Source panel"
slug: source-panel
group: AI
origin: derived
summary: "The exact passage an answer stands on."
related: [source-chip, sheet]
---

# Source panel

The exact passage an answer stands on.

## Styles
- A sheet on the right, 400px. Name, kind and when it changed, then the text with the passage marked in `--k-amber-bg`.
- Below it, one line on whether it still holds: green when it says the same, amber when it is old or says something else.

## Usage
### Use
- Checking an answer before acting on it.
### Not for
- A quick look at what a source is: use **Source chip**, which opens a small card.

## Rules
- **Must** Show a sentence before and after the passage. Because a line without its surroundings can mislead.
- **Must** Let people go to the next source without closing.
- **Never** Mark text that the answer didn't use.

## Accessibility
- Focus moves in, Escape closes, and focus returns to the number that was pressed. The passage is a `mark`.

## Edge cases
| Scenario | Fix |
|---|---|
| The source changed since the answer | Show both dates, and offer Ask again |

## API
| Prop | Type | Default |
|---|---|---|
| `sources` | `Source[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-amber-bg` | #fff6dd | rgb(255 186 24 / .15) |
| `--k-green-bg` | #e9f9ee | rgb(48 164 108 / .2) |
| `--k-green-tx` | #18794e | #5bd68c |
| `--k-line` | #e8e8e8 | #2a2a2a |
