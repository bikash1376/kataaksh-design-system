# Product screens

Dense, aligned, quiet. The work is the colour.

## Shell
```
top bar 40   workspace · search · account
rail 48 | sidebar 232 | main: title row 44, view tabs 36, filters 40, content
```
The shell sits on `--k-bg-app`. Rail, sidebar and main are inset 8px, and main has a 12px radius.

## Screens
| Screen | Built from |
|---|---|
| List | view tabs, filter bar, task list |
| Board | view tabs, filter bar, board |
| Task | sheet: title, fields grid, description, subtasks, activity |
| Chat | sidebar of channels, message, prompt input |
| Ask | centred 640px column, message, reasoning, tool call, prompt input |
| Dashboard | stat row, two charts, one table |
| Settings | tabs, fields, 640px column |
| Inbox or review queue | split view, key facts, activity feed, decision card |
| Records or admin | saved views, filter bar, data table, bulk action bar |
| Doc | tree, rich text editor, save status, section nav |
| Automations | rule builder, switch, activity feed |
| Planning | timeline, meter, sortable list |
| Agent run | agent card, step plan, tool call, decision card |
| First setup | stepper, option card, file upload |
| On a phone | bottom bar, bottom sheet, one side of the split view |

## Twelve layouts
Start from one of these. The docs draw each of them.

| Layout | Use it for | Laid out as |
|---|---|---|
| **My work** | What needs me today | title / stats / task list with a 320px column of updates |
| **Filtered list** | Finding and changing many things | saved views / filter bar / data table / pagination |
| **One record** | Everything about one thing | breadcrumb, title, actions / section nav / main 60%, key facts 40% |
| **Approvals** | Reading, then yes or no | waiting or done / list 300px, then the message, its sources, and the buttons at the bottom |
| **Review inbox** | Many small decisions | tabs with counts / decision cards in one column |
| **Pipeline** | Things that move through steps | filters, with list or board / board |
| **Reports** | How it is going | date range / stats / chart / funnel table or table |
| **Long settings** | Many settings on one page | section nav 200px, then groups of fields / publish, showing what changes |
| **Editor and result** | Changing rules and seeing the effect | rule builder, with a 360px live result that stays in view |
| **Setup** | Getting started | stepper / one form, 480px / back and continue |
| **Builder** | Making something from parts | edit or read / parts 240px, then the editor |
| **Sign in** | Getting in | 360px column: email, code, then the workspace if there are several |

**Phone:** one column in the order above. Side columns go below the main part, lists and details become two screens, and the main button stays at the bottom.

## Density
- 14px text, 36px rows, 8px steps. Never scale it up to fill a large monitor; add columns.
- One filled colour area at a time: the status pills. Keep the toolbar grey.

## States to design every time
Loading, empty, no results, error, offline, read only, very long name, 1 item and 1,000 items.
