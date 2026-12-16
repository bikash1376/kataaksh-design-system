# Using this for your own product

Kataaksh is a working name, and the system has no logo. Most of it is about clarity, not about tasks. Use it for any B2B product by changing four things and keeping the rest.

## Change
| Part | Do this |
|---|---|
| **Name and logo** | Use the ones the person gives you. No logo yet? Set the name in Plus Jakarta Sans 700, and use a tile with its first letter where only a square fits. Don't draw a logo unless asked |
| **Facts** | Write your own `FACTS.md`: name, category, audience, what may be claimed, and one set of demo data used on every screen. Leave out what isn't known |
| **Signal colours** | Decide what each colour means in this product before drawing. Reuse the status shades: green is fine, blue is moving, red needs someone |
| **The picture** | Find the one thing people of this trade look at all day, such as a temperature trace, a floor plan or a ledger. That is the hero and the heart of the dashboard |

## When the real name and logo arrive
1. Ask for the name as it is written, and the logo as SVG: full logo and square mark, for light and for dark.
2. Put the files in `assets/logos/`. In code, change `BRAND`, `Wordmark` and `BrandMark` in one file. The docs project keeps them at the top of `kit.tsx`.
3. These places pick it up: navbar, footer, sign in, onboarding, app start, browser tab, the product banner.
4. Leave clear space of half the mark's height. 24px high in the navbar, never under 16px.
5. Follow the brand's own rules where it has them. They win over this file.
6. Look at the accent colours next to the logo. If they fight, change `--k-indigo` and the four stops of the gradients, then check contrast again.

## Keep
- Ink as the action colour, white and grey for everything else.
- Type, spacing, corners, hairlines and motion.
- Website and product as two surfaces.
- Status as colour, shape and word.
- `12-anti-slop.md`, `15-states-and-effects.md` and `checklists/qa.md`, unchanged.

## Leave behind
- The four-hue gradient ring, unless you want it as your one glow.
- Task lists and boards, if the product has no tasks. Don't bend another trade into a to-do list.

## Add it to an agent
```bash
npx skills add bikash1376/kataaksh-design-system --skill kataaksh-design-system
```
It asks which agent to use, such as Claude Code, Codex or Cursor. By hand: copy the folder into that agent's skills folder.

## Work in this order
1. One sentence: who it is for, and what they find out sooner.
2. `FACTS.md` and the demo data. Work the numbers out, so they agree with each other.
3. The picture. Build it working before the rest of the page.
4. Copy, then sections, then `checklists/qa.md`.

## Worked examples
In the docs project, under `src/examples/`:
| Example | Surface | The picture |
|---|---|---|
| **Coldkeep**, cold freight | Website | A load's temperature along its road, which you can drag through |
| **Voltyard**, electric van charging | Product | Every van's night on one clock, replanned as you change it |
| **Coldkeep v2**, made with the guest guides | Website | A load warms, the driver gets a call, and it cools again |
| **Voltyard v2** | Product | One answer first: how many vans will be ready, and what would fix the rest |
