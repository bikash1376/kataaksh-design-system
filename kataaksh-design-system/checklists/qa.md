# QA checklist

## Glance
- [ ] In one second you can tell what the screen is for and what to press
- [ ] One primary action in view

## Brand
- [ ] Primary button is ink
- [ ] Every colour is a status, a priority, a category or the one glow
- [ ] Status shows colour, shape and word, with the `solid` shade behind white
- [ ] Plus Jakarta Sans for headlines, Inter for everything else
- [ ] The name comes from one place. With no logo yet, the name is set in type and nothing was drawn to stand in for a logo
- [ ] A logo that was supplied is used as it came: not recoloured, stretched or redrawn
- [ ] At most one ring, one wash group, one night section

## Both themes
- [ ] Every screen is checked in light and in dark
- [ ] No fixed white or black, apart from night sections and status labels
- [ ] Borders, focus rings and placeholder text can be seen in dark
- [ ] The page does not flash white when it loads in dark

## Copy
- [ ] h1 is 3–8 words, the sentence is 20 or fewer
- [ ] Every claim is in `FACTS.md`
- [ ] Demo names, dates and counts agree everywhere
- [ ] No banned words from `12-anti-slop.md`

## Layout
- [ ] Content that changes with a tab floats in quickly. It never just appears, and it never waits for the old content to leave
- [ ] Opens, closes, moves, resizes and turns use Motion. Numbers and short labels that change in place use Torph. Hover colour is CSS
- [ ] Nothing jumps when a part closes. Either its space is kept, or its height animates to zero. What replaces it sits in the same spot from the first frame.
- [ ] Checked at 375, 768 and 1440, with no sideways page scroll
- [ ] Cards in a row share width and height
- [ ] Inner corners are tighter than outer ones
- [ ] Headings wrap to three lines at most

## Access
- [ ] Text 4.5:1, large text and icons 3:1
- [ ] Everything works with the keyboard, and focus is visible
- [ ] Icon buttons are labelled
- [ ] Touch targets 44px
- [ ] Reduced motion shows the end state

## States
- [ ] Loading, empty, no results and error exist
- [ ] Long names truncate

## States and effects
- [ ] Everything you can press shows the hand, menu items and labels too
- [ ] Dragging selects no text, and the same move works from the keyboard
- [ ] An automatic accessibility check (axe) finds nothing, in light and dark
- [ ] Hidden actions also appear on keyboard focus, and are always visible on touch
- [ ] Each part uses the variant made for this surface, website or product
- [ ] Only one looping effect and one source of light on the screen
- [ ] Loading keeps the frame and title, and nothing jumps when content arrives
- [ ] Loading, empty, failed and full were each looked at, in light and dark

## Controls and charts
- [ ] Every slider is ours, shows its number, and something visible changes as it moves
- [ ] Side panels dragged to their narrowest: no label wraps, nothing is cut
- [ ] Cover the title of each chart. Can a stranger say what every mark means from the key alone?

## Landing pages and demos
- [ ] `vendor/copywriting/references/ai-tells.md` read against every line
- [ ] The demo has three to five beats, a pause button, and a still that tells the story
- [ ] The demo has its own phone drawing

## When the app already existed
- [ ] Same framework, routes, words and data calls as before
- [ ] Types, lint, tests and build give the same result as before, or better
- [ ] No test was edited to make it pass, unless it checked the old look, and that was said
- [ ] Everything on the list of what must survive was tried by hand, including the empty, loading, error and no-permission states
- [ ] The diff holds only looks and motion
