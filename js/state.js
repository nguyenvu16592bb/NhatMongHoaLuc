// Lưu trữ người chơi (localStorage) + công thức chỉ số. Dùng chung mọi trang.
import { TITLES, MOUNT_BUFF, PET_BUFF, SECT, ITEMS, makeEquip, expNeed, MAX_LV, QUALITY, MAIN_QUESTS, DAILY_QUESTS, GUILD_SKILLS, VIP, VIP_MAX, vipPerksAt, LEVEL_REWARDS, SPAWN, HERO, HEROES, HQ, ROLES, FATES, RECRUIT, STAMINA_MAX, STAMINA_REGEN_MIN, heroUpCost, starCost, SECT_LEADER, LOCATIONS, EQ_SET, recruitPoolAt, RECRUIT_COST, RECRUIT_PITY, recruitEventSect, recruitStartLv, VISIT_MASTERS, VISIT_TIERS, visitTierAt, VISIT_STREAK, heroStatsAt, heroBaseStats, HERO_VARIANTS, rollVariant } from "./data.js";

const KEY = "mvl_save_v1";
let S = null;
const today = () => new Date().toISOString().slice(0, 10);

export function blank() {
  return { v: 1, account: null, server: null, char: null, created: Date.now(), playMs: 0, onlineDay: today(), onlineMin: 0, onlineClaimed: [],
    bag: [], equip: {}, skills: [1, 1, 1, 1, 1, 1, 1, 1, 1], quest: { main: 0, prog: 0, done: false }, daily: { day: today(), prog: {}, claimed: [] },
    unlock: {}, guild: null, guildSkills: { atk: 0, hp: 0, def: 0 }, contrib: 0, arena: { pts: 1000, win: 0, lose: 0, today: 0 },
    dungeon: { best: 0, clears: 0 }, checkin: { last: "", n: 0 }, codes: [], vipSpent: 0, kills: 0, mail: [], pos: { ...SPAWN }, settings: { shadow: true, auto: false, speed: 1 },
    heroes: null, team: null, camp: { ch: 1, st: 1, stars: {} }, stamina: { v: 30, t: Date.now() }, trip: { li: 0, si: 0, stars: {}, wins: {} }, tactics: {}, guide: 0, news: [], title: null, mmc: { topup: 0, got: [], spentGot: [], card: {}, cardDay: {} }, chat: [], topVisit: { day: "", n: [] }, visit: { day: "", used: 0, todayIds: [], total: 0, aff: {}, streak: 0, streakBest: 0, lastDay: "", streakGot: [] } };
}
export function load() {
  if (S) return S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || blank(); } catch { S = blank(); }
  const B = blank(); S = Object.assign(B, S);
  for (const k of ["quest","daily","arena","dungeon","checkin","mmc","pos","stamina","trip","camp","topVisit","settings","guildSkills"])
    S[k] = { ...B[k], ...(S[k] && typeof S[k] === "object" ? S[k] : {}) };
  S.trip.stars ||= {}; S.trip.wins ||= {}; S.daily.prog ||= {}; S.daily.claimed ||= [];
  if (S.heroes) for (const id of Object.keys(S.heroes)) if (!HERO[id]) delete S.heroes[id];
  if (Array.isArray(S.team)) S.team = S.team.map((id) => (id && HERO[id] ? id : null));
  if (Array.isArray(S.bag)) S.bag = S.bag.filter((b) => b && (b.kind === "equip" ? b.slot && b.stats : ITEMS[b.id]));
  S.dq = { day: today(), prog: {}, got: [], box: [], ...(S.dq || {}) }; S.dq.prog ||= {}; S.dq.got ||= []; S.dq.box ||= [];
  if (S.daily.day !== today()) S.daily = { day: today(), prog: {}, claimed: [] }, S.arena.today = 0;
  if (S.onlineDay !== today()) S.onlineDay = today(), S.onlineMin = 0, S.onlineClaimed = [];
  if (S.char && !S.heroes) initHeroes();
  // v1.1 migration: save cũ chỉ có 1 đệ tử → tặng đệ tử bổn môn 1 lần, giữ nguyên tiến trình
  if (S.char && S.heroes && !S.v11gift) { S.v11gift = true;
    if (Object.keys(S.heroes).length < 2) { const disc = HEROES.filter((h) => h.sect === S.char.sect && !S.heroes[h.id]).sort((a, b) => a.q - b.q)[0];
      if (disc) { S.heroes[disc.id] = { lv: 1, exp: 0, star: 1, shards: 0 }; const i = (S.team || []).indexOf(null); if (i >= 0) S.team[i] = disc.id; } } }
  S.settings = { shadow: true, auto: false, speed: 1, quality: "auto", seMode: "full", skillVol: 1, ...(S.settings || {}) };
  S.skills = Array.from({ length: 9 }, (_, i) => S.skills?.[i] || 1); S.achv ||= {};
  if (S.heroes) for (const id of Object.keys(S.heroes)) if (S.heroes[id].var === undefined)
    S.heroes[id].var = Math.max(HERO[id]?.q === 3 ? 1 : 0, rollVariant(((id.split("").reduce((x, c) => x * 31 + c.charCodeAt(0), 7) % 1000) / 1000)));
  S.combo = { best: 0, chains: 0, joints: 0, reactions: 0, elem: 0, role: 0, ...(S.combo || {}) };
  try { const rec = JSON.parse(localStorage.getItem("mvl_combo_v1")) || {}; for (const k of Object.keys(S.combo)) S.combo[k] = Math.max(S.combo[k] || 0, rec[k] || 0); } catch {} S.bracket ||= { wins: 0, cups: 0, day: "", n: 0 }; S.pvp = { season: 0, streak: 0, bestStreak: 0, history: [], codeWins: 0, codeFights: 0, masters: [], local2p: { a: 0, b: 0 }, banSect: "", size: 6, seasonReward: null, ...(S.pvp || {}) };
  S.pve = { diff: "thuong", diffCleared: {}, weekly: { week: -1, dmg: 0, claimed: [] }, challenge: { day: "", done: false }, challengesDone: 0, endlessBest: 0, acmongClears: 0, ...(S.pve || {}) }; S.vantieu ||= { day: "", n: 0, total: 0 };
  if (S.trip?.li === 4 && S.trip.stars?.["thanmoc-5"] && LOCATIONS.length > 5) { S.trip.li = 5; S.trip.si = 0; }
  if (S.team && S.team.includes("leader") && S.char) { const L = SECT_LEADER[S.char.sect]?.hero; if (L) { if (!S.heroes[L]) S.heroes[L] = { lv: S.char.lv, exp: 0, star: 1, shards: 0 }; const i = S.team.indexOf("leader"); if (S.team.includes(L)) S.team[i] = null; else S.team[i] = L; } else S.team[S.team.indexOf("leader")] = null; }
  S.lvGot = Array.isArray(S.lvGot) ? S.lvGot : [];
  S.visit = { day: "", used: 0, todayIds: [], total: 0, aff: {}, streak: 0, streakBest: 0, lastDay: "", streakGot: [], ...(S.visit || {}) };
  S.visit.aff ||= {}; S.visit.todayIds ||= []; S.visit.streakGot ||= [];
  if (S.visit.day !== today()) { S.visit.day = today(); S.visit.used = 0; S.visit.todayIds = []; }
  S.vipByLv = Math.max(S.vipByLv || 0, ...LEVEL_REWARDS.filter(([lv, r]) => r.vip && S.lvGot.includes(lv)).map(([, r]) => r.vip), 0);
  if (S.stamina && S.stamina.v > staminaMax(S)) S.stamina.v = staminaMax(S);
  return S;
}
export function save() { if (S) try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.warn("Không lưu được", e); } }
export function reset() { localStorage.removeItem(KEY); S = null; return load(); }
export const st = () => load();

/* -------------------------------------------------- tạo nhân vật */
export function newChar(name, sect) {
  const s = load();
  s.char = { name, sect, lv: 1, exp: 0, gold: 500, ingot: 50, hp: null, mp: null };
  s.bag = []; s.equip = {}; s.skills = [1, 1, 1, 1, 1, 1, 1, 1, 1]; s.quest = { main: 0, prog: 0, done: false }; s.pos = { ...SPAWN };
  s.equip.vukhi = makeEquip("vukhi", 1, 0); s.equip.ao = makeEquip("ao", 1, 0);
  addItem("hp1", 10); addItem("mp1", 5); addItem("tp", 2);
  s.camp = { ch: 1, st: 1, stars: {} }; s.trip = { li: 0, si: 0, stars: {}, wins: {} }; s.tactics = {}; s.guide = 0; s.stamina = { v: STAMINA_MAX, t: Date.now() }; s.char.gold = 10000; s.char.ingot = 200; initHeroes();
  save(); return s.char;
}

/* -------------------------------------------------- chỉ số */
/** cộng dồn thưởng bộ trang bị từ danh sách món đang mặc */
export function setBonus(items) {
  const cnt = {}; for (const it of items || []) if (it?.set && EQ_SET[it.set]) cnt[it.set] = (cnt[it.set] || 0) + 1;
  const out = { atk: 0, hp: 0, def: 0, crit: 0 };
  for (const [id, n] of Object.entries(cnt)) { const d = EQ_SET[id];
    if (n >= 2) for (const [k, v] of Object.entries(d.b2)) out[k] += v;
    if (n >= 4) for (const [k, v] of Object.entries(d.b4)) out[k] += v; }
  return out;
}
export function stats(s = load()) {
  const c = s.char, d = SECT[c.sect], L = c.lv - 1;
  const late = 1 + Math.max(0, c.lv - 40) / 160 * 4.2; // v1.5 thang damage lớn cuối game
  const o = { hp: d.base.hp + d.grow.hp * L * late * 3.2, mp: d.base.mp + d.grow.mp * L * late, atk: d.base.atk + d.grow.atk * L * late * 3.4, def: d.base.def + d.grow.def * L * late * 2.6, crit: d.base.crit, speed: 5.2, range: d.range };
  for (const it of Object.values(s.equip)) { if (!it) continue; const k = 1 + 0.08 * (it.plus || 0); for (const [a, v] of Object.entries(it.stats)) o[a] += v * k; }
  const sb = setBonus(Object.values(s.equip)); o.atk *= 1 + sb.atk; o.hp *= 1 + sb.hp; o.def *= 1 + sb.def; o.crit += sb.crit;
  if (s.guild) for (const g of GUILD_SKILLS) o[g.id] *= 1 + g.per * (s.guildSkills[g.id] || 0);
  const vb = vipPerks(s).statBonus; o.atk *= 1 + vb; o.hp *= 1 + vb;
  o.hp = Math.round(o.hp); o.mp = Math.round(o.mp); o.atk = Math.round(o.atk); o.def = Math.round(o.def); o.crit = Math.min(0.75, o.crit);
  return o;
}
export function padSkills(s) { s.skills = Array.from({ length: 9 }, (_, i) => s.skills?.[i] || 1); return s; }
export const power = (s = load()) => { const o = stats(s); return Math.round(o.hp * 0.6 + o.mp * 0.2 + o.atk * 9 + o.def * 7 + o.crit * 3000 + s.skills.reduce((a, b) => a + b, 0) * 120); };
/** VIP: cao hơn trong hai đường — tích lũy tiêu KNB (VIP1–5 như cũ) và mốc thăng cấp (VIP1 cấp 4 → VIP15 cấp 200) */
export const vipLv = (s = load()) => Math.max(VIP.reduce((v, need, i) => ((s.vipSpent || 0) >= need ? i : v), 0), Math.min(VIP_MAX, s.vipByLv || 0));
export const vipPerks = (s = load()) => vipPerksAt(vipLv(s));
export function staminaMax(s = load()) { return vipPerks(s).staminaMax; }
export const bagMax = (s = load()) => vipPerks(s).bagMax;
/** số mốc thăng cấp đủ cấp nhưng chưa nhận (badge menu Sự kiện) */
export const levelRewardsClaimable = (s = load()) => LEVEL_REWARDS.filter(([lv]) => (s.char?.lv || 0) >= lv && !(s.lvGot || []).includes(lv)).length;
/** nhận thưởng mốc thăng cấp 1 lần: trả {lines, vip} hoặc null nếu chưa đủ cấp/đã nhận/không có mốc */
export function claimLevelReward(lv) {
  const s = load(), row = LEVEL_REWARDS.find(([l]) => l === lv);
  if (!row || (s.char?.lv || 0) < lv || (s.lvGot || []).includes(lv)) return null;
  (s.lvGot ||= []).push(lv); const r = row[1], g = grant(r);
  if (r.vip) { s.vipByLv = Math.max(s.vipByLv || 0, r.vip);
    if (r.vip <= 3) s.vipSpent = Math.max(s.vipSpent || 0, [0, 100, 500, 1500][r.vip]); // giữ hành vi cũ ở VIP1–3
    g.lines.push(`👑 Mở VIP ${r.vip}`); }
  return { lines: g.lines, vip: r.vip || 0 };
}

/* -------------------------------------------------- tiền + exp */
export function addGold(n) { load().char.gold = Math.max(0, Math.round(load().char.gold + n)); }
export function addIngot(n) { const s = load(); s.char.ingot = Math.max(0, Math.round(s.char.ingot + n)); if (n < 0) s.vipSpent += -n; }
/** trả về số cấp vừa lên */
export function addExp(n) {
  const c = load().char; let up = 0; c.exp += Math.round(n);
  while (c.lv < MAX_LV && c.exp >= expNeed(c.lv)) { c.exp -= expNeed(c.lv); c.lv++; up++; }
  if (c.lv >= MAX_LV) c.exp = Math.min(c.exp, expNeed(c.lv));
  if (up) { c.hp = null; c.mp = null; }
  return up;
}

/* -------------------------------------------------- túi đồ */
export const BAG_MAX = 60;
export function count(id) { return load().bag.filter((b) => b.id === id).reduce((a, b) => a + b.n, 0); }
export function addItem(id, n = 1) {
  const s = load();
  if (id === "equip") { for (let i = 0; i < n; i++) addEquip(makeEquip(null, s.char.lv)); return; }
  const slot = s.bag.find((b) => b.id === id); if (slot) slot.n += n; else s.bag.push({ uid: "s_" + id, kind: "item", id, n });
  if (s.quest && MAIN_QUESTS[s.quest.main]?.type === "collect" && MAIN_QUESTS[s.quest.main].item === id) questProgress("collect", id, 0);
}
export function addEquip(it) { const s = load(); if (s.bag.length >= bagMax(s)) { addGold(20); return false; } s.bag.push(it); return true; }
export function useItem(id, n = 1) { const s = load(), b = s.bag.find((x) => x.id === id); if (!b || b.n < n) return false; b.n -= n; if (b.n <= 0) s.bag.splice(s.bag.indexOf(b), 1); return true; }
export function removeUid(u) { const s = load(), i = s.bag.findIndex((x) => x.uid === u); if (i >= 0) return s.bag.splice(i, 1)[0]; return null; }
export function equipItem(u) { const s = load(), it = removeUid(u); if (!it) return; const old = s.equip[it.slot]; s.equip[it.slot] = it; if (old) s.bag.push(old); }
export function unequip(slot) { const s = load(), it = s.equip[slot]; if (!it || s.bag.length >= bagMax(s)) return false; delete s.equip[slot]; s.bag.push(it); return true; }
/** phát thưởng: {exp,gold,ingot,items:[[id,n]],equip:[slot,q]} → mảng dòng mô tả */
export function grant(r = {}) {
  const s = load(), lines = []; let up = 0;
  if (r.gold) { addGold(r.gold); lines.push(`🪙 ${r.gold.toLocaleString("vi-VN")} bạc`); }
  if (r.ingot) { s.char.ingot += r.ingot; lines.push(`🔶 ${r.ingot} nguyên bảo`); }
  for (const [id, n] of r.items || []) { addItem(id, n); lines.push(`${ITEMS[id].icon} ${ITEMS[id].name} ×${n}`); }
  if (r.equip) { const it = makeEquip(r.equip[0], s.char.lv, r.equip[1]); addEquip(it); lines.push(`<span style="color:${QUALITY[it.q].color}">${it.name}</span>`); }
  if (r.exp) { up = addExp(r.exp); lines.push(`✨ ${r.exp.toLocaleString("vi-VN")} kinh nghiệm`); }
  if (r.stamina) { stamina(); s.stamina.v = Math.min(99, s.stamina.v + r.stamina); lines.push(`⚡ ${r.stamina} thể lực`); }
  if (r.shards) { const ids = Object.keys(s.heroes || {}); if (ids.length) { const id = ids[Math.floor(Math.random() * ids.length)];
    s.heroes[id].shards = (s.heroes[id].shards || 0) + r.shards; lines.push(`🎴 +${r.shards} mảnh ${HERO[id].name}`); } }
  return { lines, up };
}
export function openChest() {
  if (!useItem("chest")) return null;
  const s = load(), r = { gold: 200 + Math.round(Math.random() * 400), items: [["stone", 1 + Math.floor(Math.random() * 3)]] };
  if (Math.random() < 0.6) r.equip = [null, Math.random() < 0.15 ? 3 : 2];
  if (Math.random() < 0.3) r.items.push(["book", 1]);
  return grant(r);
}

/* -------------------------------------------------- nhiệm vụ */
export const curQuest = () => MAIN_QUESTS[load().quest.main] || null;
/** gọi khi giết quái / nói chuyện / nhặt đồ. trả về true nếu nhiệm vụ chính vừa đủ điều kiện */
export function questProgress(type, key, n = 1) {
  const s = load(), q = curQuest(); let hit = false;
  if (type === "kill") { s.kills++; dailyAdd("killany", null, 1); dailyAdd("kill", key, 1); }
  if (type === "dungeon" || type === "arena" || type === "enhance") dailyAdd(type, null, n);
  if (!q || s.quest.done) return false;
  if (q.type === "kill" && type === "kill" && q.mob === key) { s.quest.prog = Math.min(q.n, s.quest.prog + n); hit = true; }
  if (q.type === "collect" && (type === "collect" || type === "kill")) { s.quest.prog = Math.min(q.n, count(q.item)); hit = true; }
  if (q.type === "talk" && type === "talk" && q.npc === key) { s.quest.prog = 1; hit = true; }
  if (hit && s.quest.prog >= (q.n || 1)) { s.quest.done = true; return true; }
  return false;
}
/** nộp nhiệm vụ chính → thưởng */
export function questTurnIn() {
  const s = load(), q = curQuest(); if (!q || !s.quest.done) return null;
  if (q.type === "collect") useItem(q.item, q.n);
  const g = grant(q.reward); for (const u of q.unlock || []) s.unlock[u] = true;
  s.quest = { main: s.quest.main + 1, prog: 0, done: false };
  const nq = curQuest(); if (nq && nq.type === "collect") s.quest.prog = Math.min(nq.n, count(nq.item)), s.quest.done = s.quest.prog >= nq.n;
  return g;
}
function dailyAdd(type, key, n) {
  const s = load();
  for (const d of DAILY_QUESTS) if (d.type === type && (!d.mob || d.mob === key)) s.daily.prog[d.id] = Math.min(d.n, (s.daily.prog[d.id] || 0) + n);
}
export function dailyClaim(id) {
  const s = load(), d = DAILY_QUESTS.find((x) => x.id === id);
  if (!d || s.daily.claimed.includes(id) || (s.daily.prog[id] || 0) < d.n) return null;
  s.daily.claimed.push(id); return grant(d.reward);
}
export function requireChar(to = "tao-nhan-vat.html") { const s = load(); if (!s.account) { location.href = "dang-nhap.html"; return null; } if (!s.char) { location.href = to; return null; } return s; }

/* ================================================================ THẺ TƯỚNG (Mộng Võ Lâm) */
export function initHeroes() {
  const s = S || load(); const L = SECT_LEADER[s.char.sect]?.hero || HEROES.find((h) => h.sect === s.char.sect)?.id || "khatcai";
  s.heroes = { [L]: { lv: Math.max(1, s.char.lv), exp: 0, star: 1, shards: 0 } };
  // v1.1: tặng thêm 1 đệ tử bổn môn để người mới có đội 2 người ngay từ đầu
  const disc = HEROES.filter((h) => h.sect === s.char.sect && h.id !== L).sort((a, b) => a.q - b.q)[0];
  if (disc) s.heroes[disc.id] = { lv: 1, exp: 0, star: 1, shards: 0 };
  s.team = [disc ? disc.id : null, L, null, null, null, null]; s.v11gift = true;
  if (!s.camp) s.camp = { ch: 1, st: 1, stars: {} }; if (!s.stamina) s.stamina = { v: STAMINA_MAX, t: Date.now() };
}
export function stamina() {
  const s = load(), st = s.stamina, per = STAMINA_REGEN_MIN * 60000, max = staminaMax(s);
  if (st.v < max) { const n = Math.floor((Date.now() - st.t) / per); if (n > 0) { st.v = Math.min(max, st.v + n); st.t += n * per; } } else st.t = Date.now();
  return st.v;
}
export function useStamina(n) { stamina(); const s = load(); if (s.stamina.v < n) return false; if (s.stamina.v >= staminaMax(s)) s.stamina.t = Date.now(); s.stamina.v -= n; return true; }
const inTeam = (id) => (load().team || []).includes(id);
export function fatesOf(id, team = load().team) { return FATES.filter((f) => (f.a === id || f.b === id) && team.includes(f.a) && team.includes(f.b)); }
/** chỉ số chiến đấu của 1 đệ tử (hoặc "leader" = chưởng môn) */
export function heroStats(id, team = load().team) {
  const s = load();
  if (id === "leader") { const o = stats(); return { id, name: s.char.name, sect: s.char.sect, lv: s.char.lv, hp: Math.round(o.hp * 1.6), atk: o.atk, def: o.def, spd: 100, crit: o.crit, q: 3, role: "dps", model: "hero", melee: SECT[s.char.sect].range < 4, skill: { name: SECT[s.char.sect].skills[3], kind: "all", mult: 1.3 + 0.05 * (s.skills[3] - 1) }, leader: true }; }
  const h = HERO[id], my = s.heroes[id], lv = my.lv, base = heroStatsAt(h, lv, my.star, my.var || 0); // v1.5 chỉ số riêng theo hạng/vai trò/phái/biến thể
  const fate = fatesOf(id, team).length * 0.15;
  const cb = titleCollectBuff(s), tb0 = TITLES.find((t) => t.id === s.title)?.buff || {}, mb = MOUNT_BUFF[s.ride] || {}, pb0 = PET_BUFF[s.pet] || {}, pk = 1 + 0.08 * ((s.pets?.[s.pet]?.lv || 1) - 1), tb = { atk: (tb0.atk || 0) + cb + (mb.atk || 0) + (pb0.atk || 0) * pk, hp: (tb0.hp || 0) + cb + (mb.hp || 0) + (pb0.hp || 0) * pk, def: (tb0.def || 0) + (pb0.def || 0) * pk }, bd = 1 + 0.02 * (my.bd || 0);
  const eqs = { atk: 0, hp: 0, def: 0, crit: 0 }; for (const it of Object.values(my.eq || {})) { const pk = 1 + 0.08 * (it.plus || 0); for (const [a, v] of Object.entries(it.stats)) eqs[a] = (eqs[a] || 0) + v * pk; }
  const sb = setBonus(Object.values(my.eq || {})); tb.atk += sb.atk; tb.hp += sb.hp; tb.def += sb.def; eqs.crit += sb.crit;
  if (s.stance === "cuong") { tb.atk += 0.08; tb.def -= 0.05; } else if (s.stance === "tiem") { tb.def += 0.08; tb.atk -= 0.05; }
  if ((s.buffUntil || 0) > Date.now()) tb.atk += 0.1; // Chiến Cổ Lệnh: +10% Công đệ tử khi còn hiệu lực
  return { id, name: h.name, sect: h.sect, lv, star: my.star, q: h.q, role: h.role, model: h.model, tint: h.tint, melee: h.melee,
    var: my.var || 0, varName: HERO_VARIANTS[my.var || 0].name, base,
    hp: Math.round((base.hp * (1 + fate) * bd + eqs.hp) * (1 + (tb.hp || 0))),
    mp: base.mp, atk: Math.round((base.atk * (1 + fate) * bd + eqs.atk) * (1 + (tb.atk || 0))),
    def: Math.round((base.def * bd + eqs.def) * (1 + (tb.def || 0))),
    spd: Math.round(base.spd), crit: Math.min(0.75, base.crit + eqs.crit), dodge: base.dodge,
    lifesteal: base.lifesteal, resist: base.resist,
    eq: my.eq || {}, skill: { ...h.skill, mult: h.skill.mult * (1 + 0.15 * ((my.sk || 1) - 1)), lv: my.sk || 1 }, fate, tactic: s.tactics?.[id] || "near" };
}
export const unitPower = (u) => Math.round(u.hp * 0.5 + u.atk * 8 + u.def * 6 + u.spd * 2);
export function teamPower() { const s = load(); return (s.team || []).filter(Boolean).reduce((a, id) => a + unitPower(heroStats(id)), 0); }
export function addHeroOrShards(id, shardsIfOwned = null, startLv = 1) {
  const s = load(), h = HERO[id];
  if (!s.heroes[id]) { const v = rollVariant(); s.heroes[id] = { lv: Math.max(1, startLv), exp: 0, star: 1, shards: 0, var: v };
    return { new: true, lv: s.heroes[id].lv, var: v, varName: HERO_VARIANTS[v].name }; }
  const n = shardsIfOwned ?? HQ[h.q].shards; s.heroes[id].shards += n; return { shards: n };
}
export function recruit(kind, times = 1) {
  const s = load(), R = RECRUIT[kind], cost = R.price * times * (times === 10 ? 0.9 : 1);
  if ((R.cur === "gold" ? s.char.gold : s.char.ingot) < cost) return null;
  if (R.cur === "gold") addGold(-cost); else addIngot(-cost);
  const out = [];
  for (let i = 0; i < times; i++) {
    let r = Math.random(), q = 0; for (let k = 0; k < 4; k++) { if (r < R.rates[k]) { q = k; break; } r -= R.rates[k]; }
    if (times === 10 && i === 9 && !out.some((o) => o.q >= 2) && kind === "caocap") q = 2; // bảo hiểm
    const pool = HEROES.filter((h) => h.q === q), h = pool[Math.floor(Math.random() * pool.length)];
    out.push({ id: h.id, q, ...addHeroOrShards(h.id) });
  }
  return out;
}
/** v1.4: quay bể chiêu mộ theo cấp. pay: "knb" | "gold" | "ticket"; times: 1 | 10 | 50 (x50 mở cấp 60 hoặc VIP6).
    Giảm giá VIP áp vào KNB/bạc. Bảo hiểm S+ 10 lần, SS 50 lần. Trùng → mảnh. Đệ tử mới cấp theo chưởng môn.
    Trả {results, cost, pay, pool, pityS, pitySS} hoặc {err}. */
/** giá chiêu mộ thật: bạc tăng theo cấp chưởng môn (khớp thu nhập), VIP giảm KNB/bạc, vé không giảm */
export const recruitCost = (times, pay, s = load()) => Math.max(1, Math.round(RECRUIT_COST[pay][times] * (pay === "gold" ? 1 + s.char.lv / 100 : 1) * (pay === "ticket" ? 1 : 1 - vipPerks(s).shopOff)));
export function doRecruit(times = 1, pay = "knb") {
  const s = load();
  if (![1, 10, 50].includes(times) || !RECRUIT_COST[pay]) return { err: "Lượt quay không hợp lệ" };
  if (times === 50 && s.char.lv < 60 && vipLv(s) < 6) return { err: "Quay x50 mở ở cấp 60 hoặc VIP 6" };
  const cost = recruitCost(times, pay, s);
  if (pay === "knb" && s.char.ingot < cost) return { err: `Không đủ KNB: cần 🔶 ${cost.toLocaleString("vi-VN")}, đang có 🔶 ${s.char.ingot.toLocaleString("vi-VN")}` };
  if (pay === "gold" && s.char.gold < cost) return { err: `Không đủ bạc: cần ⚪ ${cost.toLocaleString("vi-VN")}, đang có ⚪ ${s.char.gold.toLocaleString("vi-VN")}` };
  if (pay === "ticket" && count("vechieumo") < cost) return { err: `Không đủ Vé Chiêu Mộ: cần ${cost}, đang có ${count("vechieumo")} (mua ở Chợ nhóm Đặc biệt)` };
  if (pay === "knb") addIngot(-cost); else if (pay === "gold") addGold(-cost); else useItem("vechieumo", cost);
  s.rec = { day: "", free1: 0, t2: 0, t3: 0, total: 0, pityS: 0, pitySS: 0, ...(s.rec || {}) };
  const pool = recruitPoolAt(s.char.lv), evSect = recruitEventSect().id, startLv = recruitStartLv(s.char.lv);
  const results = [];
  for (let i = 0; i < times; i++) {
    s.rec.total++; s.rec.pityS++; s.rec.pitySS++;
    let q; const r = Math.random() * 100;
    q = r < pool.rates[0] ? 0 : r < pool.rates[0] + pool.rates[1] ? 1 : r < pool.rates[0] + pool.rates[1] + pool.rates[2] ? 2 : 3;
    if (s.rec.pitySS >= RECRUIT_PITY.ss) q = 3;
    else if (s.rec.pityS >= RECRUIT_PITY.s && q < 2) q = 2;
    if (q >= 2) s.rec.pityS = 0;
    if (q >= 3) s.rec.pitySS = 0;
    /* chọn đệ tử: phái sự kiện tuần trọng số ×3, ưu tiên chưa sở hữu (giảm trùng) */
    let cands = HEROES.filter((h) => h.q === q);
    const fresh = cands.filter((h) => !s.heroes[h.id]);
    if (fresh.length && Math.random() < 0.7) cands = fresh;
    const weighted = cands.flatMap((h) => (h.sect === evSect ? [h, h, h] : [h]));
    const h = weighted[Math.floor(Math.random() * weighted.length)];
    results.push({ id: h.id, q, ...addHeroOrShards(h.id, null, startLv) });
  }
  return { results, cost, pay, pool, pityS: s.rec.pityS, pitySS: s.rec.pitySS, total: s.rec.total };
}
export function heroLevelUp(id) { const s = load(), my = s.heroes[id], c = heroUpCost(my.lv); if (my.lv >= s.char.lv) return "cap"; if (s.char.gold < c) return "gold"; addGold(-c); my.lv++; return "ok"; }
export function heroStarUp(id) { const s = load(), my = s.heroes[id], c = starCost(my.star, HERO[id].q); if (my.star >= 5) return "max"; if (my.shards < c) return "shards"; my.shards -= c; my.star++; return "ok"; }
/** exp sau trận cho các đệ tử ra trận (không vượt cấp chưởng môn) */
export function heroExp(ids, n) {
  const s = load();
  for (const id of ids) { if (id === "leader" || !s.heroes[id]) continue; const my = s.heroes[id]; my.exp += n;
    while (my.lv < s.char.lv && my.exp >= expNeed(my.lv)) { my.exp -= expNeed(my.lv); my.lv++; } if (my.lv >= s.char.lv) my.exp = Math.min(my.exp, expNeed(my.lv)); }
}

/* ================================================================ v0.4 tiện ích */
export function openBox(id) {
  const s = load(), d = ITEMS[id]; if (!d) return null;
  if (d.key && !count(d.key)) return { err: "Cần " + ITEMS[d.key].name };
  if (!count(id)) return null;
  if (d.key) useItem(d.key);
  useItem(id);
  /* v1.4: rương bậc cấp 20–200 — trang bị phẩm theo bậc, cấp theo chưởng môn; mảnh đệ tử phẩm cao */
  if (d.chestLv) { const lv = d.chestLv, q = lv >= 140 ? 4 : lv >= 80 ? 3 : 2;
    const r = { gold: Math.round(1500 * Math.pow(lv, 1.25) * (0.8 + Math.random() * 0.4)), equip: [null, q],
      items: [["linhdan", 3 + Math.floor(lv / 10)], ["stone", 3 + Math.floor(lv / 10)]] };
    if (Math.random() < 0.6) r.items.push([["kanglong", "dauchuyen", "batphuong"][Math.floor(Math.random() * 3)], 1]);
    const g = grant(r), pool = HEROES.filter((h) => h.q >= (lv >= 100 ? 3 : 2));
    const h = pool[Math.floor(Math.random() * pool.length)], x = addHeroOrShards(h.id, 10 + Math.floor(lv / 10));
    g.lines.push(`🎴 ${h.name} ${x.new ? "gia nhập!" : "×" + x.shards + " mảnh"}`); return g; }
  if (d.shardBox) { const pool = HEROES.filter((h) => h.q === 3), h = pool[Math.floor(Math.random() * pool.length)];
    const x = addHeroOrShards(h.id, d.shardBox);
    return { lines: [`🎴 ${h.name} ${x.new ? "gia nhập!" : "×" + x.shards + " mảnh SS"}`], up: 0 }; }
  const r = { gold: id === "ruongvang" ? 2000 + Math.round(Math.random() * 3000) : 500 + Math.round(Math.random() * 1000), items: [] };
  const books = ["kanglong", "dauchuyen", "batphuong"];
  if (Math.random() < (id === "ruongvang" ? 0.8 : 0.4)) r.items.push([books[Math.floor(Math.random() * 3)], 1]);
  if (Math.random() < 0.5) r.items.push(["linhdan", 2]);
  if (id === "ruongvang" && Math.random() < 0.35) r.equip = [null, Math.random() < 0.2 ? 3 : 2];
  if (id === "ruongbaovat") { const pool = HEROES.filter((h) => h.q >= 1); const h = pool[Math.floor(Math.random() * pool.length)]; const x = addHeroOrShards(h.id, 10); const g = grant(r); g.lines.push(`🎴 ${h.name} ${x.new ? "gia nhập!" : "×10 mảnh"}`); return g; }
  return grant(r);
}
export function useConsumable(id, n = 1) {
  const s = load(), d = ITEMS[id]; let done = 0;
  for (let i = 0; i < n; i++) { if (!count(id)) break;
    if (!d.stamina && !d.heroExp && !d.exp && !d.expPct && !d.heroExpPct && !d.buffMin && !d.sweep) break;
    useItem(id);
    if (d.stamina) { stamina(); s.stamina.v = Math.min(99, s.stamina.v + d.stamina); }
    if (d.heroExp) heroExp(s.team.filter(Boolean), d.heroExp);
    if (d.exp) addExp(d.exp);
    /* v1.4: đan bậc cao hiệu quả % cấp hiện tại, không lỗi thời ở cấp 200 */
    if (d.expPct) addExp(Math.round(expNeed(s.char.lv) * d.expPct));
    if (d.heroExpPct) heroExp(s.team.filter(Boolean), Math.round(expNeed(s.char.lv) * d.heroExpPct));
    if (d.buffMin) s.buffUntil = Math.min(Date.now() + 2 * 3600e3, Math.max(Date.now(), s.buffUntil || 0) + d.buffMin * 60e3);
    if (d.sweep) { const day = new Date().toISOString().slice(0, 10);
      s.dungeon2 ||= { day, tries: {}, cleared: {}, best: {} };
      if (s.dungeon2.day !== day) { s.dungeon2.day = day; s.dungeon2.tries = {}; }
      for (const k of Object.keys(s.dungeon2.tries)) s.dungeon2.tries[k] = Math.max(0, s.dungeon2.tries[k] - d.sweep); }
    done++; }
  return done;
}
export const tripKey = (li, si) => `${LOCATIONS[li].id}-${si}`;
export function tripUnlocked(li, si) { const t = load().trip; return li < t.li || (li === t.li && si <= t.si); }
/** dòng chữ chạy giả lập hoạt động người chơi khác */
export function fakeNews() { const N = ["Thiên Long Huynh Đệ", "Kiều Vân", "Hỏa Long Gia", "Thái Cực Thành", "Bông Lai Kiếm Phái", "Đoàn Thạch Kiếm Phái", "Hàn Lâm Viện", "Phá Quân Nhai", "Tử Hà Kiếm Phái", "Trường Sinh Giáo"];
  const P = ["Thần Mộc Đỉnh", "Vụ Trúc Cốc", "Cửu Lí Nhai", "Lan Cốc", "Thái Hồ", "Phong Linh Cốc", "Ngọc Truy Lâm", "Đào Hoa Đảo"];
  const H = ["A Phi", "Kim Địch", "Hàn Sương Thủ", "Bích Nhân Phù", "Liên Tinh", "Lý Thu Thủy"]; const r = (a) => a[Math.floor(Math.random() * a.length)];
  return [`${r(N)} sử dụng ${r([50, 300])} KNB quay Thần tài, nhận được ngay ${50 + Math.floor(Math.random() * 550)} KNB, lợi nhuận cực lớn`, `${r(N)} hành tẩu vượt qua giang hồ ${r(P)}.`, `${r(N)} mở bảo rương, bất ngờ nhận được võ lâm chí bảo ${r(H)}`, `${r(N)} miệt mài vạn dặm tìm kiếm, bất ngờ thu nhập được đệ tử ${r(H)}`][Math.floor(Math.random() * 4)]; }

export const HERO_SLOTS = [["vukhi", "Vũ khí", "🗡️"], ["mu", "Nón", "🎩"], ["ao", "Áo", "🥋"], ["giay", "Giày", "👢"]];
export function heroEquip(id, uid) { const s = load(), it = removeUid(uid); if (!it) return; const my = s.heroes[id]; my.eq ||= {}; const old = my.eq[it.slot]; my.eq[it.slot] = it; if (old) s.bag.push(old); }
export function heroUnequip(id, slot) { const s = load(), my = s.heroes[id]; const it = my.eq?.[slot]; if (!it) return; delete my.eq[slot]; s.bag.push(it); }
export const teamSlots = () => Math.min(6, 2 + Math.floor(load().char.lv / 4));

/* ---------- v0.5 */
export const titlesOwned = (s = load()) => TITLES.filter((t) => { try { return t.test(s); } catch { return false; } });
/** v1.4: cộng dồn sưu tầm danh hiệu — mỗi danh hiệu đã mở +0,1% Công/Sinh lực cho đệ tử, trần +5% (50 danh hiệu).
    Áp trong heroStats cùng buff danh hiệu đang đeo; không áp cho chưởng môn (stats) như buff đeo cũ. */
export const titleCollectBuff = (s = load()) => Math.min(0.05, titlesOwned(s).length * 0.001);
export const wornTitle = (s = load()) => TITLES.find((t) => t.id === s.title) || null;
/** bồi dưỡng tư chất: mỗi bậc +2% chỉ số, tốn Bồi Dưỡng Đan = 5*(bậc+1) */
export const nurtureCost = (b) => 5 * (b + 1);
export function nurture(id) { const s = load(), my = s.heroes[id], c = nurtureCost(my.bd || 0); if ((my.bd || 0) >= 20) return "max"; if (!useItem("boiduong", c)) return "item"; my.bd = (my.bd || 0) + 1; return "ok"; }
/** đổi đệ tử (truyền thừa): hoán đổi cấp, kinh nghiệm, bồi dưỡng, bí kíp giữa 2 đệ tử; tốn 50 KNB */
export function swapHeroes(a, b) { const s = load(); if (s.char.ingot < 50) return "knb"; addIngot(-50); const A = s.heroes[a], B = s.heroes[b];
  for (const k of ["lv", "exp", "bd", "sk"]) [A[k], B[k]] = [B[k], A[k]]; return "ok"; }
/** Bí Tịch Phong Vân: chọn 1 trong 3 bí kíp */
export function pickBook(book) { if (!useItem("bitich")) return false; addItem(book, 1); return true; }
/** nạp giả lập (prototype không có thanh toán thật) */
export function mockTopup(knb) { const s = load(); s.char.ingot += knb; s.mmc.topup += knb; save(); }
/** đếm việc hằng ngày cho Nhiệm vụ (bản MVL) */
export function dq(type, n = 1) { const s = load(), d = new Date().toISOString().slice(0, 10); if (!s.dq || s.dq.day !== d) s.dq = { day: d, got: [] }; s.dq[type] = (s.dq[type] || 0) + n; }

/* -------------------------------------------------- v1.4 thăm bái tới cấp 200 */
export const visitLimit = (s = load()) => 3 + Math.floor((s.char?.lv || 1) / 40) + Math.floor(vipLv(s) / 3);
export const visitHoliday = (d = new Date()) => { const m = d.getMonth() + 1, dd = d.getDate();
  return (m === 1 && dd <= 3) ? "Tết Nguyên Đán" : (m === 8 && dd >= 14 && dd <= 16) ? "Trung Thu"
    : (m === 9 && dd === 2) ? "Quốc Khánh" : (m === 12 && dd >= 24 && dd <= 26) ? "Giáng Sinh" : null; };
/** quà thăm bái dự kiến (chưa nhân ngày lễ) — hiện ở thẻ cao thủ */
export function visitGift(m, s = load()) {
  const aff = s.visit?.aff?.[m.id] || 0, mul = VISIT_TIERS[visitTierAt(aff)].mul;
  const tier = [20, 40, 60, 80, 100, 120, 140, 160, 180, 200].filter((x) => m.unlock >= x).pop();
  const lqTier = [200, 140, 100, 60].find((x) => m.unlock >= x);
  const items = m.gift === "linhqua" ? [[lqTier ? "linhqua" + lqTier : "linhqua", 2]]
    : m.gift === "linhdan" ? [["linhdan", 5 + Math.floor(m.unlock / 10)]]
    : m.gift === "book" ? [["book", 1 + Math.floor(m.unlock / 50)]]
    : [["vechieumo", 1 + Math.floor(m.unlock / 100)]];
  return { gold: Math.round((600 + m.unlock * 220) * mul), ingot: Math.round((2 + m.unlock / 10) * mul),
    exp: Math.round(expNeed(s.char?.lv || 1) * 0.02 * mul), items, mul, aff };
}
/** thăm bái 1 cao thủ: kiểm cấp mở/lượt/ngày, cộng thân mật + chuỗi ngày, trả thưởng qua grant() */
export function visitMaster(id) {
  const s = load(), m = VISIT_MASTERS.find((x) => x.id === id);
  if (!m || !s.char) return { err: "Không tìm thấy cao thủ" };
  if (s.char.lv < m.unlock) return { err: `${m.name} chỉ tiếp chưởng môn cấp ${m.unlock} trở lên` };
  if (s.visit.todayIds.includes(id)) return { err: `Hôm nay đã thăm bái ${m.name} rồi, mai quay lại nhé` };
  if (s.visit.used >= visitLimit(s)) return { err: `Hết lượt thăm bái hôm nay (${visitLimit(s)} lượt) — lên cấp/VIP để thêm lượt` };
  const day = today(), yest = new Date(Date.now() - 864e5).toISOString().slice(0, 10), lines = [];
  if (s.visit.lastDay !== day) { // lần thăm đầu tiên trong ngày → cập nhật chuỗi
    s.visit.streak = s.visit.lastDay === yest ? (s.visit.streak || 0) + 1 : 1;
    if (s.visit.streak === 1) s.visit.streakGot = [];
    s.visit.streakBest = Math.max(s.visit.streakBest || 0, s.visit.streak); s.visit.lastDay = day;
    for (const [n, r] of VISIT_STREAK) if (s.visit.streak >= n && !s.visit.streakGot.includes(n)) {
      s.visit.streakGot.push(n); lines.push(`🔥 Chuỗi thăm bái ${n} ngày liên tục:`); lines.push(...grant(r).lines); } }
  const affBefore = s.visit.aff[id] || 0, tierBefore = visitTierAt(affBefore);
  s.visit.aff[id] = affBefore + 1; s.visit.used++; s.visit.total++; s.visit.todayIds.push(id);
  const g = visitGift(m, s), hol = visitHoliday();
  if (hol) { g.gold *= 2; g.ingot *= 2; g.exp *= 2; }
  lines.push(...grant(g).lines);
  const tierAfter = visitTierAt(s.visit.aff[id]); let tierUp = null;
  if (tierAfter > tierBefore) { tierUp = VISIT_TIERS[tierAfter].name;
    const t = [20, 40, 60, 80, 100, 120, 140, 160, 180, 200].filter((x) => m.unlock >= x).pop();
    const bonus = t ? { items: [["ruong" + t, 1], ["chiakhoa" + t, 1]] } : { items: [["ruongbaovat", 1]] };
    lines.push(`💞 Thân mật với ${m.name} lên bậc ${tierUp} — quà mốc:`); lines.push(...grant(bonus).lines); }
  dq("visit"); save();
  return { lines, master: m, aff: s.visit.aff[id], tier: VISIT_TIERS[tierAfter].name, tierUp,
    streak: s.visit.streak, left: visitLimit(s) - s.visit.used, holiday: hol };
}
/** thăm nhanh: thăm các cao thủ cấp mở cao nhất chưa thăm hôm nay tới hết lượt */
export function visitAll() {
  const s = load(), lines = []; let n = 0;
  const cand = VISIT_MASTERS.filter((m) => s.char && s.char.lv >= m.unlock && !s.visit.todayIds.includes(m.id))
    .sort((a, b) => b.unlock - a.unlock);
  for (const m of cand) { if (s.visit.used >= visitLimit(s)) break;
    const r = visitMaster(m.id); if (r.err) break; n++;
    lines.push(`🙏 ${m.name} (thân mật ${r.aff} · ${r.tier}):`, ...r.lines.map((x) => "　" + x)); }
  return n ? { lines, n, left: visitLimit(s) - s.visit.used } : { err: "Không còn cao thủ nào thăm được hôm nay" };
}
