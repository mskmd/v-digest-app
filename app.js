"use strict";
/* Pulse for the phone. The runs happen on GitHub; this app starts them and shows the result. The token stays in this phone's storage. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const http = u => /^https:\/\//.test(u || "") ? u : "#", LS = localStorage;
const cfg = {get owner() { return LS.gh_owner || ""; }, get repo() { return LS.gh_repo || ""; }, get token() { return LS.gh_token || ""; }, get auto() { return LS.auto !== "no"; }, get mail() { return LS.mail !== "no"; }};
if (!LS.gloss) { LS.gloss = "1"; LS.removeItem("skin"); }          /* the new design is shown once to everyone; another colour set can be chosen again */
let lang = LS.lang || "en", tab = "videos", R = [], rise = {items: []}, RES = null, rm = "", rf = "wins", marks = JSON.parse(LS.marks || "{}"), dirty = LS.dirty === "1", job = null, feed = [], quiet = LS.sound !== "on", asked = 0;
const F = {scope: "day", plat: "", age: 0, shape: "", moment: false, status: "", sec: "all", q: "", fresh: false, notours: false, clean: false, sort: "rank"};
const t = k => { const x = WORDS[lang][k] ?? k; return typeof x === "string" && x.includes("{") ? x.replace("{ana}", ABOUT?.ana || "").replace("{org}", ABOUT?.org?.[lang] || "") : x; }, ORDER = ["instagram", "tiktok", "facebook", "x"], NAME = {instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook", x: "X"};
const ICON = {instagram: "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm5.300-3.500a1.200 1.200 0 110 2.400 1.200 1.200 0 010-2.400z",
 tiktok: "M16.500 2h-3.400v13.300a2.700 2.700 0 11-2.700-2.700c.3 0 .5 0 .8.1V9.200a6.200 6.200 0 105.300 6.100V8.600a7.600 7.600 0 004.300 1.300V6.500a4.300 4.300 0 01-4.300-4.500z",
 facebook: "M22 12a10 10 0 10-11.600 9.900v-7H7.900V12h2.500V9.800c0-2.500 1.500-3.900 3.800-3.900 1.100 0 2.200.2 2.200.2v2.500h-1.300c-1.200 0-1.600.8-1.600 1.600V12h2.800l-.4 2.900h-2.300v7A10 10 0 0022 12z",
 youtube: "M21.600 7.200a2.500 2.500 0 00-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 002.400 7.200 26 26 0 002 12a26 26 0 00.4 4.800 2.500 2.500 0 001.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 001.800-1.800A26 26 0 0022 12a26 26 0 00-.4-4.800zM10 15V9l5.200 3z",
 x: "M17.700 3h3.100l-6.700 7.700L22 21h-6.200l-4.800-6.300L5.400 21H2.300l7.200-8.200L2 3h6.300l4.400 5.800L17.700 3zm-1.100 16.200h1.700L7.500 4.700H5.600l11 14.500z"};
const ic = p => `<svg class="p ${p}" viewBox="0 0 24 24" role="img" aria-label="${RNET[p]}"><path d="${ICON[p]}"/></svg>`, li = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const L = {saved: "M6 4.500h12v16l-6-4.500-6 4.500z", more: "M5 12h.01M12 12h.01M19 12h.01", videos: "M4 4h7v16H4zM15 4h5v7h-5zM15 15h5v5h-5z", rising: "M3 17l6-6 4 4 8-9M15 6h6v6", results: "M4 20v-7M9.300 20V4.500M14.700 20v-9.500M20 20V8", settings: "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4", pick: "M6 4.500h12v16l-6-4.500-6 4.500z", skip: "M6 6l12 12M18 6L6 18", share: "M12 15V3M8 7l4-4 4 4M5 12v8h14v-8", copy: "M9 9h11v11H9zM5 15H4V4h11v1", open: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6", details: "M12 11v6M12 7.500v.1M12 3a9 9 0 100 18 9 9 0 000-18z", tune: "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4", mute: "M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6", loud: "M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 010 6M19.500 6.500a8 8 0 010 11"};
const n = v => v >= 1e6 ? (v / 1e6).toFixed(v >= 1e8 ? 0 : 1) + "M" : v >= 1e3 ? Math.round(v / 1e3) + "K" : String(v || 0);
const flag = c => /^[A-Z]{2}$/.test(c || "") ? String.fromCodePoint(...[...c].map(x => 127397 + x.charCodeAt())) : "";
const loc = () => ({ar: "ar-EG-u-nu-latn", fr: "fr", es: "es"}[lang] || "en-GB"), tx = (s, k) => s.tr?.[lang]?.[k] || s[k] || "";
const ago = s => { const h = (Date.now() / 1000 - s) / 3600; return new Intl.RelativeTimeFormat(loc(), {numeric: "auto", style: "short"}).format(...(h < 1 ? [-Math.round(h * 60), "minute"] : h < 48 ? [-Math.round(h), "hour"] : [-Math.round(h / 24), "day"])); };
const day = s => new Intl.DateTimeFormat(loc(), {weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"}).format(s * 1000);
function toast(m, ms = 2300) { const e = $("#toast"); e.textContent = m; e.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove("show"), ms); }

/* ---------- storage on the phone ---------- */
const DB = new Promise((ok, no) => { const q = indexedDB.open("pulse", 1); q.onupgradeneeded = () => q.result.createObjectStore("s"); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
const db = async (mode, f) => { const d = await DB; return new Promise((ok, no) => { const x = d.transaction("s", mode), r = f(x.objectStore("s")); x.oncomplete = () => ok(r?.result); x.onerror = () => no(x.error); }); };
const get = k => db("readonly", s => s.get(k)).catch(() => null), put = (k, v) => db("readwrite", s => s.put(v, k)).catch(() => {}), del = k => db("readwrite", s => s.delete(k)).catch(() => {}), keys = () => db("readonly", s => s.getAllKeys()).catch(() => []);

/* ---------- GitHub ---------- */
async function gh(path, {body, method, raw, etag} = {}) {
  if (!cfg.token || !cfg.owner || !cfg.repo) throw Object.assign(new Error("setup"), {code: 1});
  let r;
  try { r = await fetch(`https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/${path}`, {method: method || (body ? "POST" : "GET"), cache: "no-store", headers: {Authorization: `Bearer ${cfg.token}`, Accept: raw ? "application/vnd.github.raw+json" : "application/vnd.github+json"}, body: body ? JSON.stringify(body) : undefined}); }
  catch { throw Object.assign(new Error("offline"), {code: 0}); }
  if (!r.ok) throw Object.assign(new Error("GitHub " + r.status), {code: r.status});
  return raw ? r.blob() : r.status === 204 || r.status === 202 ? {} : r.json().catch(() => ({}));
}
const why = e => ({0: t("offline"), 1: t("setupT"), 401: t("e401"), 403: t("e403"), 404: t("e404")}[e.code] || e.message);
const fromB64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, "")), c => c.charCodeAt(0)));
const toB64 = s => { let o = ""; for (const b of new TextEncoder().encode(s)) o += String.fromCharCode(b); return btoa(o); };

/* a small zip reader: the run and its covers come in one file */
async function unzip(blob) {
  const v = new DataView(await blob.arrayBuffer()), out = {}; let e = v.byteLength - 22;
  while (e > 0 && v.getUint32(e, true) !== 0x06054b50) e--;
  let p = v.getUint32(e + 16, true);
  for (let i = v.getUint16(e + 10, true); i > 0; i--) {
    const how = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), at = v.getUint32(p + 42, true), name = new TextDecoder().decode(new Uint8Array(v.buffer, p + 46, nl));
    const from = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true), b = new Blob([new Uint8Array(v.buffer, from, size)]);
    out[name] = how ? await new Response(b.stream().pipeThrough(new DecompressionStream("deflate-raw"))).blob() : b;
    p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
  }
  return out;
}

/* ---------- fetching ---------- */
let syncing = false, trouble = null;
async function sync(loud) {
  if (syncing) return; syncing = true; asked = Date.now();
  try {
    const idx = JSON.parse(await (await gh("contents/index.json?ref=app-data", {raw: true})).text()), have = await keys(); trouble = idx.problem || null; IDX = {runs: idx.runs, archive: idx.archive, desk: idx.desk, spent: idx.spent || {}}; keepLS("idx", IDX); try { LIM = {...LIM, ...JSON.parse(await (await gh("contents/limits.json", {raw: true})).text())}; keepLS("limits", LIM); } catch {}
    const want = (idx.runs || []).filter(r => r.at > idx.runs[0].at - 86400).slice(0, 3);
    let fresh = false;
    for (const r of want) {
      if (have.includes("run:" + r.at)) continue;
      if (!R.length) $("#main").innerHTML = `<div class="empty">${t("getting")}</div>`;
      try { await fetchRun(r.at); } catch (e) { if (e.code === 404) continue; throw e; } fresh = true;
    }
    for (const k of have) if (k.startsWith("run:") && !want.some(r => k === "run:" + r.at) && !(+k.slice(4) > Date.now() / 1000 - 15 * 86400 && (idx.runs || []).some(r => k === "run:" + r.at))) await del(k);
    if ((idx.rising || 0) !== rise.at) { rise = JSON.parse(await (await gh("contents/rising.json?ref=app-data", {raw: true})).text()); await put("rising", rise); fresh = true; }
    if ((idx.results || 0) > (RES?.stamp || 0)) { RES = {...JSON.parse(await (await gh("contents/results.json?ref=app-data", {raw: true})).text()), stamp: idx.results}; await put("results", RES); fresh = true; }
    try {                                                            /* the counts made with Check now on a Mac */
      const L = JSON.parse(await (await gh("contents/live_results.json?ref=app-marks", {raw: true})).text());
      if (RES && L.at > (RES.live || 0)) { const by = Object.fromEntries(RES.posts.map(p => [p.k, p])); for (const p of L.posts) by[p.k] = {...by[p.k], ...p, ...(by[p.k]?.had ? {had: by[p.k].had} : {}), tk: p.seen || 0}; RES = {...RES, posts: Object.values(by), live: L.at, at: L.at}; await put("results", RES); fresh = true; }
    } catch {}
    await syncMarks(); if (fresh || !R.length) await load();
    if ($("#feed").hidden) draw(); else head();
  } catch (e) { if (e.code === 1) tab = "settings"; else if (loud || e.code) toast(why(e), 4200); if (!R.length) draw(); }
  finally { syncing = false; }
}
async function load() {
  const ks = (await keys()).filter(k => k.startsWith("run:")).sort().reverse(); R = []; for (const k of ks) { const r = await get(k); if (r) R.push(r); }
  RES = await get("results") || RES; rise = await get("rising") || rise; for (const x of rise.items) x.k = x.k || idOf(x);
}
/* rising videos carry no short key; their cover is found through the address */
const idOf = x => md5(x.url).slice(0, 16);
const urls = new Map();
function pic(k) { if (urls.has(k)) return urls.get(k); for (const r of R) if (r.pics[k]) { const u = URL.createObjectURL(r.pics[k]); urls.set(k, u); return u; } return ""; }

/* ---------- picks, shared with the Macs ---------- */
const newer = (a, b) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = !a[k] ? b[k] : !b[k] ? a[k] : (a[k].t || 0) >= (b[k].t || 0) ? a[k] : b[k]; return o; };
const keepMarks = () => { LS.marks = JSON.stringify(marks); LS.dirty = dirty ? "1" : ""; };
async function syncMarks(again) {
  let f, there = {};
  try { f = await gh("contents/marks.json?ref=app-marks"); there = JSON.parse(fromB64(f.content) || "{}"); } catch (e) { if (e.code !== 404) throw e; }
  marks = newer(marks, there); const old = Date.now() / 1000 - 90 * 86400; for (const k in marks) if ((marks[k].t || 0) < old) delete marks[k];
  keepMarks(); if (!dirty) return;
  try { dirty = false; await gh("contents/marks.json", {method: "PUT", body: {message: "Picks [skip ci]", branch: "app-marks", content: toB64(JSON.stringify(marks)), ...(f ? {sha: f.sha} : {})}}); keepMarks(); }
  catch (e) { dirty = true; keepMarks(); if (e.code === 409 && !again) return syncMarks(true); if (e.code === 403 || e.code === 404) toast(t("marksNo"), 4500); }
}
function mark(s, d) {
  const k = s.k, m = marks[k] = {...marks[k], title: s.ar || s.en, ...d, t: Math.floor(Date.now() / 1000)}; dirty = true; keepMarks();
  clearTimeout(mark.t); mark.t = setTimeout(() => syncMarks().catch(() => {}), 4000); return m;
}
/* any copy of the story may carry the pick; the newest word counts */
const mk = s => Object.assign({}, ...(s.posts || [s]).map(p => marks[p.k]).filter(Boolean).sort((a, b) => (a.t || 0) - (b.t || 0))), st = s => { const m = mk(s); return m.status === "picked" && (m.at || m.t || 0) < Date.now() / 1000 - 7 * 86400 ? "" : m.status || ""; };          /* a saved story stays for seven days */

/* ---------- stories ---------- */
/* the runs that are shown: the last day, the last week, or one run */
function scoped() { const now = Date.now() / 1000; if (/^\d+$/.test(F.scope)) { const x = R.filter(r => r.d.at === +F.scope); if (x.length) return x; } const x = R.filter(r => r.d.at > (F.scope === "week" ? now - 7 * 86400 : (R[0]?.d.at || 0) - 86400)); return x.length ? x.slice(0, F.scope === "week" ? 99 : 3) : R.slice(0, 1); }
function stories() {
  const R = scoped(), seen = new Set(), out = [], fresh = {}, readAt = {}, w = R[0]?.d.fc, now = Date.now() / 1000;            /* newest run first; it also brings new view counts for stories shown earlier */
  for (const r of R) {
    for (const s of r.d.stories) {
      if (s.posts.some(p => seen.has(p.k))) continue; s.posts.forEach(p => seen.add(p.k)); s.k = s.posts[0].k; s.clips = r.d.clips; if (isOld(s)) s.sec = "old";
      for (const p of s.posts) if (fresh[p.k] > p.views) { s.total += fresh[p.k] - p.views; p.views = fresh[p.k]; }
      s.age = Math.max(0, now - Math.min(...s.posts.map(p => p.t))) / 3600; const t0 = Math.min(...s.posts.map(p => p.t)), at = Math.max(r.d.at, ...s.posts.map(p => readAt[p.k] || 0)); s.chance = s.total >= 1e6 ? 1 : w && now - t0 < 216e3 ? chance(w, s.posts.every(p => p.platform === "x"), s.total, (at - t0) / 3600) : null; out.push(s);
    }
    for (const [k, v] of Object.entries(r.d.again || {})) if (v > (fresh[k] || 0)) { fresh[k] = v; readAt[k] = r.d.at; }
  }
  return out.sort((a, b) => b.rank - a.rank);
}
const leftOut = () => { const seen = new Set(stories().flatMap(s => s.posts.map(p => p.k))); return scoped().flatMap(r => r.d.left.map(p => single(p, r.d.clips))).filter(s => !seen.has(s.k) && seen.add(s.k)); };
const single = (p, clips) => ({k: p.k, tr: p.tr, ar: p.ar || "", en: p.en, sec: "left", score: p.score, total: p.views, age: Math.max(0, (Date.now() / 1000 - p.t) / 3600), speed: p.speed ?? Math.round(p.views / Math.max(1, (Date.now() / 1000 - p.t) / 3600)), pages: 1, arab_pages: 1, chk: p.chk || "", old: p.old, bad: p.bad, cc: p.cc || "", arab: p.arab, shows: "", rank: 0, posts: [p], clips, hist: p.hist, chance: p.chance, state: p.state, was: p.was, checked: p.checked, t: p.t});
const risers = () => rise.items.map(x => single(x, R[0]?.d.clips || []));
/* how old the video itself is: the moment it was first seen online, not the moment of this post */
const span = s => { const h = Math.max(0, s / 3600), [v, u] = h < 1 ? [Math.round(h * 60), "minute"] : h < 48 ? [Math.round(h), "hour"] : h < 24 * 60 ? [Math.round(h / 24), "day"] : h < 24 * 700 ? [Math.round(h / 730), "month"] : [Math.round(h / 8766), "year"]; return new Intl.NumberFormat(loc(), {style: "unit", unit: u, unitDisplay: "long"}).format(v); };
const born = s => { const t0 = s.t || Math.min(...s.posts.map(p => p.t)), o = s.old; return ["yes", "recent"].includes(o?.sure) ? Math.min(t0, o.t || t0 - o.days * 86400) : t0; };
const ageTag = s => `<span class="pos age ${s.old?.sure === "yes" ? "old" : Date.now() / 1000 - born(s) > 172800 ? "late" : ""}" title="${new Date(born(s) * 1000).toLocaleString(loc())}">${span(Date.now() / 1000 - born(s))}</span>`;
const isOld = s => s.old?.sure === "yes";
const title = s => mk(s).ar || s.ar || s.en || s.posts[0].text;
function pickList() {
  let l = F.sec === "left" ? leftOut() : F.sec === "picked" ? [...stories(), ...risers(), ...leftOut()].filter((s, i, a) => ["picked", "produced"].includes(st(s)) && a.findIndex(x => x.k === s.k) === i) : stories().filter(s => F.sec === "all" ? s.sec !== "old" || F.q : s.sec === F.sec);
  if (/^https?:\/\//.test(F.q)) { const code = u => (u.match(/\/(?:reel|reels|p|video|videos|status|v)\/(?:[^/]*[a-z][^/]*\/)?([\w-]+)\/?(?:[?#]|$)/) || u.match(/[?&]v=([\w-]+)/) || [])[1], c = code(F.q); return [...stories(), ...risers(), ...leftOut()].filter(s => s.posts.some(p => c && code(p.url) === c)).slice(0, 1); }
  if (F.sec !== "picked") l = l.filter(s => F.status ? st(s) === F.status : st(s) !== "skipped"); if (F.plat) l = l.filter(s => s.posts.some(p => p.platform === F.plat)); if (F.age) l = l.filter(s => s.age <= F.age); if (F.shape) l = l.filter(s => s.shape === F.shape); if (F.moment) l = l.filter(s => s.moment === "yes");
  if (F.fresh) l = l.filter(s => !s.arab_pages); if (F.notours) l = l.filter(s => !s.ours); if (F.clean) l = l.filter(s => !s.chk);
  if (F.q) { const q = F.q.toLowerCase(); l = l.filter(s => (title(s) + s.en + s.cc + s.posts.map(p => p.page + p.text).join(" ")).toLowerCase().includes(q)); }
  const by = {rank: null, total: (a, b) => b.total - a.total, speed: (a, b) => b.speed - a.speed, age: (a, b) => a.age - b.age, spread: (a, b) => b.pages - a.pages, reach: (a, b) => (b.reach || 0) - (a.reach || 0)}[F.sort]; return by ? [...l].sort(by) : l;
}

/* ---------- pieces ---------- */
/* the chance to reach 1M (400K for a story that is only on X), from the weights of the newest run */
const chance = (w, x, v, h) => { const g = x ? 4e5 : 1e6; if (v >= g) return 1; if (!w?.length) return null; const z = w[0] + w[1] * Math.log2(Math.max(v / g, .001)) + w[2] * Math.log2(Math.max(h, 2)); return Math.min(.97, 1 / (1 + Math.exp(-z))); };
const odds = s => { const c = s.chance; if (c == null || c >= 1) return ""; const p = Math.round(c * 100); return `<span class="odds ${c >= .5 ? "hi" : c >= .2 ? "mid" : "lo"}" title="${t("oddsD")}">${p < 5 ? "<5" : p}% ${t("oddsTo")} ${s.posts.every(p => p.platform === "x") ? "400K" : "1M"}</span>`; };
const origin = s => { const o = s.origin; if (!o) return ""; const f = o.how === "credit" ? o.first : null, a = (x, n) => x ? `<a dir="ltr" target="_blank" rel="noreferrer" href="${esc(http(x))}">${esc(n || x.replace(/^https?:\/\/(www\.)?/, "").slice(0, 40))}</a>` : `<b dir="auto">${esc(n)}</b>`; return `<h2>${t("origin")}</h2><p class="src">${ic(o.platform)} ${a(o.url, o.who)}, ${o.how === "credit" ? t("oCredit") + (o.n > 1 ? ` (${o.n})` : "") : `${ago(o.t)}. ${t("oFirst")}`}</p>${f && f.url !== o.url ? `<p class="src dim">${ic(f.platform)} ${a(f.url, f.who)}, ${ago(f.t)}. ${t("oFirst")}</p>` : ""}`; };
const road = s => { const w = Math.min(1, s.total / 1e6), by = {}; s.posts.forEach(p => by[p.platform] = (by[p.platform] || 0) + p.views); const sum = Object.values(by).reduce((a, b) => a + b, 0) || 1; return `<div class="road">${ORDER.filter(p => by[p]).map(p => `<i class="${p}" style="width:${by[p] / sum * w * 100}%"></i>`).join("")}</div>`; };
const tag = s => s.ours ? ["ours", t("ours")] : s.bad ? ["old", t("check")] : s.state === "up" ? ["up", t("up")] : s.state === "in" ? ["in", t("inn")] : s.state === "slow" ? ["slow", t("slow")] : s.chk && !isOld(s) ? ["", t("check")] : null;
const tagH = s => { const c = tag(s); return c ? `<span class="tag ${c[0]}">${c[1]}</span>` : ""; };
const plats = s => ORDER.filter(p => s.posts.some(x => x.platform === p)).map(ic).join("");
const img = (s, c = "") => { const u = pic(s.k); return u ? `<img ${c} loading="lazy" decoding="async" alt="" src="${u}">` : ""; };
function line(x) {
  const pts = [[x.t, 0], ...x.hist], end = Math.max(pts.at(-1)[0], x.t + 86400), X = a => 4 + (a - x.t) / (end - x.t) * 192, Y = v => 44 - Math.min(1, v / 1e6) * 38;
  return `<svg class="line ${x.posts[0].platform}" viewBox="0 0 200 48" aria-hidden="true"><path class="goal" d="M0 6H200"/><path d="M${pts.map(p => `${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join("L")}"/>${pts.slice(1).map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3"/>`).join("")}</svg>`;
}
const hero = s => `<button class="hero ${st(s)}" data-i="0">${img(s)}<span class="top">${ageTag(s)}${tagH(s)}</span><span class="say"><strong dir="auto">${esc(title(s))}</strong><span class="st"><b>${n(s.total)}</b> ${n(s.speed)}${t("perH")}<span class="plats">${plats(s)}</span></span>${road(s)}</span></button>`;
const card = (s, i) => `<button class="card ${st(s)}" data-i="${i}"><span class="pic">${img(s)}${ageTag(s)}${tagH(s)}<span class="num"><b>${n(s.total)}</b><span>${n(s.speed)}${t("perH")}</span></span><span class="plats">${plats(s)}</span></span>${s.hist ? "" : road(s)}<span class="cap">${s.hist ? line(s) : ""}<strong dir="auto">${esc(title(s))}</strong><span class="meta">${odds(s)} ${flag(s.cc)} ${s.hist && s.checked ? `${t("before")} ${n(s.was)}${t("perH")}` : `${s.pages} ${s.pages > 1 ? t("pages") : t("page")}`}${s.arab_pages ? "" : `<br><em>${t("notArab")}</em>`}</span></span></button>`;

/* ---------- screens ---------- */
function head() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"; document.documentElement.dataset.theme = LS.theme || "dark"; document.documentElement.dataset.skin = LS.skin || "petrol"; $("meta[name=theme-color]").content = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim(); document.body.classList.toggle("on", !!job);
  $("#run").textContent = job ? t("running") : t("run"); $("#when").textContent = R.length ? ago(R[0].d.at) : cfg.token ? t("never") : ""; $("#stop").textContent = t("stop");
  const hot = rise.items.filter(x => (x.state === "up" || x.state === "in") && !x.bad && marks[x.k]?.status !== "skipped").length;
  $("#nav").innerHTML = ["videos", "saved", "rising", "results", "more"].map(k => `<button data-tab="${k}" aria-selected="${tab === k}">${li(L[k])}${t({saved: "saved1", more: "more1"}[k] || k)}${k === "saved" && savedKeys().length ? `<small class="calm">${savedKeys().length}</small>` : k === "rising" && hot ? `<small>${hot}</small>` : ""}</button>`).join("");
  $("#prog").hidden = !job;
  if (job) { const m = (Date.now() - job.t0) / 60000, whole = {rising: 2, light: 11, full: 14}[job.kind] || 14; $("#prog i").style.width = Math.max(3, Math.min(96, m / whole * 100)) + "%"; $("#prog span").textContent = `${t(job.kind === "rising" ? "risingRun" : job.kind || "running")}, ${Math.floor(m)} ${t("min")}`; }
}
function draw() { if (tab === "settings") { tab = "more"; more = "settings"; } if (tab !== "results") REP = null; document.body.classList.toggle("rep", !!REP); head(); ({videos, saved: savedTab, rising, results, more: moreTab})[tab](); }
function videos() {
  const set = F.scope !== "day" || F.plat || F.age || F.shape || F.moment || F.status || F.q || F.fresh || F.notours || F.clean || F.sort !== "rank", keep = $(".chips")?.scrollLeft || 0;
  feed = pickList();
  $("#main").innerHTML = `<div class="chips"><button class="tune ${set ? "set" : ""}" id="tune" aria-label="${t("search")}">${li(L.tune)}</button>${["all", "top", "arab", "world", "more", "old", "left"].map(k => `<button data-sec="${k}" aria-pressed="${F.sec === k}">${t(k)}</button>`).join("")}</div>` +
    (feed.length ? (F.sec === "all" && !F.q && F.sort === "rank" && feed.length > 4 ? hero(feed[0]) + `<div class="grid">${feed.map((s, i) => i ? card(s, i) : "").join("")}</div>` : `<div class="grid">${feed.map(card).join("")}</div>`) : `<div class="empty">${R.length ? (/^https?:/.test(F.q) ? t("linkNo") : F.sec === "picked" ? t("noPicks") : t("nothing")) : t("none")}${set ? `<button id="reset">${t("reset")}</button>` : ""}</div>`);
  $(".chips").scrollLeft = keep;
}
function rising() {
  const all = risers().filter(s => st(s) !== "skipped"), G = [["rArab", all.filter(s => s.arab)], ...[["up", ["up", "in"]], ["wait", ["new", "steady"]], ["slow", ["slow"]]].map(([k, v]) => [k, all.filter(s => !s.arab && v.includes(s.state))])]; feed = G.flatMap(g => g[1]); let i = 0;
  $("#main").innerHTML = `<div class="pad"><p>${t("risingIntro")}</p><button class="btn" data-run="rising" ${job || !all.length ? "disabled" : ""}>${t("risingRun")}, $0.02</button>${rise.at ? `<span class="dim">${t("lastLook")} ${ago(rise.at)}</span>` : ""}</div>` +
    (all.length ? G.map(([k, l]) => l.length ? `<h2 class="band">${t(k)} <small>${l.length}</small></h2>${k === "rArab" ? `<p class="dim">${t("rArabNote")}</p>` : ""}<div class="grid">${l.map(s => card(s, i++)).join("")}</div>` : "").join("") : `<div class="empty">${t("risingNone")}</div>`);
}
/* the tracked stories of a month, as on the Macs */
const monthOf = s => new Date((s + 10800) * 1000).toISOString().slice(0, 7), monthName = m => new Intl.DateTimeFormat(loc(), {month: "long", year: "numeric"}).format(new Date(m + "-15"));
const fate = w => !("had" in w) ? "early" : !w.had || !w.had.length ? "miss" : ["left", "more", "rising", "old"].includes(w.had[1]) ? "low" : w.had[0] < w.t ? "first" : "after";
const bare = x => x.replace(/\s*#\S+/g, "").trim(), ofMonth = () => (RES?.posts || []).filter(p => monthOf(p.t) === rm).sort((a, b) => b.v - a.v);
let rs = "views";
const RSORT = {views: (a, b) => b.v - a.v, least: (a, b) => a.v - b.v, newest: (a, b) => b.t - a.t, oldest: (a, b) => a.t - b.t, kind: (a, b) => (t("shapes")[a.s] || "").localeCompare(t("shapes")[b.s] || "", lang) || b.v - a.v,
  missed: (a, b) => ["miss", "low", "after", "first", "early"].indexOf(fate(a)) - ["miss", "low", "after", "first", "early"].indexOf(fate(b)) || b.v - a.v};
async function covers() {                             /* one after the other, and kept on the phone */
  for (const e of $$("[data-cover]")) {
    const k = e.dataset.cover; if (!e.isConnected || !/^[0-9a-f]{16}$/.test(k)) continue;
    let b = await get("cover:" + k); if (!b) try { b = await gh(`contents/covers/${k}.jpg?ref=app-data`, {raw: true}); b = b.slice(0, b.size, "image/jpeg"); await put("cover:" + k, b); } catch { continue; }
    const u = URL.createObjectURL(b); e.onload = () => URL.revokeObjectURL(u); e.src = u;
  }
}
function settings() {
  const d = R[0]?.d, c = d?.cost;
  $("#main").innerHTML = `<form class="pad" id="conf">${cfg.token ? "" : `<h2>${t("setupT")}</h2>`}
   <label class="f">${t("repo")}<input name="repo" dir="ltr" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="owner/repository" value="${esc(cfg.owner ? cfg.owner + "/" + cfg.repo : "")}" required></label>
   <label class="f">${t("token")}<small>${t("tokenD")}</small><input name="token" type="password" dir="ltr" autocomplete="off" placeholder="${cfg.token ? t("tokenNew") : "github_pat_..."}" ${cfg.token ? "" : "required"}></label><button class="btn go">${t("save")}</button>
   <label class="f">${t("lang")}<select id="lang">${Object.entries({en: "English", ar: "العربية", fr: "Français", es: "Español"}).map(([k, v]) => `<option value="${k}" ${lang === k ? "selected" : ""}>${v}</option>`).join("")}</select></label><label class="f">${t("theme")}<select id="theme"><option value="dark">${t("dark")}</option><option value="light" ${LS.theme === "light" ? "selected" : ""}>${t("lightT")}</option></select></label><label class="f">${t("colors")}<select id="skin">${["petrol", "onyx", "midnight", "cobalt", "oud", "jade", "lilac", "pine", "ink", "plum", "slate", "sand", "wine"].map(k => `<option value="${k}" ${(LS.skin || "petrol") === k ? "selected" : ""}>${t("skin_" + k)}</option>`).join("")}</select></label>
   <label class="k"><span>${t("auto")}<small>${t("autoD")}</small></span><input type="checkbox" id="auto" ${cfg.auto ? "checked" : ""}></label>
   ${cfg.token ? `<div class="f">${t("limT")}<small style="display:block">${t("limD")}</small></div><div class="two">${[["pulse", "limP"], ["media", "limM"]].map(([k, l]) => `<label class="f">${t(l)}<input data-limit="${k}" type="number" inputmode="decimal" min="0" max="999" step="1" value="${LIM[k]}"></label>`).join("")}</div>` : ""}
   <button type="button" class="btn" id="sharepicks">${t("sharePicks")}</button><button type="button" class="btn" id="refresh">${t("refresh")}</button><button type="button" class="btn" id="clear">${t("clear")}</button>
   ${c ? `<div class="tiles"><div><b>$${(c.apify + c.claude).toFixed(2)}</b><span>${t("lastCost")}</span></div>${c.credit != null ? `<div><b>$${c.credit.toFixed(2)}</b><span>${t("credit")}</span></div>` : ""}</div>` : ""}</form>`;
}

/* ---------- the feed ---------- */
const shot = (s, i) => `<article class="shot" data-i="${i}">${img(s, 'class="back"')}${img(s)}<div class="txt"><div class="flags">${ageTag(s)}${tagH(s)}</div><strong dir="auto">${esc(title(s))}</strong><div class="st"><b>${n(s.total)}</b> ${n(s.speed)}${t("perH")}, ${flag(s.cc)} ${s.pages} ${s.pages > 1 ? t("pages") : t("page")}</div>${road(s)}</div>
  <div class="rail">${[["pick", st(s) === "picked" ? "unpick" : "pick"], ["skip", "skip"], ["share", "share"], ["copy", "copy"], ["open", "open"], ["details", "details"]].map(([a, w]) => `<button data-act="${a}" class="${w === "unpick" ? "on" : ""}">${li(L[a])}${t(w)}</button>`).join("")}</div></article>`;
let eye, here = -1;
function openFeed(i) {
  const f = $("#feed"); f.innerHTML = `<button class="x-close" data-close aria-label="${t("close")}">${li("M6 6l12 12M18 6L6 18")}</button><button class="sound" data-sound aria-label="sound">${li(quiet ? L.mute : L.loud)}</button>` + feed.map(shot).join("");
  f.hidden = false; document.body.style.overflow = "hidden"; history.pushState({feed: 1}, ""); here = -1;
  $$(".shot", f)[i]?.scrollIntoView({behavior: "instant"});
  eye?.disconnect(); eye = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) enter(+e.target.dataset.i); }), {root: f, threshold: .6}); $$(".shot", f).forEach(x => eye.observe(x));
}
function closeFeed() { eye?.disconnect(); $("#feed").hidden = true; $("#feed").innerHTML = ""; document.body.style.overflow = ""; const i = here; here = -1; const y = scrollY; draw(); scrollTo(0, y); $(`#main [data-i="${i}"]`)?.scrollIntoView({block: "nearest"}); }
const clips = new Map();
function clip(k) {                                   /* the preview file, kept for the last 14 videos */
  if (!clips.has(k)) { clips.set(k, gh(`contents/clips/${k}.mp4?ref=app-data`, {raw: true}).then(b => URL.createObjectURL(b.slice(0, b.size, "video/mp4"))).catch(e => { clips.delete(k); throw e; }));
    if (clips.size > 14) { const [o, u] = clips.entries().next().value; clips.delete(o); u.then(URL.revokeObjectURL).catch(() => {}); } }
  return clips.get(k);
}
const clipOf = s => s && s.posts.find(p => s.clips?.includes(p.k))?.k;
async function enter(i) {
  if (i === here) return; here = i; const s = feed[i], box = $(`.shot[data-i="${i}"]`); $$("#feed video").forEach(v => { v.pause(); v.removeAttribute("src"); v.load(); v.remove(); }); $$(".wait,.away").forEach(x => x.remove());
  const k = clipOf(s), away = () => { if (here === i && !$(".away", box)) box.insertAdjacentHTML("beforeend", `<button class="away" data-act="open">${t("noPrev").replace("{p}", NAME[s.posts[0].platform])}</button>`); };
  if (!k) return away();
  if (!cfg.auto) { box.insertAdjacentHTML("beforeend", `<button class="away" data-play>${t("see")}</button>`); return; }
  play(i, k, box, away);
}
async function play(i, k, box, away) {
  box.insertAdjacentHTML("beforeend", '<div class="wait"></div>');
  try {
    const u = await clip(k); if (here !== i) return; $(".wait", box)?.remove();
    const v = document.createElement("video"); Object.assign(v, {src: u, loop: true, playsInline: true, muted: quiet}); v.onerror = () => { v.remove(); away(); }; $(".txt", box).before(v); v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
    const nx = clipOf(feed[i + 1]); if (nx && cfg.auto) clip(nx).catch(() => {});
  } catch (e) { $(".wait", box)?.remove(); if (e.code === 0) toast(why(e)); away(); }
}
async function copy(x) { try { await navigator.clipboard.writeText(x); toast(t("copied")); } catch { toast(x, 5000); } }
async function share(x) { if (navigator.share) { try { await navigator.share({text: x}); } catch {} } else copy(x); }
function act(a, s, box) {
  if (a === "copy") return copy(title(s));
  if (a === "share") return share(`${title(s)}\n${s.posts[0].url}`);
  if (a === "open") return window.open(http(s.posts[0].url), "_blank", "noreferrer");
  if (a === "details") return details(s);
  const want = {pick: "picked", skip: "skipped", produced: "produced"}[a], now = st(s) === want ? "" : want; mark(s, {status: now, snap: undefined, ...(now === "picked" ? {at: Math.floor(Date.now() / 1000), ...(s.hist ? {snap: (({k, cover, video, ...x}) => x)(rise.items.find(x => x.k === s.k) || {})} : {})} : {})}); navigator.vibrate?.(12); toast(now ? t({picked: "pickedT", skipped: "skippedT", produced: "produced"}[now]) : t("undone"));
  if (box) { const b = $("[data-act=pick]", box); b.className = st(s) === "picked" ? "on" : ""; b.innerHTML = li(L.pick) + t(st(s) === "picked" ? "unpick" : "pick"); if (now === "skipped") box.nextElementSibling?.scrollIntoView({behavior: "smooth"}); }
}

/* ---------- sheets ---------- */
function sheet(h) { const s = $("#sheet"); s.innerHTML = h; s.hidden = $("#shade").hidden = false; s.scrollTop = 0; history.pushState({sheet: 1}, ""); }
function hideSheet() { $("#sheet").hidden = $("#shade").hidden = true; }
function details(s) {
  const p = s.posts[0], m = mk(s);
  sheet(`<h2 dir="auto" style="font-size:19px;line-height:1.5;text-align:right">${esc(title(s))}</h2><div class="facts"><div><b>${n(s.total)}</b><span>${t("views")}</span></div><div><b>${n(s.speed)}</b><span>${t("perHour")}</span></div>${s.score ? `<div><b>${s.score}</b><span>${t("score")}</span></div>` : ""}</div>${odds(s) ? `<p>${odds(s)}</p>` : ""}
   ${s.ours ? `<div class="alert done"><h2>${t("ours")}</h2><p>${n(s.ours.views)}, ${ago(s.ours.t)}. <a target="_blank" rel="noreferrer" href="${esc(http(s.ours.url))}">${t("see")}</a></p></div>` : ""}
   ${s.chk ? `<div class="alert ${isOld(s) ? "old" : ""}"><h2>${t("checkT")}</h2><p dir="auto">${esc(tx(s, "chk"))}</p>${s.old ? `<p>${t("oldT").replace("{n}", s.old.days)}. ${s.old.url ? `<a target="_blank" rel="noreferrer" href="${esc(http(s.old.url))}">${t("see")}</a>` : ""}</p>` : ""}</div>` : ""}
   ${s.shows ? `<h2>${t("shows")}</h2><p dir="auto">${esc(tx(s, "shows"))}</p>${s.moment ? `<p class="dim">${t({yes: "momentYes", partly: "momentPartly"}[s.moment] || "momentNo")}</p>` : ""}` : ""}${s.hist ? line(s) : ""}
   ${origin(s)}<h2>${t("posted")}</h2><div class="who">${s.posts.map(x => `${ic(x.platform)}<a dir="ltr" target="_blank" rel="noreferrer" href="${esc(http(x.url))}">${esc(x.page)}</a><span>${n(x.views)}</span>`).join("")}</div>
   <button class="btn" id="links">${t("copyL")}</button><label class="f">${t("editH")}<textarea id="headl" rows="2" dir="auto">${esc(title(s))}</textarea></label><label class="f">${t("note")}<textarea id="note" rows="3" placeholder="${t("noteP")}">${esc(m.note)}</textarea></label><label class="f">${t("outcome")}<input id="vout" inputmode="numeric" value="${esc(m.views || "")}"></label><button class="btn" id="prod">${t("produced")}${st(s) === "produced" ? " ✓" : ""}</button>
   <h2>${t("caption")}</h2><p dir="auto" class="dim">${esc(p.text)}</p>`);
  $("#links").onclick = () => copy(s.posts.map(p => p.url).join("\n")); $("#headl").onchange = e => { const x = e.target.value.trim(); if (x) { mark(s, {ar: x}); toast(t("saved")); } }; $("#vout").onchange = e => { mark(s, {views: e.target.value}); toast(t("saved")); };
  $("#note").onchange = e => { mark(s, {note: e.target.value}); toast(t("saved")); }; $("#prod").onclick = () => { act("produced", s); history.back(); };
}
/* the limits of a month: at the limit it asks, and goes on only if the editor says so */
const usdL = v => "$" + (v || 0).toFixed(2), over = (spent, more, limit) => limit == null || spent + more <= limit + .005 || confirm(t("limQ").replace("#", usdL(spent)).replace("%", "$" + limit));
let LIM = (() => { try { return {pulse: 29, media: 8, ...JSON.parse(LS.limits || "{}")}; } catch { return {pulse: 29, media: 8}; } })();
const thisMonth = () => dohaDay(Date.now() / 1000).slice(0, 7), pulseSpent = () => Math.max(IDX.spent?.[thisMonth()] || 0, R.filter(r => dohaDay(r.at || r.d.at).slice(0, 7) === thisMonth()).reduce((a, r) => a + (r.d.cost.apify || 0) + (r.d.cost.claude || 0), 0));
const price = light => { const c = R.map(r => r.d).filter(d => !!d.light === light).map(d => d.cost.apify + d.cost.claude); return c.length ? "$" + (c.reduce((a, b) => a + b) / c.length).toFixed(2) : light ? "" : "$1.40"; };
const runSheet = () => sheet(`<h2>${t("run")}</h2>${[["full", price(false)], ["light", price(true)], ["risingRun", "$0.02"]].map(([k, c]) => `<button class="opt" data-run="${k === "risingRun" ? "rising" : k}"><b>${t(k)}</b><b>${c}</b><small>${t(k + "D")}</small></button>`).join("")}<p class="${pulseSpent() >= .8 * LIM.pulse ? "bad" : "dim"}">${t("limOf").replace("#", usdL(pulseSpent())).replace("%", "$" + LIM.pulse)}</p><label class="k">${t("mail")}<input type="checkbox" id="mail" ${cfg.mail ? "checked" : ""}></label>`);
const tuneSheet = () => sheet(`<input type="search" id="q" placeholder="${t("search")}" value="${esc(F.q)}"><label class="f">${t("scope1")}<select data-pick="scope">${opts({day: t("day"), week: t("week"), ...Object.fromEntries((IDX.runs || []).map(r => [r.at, day(r.at)]))}, F.scope)}</select></label><div class="two"><select data-pick="f.plat" aria-label="${t("platform")}">${opts({"": t("allPl"), ...NAME}, F.plat)}</select><select data-pick="f.age">${opts({0: t("any"), 12: `${t("under")} 12 ${t("h")}`, 24: `${t("under")} 24 ${t("h")}`, 36: `${t("under")} 36 ${t("h")}`}, F.age)}</select><select data-pick="f.shape">${opts({"": t("shape"), ...Object.fromEntries([...new Set(stories().map(s => s.shape).filter(Boolean))].sort().map(k => [k, shapeName(k)]))}, F.shape)}</select><select data-pick="f.status">${opts({"": t("status"), picked: t("picked"), produced: t("produced"), skipped: t("skipped")}, F.status)}</select></div>${["fresh", "moment", "notours", "clean"].map(k => `<label class="k">${t(k === "fresh" ? "newOnly" : k)}<input type="checkbox" data-f="${k}" ${F[k] ? "checked" : ""}></label>`).join("")}<label class="f"><select id="sort">${["rank", "total", "speed", "age", "spread", "reach"].map(k => `<option value="${k}" ${F.sort === k ? "selected" : ""}>${t(k === "spread" || k === "reach" ? k : "sort_" + k)}</option>`).join("")}</select></label><button class="btn go" data-back>${t("close")}</button>`);

/* ---------- runs ---------- */
const WF = "actions/workflows/run.yml";
async function start(kind) {
  if (job) return toast(t("busy"));
  try {
    const busy = (await gh(`${WF}/runs?per_page=3`)).workflow_runs.find(r => r.status !== "completed"); if (busy) { follow(busy); return toast(t("busy")); }
    if (dirty) await syncMarks().catch(() => {});
    const t0 = Date.now(); await gh(`${WF}/dispatches`, {body: {ref: "main", inputs: {engine: "pulse", hours: {full: "24", light: "12", rising: "rising"}[kind], mail: cfg.mail ? "yes" : "no"}}});
    job = {t0, kind, id: 0}; LS.job = JSON.stringify({t0, kind}); toast(t("started"), 3500); draw(); watch();
  } catch (e) { toast(why(e), 4500); }
}
function follow(r) { const m = JSON.parse(LS.job || "{}"), t0 = Date.parse(r.created_at); job = {id: r.id, t0, kind: Math.abs((m.t0 || 0) - t0) < 90000 ? m.kind : ""}; head(); watch(); }
function watch() { clearTimeout(watch.t); if (job && !document.hidden) watch.t = setTimeout(look, job.id ? 12000 : 6000); }
async function look() {
  try {
    const l = (await gh(`${WF}/runs?per_page=5`)).workflow_runs, r = job?.id ? l.find(x => x.id === job.id) : l.find(x => Date.parse(x.created_at) > (job ? job.t0 - 30000 : Infinity)) || (job ? null : l.find(x => x.status !== "completed"));
    if (job && r) { job.id = r.id; if (r.status === "completed") { const k = job.kind; job = null; head(); if (r.conclusion === "success") { await sync(); if (k === "rising") tab = k; if ($("#feed").hidden) draw(); toast(t("done")); navigator.vibrate?.([40, 60, 40]); } else { const t0 = Date.parse(r.created_at) / 1000; await sync(); draw(); const refused = r.conclusion === "failure" && Date.parse(r.updated_at) / 1000 - t0 < 40; toast(refused ? t("billing") : trouble?.at > t0 ? trouble.text : t(r.conclusion === "cancelled" ? "stopped2" : "failed"), refused ? 12000 : 7000); } return; } }
    else if (!job && r) return follow(r);
    else if (job && !job.id && Date.now() - job.t0 > 120000) { job = null; toast(t("failed"), 4500); }
    head();
  } catch {}
  watch();
}

/* ---------- touch ---------- */
document.addEventListener("click", async e => {
  const b = e.target.closest("button"), box = e.target.closest(".shot"); if (e.target.id === "shade") return history.back();
  if (!b) { const v = box && $("video", box); if (v) { v.paused ? v.play() : v.pause(); } return; }
  const d = b.dataset;
  if (d.act) return act(d.act, feed[+box.dataset.i], box);
  if ("play" in d) { const i = +box.dataset.i; b.remove(); return play(i, clipOf(feed[i]), box, () => {}); }
  if ("close" in d || "back" in d) return history.back();
  if ("sound" in d) { quiet = !quiet; LS.sound = quiet ? "off" : "on"; b.innerHTML = li(quiet ? L.mute : L.loud); $$("#feed video").forEach(v => v.muted = quiet); return; }
  if (d.i) return openFeed(+d.i);
  if (d.tab) { tab = d.tab; REP = null; scrollTo(0, 0); return draw(); }
  if (d.sec) { F.sec = d.sec; scrollTo(0, 0); return videos(); }
  if (d.rf) { rf = d.rf; const y = scrollY; results(); return scrollTo(0, y); }
  if (await deskClick(b, d)) return;
  if (d.run) { if (d.run !== "rising" && !over(pulseSpent(), +price(d.run === "light").slice(1) || 1.9, LIM.pulse)) return; if (!$("#sheet").hidden) history.back(); return start(d.run); }
  if (b.id === "run") return job ? toast(t("busy")) : cfg.token ? runSheet() : (tab = "settings", draw());
  if (b.id === "tune") return tuneSheet();
  if (b.id === "reset") { Object.assign(F, {scope: "day", plat: "", age: 0, shape: "", moment: false, status: "", q: "", fresh: false, notours: false, clean: false, sort: "rank"}); return videos(); }
  if (b.id === "stop") return sheet(`<h2>${t("stopQ")}</h2><button class="btn stop" id="stopyes">${t("stopYes")}</button><button class="btn" data-back>${t("keepOn")}</button>`);
  if (b.id === "stopyes") { history.back(); try { if (job?.id) await gh(`actions/runs/${job.id}/cancel`, {method: "POST"}); toast(t("stopped")); } catch (x) { toast(why(x), 4000); } return; }
  if (b.id === "sharepicks") { const l = savedList().filter(s => s.posts.length); return l.length ? share(l.map(s => `${title(s)}\n${s.posts[0].url}`).join("\n\n")) : toast(t("noPicks")); }
  if (b.id === "refresh") { b.disabled = true; try { await (await navigator.serviceWorker?.getRegistration())?.update(); } catch { b.disabled = false; return toast(t("offline")); } sessionStorage.fresh = 1; return location.reload(); }
  if (b.id === "clear") { for (const k of await keys()) await del(k); R = []; RES = null; rise = {items: []}; toast(t("cleared")); return draw(); }
});
document.addEventListener("submit", async e => { if (e.target.id !== "conf") return; e.preventDefault(); const f = new FormData(e.target), m = String(f.get("repo")).trim().replace(/^https:\/\/github\.com\//, "").match(/^([\w.-]+)\/([\w.-]+)$/); if (!m) return toast(t("e404")); LS.gh_owner = m[1]; LS.gh_repo = m[2]; const k = String(f.get("token")).trim(); if (k) LS.gh_token = k; toast(t("saved")); tab = "videos"; draw(); await sync(true); look(); });
document.addEventListener("change", e => { const x = e.target; if (x.id === "rsort") { rs = x.value; const y = scrollY; results(); scrollTo(0, y); } if (x.id === "rmonth") { rm = x.value; results(); } if (x.id === "lang") { lang = LS.lang = x.value; draw(); } if (x.id === "theme") { LS.theme = x.value; draw(); } if (x.id === "skin") { LS.skin = x.value; draw(); } if (x.id === "auto") LS.auto = x.checked ? "yes" : "no"; if (x.id === "mail") LS.mail = x.checked ? "yes" : "no"; if (x.id === "sort") { F.sort = x.value; videos(); } if (x.dataset.f) { F[x.dataset.f] = x.checked; videos(); } });
document.addEventListener("input", e => { if (e.target.id === "q") { F.q = e.target.value.trim(); videos(); } });
addEventListener("popstate", () => { if (!$("#sheet").hidden) { document.activeElement?.blur(); hideSheet(); } else if (!$("#feed").hidden) closeFeed(); else if (REP) { REP = null; draw(); } });
document.addEventListener("visibilitychange", () => { if (document.hidden) { $$("#feed video").forEach(v => v.pause()); clearTimeout(watch.t); if (dirty) syncMarks().catch(() => {}); } else { $("#feed video")?.play().catch(() => {}); if (Date.now() - asked > 60000) sync(); look(); } });
setInterval(() => { if (!document.hidden && job) head(); }, 15000);

/* the short name of a post is the start of the md5 of its address, as on the Macs */
function md5(str) {
  const b = [...new TextEncoder().encode(str)], len = b.length * 8, K = Array.from({length: 64}, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) >>> 0), S = [[7, 12, 17, 22], [5, 9, 14, 20], [4, 11, 16, 23], [6, 10, 15, 21]]; b.push(128); while (b.length % 64 !== 56) b.push(0); for (let i = 0; i < 8; i++) b.push(i < 4 ? len >>> (8 * i) & 255 : 0);
  let h = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476];
  for (let o = 0; o < b.length; o += 64) { const w = Array.from({length: 16}, (_, i) => b[o + i * 4] | b[o + i * 4 + 1] << 8 | b[o + i * 4 + 2] << 16 | b[o + i * 4 + 3] << 24); let [A, B, C, D] = h;
    for (let i = 0; i < 64; i++) { const r = i >> 4, f = [B & C | ~B & D, D & B | ~D & C, B ^ C ^ D, C ^ (B | ~D)][r], g = [i, 5 * i + 1, 3 * i + 5, 7 * i][r] % 16, x = A + f + K[i] + w[g] | 0; [A, D, C, B] = [D, C, B, B + (x << S[r][i % 4] | x >>> 32 - S[r][i % 4]) | 0]; }
    h = [h[0] + A | 0, h[1] + B | 0, h[2] + C | 0, h[3] + D | 0]; }
  return h.map(x => [0, 8, 16, 24].map(s => (x >>> s & 255).toString(16).padStart(2, "0")).join("")).join("");
}

async function boot() {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
  await load().catch(() => {}); if (!cfg.token) tab = "settings"; draw(); if (cfg.token) { await sync(); look(); }
}
if (sessionStorage.fresh) { delete sessionStorage.fresh; toast(t("upToDate")); }
