---
title: "Section header"
slug: section-header
group: Marketing
origin: measured
summary: "A section's claim, and one line to support it."
related: [feature-card]
---

# Section header

A section's claim, and one line to support it.

## Styles
- Centred, `k-h2`, optional `k-fade`, then 18px in `--k-ink-2`. 48px to the content.

## Usage
### Use
- The start of a marketing section.
### Not for
- Product pages: use a plain 18px title.

## Rules
- **Must** Make a claim, not a label: "Know what's stuck", not "Features".
- **Should** Skip the supporting line if the title already says it.
- **Never** Put a small uppercase label above it.

## Accessibility
- One `h2` per section, in order.

## Edge cases
| Scenario | Fix |
|---|---|
| Title wraps to three lines | Shorten it |

## API
| Prop | Type | Default |
|---|---|---|
| `title` | `string` | `required` |
| `lead` | `string` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-fs-h2` | clamp(1.875rem, 1.4rem + 1.9vw, 3rem) | same |
| `--k-grad-ink` | linear-gradient(97deg, #202020 43%, #8f8f8f 111%) | linear-gradient(97deg, #ffffff 43%, #8f8f8f 111%) |
| `--k-ink-2` | #646464 | #b4b4b4 |
