---
title: "Sortable list"
slug: sortable-list
group: Work
origin: derived
summary: "Items people put in their own order."
related: [task-list, board]
---

# Sortable list

Items people put in their own order.

## Styles
- 44px rows, 6px apart, with a grip on the left. The held row lifts with `--k-shadow-pop` and grows by 2%.

## Usage
### Use
- Priorities, steps, columns.
### Not for
- Order that follows a rule: sort it for them.

## Rules
- **Must** Only the grip starts a drag, so the page still scrolls on a phone.
- **Must** Give the same power to the keyboard: up and down on the grip.

## Accessibility
- The grip says the name and position: "Draw the frame, position 2 of 4". The new order is announced.

## Edge cases
| Scenario | Fix |
|---|---|
| Saving fails | Put the row back and say so in a toast |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `T[]` | `required` |
| `onReorder` | `(items) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
| `--k-ink-3` | #6b6b6b | #939393 |
