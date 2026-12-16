# 05 · Radius, elevation and surfaces

Corners grow with the object; shadows stay almost invisible.

## Radius follows size
| Radius | Object |
|---|---|
| 4 | inline status, mono label |
| 6 | tag, status pill |
| 8 | compact button, input, menu row |
| 12 | card, popover |
| 15 | 52px CTA |
| 20 | product frame, dialog |
| 35 | full-width stage |
| full | filter chip, search, avatar |

**Nested corners:** inner radius = outer radius minus the gap. A 12px card with 4px padding holds 8px rows.

## Borders
- One hairline: `--k-line`. Between rows, the softer `--k-line-soft`.
- Inputs use `--k-line-strong` so they read as editable.
- Selection is a fill (`--k-bg-select`), not a coloured border.

## Elevation
Five levels: edge, raise, card, pop, frame. Shadows are tinted blue-black, never neutral grey. Anything that floats (menu, popover) also gets a 1px ring so it holds its edge on white.

## Surfaces
Canvas white → sidebar `#f9f9f9` → selected `#eaeaea`. Night is for the app rail and at most one section per page.
