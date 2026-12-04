# Expense Tracker (HTML, CSS, JavaScript)

A small page to record income and expenses. It shows the total income, total expenses and the balance. Entries are saved in the browser with `localStorage`, so they are still there after a refresh (on the same browser and device only).

No frameworks and no build step. It is a learning project.

## How to run
Open `index.html` in a browser.

## Run the tests
`node test.js` (needs Node.js). The tests cover the totals, the input validation and removing an entry.

## Files
- `tracker.js`: the logic (totals, validation, remove)
- `app.js`: the page code (form, list, saving)
- `index.html`, `style.css`: the page

## What I practiced
- Keeping logic separate from DOM code so it can be tested
- Form handling with `preventDefault`
- Arrays: `filter`, `forEach`
- `localStorage` with `JSON.stringify` and `JSON.parse`

## Limits
No edit option, no categories, no charts, and data stays only in one browser.
