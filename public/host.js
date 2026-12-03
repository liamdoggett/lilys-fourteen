const CODE_KEY = "lily-fourteen-host";

const gate = document.querySelector("#gate");
const gateError = document.querySelector("#gate-error");
const listWrap = document.querySelector("#list-wrap");
const tally = document.querySelector("#tally");
const list = document.querySelector("#list");
const refreshButton = document.querySelector("#refresh");

let code = "";

mountGems("gems", "host");

function rememberedCode() {
  try {
    return sessionStorage.getItem(CODE_KEY) || "";
  } catch {
    return "";
  }
}

function rememberCode(value) {
  try {
    sessionStorage.setItem(CODE_KEY, value);
  } catch {
    /* The list still opens for this page view. */
  }
}

function formatWhen(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function stat(number, label) {
  const item = document.createElement("li");
  const strong = document.createElement("strong");
  strong.textContent = String(number);
  const caption = document.createElement("span");
  caption.textContent = label;
  item.append(strong, caption);
  return item;
}

function render(data) {
  gate.hidden = true;
  listWrap.hidden = false;
  tally.replaceChildren(
    stat(data.seats, data.seats === 1 ? "seat saved" : "seats saved"),
    stat(data.coming, "coming"),
    stat(data.declined, "can't make it"),
  );

  list.replaceChildren();
  if (!data.rsvps.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No replies yet. The gems are waiting.";
    list.append(empty);
    return;
  }

  data.rsvps.forEach((rsvp) => {
    const row = document.createElement("article");
    row.className = rsvp.attending ? "guest yes" : "guest no";

    const copy = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = rsvp.name;

    const meta = document.createElement("p");
    meta.className = "meta";
    const when = formatWhen(rsvp.updatedAt || rsvp.submittedAt);
    const status = rsvp.attending
      ? rsvp.guests === 1
        ? "Coming · just them"
        : `Coming · ${rsvp.guests} people`
      : "Can't make it";
    meta.textContent = when ? `${status} · ${when}` : status;
    copy.append(name, meta);

    if (rsvp.note) {
      const note = document.createElement("p");
      note.className = "note";
      note.textContent = rsvp.note;
      copy.append(note);
    }

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      if (remove.dataset.arm !== "1") {
        remove.dataset.arm = "1";
        remove.textContent = "Remove?";
        window.setTimeout(() => {
          if (!remove.isConnected) return;
          remove.dataset.arm = "";
          remove.textContent = "Remove";
        }, 2500);
        return;
      }
      removeReply(rsvp.id);
    });

    row.append(copy, remove);
    list.append(row);
  });
}

async function loadList() {
  gateError.textContent = "";
  const response = await fetch("/api/rsvps", {
    headers: { "x-host-code": code },
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    gate.hidden = false;
    listWrap.hidden = true;
    gateError.textContent = (data && data.error) || "The list didn't open.";
    return;
  }
  render(data);
}

async function removeReply(id) {
  const response = await fetch(`/api/rsvps/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { "x-host-code": code },
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    gateError.textContent = (data && data.error) || "That reply is still there.";
    gate.hidden = false;
    return;
  }
  render(data);
}

gate.addEventListener("submit", async (event) => {
  event.preventDefault();
  code = gate.code.value.trim();
  rememberCode(code);
  try {
    await loadList();
  } catch {
    gateError.textContent = "The list didn't open. Is the party site still running?";
  }
});

refreshButton.addEventListener("click", () => {
  loadList().catch(() => {
    gateError.textContent = "Couldn't refresh just now.";
    gate.hidden = false;
  });
});

code = rememberedCode();
if (code) {
  gate.code.value = code;
  loadList().catch(() => {
    gateError.textContent = "The list didn't open. Is the party site still running?";
  });
}
