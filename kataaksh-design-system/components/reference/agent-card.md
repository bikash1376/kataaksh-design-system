---
title: "Agent card"
slug: agent-card
group: AI
origin: derived
summary: "An AI teammate: its job, its limits, its last run."
related: [avatar, tool-call]
---

# Agent card

An AI teammate: its job, its limits, its last run.

## Styles
- Card with a square avatar, name, job in one line, last run, and on or off.

## Usage
### Use
- Setting up and reviewing agents.
### Not for
- A one-time question: use **Prompt input**.

## Rules
- **Must** State what it may change.
- **Must** Show the last run and its result.
- **Never** Give it a human photo. Because people must know it is software.

## Accessibility
- The switch is labelled with the agent's name.

## Edge cases
| Scenario | Fix |
|---|---|
| Failing repeatedly | Turn it off and tell the owner |

## API
| Prop | Type | Default |
|---|---|---|
| `name` | `string` | `required` |
| `scope` | `string` | `required` |
| `enabled` | `boolean` | `false` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-r-card` | 12px | same |
| `--k-plum-bg` | #fceffc | rgb(171 74 186 / .24) |
| `--k-line` | #e8e8e8 | #2a2a2a |
