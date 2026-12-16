---
title: "Slash menu"
slug: slash-menu
group: AI
origin: derived
summary: "Commands, found by typing / in the prompt."
related: [prompt-input, command]
---

# Slash menu

Commands, found by typing / in the prompt.

## Styles
- Opens above the field. 40px rows: icon, command in 500 weight, what it does in `--k-ink-2`.

## Usage
### Use
- Prompt input, rich text editor.
### Not for
- The only way to do something.

## Rules
- **Must** Filter as people type. Enter or Tab picks.
- **Should** Six commands at most before typing.

## Accessibility
- A combobox with a listbox. Focus stays in the field.

## Edge cases
| Scenario | Fix |
|---|---|
| No match | Close, and treat it as normal text |

## API
| Prop | Type | Default |
|---|---|---|
| `commands` | `Command[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
