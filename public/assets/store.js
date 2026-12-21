// Selection store: server (D1) first, browser localStorage as cache and fallback.
// A browser has its own random id. When the user enters a sync key, every device with
// that key uses the same server-side list instead of its own.
const CID_KEY = "digest.client.id";
const SYNC_KEY = "digest.sync.key";
const LS_KEY = "digest.selected.v1";

export function browserId() {
  let id = localStorage.getItem(CID_KEY);
  if (!id) {
    id = (crypto.randomUUID && crypto.randomUUID()) || String(Date.now()) + Math.random().toString(16).slice(2);
    localStorage.setItem(CID_KEY, id);
  }
  return id;
}

export function syncKey() {
  return localStorage.getItem(SYNC_KEY) || "";
}

export function setSyncKey(key) {
  if (key) localStorage.setItem(SYNC_KEY, key);
  else localStorage.removeItem(SYNC_KEY);
}

export function isSynced() {
  return !!syncKey();
}

// Lowercase, single spaces, letters/numbers/space/-/_ only, 8 to 64 characters.
export function cleanSyncKey(raw) {
  const s = String(raw || "").trim().toLowerCase().replace(/\s+/g, " ");
  return /^[a-z0-9 _-]{8,64}$/.test(s) ? s : "";
}

// The server id for a sync key. Only a hash of the key is sent, never the key itself.
async function syncClient() {
  const key = syncKey();
  if (!key) return "";
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("digest-sync:" + key));
  const hex = [...new Uint8Array(buf)]
    .slice(0, 16)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return "s" + hex;
}

export async function currentClient() {
  return (await syncClient()) || browserId();
}

export function loadLocal() {
  try {
    const v = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export function saveLocal(items) {
  localStorage.setItem(LS_KEY, JSON.stringify(items));
}

async function remote(method, items) {
  const url = `/api/state?client=${encodeURIComponent(await currentClient())}`;
  const res = await fetch(url, {
    method,
    headers: { "content-type": "application/json" },
    body: method === "GET" ? undefined : JSON.stringify({ items }),
  });
  if (!res.ok) throw new Error(`state ${res.status}`);
  const data = await res.json();
  return Array.isArray(data.items) ? data.items : [];
}

// The list stored on the server for the current id (browser id or sync key). Throws when offline.
export async function getRemote() {
  return remote("GET");
}

// Returns the current selection list. Tries the server, keeps the local copy in sync.
export async function getItems() {
  const local = loadLocal();
  try {
    const items = await remote("GET");
    // Move a browser-only list to the server once. A synced list takes the server as it is.
    if (items.length === 0 && local.length > 0 && !isSynced()) {
      await remote("PUT", local);
      return local;
    }
    saveLocal(items);
    return items;
  } catch {
    return local;
  }
}

// Saves to the server and to localStorage. Returns true when the server took it.
export async function setItems(items) {
  saveLocal(items);
  try {
    await remote("PUT", items);
    return true;
  } catch {
    return false;
  }
}

// Makes one change on the latest list from the server: loads it, runs change(list),
// then saves the result. Two open devices then do not overwrite each other's changes.
// When the server does not answer, the change is made on the local copy only.
export async function updateItems(change) {
  let base;
  try {
    base = await remote("GET");
  } catch {
    base = loadLocal();
  }
  const next = await change(base);
  const saved = await setItems(next);
  return { items: next, saved };
}

export const itemKey = (topic, date, i) => `${topic}/${date}/${i}`;

// Adds the items of another list to this one. An item that is already here stays once.
export function mergeItems(base, extra) {
  const seen = new Set(base.map((it) => it.key));
  const out = [...base];
  for (const it of extra) {
    if (!it || typeof it.key !== "string" || seen.has(it.key)) continue;
    seen.add(it.key);
    out.push(it);
  }
  return out;
}
