---
title: "Avatar"
slug: avatar
group: Display
origin: measured
summary: "Shows who, and whether they are around."
related: [task-row, message]
---

# Avatar

Shows who, and whether they are around.

## Styles
- Circle: 20, 24, 32 or 40px. Photo, or white initials on the person's hue. Presence dot bottom right with a white ring.
- Stack overlaps by 6px with a 2px white ring. Three, then "+2".
- Agents use a rounded square, so people and software never look the same.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **Person** | Both | Assignees, authors | Circle |
| **Agent** | Product | AI teammates | Rounded square |
| **Stack** | Both | Several people on one thing | Overlapping, then "+2" |

## Usage
### Use
- Assignees, authors, members.
### Not for
- Company logos: use a square tile.

## Rules
- **Must** Pick the hue from the person's id so it never changes.

## Accessibility
- `alt` is the name. In a stack, label the group.

## Edge cases
| Scenario | Fix |
|---|---|
| Photo fails to load | Initials, with no flicker |

## API
| Prop | Type | Default |
|---|---|---|
| `name` | `string` | `required` |
| `kind` | `person \| agent` | `person` |
| `online` | `boolean` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-indigo-bg` | #f0f1ff | rgb(102 71 240 / .26) |
| `--k-teal-bg` | #e7f9f5 | rgb(18 165 148 / .2) |
| `--k-done-fill` | #30a46c | same |
