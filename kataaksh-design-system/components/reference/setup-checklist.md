---
title: "Setup checklist"
slug: setup-checklist
group: Navigation
origin: measured
summary: "The first few things worth doing, at the top of the sidebar."
related: [onboarding-flow, sidebar, stepper]
---

# Setup checklist

The first few things worth doing, at the top of the sidebar.

## Styles
- A 12px radius card. Title with "1 of 3", and a 2px green line that fills.
- One item open at a time, with a line of help and a small button. Done: green tick, name struck out.
- The next item opens by itself when one is done.

## Usage
### Use
- The first week in a workspace.
### Not for
- Steps that must go in order: use **Stepper**.

## Rules
- **Must** Three to five items, each done in under two minutes.
- **Must** Tick an item when the thing is really done, not when its button is pressed.
- **Must** Let people fold it at any time, and remove it when finished.
- **Never** Bring it back after it was removed.

## Accessibility
- Buttons with `aria-expanded`. A done item reads "done".

## Edge cases
| Scenario | Fix |
|---|---|

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `SetupItem[]` | `required` |
| `onRemove` | `() => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-done-solid` | #1b7f4f | same |
| `--k-done-fill` | #30a46c | same |
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-bg-mute` | #f0f0f0 | #262626 |
