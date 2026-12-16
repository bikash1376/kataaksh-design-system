# 03 · Typography

Plus Jakarta Sans speaks, Inter works, Sometype Mono labels.

## Families
| Family | Job | Weights |
|---|---|---|
| **Plus Jakarta Sans** | Headlines, card titles on marketing pages | 650, 700 |
| **Inter** | Body, buttons, the whole product UI | 400, 500, 600, 650 |
| **Sometype Mono** | Short labels, keys, metadata on night surfaces | 500 |

All three are open source (SIL OFL) and ship as variable fonts in `assets/fonts/`.

## Scale
| Role | Size | Weight | Line | Tracking |
|---|---|---|---|---|
| Hero | 40 → 76 | 700 | 1.05 | -0.04em |
| H1 | 36 → 60 | 700 | 1.1 | -0.035em |
| H2 | 30 → 48 | 650 | 1.2 | -0.035em |
| H3 | 26 | 650 | 1.25 | -0.035em |
| Lead | 18 → 22 | 400 | 1.3 | -0.022em |
| Body | 16 | 400 | 1.5 | -0.01em |
| UI | 14 | 400–500 | 20px | -0.01em |
| Meta | 13 | 400 | 18px | -0.01em |
| Micro | 11 | 600 caps | 16px | 0.02em |

## The ink fade
Display headings may run from `#202020` to grey, left to right (`k-fade`). It is the one permitted gradient on text besides AI text. Use it on at most half the headings of a page, and never under 30px.

## Rules
- Sentence case everywhere. Capitals are for mono labels and status pills.
- Tight tracking belongs to display sizes. Never tighten body copy past -0.02em.
- Numbers that line up in columns use `font-variant-numeric: tabular-nums`.
- Inputs are 16px on mobile so iOS does not zoom.
