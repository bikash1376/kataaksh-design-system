---
title: "Breadcrumb"
slug: breadcrumb
group: Navigation
origin: derived
summary: "Shows where this sits, and the way back up."
related: [sidebar]
---

# Breadcrumb

Shows where this sits, and the way back up.

## Styles
- 13px `--k-ink-2`, chevron between, last item ink.

## Usage
### Use
- Space, folder, list, task.
### Not for
- Pages only one level deep.

## Rules
- **Must** Make every level but the last a link.

## Accessibility
- `<nav aria-label="Breadcrumb">`, last item `aria-current="page"`.

## Edge cases
| Scenario | Fix |
|---|---|
| Deep path | Keep the first and last two, fold the middle into a menu |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `Crumb[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-ink` | #202020 | #eeeeee |
