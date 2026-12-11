# STATUS — Free Student Loan Kit

## What was built

A fillable, printable, account-free kit for federal student-loan borrowers, published by Asdale Dynamics, LLC. Education only, not financial advice.

Files:
- `idea.md` — product decision record (VERDICT: BUILD)
- `kit/loan-log.html` + `kit/loan-log.md` — payment log with principal/interest/balance tracking and totals
- `kit/repayment-plan-comparison.html` + `kit/repayment-plan-comparison.md` — Standard, Graduated, Extended, SAVE, PAYE, IBR comparison plus a personal-numbers worksheet
- `kit/forgiveness-form-tracker.html` + `kit/forgiveness-form-tracker.md` — PSLF form, IDR recertification, and discharge-application tracker with annual reminders
- `kit/payment-calendar.html` + `kit/payment-calendar.md` — 12-month payment due-date calendar with check-off boxes and quarterly check-ins
- `kit/styles.css` — shared print-friendly styles (@media print hides controls, keeps form fields fillable on paper)
- `README.md` — usage instructions with copy-paste commands, contents, step-by-step guide, disclaimer, credit
- `LICENSE` — MIT, Copyright (c) 2026 Asdale Dynamics, LLC
- `package.json` — test script (`npm test`)
- `tests/kit.test.js` — automated offline tests
- `STATUS.md` — this file

## How to run it

Open any page in a browser (Chrome, Edge, Firefox, Safari), fill it in, and print:

```bash
# macOS
open kit/loan-log.html

# Linux
xdg-open kit/loan-log.html

# Windows
start kit/loan-log.html
```

Print: Ctrl+P (Windows/Linux) or Command+P (Mac). No account, no sign-in, nothing saved online.

Run the automated checks:

```bash
npm test
```

## Verification results

`npm test` (node --test): 13 tests, 13 pass, 0 fail.

- All four HTML pages, stylesheet, markdown guides, README, LICENSE, and package.json exist
- Every HTML page has a title, Asdale Dynamics, LLC credit, education-only disclaimer, form, and inputs
- Every HTML page is a complete document (<!DOCTYPE html>, closing </html>)
- Four markdown guides contain 3000+ words combined (each 600–957 words)
- Every local link in the guides resolves to an existing file
- README has a Usage section with copy-paste commands and credits Asdale Dynamics, LLC
- LICENSE contains the exact copyright line: Copyright (c) 2026 Asdale Dynamics, LLC
- README, STATUS, and all markdown guides are free of stubs, open items, and filler content

All pages open locally and the Print button calls `window.print()`. No build step, no dependencies, no network required.

## Known gaps

- Payment amounts are estimated by hand using StudentAid.gov's Loan Simulator; the kit does not calculate payments automatically.
- No data persistence: closing the tab clears entries. Print or save as PDF to keep records.
- Print layout verified structurally (styles present, @media print rules), not visually in every browser.
- Forgiveness rules change; users must confirm current requirements at StudentAid.gov.
- No CI/CD workflows (none added by design).
- Word counts above 3000 across the four guides combined, not per guide.

## Scope note

The kit deliberately covers exactly the four requested tools (loan log, repayment-plan comparison, forgiveness-form tracker, payment calendar) plus a shared stylesheet and guides. No servicer-letter tracker or payment calculator was added, to keep scope small and finishable.
