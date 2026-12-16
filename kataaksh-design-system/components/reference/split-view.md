---
title: "Split view"
slug: split-view
group: Work
origin: derived
summary: "A list on one side, the picked item on the other."
related: [sheet, task-list, key-facts]
---

# Split view

A list on one side, the picked item on the other.

## Styles
- List 260px, hairline, then the detail with 24px padding.
- In a narrow space it shows one side at a time, with "Back to the list".

## Usage
### Use
- Inbox, review queues, support.
### Not for
- A quick look: use **Sheet**.

## Rules
- **Must** Keep the list's scroll position when the item changes.
- **Must** Put the open item in the URL.

## Accessibility
- The open row has `aria-current`. The detail is a region named after the item.

## Edge cases
| Scenario | Fix |
|---|---|
| The item is gone | Say so in the detail and keep the list |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `T[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-bg-select` | #eaeaea | #2c2c2c |
| `--k-bg-mute` | #f0f0f0 | #262626 |
