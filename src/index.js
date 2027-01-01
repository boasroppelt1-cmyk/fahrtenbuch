var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/index.js
import PAGE from "./page.html";
import SCHEMA from "../schema.sql";

/* App-Icons als PNG (iOS zeigt SVG-Icons auf dem Home-Bildschirm nicht an) */
const ICON_PNG = {
  "/icon-180.png": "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",
  "/icon-192.png": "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",
  "/icon-512.png": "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",
};
function pngResponse(b64) {
  const bin = atob(b64), u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return new Response(u, { headers: { "content-type": "image/png", "cache-control": "public, max-age=86400" } });
}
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
  let s = String(v ?? "");
  // Formel-Injection in Excel verhindern (Werte, die mit = + - @ beginnen)
  if (typeof v === "string" && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
__name(csvEscape, "csvEscape");
var deDate = /* @__PURE__ */ __name((iso) => iso.slice(8, 10) + "." + iso.slice(5, 7) + "." + iso.slice(0, 4), "deDate");
var deNum = /* @__PURE__ */ __name((n) => String(n).replace(".", ","), "deNum");
var LINK_MIN = 30;
var MONATE = ["Januar", "Februar", "M\xE4rz", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
var hEsc = /* @__PURE__ */ __name((s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]), "hEsc");
async function hmac(env, msg) {
  const key = await crypto.subtle.importKey("raw", enc.encode("fb-link:" + (env.LINK_SECRET || env.SETUP_CODE || "")), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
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
  if (!(env.LINK_SECRET || env.SETUP_CODE) || !/^\d{4}$/.test(jahr) || !(exp > Date.now()) || !(uid > 0)) return 0;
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
    // Schutz-Apostroph aus dem eigenen CSV-Export wieder entfernen
    for (const k of Object.keys(x)) if (typeof x[k] === "string" && /^'[=+\-@]/.test(x[k])) x[k] = x[k].slice(1);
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
async function istGesperrt(env, key) {
  const att = await env.DB.prepare("SELECT * FROM login_attempts WHERE ip = ?").bind(key).first();
  return att && att.locked_until > Date.now() ? att : null;
}
__name(istGesperrt, "istGesperrt");
async function fehlversuch(env, key) {
  const att = await env.DB.prepare("SELECT * FROM login_attempts WHERE ip = ?").bind(key).first();
  const fails = (att && att.locked_until <= Date.now() && att.fails >= MAX_FAILS ? 0 : att?.fails || 0) + 1;
  await env.DB.prepare("INSERT INTO login_attempts (ip, fails, locked_until) VALUES (?, ?, ?) ON CONFLICT(ip) DO UPDATE SET fails = excluded.fails, locked_until = excluded.locked_until").bind(key, fails, fails >= MAX_FAILS ? Date.now() + LOCK_MIN * 6e4 : 0).run();
}
__name(fehlversuch, "fehlversuch");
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
    if (await istGesperrt(env, "setup:" + ip)) return err(`Zu viele Fehlversuche. Bitte in ${LOCK_MIN} Minuten erneut versuchen.`, 429);
    if (!env.SETUP_CODE || !safeEqual(str(body.code, 100), env.SETUP_CODE)) {
      await fehlversuch(env, "setup:" + ip);
      return err("Einrichtungscode falsch.", 403);
    }
    await env.DB.prepare("DELETE FROM login_attempts WHERE ip = ?").bind("setup:" + ip).run();
    const username = str(body.username, 60), password = typeof body.password === "string" ? body.password : "";
    if (username.length < 3) return err("Anmeldename: mindestens 3 Zeichen.");
    if (password.length < 10) return err("Passwort: mindestens 10 Zeichen.");
    if (await env.DB.prepare("SELECT 1 FROM users WHERE username = ?").bind(username).first()) return err("Dieser Anmeldename ist schon vergeben.", 409);
    const salt = randomB64(16);
    const r = await env.DB.prepare("INSERT INTO users (username, pw_hash, salt, iterations) VALUES (?, ?, ?, ?)").bind(username, await hashPassword(password, salt, PBKDF2_ITER), salt, PBKDF2_ITER).run();
    return json({ ok: true }, 200, { "set-cookie": await createSession(env, r.meta.last_row_id) });
  }
  if (path === "/api/login" && method === "POST") {
    const name = str(body.username, 60);
    const userKey = "user:" + name.toLowerCase();
    if (await istGesperrt(env, ip) || await istGesperrt(env, userKey)) return err(`Zu viele Fehlversuche. Bitte in ${LOCK_MIN} Minuten erneut versuchen.`, 429);
    const u = await env.DB.prepare("SELECT * FROM users WHERE username = ?").bind(name).first();
    // Auch bei unbekanntem Namen einen Hash rechnen, damit die Antwortzeit nichts verrät
    const hash = await hashPassword(String(body.password || ""), u ? u.salt : "AAAAAAAAAAAAAAAAAAAAAA==", u ? u.iterations : PBKDF2_ITER);
    const ok = u && safeEqual(hash, u.pw_hash);
    if (!ok) {
      await fehlversuch(env, ip);
      await fehlversuch(env, userKey);
      return err("Anmeldename oder Passwort falsch.", 401);
    }
    await env.DB.prepare("DELETE FROM login_attempts WHERE ip = ? OR ip = ?").bind(ip, userKey).run();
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
  "strict-transport-security": "max-age=31536000; includeSubDomains",
  "x-frame-options": "DENY",
  "x-content-type-options": "nosniff",
  "referrer-policy": "same-origin",
  "content-security-policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; frame-ancestors 'none'"
};
// Legt die Tabellen beim ersten Zugriff selbst an (neues Konto = leere Datenbank)
var schemaReady = null;
function ensureSchema(env) {
  if (!schemaReady) {
    const stmts = SCHEMA.replace(/^\s*--.*$/gm, "").split(";").map((t) => t.trim()).filter(Boolean);
    schemaReady = env.DB.batch(stmts.map((t) => env.DB.prepare(t))).catch((e) => {
      schemaReady = null;
      throw e;
    });
  }
  return schemaReady;
}
var index_default = {
  async fetch(req, env) {
    const url = new URL(req.url);
    try {
      if (url.pathname.startsWith("/api/") || url.pathname === "/druck") await ensureSchema(env);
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
        return new Response(JSON.stringify({ name: "Fahrtenbuch", short_name: "Fahrtenbuch", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#004b87", icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }, { src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] }), { headers: { "content-type": "application/manifest+json" } });
      }
      if (ICON_PNG[url.pathname]) return pngResponse(ICON_PNG[url.pathname]);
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
