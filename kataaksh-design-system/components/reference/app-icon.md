---
title: "App icon"
slug: app-icon
group: Display
origin: measured
summary: "A product or view as a small coloured tile with a filled shape."
related: [mega-menu, view-tabs, icon-list, integration-list]
---

# App icon

A product or view as a small coloured tile with a filled shape.

## Styles
- **App tile:** 20px, radius 5, one solid `--k-app-*` colour, white filled shape at about 55% of the tile. 24px in large menus.
- **Soft tile:** 44px, radius 12, tag tint, shape in the matching tag text colour at 22px.
- **Neutral tile:** the same on `--k-bg-mute`, shape in ink.
- **Cluster:** three tiny tiles and a grey plus, for "all of these".
- Docs, calendar, forms and wiki get a tile shaped like the thing itself.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **App tile** | Both | Menus, view tabs, sidebar | 16 to 32px, solid colour, white shape |
| **Soft tile** | Both | Feature lists, featured links, early access | 40 to 48px, pale tint, coloured shape |
| **Neutral tile** | Both | Where the page has enough colour | Grey tint, ink shape |
| **Cluster** | Website | "All features" | Three tiny tiles and a plus |

## Usage
### Use
- Products, views and spaces, next to their name.
### Not for
- Actions such as search or copy: use a plain **Lucide** icon.
- Status: use **Status pill**.

## Rules
- **Must** Give each product one colour and one shape, and keep both everywhere.
- **Must** Amber is the only tile with a dark shape. Because white on amber is 1.6:1.
- **Must** Use one variant per list.
- **Should** Keep neighbours in a column different in colour.
- **Never** Use gradients, shadows, outlines or two colours on an app tile.
- **Never** Put a Lucide outline on a solid tile. Because thin lines get lost at 20px.

## Accessibility
- Decorative. The name beside it is the label. Alone, the link needs an `aria-label`.

## Edge cases
| Scenario | Fix |
|---|---|
| A product has no icon yet | Use the neutral tile with its first letter |

## API
| Prop | Type | Default |
|---|---|---|
| `name` | `AppName` | `required` |
| `size` | `number` | `20` |
| `variant` | `tile \| soft \| neutral \| cluster` | `tile` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-app-green` | #299764 | same |
| `--k-app-teal` | #0d9b8a | same |
| `--k-app-blue` | #0588f0 | same |
| `--k-app-indigo` | #3e63dd | same |
| `--k-app-violet` | #6647f0 | same |
| `--k-app-plum` | #ab4aba | same |
| `--k-app-pink` | #e93d82 | same |
| `--k-app-red` | #e5484d | same |
| `--k-app-orange` | #ef5f00 | same |
| `--k-app-amber` | #ffc53d | same |
| `--k-app-gray` | #838383 | same |
