
# spec.md: WHAT we are building

## Goal
Build a simple token management page for small clinics. It helps receptionists manage patient queues, reduce crowding and arguments, and call patients in the correct order.

## Features
- Book a token using the patient's name and phone number.
- Check the phone number in the booking form: exactly 11 digits after spaces and dashes are removed (for example 0312 3456789).
- Cancel a waiting token.
- Call the next waiting patient.
- Display all tokens with their numbers, names, phone numbers, and statuses.
- Show clear success and error messages.
- Save token data so it remains available after refreshing the page.

## Rules
- R1: Every booking requires a name and phone number. Token numbers start at 1 and increase by 1.
- R1a (phone format): the booking form accepts a phone only when it has exactly 11 digits after spaces and dashes are removed (for example "0312 3456789", "0312-3456789", "03123456789"). logic.js only checks that the phone is not empty, so the given tests (which book with "0300-1") still pass.
- R2: A phone number cannot have two waiting tokens. A patient can book again after their previous token is called or cancelled.
- R3: A maximum of 20 patients can be booked per day. Cancelled tokens do not count, but called tokens do.
- R4: Only waiting tokens can be cancelled. Cancelled token numbers are never reused.
- R5: Call next selects the lowest-numbered waiting token and changes its status to called.
- R6: If an action is refused or no patient is waiting, show a clear message and do not change the data.
- R7: Token data must remain saved after refreshing the page.

## Edge cases
- Empty name or phone number: Reject the booking.
- Phone number that is not exactly 11 digits after removing spaces and dashes: the form refuses the booking before it reaches the logic.
- Phone number already has a waiting token: Reject the booking.
- Daily limit reached: Reject new bookings.
- Invalid or non-existing token number: Show an error message.
- Attempt to cancel a called or cancelled token: Reject the action.
- No waiting patients: Show "No patients waiting."
- All tokens cancelled: Keep their numbers and never reuse them.
- Page refreshed: Load previously saved tokens.
- Invalid or duplicate form submissions: Reject them without changing existing data.

## Files
- index.html: the page.
- style.css: the design.
- ui.js: buttons, messages, rendering, and localStorage.
- logic.js: the rules only. It must not touch the page or localStorage.
All scripts are loaded with normal script tags (not type="module").

## Not included
- User login or authentication.
- SMS notifications.
- Automatic new-day reset.
- Multiple clinic branches.
- Online payments.
- Multiple receptionist accounts.
- Multi-day token history.

## Change log
- Version 1: First version based on the client's requirements.
- Version 2: Phone format rule added (R1a, enforced in the form only so the given tests still pass). File structure confirmed (index.html, style.css, ui.js, logic.js) and GitHub push after every task.
