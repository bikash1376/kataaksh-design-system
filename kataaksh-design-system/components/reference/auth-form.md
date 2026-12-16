---
title: "Auth form"
slug: auth-form
group: Inputs
origin: measured
summary: "Sign in and sign up, on a page of its own."
related: [field, input, code-input, button]
---

# Auth form

Sign in and sign up, on a page of its own.

## Styles
- One 360px column: the brand mark at 44px, title 24px/650, a line that switches between the two, then the form.
- Other ways in come first, at 40px with the provider's icon on the left. Hover: `--k-blue-bg` and a blue-tinted border. Then "or", then the fields.
- `--k-wash-top` fades down 240px from the top edge, in the four glance hues. Nothing else on the page has colour.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **Sign in** | Both | People who have an account | Email, password, single sign-on |
| **Sign up** | Both | New people | Adds a name, and the terms |

## Usage
### Use
- Sign in, sign up.
### Not for
- Anything inside the product, or asking for a reply: use **Field** or **Contact form**.

## Rules
- **Must** Keep labels above the fields. Because a placeholder disappears as soon as people type.
- **Must** Keep the main button on, and say what is missing when it is pressed. Because a grey button does not explain itself.
- **Must** Offer to show the password.
- **Must** Ask for name, email and password at most.
- **Should** Put single sign-on on sign in only.
- **Never** Write "Welcome back!". Say what the page does.

## Accessibility
- Fields have `autocomplete` values. After an error, focus moves to the first wrong field.

## Edge cases
| Scenario | Fix |
|---|---|
| Wrong password | "That email and password don't match", without saying which one |
| Email already has an account | Offer to sign in, with the email filled in |

## API
| Prop | Type | Default |
|---|---|---|
| `mode` | `in \| up` | `in` |
| `onSubmit` | `(values) => Promise` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-wash-top` | radial-gradient(46% 100% at 6% 0%, rgb(252 109 45 / .2), transparent), radial-gradient(46% 100% at 34% 0%, rgb(255 2 240 / .16), transparent), radial-gradient(46% 100% at 64% 0%, rgb(102 71 240 / .18), transparent), radial-gradient(46% 100% at 94% 0%, rgb(0 145 255 / .24), transparent) | radial-gradient(46% 100% at 6% 0%, rgb(252 109 45 / .22), transparent), radial-gradient(46% 100% at 34% 0%, rgb(255 2 240 / .16), transparent), radial-gradient(46% 100% at 64% 0%, rgb(102 71 240 / .3), transparent), radial-gradient(46% 100% at 94% 0%, rgb(0 145 255 / .24), transparent) |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-blue` | #0091ff | same |
| `--k-blue-bg` | #e9f4ff | rgb(0 145 255 / .18) |
| `--k-red-tx` | #c62a2f | #ff968c |
