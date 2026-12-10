# tasks.md: small steps in order

- [x] Task 1 (R1, R1a): Create the booking form with name and phone fields. Generate unique token numbers starting from 1. The form refuses a phone that is not exactly 11 digits after spaces and dashes are removed. Check: T1 and T2 pass.

- [ ] Task 2 (R2): Prevent the same phone number from having multiple waiting tokens. Allow rebooking after called or cancelled status. Check: T3 passes.

- [ ] Task 3 (R3): Implement the daily booking limit of 20. Count waiting and called tokens, but exclude cancelled tokens. Check: T4 passes.

- [ ] Task 4 (R4): Add token cancellation. Only waiting tokens can be cancelled, and their numbers must never be reused. Check: T5 and T6 pass.

- [ ] Task 5 (R5): Implement the Call Next button. Select the lowest-numbered waiting token and mark it as called. Check: T7 passes.

- [ ] Task 6 (R6): Add clear success and error messages. Ensure refused actions do not modify token data. Check: T8 passes.

- [ ] Task 7 (R7): Save token data using browser localStorage and load it when the page opens or refreshes. Check: Book a token, refresh the page, and verify the data remains.

- [ ] Task 8 (R1-R7): Integrate all features and run the complete test suite. Check: All T1-T8 tests pass.

- [ ] After every task: explain the change, then commit and push to https://github.com/MuhammadHassan-Khan/clinic-tokens.git
