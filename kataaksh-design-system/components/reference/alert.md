---
title: "Alert"
slug: alert
group: Feedback
origin: derived
summary: "A message that stays until the situation changes."
related: [toast, field]
---

# Alert

A message that stays until the situation changes.

## Styles
- Tint fill, radius 8, 16px icon, 14px text, optional action on the right.
- Info blue, success green, warning amber, error red.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **In a page** | Product | Trouble with what is on the page | Tint, radius 8 |
| **In a form** | Both | Why sending failed | The same, above the fields |

## Usage
### Use
- Billing trouble, lost connection, a read-only space.
### Not for
- A short confirmation: use **Toast**.

## Rules
- **Must** Say what happened and what to do next.
- **Never** Stack more than one. Show the most serious.

## Accessibility
- `role="alert"` for errors, `role="status"` for the rest.

## Edge cases
| Scenario | Fix |
|---|---|
| Dismissed but still true | Bring it back next session |

## API
| Prop | Type | Default |
|---|---|---|
| `tone` | `info \| success \| warning \| error` | `info` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-blue-bg` | #e9f4ff | rgb(0 145 255 / .18) |
| `--k-amber-bg` | #fff6dd | rgb(255 186 24 / .15) |
| `--k-red-bg` | #ffefef | rgb(229 72 77 / .18) |
| `--k-green-bg` | #e9f9ee | rgb(48 164 108 / .2) |
