# Decision guide

Prompts are short. This file picks the variant. The first matching row wins; on a tie, take the quieter option.

## 0. Which surface?
Website or product? Decide this first. Sizes, corners and motion all follow from it (`foundations/16-website-and-product.md`), and so does the variant.

## 1. Which label?
| You are showing | Use |
|---|---|
| Where a task stands | **Status pill** (solid, capitals) |
| How soon it matters | **Priority flag** |
| A category, team or topic | **Tag** (tint) |
| A count of unread things | **Badge** |
| A field AI fills in | **AI badge** |
| News above a headline | **Announcement pill** |
| A label above a section title | Nothing |

## 2. Which button?
| Situation | Button |
|---|---|
| The one main action | primary |
| The second action beside it | secondary |
| Toolbar or dialog cancel | outline |
| In a row or panel | ghost |
| Confirming a deletion | danger |
| Hero and CTA banner | xl |

## 3. Which view?
| The question | View |
|---|---|
| What do I do next? | **Task list**, grouped by status |
| What is stuck? | **Board** |
| What overlaps? | **Timeline** for days, **Schedule** for hours |
| Will it be enough? | **Change bar** |
| How much, how many? | **Stat** or **Chart** |
| Comparing records that are not tasks | **Table** |

### Which way to set a value?
| The value | Use |
|---|---|
| On or off | **Switch** |
| One of two to four words | **Segmented control** |
| A rough amount with a visible effect | **Slider**, sm in the product, lg on the website |
| Between two amounts | **Slider** with two thumbs, or **Range input** to type |
| An exact number | **Input** |

## 4. Which overlay?
| Need | Use |
|---|---|
| A name for an icon | Tooltip |
| Pick a value | Select, Combobox or Popover |
| Pick an action | Dropdown menu |
| Read or edit a task | Sheet |
| One decision that blocks everything | Dialog |
| Confirm something worked | Toast |
| A tip about this page | Page notice |
| Set up a new workspace | Onboarding flow, then Setup checklist |
| Choose by picture | Gallery picker. From a dozen up, with sources and filters: Template library |
| Edit the fields of one thing | Property list |
| Settings that come from a description | Generated form |
| Delete something Undo can bring back | Do it, then a toast with Undo |
| Delete something many people use | Risky action |
| Check an answer before acting on it | Source panel |

## 5. Colour and light
| Place | Treatment |
|---|---|
| Page hero | Plain white. The product frame brings the colour |
| Feature cards in a set | One wash each, all different |
| Final CTA | Night stage with one bottom glow. Home page or campaign: the glance ground. Demo: ink. Small ask: soft |
| App rail | Night, glow on the active item |
| Text being written by AI | `k-ai-text` + `k-shimmer` |
| Content loading | `k-sheen`, in the shape of what is coming |
| The app starting | The brand mark with `k-pulse` |
| Sign in, onboarding, AI home | `--k-wash-top` along the top edge |
| Everything else | White, no gradient |

## 6. Page defaults
| Question | Answer |
|---|---|
| Sections on a landing page | 5–7 |
| Hero alignment | Left, product frame below |
| Other sections | Centred title, then content |
| Ink fade | At most half the headings |
| Dark mode | Yes. Follow the device, and remember a choice. See `foundations/02-color.md` |
| Which icon | Something you do: Lucide. Something you open: app icon. A state: work icon |
| Which card | Link in the product, article for reading, template for a gallery, action for an index, agent for AI, category for a way in |
| Proof numbers | Stats band counts up once, only with real results |
