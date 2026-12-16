---
title: "Newsletter form"
slug: newsletter-form
group: Marketing
origin: measured
summary: "One field for an email address."
related: [contact-form, field, cta-banner]
---

# Newsletter form

One field for an email address.

## Styles
- Title 24–30px, one line, then field and button on one row, 40px high.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **In the text** | Website | Inside or under an article | Title, one line, field and button |
| **Banner** | Website | The end of a blog or a guide | Soft ground, words left, the product tilted on the right and fading out behind the field. Words only on phones |

## Usage
### Use
- Blog, guides, the end of an article.
### Not for
- Pop-ups.

## Rules
- **Must** Say what comes, and how often.
- **Must** Replace the form with what happens next: "Check your inbox to confirm".

## Accessibility
- The field is labelled. The error is linked and read out.

## Edge cases
| Scenario | Fix |
|---|---|
| Already subscribed | Show the same confirmation |

## API
| Prop | Type | Default |
|---|---|---|
| `onSubscribe` | `(email) => Promise` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-blue` | #0091ff | same |
| `--k-red-tx` | #c62a2f | #ff968c |
| `--k-green-bg` | #e9f9ee | rgb(48 164 108 / .2) |
| `--k-green-tx` | #18794e | #5bd68c |
