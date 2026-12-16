---
title: "Stepper"
slug: stepper
group: Navigation
origin: derived
summary: "Where you are in a setup with a few steps."
related: [steps, progress]
---

# Stepper

Where you are in a setup with a few steps.

## Styles
- 24px circles joined by hairlines. Done is a green tick, current is ink, next is grey.
- On a phone only the current step shows its name.

## Usage
### Use
- First setup, import.
### Not for
- Two steps or fewer: use one page.

## Rules
- **Must** Three to five steps, each with a short name.
- **Must** Keep what people typed when they go back.

## Accessibility
- An ordered list. The current step has `aria-current="step"`.

## Edge cases
| Scenario | Fix |
|---|---|
| A step can be skipped | Say "Optional" beside its name |

## API
| Prop | Type | Default |
|---|---|---|
| `steps` | `string[]` | `required` |
| `current` | `number` | `0` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-done-solid` | #1b7f4f | same |
| `--k-ink` | #202020 | #eeeeee |
| `--k-on-ink` | #ffffff | #111111 |
| `--k-bg-mute` | #f0f0f0 | #262626 |
