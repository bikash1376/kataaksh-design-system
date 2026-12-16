---
title: "Dialog"
slug: dialog
group: Overlays
origin: derived
summary: "Stops everything for one decision."
related: [sheet, popover]
---

# Dialog

Stops everything for one decision.

## Styles
- White, radius 20, 24px padding, 440px wide. Backdrop black at 40%.
- Title 18px/650. Actions bottom right, the primary last.

## Usage
### Use
- Deleting, confirming, a short form.
### Not for
- Reading or editing a task: use **Sheet**.

## Rules
- **Must** Name the action on the button: "Delete 3 tasks", not "OK".
- **Must** Close on Escape and on backdrop click, unless something typed would be lost.
- **Never** Open a dialog from a dialog.

## Accessibility
- Trap focus, return it to the trigger, label with the title.

## Edge cases
| Scenario | Fix |
|---|---|
| Short screen | The body scrolls, the actions stay |

## API
| Prop | Type | Default |
|---|---|---|
| `open` | `boolean` | `false` |
| `title` | `string` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-r-panel` | 20px | same |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
| `--k-dur-slow` | 350ms | same |
| `--k-ease-out` | cubic-bezier(.22, 1, .36, 1) | same |
