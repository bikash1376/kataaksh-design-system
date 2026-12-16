---
title: "CTA banner"
slug: cta-banner
group: Marketing
origin: measured
summary: "The last ask on the page. Five layouts to start from."
related: [button, logo-bar, newsletter-form]
---

# CTA banner

The last ask on the page. Five layouts to start from.

## Styles
- Radius 35, 20 on phones. Choose a layout, then a ground, then a picture. They mix freely, and these five are starting points: if the person has their own idea or a reference, build that with the same rules.
- Grounds: night (black, one glow at the bottom edge), ink (`--k-ink` as in light mode), glance (`--k-grad-stage` with `k-grain`), soft (`--k-bg-hover`).

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **Centred** | Website | Every page. The default, on night | A short line above, title, one button, one quiet link. On any ground |
| **Product rising** | Website | Home page, a launch | A tile with the brand mark, title, button, then the product coming up from the bottom edge and fading into the ground. A phone may overlap it on the right |
| **Side by side** | Website | Booking a demo, talking to sales | Ink. Words and two buttons left, the product leaning in from the right and breaking out of the top edge. Words only on phones |
| **Strip** | Website | A long page that already showed the product | Glance. Title left, button right, a slow line of logos below |
| **Cast** | Website | Agents, a team, an event | Glance. Big title, five people or agents along the bottom, the middle one largest, the button in front of them |

## Usage
### Use
- Once, before the footer. Glance is for the home page or one campaign page.
### Not for
- In the middle of a page, or twice on one page.

## Rules
- **Must** Repeat the hero's action word for word.
- **Must** On glance, use white text of at least 19px bold. The lighter parts of the gradient reach 3:1, not 4.5:1.
- **Must** Use real product screens, real customers and people who agreed to be shown. No logos to show: leave the line out.
- **Must** Logos move right to left at about 26px a second. They stop under the pointer, off screen, with the pause button, and with reduced motion.
- **Should** The picture rises once when first seen: 40px, 700ms, the cast 100ms apart. The words don't move.
- **Never** Cover a face with the button or the title.
- **Never** Add new information here.

## Accessibility
- The product picture is hidden from screen readers and can't be pressed or tabbed to. Logos are read once, as a list.

## Edge cases
| Scenario | Fix |
|---|---|
| Mobile | 20px side padding. The cast drops to three. The product is cut at the right, not shrunk |
| A small ask, such as an email address | The banner in **Newsletter form** |

## API
| Prop | Type | Default |
|---|---|---|
| `ground` | `'night' \| 'ink' \| 'glance' \| 'soft'` | `'night'` |
| `eyebrow` | `string` | `n/a` |
| `title` | `string` | `required` |
| `action` | `string` | `required` |
| `second` | `string` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-night` | #000000 | same |
| `--k-ink` | #202020 | #eeeeee |
| `--k-bg-hover` | #f8f9fa | #1c1d1f |
| `--k-grad-stage` | linear-gradient(28deg, #0588f0 4%, #6647f0 36%, #f0249a 68%, #f0601c 98%) | same |
| `--k-r-stage` | 35px | same |
