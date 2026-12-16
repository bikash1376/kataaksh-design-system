---
title: "Navbar"
slug: navbar
group: Navigation
origin: measured
summary: "The top bar of the site."
related: [mega-menu, footer]
---

# Navbar

The top bar of the site.

## Styles
- 60px, white at 90% with blur once scrolled. The brand, 24px high, left.
- Links 15px Plus Jakarta 400, ink, 32px high, radius 8. Right: text link, secondary, primary at 32px.

## Usage
### Use
- Every marketing page.
### Not for
- The product, which has the **App rail**.

## Rules
- **Must** Keep five links or fewer.
- **Must** One primary. It matches the hero's.

## Accessibility
- Add a "Skip to content" link first.

## Edge cases
| Scenario | Fix |
|---|---|
| Under 1024px | Brand, primary and menu button. Links go in a sheet |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `NavItem[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-nav-h` | 60px | same |
| `--k-r-control` | 8px | same |
| `--k-ink` | #202020 | #eeeeee |
