---
title: "Chat panel"
slug: chat-panel
group: AI
origin: derived
summary: "The conversation, docked beside the work."
related: [prompt-input, message, resizable-panel]
---

# Chat panel

The conversation, docked beside the work.

## Styles
- 380px wide, full height, hairline on the left. Header 44px: tabs on the left, New chat and Close on the right.
- Two tabs: Chat, and Updates with a count of what is new.
- Scrolled up, a round 32px button sits over the list: "Latest", or "2 new" when something arrived.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **Docked** | Product | 1280px and up | Beside the page, and people can resize it |
| **Over the page** | Product | 768 to 1279px | Same panel, pop shadow |
| **Bottom sheet** | Product | Phones | Full width, with a grab bar |

## Usage
### Use
- Asking about the page you are on.
### Not for
- A long piece of work with AI: use the Ask page.

## Rules
- **Must** Follow new messages only when the list is already at the end. Because nobody should lose the line they were reading.
- **Must** Empty: two or three questions that fit this page.

## Accessibility
- The list is a `log`, and the keyboard can scroll it. Tabs move with the arrow keys.

## Edge cases
| Scenario | Fix |
|---|---|
| AI is unavailable | Say so in one line, keep the old messages, and offer links to the same answers |

## API
| Prop | Type | Default |
|---|---|---|
| `tab` | `chat \| updates` | `chat` |
| `messages` | `Message[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
| `--k-count` | #cc2468 | same |
