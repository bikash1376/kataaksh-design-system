---
title: "Risky action"
slug: risky-action
group: Overlays
origin: derived
summary: "Shows what will happen, then asks for a little effort."
related: [dialog, toast, alert]
---

# Risky action

Shows what will happen, then asks for a little effort.

## Styles
- A **Dialog** with the effects as a short list: what, and how many. Then one field, then the two buttons.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **Type the name** | Product | Deleting something many people use | The button works when the name matches. Capitals don't matter |
| **Give a reason** | Product | Overruling, reopening, changing pay | The reason goes in the log |

## Usage
### Use
- Things that reach many people or can't be undone.
### Not for
- Anything Undo can fix: just do it, and show Undo.

## Rules
- **Must** Count the effects for real, before the dialog opens.
- **Must** Say for how long it can be brought back.
- **Must** Name the safe button for what it does: "Keep it".
- **Never** Use it for everyday deletes. Because people learn to type without reading.

## Accessibility
- The field says what to type, in its label. Focus starts in the dialog, not on the red button.

## Edge cases
| Scenario | Fix |
|---|---|
| Someone changed the thing meanwhile | Count again, and ask again |

## API
| Prop | Type | Default |
|---|---|---|
| `effects` | `{ label, value }[]` | `required` |
| `confirm` | `name \| reason` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-blocked-solid` | #cd2b31 | same |
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-r-panel` | 20px | same |
