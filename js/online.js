// v2.2 Online người thật — KHÔNG đăng ký/đăng nhập/mật khẩu.
// Vào thẳng bằng nhân vật hiện có + mã thiết bị ẩn danh tự sinh lưu local
// (máy chủ chỉ lưu bản băm). Tự nối nền khi vào thành chính: máy chủ cùng origin
// hoặc địa chỉ đã lưu trong Cài đặt/trang online.html. Mở từ GitHub Pages/file thì
// mặc định nối máy chủ Railway đã triển khai. Không nối được thì chơi offline
// như cũ, người quanh thành là mô phỏng.
// Save offline (localStorage) không bị ghi đè: bạc/KNB/túi online là ví riêng phía server.
import { load, power, heroStats } from "./state.js";
import { SECT, TITLES, ITEMS } from "./data.js";
import { paper, toast, fmt } from "./shell.js";

const K_DEVICE = "nmhl_device_id", K_SERVER = "nmhl_server_url", K_OFF = "nmhl_online_off";
export function deviceId() {
  let id = null;
  try { id = localStorage.getItem(K_DEVICE); } catch {}
  if (!id || !/^[a-f0-9]{32,64}$/i.test(id)) {
    const b = new Uint8Array(24); crypto.getRandomValues(b);
    id = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
    try { localStorage.setItem(K_DEVICE, id); } catch {}
  }
  return id;
}
export const onlineOff = () => { try { return localStorage.getItem(K_OFF) === "1"; } catch { return false; } };
export function setOnlineOff(off) { try { off ? localStorage.setItem(K_OFF, "1") : localStorage.removeItem(K_OFF); } catch {} }
export function savedServerUrl() { try { return (localStorage.getItem(K_SERVER) || "").trim(); } catch { return ""; } }
export function setServerUrl(u) {
  try { u ? localStorage.setItem(K_SERVER, u.trim()) : localStorage.removeItem(K_SERVER); } catch {}
}
/** Địa chỉ HTTP của máy chủ: đã lưu trong Cài đặt, hoặc cùng origin khi chạy qua server. */
export const DEFAULT_SERVER = "https://nhatmonghoaluc-production.up.railway.app";
export function serverHttpBase() {
  const saved = savedServerUrl();
  if (saved) return saved.replace(/\/+$/, "");
  // Mở từ chính máy chủ (Railway/localhost) thì cùng origin;
  // mở từ GitHub Pages hoặc file thì mặc định nối máy chủ Railway đã triển khai.
  if ((location.protocol === "http:" || location.protocol === "https:")
      && !location.hostname.endsWith(".github.io")) return location.origin;
  return DEFAULT_SERVER;
}
export function serverWsUrl() {
  const base = serverHttpBase(); if (!base) return "";
  return base.replace(/^http:/, "ws:").replace(/^https:/, "wss:") + "/ws";
}
export function charSummary(S = load()) {
  const C = S.char || {};
  const tt = (S.titles || [S.title]).filter(Boolean)
    .map((id) => TITLES.find((t) => t.id === id)).filter(Boolean)[0];
  let pw = 0; try { pw = power(S); } catch {}
  return { name: C.name || "Chưởng Môn", lv: C.lv || 1, sect: C.sect || "vodang",
    title: tt ? tt.name : "", power: pw };
}
const unitPower = (id) => {
  try { const h = heroStats(id); return Math.round((h.hp || 0) * 0.6 + (h.atk || 0) * 9 + (h.def || 0) * 7 + (h.crit || 0) * 3000); }
  catch { return 0; }
};
/** Tóm tắt đội 6 chính + 6 dự bị gửi server khi PK/arena (server tự tính kết quả). */
export function teamSummary(S = load()) {
  const main = (S.team || []).filter(Boolean).slice(0, 6).map(unitPower);
  const reserve = (S.reserve || []).filter(Boolean).slice(0, 6).map(unitPower);
  if (!main.length) main.push(charSummary(S).power);
  return { main, reserve };
}
export const sectName = (id) => SECT[id]?.name || id || "";
const esc = (s) => String(s ?? "").replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c]));

/** Client WebSocket: tự nối lại backoff khi mất kết nối, báo trạng thái rõ. */
export class OnlineClient {
  constructor() {
    this.ws = null; this.state = "offline"; // offline|connecting|online|reconnecting
    this.me = null; this.room = null; this.online = 0; this.players = [];
    this.handlers = new Map(); this.manualClose = false; this.retry = 0; this.everOnline = false;
    this.pos = null; // {x,z,yaw} vị trí hiện tại để gửi khi hello/nối lại
  }
  on(type, fn) { (this.handlers.get(type) || this.handlers.set(type, []).get(type)).push(fn); return this; }
  emit(type, m) { for (const f of this.handlers.get(type) || []) try { f(m); } catch (e) { console.warn(e); } }
  get isOnline() { return this.state === "online"; }
  send(obj) { if (this.ws?.readyState === 1) { this.ws.send(JSON.stringify(obj)); return true; } return false; }
  statusText() {
    if (this.state === "online") return `🟢 Online · ${this.online} người thật · Phòng ${this.room}`;
    if (this.state === "connecting") return "🟡 Đang nối máy chủ online…";
    if (this.state === "reconnecting") return "🟠 Mất kết nối · đang nối lại… (tạm thời người mô phỏng)";
    return "⚪ Offline · người mô phỏng";
  }
  async connect() {
    if (onlineOff() || this.state === "online" || this.state === "connecting") return false;
    const base = serverHttpBase(); if (!base) { this.setState("offline"); return false; }
    this.manualClose = false; this.setState(this.everOnline ? "reconnecting" : "connecting");
    // Kiểm tra máy chủ có thật không trước (Pages/file không có /api/health -> offline êm, không spam nối lại)
    try {
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 3000);
      const r = await fetch(base + "/api/health", { signal: ctl.signal, cache: "no-store" });
      clearTimeout(t);
      const j = r.ok ? await r.json().catch(() => null) : null;
      if (!j?.ok) throw new Error("no-server");
    } catch {
      this.setState(this.everOnline ? "reconnecting" : "offline");
      if (this.everOnline) this.scheduleRetry();
      return false;
    }
    return new Promise((resolve) => {
      let settled = false;
      const ws = new WebSocket(serverWsUrl());
      this.ws = ws;
      const fail = () => { if (!settled) { settled = true; resolve(false); } };
      ws.onopen = () => {
        this.send({ type: "hello", deviceId: deviceId(), char: charSummary(),
          x: this.pos?.x, z: this.pos?.z, yaw: this.pos?.yaw });
      };
      ws.onmessage = (ev) => {
        let m; try { m = JSON.parse(ev.data); } catch { return; }
        if (m.type === "welcome") {
          this.me = m.me; this.room = m.room; this.online = m.online; this.players = m.players || [];
          this.everOnline = true; this.retry = 0; this.setState("online");
          if (!settled) { settled = true; resolve(true); }
        }
        if (m.type === "me_update") this.me = m.me;
        if (m.type === "online_list") { this.online = m.online; this.players = m.players || []; }
        if (m.type === "player_join" || m.type === "player_leave") this.online = m.online ?? this.online;
        this.emit(m.type, m); this.emit("*", m);
      };
      ws.onerror = () => { try { ws.close(); } catch {} fail(); };
      ws.onclose = () => {
        if (this.ws === ws) this.ws = null;
        const was = this.state;
        this.me = null;
        if (this.manualClose) { this.setState("offline"); }
        else if (this.everOnline) { this.setState("reconnecting"); this.scheduleRetry(); }
        else this.setState("offline");
        if (was === "online") this.emit("disconnected", {});
        fail();
      };
      setTimeout(fail, 6000);
    });
  }
  scheduleRetry() {
    if (this.manualClose || onlineOff()) return;
    const delay = Math.min(15000, 1000 * 2 ** Math.min(4, this.retry++));
    clearTimeout(this._retryT);
    this._retryT = setTimeout(() => { if (!this.isOnline) this.connect(); }, delay);
  }
  disconnect() {
    this.manualClose = true; clearTimeout(this._retryT);
    this.send({ type: "logout" });
    try { this.ws?.close(); } catch {}
    this.ws = null; this.me = null; this.setState("offline");
  }
  setState(s) { if (this.state !== s) { this.state = s; this.emit("state", { state: s }); } }
}

/* =====================================================================
   Gắn vào thành chính: người thật thay người mô phỏng khi online,
   chat thật, panel người online/PK/chợ/bang/arena/xếp hạng.
   ctx: {w, P, S, scr, others (người mô phỏng), models, pushMsg, setChatMode}
   ===================================================================== */
export function mountCityOnline(ctx) {
  const { w, P, S, scr, others, models, pushMsg, setChatMode } = ctx;
  const client = new OnlineClient();
  client.pos = { x: P.x, z: P.z, yaw: P.yaw };
  const actors = new Map(); // id -> {a, tx, tz, tyaw, moving, info}
  const botHome = others.map((a) => ({ a, x: a.x, z: a.z }));
  let party = [], market = null, guild = null, arenaWaiting = false;

  const pill = document.createElement("button");
  pill.className = "btn sm"; pill.id = "onlinePill";
  pill.style.cssText = "position:absolute;left:8px;top:150px;z-index:25;font-size:11.5px;padding:3px 8px";
  scr.appendChild(pill);
  const drawPill = () => { pill.textContent = client.statusText(); setChatMode?.(client.isOnline); };
  drawPill();
  pill.onclick = () => openMenu();

  function hideBots(hide) {
    for (const { a, x, z } of botHome) {
      if (hide) { a.path = null; a.setPos(600, 600); if (a.ui) a.ui.style.display = "none"; }
      else a.setPos(x, z);
    }
  }
  function spawnReal(info) {
    if (actors.has(info.id) || info.room !== client.room) return;
    const p = w.nav.nearest(info.x ?? P.x + 2, info.z ?? P.z) || { x: info.x ?? P.x, z: info.z ?? P.z };
    const tints = [[1.15, 0.85, 0.9], [0.85, 0.95, 1.15], [1.1, 1, 0.75], [0.9, 0.8, 1.15]];
    const idx = actors.size;
    const a = w.spawn(models[idx % models.length], { team: "n", name: info.name, h: 1.75,
      x: p.x, z: p.z, maxHp: 1, speed: 4.2, tint: tints[idx % tints.length] });
    a.onlineId = info.id; a.ui.className = "hud3d";
    a.ui.innerHTML = `${info.title ? `<div class="ttl" style="color:#ffd23a;font-size:10.5px">「${esc(info.title)}」</div>` : ""}
      <div class="nm" style="font-size:11px;color:#7ff0c4">${esc(info.name)} <small>Cấp ${info.lv} · ${esc(sectName(info.sect))}${info.guild ? " · " + esc(info.guild) : ""}</small></div>
      <div class="say" style="display:none;background:#fff;color:#222;border-radius:8px;padding:1px 6px;font-size:11px"></div>`;
    actors.set(info.id, { a, tx: info.x ?? p.x, tz: info.z ?? p.z, tyaw: info.yaw || 0, moving: false, info });
  }
  function removeReal(id) {
    const r = actors.get(id); if (!r) return;
    w.remove(r.a); actors.delete(id);
  }
  function clearReal() { for (const id of [...actors.keys()]) removeReal(id); }

  client.on("state", () => {
    drawPill();
    if (client.isOnline) { hideBots(true); }
    else if (client.state === "offline" || client.state === "reconnecting") { clearReal(); hideBots(false); }
  });
  client.on("welcome", (m) => {
    hideBots(true); clearReal();
    for (const p of m.players) spawnReal(p);
    toast(`🟢 Online người thật · Phòng ${m.room} · ${m.online} người đang online`);
    drawPill();
  });
  client.on("player_join", (m) => { spawnReal(m.player); drawPill(); });
  client.on("player_leave", (m) => { removeReal(m.id); drawPill(); });
  client.on("player_move", (m) => {
    const pl = client.players.find((x) => x.id === m.id);
    if (pl) { pl.x = m.x; pl.z = m.z; pl.yaw = m.yaw; }
    const r = actors.get(m.id); if (!r) return;
    r.tx = m.x; r.tz = m.z; r.tyaw = m.yaw; r.moving = m.moving;
  });
  client.on("online_list", () => drawPill());
  client.on("chat", (m) => {
    const ch = { world: "Thế giới", city: "Thành", near: "Gần" }[m.channel] || m.channel;
    pushMsg?.(m.from, `[${ch}] ${m.text}`, true);
    const r = actors.get(m.fromId);
    if (r && Math.hypot(r.a.x - P.x, r.a.z - P.z) < 18) {
      const say = r.a.ui.querySelector(".say");
      if (say) { say.textContent = m.text; say.style.display = "";
        setTimeout(() => (say.style.display = "none"), 3200); }
    }
  });
  client.on("notice", (m) => toast(esc(m.msg)));
  client.on("error", (m) => toast("⚠️ " + esc(m.msg)));
  client.on("friend_request", async (m) => {
    const r = await paper(`<div class="small"><b>${esc(m.from)}</b> (Cấp ${m.lv} · ${esc(sectName(m.sect))}) muốn kết bạn với chưởng môn.</div>`,
      [["Từ chối", "red", 0], ["🤝 Đồng ý kết bạn", "", 1]], "Lời mời kết bạn");
    if (r === 1) client.send({ type: "friend_accept", from: m.fromId });
  });
  client.on("friend_accepted", (m) => toast(`🤝 ${esc(m.from)} đã đồng ý kết bạn`));
  client.on("party_invite", async (m) => {
    const r = await paper(`<div class="small"><b>${esc(m.from)}</b> (Cấp ${m.lv} · ${esc(sectName(m.sect))}) mời chưởng môn vào đội.</div>`,
      [["Từ chối", "red", 0], ["👥 Vào đội", "", 1]], "Lời mời vào đội");
    if (r === 1) client.send({ type: "party_accept", from: m.fromId });
  });
  client.on("party_update", (m) => { party = m.party || [];
    if (party.length) toast(`👥 Đội: ${party.map((p) => esc(p.name)).join(" · ")}`); });
  client.on("pk_challenge", async (m) => {
    const r = await paper(`<div class="small"><b style="color:#c8200e">${esc(m.from)}</b> (Cấp ${m.lv} · ${esc(sectName(m.sect))}, lực chiến đội ${fmt(m.teamTotal)}) thách đấu PK!<br>Máy chủ tự tính kết quả theo lực chiến đội 6+6 dự bị hai bên. Lời mời hết hạn sau ${m.expiresIn}s.</div>`,
      [["Từ chối", "red", 0], ["⚔️ Chấp nhận PK", "", 1]], "⚔️ Thách đấu PK người thật");
    client.send({ type: r === 1 ? "pk_accept" : "pk_decline", id: m.id, team: teamSummary(S) });
  });
  client.on("pk_declined", (m) => toast(`${esc(m.from)} đã từ chối thách đấu`));
  client.on("pk_expired", () => toast("Lời thách đấu PK đã hết hạn"));
  const showResult = async (m) => {
    arenaWaiting = false;
    const mine = m.winnerId === client.me?.id;
    const rows = m.rounds.map((r) => `<div class="itemrow"><div class="grow">Hiệp ${r.round}</div><span>${esc(m.a.name)} gây ${fmt(r.dmgA)} · ${esc(m.b.name)} gây ${fmt(r.dmgB)}</span></div>`).join("");
    await paper(`<div class="small center"><b style="font-size:16px;color:${mine ? "#1a8a3a" : "#c8200e"}">${mine ? "🏆 Thắng!" : "Thua"} — ${esc(m.winnerName)} thắng</b><br>
      ${esc(m.a.name)} (đội ${fmt(m.teamA.total)}) vs ${esc(m.b.name)} (đội ${fmt(m.teamB.total)})<br>
      Máy chủ tính kết quả · seed trận ${m.seed} · thưởng thắng ${fmt(m.goldReward)} bạc online</div>
      <div style="max-height:38vh;overflow:auto">${rows}</div>`,
      [["Đóng", "red", 0]], m.kind === "arena" ? "⚔️ Luận Kiếm online — kết quả máy chủ" : "⚔️ PK người thật — kết quả máy chủ");
  };
  client.on("pk_result", showResult);
  client.on("arena_result", showResult);
  client.on("arena_waiting", (m) => { arenaWaiting = true; toast("⏳ " + esc(m.msg || "Đang chờ người thật…")); });
  client.on("market", (m) => { market = m; if (panelKind === "market") { closeModal(); openMarket(true); } });
  client.on("guild", (m) => { guild = m; if (panelKind === "guild") { closeModal(); openGuild(true); } });
  client.on("rank_pk", (m) => openRank(m.rows));
  client.on("disconnected", () => toast("🟠 Mất kết nối máy chủ online — đang tự nối lại, tạm hiện người mô phỏng"));

  /* gửi vị trí + nội suy người thật mượt, chỉ hiện trong tầm nhìn (world culling ẩn xa, không sương) */
  let sendAcc = 9, lastSent = { x: P.x, z: P.z };
  w.on("tick", (dt) => {
    for (const r of actors.values()) {
      const dx = r.tx - r.a.x, dz = r.tz - r.a.z, d = Math.hypot(dx, dz);
      if (d > 0.05) {
        const step = Math.min(d, Math.max(4.4 * dt, d * dt * 8));
        r.a.setPos(r.a.x + dx / d * step, r.a.z + dz / d * step);
        r.a.face(Math.atan2(dx, dz)); r.a.play(d > 2.5 ? "run" : "walk");
      } else { r.a.face(r.tyaw); r.a.play("idle"); }
    }
    if (!client.isOnline) return;
    sendAcc += dt;
    if (sendAcc >= 0.15) {
      sendAcc = 0;
      const moving = Math.hypot(P.x - lastSent.x, P.z - lastSent.z) > 0.05;
      if (moving || client.pos?.x !== P.x) {
        client.pos = { x: P.x, z: P.z, yaw: P.yaw };
        client.send({ type: "move", x: P.x, z: P.z, yaw: P.yaw, moving });
        lastSent = { x: P.x, z: P.z };
      }
    }
  });

  /* ---------------- panel ---------------- */
  let panelKind = null, panelSeq = 0;
  const closeModal = () => document.querySelector(".mvmodal .btn")?.click();
  function wire(fn) { setTimeout(fn, 60); }
  async function openMenu() {
    panelKind = "menu";
    if (!client.isOnline) {
      const r = await paper(`<div class="small"><b>${client.statusText()}</b><br><br>
        Online người thật: vào thẳng bằng nhân vật <b>${esc(S.char.name)}</b>, không đăng ký/đăng nhập/mật khẩu.
        Khi nối được máy chủ, thành chính hiện người thật thay người mô phỏng, chat/PK/chợ/bang/arena là thật.<br>
        ${onlineOff() ? "Online đang <b>tắt</b> trong Cài đặt." : serverHttpBase() ? `Máy chủ: ${esc(serverHttpBase())} — chưa nối được (máy chủ đang ngủ/khởi động lại, thử lại sau ít phút).` : "Chưa nối được máy chủ mặc định."}</div>`,
        [["Đóng", "red", 0], ["🔄 Thử nối lại", "", "retry"], ["⚙️ Cài đặt máy chủ", "blue", "settings"]], "🌐 Online người thật");
      if (r === "retry") { setOnlineOff(false); client.connect(); }
      if (r === "settings") location.href = "online.html";
      return;
    }
    const me = client.me;
    const rows = client.players.filter((p) => p.room === client.room && p.id !== me.id)
      .map((p) => `<div class="itemrow" data-player="${p.id}" style="cursor:pointer"><div class="grow"><b style="color:#1a8a3a">${esc(p.name)}</b> <span class="small">Cấp ${p.lv} · ${esc(sectName(p.sect))}${p.guild ? " · " + esc(p.guild) : ""} · lực chiến ${fmt(p.power)}</span></div><span class="small">chạm ›</span></div>`).join("")
      || `<div class="small">Phòng ${client.room} chưa có người thật nào khác. Rủ bạn vào cùng máy chủ nhé!</div>`;
    const friends = (me.friends || []).map((f) => `${esc(f.name)}${f.online ? " 🟢" : " ⚪"}`).join(" · ") || "chưa có";
    const p = paper(`<div class="small"><b>${client.statusText()}</b><br>
      ${esc(me.name)} · Cấp ${me.lv} · ${esc(sectName(me.sect))} · ⚪ ${fmt(me.gold)} bạc online · 🔶 ${fmt(me.knb)} KNB online · điểm PK ${me.pkPoints}
      ${me.guild ? `<br>Bang: <b>${esc(me.guild)}</b>` : ""}<br>Bạn bè: ${friends}
      ${party.length ? `<br>👥 Đội: ${party.map((x) => esc(x.name)).join(" · ")}` : ""}</div>
      <div class="small" style="font-weight:800;margin-top:6px">Người thật trong phòng ${client.room} (tối đa 32/phòng):</div>
      <div style="max-height:34vh;overflow:auto">${rows}</div>
      <div class="itemrow" data-act="arena" style="cursor:pointer"><div class="grow"><b>⚔️ Arena / Luận Kiếm online</b><br><span class="small">Ghép 2 người thật, chưa có đối thủ thì chờ thật, không AI</span></div><span>›</span></div>
      <div class="itemrow" data-act="rank" style="cursor:pointer"><div class="grow"><b>🏆 Xếp hạng PK</b><br><span class="small">Điểm PK người thật từ máy chủ</span></div><span>›</span></div>`,
      [["Đóng", "red", 0], ["🛒 Chợ", "", "market"], ["🏯 Bang", "blue", "guild"]], "🌐 Online người thật");
    wire(() => { document.querySelectorAll("[data-player]").forEach((el) =>
      (el.onclick = () => { const info = client.players.find((x) => x.id === el.dataset.player);
        closeModal(); if (info) openPlayer(info); }));
      document.querySelectorAll("[data-act]").forEach((el) => (el.onclick = () => {
        closeModal(); if (el.dataset.act === "arena") openArena(); else client.send({ type: "rank_pk" }); })); });
    const r = await p; panelKind = null;
    if (r === "market") { panelKind = "market"; client.send({ type: "market_list" }); }
    if (r === "guild") { panelKind = "guild"; client.send({ type: "guild_list" }); }

  }
  async function openPlayer(info) {
    panelKind = "player";
    const dist = info.x != null ? Math.round(Math.hypot(info.x - P.x, info.z - P.z)) : null;
    const r = await paper(`<div class="small"><b style="color:#1a8a3a">${esc(info.name)}</b> · Cấp ${info.lv} · ${esc(sectName(info.sect))}
      ${info.title ? `<br>Danh hiệu: 「${esc(info.title)}」` : ""}${info.guild ? `<br>Bang: ${esc(info.guild)}` : ""}
      <br>Lực chiến ${fmt(info.power)} · điểm PK ${info.pkPoints}${dist != null ? ` · cách ${dist}m` : ""}
      <br><span class="dim">PK chỉ ngoài khu an toàn trung tâm, trong 16m. Máy chủ tự tính kết quả.</span></div>`,
      [["Đóng", "red", 0], ["⚔️ PK", "", "pk"], ["🤝 Kết bạn", "blue", "friend"], ["👥 Đội", "", "party"]],
      "Người chơi thật");
    panelKind = null;
    if (r === "pk") client.send({ type: "pk_challenge", to: info.id, team: teamSummary(S) });
    if (r === "friend") client.send({ type: "friend_request", to: info.id });
    if (r === "party") client.send({ type: "party_invite", to: info.id });
  }
  async function openMarket(refresh = false) {
    if (!market) return;
    panelKind = "market"; const mySeq = ++panelSeq;
    const me = market.me;
    const bagRows = Object.entries(me.bag).map(([id, n]) =>
      `<div class="itemrow"><div class="grow">${ITEMS[id]?.icon || "❔"} <b>${esc(ITEMS[id]?.name || id)}</b> ×${n}</div>
       <button class="btn sm" data-sell="${id}">Niêm yết ×1</button></div>`).join("")
      || `<div class="small">Túi online trống.</div>`;
    const listRows = market.listings.map((l) =>
      `<div class="itemrow"><div class="grow">${ITEMS[l.itemId]?.icon || "❔"} <b>${esc(l.itemName)}</b> ×${l.qty}<br>
       <span class="small">người bán ${esc(l.seller)} · giá <b>${fmt(l.price)} ${l.currency === "knb" ? "KNB" : "bạc"}</b></span></div>
       ${l.mine ? `<button class="btn red sm" data-cancel="${l.id}">Hủy</button>`
                : `<button class="btn sm" data-buy="${l.id}">Mua</button>`}</div>`).join("")
      || `<div class="small">Chợ chưa có món nào. Niêm yết món đầu tiên đi!</div>`;
    const p = paper(`<div class="small">⚪ <b>${fmt(me.gold)}</b> bạc online · 🔶 <b>${fmt(me.knb)}</b> KNB online
      <span class="dim">(ví online riêng phía máy chủ, không đụng save offline)</span><br>
      Giá niêm yết (bạc): <input id="mkPrice" type="number" value="5000" min="1" style="width:90px;height:26px;border:1px solid #a07a3a;border-radius:4px;padding:0 6px"></div>
      <div class="small" style="font-weight:800;margin-top:6px">Túi online của chưởng môn:</div>${bagRows}
      <div class="small" style="font-weight:800;margin-top:6px">Chợ người thật:</div>
      <div style="max-height:32vh;overflow:auto">${listRows}</div>`,
      [["Đóng", "red", 0]], "🛒 Chợ người thật");
    wire(() => {
      document.querySelectorAll("[data-sell]").forEach((b) => (b.onclick = () => {
        const price = Math.max(1, Math.round(+document.querySelector("#mkPrice")?.value || 5000));
        client.send({ type: "market_sell", itemId: b.dataset.sell, qty: 1, price, currency: "gold" }); }));
      document.querySelectorAll("[data-buy]").forEach((b) => (b.onclick = () =>
        client.send({ type: "market_buy", id: b.dataset.buy })));
      document.querySelectorAll("[data-cancel]").forEach((b) => (b.onclick = () =>
        client.send({ type: "market_cancel", id: b.dataset.cancel })));
    });
    await p; if (panelSeq === mySeq) panelKind = null;
  }
  async function openGuild(refresh = false) {
    if (!guild) return;
    panelKind = "guild"; const mySeq = ++panelSeq;
    const me = guild.me, mine = guild.guilds.find((g) => g.id === guild.mineId);
    const rows = guild.guilds.map((g) =>
      `<div class="itemrow"><div class="grow"><b>${esc(g.name)}</b> <span class="small">cấp ${g.lv} · quỹ ${fmt(g.fund)} bạc · bang chủ ${esc(g.leader)} · ${g.members.length} thành viên</span>
       <br><span class="small">${g.members.map((m) => `${m.leader ? "👑" : ""}${esc(m.name)}${m.online ? " 🟢" : ""}`).join(" · ")}</span></div>
       ${guild.mineId === g.id ? "<b>bang của bạn</b>" : guild.mineId ? "" : `<button class="btn sm" data-join="${g.id}">Gia nhập</button>`}</div>`).join("")
      || `<div class="small">Chưa có bang nào trên máy chủ.</div>`;
    const p = paper(`<div class="small">⚪ <b>${fmt(me.gold)}</b> bạc online
      ${mine ? `<br>Bang của chưởng môn: <b>${esc(mine.name)}</b> cấp ${mine.lv} · quỹ ${fmt(mine.fund)} bạc`
             : `<br>Tạo bang tốn ${fmt(guild.createCost)} bạc online. Tên bang: <input id="gName" placeholder="Tên bang" style="width:130px;height:26px;border:1px solid #a07a3a;border-radius:4px;padding:0 6px"> <button class="btn sm" id="gCreate">Lập bang</button>`}
      </div><div style="max-height:40vh;overflow:auto;margin-top:6px">${rows}</div>`,
      [["Đóng", "red", 0],
       ...(mine ? [["💰 Cống hiến 10.000 bạc", "", "donate"], ["Rời bang", "blue", "leave"]] : [])],
      "🏯 Bang hội người thật");
    wire(() => {
      document.querySelectorAll("[data-join]").forEach((b) => (b.onclick = () =>
        client.send({ type: "guild_join", id: b.dataset.join })));
      const gc = document.querySelector("#gCreate");
      if (gc) gc.onclick = () => client.send({ type: "guild_create",
        name: document.querySelector("#gName")?.value || "" });
    });
    const r = await p; if (panelSeq === mySeq) panelKind = null;
    if (r === "donate") { panelKind = "guild"; client.send({ type: "guild_donate", gold: 10000 }); }
    if (r === "leave") { panelKind = "guild"; client.send({ type: "guild_leave" }); }
  }
  async function openArena() {
    panelKind = "arena";
    const r = await paper(`<div class="small">Luận Kiếm online ghép <b>2 người thật</b>, máy chủ tự tính kết quả theo lực chiến đội 6+6 dự bị.
      Chưa có đối thủ thì chờ người thật — <b>không thay AI</b>.<br>${arenaWaiting ? "<b>⏳ Đang chờ người thật vào hàng…</b>" : ""}</div>`,
      [["Đóng", "red", 0], arenaWaiting ? ["Rời hàng chờ", "blue", "leave"] : ["⚔️ Vào hàng Luận Kiếm", "", "join"]],
      "⚔️ Arena / Luận Kiếm online");
    panelKind = null;
    if (r === "join") client.send({ type: "arena_join", team: teamSummary(S) });
    if (r === "leave") { arenaWaiting = false; client.send({ type: "arena_leave" }); }
  }
  async function openRank(rows) {
    panelKind = "rank";
    const html = rows.map((r, i) => `<div class="itemrow"><div class="grow">${i + 1}. <b>${esc(r.name)}</b>
      <span class="small">Cấp ${r.lv} · ${esc(sectName(r.sect))} · thắng ${r.pkWins}/thua ${r.pkLosses}${r.online ? " · 🟢" : ""}</span></div>
      <b>${fmt(r.pkPoints)} điểm</b></div>`).join("") || `<div class="small">Chưa ai có điểm PK.</div>`;
    await paper(`<div class="small">Xếp hạng PK người thật từ máy chủ</div>
      <div style="max-height:46vh;overflow:auto">${html}</div>`, [["Đóng", "red", 0]], "🏆 Xếp hạng PK");
    panelKind = null;
  }

  // tự nối nền khi vào thành chính (không form, không nút ở màn hình đầu)
  client.connect();
  return { client, isOnline: () => client.isOnline, openMenu, openPlayer,
    sendChat: (channel, text) => client.send({ type: "chat", channel, text }),
    actors };
}
