---
title: "Logo bar"
slug: logo-bar
group: Marketing
origin: measured
summary: "Customers, in one quiet line."
related: [testimonial]
---

# Logo bar

Customers, in one quiet line.

## Styles
- Mono label on the left, five or six logos in `--k-ink-2`, 24px high, in equal columns.
- With more logos than fit, the whole set swaps every 4s. All the logos leave together, to 80% size, a 5px blur and no opacity in 120ms. The next set arrives together, the same way.

## Usage
### Use
- When real customers have agreed to it.
### Not for
- Before that. Leave the section out.

## Rules
- **Should** Pointing at any logo shows all of them in their own brand colours, over 200ms. They go back to one colour when the pointer leaves.
- **Must** Use real logos, in one colour until someone points at them.
- **Must** Colour the whole set at once, never only the logo under the pointer.
- **Must** Pause while the pointer is over it, while it is off screen, and with a small pause button. Because anything that moves by itself for over five seconds needs a way to stop.
- **Never** Stagger the logos. Because the set should read as one change.
- **Never** Scroll logos sideways here. The slow line belongs to the Strip layout of **CTA banner**. Because a name should hold still long enough to read.
- **Never** Swap fewer than two full sets. Show them still.

## Accessibility
- Screen readers get one still list of every name. The moving copy is hidden from them.

## Edge cases
| Scenario | Fix |
|---|---|
| Reduced motion | Every logo, still, in rows |
| Touch screen | Logos stay in one colour, because there is no hover |
| A brand colour is too dark or too light for the theme | Use that company's logo for dark or light backgrounds |
| Mobile | Two per row, label on top |

## API
| Prop | Type | Default |
|---|---|---|
| `logos` | `Logo[]` | `required` |
| `per` | `number` | `5` |
| `hold` | `number (ms)` | `4000` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-font-mono` | "Sometype Mono", ui-monospace, monospace | same |
