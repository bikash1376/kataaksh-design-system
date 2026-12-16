---
title: "Tag input"
slug: tag-input
group: Inputs
origin: derived
summary: "Type a label, press Enter, and it becomes a chip."
related: [multi-select, tag, input]
---

# Tag input

Type a label, press Enter, and it becomes a chip.

## Styles
- 40px field that grows. Chips 24px, radius 6, `--k-bg-mute`, with a remove button.
- Labels used before sit under the field as dashed buttons.

## Usage
### Use
- Labels, keywords, email addresses.
### Not for
- A fixed list: use **Multi-select**.

## Rules
- **Must** Add on Enter, on a comma and on leaving the field, so nothing typed is lost.
- **Must** Backspace in an empty field removes the last chip.
- **Never** Add the same label twice.

## Accessibility
- Each remove button names its label. Changes are announced.

## Edge cases
| Scenario | Fix |
|---|---|
| Pasted list | Split on commas into chips |

## API
| Prop | Type | Default |
|---|---|---|
| `value` | `string[]` | `[]` |
| `suggestions` | `string[]` | `[]` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-blue` | #0091ff | same |
