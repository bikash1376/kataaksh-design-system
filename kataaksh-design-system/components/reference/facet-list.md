---
title: "Facet list"
slug: facet-list
group: Selection
origin: measured
summary: "Groups of checkboxes that narrow results, with counts."
related: [filter-bar, checkbox, template-library]
---

# Facet list

Groups of checkboxes that narrow results, with counts.

## Styles
- A 13px label for each group, then 32px rows: checkbox, name, count at the right in `--k-ink-3`.
- Hover: `--k-bg-mute`, radius 8. Nothing left to find: muted, with a 0.

## Usage
### Use
- Browsing a library, a search page, a directory.
### Not for
- Filtering tasks: use **Filter bar**.

## Rules
- **Must** Results change at once. No Apply button, except on a phone.
- **Must** Choices in one group add up. Groups narrow each other.
- **Must** Counts say what people would get by ticking it.
- **Should** Show six choices a group, then "Show all".
- **Never** Hide a choice because its count is 0. Because the list would jump.

## Accessibility
- Each group is a `fieldset` with a `legend`. The whole row is the label.

## Edge cases
| Scenario | Fix |
|---|---|
| Ticked, then its count falls to 0 | It stays ticked and can be cleared |

## API
| Prop | Type | Default |
|---|---|---|
| `facets` | `{ name, options: { value, count }[] }[]` | `required` |
| `picked` | `string[]` | `required` |
| `onChange` | `(picked) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-ink-3` | #6b6b6b | #939393 |
| `--k-r-control` | 8px | same |
