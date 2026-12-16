---
name: kataaksh-design-system
description: Kataaksh brand and design system, a work-management product (tasks, docs, chat, AI) in black, white and one glow, with light and dark themes. Use whenever creating ANYTHING branded Kataaksh - landing pages, product UI, task lists, boards, AI chat, dashboards or marketing copy. Encodes tokens, Plus Jakarta Sans + Inter + Sometype Mono type, status and priority colour rules, 148 component specs, React + Vite + Tailwind v4 + shadcn + Motion setup, anti-slop rules and copywriting limits. Also works for any other B2B product, with its own name and logo, and for restyling an existing app without changing its logic. Triggers on "Kataaksh", "kataaksh.app", "Ask Kataaksh", any request for on-brand Kataaksh output, or "use the Kataaksh style" or "update this app" for another product.
---

# Kataaksh design system

> **See what matters at a glance.** *Kataaksh* (कटाक्ष) is Sanskrit for a sidelong glance.
> Ink on white, colour only where it means something, and one glow per screen.

## 1. Workflow

**Is there already an app in this folder?** Then read `references/existing-app.md` and follow its order instead of the steps below. Change how it looks and moves. Keep its framework, logic, routes, words and tests. Never start a new project beside it.

**Building something new?**

0. **Website or app? Check the brief first** with `references/project-intake.md`. Read the prompt, infer what you can, and ask only what is still open. If the person says "just build", use the defaults.
   Building for a product that isn't Kataaksh? Read `references/your-own-product.md` first.
1. **Name the surface:** website or product (`foundations/16-website-and-product.md`). Many parts have a look for each. Check the **Variants** table in the spec.
2. **Write the copy first** (`foundations/14-copywriting.md`).
   Making a landing page or a product demo? Read `references/guest-skills.md`. It says when to open the Stageshow, Taste and Copywriting guides in `vendor/`, and that Kataaksh wins where they differ.
3. **Always read:** `tokens/tokens.css`, `DECISIONS.md`, `FACTS.md`, `foundations/12-anti-slop.md`.
4. **Read the format file:** `formats/web-pages.md` or `formats/product-screens.md`.
5. **Pick components** from `components/index.md` and open only the ones you need. It is a menu, not a checklist.
6. **Scaffold, only if there is no project yet,** with `references/stack-setup.md`: React + Vite + npm, Tailwind v4, shadcn on Base UI, Motion. No Next.js unless asked.
7. **Render and look** at 375, 768 and 1440: `node scripts/render.js <url or file> out.png 1440 full`.
8. **Run `checklists/qa.md`** before calling it done.
9. **Coming back to change something?** If the person wants to be asked, use `references/refine.md`: look first, four questions at most, then build. A clear request needs no questions. After a first version, offer this once in one line.

## 2. Golden rules

1. **Ink is the action colour.** The primary button is `#202020`. Never indigo, never a gradient.
2. **Colour is a signal or a glow.** In the product it is status, priority or category. On the site it is light from the glance gradient. Nothing else.
3. **Status = colour + shape + word.** Use the `solid` shade behind white text and the `fill` shade for icons.
4. **Plus Jakarta Sans speaks, Inter works, Sometype Mono labels.** Headlines 650–700, tight tracking, sentence case.
5. **The product is the picture.** Show real, working UI with believable data before any illustration.
6. **Corners grow with the object:** 4, 6, 8, 12, 15, 20, 35.
7. **Hairlines, not shadows.** Only floating things cast one.
8. **Marketing breathes, product packs tight.** 140px sections; 36px rows.
9. **One announcement ring, one wash group, one night section per page.**
10. **AI is marked by a plain tile that says AI, and its text is coloured only while it is being written.** No sparkles, no robots.
11. **One primary action per view.** The hero holds four things at most.
12. **Both themes, always.** Use tokens, never a fixed white or black.
13. **Everything you can press shows the hand cursor,** menu items and labels too. Nothing uses the browser's own slider, select or scrollbar.
14. **No invented proof.** Numbers, customers and quotes come from `FACTS.md`, or the copy does without them.
15. **Motion moves things, Torph changes words and numbers, CSS only colours on hover.** Copy the helpers in `foundations/10-motion.md`.

## 3. Quick reference

```
Text       #202020 / #646464 / #6b6b6b meta      Canvas #ffffff   Sidebar #f9f9f9   Selected #eaeaea
Lines      #f0f0f0 rows / #e8e8e8 cards / #d9d9d9 inputs
Button     #202020, radius 8 (28/32/40px) ; marketing 52px, radius 15, 18px/650
Secondary  #f0f0f0, ink text
Link       #6647f0      Focus  2px #0091ff, offset 2px
Status     done #1b7f4f · progress #0070d1 · review #8f3fb8 · blocked #cd2b31 · open grey
Priority   urgent #d93d42 · high #ffba18 · normal #3e63dd · low #838383
Dark       canvas #111111 · raised #1c1c1c · text #eeeeee / #b4b4b4 · link #b38cff   (.dark on <html>)
Glance     45deg #0091ff > #6647f0 > #ff02f0 > #fc6d2d   (announcement ring, AI prompt, last banner)
Display    Plus Jakarta Sans 700, 40-76px, -0.04em, 1.05
Body / UI  Inter 16px / 14px, -0.01em
Content    1080px, media 1224px     Breakpoints 640 · 768 · 1024 · 1280
Motion     200ms (.25,.46,.45,.94) ; entrances (.22,1,.36,1) ; Motion for movement, Torph for numbers and labels
```

## 4. File map

| File | Holds |
|---|---|
| `tokens/tokens.css`, `tokens.json` | Source of truth |
| `templates/shadcn-kataaksh.css` | shadcn theme, Tailwind v4 mapping, type helpers (`k-hero`, `k-fade`, `k-ai-text`) |
| `foundations/` | Essence, color, type, layout, radius, light, icons, imagery, motion, anti-slop, voice, copy, states and effects, website and product |
| `components/index.md`, `components/reference/*` | 148 component specs (generated from `scripts/components.txt`) |
| `formats/` | Web pages, product screens |
| `references/` | Updating an existing app, intake questions, stack setup, using it for your own product, guest skills |
| `vendor/` | Three guides by other people: Stageshow (product demos), Taste (landing pages), Copywriting. Advice only |
| `assets/` | Fonts (SIL OFL), work icons |
| `DECISIONS.md` | Which variant to use, by situation |
| `FACTS.md` | What may be claimed, and the shared demo data |
| `SOURCES.md` | Where each value came from, and the limits on using this publicly |

## 5. When something is missing
- **The logo:** there isn't one yet, and *Kataaksh* is a working name. Set the name in Plus Jakarta Sans 700. Don't draw a logo unless asked. `references/your-own-product.md` says where the real one goes.
- **A number, customer or quote:** write the sentence without it.
- **A component:** build it from the closest spec and the tokens, and say so in your reply.
- **Two options fit:** choose the quieter one.
