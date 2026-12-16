---
title: "Rule builder"
slug: rule-builder
group: Inputs
origin: derived
summary: "An automation written as one sentence."
related: [select, status-pill, switch]
---

# Rule builder

An automation written as one sentence.

## Styles
- 15px sentence with 32px selects inside it. Below a hairline: how often it would have run.

## Usage
### Use
- Automations, routing, alerts.
### Not for
- Rules with many branches: use steps on a canvas.

## Rules
- **Must** Read aloud, it must be a correct sentence.
- **Must** Show what it would have done last week before it is turned on.

## Accessibility
- Every select has its own label, such as Status, Action, Person.

## Edge cases
| Scenario | Fix |
|---|---|
| It would run on hundreds of tasks | Say the number and ask before turning it on |

## API
| Prop | Type | Default |
|---|---|---|
| `trigger, action` | `Rule` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-ink-2` | #646464 | #b4b4b4 |
