# Web pages

A landing page makes one claim, then shows the product proving it.

## Default order
1. **Navbar.** Five links or fewer, one primary.
2. **Hero.** Left-aligned copy, product frame below at content width.
3. **The problem or the change.** One centred claim with one visual.
4. **App grid.** Breadth, once.
5. **Two to four feature cards.** Depth, each with working UI.
6. **AI section.** The one place for a night stage, if AI is part of the story.
7. **CTA banner.** The hero's action again.
8. **Footer.**

Leave out logo bars, stats and testimonials until `FACTS.md` has real ones. Use the night surface once: for AI or for the CTA, not both.

## Choosing the hero
| Hero | Use for |
|---|---|
| Copy left, full-width product frame below (default) | Home, main product |
| Copy centred, one component below | One feature with a strong demo |
| Copy left, one cropped panel right | Team and comparison pages. Stacks under 1024px |
| h1 and a working prompt input | AI pages |
| h1 and one line, no visual | Pricing, integrations, docs |

Four elements at most: announcement pill, h1, one sentence, one or two buttons. No cards, logos or stats floating beside the headline.

## Recipes by page
| Page | Sections, in order |
|---|---|
| **Home** | Hero, change, app grid, feature cards, AI, CTA banner |
| **Feature** | Hero, before and after, split section ×2–3, icon list, CTA banner |
| **Team or use case** | Split hero, showcase tabs, split section ×2, steps, CTA banner |
| **Pricing** | Plain h1, pricing cards, comparison table, accordion, CTA banner |
| **Comparison** | Split hero, comparison table, split section ×2, steps for moving, accordion |
| **Feature index** | Plain h1, search, section nav, icon list |
| **Customer story** | Split hero, story snapshot, 680px column, testimonial, three article cards |
| **Events or webinars** | Split hero with the next one, listing rows, article cards for replays |
| **Careers** | Media frame, 680px column, icon list, listing rows, accordion |
| **AI feature** | Night hero with a prompt input, bento grid, steps, accordion |
| **Download** | Centred h1, product frame, listing rows |
| **Integrations** | Centred h1, integration list, code block for the API |
| **Contact** | Two columns: one claim, contact form |
| **Blog** | Newsletter form beside one lead article, article cards |
| **Templates** | Plain h1, search, category cards, template cards |
| **Article** | 680px column, contents on the right |
| **Sign in, sign up** | Auth form alone on the page, with the wash along the top edge. No navbar, no footer |
| **Not found** | Empty state with search and a way home |

## Every section has a component
| You need | Use |
|---|---|
| Opening claim | Hero (see above), announcement pill |
| Breadth | App grid, icon list |
| Depth | Split section, bento grid, feature card |
| A film | Media frame |
| Dates or jobs | Listing rows |
| Staying in touch | Newsletter form |
| Several audiences | Showcase tabs |
| The change | Before and after |
| An order | Steps |
| Price | Pricing card, comparison table |
| Proof | Logo bar, testimonial, story snapshot, stats band (only with real facts) |
| Doubts | Accordion |
| Reading | Resource card. Six card variants are in **Card** |
| Contact | Contact form |
| The last ask | CTA banner. Five layouts and four grounds are in its spec |

## Per breakpoint
| | 375 | 768 | 1440 |
|---|---|---|---|
| H1 | 36–40 | 48 | 60–76 |
| CTA pair | side by side if it fits, else stacked | row | row |
| Product frame | one panel, cropped right | two panels | full |
| App grid | 2 columns | 4 | 8 with faded edges |
| Feature cards | 1 | 2 | 2–3 |

## Rules
- The product frame is coded, not a screenshot.
- No two neighbouring sections share a layout.
- The first viewport shows the headline, the button and the top of the product.
