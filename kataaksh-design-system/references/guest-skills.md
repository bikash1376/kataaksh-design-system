# Guest skills

Three skills by other people live in `vendor/`. They teach things Kataaksh doesn't cover in depth. They advise. **Kataaksh decides.**

## Which one, when
| You are | Open | For |
|---|---|---|
| Showing a product on a page, still or moving | `vendor/stageshow/STAGESHOW.md`, then `references/framing.md` and `craft.md` | What to show, how to crop it, one clear story |
| Animating that product | `vendor/stageshow/references/motion.md` | Beats, loops, where the cursor rests |
| Planning a landing page | `vendor/taste-skill/references/layout-v4.md`, `cards.md`, `diagrams.md` | Rhythm, equal edges, pictures inside cards |
| Writing the words | `vendor/copywriting/COPYWRITING.md` | The argument: who, what, why now |
| Checking the words | `vendor/copywriting/references/ai-tells.md`, `vendor/taste-skill/references/copy-tells.md` | Lines that sound like a machine |

Open the one file you need. Never read all three for one screen.

## The order on a landing page
1. **Copywriting:** name the page's one action. Write every line.
2. **Taste:** decide the sections and how their layouts differ.
3. **Stageshow:** plan the one moving demo. Write its beats in a list first.
4. **Kataaksh:** build it with our tokens and parts.
5. **Check:** `ai-tells.md`, then `checklists/qa.md`.

For a product screen, use Kataaksh alone. Copywriting helps with empty states and errors.

## When they disagree
| Topic | They say | Do this |
|---|---|---|
| Colour and fonts | Taste deals a random palette and font pair. Stageshow brings its own greys and blue | Our tokens. Never deal |
| Main button | Taste varies its shape and style by page | Ink, our radius |
| Photographs | Taste wants photographs on every page | Working product first. Photographs only when the subject is a place, food or people |
| Section height | Taste: exactly one or two screens each | 140px between sections. Height follows the content |
| Moments and effects | Taste deals one or two, with shaders | One moving thing on a page. No shaders, no grain |
| Cards on hover | Taste lifts them 2px | The border darkens. Nothing lifts |
| Small label above a title | Copywriting allows one per feature | One above the hero at most, naming the category |
| Headline | Taste: name the category. Copywriting: name the outcome | The outcome in the headline, the category in the first words of the sentence below |
| Jokes, rhetorical questions | Copywriting allows some | Dry and rare. Questions only in the questions section |
| Grey bars for text | Stageshow uses them around the subject | Only at the cropped edges. Real words wherever the eye lands |
| Window bar with three dots | Stageshow draws one | None. Use the app's own header |
| Buttons, tags, avatars in a demo | Stageshow has its own | Ours, inside its `Stage` |
| Easing | Stageshow's slow curves | Inside a demo only. Real controls keep 200ms |
| Example text | All three use invented people and figures | Only what `FACTS.md` allows |
| Extra files and reports | Taste and Stageshow ask for logs | None |

## Putting a demo on a page
- Import `Stage` from `vendor/stageshow/kit`. It fits the width, stops off screen, and shows a still when motion is reduced.
- Pass our tokens with `tokens={{ "--ss-surface": "var(--k-bg-raise)" }}`, so both themes work.
- 10 to 16 seconds, three to five beats, and hold the result for at least two.
- Add a visible pause button. The kit has none.
- Write a `poster`: the one frame that tells the story. People with reduced motion see only that.
- On a phone use `compact`. It is a second drawing, not a smaller one.
- Describe the demo in one sentence for screen readers and hide the drawing from them.

## Keep them up to date
Take a new copy from the original, then repeat the same cuts: no logos, no automatic checks, no second `SKILL.md`. Versions and licences are in `SOURCES.md`.
