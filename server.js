const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");

const PORT = Number(process.env.PORT) || 3000;
const HOST_CODE = process.env.HOST_CODE || "fourteen";
const PUBLIC = path.resolve(__dirname, "public");
const DATA = path.resolve(__dirname, "data", "rsvps.json");
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

function readRsvps() {
  try {
    const parsed = JSON.parse(fs.readFileSync(DATA, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

function writeRsvps(list) {
  fs.mkdirSync(path.dirname(DATA), { recursive: true });
  const tmp = `${DATA}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(list, null, 2));
  fs.renameSync(tmp, DATA);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > 20_000) {
        const error = new Error("too big");
        error.status = 413;
        reject(error);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8").trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        const error = new Error("bad json");
        error.status = 400;
        reject(error);
      }
    });
    req.on("error", reject);
  });
}

function cleanRsvp(body) {
  if (!body || typeof body !== "object") {
    return { error: "That reply didn't make sense." };
  }

  const name = String(body.name || "")
    .replace(/\s+/g, " ")
    .trim();
  if (!name) return { error: "Please add your name." };
  if (name.length > 60) return { error: "That name is a bit long." };

  const flag = body.attending;
  const attending = flag === true || flag === "yes";
  const declined = flag === false || flag === "no";
  if (!attending && !declined) {
    return { error: "Let us know if you can come." };
  }

  let guests = 0;
  if (attending) {
    guests = Number.parseInt(body.guests, 10);
    if (!Number.isFinite(guests) || guests < 1 || guests > 6) {
      return { error: "Party size should be between 1 and 6." };
    }
  }

  const note = String(body.note || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 240);

  let id = "";
  if (typeof body.id === "string" && UUID_RE.test(body.id)) id = body.id;

  return { value: { id, name, attending, guests, note } };
}

function authorized(req) {
  const given = String(req.headers["x-host-code"] || "");
  const a = Buffer.from(given);
  const b = Buffer.from(HOST_CODE);
  if (a.length !== b.length || a.length === 0) return false;
  return crypto.timingSafeEqual(a, b);
}

function summary(list) {
  const coming = list.filter((item) => item.attending);
  const declined = list.filter((item) => !item.attending);
  const seats = coming.reduce((sum, item) => sum + item.guests, 0);
  const rsvps = [...list].sort((a, b) => {
    if (a.attending !== b.attending) return a.attending ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
  return {
    ok: true,
    coming: coming.length,
    seats,
    declined: declined.length,
    rsvps,
  };
}

function serveStatic(res, pathname) {
  const rel = (pathname === "/" ? "index.html" : pathname).replace(/^\/+/, "");
  const file = path.resolve(PUBLIC, rel);
  if (file !== PUBLIC && !file.startsWith(PUBLIC + path.sep)) {
    sendJson(res, 403, { error: "That page isn't on the invitation." });
    return;
  }

  let stat;
  try {
    stat = fs.statSync(file);
  } catch {
    sendJson(res, 404, { error: "That page isn't on the invitation." });
    return;
  }
  if (!stat.isFile()) {
    sendJson(res, 404, { error: "That page isn't on the invitation." });
    return;
  }

  const type = TYPES[path.extname(file).toLowerCase()] || "application/octet-stream";
  res.writeHead(200, {
    "Content-Type": type,
    "Cache-Control": "no-cache",
    "Content-Length": stat.size,
  });
  fs.createReadStream(file).pipe(res);
}

function lanAddresses(port) {
  const urls = [];
  for (const entries of Object.values(os.networkInterfaces())) {
    for (const entry of entries || []) {
      const v4 = entry.family === "IPv4" || entry.family === 4;
      if (v4 && !entry.internal) urls.push(`http://${entry.address}:${port}`);
    }
  }
  return urls;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://127.0.0.1");

    if (url.pathname === "/api/rsvp" && req.method === "POST") {
      const body = await readBody(req);
      const cleaned = cleanRsvp(body);
      if (cleaned.error) {
        sendJson(res, 400, { error: cleaned.error });
        return;
      }

      const list = readRsvps();
      const now = new Date().toISOString();
      const { id, name, attending, guests, note } = cleaned.value;
      const index = id ? list.findIndex((item) => item.id === id) : -1;

      let rsvp;
      let updated = false;
      if (index >= 0) {
        rsvp = {
          ...list[index],
          name,
          attending,
          guests,
          note,
          updatedAt: now,
        };
        list[index] = rsvp;
        updated = true;
      } else {
        rsvp = {
          id: crypto.randomUUID(),
          name,
          attending,
          guests,
          note,
          submittedAt: now,
          updatedAt: now,
        };
        list.push(rsvp);
      }

      writeRsvps(list);
      sendJson(res, 200, { ok: true, updated, rsvp });
      return;
    }

    if (url.pathname === "/api/rsvps" && req.method === "GET") {
      if (!authorized(req)) {
        sendJson(res, 401, { error: "That code isn't right." });
        return;
      }
      sendJson(res, 200, summary(readRsvps()));
      return;
    }

    if (req.method === "DELETE" && url.pathname.startsWith("/api/rsvps/")) {
      if (!authorized(req)) {
        sendJson(res, 401, { error: "That code isn't right." });
        return;
      }
      const id = decodeURIComponent(url.pathname.slice("/api/rsvps/".length));
      if (!UUID_RE.test(id)) {
        sendJson(res, 400, { error: "That reply wasn't found." });
        return;
      }
      const next = readRsvps().filter((item) => item.id !== id);
      writeRsvps(next);
      sendJson(res, 200, summary(next));
      return;
    }

    if (url.pathname.startsWith("/api/")) {
      sendJson(res, 405, { error: "That isn't allowed." });
      return;
    }

    if (req.method !== "GET" && req.method !== "HEAD") {
      sendJson(res, 405, { error: "That isn't allowed." });
      return;
    }

    const page = url.pathname === "/host" ? "/host.html" : url.pathname;
    serveStatic(res, page);
  } catch (err) {
    if (res.headersSent) return;
    const status = err.status || 500;
    const error =
      status === 400
        ? "That reply didn't make sense."
        : status === 413
          ? "That note is too long."
          : "Something went wrong. Try again.";
    sendJson(res, status, { error });
  }
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Close the other copy and try again.`);
  } else {
    console.error(err);
  }
  process.exit(1);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Lily's Fourteen is ready at http://localhost:${PORT}`);
  for (const url of lanAddresses(PORT)) {
    console.log(`On this Wi-Fi, guests can open ${url}`);
  }
  console.log(`Host list code: ${HOST_CODE}`);
});
