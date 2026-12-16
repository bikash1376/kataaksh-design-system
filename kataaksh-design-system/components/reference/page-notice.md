---
title: "Page notice"
slug: page-notice
group: Feedback
origin: measured
summary: "One line across the top of a page, about that page."
related: [alert, toast, announcement-pill]
---

# Page notice

One line across the top of a page, about that page.

## Styles
- Full width, 44px, `--k-indigo-bg`, 14px text in the centre, an underlined action, close on the right.
- It sits under the view tabs and pushes the content down. Closing takes 250ms.

## Usage
### Use
- A tip about this page, a new feature here.
### Not for
- Something is wrong: use **Alert**.
- News on a website: use **Announcement pill**.

## Rules
- **Must** Show one at a time, and never again once closed.
- **Must** Keep it to one sentence and one action.
- **Never** Put it over the content.

## Accessibility
- `role="status"`. The close button is labelled.

## Edge cases
| Scenario | Fix |
|---|---|
| Narrow screen | Text goes left and wraps. Close stays at the top right |

## API
| Prop | Type | Default |
|---|---|---|
| `children` | `ReactNode` | `required` |
| `action` | `string` | `n/a` |
| `onClose` | `() => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-indigo-bg` | #f0f1ff | rgb(102 71 240 / .26) |
| `--k-ink` | #202020 | #eeeeee |
