---
title: "Empty state"
slug: empty-state
group: Feedback
origin: derived
summary: "Says what belongs here and how to begin."
related: [button, skeleton]
---

# Empty state

Says what belongs here and how to begin.

## Styles
- A 72px outline drawing in `--k-line-strong` with a small grey mark at its corner. Title 16px/600, one sentence, one button.
- Inside a dashboard card: the drawing at 56px, one line, a small button.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **Page** | Product | A whole list or view | 72px drawing, title, sentence, button |
| **Card** | Product | Inside a dashboard card | 56px drawing, one line, small button |

## Usage
### Use
- First use, no results, all done.
### Not for
- Loading: use **Skeleton**.

## Rules
- **Must** Tell the three cases apart: nothing yet, nothing found, nothing left.
- **Must** With no results, offer to clear the filters.
- **Never** Blame or cheer. State the fact.

## Accessibility
- The title is a heading.

## Edge cases
| Scenario | Fix |
|---|---|
| No permission to add | Say who can, and hide the button |

## API
| Prop | Type | Default |
|---|---|---|
| `title` | `string` | `required` |
| `action` | `ReactNode` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-ink-disabled` | #b4b4b4 | #606060 |
