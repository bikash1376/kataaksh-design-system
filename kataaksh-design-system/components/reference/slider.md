---
title: "Slider"
slug: slider
group: Selection
origin: measured
summary: "Sets a value by dragging, with the exact number beside it."
related: [range-input, input, segmented-control]
---

# Slider

Sets a value by dragging, with the exact number beside it.

## Styles
- 4px track in `--k-line-strong`, filled up to the thumb. The thumb is white with a ring in the fill colour, and grows 10% on hover.
- The name is on the left and the number on the right. Click the number to type one.
- A mark is a small line on the track for a value worth choosing, with a link below that sets it.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **sm** | Product | Limits, zoom, settings | Ink fill, 16px thumb, 2px ring, 14px text |
| **lg** | Website | Calculators, anything people play with on a page | Indigo fill, 20px thumb, 3px ring, 16px text |
| **range** | Both | A lowest and a highest value | Two thumbs, filled between them, both numbers on the right |

## Usage
### Use
- Limits, capacity, zoom, team size.
### Not for
- Two to four fixed choices: use **Segmented control**.
- Only exact numbers matter: use **Input**.

## Rules
- **Must** Show the current value, and let people type it.
- **Must** Show what changes while it moves. Because a slider with no visible effect is a guess.
- **Should** Say the unit with a space: "60 kW". Percent has none: "60%".
- **Should** Use a mark when the product knows a good answer, and say why: "65 kW gets every van away".
- **Never** Use the browser's own range control. Because it looks different in every browser, and its thick thumb matches nothing.

## Accessibility
- Arrow keys move one step, Shift + arrow or Page keys move ten. Each thumb has its own name.

## Edge cases
| Scenario | Fix |
|---|---|
| Touch | 44px of room around the thumb |
| Typed number out of range | Move to the nearest allowed value |

## API
| Prop | Type | Default |
|---|---|---|
| `value` | `number \| [number, number]` | `required` |
| `min, max, step` | `number` | `0, 100, 1` |
| `size` | `sm \| lg` | `sm` |
| `mark` | `{ value, label }` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-indigo` | #6647f0 | #b38cff |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-bg-raise` | #ffffff | #1c1c1c |
