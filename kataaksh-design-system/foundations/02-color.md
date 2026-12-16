# 02 · Color

Ink and canvas do the work; colour is either a signal or a glow. Both themes are complete and share the same token names.

## Three layers
| Layer | Colours | Job |
|---|---|---|
| **Ink and surface** | `#202020`, `#646464`, `#ffffff`, `#f9f9f9`, `#f0f0f0` | About 90% of every screen |
| **Signal** | status, priority and tag colours | Product UI only. Every hue has a fixed meaning |
| **Light** | blue, indigo, magenta, orange | AI, announcement ring, section glow. Never a flat block |

## Roles
- **Primary action** is `--k-ink`. Not indigo, not a gradient.
- **Links and selection** are `--k-indigo` (5.6:1 on white).
- **Focus** is `--k-blue`.
- **Body copy** is `--k-ink-2`. `--k-ink-faint` is 3.8:1, so it is for icons and text of 18px bold or 24px and up.

## Two themes
| Role | Token | Light | Dark |
|---|---|---|---|
| Canvas | `--k-bg` | `#ffffff` | `#111111` |
| Raised: menus, dialogs, inputs | `--k-bg-raise` | `#ffffff` | `#1c1c1c` |
| Text | `--k-ink` | `#202020` | `#eeeeee` |
| Body copy | `--k-ink-2` | `#646464` | `#b4b4b4` |
| Text on an ink fill | `--k-on-ink` | `#ffffff` | `#111111` |
| Links | `--k-indigo` | `#6647f0` | `#b38cff` |

- Dark is `.dark` on `<html>` or on any box. `.light` turns a box back.
- The primary button flips: ink with white text, then near-white with dark text.
- In dark, things that float get lighter. Shadows do little there.
- Tag tints become see-through and their text gets lighter. `solid` status shades stay the same, because their label is always white.
- The night section stays black in both. In dark it gets a hairline ring, so its edge can be seen.
- Never write `white` or `#202020` in a component. Use the token, or the dark theme breaks.

## Fill or solid
Each status has two shades. `fill` is the bright one, for icons and dots. `solid` is darker and goes behind white text. White on the bright green or blue is only 3.2:1, so never set a label on `fill`.

## Status and priority
| Meaning | Colour | Always paired with |
|---|---|---|
| Open | grey, dashed ring | label |
| In progress | blue, clock | label |
| In review | plum, half disc | label |
| Done | green, tick | label |
| Blocked | red, bar | label |
| Urgent · High · Normal · Low | red · amber · indigo · grey flag | label |

Colour never carries meaning alone: the icon shape changes too.

## App colours
Eleven `--k-app-*` colours are for app tiles only. Most are step 9 or 10 of Radix Colors. They name a product, so they never mean a status.

## Tags
Nine tint and text pairs. Pick a hue once per category and keep it everywhere.

## Never
- Indigo or purple section backgrounds.
- A gradient on a primary button.
- Status green for a marketing tick, or status red for emphasis.
