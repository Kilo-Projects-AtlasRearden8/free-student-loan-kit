# Free Student Loan Kit

A fillable, printable, account-free kit for federal student-loan borrowers. Keep your own payment records, compare repayment plans, track forgiveness and recertification forms, and mark your payment calendar — no sign-in, nothing saved online, works offline in any browser.

Published by **Asdale Dynamics, LLC**. Education only, not financial advice.

## What this is for

Student-loan paperwork is easy to ignore until it isn't. Servicer letters pile up, deadlines sneak past, and servicers sometimes miscount the payments that count toward forgiveness. This kit gives you one place to write down what you paid, what you owe, what forms you sent, and when each payment is due. Print it, file it, and you always have your own record if a servicer's count doesn't match yours.

It is built for borrowers who want something simple, private, and paper-friendly — especially public-service and healthcare workers tracking progress toward Public Service Loan Forgiveness.

## What's inside

| File | What it does |
|------|--------------|
| `kit/loan-log.html` | Log every payment: date, amount, principal, interest, balance, confirmation number |
| `kit/repayment-plan-comparison.html` | Compare Standard, Graduated, Extended, SAVE, PAYE, and IBR side by side |
| `kit/forgiveness-form-tracker.html` | Track PSLF forms, IDR recertification, and servicer responses |
| `kit/payment-calendar.html` | Mark each month's due date and check off payments |
| `kit/styles.css` | Shared print-friendly styles |
| `kit/*.md` | Step-by-step how-to guides for each page |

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

Each page is designed to fit on one sheet of paper. No account, no sign-in, nothing is saved online — your data stays on your device.

Run the automated checks:

```bash
npm test
```

## How to use the kit, step by step

1. **Record your payments.** Open `kit/loan-log.html`. Add a row each time you make a payment: date, amount, how much went to principal versus interest, your balance after the payment, and the confirmation number. Keep this updated so you have your own record if a servicer miscounts.

2. **Confirm your plan.** Open `kit/repayment-plan-comparison.html`. Review Standard, Graduated, Extended, SAVE, PAYE, and IBR, then write down your own numbers (balance, interest rate, family size, income) and your estimated payment for each plan. Use StudentAid.gov's Loan Simulator for official estimates.

3. **Mark due dates.** Open `kit/payment-calendar.html`. Enter your monthly due date and amount for each month, then check the box when the payment posts. Missed or late payments can interrupt qualifying-payment counts for forgiveness programs.

4. **Track your forms.** Open `kit/forgiveness-form-tracker.html`. Log each PSLF form, income-driven recertification, or discharge application you send — date sent, how you sent it, confirmation number, and status. Income-driven plans require annual recertification; missing a deadline can raise your payment.

Print each page monthly or quarterly and file it with your loan paperwork. The Markdown guides in `kit/` walk through each page with examples and print tips. All links between guides and pages are local and work offline.

## Education-only disclaimer

This kit is published by Asdale Dynamics, LLC as education only. It is not financial advice, and it is not a substitute for your loan servicer, StudentAid.gov, or a qualified professional. Your servicer's records are the official record of your loan. If your records and your servicer disagree, contact your servicer with your documentation.

Forgiveness rules, deadlines, and eligibility are set by the federal government and your servicer and can change. Confirm current requirements at https://studentaid.gov before submitting anything.

## Credit

Free Student Loan Kit — Credit: Asdale Dynamics, LLC. Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed October 2026).

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See LICENSE.
