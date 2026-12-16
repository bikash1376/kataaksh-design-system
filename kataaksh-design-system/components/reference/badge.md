---
title: "Badge"
slug: badge
group: Display
origin: measured
summary: "A small count or marker attached to something else."
related: [tag, status-pill]
---

# Badge

A small count or marker attached to something else.

## Styles
- Count: `--k-count` circle, 16px, white 11px/600.
- `AI`: plum tint, 4px radius, marks fields that AI fills.
- `New` or `Beta`: 20px high, radius 4, indigo tint and text, mono 12px/500 in capitals.
- It sits 6px after the name, on the same line.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **count** | Product | Unread things | Round, pink |
| **ai** | Product | A field AI fills | Plum tint |
| **new, beta** | Both | A name in a menu, sidebar or settings | Mono capitals, indigo tint |

## Usage
### Use
- Unread messages, beta features.
### Not for
- A category: use **Tag**.

## Rules
- **Must** Cap the count at 99+.
- **Never** Show a zero.

## Accessibility
- Include the meaning: `aria-label="3 unread"`.

## Edge cases
| Scenario | Fix |
|---|---|
| Count beside a truncated name | The name shrinks, the badge never does |

## API
| Prop | Type | Default |
|---|---|---|
| `variant` | `count \| ai \| new` | `count` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-count` | #cc2468 | same |
| `--k-plum-bg` | #fceffc | rgb(171 74 186 / .24) |
| `--k-plum-tx` | #9a2db0 | #ef9bf5 |
| `--k-indigo-bg` | #f0f1ff | rgb(102 71 240 / .26) |
