---
title: "Option card"
slug: option-card
group: Selection
origin: derived
summary: "A choice that needs a sentence to explain it."
related: [radio-group, card]
---

# Option card

A choice that needs a sentence to explain it.

## Styles
- Full-width card, radius 12, 16px padding. Title 14px/600, one line below, radio on the left.
- Selected: ink border and `--k-bg-soft`.

## Usage
### Use
- Plan type, privacy, kind of list.
### Not for
- Short labels: use **Radio group**.

## Rules
- **Must** Two to four options, with one already picked.
- **Must** Say what each choice leads to, not what it is called.

## Accessibility
- Real radio inputs. The whole card is the label.

## Edge cases
| Scenario | Fix |
|---|---|
| An option is not available | Keep it, and give the reason in its line |

## API
| Prop | Type | Default |
|---|---|---|
| `options` | `Option[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-line` | #e8e8e8 | #2a2a2a |
