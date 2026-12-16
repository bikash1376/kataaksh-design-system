---
title: "Step plan"
slug: step-plan
group: AI
origin: derived
summary: "What an agent will do, shown before and while it does it."
related: [tool-call, decision-card, agent-card]
---

# Step plan

What an agent will do, shown before and while it does it.

## Styles
- Outline card. Each step has an icon, a sentence and a state: Working, Done, Needs your OK.
- Icons: dashed ring for waiting, spinning loading ring for Working, tick for Done, half disc for Needs your OK.

## Usage
### Use
- Work that takes several steps or changes things.
### Not for
- One quick action: use **Tool call**.

## Rules
- **Must** Show the plan first, with Start.
- **Must** Always offer Stop while it runs.
- **Must** Ask before anything others will see.

## Accessibility
- An ordered list. State is written, not only coloured.

## Edge cases
| Scenario | Fix |
|---|---|
| A step fails | Stop there, say why, offer Retry from that step |

## API
| Prop | Type | Default |
|---|---|---|
| `steps` | `Step[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-progress-fill` | #0091ff | same |
| `--k-ink-3` | #6b6b6b | #939393 |
