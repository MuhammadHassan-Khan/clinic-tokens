
# plan.md: HOW we will build it

## Files

- index.html: Main page structure, booking form, token list, and action buttons.
- style.css: Page design, layout, buttons, forms, and token status colors.
- ui.js: Buttons, messages, rendering the token list, and saving/loading data with localStorage.
- logic.js: The rules only. It must not touch the page or localStorage.
- tests.html / test-tool.js / tests.js: The given tests. Never change them.

Script order in index.html: logic.js first, then ui.js (plain script tags, no type="module").

## Data

Store all tokens as an array of objects in localStorage.

Example:

[
  {
    "token": 1,
    "name": "Ali",
    "phone": "03001234567",
    "status": "waiting"
  },
  {
    "token": 2,
    "name": "Ahmed",
    "phone": "03009876543",
    "status": "called"
  },
  {
    "token": 3,
    "name": "Sara",
    "phone": "03001112222",
    "status": "cancelled"
  }
]

- token: Unique token number, starting at 1 and increasing by 1. Cancelled numbers are never reused.
- name: Patient's name.
- phone: Patient's phone number as typed.
- status: waiting, called, or cancelled.

The saved data also keeps the next token number, so a cancelled number is never handed out again.
Only ui.js reads and writes localStorage; it passes the saved tokens into createClinic({ limit, tokens }).

## Functions

### logic.js (these exact names are required by tests.js)

- createClinic({ limit, tokens }): both optional. Normal limit is 20, tokens is the saved data. Returns an object with the functions below.
- book({ name, phone }): returns { ok: true, token: 1 } or { ok: false, error: "clear message" }. Checks name and phone are present, no second waiting token for the same phone (R2), and the daily limit (R3). Only checks that the phone is non-empty; the 11-digit format is checked by the form (R1a).
- cancel(token): returns { ok: true } or { ok: false, error: "clear message" }. Only a waiting token can be cancelled (R4).
- callNext(): returns { ok: true, token: 1 } or { ok: false, error: "clear message" }. Lowest waiting token becomes called (R5); nobody waiting is refused with a clear message (R6).
- getTokens(): returns a list like [{ token: 1, name, phone, status: "waiting" }].

### ui.js

- Reads the form and validates it: name non-empty; phone has exactly 11 digits after spaces and dashes are removed (R1a).
- saveTokens() / loadTokens(): the only code that touches localStorage (R7).
- showMessage(): success or error message area (R6).
- render(): redraws the token list, statuses, and the waiting count.

## How we will test

- Open tests.html: all given tests T1 to T8 must pass.
- Add my own tests (T9 onwards) at the bottom of tests.js, after the given tests. Never edit test-tool.js, tests.html, or T1 to T8.
- Check that the first token number is 1. (T1)
- Check that the second token number is 2. (T2)
- Try booking twice with the same waiting phone number. (T3)
- Set the limit to 3 and verify the fourth booking is rejected. (T4)
- Cancel token number 2. (T5)
- Verify the next booking receives token number 4. (T6)
- Verify Call Next selects the lowest waiting token. (T7)
- Try Call Next when nobody is waiting and verify a clear message appears. (T8)
- Refresh the page and verify saved tokens remain available. (R7)
- In the form, try a short phone (0300-1) and a good phone (0312 3456789). (R1a)

## After every task

- Explain what changed and why, then commit and push to https://github.com/MuhammadHassan-Khan/clinic-tokens.git
