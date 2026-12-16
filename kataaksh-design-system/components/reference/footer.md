---
title: "Footer"
slug: footer
group: Navigation
origin: derived
summary: "The site map at the end of a page."
related: [navbar]
---

# Footer

The site map at the end of a page.

## Styles
- White, hairline on top. Link columns 14px `--k-ink-2`, column titles 14px/600 ink.

## Usage
### Use
- Every marketing page.
### Not for
- The product.

## Rules
- **Must** Close with the legal line and language.
- **Never** Repeat the CTA banner here.

## Accessibility
- `<footer>` with one labelled `<nav>`.

## Edge cases
| Scenario | Fix |
|---|---|
| Mobile | Two columns, not an accordion |

## API
| Prop | Type | Default |
|---|---|---|
| `columns` | `Column[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-line` | #e8e8e8 | #2a2a2a |
