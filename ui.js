// ui.js: buttons, messages and rendering. localStorage is added in Task 7 (R7).

var clinic = createClinic();

var form = document.getElementById("book-form");
var messageEl = document.getElementById("message");
var emptyEl = document.getElementById("empty");
var tableEl = document.getElementById("token-table");
var rowsEl = document.getElementById("token-rows");

function showMessage(text, ok) {
  messageEl.textContent = text;
  messageEl.className = "message " + (ok ? "ok" : "err");
  messageEl.hidden = false;
}

// Escape user text before putting it into innerHTML.
function esc(value) {
  return String(value).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}

function render() {
  var list = clinic.getTokens();
  emptyEl.hidden = list.length > 0;
  tableEl.hidden = list.length === 0;
  rowsEl.innerHTML = list.map(function (t) {
    // R4: only a waiting token can be cancelled, so only waiting rows
    // get a Cancel button.
    var action = t.status === "waiting"
      ? ' <button type="button" class="cancel" data-token="' + t.token + '">Cancel</button>'
      : "";
    return "<tr><td>" + t.token + "</td><td>" + esc(t.name) + "</td><td>" + esc(t.phone) +
      '</td><td><span class="status ' + t.status + '">' + t.status + "</span>" + action + "</td></tr>";
  }).join("");
}

// Cancel button on any waiting row (R4).
tableEl.addEventListener("click", function (event) {
  var button = event.target.closest("button[data-token]");
  if (!button) return;

  var token = Number(button.getAttribute("data-token"));
  var result = clinic.cancel(token);
  if (result.ok) {
    showMessage("Token " + token + " cancelled.", true);
  } else {
    showMessage(result.error, false);
  }
  render();
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;

  // R1a: the form checks the phone format (11 digits after spaces and
  // dashes are removed). logic.js only checks that the phone is not empty.
  var digits = phone.replace(/[\s-]/g, "");
  if (!/^\d{11}$/.test(digits)) {
    showMessage("Phone number must be exactly 11 digits, for example 0312 3456789.", false);
    return;
  }

  var result = clinic.book({ name: name, phone: phone });
  if (!result.ok) {
    showMessage(result.error, false);
    return;
  }

  form.reset();
  showMessage("Token " + result.token + " booked for " + name.trim() + ".", true);
  render();
});

// Call next button (R5): the lowest waiting token becomes called.
document.getElementById("call-next").addEventListener("click", function () {
  var result = clinic.callNext();
  if (result.ok) {
    showMessage("Token " + result.token + " called. Please come in.", true);
  } else {
    showMessage(result.error, false);
  }
  render();
});

render();
