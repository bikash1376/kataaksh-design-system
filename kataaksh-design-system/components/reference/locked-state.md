---
title: "Locked state"
slug: locked-state
group: Feedback
origin: derived
summary: "You can't do this, and who can."
related: [empty-state, dialog]
---

# Locked state

You can't do this, and who can.

## Styles
- Centred, 320px. Lock in a 40px tile, a title, one line, one outline button.

## Usage
### Use
- A page or setting someone may see but not change.
### Not for
- Something that does not exist: use **Empty state**.

## Rules
- **Must** Name who can help, and offer to ask them.
- **Never** Hide the page. Because people think it is broken.

## Accessibility
- The title is a heading. The button names the person.

## Edge cases
| Scenario | Fix |
|---|---|
| Already asked | "You asked Meera on Tuesday" |

## API
| Prop | Type | Default |
|---|---|---|
| `title, owner` | `string` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-ink-2` | #646464 | #b4b4b4 |
