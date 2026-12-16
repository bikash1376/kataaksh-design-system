---
title: "Prompt input"
slug: prompt-input
group: AI
origin: measured
summary: "Where you ask."
related: [textarea, message]
---

# Prompt input

Where you ask.

## Styles
- White, radius 15, 1px `--k-line-strong`, 16px text. Tools on the left, ink send button on the right.
- Focused: the border turns to the glance gradient.
- **Framed:** a 6px `--k-grad-frame` around it, on the AI home page only.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **Plain** | Product | Panels, chat, comments to AI | 1px border, ring on focus |
| **Framed** | Product | The AI home page, once | A soft coloured frame around it |

## Usage
### Use
- Ask Kataaksh, chat composer.
### Not for
- A comment on a task: use **Textarea**.

## Rules
- **Must** Enter sends, Shift + Enter adds a line.
- **Must** Turn Send into Stop while answering.
- **Should** Show the page it is looking at as a chip with a cross. Removed, it becomes "This page", to add it again.
- **Should** Files sit above the text as chips. Three at most.
- **Should** The microphone is beside Send. While it listens, seven bars move with the voice and Stop takes its place. The words appear in the field, to check before sending.
- **Must** Ask before the first use of the microphone, and say what happens to the recording.
- **Never** Send on its own when the person stops talking.

## Accessibility
- Label it "Ask Kataaksh".

## Edge cases
| Scenario | Fix |
|---|---|
| Microphone refused or missing | Hide the bars, say how to allow it, keep the typed text |
| Sent while offline | Keep the text and retry |

## API
| Prop | Type | Default |
|---|---|---|
| `onSend` | `(text) => void` | `required` |
| `busy` | `boolean` | `false` |
| `framed` | `boolean` | `false` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-r-cta` | 15px | same |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-grad-glance` | linear-gradient(45deg, #0091ff, #6647f0 36%, #ff02f0 70%, #fc6d2d) | same |
| `--k-grad-frame` | linear-gradient(#b8defc, #d4ccfb 45%, #fbd2c0) | linear-gradient(#143a5c, #32256b 45%, #5e2a16) |
