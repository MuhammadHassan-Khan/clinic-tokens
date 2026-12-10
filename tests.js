// The 8 given tests. Do not change them. Add your own at the bottom.
function p(n) { return { name: "Patient " + n, phone: "0300-" + n }; }
function clinic(n) { const c = createClinic({ limit: 3 }); for (let i = 1; i <= n; i++) accepted(c.book(p(i)), "Booking " + i); return c; }
function statusOf(c, token) { const t = c.getTokens().find(x => x.token === token); return t ? t.status : "missing"; }

test("T1 (R1) The first patient gets token 1", () => {
  const r = clinic(0).book(p(1)); accepted(r); equal(r.token, 1, "Token");
});
test("T2 (R1) The second patient gets token 2", () => {
  const r = clinic(1).book(p(2)); accepted(r); equal(r.token, 2, "Token");
});
test("T3 (R2) The same phone cannot have two waiting tokens", () => {
  const c = clinic(1); refused(c.book(p(1))); equal(c.getTokens().length, 1, "Number of tokens");
});
test("T4 (R3) With a limit of 3, the fourth booking is refused", () => {
  const c = clinic(3); refused(c.book(p(4))); equal(c.getTokens().length, 3, "Number of tokens");
});
test("T5 (R4) Token 2 can be cancelled", () => {
  const c = clinic(3); accepted(c.cancel(2)); equal(statusOf(c, 2), "cancelled", "Status");
});
test("T6 (R3, R4) After token 2 is cancelled, the next booking gets token 4, not 2", () => {
  const c = clinic(3); refused(c.book(p(4)), "Booking when full"); c.cancel(2); const r = c.book(p(4)); accepted(r); equal(r.token, 4, "Token");
});
test("T7 (R5) Call next picks the lowest waiting token", () => {
  const c = clinic(3); c.cancel(1); const r = c.callNext(); accepted(r); equal(r.token, 2, "Token"); equal(statusOf(c, 2), "called", "Status");
});
test("T8 (R6) Nobody waiting gives a clear message", () => {
  refused(clinic(0).callNext());
});

// MY TESTS (write these after the client change)
// test("T9 (R8) ...", () => { ... });

// MY TESTS (Task 6, R6): refused actions must keep the data safe.
// (Any test for a future client change comes after these, as T15+.)
test("T9 (R6) A refused booking does not change the data", () => {
  const c = clinic(2);
  refused(c.book({ name: "", phone: "0300-9" }));
  refused(c.book({ name: "Nobody", phone: "" }));
  equal(c.getTokens().length, 2, "Number of tokens");
});
test("T10 (R2) After the token is called the same phone can book again", () => {
  const c = clinic(2);
  accepted(c.callNext()); // token 1 is now called
  const r = c.book(p(1)); // same phone as patient 1
  accepted(r);
  equal(r.token, 3, "Token");
});
test("T11 (R4) A called token cannot be cancelled", () => {
  const c = clinic(2);
  accepted(c.callNext()); // token 1 is called
  refused(c.cancel(1));
  equal(statusOf(c, 1), "called", "Status");
});
test("T12 (R4) Cancelling a token that does not exist is refused", () => {
  const c = clinic(1);
  refused(c.cancel(99));
  equal(c.getTokens().length, 1, "Number of tokens");
});
test("T13 (R2) Phones are compared without spaces and dashes", () => {
  const c = createClinic({ limit: 5 });
  accepted(c.book({ name: "Ali", phone: "0312 3456789" }));
  refused(c.book({ name: "Ali", phone: "0312-3456789" }));
  equal(c.getTokens().length, 1, "Number of tokens");
});
test("T14 (R6) A refused callNext does not change the data", () => {
  const c = clinic(2);
  accepted(c.cancel(1));
  accepted(c.cancel(2));
  const before = JSON.stringify(c.getTokens());
  refused(c.callNext());
  equal(JSON.stringify(c.getTokens()), before, "Data after refusal");
});
