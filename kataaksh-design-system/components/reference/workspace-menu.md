---
title: "Workspace menu"
slug: workspace-menu
group: Navigation
origin: measured
summary: "Who you are working as, and what you can manage."
related: [dropdown-menu, popover, app-rail]
---

# Workspace menu

Who you are working as, and what you can manage.

## Styles
- Opens from the workspace name at the top left. 300px, radius 12, `--k-shadow-pop`, no separate border.
- Top: a 40px letter tile, the name, the plan and people. Two equal buttons under it: Settings and People.
- Middle: a 13px label and 32px rows with a 16px icon. Bottom: one full-width button.
- Parts are split by `--k-line-soft`. Buttons inside use `--k-bg`, so in dark they sink into the panel.
- The name keeps `--k-bg-select` while the menu is open.

## Usage
### Use
- Switching workspace, settings, people.
### Not for
- Things about me, like status or theme: use the avatar menu on the right.

## Rules
- **Must** Keep it to six rows. The rest belongs in settings.
- **Must** Show the current plan, and link to it.
- **Never** Put an upgrade advert here.

## Accessibility
- The trigger has `aria-expanded`. Escape closes and returns focus to it.

## Edge cases
| Scenario | Fix |
|---|---|
| Long name | Truncate in the trigger and in the panel |
| Several workspaces | List them first, with a tick on this one |

## API
| Prop | Type | Default |
|---|---|---|
| `workspace` | `Workspace` | `required` |
| `onSelect` | `(id) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-bg` | #ffffff | #111111 |
| `--k-line-soft` | #f0f0f0 | #222222 |
| `--k-bg-select` | #eaeaea | #2c2c2c |
| `--k-app-teal` | #0d9b8a | same |
