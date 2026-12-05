// Sends each phone its daily reminder. Run by .github/workflows/notify.yml every 15 minutes.
// Reads the MANTRAS_PUSH secret (the setup key the app shows once), looks at journals/<code>/push in the
// database, and sends to every phone whose time has passed today and hasn't had one yet.
// Set TEST=1 to send to every phone now without marking the day as done.
import webpush from "web-push";

const HOST_RE = /^[a-z0-9-]+(\.[a-z0-9-]+)*\.(firebaseio\.com|firebasedatabase\.app)$/;
const CODE_RE = /^[a-z0-9]{32,64}$/;
// only the browsers' own push services, so a made-up address in the database is never contacted
const PUSH_HOSTS = [/^fcm\.googleapis\.com$/, /^android\.googleapis\.com$/, /(^|\.)push\.apple\.com$/,
  /(^|\.)push\.services\.mozilla\.com$/, /(^|\.)notify\.windows\.com$/];
const WINDOW = 360; // a late run still sends up to 6 hours after the set time
const TITLE = "Update your streaks and read your mantras";

const say = m => console.log(m);
const stop = m => { say("::notice::" + m); process.exit(0); };

export function localNow(tz, at = new Date()) {
  let f;
  try { f = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }); }
  catch (e) { f = new Intl.DateTimeFormat("en-CA", { timeZone: "UTC", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }); }
  const p = Object.fromEntries(f.formatToParts(at).map(x => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, mins: (+p.hour % 24) * 60 + +p.minute };
}
export function isDue(rec, at = new Date()) {
  const m = /^(\d{2}):(\d{2})$/.exec(rec.time || "");
  if (!m) return null;
  const target = +m[1] * 60 + +m[2], now = localNow(rec.tz || "UTC", at);
  return rec.last !== now.date && now.mins >= target && now.mins - target < WINDOW ? now.date : null;
}
export function okEndpoint(ep) {
  try { const u = new URL(ep); return u.protocol === "https:" && PUSH_HOSTS.some(r => r.test(u.hostname)); } catch (e) { return false; }
}
export function readKey(raw) {
  const j = JSON.parse(Buffer.from(String(raw).trim().replace(/^mantras1\./, ""), "base64url").toString("utf8"));
  if (!HOST_RE.test(j.h || "") || !CODE_RE.test(j.c || "") || typeof j.pub !== "string" || typeof j.priv !== "string") throw new Error("bad key");
  return j;
}
function pickMantra(mantras, del) {
  const live = Object.entries(mantras || {}).filter(([id, m]) => m && typeof m.text === "string" && m.text.trim() && !(del && del[id]));
  if (!live.length) return "Tap to open mantras.";
  const t = live[Math.floor(Math.random() * live.length)][1].text.replace(/\s+/g, " ").trim();
  return t.length > 178 ? t.slice(0, 177) + "…" : t;
}

export async function main() {
  const raw = process.env.MANTRAS_PUSH || "";
  if (!raw.trim()) stop("The MANTRAS_PUSH secret isn't added yet, so nothing was sent.");
  let key;
  try { key = readKey(raw); } catch (e) { stop("The MANTRAS_PUSH secret isn't a setup key from the app. Copy it again from Settings > Phone notifications."); }
  const base = `https://${key.h}/journals/${key.c}`;
  const get = async p => { const r = await fetch(`${base}/${p}.json`); if (!r.ok) throw new Error(`database said ${r.status}`); return r.json(); };
  const send = (p, method, body) => fetch(`${base}/${p}.json`, { method, headers: { "Content-Type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
  const [cfg, subs, mantras, del] = await Promise.all(["pushcfg", "push", "mantras", "del"].map(get));
  if (!cfg || cfg.pub !== key.pub) stop("The key in GitHub doesn't match the app. In the app, tap Set up again under Phone notifications, then replace the MANTRAS_PUSH secret.");
  webpush.setVapidDetails("https://github.com/" + (process.env.GITHUB_REPOSITORY || "pdubs3k/mantras"), key.pub, key.priv);
  const test = process.env.TEST === "1" || process.env.TEST === "true";
  let sent = 0, gone = 0, failed = 0, waiting = 0;
  for (const [id, rec] of Object.entries(subs || {})) {
    if (!/^[a-f0-9]{24}$/.test(id) || !rec || !okEndpoint(rec.ep) || !rec.k || !rec.a) continue;
    const day = test ? localNow(rec.tz || "UTC").date : isDue(rec);
    if (!day) { waiting++; continue; }
    const body = JSON.stringify({ title: TITLE, body: pickMantra(mantras, del) });
    try {
      await webpush.sendNotification({ endpoint: rec.ep, keys: { p256dh: rec.k, auth: rec.a } }, body, { TTL: 4 * 3600, urgency: "normal" });
      sent++;
      if (!test) await send(`push/${id}`, "PATCH", { last: day });
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) { gone++; await send(`push/${id}`, "DELETE"); }
      else { failed++; say(`One phone couldn't be reached (${e.statusCode || e.message}).`); }
    }
  }
  say(`Sent ${sent}, not due yet ${waiting}, turned off ${gone}, failed ${failed}${test ? " (test)" : ""}.`);
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch(e => { say("::warning::" + e.message); process.exit(0); });
