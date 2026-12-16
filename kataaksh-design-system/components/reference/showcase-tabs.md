---
title: "Showcase tabs"
slug: showcase-tabs
group: Marketing
origin: measured
summary: "One panel that changes by team or use case."
related: [segmented-control, split-section]
---

# Showcase tabs

One panel that changes by team or use case.

## Styles
- A row of text tabs, the active one in a full-radius outline. Panel: `--k-bg-soft`, radius 20, copy left, product right.
- On a change the words float up 16px and fade in over 350ms, the picture 50ms after them. The old content goes at once. The panel keeps its height.

## Usage
### Use
- Several audiences, one product.
### Not for
- Content everyone needs to read. Hidden tabs get skipped.

## Rules
- **Never** Animate it on first load. Because nothing has changed yet.
- **Must** Use three to six tabs, named after the person's job.
- **Never** Change tabs automatically.

## Accessibility
- `tablist` with arrow keys. The panel is labelled by its tab.

## Edge cases
| Scenario | Fix |
|---|---|
| Mobile | The tabs scroll sideways |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `ShowcaseItem[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-indigo` | #6647f0 | #b38cff |
| `--k-r-panel` | 20px | same |
| `--k-r-full` | 999px | same |
