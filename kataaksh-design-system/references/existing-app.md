# Updating an existing app

Change how the app looks and moves. Everything it does stays the same.

Use this when the folder already holds a working project, such as a CRM, a shop or an admin panel. Work inside that project. Never start a new one, and never rebuild a screen from nothing.

## What may change
| Change freely | Leave as it is | Ask first |
|---|---|---|
| Colours, type, spacing, corners, shadows | Framework, router, build tool, language | Moving or removing something on a screen |
| Icons, hover, focus, dark colours | Data calls, state, stores, hooks, database | Adding a theme switch |
| Motion when things open, move or change | Validation, permissions, feature flags | Replacing a component library |
| Wrappers needed for layout | Routes, links, form field names, ids, test ids | Changing any words people read |
| New libraries for motion, icons and popups | Tests, analytics, translations | Adding Tailwind where there is none |

Where a component spec asks for behaviour the app doesn't have, such as Undo, saved views or sorting, don't build it. Put it in the list of ideas at the end.

## Work in this order
### 1. Look, before touching anything
- Read `package.json`, the README, any agent instructions, the global styles and the shared components.
- Note the framework, how it is styled, the component library, and how dark mode is switched on.
- Check `git status`. If there are unsaved changes, stop and ask. Then work on a new branch.
- Run the checks the app already has: types, lint, tests, build. Write down what fails **before** you start.
- Take a picture of every main screen, with its empty, loading and error states.

### 2. Write down what must survive
For each screen, list what people can do and what can appear:
```
Deals     filter by stage · search · sort by value · open a deal · delete (admins only)
          loading · failed, with Try again · no results · 0 deals
New deal  name is required · value over 0 · the button is off while saving · server error stays in the form
```
This list is the check after every step. If no tests cover it, write a few for the riskiest parts first, against the old design.

### 3. Colours and type
Add the tokens and fonts, and point the app's own variables at them. The whole app changes a little, and nothing can break yet. Run the checks.

### 4. Shared parts
Buttons, inputs, selects, tables, dialogs, menus, badges. Restyle each one where it is, and keep its name and its props, so no screen has to change. Run the checks.

### 5. One screen at a time
Start with the most used. Finish it in light and dark, on phone and desktop, then run the checks and go on. Show the first screen before doing the rest, unless the person said not to stop.

### 6. Motion, last
Add it once the screens are right. It must never delay a press, hold back data, or keep something on the page that the app has removed.

## Restyle, don't replace
Keep on every element you touch:
- `on...` handlers, `ref`, `key`, `name`, `id`, `type`, `value`, `disabled`, `required`, `href`
- `data-*`, `aria-*`, `role`, and the link between a label and its field
- every condition around it: permission checks, loading, error, empty
- the words, and the translation key behind them

Never swap a native control for a custom one without the same name, value, keyboard use and form submission. If a native `select` works, style its box and leave it native.

## Fit the styling it already has
| The app uses | Do this |
|---|---|
| Tailwind v4 | Import the tokens and the theme. Keep its class style |
| Tailwind v3 | Stay on v3. Map the tokens in `tailwind.config` under `theme.extend` |
| CSS, Sass or CSS modules | Import `tokens/tokens.css` and use `var(--k-...)` in its files. Don't add Tailwind |
| shadcn | Map its variables with `templates/shadcn-kataaksh.css`. Keep its own copies of the components |
| MUI, Ant, Chakra, Mantine | Set the values through that library's theme. Don't replace it |
| Vue, Svelte, Angular | Use the tokens and the specs. The React code in the docs is for reference |

Copy `tokens/` and `assets/fonts/` into the app side by side, so the font paths work. Dark colours need the class `dark` on a parent. If the app uses something else, such as `data-theme="dark"`, change the selector in the copied tokens, not the app's switch. If the app has no dark mode, leave dark off.

## New libraries
Allowed when they only affect how things look or move:
| For | React | Elsewhere |
|---|---|---|
| Moving, opening, resizing | `motion` | `motion-v` for Vue, the built-in transitions in Svelte |
| Numbers and labels that change | `torph` | `torph` has Vue and Svelte versions |
| Icons | `lucide-react`, if there is no icon set | that framework's Lucide package |
| Popups, when the app has no library for them | `@base-ui/react` | the framework's usual one |

- Use the package manager the app already uses. Check that the library supports its framework version.
- Don't upgrade what is there, and don't add a second library for a job one already does.
- In Next.js, motion needs a client component. Make it a small one at the edge, so the page stays on the server.
- Say what was added and why.

## After every step
1. Run types, lint, tests and build. Compare with the list from step 1.
2. Go through the step 2 list by hand on the screens you touched.
3. Read the diff. Every changed line should be about looks or motion. Undo any that isn't.
4. Save the step as its own commit if the person wants commits.

**When a test fails,** the restyle is wrong until shown otherwise. Fix the code, not the test. The exception is a test that checks the old look, such as a class name or a picture. Update it, and say so.

**Motion in tests.** Simulated browsers such as jsdom can't run Torph, and it stops the page with `matchMedia` or `getAnimations is not a function`. Put its text through as it is, in the test setup:
```ts
vi.mock("torph/react", () => ({ TextMorph: ({ children }) => children }));
```
In a real browser, Torph keeps a second, hidden copy of its text for screen readers. A browser test that reads the whole element can see the text twice. If the app has tests like that, leave that text plain.

**When something was broken before you came,** leave it and report it.

## Finish
Say, briefly: the screens done, the checks before and after, libraries added, tests changed and why, problems found but not fixed, and ideas that need new behaviour.

## A prompt to start with
> Use the kataaksh-design-system skill to update this app. Follow `references/existing-app.md`. Change only how it looks and moves. Do the first screen and show me before going on.
