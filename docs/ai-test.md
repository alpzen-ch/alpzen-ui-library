# Does the guide help AI tools?

We let two AI models build eight small interfaces, once with [llms.txt](../packages/react-components/llms.txt) in the
prompt and once without. Then TypeScript checked the code in strict mode.

| Model             | Without the guide              | With the guide    |
| ----------------- | ------------------------------ | ----------------- |
| Claude Haiku 5.5  | 2 of 8 compile, 24 type errors | 8 of 8, no errors |
| Claude Sonnet 5.6 | 0 of 8 compile, 45 type errors | 8 of 8, no errors |

The 16 results with the guide also rendered in Chromium without console errors, and axe found no accessibility
problems in their first view.

## What this does not show

- It is a small test: one attempt for each task and model, on December 28, 2026, with models of one provider.
- The models had no tools and one attempt. An AI tool in a project can read the types and correct itself, so it does
  better without the guide than here, but needs more steps.
- Nobody rated the design, and the interfaces were not operated, only shown.

## Prompt

System prompt: "You are a careful frontend developer."

> Write one React component in TypeScript with the library @alpzen/react-components. Import only from react and
> @alpzen/react-components. Export it as App, including the provider. Answer only with the code of one file, without
> explanation.

With the guide, the content of `llms.txt` came before it. The tasks:

1. A settings page with a card. Fields: name (text), email (with validation: must contain an @), language (choice of three), a switch for notifications, and a save button that shows a success message above the page.
2. A table of invoices (customer, status, amount) that can be sorted by customer and by amount. The status is shown as a colored label. Every row has a menu with the actions edit and delete.
3. A button that opens a dialog to create a project, with a name field and a description. The dialog can be cancelled. Creating is only possible with a name, and closes the dialog.
4. A project page with a breadcrumb, a title and tabs for overview, members and activity. The members tab lists people with their picture or initials.
5. A list with a search field and a filter button. The filter button opens a small area next to it with three checkboxes and a choice of the sort order (newest, oldest).
6. An upload view: a button starts a simulated upload, a progress bar shows how far it is, then a success message stays on the page and can be dismissed.
7. A customer card that shows placeholders while the data loads, then the avatar, name, company and a status. Include an error state with a button to try again.
8. An app shell with a switch between light and dark theme, a choice of the density, a header with an icon button that has a tooltip, and a page that uses custom styles based on design tokens.

# Is it faster with the library?

In a second test, Claude Sonnet 5.6 built four pages in a small project, three times each: once only with React and its
own CSS, and once with Alpzen UI and the guide. This time it could read files, run TypeScript and fix its mistakes.

| Average for one page               | Own CSS    | Alpzen UI  | Difference |
| ---------------------------------- | ---------- | ---------- | ---------- |
| Time                               | 70 seconds | 62 seconds | -12%       |
| Lines of code, without empty lines | 556        | 304        | -45%       |
| Different color values in the code | 30         | 2          |            |

Seconds of the three runs for each page:

| Page     | Own CSS     | Alpzen UI  |
| -------- | ----------- | ---------- |
| Settings | 30, 52, 42  | 30, 38, 26 |
| Table    | 85, 71, 122 | 62, 85, 76 |
| Filter   | 74, 43, 79  | 60, 55, 73 |
| Tabs     | 99, 54, 91  | 80, 78, 77 |

All 24 pages compiled, rendered in light and dark without console errors, and axe found nothing in the first view.

- **The time varies a lot.** Alpzen UI was faster in 8 of 12 pairs, equal in one and slower in three. The number of lines
  was lower in all 12.
- **The pages without the library were good too.** They looked finished, but each one different.
- It is one model, with up to four runs at the same time on one computer. Nobody measured how long a person needs to review
  the code.
- In the first round, a third variant used Alpzen UI without the guide. It took 318 seconds for the four pages, against 232
  with the guide and 288 without the library.

The tasks:

1. A settings page with a card. Fields: name (text), email (with validation: must contain an @), language (choice of three), a switch for notifications, and a save button that shows a success message above the page.
2. A table of invoices (customer, status, amount) that can be sorted by customer and by amount. The status is shown as a colored label. Every row has a menu with the actions edit and delete. Deleting asks for confirmation in a dialog.
3. A list of projects with a search field and a filter button. The filter button opens a small area next to it with three checkboxes and a choice of the sort order (newest, oldest).
4. A project page with a breadcrumb, a title and tabs for overview, members and activity. The members tab lists people with their picture or initials. Icon buttons have tooltips.

Each prompt also asked for keyboard and screen reader support, a light and a dark theme with a switch, a finished look, and a
passing type check.
