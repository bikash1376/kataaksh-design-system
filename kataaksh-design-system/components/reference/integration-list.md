---
title: "Integration list"
slug: integration-list
group: Marketing
origin: measured
summary: "Tools that connect, easy to search."
related: [icon-list, filter-bar]
---

# Integration list

Tools that connect, easy to search.

## Styles
- Search and categories on top, then a two or three column list. 40px tile, 14px/600 name, one line of text.

## Usage
### Use
- An integrations page.
### Not for
- Until there are real integrations. `FACTS.md` has none.

## Rules
- **Must** Say what connecting does: "Turn a message into a task".
- **Must** Show the official logo, unchanged. While planning, use a plain icon tile, never an empty box.

## Accessibility
- The search field is labelled, and the number of results is announced.

## Edge cases
| Scenario | Fix |
|---|---|
| No match | "No match for figma", with Show all |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `Integration[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-r-control` | 8px | same |
