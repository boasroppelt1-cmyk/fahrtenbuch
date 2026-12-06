var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/index.js
import PAGE from "./page.html";
var SESSION_DAYS = 60;
var PBKDF2_ITER = 1e5;
var MAX_FAILS = 8;
var LOCK_MIN = 15;
var enc = new TextEncoder();
var b64 = /* @__PURE__ */ __name((buf) => btoa(String.fromCharCode(...new Uint8Array(buf))), "b64");
var hex = /* @__PURE__ */ __name((buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join(""), "hex");
var randomB64 = /* @__PURE__ */ __name((n) => b64(crypto.getRandomValues(new Uint8Array(n))), "randomB64");
async function hashPassword(pw, saltB64, iterations) {
  const salt = Uint8Array.from(atob(saltB64), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, 256);
  return b64(bits);
}
__name(hashPassword, "hashPassword");
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
__name(safeEqual, "safeEqual");
var sha256 = /* @__PURE__ */ __name(async (s) => hex(await crypto.subtle.digest("SHA-256", enc.encode(s))), "sha256");
var json = /* @__PURE__ */ __name((data, status = 200, headers = {}) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } }), "json");
var err = /* @__PURE__ */ __name((msg, status = 400) => json({ error: msg }, status), "err");
function cookie(token, maxAge) {
  return `fb_session=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}
__name(cookie, "cookie");
function getCookie(req, name) {
  const c = req.headers.get("cookie") || "";
  const m = c.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
  return m ? m[1] : null;
}
__name(getCookie, "getCookie");
async function currentUser(req, env) {
  const t = getCookie(req, "fb_session");
  if (!t) return null;
  const row = await env.DB.prepare(
    "SELECT u.id, u.username FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?"
  ).bind(await sha256(t), Date.now()).first();
  return row || null;
}
__name(currentUser, "currentUser");
async function createSession(env, userId) {
  const token = randomB64(32).replace(/[+/=]/g, (c) => ({ "+": "-", "/": "_", "=": "" })[c]);
  await env.DB.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)").bind(await sha256(token), userId, Date.now() + SESSION_DAYS * 864e5).run();
  await env.DB.prepare("DELETE FROM sessions WHERE expires_at < ?").bind(Date.now()).run();
  return cookie(token, SESSION_DAYS * 86400);
}
__name(createSession, "createSession");
var str = /* @__PURE__ */ __name((v, max = 200) => typeof v === "string" ? v.trim().slice(0, max) : "", "str");
var isDate = /* @__PURE__ */ __name((s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s + "T00:00:00Z")), "isDate");
var num = /* @__PURE__ */ __name((v) => {
  const n = Number(String(v).replace(",", "."));
  return Number.isFinite(n) ? n : NaN;
}, "num");
function adresseText(s) {
  const ort = [s.plz, s.ort].filter(Boolean).join(" ");
  return [s.firma || s.name, s.strasse, ort].filter(Boolean).join(", ");
}
__name(adresseText, "adresseText");
function standortFromBody(b) {
  const s = {
    typ: b.typ === "start" ? "start" : "ziel",
    name: str(b.name, 80),
    firma: str(b.firma, 120),
    strasse: str(b.strasse, 120),
    plz: str(b.plz, 10),
    ort: str(b.ort, 80),
    km: num(b.km ?? 0),
    zweck: str(b.zweck, 120),
    start_id: b.start_id ? Number(b.start_id) : null,
    farbe: /^#[0-9a-fA-F]{6}$/.test(b.farbe || "") ? b.farbe : "#72a6b1",
    reihenfolge: Number.isInteger(Number(b.reihenfolge)) ? Number(b.reihenfolge) : 100,
    aktiv: b.aktiv === false || b.aktiv === 0 ? 0 : 1,
    standard: b.standard ? 1 : 0,
    bemerkung: str(b.bemerkung, 300)
  };
  if (!s.name) return { error: "Bitte einen Namen angeben." };
  if (s.typ === "ziel" && !(s.km > 0 && s.km < 2e3)) return { error: "Bitte die km (Hin + R\xFCck) angeben." };
  if (s.typ === "ziel" && !s.zweck) return { error: "Bitte einen Standard-Zweck angeben." };
  if (s.typ === "start") s.km = 0;
  return { s };
}
__name(standortFromBody, "standortFromBody");
async function defaultStart(env, uid) {
  return env.DB.prepare("SELECT * FROM standorte WHERE user_id = ? AND typ='start' AND aktiv=1 ORDER BY standard DESC, reihenfolge, id LIMIT 1").bind(uid).first();
}
__name(defaultStart, "defaultStart");
function csvEscape(v) {
  const s = String(v ?? "");
  return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
__name(csvEscape, "csvEscape");
var deDate = /* @__PURE__ */ __name((iso) => iso.slice(8, 10) + "." + iso.slice(5, 7) + "." + iso.slice(0, 4), "deDate");
var deNum = /* @__PURE__ */ __name((n) => String(n).replace(".", ","), "deNum");
var LINK_MIN = 30;
var MONATE = ["Januar", "Februar", "M\xE4rz", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
var hEsc = /* @__PURE__ */ __name((s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]), "hEsc");
async function hmac(env, msg) {
  const key = await crypto.subtle.importKey("raw", enc.encode("fb-link:" + (env.SETUP_CODE || "")), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, enc.encode(msg)));
}
__name(hmac, "hmac");
async function signLink(env, art, jahr, uid) {
  const exp = Date.now() + LINK_MIN * 6e4;
  const base = art === "druck" ? "/druck" : "/api/export.csv";
  return `${base}?jahr=${jahr}&u=${uid}&exp=${exp}&sig=${await hmac(env, art + "|" + jahr + "|" + exp + "|" + uid)}`;
}
__name(signLink, "signLink");
async function linkOk(env, url, art) {
  const jahr = url.searchParams.get("jahr") || "", exp = Number(url.searchParams.get("exp")), sig = url.searchParams.get("sig") || "";
  const uid = Number(url.searchParams.get("u"));
  if (!env.SETUP_CODE || !/^\d{4}$/.test(jahr) || !(exp > Date.now()) || !(uid > 0)) return 0;
  return safeEqual(sig, await hmac(env, art + "|" + jahr + "|" + exp + "|" + uid)) ? uid : 0;
}
__name(linkOk, "linkOk");
async function fahrtenJahr(env, jahr, uid) {
  const { results } = await env.DB.prepare("SELECT * FROM fahrten WHERE user_id = ? AND substr(datum,1,4) = ? ORDER BY datum, id").bind(uid, jahr).all();
  return results;
}
__name(fahrtenJahr, "fahrtenJahr");
async function csvResponse(env, jahr, uid) {
  const results = await fahrtenJahr(env, jahr, uid);
  const lines = ["Datum;Start;Ziel;Zweck;km;Bemerkung", ...results.map((f) => [deDate(f.datum), f.start_text, f.ziel_text, f.zweck, deNum(f.km), f.bemerkung].map(csvEscape).join(";"))];
  const total = results.reduce((a, f) => a + f.km, 0);
  lines.push(`;;;Gesamt;${deNum(total)};`);
  return new Response("\uFEFF" + lines.join("\r\n") + "\r\n", {
    headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="fahrtenbuch_${jahr}.csv"`, "cache-control": "no-store" }
  });
}
__name(csvResponse, "csvResponse");
var ST_COLS = ["Typ", "Kurzname", "Firma", "Strasse", "PLZ", "Ort", "km", "Zweck", "Startort", "Farbe", "Reihenfolge", "Aktiv", "Standard", "Bemerkung"];
async function standorteCsv(env, uid) {
  const { results } = await env.DB.prepare("SELECT * FROM standorte WHERE user_id = ? ORDER BY typ DESC, reihenfolge, name").bind(uid).all();
  const byId = Object.fromEntries(results.map((s) => [s.id, s.name]));
  const lines = [ST_COLS.join(";"), ...results.map((s) => [
    s.typ === "start" ? "Start" : "Ziel", s.name, s.firma, s.strasse, s.plz, s.ort, s.typ === "ziel" ? deNum(s.km) : "", s.zweck,
    s.start_id ? byId[s.start_id] || "" : "", s.farbe, s.reihenfolge, s.aktiv ? "ja" : "nein", s.standard ? "ja" : "nein", s.bemerkung
  ].map(csvEscape).join(";"))];
  return new Response("\uFEFF" + lines.join("\r\n") + "\r\n", {
    headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="standorte.csv"`, "cache-control": "no-store" }
  });
}
__name(standorteCsv, "standorteCsv");
var jaNein = /* @__PURE__ */ __name((v, d) => {
  const t = String(v ?? "").trim().toLowerCase();
  if (!t) return d;
  return ["ja", "j", "x", "1", "true", "wahr", "yes"].includes(t);
}, "jaNein");
async function standorteImport(env, uid, rows, ueberschreiben) {
  if (!Array.isArray(rows) || !rows.length) return { error: "Die Datei enth\xE4lt keine Standorte." };
  if (rows.length > 500) return { error: "Zu viele Zeilen (max. 500)." };
  const { results } = await env.DB.prepare("SELECT * FROM standorte WHERE user_id = ?").bind(uid).all();
  const key = (typ, name) => typ + "|" + String(name).trim().toLowerCase();
  const vorhanden = new Map(results.map((s) => [key(s.typ, s.name), s]));
  const r = { neu: 0, aktualisiert: 0, uebersprungen: 0, fehler: [] };
  const sorted = rows.map((x, i) => ({ x, zeile: i + 2 })).sort((a, b) => (String(a.x.typ).toLowerCase().startsWith("s") ? 0 : 1) - (String(b.x.typ).toLowerCase().startsWith("s") ? 0 : 1));
  let standardGesetzt = false;
  for (const { x, zeile } of sorted) {
    const typ = String(x.typ ?? "").trim().toLowerCase().startsWith("s") ? "start" : "ziel";
    const alt0 = vorhanden.get(key(typ, x.name ?? ""));
    if (alt0) {
      const byId = (id) => [...vorhanden.values()].find((v) => v.id === id);
      const felder = { firma: alt0.firma, strasse: alt0.strasse, plz: alt0.plz, ort: alt0.ort, km: alt0.km, zweck: alt0.zweck, farbe: alt0.farbe,
        reihenfolge: alt0.reihenfolge, aktiv: alt0.aktiv ? "ja" : "nein", standard: alt0.standard ? "ja" : "nein", bemerkung: alt0.bemerkung,
        startort: alt0.start_id ? byId(alt0.start_id)?.name || "" : "" };
      for (const [k, v] of Object.entries(felder)) if (x[k] === void 0) x[k] = v;
    }
    const startName = String(x.startort ?? "").trim();
    const startRef = startName ? vorhanden.get(key("start", startName)) : null;
    const { s, error } = standortFromBody({
      typ, name: x.name, firma: x.firma, strasse: x.strasse, plz: x.plz, ort: x.ort, km: x.km ?? 0, zweck: x.zweck,
      start_id: startRef ? startRef.id : null, farbe: x.farbe, reihenfolge: x.reihenfolge === "" || x.reihenfolge == null ? 100 : x.reihenfolge,
      aktiv: jaNein(x.aktiv, true), standard: typ === "start" && jaNein(x.standard, false), bemerkung: x.bemerkung
    });
    if (error) { r.fehler.push(`Zeile ${zeile}: ${error}`); continue; }
    if (startName && !startRef) r.fehler.push(`Zeile ${zeile}: Startort \u201E${startName}\u201C nicht gefunden, Standard-Startort wird verwendet.`);
    if (s.standard) {
      if (standardGesetzt) s.standard = 0;
      else { await env.DB.prepare("UPDATE standorte SET standard = 0 WHERE typ = 'start' AND user_id = ?").bind(uid).run(); standardGesetzt = true; }
    }
    const alt = vorhanden.get(key(s.typ, s.name));
    if (alt) {
      if (!ueberschreiben) { r.uebersprungen++; continue; }
      await env.DB.prepare(
        "UPDATE standorte SET name=?,firma=?,strasse=?,plz=?,ort=?,km=?,zweck=?,start_id=?,farbe=?,reihenfolge=?,aktiv=?,standard=?,bemerkung=? WHERE id=? AND user_id=?"
      ).bind(s.name, s.firma, s.strasse, s.plz, s.ort, s.km, s.zweck, s.start_id, s.farbe, s.reihenfolge, s.aktiv, s.standard, s.bemerkung, alt.id, uid).run();
      vorhanden.set(key(s.typ, s.name), { ...alt, ...s });
      r.aktualisiert++;
    } else {
      const ins = await env.DB.prepare(
        "INSERT INTO standorte (typ,name,firma,strasse,plz,ort,km,zweck,start_id,farbe,reihenfolge,aktiv,standard,bemerkung,user_id) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)"
      ).bind(s.typ, s.name, s.firma, s.strasse, s.plz, s.ort, s.km, s.zweck, s.start_id, s.farbe, s.reihenfolge, s.aktiv, s.standard, s.bemerkung, uid).run();
      vorhanden.set(key(s.typ, s.name), { ...s, id: ins.meta.last_row_id });
      r.neu++;
    }
  }
  return r;
}
__name(standorteImport, "standorteImport");
var kmDe = /* @__PURE__ */ __name((n) => (Math.round(n * 10) / 10).toLocaleString("de-DE") + " km", "kmDe");
async function druckSeite(env, jahr, uid) {
  const arr = await fahrtenJahr(env, jahr, uid);
  const total = arr.reduce((a, f) => a + f.km, 0);
  let rows = "";
  MONATE.forEach((m, i) => {
    const p = jahr + "-" + String(i + 1).padStart(2, "0");
    const fs = arr.filter((f) => f.datum.startsWith(p));
    if (!fs.length) return;
    rows += fs.map((f) => `<tr><td>${deDate(f.datum)}</td><td>${hEsc(f.start_text)}</td><td>${hEsc(f.ziel_text)}</td><td>${hEsc(f.zweck)}${f.bemerkung ? "<br><small>" + hEsc(f.bemerkung) + "</small>" : ""}</td><td class="r">${kmDe(f.km)}</td></tr>`).join("") + `<tr class="sum"><td colspan="4">Summe ${m}</td><td class="r">${kmDe(fs.reduce((a, f) => a + f.km, 0))}</td></tr>`;
  });
  const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Fahrtenbuch ${jahr} \u2013 Jahresabschluss</title>
<style>body{font:14px/1.4 system-ui,-apple-system,sans-serif;color:#222;margin:16px}h1{font-size:20px;margin:0 0 4px;color:#004b87}p{margin:0 0 12px;color:#555}
table{width:100%;border-collapse:collapse}th,td{border-bottom:1px solid #ddd;padding:6px 4px;text-align:left;vertical-align:top}th{background:#f2f4f6}.r{text-align:right;white-space:nowrap}
tr.sum td{font-weight:600;background:#fafafa}tr.total td{font-weight:700;border-top:2px solid #004b87}small{color:#666}
.bar{display:flex;gap:8px;margin:0 0 14px}.bar button{font:inherit;font-weight:600;padding:10px 16px;border-radius:10px;border:0;background:#004b87;color:#fff}
@media print{.bar{display:none}body{margin:0}}</style></head><body>
<div class="bar"><button onclick="print()">Drucken</button></div>
<h1>Fahrtenbuch ${jahr} \u2013 Jahresabschluss</h1><p>Dienstfahrten mit dem Privat-PKW \xB7 ${arr.length} Fahrten \xB7 Gesamt ${kmDe(total)}</p>
<table><thead><tr><th>Datum</th><th>Start</th><th>Ziel</th><th>Zweck</th><th class="r">km</th></tr></thead><tbody>${rows || '<tr><td colspan="5">Keine Fahrten.</td></tr>'}
<tr class="total"><td colspan="4">Gesamt-km ${jahr}</td><td class="r">${kmDe(total)}</td></tr></tbody></table>
<script>setTimeout(function(){try{print()}catch(e){}},600)<\/script></body></html>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", ...SEC_HEADERS } });
}
__name(druckSeite, "druckSeite");
async function api(req, env, url) {
  const path = url.pathname;
  const method = req.method;
  const ip = req.headers.get("cf-connecting-ip") || "local";
  if (method !== "GET") {
    const origin = req.headers.get("origin");
    if (origin && origin !== url.origin) return err("Ung\xFCltige Herkunft.", 403);
    if (method !== "DELETE" && !(req.headers.get("content-type") || "").includes("application/json") && path !== "/api/logout")
      return err("JSON erwartet.", 415);
  }
  const body = method === "GET" || method === "DELETE" || path === "/api/logout" ? {} : await req.json().catch(() => ({}));
  if (path === "/api/status") {
    const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM users").first("n");
    const user2 = await currentUser(req, env);
    return json({ setup: n === 0, user: user2 ? user2.username : null });
  }
  if (path === "/api/setup" && method === "POST") {
    if (!env.SETUP_CODE || !safeEqual(str(body.code, 100), env.SETUP_CODE)) return err("Einrichtungscode falsch.", 403);
    const username = str(body.username, 60), password = typeof body.password === "string" ? body.password : "";
    if (username.length < 3) return err("Anmeldename: mindestens 3 Zeichen.");
    if (password.length < 10) return err("Passwort: mindestens 10 Zeichen.");
    if (await env.DB.prepare("SELECT 1 FROM users WHERE username = ?").bind(username).first()) return err("Dieser Anmeldename ist schon vergeben.", 409);
    const salt = randomB64(16);
    const r = await env.DB.prepare("INSERT INTO users (username, pw_hash, salt, iterations) VALUES (?, ?, ?, ?)").bind(username, await hashPassword(password, salt, PBKDF2_ITER), salt, PBKDF2_ITER).run();
    return json({ ok: true }, 200, { "set-cookie": await createSession(env, r.meta.last_row_id) });
  }
  if (path === "/api/login" && method === "POST") {
    const att = await env.DB.prepare("SELECT * FROM login_attempts WHERE ip = ?").bind(ip).first();
    if (att && att.locked_until > Date.now()) return err(`Zu viele Fehlversuche. Bitte in ${LOCK_MIN} Minuten erneut versuchen.`, 429);
    const u = await env.DB.prepare("SELECT * FROM users WHERE username = ?").bind(str(body.username, 60)).first();
    const ok = u && safeEqual(await hashPassword(String(body.password || ""), u.salt, u.iterations), u.pw_hash);
    if (!ok) {
      const fails = (att && att.locked_until <= Date.now() && att.fails >= MAX_FAILS ? 0 : att?.fails || 0) + 1;
      await env.DB.prepare("INSERT INTO login_attempts (ip, fails, locked_until) VALUES (?, ?, ?) ON CONFLICT(ip) DO UPDATE SET fails = excluded.fails, locked_until = excluded.locked_until").bind(ip, fails, fails >= MAX_FAILS ? Date.now() + LOCK_MIN * 6e4 : 0).run();
      return err("Anmeldename oder Passwort falsch.", 401);
    }
    await env.DB.prepare("DELETE FROM login_attempts WHERE ip = ?").bind(ip).run();
    return json({ ok: true }, 200, { "set-cookie": await createSession(env, u.id) });
  }
  if (path === "/api/logout" && method === "POST") {
    const t = getCookie(req, "fb_session");
    if (t) await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(t)).run();
    return json({ ok: true }, 200, { "set-cookie": cookie("", 0) });
  }
  if (path === "/api/export.csv" && method === "GET" && url.searchParams.get("sig")) {
    const uid = await linkOk(env, url, "csv");
    if (!uid) return err("Link abgelaufen. Bitte in der App erneut auf CSV tippen.", 403);
    return csvResponse(env, url.searchParams.get("jahr"), uid);
  }
  const user = await currentUser(req, env);
  if (!user) return err("Bitte anmelden.", 401);
  if (path === "/api/passwort" && method === "POST") {
    const u = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(user.id).first();
    if (!safeEqual(await hashPassword(String(body.alt || ""), u.salt, u.iterations), u.pw_hash)) return err("Altes Passwort falsch.", 403);
    if (typeof body.neu !== "string" || body.neu.length < 10) return err("Neues Passwort: mindestens 10 Zeichen.");
    const salt = randomB64(16);
    await env.DB.prepare("UPDATE users SET pw_hash = ?, salt = ?, iterations = ? WHERE id = ?").bind(await hashPassword(body.neu, salt, PBKDF2_ITER), salt, PBKDF2_ITER, user.id).run();
    await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(user.id).run();
    return json({ ok: true }, 200, { "set-cookie": await createSession(env, user.id) });
  }
  if (path === "/api/standorte.csv" && method === "GET") return standorteCsv(env, user.id);
  if (path === "/api/standorte/import" && method === "POST") {
    const r = await standorteImport(env, user.id, body.rows, body.ueberschreiben !== false);
    if (r.error) return err(r.error);
    return json(r);
  }
  if (path === "/api/standorte" && method === "GET") {
    const { results } = await env.DB.prepare("SELECT * FROM standorte WHERE user_id = ? ORDER BY typ, aktiv DESC, reihenfolge, name").bind(user.id).all();
    return json(results);
  }
  if (path === "/api/standorte" && method === "POST") {
    const { s, error } = standortFromBody(body);
    if (error) return err(error);
    if (s.start_id && !await env.DB.prepare("SELECT 1 FROM standorte WHERE id = ? AND user_id = ?").bind(s.start_id, user.id).first()) s.start_id = null;
    if (s.standard) await env.DB.prepare("UPDATE standorte SET standard = 0 WHERE typ = ? AND user_id = ?").bind(s.typ, user.id).run();
    const r = await env.DB.prepare(
      "INSERT INTO standorte (typ,name,firma,strasse,plz,ort,km,zweck,start_id,farbe,reihenfolge,aktiv,standard,bemerkung,user_id) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)"
    ).bind(s.typ, s.name, s.firma, s.strasse, s.plz, s.ort, s.km, s.zweck, s.start_id, s.farbe, s.reihenfolge, s.aktiv, s.standard, s.bemerkung, user.id).run();
    return json({ id: r.meta.last_row_id });
  }
  let m = path.match(/^\/api\/standorte\/(\d+)$/);
  if (m && method === "PUT") {
    const { s, error } = standortFromBody(body);
    if (error) return err(error);
    if (s.start_id && !await env.DB.prepare("SELECT 1 FROM standorte WHERE id = ? AND user_id = ?").bind(s.start_id, user.id).first()) s.start_id = null;
    if (s.standard) await env.DB.prepare("UPDATE standorte SET standard = 0 WHERE typ = ? AND user_id = ?").bind(s.typ, user.id).run();
    await env.DB.prepare(
      "UPDATE standorte SET typ=?,name=?,firma=?,strasse=?,plz=?,ort=?,km=?,zweck=?,start_id=?,farbe=?,reihenfolge=?,aktiv=?,standard=?,bemerkung=? WHERE id=? AND user_id=?"
    ).bind(s.typ, s.name, s.firma, s.strasse, s.plz, s.ort, s.km, s.zweck, s.start_id, s.farbe, s.reihenfolge, s.aktiv, s.standard, s.bemerkung, Number(m[1]), user.id).run();
    return json({ ok: true });
  }
  if (m && method === "DELETE") {
    const id = Number(m[1]);
    const used = await env.DB.prepare("SELECT COUNT(*) AS n FROM fahrten WHERE ziel_id = ? AND user_id = ?").bind(id, user.id).first("n");
    if (used > 0) return err("Dieser Standort hat schon Fahrten. Bitte stattdessen ausblenden (Haken bei \u201EAktiv\u201C entfernen).", 409);
    await env.DB.prepare("UPDATE standorte SET start_id = NULL WHERE start_id = ? AND user_id = ?").bind(id, user.id).run();
    await env.DB.prepare("DELETE FROM standorte WHERE id = ? AND user_id = ?").bind(id, user.id).run();
    return json({ ok: true });
  }
  if (path === "/api/fahrten" && method === "GET") {
    const jahr = url.searchParams.get("jahr") || (/* @__PURE__ */ new Date()).getFullYear().toString();
    return json(await fahrtenJahr(env, jahr, user.id));
  }
  if (path === "/api/fahrten" && method === "POST") {
    const datum = str(body.datum, 10);
    if (!isDate(datum)) return err("Bitte ein g\xFCltiges Datum angeben.");
    let ziel = null, start = null;
    if (body.ziel_id) ziel = await env.DB.prepare("SELECT * FROM standorte WHERE id = ? AND typ='ziel' AND user_id = ?").bind(Number(body.ziel_id), user.id).first();
    const startId = body.start_id || ziel?.start_id;
    if (startId) start = await env.DB.prepare("SELECT * FROM standorte WHERE id = ? AND user_id = ?").bind(Number(startId), user.id).first();
    if (!start) start = await defaultStart(env, user.id);
    const ziel_text = ziel ? adresseText(ziel) : str(body.ziel_text, 250);
    const zweck = str(body.zweck, 200) || ziel?.zweck || "";
    const km = body.km !== void 0 && body.km !== "" ? num(body.km) : ziel?.km;
    if (!ziel_text) return err("Bitte ein Ziel angeben.");
    if (!zweck) return err("Bitte einen Zweck angeben.");
    if (!(km > 0 && km < 2e3)) return err("Bitte die km angeben.");
    if (!start) return err("Bitte zuerst einen Startort anlegen.");
    const r = await env.DB.prepare("INSERT INTO fahrten (datum, start_text, ziel_id, ziel_text, zweck, km, bemerkung, user_id) VALUES (?,?,?,?,?,?,?,?)").bind(datum, adresseText(start), ziel?.id ?? null, ziel_text, zweck, km, str(body.bemerkung, 300), user.id).run();
    return json({ id: r.meta.last_row_id });
  }
  m = path.match(/^\/api\/fahrten\/(\d+)$/);
  if (m && method === "PUT") {
    const datum = str(body.datum, 10), zweck = str(body.zweck, 200), km = num(body.km);
    const start_text = str(body.start_text, 250), ziel_text = str(body.ziel_text, 250);
    if (!isDate(datum) || !zweck || !(km > 0 && km < 2e3) || !start_text || !ziel_text) return err("Bitte alle Pflichtfelder ausf\xFCllen.");
    await env.DB.prepare("UPDATE fahrten SET datum=?, start_text=?, ziel_text=?, zweck=?, km=?, bemerkung=? WHERE id=? AND user_id=?").bind(datum, start_text, ziel_text, zweck, km, str(body.bemerkung, 300), Number(m[1]), user.id).run();
    return json({ ok: true });
  }
  if (m && method === "DELETE") {
    await env.DB.prepare("DELETE FROM fahrten WHERE id = ? AND user_id = ?").bind(Number(m[1]), user.id).run();
    return json({ ok: true });
  }
  if (path === "/api/links" && method === "GET") {
    const jahr = /^\d{4}$/.test(url.searchParams.get("jahr") || "") ? url.searchParams.get("jahr") : (/* @__PURE__ */ new Date()).getFullYear().toString();
    return json({ csv: await signLink(env, "csv", jahr, user.id), druck: await signLink(env, "druck", jahr, user.id) });
  }
  if (path === "/api/export.csv" && method === "GET") {
    const jahr = url.searchParams.get("jahr") || (/* @__PURE__ */ new Date()).getFullYear().toString();
    return csvResponse(env, jahr, user.id);
  }
  return err("Nicht gefunden.", 404);
}
__name(api, "api");
var SEC_HEADERS = {
  "x-frame-options": "DENY",
  "x-content-type-options": "nosniff",
  "referrer-policy": "same-origin",
  "content-security-policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; frame-ancestors 'none'"
};
var index_default = {
  async fetch(req, env) {
    const url = new URL(req.url);
    try {
      if (url.pathname.startsWith("/api/")) {
        const res = await api(req, env, url);
        for (const [k, v] of Object.entries(SEC_HEADERS)) res.headers.set(k, v);
        return res;
      }
      if (url.pathname === "/druck") {
        const uid = await linkOk(env, url, "druck");
        if (!uid) return new Response("<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width'><p style='font:16px system-ui;margin:20px'>Link abgelaufen. Bitte in der App erneut auf \u201EJahresabschluss drucken\u201C tippen.</p>", { status: 403, headers: { "content-type": "text/html; charset=utf-8", ...SEC_HEADERS } });
        return druckSeite(env, url.searchParams.get("jahr"), uid);
      }
      if (url.pathname === "/manifest.webmanifest") {
        return new Response(JSON.stringify({ name: "Fahrtenbuch", short_name: "Fahrtenbuch", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#004b87", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] }), { headers: { "content-type": "application/manifest+json" } });
      }
      if (url.pathname === "/icon.svg") {
        return new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect width="180" height="180" fill="#004b87"/><path d="M40 112l12-34c2-6 7-10 14-10h48c7 0 12 4 14 10l12 34v24h-14v-10H54v10H40z" fill="#fff"/><circle cx="62" cy="112" r="9" fill="#72a6b1"/><circle cx="118" cy="112" r="9" fill="#72a6b1"/></svg>`, { headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=86400" } });
      }
      return new Response(PAGE, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", ...SEC_HEADERS } });
    } catch (e) {
      console.error(e);
      return err("Interner Fehler.", 500);
    }
  }
};
export {
  index_default as default
};
