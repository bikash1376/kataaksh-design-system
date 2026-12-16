---
title: "Activity feed"
slug: activity-feed
group: Data
origin: derived
summary: "Who changed what, and when."
related: [message, task-row]
---

# Activity feed

Who changed what, and when.

## Styles
- 23px avatars joined by a hairline. Name in 14px/500, the change in `--k-ink-2`, time on the right.

## Usage
### Use
- The end of a task, an audit page.
### Not for
- Conversation: use **Message**.

## Rules
- **Must** Show the new value as it looks elsewhere: a status is a pill.
- **Must** Join small changes by one person in a few minutes.

## Accessibility
- An ordered list. Times have a full date.

## Edge cases
| Scenario | Fix |
|---|---|
| An agent made the change | Square avatar, and a link to its run |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `Event[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-ink-3` | #6b6b6b | #939393 |
