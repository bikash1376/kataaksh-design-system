---
title: "Tabs"
slug: tabs
group: Navigation
origin: derived
summary: "Switches sections of one page."
related: [view-tabs, segmented-control]
---

# Tabs

Switches sections of one page.

## Styles
- Text 14px/500, 2px ink line under the active tab, hairline under the row.

## Usage
### Use
- Settings, profile, documentation.
### Not for
- Views of tasks: use **View tabs**.

## Rules
- **Must** Keep the state in the URL.
- **Should** Keep the panel height steady.
- **Should** The line slides to the new tab. The content floats up 8px and fades in, 250ms.

## Accessibility
- `tablist`, `tab` and `tabpanel`, with arrow keys.

## Edge cases
| Scenario | Fix |
|---|---|
| Overflow | Scroll sideways with a fade at the edge |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `Tab[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-line` | #e8e8e8 | #2a2a2a |
