---
title: "View settings"
slug: view-settings
group: Work
origin: measured
summary: "Everything about how one view looks, in one side panel."
related: [view-toolbar, saved-views, switch]
---

# View settings

Everything about how one view looks, in one side panel.

## Styles
- 264px on the right, inside the view. Rows 36px: name left, then a switch, or the value with an arrow.
- Groups are split by a hairline: look first, then who can see it.
- The view changes behind it as you press.

## Usage
### Use
- Row height, shown fields, privacy.
### Not for
- Filters used every day: use **View toolbar**.

## Rules
- **Must** Apply at once. No Save button in the panel.
- **Must** Show the current value in the row.

## Accessibility
- The whole row is the label of its switch.

## Edge cases
| Scenario | Fix |
|---|---|
| Narrow container | It goes under the view. On a phone use **Bottom sheet** |

## API
| Prop | Type | Default |
|---|---|---|
| `settings` | `ViewSetting[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-ink-3` | #6b6b6b | #939393 |
| `--k-line` | #e8e8e8 | #2a2a2a |
