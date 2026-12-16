---
title: "Result card"
slug: result-card
group: AI
origin: derived
summary: "A result inside an answer that people can use."
related: [tool-call, decision-card, text-diff, step-plan]
---

# Result card

A result inside an answer that people can use.

## Styles
- Outline card, radius 12, 14px. Title first, what it is about on the right, then the content, then actions on a hairline.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **One record** | Product | The answer is one thing | Name, status, owner, Open |
| **Table** | Product | The answer is rows | Up to five rows, then Download CSV |
| **What would change** | Product | Before AI changes several things | Old value, arrow, new value. The button says how many |
| **Background work** | Product | It takes over ten seconds | Progress, how much is done, Stop, and that people may leave |
| **Not allowed** | Product | A rule stops it | What it can't do, who can, and a button to ask them |
| **Finished** | Product | Something was made or changed | What was made, and Undo |

## Usage
### Use
- Inside an answer, under one sentence that says the result.
### Not for
- A single yes or no on one action: **Tool call**. Edited text: **Text diff**. Several steps: **Step plan**. A score: **Score badge**. A trend: **Sparkline**.

## Rules
- **Must** Nothing changes until someone presses the button.
- **Must** After it changes, the same card becomes the record of it, with Undo.
- **Never** Put a card inside a card, or more than two under one answer.

## Accessibility
- Title is a heading. Progress is a `progressbar` with its numbers.

## Edge cases
| Scenario | Fix |
|---|---|
| The download has cells that start with = + - or @ | Put an apostrophe in front, so a spreadsheet doesn't run them |
| The job fails halfway | Say how many were done, and offer Continue |

## API
| Prop | Type | Default |
|---|---|---|
| `title` | `ReactNode` | `required` |
| `meta` | `ReactNode` | `n/a` |
| `actions` | `ReactNode` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-progress-fill` | #0091ff | same |
| `--k-done-fill` | #30a46c | same |
| `--k-amber-tx` | #8f5400 | #f5c451 |
| `--k-green-tx` | #18794e | #5bd68c |
