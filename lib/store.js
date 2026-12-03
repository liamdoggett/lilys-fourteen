const fs = require("fs");
const os = require("os");
const path = require("path");

const BLOB_PATH = "lilys-fourteen/rsvps.json";
const LOCAL_PATH = path.resolve(__dirname, "..", "data", "rsvps.json");
const TMP_PATH = path.join(os.tmpdir(), "lilys-fourteen-rsvps.json");

function usingBlob() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function filePath() {
  return process.env.VERCEL ? TMP_PATH : LOCAL_PATH;
}

async function streamToString(stream) {
  if (!stream) return "";
  if (typeof stream.text === "function") return stream.text();
  const chunks = [];
  for await (const chunk of stream) chunks.push(chunk);
  return Buffer.concat(chunks.map((c) => (Buffer.isBuffer(c) ? c : Buffer.from(c)))).toString("utf8");
}

function parseList(raw) {
  if (!raw) return [];
  const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
  return Array.isArray(parsed) ? parsed : [];
}

async function readFromBlob() {
  const { get } = require("@vercel/blob");
  const result = await get(BLOB_PATH, { access: "private", useCache: false });
  if (!result) return [];
  const text = await streamToString(result.stream);
  if (!text.trim()) return [];
  return parseList(text);
}

async function writeToBlob(list) {
  const { put } = require("@vercel/blob");
  await put(BLOB_PATH, JSON.stringify(list, null, 2), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json; charset=utf-8",
  });
}

function readFromFile(file) {
  try {
    return parseList(fs.readFileSync(file, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

function writeToFile(file, list) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(list, null, 2));
  fs.renameSync(tmp, file);
}

async function readRsvps() {
  if (usingBlob()) {
    try {
      return await readFromBlob();
    } catch (err) {
      if (err && err.name === "BlobNotFoundError") return [];
      // Fresh stores can 404 before the first write.
      if (err && (err.status === 404 || err.statusCode === 404)) return [];
      throw err;
    }
  }
  return readFromFile(filePath());
}

async function writeRsvps(list) {
  if (usingBlob()) {
    await writeToBlob(list);
    return;
  }
  writeToFile(filePath(), list);
}

module.exports = {
  readRsvps,
  writeRsvps,
  usingBlob,
};
