---
title: "Copy button"
slug: copy-button
group: Actions
origin: derived
summary: "Copies a value and says so."
related: [code-block, toast]
---

# Copy button

Copies a value and says so.

## Styles
- Ghost button with a copy icon. After the press: a tick and "Copied" for 1.4s.
- The label morphs to "Copied" with Torph, then back after 1.4s.

## Usage
### Use
- Task links, API keys, code.
### Not for
- Long text people will edit first.

## Rules
- **Must** Confirm in place. Because a toast for every copy is noise.

## Accessibility
- Announce "Copied" through an `aria-live="polite"` region.

## Edge cases
| Scenario | Fix |
|---|---|
| Clipboard blocked | Select the text and say "Press Ctrl+C" |

## API
| Prop | Type | Default |
|---|---|---|
| `value` | `string` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-done-fill` | #30a46c | same |
