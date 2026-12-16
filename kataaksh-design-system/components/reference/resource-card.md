---
title: "Resource card"
slug: resource-card
group: Marketing
origin: measured
summary: "An article, template or customer story."
related: [card]
---

# Resource card

An article, template or customer story.

## Styles
- 20px padding on all sides, radius 12, no border and no background at rest. Cards sit 30px apart: one per row on a phone, then two, then three.
- Cover 5:4, radius 12, hairline, with its picture centred. 28px below it comes the topic: Sometype Mono 500, 16/24, capitals, `--k-indigo`.
- 6px below, the title in **Inter** 500, 16/22, -2% tracking, two lines at most. Not Plus Jakarta: this is a list to scan, not a headline.
- 20px below, the author: 34px avatar, name 13px/600 in ink. "6 min read" is on the right, 13px/500 in `--k-indigo`.
- On hover, `--k-bg-hover` fills the card in 200ms. Nothing moves and no border changes.

## Usage
### Use
- Blog, templates, guides.
### Not for
- Features: use **Feature card**.

## Rules
- **Must** Cover art comes from the system: a wash and one crop of product. Six crops exist: tasks, plan, doc, chart, board, chat.
- **Must** Neighbouring covers differ in both wash and crop.
- **Must** Keep the author row at the bottom of the card, so it lines up across a row. Because titles run to one line or two.

## Accessibility
- One link per card, on the title. It covers the whole card, hover area included.

## Edge cases
| Scenario | Fix |
|---|---|
| No cover | A wash in the category's hue |

## API
| Prop | Type | Default |
|---|---|---|
| `title, href` | `string` | `required` |
| `meta` | `string` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-hover` | #f8f9fa | #1c1d1f |
| `--k-r-card` | 12px | same |
| `--k-indigo` | #6647f0 | #b38cff |
| `--k-font-mono` | "Sometype Mono", ui-monospace, monospace | same |
| `--k-wash-indigo` | radial-gradient(120% 90% at 50% 0%, #efecff, transparent 70%) | radial-gradient(120% 90% at 50% 0%, rgb(102 71 240 / .24), transparent 70%) |
