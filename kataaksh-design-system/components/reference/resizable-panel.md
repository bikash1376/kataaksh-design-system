---
title: "Resizable panel"
slug: resizable-panel
group: Navigation
origin: measured
summary: "A side panel people can widen, narrow or close."
related: [sidebar, split-view, view-settings]
---

# Resizable panel

A side panel people can widen, narrow or close.

## Styles
- A 1px `--k-line` between the parts, with a 12px area around it that can be grabbed.
- Hover: the line grows to 3px in `--k-ink-disabled`. After half a second a tip shows Drag, Double-click and the shortcut.
- Starts at 220px, from 180 to 320. Dragged 70px past the smallest size, it closes.

## Usage
### Use
- The sidebar, a doc outline, task details beside a list.
### Not for
- On a phone: use **Sheet** or **Bottom sheet**.

## Rules
- **Must** Select no text while dragging, and keep the resize cursor until the button is let go.
- **Must** Remember the width for each person.
- **Must** Give a button that opens it again. Because a closed panel with no way back looks lost.
- **Should** Double-click resets. `Ctrl + \` opens and closes.
- **Never** Animate the width while it is being dragged. It should stick to the pointer.

## Accessibility
- The line is a `separator` you can focus. Arrow keys move it by 16px, Home and End go to the limits, Enter closes it.

## Edge cases
| Scenario | Fix |
|---|---|
| The window gets narrower | The panel gives way first, then becomes a drawer |

## API
| Prop | Type | Default |
|---|---|---|
| `side` | `ReactNode` | `required` |
| `start, min, max` | `number` | `220, 180, 320` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-ink-disabled` | #b4b4b4 | #606060 |
| `--k-blue` | #0091ff | same |
