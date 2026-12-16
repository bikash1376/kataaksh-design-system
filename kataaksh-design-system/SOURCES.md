# Sources and limits

## Where values come from
Kataaksh started from a study of ClickUp's public design language (December 2026).

| Source | What it gave |
|---|---|
| clickup.com in a browser at 1440px | Type sizes, weights, tracking, button sizes and radius, neutrals, easing |
| All public page layouts | 20,512 English addresses in the sitemaps. 615 pages read, which fall into 111 layouts. 110 were viewed at 1440px, down to 9,000px; one would not render |
| The site's own dark theme values | Starting point for `.dark`, then adjusted for contrast |
| clickup.com/brand | The four hues, the three typefaces |
| Product screens in the public brand kit | Status, priority and tag colours, layout of list, chat and AI screens |
| shadcn.io/design/clickup | Used as a checklist. Several values were out of date and were not used |

`[m]` in `tokens.css` and `origin: measured` in a component mean the look was read from those sources, sometimes by eye. `[d]` and `origin: derived` mean it was designed here. The chapter structure of the foundations follows the author's Sarvam design system; its colours, gradients and rules were not carried over. Copy, logo, work icons and demo data are all original.

## What the layout study showed
| Seen on 110 layouts | Count | In Kataaksh |
|---|---|---|
| Headline left, centred | 67, 41 | Left by default, centred for one strong demo |
| Headline at 60px | 59 | Kept in the 60–76 range |
| A heading that fades to grey | 55 | Ink fade, on half the headings at most |
| A near-black section | 49 | One night section per page |
| A gradient block | 47 | Left out on purpose |
| Questions that open | 28 | Accordion |
| A comparison table | 18 | Comparison table |
| A gradient button | 14 | Left out on purpose |
| Counting-number code (in 615 pages) | 1 | Added by choice in the stats band, once only |

The study added six card variants, bento grid, newsletter form, media frame, story snapshot and listing rows. It also corrected the pricing cards and the billing switch. The other new components cover common product needs and were designed here.

## Icons and menus
| Seen on clickup.com | In Kataaksh |
|---|---|
| Menu icons are their own drawings: filled white shapes on a soft-cornered 24px tile | Same idea, with 22 shapes drawn here |
| Tile colours are flat. Most match step 9 of Radix Colors, an open palette | Same family. Teal, blue and orange are a little darker, so white clears 3:1 with room to spare |
| Yellow tiles carry a white shape in one menu and a black one in another | Always dark |
| Feature lists use a 44px pastel tile with a coloured shape | Soft tile |
| Plain icons are mostly custom, 16 to 24px. A few pages use Lucide | Lucide throughout |
| A chip is `#f9f9f9`, and `#eeeeee` on hover. It opens into a 330px card | Expandable chip |
| The New badge is mono 12px, `#6647f0` on `#efedfd` | Badge, with our own indigo pair |
| Sign in has grey buttons until it is filled, and placeholders as labels | Auth form keeps the button on, and labels above |

## Inside the product
Looked at while signed in, in the dark theme, at about 1280px wide: overview, list, board, calendar, Gantt, table, task, doc, planner, teams, AI home, search, and the create, workspace, profile, settings and card menus. The light theme was seen in one menu only, and phone sizes not at all, so most of those values are our own.

| Seen | In Kataaksh |
|---|---|
| Loading sweep: 750ms ease-in-out, white at 20% in dark and 60% in light | `k-sheen`, the same |
| The logo fades to 40% and back in 1.6s while the app starts | `k-pulse` |
| Durations 100, 150, 200 and 300ms. 200ms is by far the most used | 200ms for colour, 150ms for things that appear |
| Active rail icon: a 44px round glow in its own colour. Hover: white at 20% | App rail |
| Dark surfaces `#090909`, `#111111`, `#222222`, with a `#2a2a2a` border | Dark surface tokens |
| Shadows in five steps, each with a one-pixel light ring | `--k-shadow-edge` and three steps |
| Scroll areas fade at the edges, driven by the scroll itself | `k-scroll-fade` |
| Row actions replace the count on hover. Card actions sit in the top right corner | Sidebar, Task card |
| Onboarding: 48px pills, ink when picked, a thin progress bar | Onboarding flow, Choice pills |
| The prompt on the AI home page sits in a blue, violet and orange frame | Prompt input, framed |
| A menu in light: 1px edge near `#e4e4e4`, a close dark shadow under it and a wide faint one. In dark: `#191919` on `#111111`, edge `#232323`, and no visible shadow | `--k-shadow-pop` |
| Buttons inside a dark menu use the page colour, so they look sunk | Workspace menu |
| Plans in settings: 12px corners, small toggle, purple button, the current plan stated first | Pricing card, product variant, with our ink button |
| Templates: a window about 1200px wide, a 240px side panel with counts and checkboxes, cards with a star for featured | Template library, Facet list, with drawn covers |
| A side panel's edge thickens on hover and explains Close, Resize and Reset | Resizable panel |
| Labs: cards with a tint fading from one corner | Early access |
| Labs: a moving paint background, with a "Hide effects" button | Left out. If an effect needs an off button, it is too much |
| A toolbar label changes its word every few seconds | Left out. It moves with no reason |
| The upgrade icon gives off sparks in a loop | Left out |

## Where Kataaksh differs on purpose
- Its own name. There is no logo yet.
- Darker status fills and tag text, so labels reach 4.5:1.
- AI is marked by a tile with the letters AI.
- One gradient banner at the end of a page at most, and no gradient buttons. ClickUp uses both freely.
- No small label above every section title. ClickUp's inner pages have one.

## Before you publish
ClickUp's trademark guidelines ask others not to imitate the look and feel of its site or apps. This system is close to that look. Treat it as a private study. For a public product, move the neutrals, gradient and app rail further away, and get legal advice.

Never include ClickUp's name, logos, product screens or copy in Kataaksh output.

## Licences
Plus Jakarta Sans, Inter and Sometype Mono: SIL Open Font License (texts in `assets/fonts/`). Lucide: ISC. Radix Colors: MIT. Torph, Tiptap: MIT. `templates/shadcn-variants.css`: MIT, from shadcn/ui.

## The slider
The pricing page has one, in a savings calculator: a 4px track, a purple fill, and a 20px white thumb with a 3px ring that grows 10% on hover. The size, ring and growth are kept. The fill is ink in the product and our own indigo on the website. No slider was seen inside the product.

## Guest skills
Copied in December 2026 into `vendor/`. All three are MIT. Their licences are beside them.

| Guide | By | Version | Commit | Left out |
|---|---|---|---|---|
| [Stageshow](https://github.com/benjitaylor/skills) | Benji Taylor | 1.1.1 | 299140f | Logos of other companies, most examples, the playground, the filming scripts |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Leonxlnx | 2.5.1 | 952435f | Its automatic check, scripts, assets, photographs, effects |
| [Copywriting](https://github.com/coreyhaines31/marketingskills) | Corey Haines | 2.4.1 | 913b902 | Its test files |

The notice at the top of each main file is ours, and so is the cut in Stageshow's kit that removes the logos.
