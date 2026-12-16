---
title: "Testimonial"
slug: testimonial
group: Marketing
origin: derived
summary: "One real person on one real result."
related: [logo-bar]
---

# Testimonial

One real person on one real result.

## Styles
- Quote 26px Plus Jakarta 650, then avatar, name, role. No quotation mark graphic.

## Usage
### Use
- One strong quote, with permission.
### Not for
- Invented people. `FACTS.md` has no quotes yet.

## Rules
- **Must** Trim to the sentence that matters.

## Accessibility
- Use `<figure>`, `<blockquote>` and `<figcaption>`.

## Edge cases
| Scenario | Fix |
|---|---|
| Long quote | Cut it, do not shrink it |

## API
| Prop | Type | Default |
|---|---|---|
| `quote` | `string` | `required` |
| `name, role` | `string` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-fs-h3` | 1.625rem | same |
| `--k-ink-2` | #646464 | #b4b4b4 |
