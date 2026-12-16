---
title: "Pricing card"
slug: pricing-card
group: Marketing
origin: measured
summary: "Plans side by side, with one that stands out."
related: [comparison-table, help-term, segmented-control, accordion]
---

# Pricing card

Plans side by side, with one that stands out.

## Styles
- Separate cards, radius 20, 16px apart, equal height. The recommended plan is night.
- Order: name 20px/650, price 40px/650, unit 13px, button, then the feature list with ticks.
- Monthly or yearly is the large **Segmented control**, at the top right, with the saving written above it.
- When the period changes, the price morphs with Torph (`TextMorph`, 350ms): only the digits that differ move.
- The yearly note opens in its own row, 350ms on real height, so all the cards grow with it.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **Website** | Website | The pricing page | Radius 20, 24px padding, price 40px, recommended plan in night with a pill tag after its name, the large pill toggle |
| **Plans in settings** | Product | Changing plan while signed in | Radius 12, 16px padding, price 26px, suggested plan with a 2px ink edge, the small toggle, and "Your plan" on the current one |

## Usage
### Use
- The pricing page, and plans in settings.
### Not for
- A feature page. Link to pricing instead.
- Keep the two looks apart. Night cards never go in settings.

## Rules
- **Must** In settings, start with the plan they are on and what they have used.
- **Must** In settings, name the change on the button: "Upgrade to Team", "Your plan".
- **Should** Feature list, top to bottom: the AI group (AI tile, bold name, indigo ticks), a full-width band on `--k-bg-soft` with "Everything in Solo, plus", then the rest with grey ticks.
- **Should** A plus instead of a tick means an amount: "500 questions a month". The unit is `--k-ink-3`.
- **Should** A line with more to say has an indigo dotted underline and opens a **Help term** panel.
- **Should** Chips sit after the line: radius full, 12px/600. Green is what the extra is worth, indigo is a condition. The night card uses the dark tokens.
- **Should** App tiles, 16px, after a line about apps.
- **Must** Mark one plan at most.
- **Must** Use one chip per line and two per card at most. Because when everything has a chip, none stands out.
- **Must** Dot only the lines that have a panel. Leave plain ones plain.
- **Never** Put a price or a limit only inside a panel. Because people must see it without pointing.
- **Must** Put the tag right after the plan name, 10px away, on the same line. Because they are read as one thing: "Team, most teams".
- **Never** Push the tag to the far corner of the card.
- **Must** Start each list with "Everything in Core, plus".
- **Must** Show what people pay and how often, beside the price.
- **Must** Keep the buttons in line across plans while the height changes. A plan with no yearly note keeps an empty row.
- **Never** Invent prices. Because `FACTS.md` has none, so previews use sample plans.

## Accessibility
- Each plan is a section with its name as the heading.

## Edge cases
| Scenario | Fix |
|---|---|
| More than four plans | Put the odd one in a row below |
| Mobile | Stack, recommended plan first |

## API
| Prop | Type | Default |
|---|---|---|
| `plans` | `Plan[]` | `required` |
| `featured` | `string` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-night` | #000000 | same |
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-r-panel` | 20px | same |
| `--k-done-fill` | #30a46c | same |
