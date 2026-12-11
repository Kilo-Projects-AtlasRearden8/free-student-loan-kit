# Free Student Loan Kit

A fillable, printable, account-free kit for federal student-loan borrowers. Keep your own payment records, compare repayment plans, track forgiveness and recertification forms, and mark your payment calendar — no sign-in, nothing saved online, works offline in any browser.

Published by **Asdale Dynamics, LLC**. Education only, not financial advice.

## Contents

| File | Purpose |
|------|---------|
| `kit/loan-log.html` | Log every payment: date, amount, principal, interest, balance, confirmation number |
| `kit/repayment-plan-comparison.html` | Compare Standard, Graduated, Extended, SAVE, PAYE, and IBR side by side |
| `kit/forgiveness-form-tracker.html` | Track PSLF forms, IDR recertification, and responses |
| `kit/payment-calendar.html` | Mark due dates and check off payments by month |
| `kit/styles.css` | Shared print-friendly styles |
| `kit/*.md` | How-to guides for each page |

## Usage

Open any page in your browser, fill it in, and print it:

```bash
# macOS
open kit/loan-log.html

# Linux
xdg-open kit/loan-log.html

# Windows
start kit/loan-log.html
```

Then print with your browser's Print command:

```bash
# In the browser: Ctrl+P (Windows/Linux) or Command+P (Mac)
```

Each page fits on one sheet of paper. No account, no sign-in, nothing is saved online — your data stays on your device.

Run the automated checks:

```bash
npm test
```

## How to use the kit

Start with the loan log to record payments as you make them. Use the repayment-plan comparison to confirm which plan you are on and what your monthly amount is, then enter due dates in the payment calendar. Track PSLF forms and annual income recertification in the forgiveness-form tracker. Print each page monthly or quarterly and file it with your loan paperwork.

The Markdown guides in `kit/` walk through each page with examples and print tips. Links between guides and HTML pages are local and work offline.

## Education-only disclaimer

This kit is published by Asdale Dynamics, LLC as education only. It is not financial advice, and it is not a substitute for your loan servicer, StudentAid.gov, or a qualified professional. Your servicer's records are the official record of your loan. If your records and your servicer disagree, contact your servicer with your documentation.

Forgiveness rules, deadlines, and eligibility are set by the federal government and your servicer and can change. Confirm current requirements at https://studentaid.gov before submitting anything.

## Credit

Free Student Loan Kit — Credit: Asdale Dynamics, LLC. Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed October 2026).

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See LICENSE.
