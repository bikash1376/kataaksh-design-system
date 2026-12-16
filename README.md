# Kataaksh design system

A design system for B2B software, written as a skill for coding agents, with a docs site that shows every part working. Light and dark.

## Add it to your agent
**Claude Code:** copy `kataaksh-design-system` into `~/.claude/skills/`, then ask for a page "in the Kataaksh style".
**Claude app:** upload `kataaksh-design-system.zip` in the Skills settings.
**Other agents:** point them at `kataaksh-design-system/SKILL.md`.
**From GitHub:** `npx skills add bikash1376/kataaksh-design-system --skill kataaksh-design-system`. It asks which agent to add it to.

## Open the docs
```bash
cd kataaksh-design-system-docs
npm install
npm run dev
```
Then open http://localhost:3007. Keep the two folders side by side, because the docs read the skill directly. React components are in `src/components/`, and four example pages are in `src/examples/`.

## For your own product
Start with `kataaksh-design-system/references/your-own-product.md`. It says what to change, beginning with the name and logo.

## Refine what you made
Ask your agent to "refine it with questions". It looks at the page, asks up to four, then changes only what you answered.

## Good to know
Kataaksh is an independent design study. It is not made by, linked to or approved by ClickUp. `SOURCES.md` in the skill lists what was studied and what to change before using it for a public product.

Three guides by other people are in `vendor/`, each with its MIT licence: Stageshow by Benji Taylor, Taste by Leonxlnx, and Copywriting by Corey Haines.

Code: MIT. Fonts: SIL Open Font License.
