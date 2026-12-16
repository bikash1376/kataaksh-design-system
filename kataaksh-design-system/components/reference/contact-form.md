---
title: "Contact form"
slug: contact-form
group: Marketing
origin: measured
summary: "Asks for a reply, with as few fields as possible."
related: [field, input]
---

# Contact form

Asks for a reply, with as few fields as possible.

## Styles
- `--k-bg-soft` panel, radius 20, 32px padding. Fields 40px, 16px gaps, full-width primary button.

## Usage
### Use
- Contact, demo request, waitlist.
### Not for
- Sign up: ask for an email only.

## Rules
- **Must** Ask for four fields or fewer.
- **Must** Say what happens next: "We reply within a day", if that is true.
- **Should** After sending, swap the form for a confirmation in the same place.
- **Never** Clear the form when there is an error.

## Accessibility
- On submit with errors, focus moves to the first one.

## Edge cases
| Scenario | Fix |
|---|---|
| Server error | Keep everything typed and show an **Alert** |

## API
| Prop | Type | Default |
|---|---|---|
| `onSubmit` | `(values) => Promise` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-r-panel` | 20px | same |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
