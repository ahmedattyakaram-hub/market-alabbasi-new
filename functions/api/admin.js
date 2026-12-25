async function sha256(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function json(data, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}
export async function onRequestPost({ request, env }) {
  if (!env.STORE) return json({ ok: false, error: "STORE KV binding is missing" }, 500);
  let body;
  try { body = await request.json(); } catch { return json({ ok: false, error: "Invalid JSON" }, 400); }

  const savedHash = await env.STORE.get("admin_pin_hash");
  const currentHash = savedHash || await sha256("242001");
  const pin = String(body.pin || "");
  if (!pin || await sha256(pin) !== currentHash) return json({ ok: false, error: "Wrong PIN" }, 401);

  if (body.action === "login") return json({ ok: true });

  if (body.action === "save") {
    if (!body.data || typeof body.data !== "object" || Array.isArray(body.data)) {
      return json({ ok: false, error: "Missing site data" }, 400);
    }
    await env.STORE.put("site_data", JSON.stringify(body.data));
    return json({ ok: true });
  }

  if (body.action === "changePin") {
    const newPin = String(body.newPin || "");
    if (!/^\d{4,12}$/.test(newPin)) return json({ ok: false, error: "PIN must be 4 to 12 digits" }, 400);
    await env.STORE.put("admin_pin_hash", await sha256(newPin));
    return json({ ok: true });
  }

  return json({ ok: false, error: "Unknown action" }, 400);
}
