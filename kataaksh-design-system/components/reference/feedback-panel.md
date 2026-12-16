---
title: "Feedback panel"
slug: feedback-panel
group: Feedback
origin: derived
summary: "Tells you what is wrong, without leaving the page."
related: [help-menu, choice-pills, sheet]
---

# Feedback panel

Tells you what is wrong, without leaving the page.

## Styles
- 380px, radius 20, docked 16px from the bottom left corner. It rises 16px in 200ms.
- What it is about as pills, one field whose question follows the pill, one switch, Send.

## Usage
### Use
- Early products and new features.
### Not for
- Support for something urgent: show a person or a phone number.

## Rules
- **Must** Keep the page usable behind it. Because people look at the problem while they describe it.
- **Must** Say what is attached, and let people switch it off.
- **Must** Keep the text if the panel closes.

## Accessibility
- A dialog that doesn't trap focus. Escape closes it and focus returns to the button.

## Edge cases
| Scenario | Fix |
|---|---|
| Phone | A bottom sheet |

## API
| Prop | Type | Default |
|---|---|---|
| `onSend` | `({ kind, text, page }) => Promise` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
