---
title: "Card"
slug: card
group: Display
origin: measured
summary: "Holds one thing you can open or act on."
related: [task-card, feature-card]
---

# Card

Holds one thing you can open or act on.

## Styles
- `--k-bg`, 1px `--k-line`, radius 12, 16px padding. No shadow at rest.
- Hover, only if clickable. With a border: it turns `--k-ink-disabled`. Without one, like **Article**: `--k-bg-hover` fades in behind the whole card.
- **Link:** icon, title, one line. Docs and files.
- **Article:** cover, topic, title, author, minutes. No border, 20px padding. See **Resource card** for sizes.
- **Template:** cover joined to the card, title, author.
- **Action:** `--k-bg-soft`, no border, cover, text and one full-width button.
- **Agent:** a wash, square avatar, name, up to three lines.
- **Category:** icon, name, count.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **link** | Product | Docs, files, widgets | Icon, title, one line |
| **article** | Website | Blog and guides | Cover, no border |
| **template** | Both | Template gallery | Cover joined to the card |
| **action** | Product | An index with something to do | Grey fill, full-width button |
| **agent** | Product | AI teammates | A wash and a square avatar |
| **category** | Website | A way into a group | Icon, name, count |

## Usage
### Use
- A doc, a dashboard widget, a template.
### Not for
- Grouping a section: use space and a heading.

## Rules
- **Must** Use one variant per grid. Change the variant with the page, not within it.
- **Must** Make the whole card one link when it opens something.
- **Never** Nest a card in a card.

## Accessibility
- The link text is the title. Other actions sit outside the link.

## Edge cases
| Scenario | Fix |
|---|---|
| Cards in one row with uneven text | Stretch to equal height, pin the footer |

## API
| Prop | Type | Default |
|---|---|---|
| `variant` | `link \| article \| template \| action \| agent \| category` | `link` |
| `href` | `string` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-ink-disabled` | #b4b4b4 | #606060 |
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-r-card` | 12px | same |
