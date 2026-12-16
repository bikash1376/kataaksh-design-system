# 15 · States and effects

How things answer when you point, press, wait and scroll. Every rule here works in light and dark.

## Which effect, and when
| Moment | Effect | Class | Speed |
|---|---|---|---|
| Content is coming, and you know its shape | Sweep | `k-sheen` | 750ms, loops |
| The app is starting, with no shape to show | Pulse on the brand mark | `k-pulse` | 1.6s, loops |
| One short line of text while something is being set up | Text sweep | `k-text-sheen` | 1.6s, loops |
| AI is writing | AI text | `k-ai-text k-shimmer` | 1.6s, loops |
| A button is working | Spinner in the button | `loading` | 800ms, loops |
| You know how much is left | **Progress** | | 350ms a step |
| You are here, on a night surface | Glow | `k-glow` | 200ms, once |
| You are talking to the AI | Gradient ring | `k-ring-glance` | none |
| Sign in, onboarding, AI home | Wash on the top edge | `--k-wash-top` | none |

### Limits
- One looping effect on the screen at a time. A grid of skeletons counts as one.
- One source of light for each screen: a glow, a ring or a wash.
- An effect stops as soon as its reason is gone.
- Nothing loops for decoration.

### Tuning
Set a variable on the element or any parent. Stay inside the range.
| Variable | Default | Range |
|---|---|---|
| `--sheen-speed` | 750ms | 600 to 1600ms |
| `--sheen-strength` | 60% | 30 to 90% |
| `--pulse-speed` | 1600ms | 1200 to 2400ms |
| `--pulse-low` | .4 | .3 to .7 |
| `--glow` | the product's own colour | any `--k-app-*` at 50 to 80% |

Slow the sweep down for large areas: 750ms for rows and cards, 1.1s for a full-width bar.

## Cursor
| Cursor | On |
|---|---|
| `pointer` | **Everything you can press:** buttons, links, tabs, menu items, options, switches, checkboxes and their labels, cards that open something |
| `grab`, then `grabbing` | Handles and cards you can drag |
| `col-resize` | Column and panel edges |
| `text` | Fields and text you can edit |
| `not-allowed` | Disabled controls |
| default | Everything else. If it shows the arrow, pressing it does nothing |

`templates/shadcn-kataaksh.css` sets this for real controls. Two traps:
- shadcn menus and selects ship with `cursor-default` in the class list, which wins. Replace it with `cursor-pointer`.
- A pressable card needs a real `button` or `a`, not a `div` with a click handler.

## Dragging
- **No text is selected.** `[draggable]` and resize lines have `user-select: none`. While a pointer drag runs, put `data-dragging` on `body`, so nothing anywhere gets selected.
- The cursor stays `grabbing` or `col-resize` until the button is let go, wherever the pointer is.
- The thing sticks to the pointer. What makes room for it moves with a spring.
- Show where it will land: a dashed space or a line.
- Escape puts it back.
- Everything that can be dragged can also be moved with the keyboard, and the new place is read out.
- Text people may want to copy is not itself a handle. Use a grip beside it.

## For everyone
| Rule | How |
|---|---|
| Keyboard | Everything works without a mouse, in the order it appears. A panel that opens takes focus and gives it back |
| Names | Every icon button, field and picture that says something has a name. A name starts with the words on the screen |
| Contrast | Text 4.5:1, large text and icons 3:1, in both themes |
| Colour | Never the only sign. Status has a shape and a word as well |
| Size | 24px at least, 44px on touch |
| Messages | Results, errors and moves are read out, politely unless it is an error |
| Structure | One `h1`, headings in order, real lists, buttons and tables |
| Zoom | Works at 200% and at 320px wide, with no sideways scroll |

## Hover, press and focus
| Part | Hover | Pressed or on |
|---|---|---|
| Row, menu item | `--k-bg-mute` | `--k-bg-select` |
| Card with no border | `--k-bg-hover` behind the whole card | |
| Card that opens or moves | Border to `--k-line-strong` | Pop shadow and 2 degree tilt while dragged |
| Picture card | Border, and `--k-shadow-card` | n/a |
| Pill in a toolbar | `--k-bg-mute`, text to ink | Indigo tint |
| Rail icon | Faint white glow | Own colour glow, white icon |
| Text link | Underline | n/a |

- Colour takes 200ms. Anything that appears takes 150ms.
- Hidden actions come in on hover **and** on keyboard focus. On touch they are always visible.
- They take the place of something quiet, like a count, so the row keeps its width.
- Nothing moves or grows on hover.
- Focus is a 2px blue outline, 2px away. Never remove it.

## Icons that move
- **Arrow in a row:** turns 90 degrees when the row opens, 200ms.
- **Plus on a chip:** turns 45 degrees into a cross.
- **Refresh:** spins only while updating.
- **Tick:** pops in once, with a spring.
- Everything else holds still.

## Borders and shadows
| Level | Light | Dark |
|---|---|---|
| On the page | 1px `--k-line` | 1px `--k-line` |
| Raised card | Soft border and `--k-shadow-raise` | Lighter surface and soft border. The shadow hardly shows |
| Menu, panel | `--k-shadow-pop`: a 1px edge, a close shadow and a far one | A raised surface with a faint light edge. The shadow is nearly invisible |
| Button inside a menu | White, 1px `--k-line` | Sinks to the page colour, `--k-bg`, 1px `--k-line` |
| The button that opened it | `--k-bg-select` while open | Same |

In dark, height comes from a lighter surface: `--k-bg-app`, then `--k-bg`, then `--k-bg-raise`. Use a border or a strong shadow, not both.

## What moves when you scroll
| Area | Behaviour |
|---|---|
| Top bar, rail, view tabs, toolbar | Stay |
| Sidebar | Its title and Create button stay. The list scrolls by itself |
| List, board, dashboard | Scroll inside their own area |
| Table | The header row and the name column stay |
| Board column | Its title stays. Cards scroll under it |
| Panel beside a view | Scrolls by itself |

- Scrollbars are a 4px grey thumb with no track and no arrows, in both themes. The template sets this for everything. Never leave the system one.
- A single line of text never gets its own scrollbar. Wrap it, shorten it, or leave it out.
- A scroll area fades at an edge only while there is more past it: `k-scroll-fade`.
- The page behind an open dialog doesn't scroll.
- Going back returns to the same place.

## Screen sizes
| Width | Product | Website |
|---|---|---|
| From 1280px | Rail, sidebar, content and side panel | Full layout |
| 1024 to 1279px | The side panel lies over the content | Full layout |
| 768 to 1023px | The sidebar opens as a drawer | Two columns |
| Under 768px | Bottom bar, one column, full-screen sheets | One column, 44px targets |

Parts respond to their container, not the window, so a card works in a sidebar too.

## Less motion
With `prefers-reduced-motion`: sweeps and pulses hold still, slides become fades, springs land at once. Nothing is lost, because text always says the state.
