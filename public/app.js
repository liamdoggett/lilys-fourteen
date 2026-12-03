const STORAGE_KEY = "lily-fourteen-rsvp";
const MAX_PARTY = 6;

const reply = document.querySelector("#reply");
const form = document.querySelector("#rsvp-form");
const intro = document.querySelector("#reply-intro");
const thanks = document.querySelector("#thanks");
const thanksTitle = document.querySelector("#thanks-title");
const thanksCopy = document.querySelector("#thanks-copy");
const errorEl = document.querySelector("#form-error");
const partyField = document.querySelector("#party-field");
const partyCount = document.querySelector("#party-count");
const fewer = document.querySelector("#fewer");
const more = document.querySelector("#more");
const changeButton = document.querySelector("#change");

let guests = 1;

mountGems("gems", "invite");

function partyWords(count) {
  return count === 1 ? "Just me" : `${count} people`;
}

function setGuests(count) {
  guests = Math.min(MAX_PARTY, Math.max(1, count));
  partyCount.textContent = partyWords(guests);
  fewer.disabled = guests <= 1;
  more.disabled = guests >= MAX_PARTY;
}

function coming() {
  return form.attending.value === "yes";
}

function syncParty() {
  partyField.hidden = !coming();
}

function readSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeSaved(rsvp) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rsvp));
  } catch {
    /* Private mode can block storage. The reply is still saved for the host. */
  }
}

function showError(message) {
  errorEl.textContent = message || "";
}

function showThanks(rsvp, updated) {
  const seat =
    rsvp.guests === 1 ? "a seat" : `${rsvp.guests} seats`;
  thanksTitle.textContent = updated
    ? "Updated."
    : rsvp.attending
      ? "You're on the list."
      : "We'll miss you.";
  thanksCopy.textContent = rsvp.attending
    ? `${rsvp.name}, Lily saved ${seat} for you.`
    : `${rsvp.name}, thanks for telling us.`;
  intro.hidden = true;
  form.hidden = true;
  thanks.hidden = false;
  reply.setAttribute("aria-labelledby", "thanks-title");
}

function showForm(rsvp) {
  intro.hidden = false;
  thanks.hidden = true;
  form.hidden = false;
  reply.setAttribute("aria-labelledby", "reply-title");
  showError("");
  if (!rsvp) return;
  form.name.value = rsvp.name || "";
  if (rsvp.attending) form.attending.value = "yes";
  else form.attending.value = "no";
  form.note.value = rsvp.note || "";
  setGuests(rsvp.attending ? rsvp.guests || 1 : 1);
  syncParty();
}

fewer.addEventListener("click", () => setGuests(guests - 1));
more.addEventListener("click", () => setGuests(guests + 1));
form.querySelectorAll('input[name="attending"]').forEach((input) => {
  input.addEventListener("change", syncParty);
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  showError("");

  const saved = readSaved();
  const button = form.querySelector("button[type=submit]");
  const payload = {
    id: saved && saved.id,
    name: form.name.value,
    attending: coming(),
    guests: coming() ? guests : 0,
    note: form.note.value,
  };

  button.disabled = true;
  button.textContent = "Sending…";

  try {
    const response = await fetch("/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data || !data.rsvp) {
      showError((data && data.error) || "The reply didn't go through. Try again.");
      return;
    }
    writeSaved(data.rsvp);
    showThanks(data.rsvp, data.updated);
  } catch {
    showError("The reply didn't go through. Keep this page open and try again.");
  } finally {
    button.disabled = false;
    button.textContent = "Send my reply";
  }
});

changeButton.addEventListener("click", () => {
  showForm(readSaved());
  form.name.focus();
});

setGuests(1);
const existing = readSaved();
if (existing && existing.id && existing.name) showThanks(existing, false);
