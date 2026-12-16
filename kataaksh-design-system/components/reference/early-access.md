---
title: "Early access"
slug: early-access
group: Selection
origin: measured
summary: "Unfinished features people can switch on."
related: [switch, badge, option-card]
---

# Early access

Unfinished features people can switch on.

## Styles
- Two columns of cards, radius 12. A tag tint fades out from the top left corner, 60% across.
- 40px soft tile, name with a Beta or Alpha badge, one sentence, a switch at the right.

## Usage
### Use
- Settings, under "Early access".
### Not for
- Ordinary settings: use a plain row with a **Switch**.

## Rules
- **Must** Say what it does in one sentence, and that it may change.
- **Must** Switch it off with no loss. Say so if something would be lost.
- **Must** Use one tint for each feature, the same as its icon.
- **Never** Use a moving background. Because it fights with the text and drains the battery.

## Accessibility
- The whole card is the label of its switch.

## Edge cases
| Scenario | Fix |
|---|---|
| It needs a reload | Say "Takes effect after a reload", with the button |

## API
| Prop | Type | Default |
|---|---|---|
| `features` | `Feature[]` | `required` |
| `onChange` | `(id, on) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-amber-bg` | #fff6dd | rgb(255 186 24 / .15) |
| `--k-indigo-bg` | #f0f1ff | rgb(102 71 240 / .26) |
| `--k-orange-bg` | #fff0e6 | rgb(252 109 45 / .18) |
| `--k-blue-bg` | #e9f4ff | rgb(0 145 255 / .18) |
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
