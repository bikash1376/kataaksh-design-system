---
title: "Rich text editor"
slug: rich-text-editor
group: Inputs
origin: derived
summary: "Writes docs and long comments with light formatting."
related: [textarea, dropdown-menu]
---

# Rich text editor

Writes docs and long comments with light formatting.

## Styles
- Frame radius 12, a row of icon buttons, then the page at 15px with 1.65 line height.

## Usage
### Use
- Docs, task descriptions.
### Not for
- A short comment: use **Textarea**.

## Rules
- **Must** Build on Tiptap. Because selection, undo, paste and phones are years of work.
- **Must** Support Markdown shortcuts: `#`, `-`, `1.`, `**`.
- **Should** Seven tools at most. The rest goes in a slash menu.
- **Never** Offer font sizes or text colours.

## Accessibility
- The toolbar buttons are labelled and report pressed. The page is a labelled textbox.

## Edge cases
| Scenario | Fix |
|---|---|
| Paste from a document | Keep headings, lists and links, drop the styling |

## API
| Prop | Type | Default |
|---|---|---|
| `content` | `string` | `n/a` |
| `onChange` | `(json) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-bg-mute` | #f0f0f0 | #262626 |
