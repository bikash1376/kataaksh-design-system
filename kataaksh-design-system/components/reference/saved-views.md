---
title: "Saved views"
slug: saved-views
group: Work
origin: derived
summary: "A set of filters people come back to."
related: [filter-bar, view-tabs]
---

# Saved views

A set of filters people come back to.

## Styles
- A row of 32px pills that scrolls sideways. The current one is filled ink. An orange dot means it has changed.

## Usage
### Use
- Mine, late, due this week.
### Not for
- Switching from list to board: use **View tabs**.

## Rules
- **Must** Start with two or three that are useful on day one.
- **Must** Name a view in place, without a dialog.

## Accessibility
- Each pill reports pressed. "Changed" is read out with the name.

## Edge cases
| Scenario | Fix |
|---|---|
| Nothing matches | Keep the view selected and show the empty state |

## API
| Prop | Type | Default |
|---|---|---|
| `views` | `View[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-on-ink` | #ffffff | #111111 |
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-orange` | #fc6d2d | same |
