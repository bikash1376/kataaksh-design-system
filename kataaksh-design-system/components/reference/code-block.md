---
title: "Code block"
slug: code-block
group: Data
origin: derived
summary: "Code people will copy."
related: [copy-button]
---

# Code block

Code people will copy.

## Styles
- `--k-bg-soft`, radius 12, mono 13px with 24px lines. Language tabs or a file name on top, copy on the right.
- Colours come from the tag text set: strings green, keywords plum, numbers orange, functions blue, comments `--k-ink-3`.
- A line that matters has an `--k-indigo-bg` band.

## Usage
### Use
- API examples.
### Not for
- A single command name: use inline code.

## Rules
- **Must** Make the example run as written.
- **Should** Use Shiki with these colours when a site shows a lot of code.

## Accessibility
- Scrollable region with `tabindex="0"` and a label.

## Edge cases
| Scenario | Fix |
|---|---|
| Long lines | Scroll inside the block |

## API
| Prop | Type | Default |
|---|---|---|
| `files` | `{ name, code, mark? }[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-font-mono` | "Sometype Mono", ui-monospace, monospace | same |
| `--k-r-card` | 12px | same |
| `--k-green-tx` | #18794e | #5bd68c |
| `--k-plum-tx` | #9a2db0 | #ef9bf5 |
| `--k-orange-tx` | #b4440a | #fb9e79 |
| `--k-blue-tx` | #0068c4 | #7acaff |
| `--k-indigo-bg` | #f0f1ff | rgb(102 71 240 / .26) |
