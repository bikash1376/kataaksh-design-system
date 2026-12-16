---
title: "Theme toggle"
slug: theme-toggle
group: Navigation
origin: derived
summary: "Switches between light and dark."
related: [switch, navbar]
---

# Theme toggle

Switches between light and dark.

## Styles
- 60 by 32 track with a sliding thumb that holds a sun or a moon. An icon button is enough in a top bar.

## Usage
### Use
- App header, settings, docs.
### Not for
- A campaign page with its own look.

## Rules
- **Must** Follow the device until the person chooses. Then remember it.
- **Must** Set the class before the page is drawn. Because otherwise it flashes white.
- **Should** In settings, offer three: Light, Dark, Same as device.

## Accessibility
- A switch named "Dark theme".

## Edge cases
| Scenario | Fix |
|---|---|
| Storage is blocked | Follow the device |

## API
| Prop | Type | Default |
|---|---|---|
| `value` | `light \| dark \| system` | `system` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-thumb` | #ffffff | #3a3a3a |
| `--k-shadow-raise` | 0 1px 2px rgb(13 21 48 / .05), 0 0 0 1px rgb(0 0 0 / .06) | 0 1px 2px rgb(0 0 0 / .4), 0 0 0 1px rgb(255 255 255 / .08) |
