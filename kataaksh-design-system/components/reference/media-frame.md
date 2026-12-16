---
title: "Media frame"
slug: media-frame
group: Marketing
origin: measured
summary: "A video or recording that waits to be played."
related: [split-section, story-snapshot]
---

# Media frame

A video or recording that waits to be played.

## Styles
- 16:9, radius 20, black with one glow at the bottom. White 64px play button, title and length below.

## Usage
### Use
- A product tour, a customer film.
### Not for
- A loop of five seconds: play it without controls, muted.

## Rules
- **Must** Load the video only after the press.
- **Must** Show the length before people press play.
- **Never** Start sound by itself.

## Accessibility
- The button says what will play. Captions are always there.

## Edge cases
| Scenario | Fix |
|---|---|
| Video is blocked | Show the cover with a link |

## API
| Prop | Type | Default |
|---|---|---|
| `src, title, length` | `string` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-3` | #6b6b6b | #939393 |
