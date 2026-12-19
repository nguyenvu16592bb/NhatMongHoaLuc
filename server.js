// Nhất Mộng Hoa Lục — máy chủ Node.js của game (Node thuần, 0 dependency).
// Chạy như cũ:  node server.js   → http://localhost:8095 mở game (PORT env ghi đè cổng, HOST mặc định 0.0.0.0)
// v2.2 thêm vào chính máy chủ cũ này: online người thật WebSocket /ws + /api/health
// (thành chính 32 người/phòng, chat, PK, chợ, bang, arena — máy chủ tự tính kết quả).
// Phục vụ toàn bộ trang game tĩnh + WebSocket RFC6455 tự cài tại /ws (cùng origin).
// KHÔNG đăng ký/đăng nhập/mật khẩu: người chơi vào thẳng bằng nhân vật hiện có +
// mã thiết bị ẩn danh tự sinh phía client. Server chỉ lưu bản băm SHA-256 của mã
// thiết bị và của token phiên — không lưu mã thô. Mất máy/xóa dữ liệu trình duyệt
// thì mất danh tính online (không khôi phục được), xem README mục Online v2.2.
// Dữ liệu online: online-data.json cạnh server.js, ghi atomic (tmp + rename). Phiên giữ trong bộ nhớ:
// restart server thì client tự nối lại bằng mã thiết bị, nhân vật/bạc/bang còn nguyên.
"use strict";
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const ROOT = __dirname; // thư mục game (chứa index.html + server.js này)
const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, "online-data.json");
const PORT = Number(process.env.PORT || 8095); // cổng cũ của máy chủ game
const HOST = process.env.HOST || "0.0.0.0";
const VERSION = "2.3.2";
const ROOM_CAP = 32;                       // tối đa 32 người thật/phòng thành chính
const SAFE = { x: -4, z: 0, r: 6 };       // khu an toàn trung tâm: trong này không PK
const PK_RANGE = 16, PK_COOLDOWN_MS = 30000, PK_CHALLENGE_TTL_MS = 30000;
const GUILD_CREATE_GOLD = 50000;
const ITEMS = { // túi online tối thiểu (cấp mẫu khi tạo nhân vật online lần đầu)
  hp1: "Kim Sang Dược", mp1: "Ngũ Hoa Ngọc Lộ", stone: "Huyền Tinh Thạch",
  book: "Võ Học Bí Kíp", linhdan: "Linh Đan", gaquay: "Gà Quay",
  linhqua: "Linh Quả", chest: "Rương Sơn Trại", tp: "Hồi Thành Phù", exp1: "Tu Luyện Đan",
};
const STARTER = { gold: 200000, knb: 100, bag: { hp1: 5, stone: 5, linhdan: 5, gaquay: 2, book: 1 } };

/* ---------------- dữ liệu bền (1 file JSON, ghi atomic) ---------------- */
let db = { players: {}, listings: [], guilds: {}, pkLog: [], seq: 1 };
try {
  const raw = fs.readFileSync(DATA_FILE, "utf8");
  const parsed = JSON.parse(raw);
  if (parsed && typeof parsed === "object") db = { ...db, ...parsed };
} catch { /* chưa có file -> bắt đầu rỗng */ }
let saveTimer = null;
function saveDb() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try {
      const tmp = DATA_FILE + ".tmp";
      fs.writeFileSync(tmp, JSON.stringify(db));
      fs.renameSync(tmp, DATA_FILE); // atomic trên cùng filesystem
    } catch (e) { console.error("[data] ghi lỗi:", e.message); }
  }, 150);
}
function flushDb() {
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  try { const tmp = DATA_FILE + ".tmp"; fs.writeFileSync(tmp, JSON.stringify(db)); fs.renameSync(tmp, DATA_FILE); } catch {}
}
process.on("SIGTERM", () => { flushDb(); process.exit(0); });
process.on("SIGINT", () => { flushDb(); process.exit(0); });

/* ---------------- tiện ích ---------------- */
const sha256 = (s) => crypto.createHash("sha256").update(String(s)).digest("hex");
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Number(v) || 0));
const cleanName = (s, fallback) => {
  const n = String(s || "").replace(/[<>&"'`]/g, "").trim().slice(0, 24);
  return n || fallback;
};
const cleanText = (s, max = 200) => String(s || "").replace(/[<>&]/g, "").trim().slice(0, max);
function mulberry32(seed) { // RNG có seed để ghi log trận PK/arena, kiểm lại được
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/* ---------------- trạng thái online (bộ nhớ) ---------------- */
const clients = new Map();   // playerId (băm mã thiết bị) -> conn
const sessions = new Map();  // sha256(token phiên) -> playerId
const challenges = new Map();// id -> {from,to,teamFrom,expires}
const arenaQueue = [];       // [{pid, team}]
const parties = new Map();   // partyId -> Set(pid)
let partySeq = 1, challengeSeq = 1;
const startedAt = Date.now();

function playerOf(pid) { return db.players[pid]; }
function publicChar(pid) {
  const p = playerOf(pid); if (!p) return null;
  const c = clients.get(pid);
  return { id: pid.slice(0, 12), name: p.name, lv: p.lv, sect: p.sect, title: p.title || "",
    power: p.power, room: c ? c.room : null, x: c ? c.x : null, z: c ? c.z : null,
    yaw: c ? c.yaw : 0, guild: p.guildId ? (db.guilds[p.guildId]?.name || "") : "",
    pkPoints: p.pkPoints || 0, online: !!c };
}
function meOf(pid) {
  const p = playerOf(pid);
  return { ...publicChar(pid), gold: p.gold, knb: p.knb, bag: { ...p.bag },
    guildId: p.guildId || null, friends: (p.friends || []).map((f) => publicChar(f)).filter(Boolean),
    pkWins: p.pkWins || 0, pkLosses: p.pkLosses || 0, arenaWins: p.arenaWins || 0 };
}
function roomCounts() {
  const r = {};
  for (const c of clients.values()) r[c.room] = (r[c.room] || 0) + 1;
  return r;
}
function assignRoom() {
  const counts = roomCounts();
  for (let room = 1; ; room++) if ((counts[room] || 0) < ROOM_CAP) return room;
}
function send(conn, obj) { if (conn && conn.alive) wsSend(conn.sock, JSON.stringify(obj)); }
function sendTo(pid, obj) { send(clients.get(pid), obj); }
function broadcastRoom(room, obj, exceptPid) {
  for (const [pid, c] of clients) if (c.room === room && pid !== exceptPid) send(c, obj);
}
function broadcastAll(obj, exceptPid) {
  for (const [pid, c] of clients) if (pid !== exceptPid) send(c, obj);
}
function err(conn, code, msg, extra = {}) { send(conn, { type: "error", code, msg, ...extra }); }
function pushMe(pid) { sendTo(pid, { type: "me_update", me: meOf(pid) }); }
function pushOnlineList() {
  const players = [...clients.keys()].map(publicChar);
  broadcastAll({ type: "online_list", online: clients.size, players });
}

/* ---------------- nhân vật online ---------------- */
function ensurePlayer(pid, char) {
  let p = db.players[pid];
  const summary = {
    name: cleanName(char?.name, "Chưởng Môn"),
    lv: Math.round(clamp(char?.lv, 1, 200)) || 1,
    sect: /^[a-z]{2,20}$/.test(char?.sect || "") ? char.sect : "vodang",
    title: cleanName(char?.title, "").slice(0, 32),
    power: Math.round(clamp(char?.power, 0, 50000000)),
  };
  if (!p) {
    p = db.players[pid] = { ...summary, gold: STARTER.gold, knb: STARTER.knb,
      bag: { ...STARTER.bag }, guildId: null, friends: [], pkPoints: 0,
      pkWins: 0, pkLosses: 0, arenaWins: 0, created: Date.now() };
  } else {
    Object.assign(p, summary); // đồng bộ tên/cấp/phái/danh hiệu/lực chiến; bạc/KNB/túi phía server giữ nguyên
  }
  saveDb();
  return p;
}
function cleanTeam(team, charPower) {
  const arr = (a) => (Array.isArray(a) ? a.slice(0, 6) : []).map((v) => Math.round(clamp(v, 0, 20000000)));
  const main = arr(team?.main), reserve = arr(team?.reserve);
  while (main.length < 6) main.push(0);
  while (reserve.length < 6) reserve.push(0);
  // chống khai khống: tổng đội không vượt quá 3× lực chiến nhân vật đã đồng bộ (+ sàn tân thủ)
  const cap = Math.max(3000, (charPower || 0) * 3);
  const total = Math.min(cap, main.reduce((a, b) => a + b, 0) + reserve.reduce((a, b) => a + b, 0));
  return { main, reserve, total: Math.max(100, total) };
}

/* ---------------- trận đấu server tính (PK + arena) ---------------- */
function simulate(aPid, bPid, teamA, teamB, kind) {
  const seed = crypto.randomInt(1, 2 ** 31 - 1);
  const rnd = mulberry32(seed);
  let hpA = 1000 + teamA.total, hpB = 1000 + teamB.total;
  const rounds = [];
  for (let r = 1; r <= 14 && hpA > 0 && hpB > 0; r++) {
    const dmgA = Math.max(1, Math.round((teamA.total / 7 + 60) * (0.7 + rnd() * 0.6)));
    const dmgB = Math.max(1, Math.round((teamB.total / 7 + 60) * (0.7 + rnd() * 0.6)));
    hpB -= dmgA; hpA -= dmgB;
    rounds.push({ round: r, dmgA, dmgB, hpA: Math.max(0, hpA), hpB: Math.max(0, hpB) });
  }
  let winner, loser;
  if (hpA === hpB) { winner = rnd() < 0.5 ? aPid : bPid; }
  else winner = hpA > hpB ? aPid : bPid;
  loser = winner === aPid ? bPid : aPid;
  const W = playerOf(winner), L = playerOf(loser);
  const goldReward = kind === "arena" ? 3000 + Math.round((W.lv || 1) * 100) : 5000 + Math.round((W.lv || 1) * 150);
  W.gold += goldReward;
  if (kind === "arena") { W.arenaWins = (W.arenaWins || 0) + 1; W.pkPoints = (W.pkPoints || 0) + 6; }
  else { W.pkWins = (W.pkWins || 0) + 1; W.pkPoints = (W.pkPoints || 0) + 10;
         L.pkLosses = (L.pkLosses || 0) + 1; L.pkPoints = Math.max(0, (L.pkPoints || 0) - 3); }
  const log = { kind, seed, at: Date.now(), a: playerOf(aPid).name, b: playerOf(bPid).name,
    totalA: teamA.total, totalB: teamB.total, winner: W.name, rounds: rounds.length };
  db.pkLog.push(log); if (db.pkLog.length > 200) db.pkLog = db.pkLog.slice(-200);
  saveDb();
  const result = { type: kind === "arena" ? "arena_result" : "pk_result", kind, seed,
    a: publicChar(aPid), b: publicChar(bPid), teamA, teamB, rounds,
    winnerId: winner.slice(0, 12), winnerName: W.name, goldReward };
  sendTo(aPid, result); sendTo(bPid, result);
  pushMe(aPid); pushMe(bPid);
  return result;
}

/* ---------------- chợ / bang ---------------- */
function marketPayload(pid) {
  return { type: "market", me: meOf(pid),
    listings: db.listings.filter((l) => l.status === "active").map((l) => ({
      id: l.id, itemId: l.itemId, itemName: ITEMS[l.itemId] || l.itemId, qty: l.qty,
      price: l.price, currency: l.currency, seller: playerOf(l.seller)?.name || "?",
      mine: l.seller === pid, at: l.at })) };
}
function pushMarketAll() { for (const pid of clients.keys()) sendTo(pid, marketPayload(pid)); }
function guildPayload(pid) {
  const p = playerOf(pid);
  return { type: "guild", me: meOf(pid), createCost: GUILD_CREATE_GOLD,
    guilds: Object.values(db.guilds).map((g) => ({ id: g.id, name: g.name, lv: g.lv,
      fund: g.fund, leader: playerOf(g.leader)?.name || "?",
      members: g.members.map((m) => ({ name: playerOf(m)?.name || "?", lv: playerOf(m)?.lv || 1,
        online: clients.has(m), leader: m === g.leader })) })),
    mineId: p.guildId || null };
}
function pushGuildAll() { for (const pid of clients.keys()) sendTo(pid, guildPayload(pid)); }
function leaveGuild(pid) {
  const p = playerOf(pid); if (!p?.guildId) return;
  const g = db.guilds[p.guildId];
  if (g) { g.members = g.members.filter((m) => m !== pid);
    if (!g.members.length) delete db.guilds[g.id];
    else if (g.leader === pid) g.leader = g.members[0]; }
  p.guildId = null;
}

/* ---------------- xử lý message ---------------- */
function handle(conn, m) {
  const pid = conn.pid;
  switch (m.type) {
    case "hello": { // vào thẳng: mã thiết bị ẩn danh + tóm tắt nhân vật hiện có
      const deviceId = String(m.deviceId || "");
      if (!/^[a-f0-9]{32,64}$/i.test(deviceId)) return err(conn, "bad_device", "Mã thiết bị không hợp lệ");
      const id = sha256("device:" + deviceId); // server chỉ lưu bản băm
      const old = clients.get(id);
      if (old && old !== conn) { send(old, { type: "kicked", msg: "Nhân vật đã vào online ở nơi khác" }); try { old.sock.destroy(); } catch {} }
      conn.pid = id;
      ensurePlayer(id, m.char || {});
      conn.room = assignRoom();
      conn.x = clamp(m.x ?? SAFE.x - 0.5, -60, 60); conn.z = clamp(m.z ?? SAFE.z + 0.5, -60, 60);
      conn.yaw = Number(m.yaw) || 0; conn.lastMoveAt = Date.now(); conn.pkCooldownUntil = 0;
      clients.set(id, conn);
      const token = crypto.randomBytes(32).toString("hex");
      sessions.set(sha256(token), id); // token phiên: server chỉ giữ bản băm
      conn.tokenHash = sha256(token);
      send(conn, { type: "welcome", version: VERSION, token, me: meOf(id), room: conn.room,
        roomCap: ROOM_CAP, online: clients.size, safe: SAFE,
        players: [...clients.keys()].filter((k) => k !== id).map(publicChar) });
      broadcastRoom(conn.room, { type: "player_join", player: publicChar(id), online: clients.size }, id);
      pushOnlineList();
      return;
    }
    case "resume": { // nối lại bằng token phiên (chống giả mạo cơ bản)
      const id = sessions.get(sha256(String(m.token || "")));
      if (!id || !playerOf(id)) return err(conn, "bad_token", "Phiên hết hạn, vào lại bằng mã thiết bị");
      conn.pid = id; ensurePlayer(id, m.char || {});
      const old = clients.get(id);
      if (old && old !== conn) { try { old.sock.destroy(); } catch {} }
      conn.room = assignRoom(); conn.x = clamp(m.x ?? SAFE.x, -60, 60); conn.z = clamp(m.z ?? SAFE.z, -60, 60);
      conn.yaw = 0; conn.lastMoveAt = Date.now(); conn.pkCooldownUntil = 0;
      clients.set(id, conn); conn.tokenHash = sha256(String(m.token));
      send(conn, { type: "welcome", version: VERSION, me: meOf(id), room: conn.room,
        roomCap: ROOM_CAP, online: clients.size, safe: SAFE,
        players: [...clients.keys()].filter((k) => k !== id).map(publicChar) });
      broadcastRoom(conn.room, { type: "player_join", player: publicChar(id), online: clients.size }, id);
      pushOnlineList();
      return;
    }
  }
  if (!pid) return err(conn, "not_joined", "Chưa vào online");
  const me = playerOf(pid);
  switch (m.type) {
    case "ping": return send(conn, { type: "pong", t: m.t, serverTime: Date.now() });
    case "logout": {
      if (conn.tokenHash) sessions.delete(conn.tokenHash);
      send(conn, { type: "bye" }); cleanupConn(conn); try { conn.sock.end(); } catch {}
      return;
    }
    case "move": {
      const nx = clamp(m.x, -60, 60), nz = clamp(m.z, -60, 60), now = Date.now();
      const dist = Math.hypot(nx - conn.x, nz - conn.z), dt = Math.max(0.05, (now - conn.lastMoveAt) / 1000);
      if (dist > 14 * dt + 3) return; // chống dịch chuyển tức thời (cơ bản)
      conn.x = nx; conn.z = nz; conn.yaw = Number(m.yaw) || 0; conn.lastMoveAt = now;
      broadcastRoom(conn.room, { type: "player_move", id: pid.slice(0, 12), x: nx, z: nz,
        yaw: conn.yaw, moving: !!m.moving }, pid);
      return;
    }
    case "chat": {
      const text = cleanText(m.text, 200); if (!text) return;
      const now = Date.now();
      if (now - (conn.lastChatAt || 0) < 400) return err(conn, "chat_fast", "Gửi chậm lại một chút");
      conn.lastChatAt = now;
      const channel = ["world", "near", "city"].includes(m.channel) ? m.channel : "city";
      const msg = { type: "chat", channel, fromId: pid.slice(0, 12), from: me.name,
        title: me.title || "", text, ts: now };
      if (channel === "world") broadcastAll(msg);
      else if (channel === "city") { broadcastRoom(conn.room, msg); send(conn, msg); }
      else { // gần: trong 18m cùng phòng
        for (const [k, c] of clients) if (c.room === conn.room &&
          Math.hypot(c.x - conn.x, c.z - conn.z) <= 18) send(c, msg);
      }
      return;
    }
    case "who": return send(conn, { type: "online_list", online: clients.size,
      players: [...clients.keys()].map(publicChar) });
    case "friend_request": case "party_invite": {
      const target = [...clients.keys()].find((k) => k.slice(0, 12) === m.to);
      if (!target || target === pid) return err(conn, "no_target", "Người chơi không online");
      sendTo(target, { type: m.type, fromId: pid.slice(0, 12), from: me.name, lv: me.lv, sect: me.sect });
      send(conn, { type: "notice", msg: `Đã gửi ${m.type === "friend_request" ? "lời mời kết bạn" : "lời mời vào đội"} tới ${playerOf(target).name}` });
      return;
    }
    case "friend_accept": {
      const from = [...clients.keys()].find((k) => k.slice(0, 12) === m.from) ||
        Object.keys(db.players).find((k) => k.slice(0, 12) === m.from);
      if (!from) return err(conn, "no_target", "Không tìm thấy người mời");
      me.friends = [...new Set([...(me.friends || []), from])];
      const fp = playerOf(from); fp.friends = [...new Set([...(fp.friends || []), pid])];
      saveDb(); pushMe(pid); pushMe(from);
      sendTo(from, { type: "friend_accepted", from: me.name });
      send(conn, { type: "notice", msg: `Đã kết bạn với ${fp.name}` });
      return;
    }
    case "party_accept": {
      const from = [...clients.keys()].find((k) => k.slice(0, 12) === m.from);
      if (!from) return err(conn, "no_target", "Người mời không còn online");
      let partyId = clients.get(from).partyId;
      if (!partyId || !parties.has(partyId)) { partyId = partySeq++; parties.set(partyId, new Set([from])); clients.get(from).partyId = partyId; }
      if (conn.partyId && parties.has(conn.partyId)) parties.get(conn.partyId).delete(pid);
      parties.get(partyId).add(pid); conn.partyId = partyId;
      pushParty(partyId);
      return;
    }
    case "party_leave": {
      if (conn.partyId && parties.has(conn.partyId)) {
        const id = conn.partyId; parties.get(id).delete(pid); conn.partyId = null; pushParty(id);
      }
      send(conn, { type: "party_update", party: [] });
      return;
    }
    case "pk_challenge": {
      const target = [...clients.keys()].find((k) => k.slice(0, 12) === m.to);
      if (!target || target === pid) return err(conn, "no_target", "Đối thủ không online");
      const tc = clients.get(target);
      if (tc.room !== conn.room) return err(conn, "other_room", "Đối thủ ở phòng khác");
      if (Date.now() < conn.pkCooldownUntil) return err(conn, "pk_cooldown",
        `Đang hồi thách đấu, chờ ${Math.ceil((conn.pkCooldownUntil - Date.now()) / 1000)}s`);
      const inSafe = (c) => Math.hypot(c.x - SAFE.x, c.z - SAFE.z) <= SAFE.r;
      if (inSafe(conn) || inSafe(tc)) return err(conn, "safe_zone",
        "Trong khu an toàn trung tâm không PK được — ra ngoài vòng an toàn rồi thách đấu");
      if (Math.hypot(tc.x - conn.x, tc.z - conn.z) > PK_RANGE)
        return err(conn, "too_far", `Đối thủ quá xa (cần trong ${PK_RANGE}m)`);
      const id = "pk" + (challengeSeq++);
      const team = cleanTeam(m.team, me.power);
      challenges.set(id, { from: pid, to: target, teamFrom: team, expires: Date.now() + PK_CHALLENGE_TTL_MS });
      setTimeout(() => { if (challenges.delete(id)) {
        sendTo(pid, { type: "pk_expired", id }); sendTo(target, { type: "pk_expired", id }); } }, PK_CHALLENGE_TTL_MS);
      sendTo(target, { type: "pk_challenge", id, fromId: pid.slice(0, 12), from: me.name,
        lv: me.lv, sect: me.sect, teamTotal: team.total, expiresIn: PK_CHALLENGE_TTL_MS / 1000 });
      send(conn, { type: "notice", msg: `Đã thách đấu ${playerOf(target).name}, chờ chấp nhận (30s)` });
      return;
    }
    case "pk_accept": case "pk_decline": {
      const ch = challenges.get(m.id);
      if (!ch || ch.to !== pid) return err(conn, "no_challenge", "Lời thách đấu đã hết hạn");
      challenges.delete(m.id);
      if (m.type === "pk_decline") {
        sendTo(ch.from, { type: "pk_declined", from: me.name });
        send(conn, { type: "notice", msg: "Đã từ chối thách đấu" });
        return;
      }
      const fc = clients.get(ch.from);
      if (!fc) return err(conn, "no_target", "Người thách đấu đã thoát");
      const inSafe = (c) => Math.hypot(c.x - SAFE.x, c.z - SAFE.z) <= SAFE.r;
      if (inSafe(conn) || inSafe(fc)) return err(conn, "safe_zone", "Một bên đã vào khu an toàn, trận PK hủy");
      if (Math.hypot(fc.x - conn.x, fc.z - conn.z) > PK_RANGE + 4)
        return err(conn, "too_far", "Hai bên đã quá xa, trận PK hủy");
      fc.pkCooldownUntil = Date.now() + PK_COOLDOWN_MS;
      conn.pkCooldownUntil = Date.now() + PK_COOLDOWN_MS;
      simulate(ch.from, pid, ch.teamFrom, cleanTeam(m.team, me.power), "pk");
      return;
    }
    case "rank_pk": {
      const rows = Object.entries(db.players)
        .map(([k, p]) => ({ id: k.slice(0, 12), name: p.name, lv: p.lv, sect: p.sect,
          pkPoints: p.pkPoints || 0, pkWins: p.pkWins || 0, pkLosses: p.pkLosses || 0,
          online: clients.has(k) }))
        .sort((a, b) => b.pkPoints - a.pkPoints || b.pkWins - a.pkWins).slice(0, 50);
      return send(conn, { type: "rank_pk", rows });
    }
    case "market_list": return send(conn, marketPayload(pid));
    case "market_sell": {
      const itemId = String(m.itemId || ""), qty = Math.round(clamp(m.qty, 1, 99));
      const price = Math.round(clamp(m.price, 1, 100000000));
      const currency = m.currency === "knb" ? "knb" : "gold";
      if (!ITEMS[itemId]) return err(conn, "bad_item", "Vật phẩm không niêm yết được");
      if ((me.bag[itemId] || 0) < qty) return err(conn, "no_item", `Túi online không đủ ${ITEMS[itemId]}`);
      me.bag[itemId] -= qty; if (!me.bag[itemId]) delete me.bag[itemId];
      db.listings.push({ id: "l" + (db.seq++), seller: pid, itemId, qty, price, currency,
        status: "active", at: Date.now() });
      saveDb(); pushMarketAll();
      send(conn, { type: "notice", msg: `Đã niêm yết ${ITEMS[itemId]} ×${qty}` });
      return;
    }
    case "market_buy": {
      const l = db.listings.find((x) => x.id === m.id);
      // khóa giao dịch: Node xử lý tuần tự, đổi trạng thái ngay trong handler —
      // 2 người mua cùng món chỉ 1 người thành công, người sau thấy "đã bán".
      if (!l || l.status !== "active") return err(conn, "sold", "Món này đã bán hoặc đã hủy");
      if (l.seller === pid) return err(conn, "own_listing", "Không mua món của chính mình");
      const wallet = l.currency === "knb" ? "knb" : "gold";
      if (me[wallet] < l.price) return err(conn, "no_money",
        `Không đủ ${l.currency === "knb" ? "KNB" : "bạc"}: cần ${l.price.toLocaleString("vi-VN")}`);
      l.status = "sold"; l.buyer = pid; l.soldAt = Date.now();
      me[wallet] -= l.price;
      me.bag[l.itemId] = (me.bag[l.itemId] || 0) + l.qty;
      const seller = playerOf(l.seller); if (seller) seller[wallet] += l.price;
      saveDb(); pushMarketAll(); pushMe(pid); if (seller) pushMe(l.seller);
      send(conn, { type: "notice", msg: `Đã mua ${ITEMS[l.itemId]} ×${l.qty}` });
      sendTo(l.seller, { type: "notice", msg: `${me.name} đã mua ${ITEMS[l.itemId]} ×${l.qty} của bạn` });
      return;
    }
    case "market_cancel": {
      const l = db.listings.find((x) => x.id === m.id);
      if (!l || l.status !== "active") return err(conn, "sold", "Món này không còn niêm yết");
      if (l.seller !== pid) return err(conn, "not_owner", "Chỉ người niêm yết mới hủy được");
      l.status = "cancelled";
      me.bag[l.itemId] = (me.bag[l.itemId] || 0) + l.qty;
      saveDb(); pushMarketAll();
      send(conn, { type: "notice", msg: "Đã hủy niêm yết, vật phẩm trả về túi online" });
      return;
    }
    case "guild_list": return send(conn, guildPayload(pid));
    case "guild_create": {
      const name = cleanName(m.name, "");
      if (name.length < 2) return err(conn, "bad_name", "Tên bang cần ít nhất 2 ký tự");
      if (me.guildId) return err(conn, "in_guild", "Đang ở trong bang, rời bang trước đã");
      if (Object.values(db.guilds).some((g) => g.name.toLowerCase() === name.toLowerCase()))
        return err(conn, "guild_exists", "Tên bang đã có người dùng");
      if (me.gold < GUILD_CREATE_GOLD) return err(conn, "no_money",
        `Tạo bang tốn ${GUILD_CREATE_GOLD.toLocaleString("vi-VN")} bạc online`);
      me.gold -= GUILD_CREATE_GOLD;
      const id = "g" + (db.seq++);
      db.guilds[id] = { id, name, leader: pid, members: [pid], fund: 0, lv: 1, created: Date.now() };
      me.guildId = id; saveDb(); pushGuildAll(); pushMe(pid);
      send(conn, { type: "notice", msg: `Đã lập bang ${name}` });
      return;
    }
    case "guild_join": {
      const g = db.guilds[m.id];
      if (!g) return err(conn, "no_guild", "Bang không tồn tại");
      if (me.guildId) return err(conn, "in_guild", "Đang ở trong bang khác, rời bang trước đã");
      g.members.push(pid); me.guildId = g.id; saveDb(); pushGuildAll(); pushMe(pid);
      send(conn, { type: "notice", msg: `Đã gia nhập bang ${g.name}` });
      return;
    }
    case "guild_donate": {
      const g = db.guilds[me.guildId || ""];
      if (!g) return err(conn, "no_guild", "Chưa vào bang nào");
      const gold = Math.round(clamp(m.gold, 1, 100000000));
      if (me.gold < gold) return err(conn, "no_money", "Không đủ bạc online để cống hiến");
      me.gold -= gold; g.fund += gold;
      g.lv = 1 + Math.floor(g.fund / 200000);
      saveDb(); pushGuildAll(); pushMe(pid);
      send(conn, { type: "notice", msg: `Đã cống hiến ${gold.toLocaleString("vi-VN")} bạc, quỹ bang ${g.fund.toLocaleString("vi-VN")}` });
      return;
    }
    case "guild_leave": {
      leaveGuild(pid); saveDb(); pushGuildAll(); pushMe(pid);
      send(conn, { type: "notice", msg: "Đã rời bang" });
      return;
    }
    case "arena_join": {
      if (arenaQueue.some((q) => q.pid === pid))
        return send(conn, { type: "arena_waiting", waiting: arenaQueue.length });
      const team = cleanTeam(m.team, me.power);
      const oppIdx = arenaQueue.findIndex((q) => q.pid !== pid && clients.has(q.pid));
      if (oppIdx < 0) {
        arenaQueue.push({ pid, team });
        // KHÔNG thay AI: chưa có người thật thì chờ thật
        return send(conn, { type: "arena_waiting", waiting: arenaQueue.length,
          msg: "Đang chờ người thật vào hàng Luận Kiếm online…" });
      }
      const [opp] = arenaQueue.splice(oppIdx, 1);
      simulate(opp.pid, pid, opp.team, team, "arena");
      return;
    }
    case "arena_leave": {
      const i = arenaQueue.findIndex((q) => q.pid === pid);
      if (i >= 0) arenaQueue.splice(i, 1);
      return send(conn, { type: "arena_left" });
    }
    default: return err(conn, "unknown", "Lệnh không hỗ trợ: " + String(m.type || ""));
  }
}
function pushParty(partyId) {
  const set = parties.get(partyId); if (!set) return;
  const members = [...set].filter((k) => clients.has(k)).map(publicChar);
  for (const k of set) sendTo(k, { type: "party_update", party: members });
  if (!members.length) parties.delete(partyId);
}
function cleanupConn(conn) {
  const pid = conn.pid; if (!pid) return;
  if (clients.get(pid) === conn) clients.delete(pid);
  const qi = arenaQueue.findIndex((q) => q.pid === pid);
  if (qi >= 0) arenaQueue.splice(qi, 1);
  if (conn.partyId && parties.has(conn.partyId)) { parties.get(conn.partyId).delete(pid); pushParty(conn.partyId); }
  broadcastRoom(conn.room, { type: "player_leave", id: pid.slice(0, 12), online: clients.size });
  pushOnlineList();
  conn.pid = null;
}

/* ---------------- WebSocket RFC6455 tự cài ---------------- */
function wsSend(sock, text) {
  if (sock.destroyed) return;
  const payload = Buffer.from(text, "utf8");
  let header;
  if (payload.length < 126) { header = Buffer.alloc(2); header[1] = payload.length; }
  else if (payload.length < 65536) { header = Buffer.alloc(4); header[1] = 126; header.writeUInt16BE(payload.length, 2); }
  else { header = Buffer.alloc(10); header[1] = 127; header.writeBigUInt64BE(BigInt(payload.length), 2); }
  header[0] = 0x81; // FIN + text
  try { sock.write(Buffer.concat([header, payload])); } catch {}
}
function wsSendFrame(sock, opcode, payload) {
  if (sock.destroyed) return;
  const header = Buffer.alloc(2); header[0] = 0x80 | opcode; header[1] = Math.min(125, payload.length);
  try { sock.write(Buffer.concat([header, payload.subarray(0, 125)])); } catch {}
}
function handleUpgrade(req, sock) {
  const key = req.headers["sec-websocket-key"];
  if (!key) { sock.destroy(); return; }
  const accept = crypto.createHash("sha1")
    .update(key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64");
  sock.write("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n" +
    `Sec-WebSocket-Accept: ${accept}\r\n\r\n`);
  sock.setNoDelay(true);
  const conn = { sock, alive: true, pid: null, room: 0, x: SAFE.x, z: SAFE.z, yaw: 0,
    partyId: null, lastChatAt: 0, lastMoveAt: Date.now(), pkCooldownUntil: 0, tokenHash: null };
  let buf = Buffer.alloc(0), fragments = [];
  sock.on("data", (chunk) => {
    buf = Buffer.concat([buf, chunk]);
    for (;;) {
      if (buf.length < 2) return;
      const fin = (buf[0] & 0x80) !== 0, opcode = buf[0] & 0x0f;
      const masked = (buf[1] & 0x80) !== 0;
      let len = buf[1] & 0x7f, off = 2;
      if (len === 126) { if (buf.length < off + 2) return; len = buf.readUInt16BE(off); off += 2; }
      else if (len === 127) { if (buf.length < off + 8) return; len = Number(buf.readBigUInt64BE(off)); off += 8; }
      if (len > 65536) { sock.destroy(); return; } // chống payload khổng lồ
      let mask = null;
      if (masked) { if (buf.length < off + 4) return; mask = buf.subarray(off, off + 4); off += 4; }
      if (buf.length < off + len) return;
      let payload = Buffer.from(buf.subarray(off, off + len));
      buf = buf.subarray(off + len);
      if (mask) for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i & 3];
      if (opcode === 0x8) { wsSendFrame(sock, 0x8, Buffer.alloc(0)); sock.end(); return; }
      if (opcode === 0x9) { wsSendFrame(sock, 0xa, payload); continue; } // ping -> pong
      if (opcode === 0xa) continue;
      if (opcode === 0x1 || opcode === 0x0) {
        fragments.push(payload);
        if (!fin) continue;
        const text = Buffer.concat(fragments).toString("utf8"); fragments = [];
        let m; try { m = JSON.parse(text); } catch { continue; }
        try { handle(conn, m); } catch (e) { console.error("[ws] handler lỗi:", e); err(conn, "server", "Máy chủ lỗi xử lý"); }
      }
    }
  });
  const gone = () => { if (conn.alive) { conn.alive = false; cleanupConn(conn); } };
  sock.on("close", gone); sock.on("error", gone);
}

/* ---------------- HTTP tĩnh + /api/health ---------------- */
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp", ".svg": "image/svg+xml",
  ".glb": "model/gltf-binary", ".gltf": "model/gltf+json", ".wasm": "application/wasm",
  ".mp3": "audio/mpeg", ".ogg": "audio/ogg", ".wav": "audio/wav", ".mp4": "video/mp4",
  ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8", ".md": "text/plain; charset=utf-8" };
const server = http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname); }
  catch { res.writeHead(400); return res.end("Bad request"); }
  if (urlPath === "/api/health") {
    const body = JSON.stringify({ ok: true, game: "Nhất Mộng Hoa Lục", version: VERSION,
      online: clients.size, rooms: roomCounts(), roomCap: ROOM_CAP,
      accounts: Object.keys(db.players).length, listings: db.listings.filter((l) => l.status === "active").length,
      guilds: Object.keys(db.guilds).length, arenaWaiting: arenaQueue.length,
      uptimeSec: Math.round((Date.now() - startedAt) / 1000), memory: process.memoryUsage() });
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store" });
    return res.end(body);
  }
  if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end(); }
  // không phục vụ dữ liệu online / mã máy chủ qua HTTP
  if (urlPath === "/online-data.json" || urlPath === "/server.js" || urlPath.startsWith("/server/")) { res.writeHead(403); return res.end("Forbidden"); }
  let file = path.join(ROOT, urlPath);
  if (!file.startsWith(ROOT + path.sep) && file !== ROOT) { res.writeHead(403); return res.end(); }
  fs.stat(file, (e, st) => {
    if (!e && st.isDirectory()) file = path.join(file, "index.html");
    fs.readFile(file, (e2, data) => {
      if (e2) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); return res.end("404"); }
      const ext = path.extname(file).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream",
        "Cache-Control": [".html", ".js", ".css"].includes(ext) ? "no-cache" : "public, max-age=86400" });
      res.end(req.method === "HEAD" ? undefined : data);
    });
  });
});
server.on("upgrade", (req, sock) => {
  let p = "";
  try { p = new URL(req.url, "http://x").pathname; } catch {}
  if (p === "/ws") handleUpgrade(req, sock); else sock.destroy();
});
server.listen(PORT, HOST, () => {
  console.log(`Nhất Mộng Hoa Lục v${VERSION} online người thật: http://${HOST}:${PORT}  (WebSocket /ws, health /api/health)`);
  console.log(`Dữ liệu: ${DATA_FILE} · phòng thành chính tối đa ${ROOM_CAP} người/phòng`);
});
