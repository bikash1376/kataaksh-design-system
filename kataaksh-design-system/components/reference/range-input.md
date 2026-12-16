---
title: "Range input"
slug: range-input
group: Inputs
origin: derived
summary: "A lowest and a highest number, with shortcuts."
related: [slider, filter-bar, field]
---

# Range input

A lowest and a highest number, with shortcuts.

## Styles
- Two 40px fields side by side, "From" and "To" inside them, the unit at the end. Presets below.

## Usage
### Use
- Estimates, prices, sizes.
### Not for
- A rough amount: use **Slider**.

## Rules
- **Must** Let either end stay empty.
- **Must** Say what is wrong in plain words: "From" is larger than "To".

## Accessibility
- A fieldset with a legend. The error is linked to both fields.

## Edge cases
| Scenario | Fix |
|---|---|
| Both empty | Any value |

## API
| Prop | Type | Default |
|---|---|---|
| `min, max` | `number` | `n/a` |
| `presets` | `Preset[]` | `[]` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-blue` | #0091ff | same |
| `--k-red-tx` | #c62a2f | #ff968c |
