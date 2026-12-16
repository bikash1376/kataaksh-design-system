# 08 · Iconography

Rounded outline icons for actions, solid shapes for state.

## Three sets
| Set | Style | Use |
|---|---|---|
| **Lucide** | 1.75px stroke, round caps, `currentColor` | Actions, navigation, features |
| **App icons** (**App icon** component) | Filled white shape on a solid colour tile, drawn for Kataaksh on a 20 grid | Products, views, spaces |
| **Work icons** (`assets/icons/`) | Solid or 1.5px on a 16 grid | Status, priority, subtask |

Pick by meaning: a thing you *do* is Lucide, a thing you *open* is an app icon, a *state* is a work icon.

## Sizes
16px in product UI, 18–20px in navigation, 24px in app-grid tiles. Keep stroke at 1.75 for 16–24px.

## App tiles
- Full strength, never pastel: one `--k-app-*` colour, flat, the same in light and dark.
- The colours sit close together in lightness, so no tile shouts. Amber is lighter and takes a dark shape.
- The tile has a 25% radius. The shape fills about 55% of it, with parts at least 1.5px thick at 20px.
- Round every corner inside the shape by about 1px.
- A shape may show the tile through it: clock hands, chat dots, table lines.
- Larger than 32px, change to the soft tile. A solid tile that big is too heavy.

### When a shape is missing
Draw it, or borrow the shape from **Phosphor, Fill weight** (MIT, `@phosphor-icons/react`). It is the closest free set: solid, rounded, about 1,500 icons. Put it in white at 62% of the tile. Use one source within a menu, so the weight matches.

Not **Pika Icons**: the package is marked `UNLICENSED`, so it needs a paid licence. On Icônes or Iconify, check the licence of each set. Solar is CC BY and needs a credit.

### Drawing a new one
1. Start with a 20 by 20 grid and a tile with radius 5.
2. Use one to three filled parts inside the middle 11 units.
3. Check it at 16px. If you can't name it, remove a part.
4. Give it a colour its neighbours in the menu don't use.
5. Draw it yourself. Never copy another product's icon.

## Rules
- Icons in a row share one size, one stroke and one colour.
- Grey (`--k-ink-2`) by default, ink when active.
- Icon-only buttons need an `aria-label` and a tooltip.
- AI is marked by a plain tile with the letters AI, in the text colour. Do not use sparkles, wands, brains or robots.

## Loading or refresh
- **Something is running:** `LoaderCircle`, turning.
- **Do it again:** `RefreshCw`, still. Never spin it to show loading.
