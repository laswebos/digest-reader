// Serves the static site and a small selection API. Selection lists live in D1, keyed by a
// random browser id or by a hash of the user's sync key — no login.
const CLIENT_RE = /^[A-Za-z0-9_-]{8,64}$/;
const MAX_ITEMS = 2000;

let schemaReady = false;
async function ensureSchema(db) {
  if (schemaReady) return;
  await db
    .prepare("CREATE TABLE IF NOT EXISTS selections (client_id TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at TEXT NOT NULL)")
    .run();
  schemaReady = true;
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

function originOk(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

function validItem(it) {
  return (
    it &&
    typeof it.key === "string" &&
    it.key.length <= 120 &&
    typeof it.title === "string" &&
    it.title.length <= 400 &&
    typeof it.topic === "string" &&
    it.topic.length <= 24 &&
    Array.isArray(it.tags) &&
    it.tags.length <= 30 &&
    it.tags.every((t) => typeof t === "string" && t.length <= 32)
  );
}

async function handleState(request, env) {
  if (!env.DB) return json({ items: [], note: "no database" });
  await ensureSchema(env.DB);

  const url = new URL(request.url);
  const client = url.searchParams.get("client") || "";
  if (!CLIENT_RE.test(client)) return json({ error: "bad client id" }, 400);

  if (request.method === "GET") {
    const row = await env.DB.prepare("SELECT data FROM selections WHERE client_id = ?").bind(client).first();
    if (!row) return json({ items: [] });
    try {
      return json({ items: JSON.parse(row.data) });
    } catch {
      return json({ items: [] });
    }
  }

  if (request.method === "PUT" || request.method === "POST") {
    if (!originOk(request)) return json({ error: "bad origin" }, 403);
    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "bad json" }, 400);
    }
    const items = Array.isArray(body?.items) ? body.items.filter(validItem).slice(0, MAX_ITEMS) : null;
    if (!items) return json({ error: "bad items" }, 400);
    const data = JSON.stringify(items);
    if (data.length > 400000) return json({ error: "too large" }, 413);
    await env.DB.prepare(
      "INSERT INTO selections (client_id, data, updated_at) VALUES (?, ?, ?) " +
        "ON CONFLICT(client_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at"
    )
      .bind(client, data, new Date().toISOString())
      .run();
    return json({ items });
  }

  return json({ error: "method not allowed" }, 405);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/state") return handleState(request, env);
    if ((url.pathname === "/" || url.pathname === "/index.html") && url.searchParams.has("threads")) {
      return Response.redirect(new URL(`/threads${url.search}`, url).toString(), 302);
    }
    return env.ASSETS.fetch(request);
  },
};
