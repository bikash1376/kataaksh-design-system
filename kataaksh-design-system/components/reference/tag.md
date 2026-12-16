---
title: "Tag"
slug: tag
group: Display
origin: measured
summary: "A coloured category label on a task."
related: [badge, status-pill, filter-bar]
---

# Tag

A coloured category label on a task.

## Styles
- Tint fill with dark text of the same hue, radius 6, 22px high, 13px/500.
- Nine pairs: teal, red, indigo, plum, blue, amber, orange, green, grey.

## Usage
### Use
- Team, topic, client.
### Not for
- Progress: use **Status pill**.

## Rules
- **Must** Keep one hue per category across the workspace.
- **Must** Show at most two on a row, then "+3".
- **Never** Set tag text in capitals. Because capitals belong to status.

## Accessibility
- Never rely on the hue. The word carries the meaning.

## Edge cases
| Scenario | Fix |
|---|---|
| Custom colour chosen by a person | Generate the tint and check the text at 4.5:1 |

## API
| Prop | Type | Default |
|---|---|---|
| `hue` | `teal \| red \| indigo \| plum \| blue \| amber \| orange \| green \| gray` | `gray` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-teal-bg` | #e7f9f5 | rgb(18 165 148 / .2) |
| `--k-teal-tx` | #007a66 | #53d3be |
| `--k-plum-bg` | #fceffc | rgb(171 74 186 / .24) |
| `--k-plum-tx` | #9a2db0 | #ef9bf5 |
| `--k-r-tag` | 6px | same |
