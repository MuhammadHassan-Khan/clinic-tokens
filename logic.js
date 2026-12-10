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

  // R1: a booking needs a name and a phone number, tokens start at 1.
  // The 11-digit phone format is checked by the form in ui.js (R1a),
  // so logic.js only requires a non-empty phone.
  function book(data) {
    data = data || {};
    var name = typeof data.name === "string" ? data.name.trim() : "";
    var phone = typeof data.phone === "string" ? data.phone.trim() : "";
    if (!name) return { ok: false, error: "Name is required." };
    if (!phone) return { ok: false, error: "Phone number is required." };

    var token = nextNumber();
    tokens.push({ token: token, name: name, phone: phone, status: "waiting" });
    return { ok: true, token: token };
  }

  function getTokens() {
    return tokens.slice();
  }

  return { book: book, getTokens: getTokens };
}
