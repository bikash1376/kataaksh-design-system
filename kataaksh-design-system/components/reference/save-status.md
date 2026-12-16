---
title: "Save status"
slug: save-status
group: Feedback
origin: derived
summary: "Says whether the work is safe."
related: [toast, textarea]
---

# Save status

Says whether the work is safe.

## Styles
- 13px in `--k-ink-3` beside the title. "Saving", "Saved", or "Offline, kept on this device".
- The words morph with Torph. The tick pops in from half size.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **Saving** | Product | While people work | One word beside the title |
| **Draft came back** | Product | Someone returns to an unfinished form | A `--k-blue-bg` line above the field: "Your draft from yesterday is back", with Start over. After that, Bring it back |

## Usage
### Use
- Docs, notes, settings that save by themselves.
### Not for
- Forms with a button: use a **Toast**.

## Rules
- **Must** Say Saved only when the server has it.
- **Must** Wait for a pause in typing, around a second.

## Accessibility
- A polite status, so typing is not interrupted.

## Edge cases
| Scenario | Fix |
|---|---|
| Saving keeps failing | Change it to an **Alert** with Copy my text |

## API
| Prop | Type | Default |
|---|---|---|
| `state` | `saved \| saving \| offline` | `saved` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-3` | #6b6b6b | #939393 |
