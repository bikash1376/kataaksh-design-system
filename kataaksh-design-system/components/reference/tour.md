---
title: "Tour"
slug: tour
group: Overlays
origin: derived
summary: "Points at a few things on a new screen."
related: [popover, tooltip, stepper]
---

# Tour

Points at a few things on a new screen.

## Styles
- Page dimmed to 45%, a blue ring that moves from one part to the next in 300ms, and a 280px card.
- The card has a title, one line, "1 of 3", Skip and Next.

## Usage
### Use
- After a big change, or on first use when asked.
### Not for
- Explaining a screen that is hard to use. Fix the screen.

## Rules
- **Must** Three stops at most.
- **Must** Let people start it: "Show me around".
- **Never** Open it on its own more than once.

## Accessibility
- Focus moves to the card. Escape ends it and returns focus.

## Edge cases
| Scenario | Fix |
|---|---|
| The part is off screen | Scroll to it first |

## API
| Prop | Type | Default |
|---|---|---|
| `steps` | `{ target, title, text }[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-blue` | #0091ff | same |
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
