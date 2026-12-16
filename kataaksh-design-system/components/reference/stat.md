---
title: "Stat"
slug: stat
group: Display
origin: derived
summary: "One number that answers one question."
related: [chart, card]
---

# Stat

One number that answers one question.

## Styles
- Label 13px, number 32px Plus Jakarta 650 with tabular figures, then the change against a named period.

## Usage
### Use
- The top of a dashboard.
### Not for
- A number nobody will act on.

## Rules
- **Must** Name the comparison: "4 fewer than last week".
- **Never** Colour a change green only because it went up. Because more bugs is not good news.

## Accessibility
- Read as one sentence, not three fragments.

## Edge cases
| Scenario | Fix |
|---|---|
| No data yet | A dash and the reason, not 0 |

## API
| Prop | Type | Default |
|---|---|---|
| `label` | `string` | `required` |
| `value` | `string` | `required` |
| `change` | `string` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-font-display` | "Plus Jakarta Sans", system-ui, sans-serif | same |
