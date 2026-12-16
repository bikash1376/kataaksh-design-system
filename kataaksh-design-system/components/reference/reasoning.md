---
title: "Reasoning"
slug: reasoning
group: AI
origin: derived
summary: "What AI looked at, folded away."
related: [tool-call, message]
---

# Reasoning

What AI looked at, folded away.

## Styles
- One line: "Read 4 tasks and 1 doc", with a chevron. Opens to a list on a hairline.

## Usage
### Use
- Answers built from several sources.
### Not for
- Simple answers.

## Rules
- **Must** Keep it closed by default.
- **Must** List real steps, in plain words.

## Accessibility
- A button with `aria-expanded`.

## Edge cases
| Scenario | Fix |
|---|---|
| Still running | Show the current step with AI text |

## API
| Prop | Type | Default |
|---|---|---|
| `steps` | `Step[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-line` | #e8e8e8 | #2a2a2a |
