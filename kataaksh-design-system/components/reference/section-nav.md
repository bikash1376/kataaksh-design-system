---
title: "Section nav"
slug: section-nav
group: Navigation
origin: derived
summary: "Jumps within a long page and shows where you are."
related: [tabs, sidebar]
---

# Section nav

Jumps within a long page and shows where you are.

## Styles
- Sticky row, 44px, with a 2px ink line that slides to the section in view.

## Usage
### Use
- Settings, long docs, terms.
### Not for
- Switching content: use **Tabs**.

## Rules
- **Must** Update it as people scroll, and light up the last one at the end of the page.
- **Must** Link to each section, so it can be shared.

## Accessibility
- A `nav` with `aria-current="location"`.

## Edge cases
| Scenario | Fix |
|---|---|
| More than seven sections | Put it on the side as a list |

## API
| Prop | Type | Default |
|---|---|---|
| `sections` | `{ id, label }[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-bg` | #ffffff | #111111 |
