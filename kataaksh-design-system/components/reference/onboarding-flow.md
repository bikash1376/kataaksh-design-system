---
title: "Onboarding flow"
slug: onboarding-flow
group: Overlays
origin: measured
summary: "Two to five questions that set up the workspace."
related: [choice-pills, stepper, setup-checklist]
---

# Onboarding flow

Two to five questions that set up the workspace.

## Styles
- A large panel, radius 20, over the blurred product. Brand top left, `--k-wash-top` along the top edge.
- One question at a time, 30px/650, left aligned, with **Choice pills** under it.
- A 4px ink progress bar near the bottom. Back on the left, Next on the right.
- Steps slide 24px in the direction of travel, 200ms.
- Last: the brand mark pulses over a line that says what is being set up.

## Usage
### Use
- The first time someone signs in.
### Not for
- A task with fields to fill in: use **Stepper**.

## Rules
- **Must** Use every answer. If nothing changes because of it, don't ask.
- **Must** Keep Next off until something is picked, and keep answers when people go back.
- **Must** Name the real work at the end: "Adding your lists". Because "Personalising your experience" says nothing.
- **Never** Hold people on the last screen to look busy.

## Accessibility
- Focus moves to each new question. The bar is a `progressbar` that reads "Question 2 of 3".

## Edge cases
| Scenario | Fix |
|---|---|
| They close it halfway | Keep the answers, and offer the rest in **Setup checklist** |

## API
| Prop | Type | Default |
|---|---|---|
| `steps` | `{ question, options, multiple? }[]` | `required` |
| `onDone` | `(answers) => Promise` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-wash-top` | radial-gradient(46% 100% at 6% 0%, rgb(252 109 45 / .2), transparent), radial-gradient(46% 100% at 34% 0%, rgb(255 2 240 / .16), transparent), radial-gradient(46% 100% at 64% 0%, rgb(102 71 240 / .18), transparent), radial-gradient(46% 100% at 94% 0%, rgb(0 145 255 / .24), transparent) | radial-gradient(46% 100% at 6% 0%, rgb(252 109 45 / .22), transparent), radial-gradient(46% 100% at 34% 0%, rgb(255 2 240 / .16), transparent), radial-gradient(46% 100% at 64% 0%, rgb(102 71 240 / .3), transparent), radial-gradient(46% 100% at 94% 0%, rgb(0 145 255 / .24), transparent) |
| `--k-ink` | #202020 | #eeeeee |
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
