---
title: "Generated form"
slug: generated-form
group: Inputs
origin: derived
summary: "A settings form drawn from a description of its fields."
related: [field, rule-builder, accordion]
---

# Generated form

A settings form drawn from a description of its fields.

## Styles
- One column, 480px. Groups are cards that fold. Lists have a bin on each row and "Add a person" below.
- Right of each label: where the value comes from. "From the workspace" in grey, or "Changed here" in indigo with a reset.
- A button swaps the form for JSON, and back.

## Usage
### Use
- Settings that differ by plug-in, template or team.
### Not for
- A form you know in advance: lay it out by hand. It will read better.

## Rules
- **Must** Reset puts back the value from above, not an empty field.
- **Must** Check JSON while people type, and say which setting is wrong.
- **Never** Leave JSON mode while there is an error. Because the form can't show what it can't read.
- **Never** Nest more than two levels.

## Accessibility
- Every field has a label, and reset names its field.

## Edge cases
| Scenario | Fix |
|---|---|
| An unknown field type | Show it as read-only text, with a link to JSON |

## API
| Prop | Type | Default |
|---|---|---|
| `fields` | `Spec[]` | `required` |
| `value, inherited` | `object` | `required` |
| `onChange` | `(value) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-indigo` | #6647f0 | #b38cff |
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-red-tx` | #c62a2f | #ff968c |
