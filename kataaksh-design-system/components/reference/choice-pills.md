---
title: "Choice pills"
slug: choice-pills
group: Selection
origin: measured
summary: "Large answers to one short question."
related: [option-card, radio-group, onboarding-flow]
---

# Choice pills

Large answers to one short question.

## Styles
- 48px high, full radius, 1px `--k-line-strong`, 16px/500, 20px side padding, 10px apart. They wrap.
- Picked: ink fill. Hover: `--k-bg-mute`.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **Pick one** | Product | One answer | A radio group |
| **Pick any** | Product | Several answers | Checkboxes, and the words "Pick any" |

## Usage
### Use
- Onboarding, a first question, a survey.
### Not for
- Answers that need a sentence each: use **Option card**.
- Settings: use **Radio group** or **Checkbox**.

## Rules
- **Must** Keep each answer to three words.
- **Must** Say "Pick any that fit" when more than one is allowed. Because the shape looks the same.
- **Never** Use more than fifteen. Offer a search instead.

## Accessibility
- Real radio or checkbox inputs inside labels. Arrow keys move in a pick-one set.

## Edge cases
| Scenario | Fix |
|---|---|
| None of them fit | "Something else" comes last |

## API
| Prop | Type | Default |
|---|---|---|
| `options` | `string[]` | `required` |
| `multiple` | `boolean` | `false` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-ink` | #202020 | #eeeeee |
| `--k-on-ink` | #ffffff | #111111 |
| `--k-bg-mute` | #f0f0f0 | #262626 |
