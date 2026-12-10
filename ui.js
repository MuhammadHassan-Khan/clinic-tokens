// ui.js: buttons, messages, rendering and saved data (localStorage).

var STORAGE_KEY = "clinic-tokens";

// R7: load the saved tokens when the page opens. If the saved data is
// missing or broken the page must still start, so fall back to [].
function loadTokens() {
  try {
    var saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (e) {
    return [];
  }
}

// R7: write the current list back after every successful action.
function saveTokens() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clinic.getTokens()));
}

var clinic = createClinic({ tokens: loadTokens() });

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
    saveTokens();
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
  saveTokens();
  showMessage("Token " + result.token + " booked for " + name.trim() + ".", true);
  render();
});

// Call next button (R5): the lowest waiting token becomes called.
document.getElementById("call-next").addEventListener("click", function () {
  var result = clinic.callNext();
  if (result.ok) {
    saveTokens();
    showMessage("Token " + result.token + " called. Please come in.", true);
  } else {
    showMessage(result.error, false);
  }
  render();
});

render();
