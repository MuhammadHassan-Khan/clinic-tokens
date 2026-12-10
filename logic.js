// logic.js: the rules only. No page access, no localStorage.

// options.limit  -> daily limit (default 20). Used from Task 3 (R3).
// options.tokens -> saved data loaded from localStorage (Task 7, R7).
function createClinic(options) {
  options = options || {};
  var limit = typeof options.limit === "number" ? options.limit : 20;
  var tokens = Array.isArray(options.tokens) ? options.tokens.slice() : [];

  // Cancelled numbers are never reused, so the next number is simply
  // the highest number ever handed out + 1. (R4)
  function nextNumber() {
    var max = 0;
    for (var i = 0; i < tokens.length; i++) {
      if (tokens[i].token > max) max = tokens[i].token;
    }
    return max + 1;
  }

  // Phones are compared without spaces and dashes, so "0312 3456789"
  // and "0312-3456789" count as the same number.
  function normalizePhone(value) {
    return String(value).replace(/[\s-]/g, "");
  }

  // R1: a booking needs a name and a phone number, tokens start at 1.
  // The 11-digit phone format is checked by the form in ui.js (R1a),
  // so logic.js only requires a non-empty phone.
  function book(data) {
    data = data || {};
    var name = typeof data.name === "string" ? data.name.trim() : "";
    var phone = typeof data.phone === "string" ? data.phone.trim() : "";
    if (!name) return { ok: false, error: "Name is required." };
    if (!phone) return { ok: false, error: "Phone number is required." };

    // R2: one phone number cannot have two waiting tokens. Once the old
    // token is called or cancelled the patient may book again.
    var wanted = normalizePhone(phone);
    for (var i = 0; i < tokens.length; i++) {
      if (tokens[i].status === "waiting" && normalizePhone(tokens[i].phone) === wanted) {
        return {
          ok: false,
          error: "This phone number already has waiting token " + tokens[i].token + "."
        };
      }
    }

    // R3: the daily limit counts waiting and called tokens. Cancelled
    // tokens do not count, so their slot can be used again.
    var used = 0;
    for (var j = 0; j < tokens.length; j++) {
      if (tokens[j].status !== "cancelled") used++;
    }
    if (used >= limit) {
      return { ok: false, error: "Daily limit of " + limit + " patients reached." };
    }

    var token = nextNumber();
    tokens.push({ token: token, name: name, phone: phone, status: "waiting" });
    return { ok: true, token: token };
  }

  // R4: only a waiting token can be cancelled, and a cancelled number
  // is never handed out again (nextNumber always counts from the top).
  function cancel(token) {
    for (var i = 0; i < tokens.length; i++) {
      if (tokens[i].token === token) {
        if (tokens[i].status !== "waiting") {
          return {
            ok: false,
            error: "Token " + token + " is already " + tokens[i].status + " and cannot be cancelled."
          };
        }
        tokens[i].status = "cancelled";
        return { ok: true };
      }
    }
    return { ok: false, error: "Token " + token + " does not exist." };
  }

  // R5: call next picks the lowest-numbered waiting token and marks it
  // called. With nobody waiting nothing changes (R6).
  function callNext() {
    var lowest = null;
    for (var i = 0; i < tokens.length; i++) {
      if (tokens[i].status === "waiting" && (lowest === null || tokens[i].token < lowest.token)) {
        lowest = tokens[i];
      }
    }
    if (!lowest) return { ok: false, error: "No patients waiting." };

    lowest.status = "called";
    return { ok: true, token: lowest.token };
  }

  function getTokens() {
    return tokens.slice();
  }

  return { book: book, cancel: cancel, callNext: callNext, getTokens: getTokens };
}
