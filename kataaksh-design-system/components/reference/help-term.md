---
title: "Help term"
slug: help-term
group: Display
origin: measured
summary: "A word people may not know, explained where it stands."
related: [tooltip, popover]
---

# Help term

A word people may not know, explained where it stands.

## Styles
- Dotted underline, 4px below the word. The panel grows from the word it explains.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **In a sentence** | Product | A word people may not know | Underline in `--k-ink-faint`, a 256px panel with one or two sentences, opens on press |
| **In a plan** | Website | A feature line on a pricing card or comparison table | Underline in `--k-indigo`, a 320px panel in the dark tokens in both themes, radius 12, 16px padding. Title, up to five ticked points, then a 13px footnote above a hairline. Opens on hover after 120ms, and on press |
| **With a moving picture** | Website | The one feature that is easier to show than to tell | The plan panel, with a 164px picture or short muted video on top. It plays once in under five seconds and rests on the result |

## Usage
### Use
- Your own product words: blocker, space, point.
### Not for
- Words everyone knows.

## Rules
- **Must** Open on press as well as on hover, so it works on a phone and from the keyboard.
- **Must** With reduced motion, show the last frame.
- **Must** Use one moving picture per card at most.
- **Should** Mark a term once per page.
- **Never** Put an action inside it.

## Accessibility
- A button inside the sentence, so the keyboard can reach it.

## Edge cases
| Scenario | Fix |
|---|---|
| The explanation doesn't fit the panel | Link to the docs page |

## API
| Prop | Type | Default |
|---|---|---|
| `term` | `string` | `required` |
| `children` | `ReactNode` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-faint` | #838383 | #7b7b7b |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
