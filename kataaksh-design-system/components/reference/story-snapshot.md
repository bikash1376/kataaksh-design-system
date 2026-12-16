---
title: "Story snapshot"
slug: story-snapshot
group: Marketing
origin: measured
summary: "A customer story at a glance: what happened, and three results."
related: [testimonial, stats-band, resource-card]
---

# Story snapshot

A customer story at a glance: what happened, and three results.

## Styles
- Story on the left, results on the right between hairlines. Numbers 28px/700.

## Usage
### Use
- The top of a customer story.
### Not for
- Before there is a real customer. `FACTS.md` has none.

## Rules
- **Must** Give each result its source and period.
- **Must** Include what went wrong. Because it is why people believe the rest.

## Accessibility
- Results are a description list.

## Edge cases
| Scenario | Fix |
|---|---|
| Only one result | Put it in the first sentence |

## API
| Prop | Type | Default |
|---|---|---|
| `story, results` | `string, Result[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-ink-2` | #646464 | #b4b4b4 |
