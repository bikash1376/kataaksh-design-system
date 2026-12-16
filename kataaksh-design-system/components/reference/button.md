---
title: "Button"
slug: button
group: Actions
origin: measured
summary: "Starts an action. Ink on white, never a brand colour."
related: [icon-button, button-group, cta-banner]
---

# Button

Starts an action. Ink on white, never a brand colour.

## Styles
- `primary`: `--k-ink` fill, white text. Hover `--k-ink-hover`.
- `secondary`: `--k-bg-mute` fill, ink text. Hover `--k-bg-press`.
- `outline`: white, 1px `--k-line-strong`. For toolbars and dialogs.
- `ghost`: no fill until hover. For rows and panels.
- `danger`: `--k-blocked-solid` fill. Only inside a confirm dialog.
- Sizes: sm 28px, md 32px, lg 40px (all radius 8, 14px/600); xl 52px, radius 15, 18px/650, marketing only.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **primary, sm to lg** | Product | The one main action in a view | 28, 32 or 40px, radius 8 |
| **primary, xl** | Website | Hero and final call to action | 52px, radius 15, 18px text |
| **secondary** | Both | The choice beside the primary | Grey fill, no border |
| **outline** | Product | Toolbars, dialogs, menus | 1px border |
| **ghost** | Product | Inside rows and panels | Shows only on hover |
| **night** | Website | On a black section or plan | White fill |
| **danger** | Product | The confirm step of deleting | Red fill |

## Usage
### Use
- Committing something: Create task, Invite, Start free.
### Not for
- Moving between views of the same data: use **View tabs**.
- A link inside a sentence: use a text link.

## Rules
- **Must** Show one primary per view. Because a second one removes the answer to "what do I press?".
- **Must** Start the label with a verb. Two to four words.
- **Must** Keep the width while loading: swap the icon for a spinner and leave the label.
- **Never** Use indigo or a gradient as the fill. Because colour is kept for status and AI.
- **Never** Use the xl size inside the product.

## Accessibility
- Use `<button>` for actions and `<a>` for navigation.
- Focus shows a 2px blue outline, offset 2px.
- The compact sizes need a 44px hit area on touch.

## Edge cases
| Scenario | Fix |
|---|---|
| Long translated label | Wrap the row of buttons, not the label |
| Submit pressed twice | Set `aria-busy` and ignore the second press |
| Disabled with no visible reason | Keep it enabled and explain on press |

## API
| Prop | Type | Default |
|---|---|---|
| `variant` | `primary \| secondary \| outline \| ghost \| danger` | `primary` |
| `size` | `sm \| md \| lg \| xl` | `md` |
| `loading` | `boolean` | `false` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-ink-hover` | #3d3d3e | #d4d4d4 |
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-bg-press` | #e8e8e8 | #323232 |
| `--k-r-control` | 8px | same |
| `--k-r-cta` | 15px | same |
| `--k-dur` | 200ms | same |
| `--k-ring` | 0 0 0 2px var(--k-bg), 0 0 0 4px var(--k-blue) | 0 0 0 2px var(--k-bg), 0 0 0 4px var(--k-blue) |
