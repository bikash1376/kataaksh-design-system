---
title: "Message template"
slug: message-template
group: Inputs
origin: derived
summary: "A message with blanks that fill in for each person."
related: [rich-text-editor, textarea, rule-builder]
---

# Message template

A message with blanks that fill in for each person.

## Styles
- An editor with the blanks as chips: mono, 13px, `--k-indigo-tx` on `--k-indigo-bg`. Buttons to add one sit on a row below.
- One button switches to the message with real values in it.

## Usage
### Use
- Reminders, invitations, replies sent to many people.
### Not for
- One message to one person: use **Textarea**.

## Rules
- **Must** A chip moves and deletes as one piece. Nobody types brackets.
- **Must** Show it filled in before it is sent.

## Accessibility
- The editor is a labelled textbox. Chips are read as their name.

## Edge cases
| Scenario | Fix |
|---|---|
| A person has no value for a blank | Ask for a fallback, such as "there" for a first name |
| Text pasted with {brackets} | Turn known names into chips, leave the rest as text |

## API
| Prop | Type | Default |
|---|---|---|
| `blanks` | `string[]` | `required` |
| `onChange` | `(value) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-indigo` | #6647f0 | #b38cff |
| `--k-indigo-bg` | #f0f1ff | rgb(102 71 240 / .26) |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
