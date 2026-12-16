# 10 · Motion

Motion shows cause and effect: you click, the work moves.

## Three tools, one job each
| What happens | Use | Examples |
|---|---|---|
| A part opens, closes, moves, resizes or turns | **Motion** (`motion/react`) | Accordion, side panel, switch, tick, chevron, moving selection, bars |
| A number or a short label changes where it stands | **Torph** by Lochie Axon (`TextMorph` from `torph/react`) | Price, "3 selected", "2 of 5", Copy to Copied, Saving to Saved |
| Only a colour, border or shadow changes on hover or press | **CSS** `transition-colors` | Rows, buttons, links |

Two more things stay in CSS: loops such as a spinner or shimmer, and the open and close of menus, popovers and dialogs. Base UI runs those, because it has to wait for the exit before it removes them.

Wrap the app in `<MotionConfig reducedMotion="user">`.

### Shared helpers
Write these once and use them everywhere. The docs keep them in `src/components/kataaksh/motion.tsx`.
```tsx
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { TextMorph } from "torph/react";

const OUT = [0.22, 1, 0.36, 1] as const;

// A number or short label that changes in place
export const Morph = ({ children }) => <TextMorph duration={350}>{String(children)}</TextMorph>;

// Timing for width, height, left and top
export const useSize = (duration = 0.25) => ({ duration: useReducedMotion() ? 0 : duration, ease: OUT });

// Opens content on its real height
export function Fold({ open, children }) {
  const t = useSize();
  return <AnimatePresence initial={false}>{open && (
    <motion.div transition={t} initial={{ height: 0, opacity: 0, overflow: "hidden" }}
      animate={{ height: "auto", opacity: 1, transitionEnd: { overflow: "visible" } }}
      exit={{ height: 0, opacity: 0, overflow: "hidden" }}>{children}</motion.div>
  )}</AnimatePresence>;
}

// A tab, a view or a step replaces another. Still on first load
export function FloatIn({ id, y = 8, delay = 0, children }) {
  const [first] = useState(id), [moved, setMoved] = useState(false);
  if (!moved && id !== first) setMoved(true);
  return <motion.div key={id} initial={moved ? { opacity: 0, y } : false} animate={{ opacity: 1, y: 0 }}
    transition={{ duration: y > 10 ? 0.35 : 0.25, delay, ease: OUT }}>{children}</motion.div>;
}

// Turns an icon: 180 for a chevron down, 90 for a chevron right, 45 for a plus
export const Turn = ({ on, by = 180, children }) =>
  <motion.span aria-hidden initial={false} animate={{ rotate: on ? by : 0 }} transition={{ duration: 0.25, ease: OUT }}>{children}</motion.span>;
```
`reducedMotion="user"` turns off transforms only. Width, height, left and top still move, so they take their timing from `useSize`.

### Changing tabs
The old content goes at once and the new content floats in. Don't wait for the old part to fade out: that makes every press feel late. Only the content moves. The tabs, the panel and its height stay where they are.

### Using Torph well
- Give it one string: `<Morph>{`${n} selected`}</Morph>`, not a number beside a word. Then the word makes room as the number grows.
- Add `tabular-nums` to numbers, so the digits that stay don't shift.
- Use it for up to about six words. For a sentence or a paragraph, fade.
- Never use it on text being typed, on a value that follows the pointer, or on one that updates many times a second. Set those plainly.
- Never use it on first load. It is for a change someone caused or is waiting for.
- A count that goes up once when it is first seen is Motion's `animate`, not Torph. See **Stats band**.

## Timing
| Change | Duration | Ease |
|---|---|---|
| Hover colour | 200ms | `--k-ease` |
| Menu, popover | 160ms in, 100ms out | `--k-ease-out` |
| Dialog, sheet | 350ms | `--k-ease-out` |
| A number or label that changes in place | 350ms, Torph `TextMorph` | its default |
| A card that changes height | 350ms on `height`, `0` to `auto` | `--k-ease-out` |
| A part that opens or closes on its height or width | 250ms | `--k-ease-out` |
| Content that changes with a tab, on the website | floats up 16px and fades in, 350ms. Words first, the picture 50ms later | `--k-ease-out` |
| Content that changes with a tab or view, in the product | floats up 8px and fades in, 250ms | `--k-ease-out` |
| A chevron or plus that turns | 250ms | `--k-ease-out` |
| A switch thumb | spring, 300ms, bounce .15 | |
| A set that replaces another, like logos | 120ms each way, all together, 80% size, 5px blur, holds 4s | `--k-ease-out` |
| A result counting up | 1.1s, once, when first seen | `--k-ease-out` |
| Section reveal | 600ms, 16px up, once | `--k-ease-out` |
| Status or tick landing | spring, 400ms, bounce .25 | |
| Moving selection | `layoutId` spring, bounce .12 | |

## Signature moments
- **The wipe.** A task row lights from left to right when AI fills a field, then settles.
- **The tick.** Status flips to done: icon pops to 1.15 and back, the label turns grey. No confetti.
- **The shimmer.** Text being generated shimmers. It stops the moment it is finished.

## Where things grow from
| Opens | Direction | Grows from |
|---|---|---|
| Popover, source chip, dropdown menu | Below. Flips above when there is no room | The trigger, through `--transform-origin` |
| Context menu | Right and down | The pointer |
| Slash menu | Above the field | No scaling |
| Sheet | In from the right edge | The edge |
| Bottom sheet | Up from the bottom edge | The edge |
| Dialog | In place | Its own centre |

Never scale a menu from its centre. It should look as if it came out of what was pressed.

## Product demos on a page
Loop 6–10 seconds, pause when off screen, and hold the final state for at least 2 seconds. Show a cursor only if it clicks something.

## Rules
- Animate `transform` and `opacity`. Height is fine for one card, one answer or a short group, never for a list of more than about 20 rows.
- Blur only small things, 5px at most.
- Anything that changes by itself for over five seconds has a pause button.
- The first viewport is readable before any animation runs.
- Nothing bounces on hover. Nothing follows the cursor.
- With reduced motion, show the end state.

## When something leaves
A part that is fading out still takes up space. Whatever arrives beside it starts in the wrong place, then jumps. Choose one:
- **Keep the space.** For bars and messages that come and go, such as the **Bulk action bar**.
- **Put both in the same spot,** one over the other, when one replaces the other.
- **Animate the height to zero** when the content below should move up.
