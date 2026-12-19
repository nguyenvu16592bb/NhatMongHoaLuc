// Lưu trữ người chơi (localStorage) + công thức chỉ số. Dùng chung mọi trang.
import { rankAtLv as rankAtLvS, BK, BIKIP, bkStat, bkExpNeed, bkCap, bkBreakCost, bkSlotLv, bkDecompose, rollBkRank, RANKS, skHeroMul, skHeroCost, SK_HERO_MAX, eqLvFactor, eqLvCost, EQ_MAX_LV, EQ_RANK_NEED, eqRankCost, eqTier, EQ_NAMES, SLOT, TITLES, MOUNT_BUFF, PET_BUFF, petLvMul, petEvo, SECT, ITEMS, makeEquip, expNeed, MAX_LV, QUALITY, MAIN_QUESTS, DAILY_QUESTS, GUILD_SKILLS, VIP, VIP_MAX, vipPerksAt, LEVEL_REWARDS, SPAWN, HERO, HEROES, HQ, ROLES, FATES, RECRUIT, STAMINA_MAX, STAMINA_REGEN_MIN, heroUpCost, starCost, SECT_LEADER, LOCATIONS, EQ_SET, recruitPoolAt, RECRUIT_COST, RECRUIT_PITY, recruitEventSect, recruitStartLv, VISIT_MASTERS, VISIT_TIERS, visitTierAt, VISIT_STREAK, heroStatsAt, heroBaseStats, HERO_VARIANTS, rollVariant, equipBonus, ensureEquip, rollSubLines, SUBLINE_N, gemHoleOpen, gemId, SELL_EQUIP, bkFxVal, ultPathApply, skillUpCost, SKILL_KIT, SKILL_MAX, HE_LIST, enhanceCost, aoeInfo, buffInfo, skillUpCostV18, AOE_LEARN_KNB, AOE_TIER2_KNB, equipNameOf, equipLine, EQ_LINES, GEM_KINDS, gemKindId, rollEquipQ, rollSubLine, heroQ, heroLine, HERO_LINES, HERO_RANKUP, RECRUIT_HK, staminaMaxAt, staminaRegenMin, STA_BUY, STA_FREE_SLOTS, staFreeAmount, LEVEL_REWARDS_V20, SIGN30, ACT_MILESTONES, GIFT_BOX_Q } from "./data.js";

const KEY = "mvl_save_v1";
let S = null;
const today = () => new Date().toISOString().slice(0, 10);

export function blank() {
  return { v: 1, account: null, server: null, char: null, created: Date.now(), playMs: 0, onlineDay: today(), onlineMin: 0, onlineClaimed: [],
    bag: [], equip: {}, skills: [1, 1, 1, 1, 1, 1, 1, 1, 1], quest: { main: 0, prog: 0, done: false }, daily: { day: today(), prog: {}, claimed: [] },
    unlock: {}, guild: null, guildSkills: { atk: 0, hp: 0, def: 0 }, contrib: 0, arena: { pts: 1000, win: 0, lose: 0, today: 0 },
    dungeon: { best: 0, clears: 0 }, checkin: { last: "", n: 0 }, codes: [], vipSpent: 0, kills: 0, mail: [], pos: { ...SPAWN }, settings: { shadow: true, auto: false, speed: 1 },
    heroes: null, team: null, reserve: [null, null, null, null, null, null], warehouse: [], bagExtra: 0, fav: {}, locked: {}, camp: { ch: 1, st: 1, stars: {} }, stamina: { v: 30, t: Date.now() }, trip: { li: 0, si: 0, stars: {}, wins: {} }, tactics: {}, guide: 0, news: [], title: null, mmc: { topup: 0, got: [], spentGot: [], card: {}, cardDay: {} }, chat: [], topVisit: { day: "", n: [] }, visit: { day: "", used: 0, todayIds: [], total: 0, aff: {}, streak: 0, streakBest: 0, lastDay: "", streakGot: [] } };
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
  // v1.7 dự bị: 6 ô, không trùng đệ tử chính/trùng nhau, save cũ tự bổ sung rỗng
  { const seen = new Set((S.team || []).filter(Boolean));
    S.reserve = Array.from({ length: 6 }, (_, i) => { const id = Array.isArray(S.reserve) ? S.reserve[i] : null;
      if (!id || !HERO[id] || seen.has(id) || !(S.heroes || {})[id]) return null; seen.add(id); return id; }); }
  if (Array.isArray(S.bag)) S.bag = S.bag.filter((b) => b && (b.kind === "equip" ? b.slot && b.stats : ITEMS[b.id]));
  // v1.7 inventory: save cũ tự bổ sung kho phụ/ô mở thêm/ghim/khóa; món cũ gotAt = 0 (sắp "mới nhận" xếp cuối)
  S.warehouse = (Array.isArray(S.warehouse) ? S.warehouse : []).filter((b) => b && (b.kind === "equip" ? b.slot && b.stats : ITEMS[b.id]));
  S.bagExtra = Math.max(0, Math.min(240, Math.floor(S.bagExtra || 0)));
  S.fav = S.fav && typeof S.fav === "object" ? S.fav : {}; S.locked = S.locked && typeof S.locked === "object" ? S.locked : {};
  S.mail = Array.isArray(S.mail) ? S.mail : [];
  for (const b of [...S.bag, ...S.warehouse]) if (b.gotAt === undefined) b.gotAt = 0;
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
  if (S.stamina && S.stamina.v > staminaMax(S)) { S.staminaReserve = Math.min(9999, (S.staminaReserve || 0) + S.stamina.v - staminaMax(S)); S.stamina.v = staminaMax(S); } // tràn vào dự trữ, không cắt mất
  // v1.7 migration nhẹ: món cũ tự có hệ ngũ hành/dòng phụ/lỗ đá; đệ tử đệm ô bí kíp 4 + hướng tuyệt kỹ
  S.cnt ||= {}; S.sectBuffLv = Math.max(1, Math.min(200, S.sectBuffLv || 1)); // v1.8 buff đặc trưng phái
  for (const it of [...(S.bag || []), ...(S.warehouse || []), ...Object.values(S.equip || {}),
    ...Object.values(S.heroes || {}).flatMap((h) => Object.values(h.eq || {}))]) ensureEquip(it);
  if (S.heroes) for (const h of Object.values(S.heroes)) { h.bks = Array.from({ length: 4 }, (_, i) => h.bks?.[i] || null); h.ultPath ||= {}; }
  ensureV21(S); // v2.1: 6 ô danh hiệu + Hoa Sơn/Tần Lăng/Thương Hội, save cũ tự bổ sung
  // v2.2.2 hướng dẫn tân thủ: save cũ/đã chơi xa không bị bắt học lại (guide thiếu = 0 ở save rất cũ)
  if (S.char && (S.char.lv >= 10 || Object.keys(S.heroes || {}).length >= 6)) S.guide = Math.max(S.guide || 0, 99);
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
export function setBonus(items, wearerSect = null) { return equipBonus(items, wearerSect); }
export function stats(s = load()) {
  const c = s.char, d = SECT[c.sect], L = c.lv - 1;
  const late = 1 + Math.max(0, c.lv - 40) / 160 * 4.2; // v1.5 thang damage lớn cuối game
  const o = { hp: d.base.hp + d.grow.hp * L * late * 3.2, mp: d.base.mp + d.grow.mp * L * late, atk: d.base.atk + d.grow.atk * L * late * 3.4, def: d.base.def + d.grow.def * L * late * 2.6, crit: d.base.crit, speed: 5.2, range: d.range };
  for (const it of Object.values(s.equip)) { if (!it) continue; const k = 1 + 0.08 * (it.plus || 0); for (const [a, v] of Object.entries(it.stats)) o[a] += v * k; }
  const sb = setBonus(Object.values(s.equip), c.sect), mdb = meridianBuff(s);
  o.atk *= 1 + sb.atk + mdb.atk; o.hp *= 1 + sb.hp + mdb.hp; o.def *= 1 + sb.def + mdb.def; o.crit += sb.crit + mdb.crit;
  o.dodge = Math.min(0.6, sb.dodge || 0); o.lifesteal = Math.min(0.5, sb.lifesteal || 0); o.eqBonus = sb;
  o.speed *= 1 + (sb.spd || 0) / 500;
  for (const k of ["armorPen","critResist","critDmg","accuracy","ctrlResist","cdr","aoeDmg","buffEff","rageDrain","reflect","bossDmg","dmgReduce","rageGain","healEff","freeze","burn"]) o[k] = sb[k] || 0;
  if (s.guild) for (const g of GUILD_SKILLS) o[g.id] *= 1 + g.per * (s.guildSkills[g.id] || 0);
  const vb = vipPerks(s).statBonus; o.atk *= 1 + vb; o.hp *= 1 + vb;
  o.hp = Math.round(o.hp); o.mp = Math.round(o.mp); o.atk = Math.round(o.atk); o.def = Math.round(o.def); o.crit = Math.min(0.75, o.crit);
  return o;
}
export function padSkills(s) { s.skills = Array.from({ length: 9 }, (_, i) => s.skills?.[i] || 1); return s; }
export const power = (s = load()) => { const o = stats(s), b = o.eqBonus || {}; return Math.round(o.hp * 0.6 + o.mp * 0.2 + o.atk * 9 + o.def * 7 + o.crit * 3000 + ((b.armorPen||0)+(b.critDmg||0)+(b.bossDmg||0)+(b.dmgReduce||0)) * 60000 + s.skills.reduce((a, x) => a + x, 0) * 120); };
/** VIP: cao hơn trong hai đường — tích lũy tiêu KNB (VIP1–5 như cũ) và mốc thăng cấp (VIP1 cấp 4 → VIP15 cấp 200) */
export const vipLv = (s = load()) => Math.max(VIP.reduce((v, need, i) => ((s.vipSpent || 0) >= need ? i : v), 0), Math.min(VIP_MAX, s.vipByLv || 0));
export const vipPerks = (s = load()) => vipPerksAt(vipLv(s));
export function staminaMax(s = load()) { return staminaMaxAt(s.char?.lv || 1, vipLv(s)); } // v2.0 trần theo cấp + VIP
/** sức chứa túi = nền VIP (60→90) + ô mở thêm bằng bạc/KNB, trần tổng 300 ô */
export const BAG_CAP = 300, BAG_STEP = 10;
export const bagMax = (s = load()) => Math.min(BAG_CAP, vipPerks(s).bagMax + (s.bagExtra || 0));
/** giá mở thêm 1 mốc +10 ô (mốc cuối có thể ít hơn khi chạm trần 300), giá tăng dần theo số mốc đã mở */
export function bagExpandCost(s = load()) {
  if (bagMax(s) >= BAG_CAP) return null;
  const step = Math.floor((s.bagExtra || 0) / BAG_STEP);
  return { add: Math.min(BAG_STEP, BAG_CAP - bagMax(s)), gold: 30000 * (step + 1), knb: 20 + step * 10, step };
}
/** mở thêm ô túi bằng "gold" (bạc) hoặc "knb" (nguyên bảo) */
export function buyBagExpand(pay = "gold") {
  const s = load(), c = bagExpandCost(s); if (!c) return { err: "max" };
  if (pay === "knb") { if (s.char.ingot < c.knb) return { err: "knb", cost: c }; addIngot(-c.knb); }
  else { if (s.char.gold < c.gold) return { err: "gold", cost: c }; addGold(-c.gold); }
  s.bagExtra = (s.bagExtra || 0) + c.add;
  return { ok: true, add: c.add, bagMax: bagMax(s), cost: c, pay };
}
/** ô kho phụ mở theo cấp chưởng môn + VIP: 40 + 10 mỗi 20 cấp + 4/VIP (cấp 200 VIP15 = 190 ô) */
export const warehouseMax = (s = load()) => 40 + Math.floor(Math.max(0, (s.char?.lv || 1) - 1) / 20) * 10 + vipLv(s) * 4;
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

/* -------------------------------------------------- túi đồ + kho phụ + thư tạm (v1.7 inventory)
   Nguyên tắc: đồ nhận khi túi đầy → kho phụ còn ô → hộp thư tạm (s.mail, nhận lại ở Thư/Túi nải).
   Không bao giờ mất đồ âm thầm. Vật phẩm chồng theo ITEMS[id].stack mỗi ô. */
export const BAG_MAX = 60;
export function count(id) { return load().bag.filter((b) => b.id === id).reduce((a, b) => a + b.n, 0); }
export const countWarehouse = (id) => (load().warehouse || []).filter((b) => b.id === id).reduce((a, b) => a + b.n, 0);
const stackOf = (id) => ITEMS[id]?.stack || 999;
const invList = (s, where) => (where === "warehouse" ? (s.warehouse ||= []) : s.bag);
const invCap = (s, where) => (where === "warehouse" ? warehouseMax(s) : bagMax(s));
function slotUid(s, id) { const used = new Set([...s.bag, ...(s.warehouse || [])].map((b) => b.uid));
  if (!used.has("s_" + id)) return "s_" + id;
  let u; do { u = "s_" + id + "_" + Math.random().toString(36).slice(2, 7); } while (used.has(u)); return u; }
/** xếp n vật phẩm vào 1 ngăn: lấp chồng cũ trước (không tốn ô), rồi mở ô mới tới trần. Trả số đã xếp. */
function placeItem(s, where, id, n) {
  const list = invList(s, where), cap = invCap(s, where), st = stackOf(id); let left = n;
  for (const b of list) { if (!left) break; if (b.kind === "item" && b.id === id && b.n < st) { const k = Math.min(st - b.n, left); b.n += k; b.gotAt = Date.now(); left -= k; } }
  while (left > 0 && list.length < cap) { const k = Math.min(st, left);
    list.push({ uid: slotUid(s, id), kind: "item", id, n: k, gotAt: Date.now() }); left -= k; }
  return n - left;
}
let mailSeq = 0;
function mailOverflow(s, body, extra) {
  s.mail = s.mail || [];
  s.mail.push({ id: "ov" + Date.now().toString(36) + (mailSeq++), kind: "pt", overflow: true,
    title: "📦 Túi đầy — đồ gửi tạm hộp thư", body: body + " (dọn túi/kho rồi nhận lại ở Thư hoặc Túi nải)", ...extra });
}
/** nhận vật phẩm: túi → kho phụ → thư tạm. Trả {bag, warehouse, mail} số lượng từng nơi. */
export function addItem(id, n = 1) {
  const s = load(), out = { bag: 0, warehouse: 0, mail: 0 };
  if (id === "equip") { for (let i = 0; i < n; i++) out[addEquip(makeEquip(null, s.char.lv))]++; return out; }
  if (!ITEMS[id] || n <= 0) return out;
  out.bag = placeItem(s, "bag", id, n);
  if (out.bag < n) out.warehouse = placeItem(s, "warehouse", id, n - out.bag);
  out.mail = n - out.bag - out.warehouse;
  if (out.mail > 0) mailOverflow(s, `${ITEMS[id].icon} ${ITEMS[id].name} ×${out.mail}`, { items: [[id, out.mail]] });
  if (s.quest && MAIN_QUESTS[s.quest.main]?.type === "collect" && MAIN_QUESTS[s.quest.main].item === id) questProgress("collect", id, 0);
  return out;
}
/** nhận trang bị: túi → kho phụ → thư tạm. Trả "bag" | "warehouse" | "mail". */
export function addEquip(it) {
  const s = load(); if (it.gotAt === undefined) it.gotAt = Date.now();
  if (s.bag.length < bagMax(s)) { s.bag.push(it); return "bag"; }
  if ((s.warehouse ||= []).length < warehouseMax(s)) { s.warehouse.push(it); return "warehouse"; }
  mailOverflow(s, `Trang bị ${it.name} Lv${it.lv}`, { equip: it }); return "mail";
}
/** dòng ghi chú nơi đồ tràn tới, gắn vào lines thưởng (rỗng nếu vào túi bình thường) */
export const overflowNote = (p) => !p ? "" : p.mail ? " 📦(túi+kho đầy → thư tạm)" : p.warehouse ? " 🏬(túi đầy → kho phụ)" : "";
/** dùng vật phẩm trong túi, trừ dần qua các chồng (chồng tách theo stack vẫn dùng đủ số) */
export function useItem(id, n = 1) {
  const s = load(); if (count(id) < n) return false;
  let left = n;
  for (let i = s.bag.length - 1; i >= 0 && left > 0; i--) { const b = s.bag[i];
    if (b.id !== id) continue; const k = Math.min(b.n, left); b.n -= k; left -= k; if (b.n <= 0) s.bag.splice(i, 1); }
  return true;
}
export function removeUid(u) { const s = load(), i = s.bag.findIndex((x) => x.uid === u); if (i >= 0) return s.bag.splice(i, 1)[0]; return null; }
export function equipItem(u) { const s = load(), it = removeUid(u); if (!it) return; const old = s.equip[it.slot]; s.equip[it.slot] = it; if (old) s.bag.push(old); }
/** tháo đồ chưởng môn: túi đầy thì vào kho phụ, hết kho mới từ chối (không mất đồ) */
export function unequip(slot) { const s = load(), it = s.equip[slot]; if (!it) return false;
  if (s.bag.length < bagMax(s)) { delete s.equip[slot]; s.bag.push(it); return "bag"; }
  if ((s.warehouse ||= []).length < warehouseMax(s)) { delete s.equip[slot]; s.warehouse.push(it); return "warehouse"; }
  return false; }
/* ---------- ghim yêu thích / khóa đồ (theo uid; chống bán/tách/dùng hàng loạt) ---------- */
export const isFav = (u, s = load()) => !!(s.fav || {})[u];
export const isLocked = (u, s = load()) => !!(s.locked || {})[u];
export const isProtected = (u, s = load()) => isFav(u, s) || isLocked(u, s);
export function toggleFav(u) { const s = load(); s.fav ||= {}; if (s.fav[u]) delete s.fav[u]; else s.fav[u] = 1; return !!s.fav[u]; }
export function toggleLocked(u) { const s = load(); s.locked ||= {}; if (s.locked[u]) delete s.locked[u]; else s.locked[u] = 1; return !!s.locked[u]; }
/** bán 1 trang bị trong túi/kho (đồ ghim/khóa bị chặn). Trả số bạc hoặc null. */
export function sellEquip(u) {
  const s = load(); if (isProtected(u, s)) return null;
  for (const where of ["bag", "warehouse"]) { const list = invList(s, where), i = list.findIndex((x) => x.uid === u && x.kind === "equip");
    if (i >= 0) { const it = list.splice(i, 1)[0], g = SELL_EQUIP(it); addGold(g); return g; } }
  return null;
}
/** chuyển 1 món (trang bị nguyên món / vật phẩm cả chồng, gộp chồng đích) túi ↔ kho.
    Trả {moved} số lượng đã chuyển (vật phẩm có thể chuyển một phần khi ngăn đích hết ô), hoặc {err}. */
export function moveEntry(u, from, to) {
  const s = load(), src = invList(s, from), dst = invList(s, to);
  const i = src.findIndex((x) => x.uid === u); if (i < 0) return { err: "none" };
  const it = src[i];
  if (it.kind === "equip") {
    if (dst.length >= invCap(s, to)) return { err: "full" };
    src.splice(i, 1); dst.push(it); return { moved: 1 };
  }
  const moved = placeItem(s, to, it.id, it.n);
  if (!moved) return { err: "full" };
  it.n -= moved; if (it.n <= 0) src.splice(i, 1);
  return { moved, left: Math.max(0, it.n) };
}
/** chuyển mọi chồng của 1 loại vật phẩm túi ↔ kho (UI gộp chồng theo id) */
export function moveItemId(id, from, to) {
  const s = load(); let moved = 0;
  for (const b of [...invList(s, from)].filter((x) => x.kind === "item" && x.id === id)) {
    const r = moveEntry(b.uid, from, to); if (r.moved) moved += r.moved; if (r.err) break; }
  return { moved };
}
/** tự dọn 1 ngăn: gộp chồng cùng id tới trần stack, bỏ chồng rỗng. Giữ ghim/khóa (chuyển sang chồng giữ lại). */
export function tidyInv(where = "bag") {
  const s = load(), list = invList(s, where); let merged = 0;
  const byId = {};
  for (const b of list) if (b.kind === "item") (byId[b.id] ||= []).push(b);
  for (const [id, stacks] of Object.entries(byId)) {
    if (stacks.length < 2) continue;
    const total = stacks.reduce((a, b) => a + b.n, 0), st = stackOf(id);
    const keep = stacks.find((b) => isProtected(b.uid, s)) || stacks[0];
    const prot = stacks.some((b) => isProtected(b.uid, s)), fav = stacks.some((b) => isFav(b.uid, s));
    const gotAt = Math.max(...stacks.map((b) => b.gotAt || 0));
    for (const b of stacks) if (b !== keep) { delete (s.fav || {})[b.uid]; delete (s.locked || {})[b.uid]; list.splice(list.indexOf(b), 1); merged++; }
    keep.n = Math.min(st, total); keep.gotAt = gotAt;
    if (fav) (s.fav ||= {})[keep.uid] = 1; if (prot && !fav) (s.locked ||= {})[keep.uid] = 1;
    let left = total - keep.n;
    while (left > 0) { const k = Math.min(st, left);
      list.push({ uid: slotUid(s, id), kind: "item", id, n: k, gotAt }); left -= k; }
  }
  for (let i = list.length - 1; i >= 0; i--) if (list[i].kind === "item" && list[i].n <= 0) list.splice(i, 1);
  return { merged, used: list.length };
}
/** thư tạm chờ nhận (đồ tràn khi túi+kho đầy) */
export const overflowMails = (s = load()) => (s.mail || []).filter((m) => m.overflow);
/** nhận 1 thư: thư tràn xếp thẳng túi→kho (chưa đủ chỗ thì giữ thư, báo err); thư thường qua grant().
    Trả {lines} hoặc {err:"full"|"none"}. */
export function claimMail(id) {
  const s = load(), m = (s.mail || []).find((x) => String(x.id) === String(id));
  if (!m) return { err: "none" };
  if (m.overflow) {
    const lines = [];
    if (m.equip) {
      if (s.bag.length < bagMax(s)) { s.bag.push(m.equip); lines.push(`🎒 ${m.equip.name} → túi nải`); }
      else if ((s.warehouse ||= []).length < warehouseMax(s)) { s.warehouse.push(m.equip); lines.push(`🏬 ${m.equip.name} → kho phụ`); }
      else return { err: "full" };
    }
    for (const [iid, n] of m.items || []) {
      let left = n - placeItem(s, "bag", iid, n);
      const toWh = left > 0 ? placeItem(s, "warehouse", iid, left) : 0; left -= toWh;
      if (left > 0) { // chưa đủ chỗ: trả lại phần vừa xếp, giữ nguyên thư
        let back = n - left;
        for (const where of ["warehouse", "bag"]) { const list = invList(s, where);
          for (let i = list.length - 1; i >= 0 && back > 0; i--) { const b = list[i];
            if (b.kind === "item" && b.id === iid) { const k = Math.min(b.n, back); b.n -= k; back -= k; if (b.n <= 0) list.splice(i, 1); } } }
        return { err: "full" }; }
      lines.push(`${ITEMS[iid].icon} ${ITEMS[iid].name} ×${n}${toWh ? " (một phần vào kho phụ)" : " → túi nải"}`);
    }
    s.mail = s.mail.filter((x) => x !== m);
    return { lines };
  }
  s.mail = s.mail.filter((x) => x !== m);
  return m.r ? grant(m.r) : { lines: [] };
}
/** phát thưởng: {exp,gold,ingot,items:[[id,n]],equip:[slot,q]} → mảng dòng mô tả */
export function grant(r = {}) {
  const s = load(), lines = []; let up = 0;
  if (r.gold) { addGold(r.gold); lines.push(`🪙 ${r.gold.toLocaleString("vi-VN")} bạc`); }
  if (r.ingot) { s.char.ingot += r.ingot; lines.push(`🔶 ${r.ingot} nguyên bảo`); }
  for (const [id, n] of r.items || []) { const p = addItem(id, n); lines.push(`${ITEMS[id].icon} ${ITEMS[id].name} ×${n}${overflowNote(p)}`); }
  for (const b of r.bk || []) { const it = addBikip(b.id, b.r); if (it) lines.push(`<span style="color:${RANKS[BK[it.id].r].color}">${BK[it.id].icon} Bí kíp ${BK[it.id].name} [${RANKS[BK[it.id].r].name}]</span>`); }
  if (r.equip) { const it = makeEquip(r.equip[0], s.char.lv, r.equip[1], r.equipOpt || {}); const w = addEquip(it);
    lines.push(`<span style="color:${QUALITY[it.q].color}">${it.name}</span>${w === "warehouse" ? " 🏬(túi đầy → kho phụ)" : w === "mail" ? " 📦(túi+kho đầy → thư tạm)" : ""}`); }
  if (r.exp) { up = addExp(r.exp); lines.push(`✨ ${r.exp.toLocaleString("vi-VN")} kinh nghiệm`); }
  if (r.stamina) { const a = addStamina(r.stamina); lines.push(`⚡ ${r.stamina} thể lực${a.over ? ` (tràn ${a.over} vào dự trữ)` : ""}`); }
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
  const s = load(); s.stamina ||= { v: staminaMax(s), t: Date.now() }; const st = s.stamina;
  const per = staminaRegenMin(s.char?.lv || 1, vipLv(s)) * 60000, max = staminaMax(s);
  if (st.v < max) { const n = Math.floor((Date.now() - st.t) / per); if (n > 0) { st.v = Math.min(max, st.v + n); st.t += n * per; } } else st.t = Date.now();
  return st.v;
}
/** nhận thể lực: đầy trần thì phần thừa vào dự trữ (không mất) */
export function addStamina(n) { const s = load(); stamina(); const max = staminaMax(s);
  const room = Math.max(0, max - s.stamina.v), put = Math.min(room, n), over = n - put;
  s.stamina.v += put; if (over > 0) s.staminaReserve = Math.min(9999, (s.staminaReserve || 0) + over);
  return { v: s.stamina.v, max, reserve: s.staminaReserve || 0, over }; }
export const staminaTotal = (s = load()) => stamina() + (s.staminaReserve || 0);
export function useStamina(n) { const s = load(); if (staminaTotal(s) < n) return false;
  if (s.stamina.v >= staminaMax(s)) s.stamina.t = Date.now();
  const fromMain = Math.min(s.stamina.v, n); s.stamina.v -= fromMain;
  if (n > fromMain) s.staminaReserve = Math.max(0, (s.staminaReserve || 0) - (n - fromMain));
  return true; }
/** thông tin thể lực cho UI: hiện tại/trần/dự trữ/phút hồi 1 điểm/thời gian hồi đầy */
export function staminaInfo(s = load()) { const v = stamina(), max = staminaMax(s);
  const perMin = staminaRegenMin(s.char?.lv || 1, vipLv(s));
  return { v, max, reserve: s.staminaReserve || 0, perMin, fullMin: Math.max(0, Math.ceil((max - v) * perMin)),
    nearFull: v >= max * 0.9 }; }
/** mua thể lực bằng KNB: +60/lượt, giá tăng dần theo lượt trong ngày */
export function buyStamina() { const s = load(), day = today();
  s.staBuy = s.staBuy?.day === day ? s.staBuy : { day, n: 0 };
  const maxBuy = STA_BUY.prices.length + Math.floor(vipLv(s) / 5);
  if (s.staBuy.n >= maxBuy) return { err: "max", n: s.staBuy.n, maxBuy };
  const price = STA_BUY.prices[Math.min(s.staBuy.n, STA_BUY.prices.length - 1)];
  if (s.char.ingot < price) return { err: "knb", price, n: s.staBuy.n, maxBuy };
  addIngot(-price); s.staBuy.n++; const r = addStamina(STA_BUY.amount);
  return { ok: true, price, n: s.staBuy.n, maxBuy, nextPrice: s.staBuy.n < maxBuy ? STA_BUY.prices[Math.min(s.staBuy.n, STA_BUY.prices.length - 1)] : null, ...r }; }
export const staBuyInfo = (s = load()) => { const day = today(), n = s.staBuy?.day === day ? s.staBuy.n : 0;
  const maxBuy = STA_BUY.prices.length + Math.floor(vipLv(s) / 5);
  return { n, maxBuy, price: n < maxBuy ? STA_BUY.prices[Math.min(n, STA_BUY.prices.length - 1)] : null, amount: STA_BUY.amount }; };
/** nhận thể lực miễn phí mốc giờ sáng/trưa/tối (giờ thật; hour truyền vào để kiểm chứng) */
export function claimFreeStamina(slot, hour = new Date().getHours()) { const s = load(), day = today(), sl = STA_FREE_SLOTS[slot];
  if (!sl) return { err: "slot" };
  s.staFree = s.staFree?.day === day ? s.staFree : { day, got: [] };
  if (s.staFree.got.includes(slot)) return { err: "got", slot };
  if (hour < sl.from || hour >= sl.to) return { err: "hour", slot, from: sl.from, to: sl.to };
  s.staFree.got.push(slot); const amt = staFreeAmount(s.char.lv); const r = addStamina(amt);
  return { ok: true, slot, amount: amt, ...r }; }
/** bạn bè/bang tặng thể lực 1 lần/ngày (mô phỏng local, ghi rõ trong UI) */
export function claimGiftStamina() { const s = load(), day = today();
  if (s.staGiftDay === day) return { err: "got" };
  s.staGiftDay = day; const amt = 20 + Math.floor(Math.min(200, s.char.lv) / 20); const r = addStamina(amt);
  return { ok: true, amount: amt, ...r }; }
const inTeam = (id) => (load().team || []).includes(id);
export function fatesOf(id, team = load().team) { return FATES.filter((f) => (f.a === id || f.b === id) && team.includes(f.a) && team.includes(f.b)); }
/** chỉ số chiến đấu của 1 đệ tử (hoặc "leader" = chưởng môn) */
export function heroStats(id, team = load().team) {
  const s = load();
  if (id === "leader") { const o = stats(); return { id, name: s.char.name, sect: s.char.sect, lv: s.char.lv, hp: Math.round(o.hp * 1.6), atk: o.atk, def: o.def, spd: Math.round(100 + (o.eqBonus?.spd || 0)), crit: o.crit, q: 3, role: "dps", model: "hero", melee: SECT[s.char.sect].range < 4, he: SECT[s.char.sect].he, dodge: o.dodge || 0, lifesteal: o.lifesteal || 0, eqBonus: o.eqBonus,
      armorPen:o.armorPen,critResist:o.critResist,critDmg:o.critDmg,accuracy:o.accuracy,ctrlResist:o.ctrlResist,cdr:o.cdr,aoeDmg:o.aoeDmg,buffEff:o.buffEff,rageDrain:o.rageDrain,reflect:o.reflect,bossDmg:o.bossDmg,dmgReduce:o.dmgReduce,rageGain:o.rageGain,healEff:o.healEff,freeze:o.freeze,burn:o.burn, bkFx: {},
      ttFx: Object.values(s.equip || {}).filter((it) => it?.line === "thongthien").length >= 4 ? { n: 4, rate: 0.18, mul: 0.6 } : null,
      csFx: Object.values(s.equip || {}).filter((it) => it?.line === "coson").length >= 4 ? { n: 4, shield: 0.15 } : null, skill: { name: SECT[s.char.sect].skills[3], kind: "all", mult: 1.3 + 0.05 * (s.skills[3] - 1) }, leader: true }; }
  const h = HERO[id], my = s.heroes[id], lv = my.lv, hq = heroQ(h, my), hline = heroLine(h, my), base = heroStatsAt(h, lv, my.star, my.var || 0, hq);
  const fate = fatesOf(id, team).length * 0.15;
  const cb = titleCollectBuff(s), tb0 = titleBuffTotal(s), htb = TITLES.find((t) => t.id === my.titleId)?.buff || {}, hsb = hsSkillBuff(s), mdb = meridianBuff(s), rb = Math.min(10, my.rb || 0), rbMul = RB_MULT[rb], apt = my.apt || {}, mb = MOUNT_BUFF[s.ride] || {}, pb0 = PET_BUFF[s.pet] || {}, pk = petLvMul(s.pets?.[s.pet]?.lv || 1), pe = petEvo(s.pets?.[s.pet]?.lv || 1), tb = { atk: (tb0.atk || 0) + (htb.atk || 0) * 0.5 + hsb.atk + mdb.atk + cb + (mb.atk || 0) + (pb0.atk || 0) * pk + pe.team, hp: (tb0.hp || 0) + (htb.hp || 0) * 0.5 + hsb.hp + mdb.hp + cb + (mb.hp || 0) + (pb0.hp || 0) * pk + pe.team, def: (tb0.def || 0) + (htb.def || 0) * 0.5 + hsb.def + mdb.def + (pb0.def || 0) * pk + pe.team, crit: (pb0.crit || 0) * pk + pe.team / 2 + hsb.crit + mdb.crit + rb * 0.01 }, bd = 1 + 0.02 * (my.bd || 0);
  const eqs = { atk: 0, hp: 0, def: 0, crit: 0 }; for (const it of Object.values(my.eq || {})) { const pk = 1 + 0.08 * (it.plus || 0); for (const [a, v] of Object.entries(it.stats)) eqs[a] = (eqs[a] || 0) + v * pk; }
  const sb = setBonus(Object.values(my.eq || {}), h.sect); tb.atk += sb.atk; tb.hp += sb.hp; tb.def += sb.def; eqs.crit += sb.crit;
  const bk = heroBkStats(id, s); tb.atk += bk.atk; tb.hp += bk.hp; tb.def += bk.def; eqs.crit += bk.crit;
  /* v2.0 cộng hưởng đệ tử + trang bị cùng dòng + bonus đội theo dòng (trần Công/Máu cộng hưởng ≤ +20%) */
  const res = { spd: 0, crit: 0, freeze: 0, burn: 0, cdr: 0, ctrlResist: 0, healEff: 0 };
  const sameLine = Object.values(my.eq || {}).filter((it) => it && equipLine(it) === hline).length;
  const capAdd = (k, v, cap) => { tb[k] = Math.min((tb[k] || 0) + v, (tb[k] || 0) + cap); };
  if (hline === "hoangkim" && sameLine) { const v = Math.min(0.08, sameLine * 0.02); capAdd("atk", v, 0.2); capAdd("hp", v, 0.2); }
  if (hline === "kimphong" && sameLine) { res.spd += Math.min(12, sameLine * 4); res.crit += Math.min(0.06, sameLine * 0.015); }
  if (hline === "monphai") { const n = Object.values(my.eq || {}).filter((it) => it && equipLine(it) === "monphai" && it.set === h.sect).length;
    if (n) { const v = Math.min(0.12, n * 0.03); capAdd("atk", v, 0.2); capAdd("def", v, 0.2); } }
  if (hline === "tinanh" && sameLine) { const v = Math.min(0.06, sameLine * 0.015); capAdd("atk", v, 0.2); capAdd("hp", v, 0.2); }
  if (hline === "huyenthiet" && sameLine) { capAdd("def", Math.min(0.12, sameLine * 0.03), 0.2); res.ctrlResist += Math.min(0.16, sameLine * 0.04); }
  if (hline === "bangtam" && sameLine) { res.freeze += Math.min(0.08, sameLine * 0.02); res.cdr += Math.min(0.08, sameLine * 0.02); }
  if (hline === "lietdiem" && sameLine) { res.burn += Math.min(0.10, sameLine * 0.025); capAdd("atk", Math.min(0.08, sameLine * 0.02), 0.2); }
  if (hline === "sinhmenh" && sameLine) { res.healEff += Math.min(0.16, sameLine * 0.04); capAdd("hp", Math.min(0.08, sameLine * 0.02), 0.2); }
  /* v2.1 cộng hưởng Thông Thiên/Cố Sơn: đệ tử dòng mới + trang bị cùng dòng; bất kỳ đệ tử nào mặc bộ 4+ cũng có hiệu ứng đặc biệt trong trận (ttFx) */
  const ttN = Object.values(my.eq || {}).filter((it) => it?.line === "thongthien").length;
  const csN = Object.values(my.eq || {}).filter((it) => it?.line === "coson").length;
  if (hline === "thongthien" && ttN) { capAdd("atk", Math.min(0.08, ttN * 0.02), 0.2); res.armorPen = (res.armorPen || 0) + Math.min(0.08, ttN * 0.02); }
  if (hline === "coson" && csN) { capAdd("def", Math.min(0.08, csN * 0.02), 0.2); res.ctrlResist += Math.min(0.12, csN * 0.03); }
  const teamIds = (team || []).filter((x) => x && x !== "leader" && s.heroes[x] && HERO[x]);
  const lineCount = (l) => teamIds.filter((x) => heroLine(HERO[x], s.heroes[x]) === l).length;
  const teamTxt = [];
  const hkN = lineCount("hoangkim");
  if (hkN >= 2) { const v = hkN >= 3 ? 0.07 : 0.04; tb.atk += v; tb.hp += v; teamTxt.push(`👑 Hoàng Kim x${hkN}: toàn đội Công/Máu +${Math.round(v * 100)}%`); }
  if (hline === "kimphong" && lineCount("kimphong") >= 2) { res.spd += 6; res.crit += 0.03; teamTxt.push("💨 Kim Phong x2: Tốc +6, Bạo +3%"); }
  if (hline === "monphai" && teamIds.filter((x) => HERO[x].sect === h.sect).length >= 3) { tb.atk += 0.08; tb.def += 0.08; teamTxt.push("🏯 Môn Phái: 3 đệ tử cùng phái, Công/Thủ +8%"); }
  if (hline === "tinanh" && lineCount("tinanh") >= 2) { tb.atk += 0.03; tb.hp += 0.03; teamTxt.push("⭐ Tinh Anh x2: Công/Máu +3%"); }
  if (hline === "huyenthiet" && lineCount("huyenthiet") >= 2) { tb.def += 0.06; teamTxt.push("🛡️ Huyền Thiết x2: Thủ +6%"); }
  if (hline === "bangtam" && lineCount("bangtam") >= 2) { res.ctrlResist += 0.10; teamTxt.push("❄️ Băng Tâm x2: kháng khống chế +10%"); }
  if (hline === "lietdiem" && lineCount("lietdiem") >= 2) { res.burn += 0.06; teamTxt.push("🔥 Liệt Diệm x2: thiêu đốt +6%"); }
  if (hline === "sinhmenh" && lineCount("sinhmenh") >= 2) { res.healEff += 0.10; teamTxt.push("🌿 Sinh Mệnh x2: hồi máu +10%"); }
  const wear4 = (line) => teamIds.filter((x) => Object.values(s.heroes[x].eq || {}).filter((it) => it?.line === line).length >= 4).length;
  if (wear4("thongthien") >= 2) { tb.atk += 0.04; teamTxt.push("🌌 Thông Thiên x2 bộ 4: toàn đội Công +4%"); }
  if (wear4("coson") >= 2) { tb.def += 0.04; tb.hp += 0.04; teamTxt.push("⛰️ Cố Sơn x2 bộ 4: toàn đội Thủ/Máu +4%"); }
  if (s.stance === "cuong") { tb.atk += 0.08; tb.def -= 0.05; } else if (s.stance === "tiem") { tb.def += 0.08; tb.atk -= 0.05; }
  if ((s.buffUntil || 0) > Date.now()) tb.atk += 0.1; // Chiến Cổ Lệnh: +10% Công đệ tử khi còn hiệu lực
  return { id, name: h.name, sect: h.sect, lv, star: my.star, q: hq, line: hline, teamTxt, role: h.role, model: h.model, tint: h.tint, melee: h.melee,
    var: my.var || 0, varName: HERO_VARIANTS[my.var || 0].name, base,
    hp: Math.round((base.hp * (1 + fate) * bd + eqs.hp) * (1 + (tb.hp || 0)) * rbMul * (1 + (apt.hp || 0) * 0.003)),
    mp: base.mp, atk: Math.round((base.atk * (1 + fate) * bd + eqs.atk) * (1 + (tb.atk || 0)) * rbMul * (1 + (apt.atk || 0) * 0.003)),
    def: Math.round((base.def * bd + eqs.def) * (1 + (tb.def || 0)) * rbMul * (1 + (apt.def || 0) * 0.003)),
    spd: Math.round(base.spd + bk.spd + (sb.spd || 0) + res.spd + (apt.spd || 0) * 0.15),
    crit: Math.min(0.75, base.crit + eqs.crit + (tb.crit || 0) + res.crit + (apt.crit || 0) * 0.0005),
    dodge: Math.min(0.6, base.dodge + bk.dodge + (sb.dodge || 0) + (apt.dodge || 0) * 0.0005),
    lifesteal: Math.min(0.5, base.lifesteal + bk.lifesteal + (sb.lifesteal || 0)), resist: base.resist, bks: (my.bks || []).filter(Boolean),
    armorPen:(sb.armorPen||0)+(res.armorPen||0)+mdb.armorPen,critResist:sb.critResist||0,critDmg:sb.critDmg||0,accuracy:sb.accuracy||0,ctrlResist:(sb.ctrlResist||0)+res.ctrlResist+mdb.ctrlResist,cdr:(sb.cdr||0)+res.cdr,
    aoeDmg:sb.aoeDmg||0,buffEff:sb.buffEff||0,rageDrain:sb.rageDrain||0,reflect:(sb.reflect||0)+mdb.reflect,bossDmg:sb.bossDmg||0,dmgReduce:sb.dmgReduce||0,
    rageGain:(sb.rageGain||0)+mdb.rageGain,healEff:(sb.healEff||0)+res.healEff+mdb.healEff,freeze:(sb.freeze||0)+res.freeze,burn:(sb.burn||0)+res.burn,
    he: SECT[h.sect]?.he, eqBonus: sb, rb, rbMul, apt, bkFx: { ...heroBkFx(id, s),
      rageStart: (heroBkFx(id, s).rageStart || 0) + mdb.rageStart, shieldStart: (heroBkFx(id, s).shieldStart || 0) + mdb.shieldStart },
    titleId: my.titleId || null,
    ttFx: ttN >= 4 ? { n: ttN, rate: 0.18, mul: 0.6 } : null, csFx: csN >= 4 ? { n: csN, shield: 0.15 } : null,
    eq: my.eq || {}, aoe: aoeInfo(h, my), buffSk: buffInfo(h, my), skill: ultPathApply({ ...h.skill, mult: h.skill.mult * skHeroMul(my.sk || 1) * (1 + 0.08 * Math.max(0, hq - h.q)), lv: my.sk || 1 }, my), fate, tactic: s.tactics?.[id] || "near" };
}
export const unitPower = (u) => Math.round(u.hp * 0.5 + u.atk * 8 + u.def * 6 + u.spd * 2 + ((u.armorPen||0)+(u.critDmg||0)+(u.bossDmg||0)+(u.dmgReduce||0)+(u.cdr||0)) * 50000);
export function teamPower() { const s = load(); return (s.team || []).filter(Boolean).reduce((a, id) => a + unitPower(heroStats(id)), 0); }
/** dự bị 6 đệ tử thay người khi chết trong battle (thứ tự ô 1→6) */
export const reserveIds = (s = load()) => (s.reserve || []).filter(Boolean);
export const reservePower = (s = load()) => reserveIds(s).reduce((a, id) => a + unitPower(heroStats(id)), 0);
/** xếp/gỡ dự bị ô i (0..5); chặn trùng đệ tử chính và trùng dự bị khác */
export function setReserve(i, id) {
  const s = load(); s.reserve = Array.from({ length: 6 }, (_, k) => s.reserve?.[k] || null);
  if (i < 0 || i > 5) return "slot";
  if (!id) { s.reserve[i] = null; return "ok"; }
  if (!s.heroes?.[id]) return "none";
  if ((s.team || []).includes(id)) return "team";
  if (s.reserve.some((x, k) => x === id && k !== i)) return "dup";
  s.reserve[i] = id; return "ok";
}
/** dữ liệu dự bị cho Battle.setup (chỉ số đầy đủ trang bị/bí kíp/hướng tuyệt kỹ như đội chính) */
export const reserveData = (s = load(), exclude = []) =>
  reserveIds(s).filter((id) => !exclude.includes(id)).map((id) => ({ ...heroStats(id), vfx: HERO[id].sect }));
export function addHeroOrShards(id, shardsIfOwned = null, startLv = 1) {
  const s = load(), h = HERO[id];
  if (!s.heroes[id]) { const v = rollVariant(); s.heroes[id] = { lv: Math.max(1, startLv), exp: 0, star: 1, shards: s.heroShards?.[id] || 0, var: v };
    if (s.heroShards) delete s.heroShards[id];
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
  s.rec = { day: "", free1: 0, t2: 0, t3: 0, total: 0, pityS: 0, pitySS: 0, pitySR: 0, pitySRp: 0, pitySSS: 0, ...(s.rec || {}) };
  const pool = recruitPoolAt(s.char.lv), evSect = recruitEventSect().id, startLv = recruitStartLv(s.char.lv);
  const results = [];
  for (let i = 0; i < times; i++) {
    s.rec.total++; s.rec.pityS++; s.rec.pitySS++; s.rec.pitySR++; s.rec.pitySRp++; s.rec.pitySSS++;
    let q = 6, r = Math.random() * 100;
    for (let k = 0; k < 7; k++) { if (r < pool.rates[k]) { q = k; break; } r -= pool.rates[k]; }
    if (s.char.lv >= 40 && s.rec.pitySSS >= RECRUIT_PITY.sss) q = 6;
    else if (s.char.lv >= 20 && s.rec.pitySRp >= RECRUIT_PITY.srp && q < 5) q = 5;
    else if (s.rec.pitySR >= RECRUIT_PITY.sr && q < 4) q = 4;
    else if (s.rec.pitySS >= RECRUIT_PITY.ss && q < 3) q = 3;
    else if (s.rec.pityS >= RECRUIT_PITY.s && q < 2) q = 2;
    if (q >= 2) s.rec.pityS = 0;
    if (q >= 3) s.rec.pitySS = 0;
    if (q >= 4) s.rec.pitySR = 0;
    if (q >= 5) s.rec.pitySRp = 0;
    if (q >= 6) s.rec.pitySSS = 0;
    /* chọn đệ tử: phái sự kiện tuần trọng số ×3, ưu tiên chưa sở hữu (giảm trùng) */
    let cands = HEROES.filter((h) => h.q === q);
    const fresh = cands.filter((h) => !s.heroes[h.id]);
    if (fresh.length && Math.random() < 0.7) cands = fresh;
    const weighted = cands.flatMap((h) => (h.sect === evSect ? [h, h, h] : [h]));
    const h = weighted[Math.floor(Math.random() * weighted.length)];
    results.push({ id: h.id, q, ...addHeroOrShards(h.id, null, startLv) });
  }
  return { results, cost, pay, pool, pityS: s.rec.pityS, pitySS: s.rec.pitySS, pitySR: s.rec.pitySR, pitySRp: s.rec.pitySRp, pitySSS: s.rec.pitySSS, total: s.rec.total };
}
export function heroLevelUp(id) { const s = load(), my = s.heroes[id], c = heroUpCost(my.lv); if (my.lv >= s.char.lv) return "cap"; if (s.char.gold < c) return "gold"; addGold(-c); my.lv++; return "ok"; }
export function heroStarUp(id) { const s = load(), my = s.heroes[id], c = starCost(my.star, heroQ(HERO[id], my)); if (my.star >= 5) return "max"; if (my.shards < c) return "shards"; my.shards -= c; my.star++; return "ok"; }
/** exp sau trận cho các đệ tử ra trận (không vượt cấp chưởng môn) */
export function heroExp(ids, n) {
  const s = load();
  for (const id of ids) { if (id === "leader" || !s.heroes[id]) continue; const my = s.heroes[id];
    my.exp += Math.round(n * (1 + Math.min(10, my.rb || 0) * 0.5)); // trùng sinh: exp đệ tử +50%/lần trùng sinh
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
  if (d.chestLv) { const lv = d.chestLv, q = lv >= 60 && Math.random() < 0.12 ? 5 : lv >= 40 ? 4 : lv >= 25 ? 3 : 2;
    const r = { gold: Math.round(1500 * Math.pow(lv, 1.25) * (0.8 + Math.random() * 0.4)), equip: [null, q],
      items: [["linhdan", 3 + Math.floor(lv / 10)], ["stone", 3 + Math.floor(lv / 10)]] };
    if (Math.random() < 0.6) r.items.push([["kanglong", "dauchuyen", "batphuong"][Math.floor(Math.random() * 3)], 1]);
    r.items.push(["tantrang" + rankAtLvS(lv), 2 + Math.floor(lv / 40)]); if (Math.random() < 0.35) r.bk = [{ r: rollBkRank(lv, 1) }]; // v1.6
    const g = grant(r), pool = HEROES.filter((h) => h.q >= (lv >= 100 ? 3 : 2));
    const h = pool[Math.floor(Math.random() * pool.length)], x = addHeroOrShards(h.id, 10 + Math.floor(lv / 10));
    g.lines.push(`🎴 ${h.name} ${x.new ? "gia nhập!" : "×" + x.shards + " mảnh"}`); return g; }
  if (id === "ruong_sr") { const it = makeEquip(null, Math.max(40, s.char.lv), 5, { src: "ruongsr", boss: true });
    const w = addEquip(it); addItem("thantinh", 1);
    return { lines: [`<span style="color:${QUALITY[it.q].color}">[${QUALITY[it.q].rank}] ${it.name}</span> · ${EQ_LINES[equipLine(it)].name}${w !== "bag" ? " (túi đầy → " + (w === "warehouse" ? "kho phụ" : "thư tạm") + ")" : ""}`, "🌟 Thần Tinh ×1"], up: 0 }; }
  if (id === "manh_sr") { const pool = HEROES.filter((h) => h.q >= 4), h = pool[Math.floor(Math.random() * pool.length)];
    if (s.heroes[h.id]) { s.heroes[h.id].shards += 10;
      return { lines: [`🧩 [${HQ[h.q].name}] ${h.name} +10 mảnh nâng sao (có ${s.heroes[h.id].shards})`], up: 0 }; }
    s.heroShards ||= {}; s.heroShards[h.id] = (s.heroShards[h.id] || 0) + 10;
    return { lines: [`🧩 [${HQ[h.q].name}] ${h.name} +10 mảnh (có ${s.heroShards[h.id]}/${HQ[h.q].shards} — đủ thì ghép ở trang Đệ tử)`], up: 0 }; }
  if (id === "rbikip") { const b = addBikip(null, rollBkRank(s.char.lv || 1)); const D = BK[b.id]; return { lines: [`<span style="color:${RANKS[D.r].color}">${D.icon} Bí kíp ${D.name} [${RANKS[D.r].name}]</span>`], up: 0, bk: b }; }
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
    if (d.stamina) addStamina(d.stamina);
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
export function heroEquip(id, uid, slotKey = null) { const s = load(), it = removeUid(uid); if (!it) return; const my = s.heroes[id]; my.eq ||= {};
  const k = slotKey || it.slot, old = my.eq[k]; my.eq[k] = it; if (old) s.bag.push(old); }
export function heroUnequip(id, slot) { const s = load(), my = s.heroes[id]; const it = my.eq?.[slot]; if (!it) return false;
  if (s.bag.length < bagMax(s)) { delete my.eq[slot]; s.bag.push(it); return "bag"; }
  if ((s.warehouse ||= []).length < warehouseMax(s)) { delete my.eq[slot]; s.warehouse.push(it); return "warehouse"; }
  return false; }
export const teamSlots = () => Math.min(6, 2 + Math.floor(load().char.lv / 4));

/* ---------- v0.5 */
export const titlesOwned = (s = load()) => TITLES.filter((t) => { try { return t.test(s); } catch { return false; } });
/** v1.4: cộng dồn sưu tầm danh hiệu — mỗi danh hiệu đã mở +0,1% Công/Sinh lực cho đệ tử, trần +5% (50 danh hiệu).
    Áp trong heroStats cùng buff danh hiệu đang đeo; không áp cho chưởng môn (stats) như buff đeo cũ. */
export const titleCollectBuff = (s = load()) => Math.min(0.05, titlesOwned(s).length * 0.001);
export const wornTitle = (s = load()) => TITLES.find((t) => t.id === s.title) || null;
/* ===== v2.1: đeo tối đa 6 danh hiệu cùng lúc trên đầu chưởng môn =====
   save.titles = mảng 6 ô (id hoặc null), save.title = ô 1 (tương thích code cũ/chat/xếp hạng).
   Mỗi danh hiệu đeo cộng buff thật cho đệ tử; TỔNG trần: Công +35% · Sinh lực +35% · Thủ +25%.
   Bộ cùng nhóm: 2 cái +1,5% Công/Máu · 3 cái +3% · 4+ cái +4,5% (tính trong trần tổng).
   Đệ tử đeo 1 danh hiệu riêng (heroes[id].titleId): nhận 50% buff của danh hiệu đó, chỉ cho mình. */
export const TITLE_SLOTS = 6, TITLE_CAP = { atk: 0.35, hp: 0.35, def: 0.25 };
export function ensureV21(s = load()) {
  const valid = (id) => TITLES.some((t) => t.id === id) ? id : null;
  if (!Array.isArray(s.titles)) s.titles = [valid(s.title), null, null, null, null, null];
  const seen = new Set();
  s.titles = Array.from({ length: TITLE_SLOTS }, (_, i) => { const id = valid(s.titles[i]); if (!id || seen.has(id)) return null; seen.add(id); return id; });
  if (!s.titles.some(Boolean) && valid(s.title)) s.titles[0] = s.title;
  s.title = s.titles.find(Boolean) || null;
  s.v21 = s.v21 && typeof s.v21 === "object" ? s.v21 : {};
  const v = s.v21;
  /* bổ sung trường thiếu TẠI CHỖ (không thay object — trang đang giữ tham chiếu v.hoason/tanlang/thuonghoi) */
  const fill = (o, d) => { for (const [k, val] of Object.entries(d)) if (o[k] === undefined) o[k] = val; return o; };
  v.hoason = fill(v.hoason && typeof v.hoason === "object" ? v.hoason : {},
    { best: 0, wins: 0, kiemY: 0, skill: {}, week: "", weekPts: 0, sweepDay: "", sweeps: 0 });
  v.hoason.skill ||= {};
  v.tanlang = fill(v.tanlang && typeof v.tanlang === "object" ? v.tanlang : {},
    { cleared: {}, total: 0, bossKills: 0, chests: 0, day: "", runs: 0, buys: 0 });
  v.tanlang.cleared ||= {};
  v.thuonghoi = fill(v.thuonghoi && typeof v.thuonghoi === "object" ? v.thuonghoi : {},
    { lv: 1, exp: 0, rep: 0, total: 0, profit: 0, cart: 0, warehouse: 0, team: 0, day: "", dayDone: 0, week: "", weekDone: 0, chain: 0, active: null });
  v.meridian = fill(v.meridian && typeof v.meridian === "object" ? v.meridian : {}, { pts: {}, chankinh: 1 });
  v.meridian.pts ||= {};
  v.pv = fill(v.pv && typeof v.pv === "object" ? v.pv : {}, { cups: 0, wins: 0, week: "", pts: 0, day: "", n: 0 });
  v.vd = fill(v.vd && typeof v.vd === "object" ? v.vd : {}, { day: "", runs: 0, dmg: 0, totalDmg: 0, kills: 0, claimed: [] });
  v.vd.claimed ||= [];
  v.mc = fill(v.mc && typeof v.mc === "object" ? v.mc : {}, { best: 0, day: "", runs: 0, chests: 0, cur: null });
  v.pld = fill(v.pld && typeof v.pld === "object" ? v.pld : {}, { best: 0, wins: 0, day: "", runs: 0 });
  v.cc = fill(v.cc && typeof v.cc === "object" ? v.cc : {}, { merit: 0, totalMerit: 0, owned: {}, week: "", pts: 0, taxDay: "", captures: 0 });
  v.cc.owned ||= {};
  v.rebirth = fill(v.rebirth && typeof v.rebirth === "object" ? v.rebirth : {}, { total: 0 });
  if (s.char && !v.mailSent) { v.mailSent = true; s.mail = Array.isArray(s.mail) ? s.mail : [];
    s.mail.unshift({ id: "v21mail", kind: "pt", title: "🎖️ Cập nhật v2.1: 6 danh hiệu + Hoa Sơn + Tần Lăng + Thương Hội",
      body: "Thêm <b>Kinh Mạch Nhâm/Đốc/Bát Mạch + Chân Kinh</b>, <b>Phong Vân Luận Kiếm</b>, boss <b>Viêm Đế</b>, <b>Mê Cung Thiên Trì</b>, <b>Phong Lăng Độ</b>, <b>Loạn Chiến Cửu Châu</b> và <b>Trùng Sinh đệ tử cấp 200</b> (Hoạt động). Chưởng môn nay đeo được <b>6 danh hiệu cùng lúc</b> trên đầu (trang Danh hiệu). Mở <b>Hoa Sơn Luận Kiếm</b> 30 tầng, <b>Tần Thủy Hoàng Lăng</b> 6 khu × 3 độ khó và <b>Nhiệm vụ Thương Hội</b> giao thương giữa các thành — vào từ Hoạt động. Trang bị mới <b>Thông Thiên</b> (công/phá giáp) và <b>Cố Sơn</b> (thủ/bất động) phẩm SR/SR+/SSS rơi ở các hệ trên. (Mô phỏng local, không phải online thật.)",
      r: { gold: 50000, items: [["gaquay", 5]] } }); }
  return v;
}
export const wornTitles = (s = load()) => { ensureV21(s); return s.titles.map((id) => TITLES.find((t) => t.id === id) || null); };
export function titleBuffTotal(s = load()) {
  ensureV21(s);
  const worn = s.titles.filter(Boolean).map((id) => TITLES.find((t) => t.id === id)).filter(Boolean);
  const out = { atk: 0, hp: 0, def: 0 }, groups = {};
  for (const t of worn) { for (const k of ["atk", "hp", "def"]) out[k] += t.buff?.[k] || 0; groups[t.group] = (groups[t.group] || 0) + 1; }
  const setBonus = [];
  for (const [g, n] of Object.entries(groups)) if (n >= 2) { const v = n >= 4 ? 0.045 : n === 3 ? 0.03 : 0.015;
    out.atk += v; out.hp += v; setBonus.push({ group: g, n, v }); }
  for (const k of ["atk", "hp", "def"]) out[k] = Math.min(out[k], TITLE_CAP[k]);
  out.setBonus = setBonus; out.worn = worn;
  return out;
}
/** kỹ năng luận kiếm Hoa Sơn: 4 kỹ, mỗi kỹ tối đa cấp 20, nâng bằng Kiếm Ý — cộng thật cho đệ tử */
export const HS_SKILLS = [
  { id: "kiem", name: "Kiếm Ý Quyết", icon: "🗡️", desc: "Công đệ tử +0,4%/cấp", per: { atk: 0.004 } },
  { id: "than", name: "Hoa Sơn Thân Pháp", icon: "💨", desc: "Bạo kích +0,15%/cấp", per: { crit: 0.0015 } },
  { id: "khi", name: "Tử Hà Thần Công", icon: "🟣", desc: "Sinh lực đệ tử +0,4%/cấp", per: { hp: 0.004 } },
  { id: "thu", name: "Thiết Kiếm Thủ Thế", icon: "🛡️", desc: "Thủ đệ tử +0,3%/cấp", per: { def: 0.003 } }];
export const hsSkillCost = (lv) => 5 + lv * 5; // Kiếm Ý cho cấp kế (lv hiện tại 0→1: 5, 19→20: 100)
export function hsSkillBuff(s = load()) {
  const sk = s.v21?.hoason?.skill || {}, out = { atk: 0, hp: 0, def: 0, crit: 0 };
  for (const d of HS_SKILLS) { const lv = Math.min(20, sk[d.id] || 0);
    for (const [k, v] of Object.entries(d.per)) out[k] += v * lv; }
  return out;
}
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
export function dq(type, n = 1) { const s = load(), d = new Date().toISOString().slice(0, 10); if (!s.dq || s.dq.day !== d) s.dq = { day: d, got: [] }; s.dq[type] = (s.dq[type] || 0) + n;
  s.act = s.act?.day === d ? s.act : { day: d, pts: 0, got: [] }; s.act.pts = Math.min(120, s.act.pts + n * 5);
  s.cnt ||= {}; s.cnt[type] = (s.cnt[type] || 0) + n; } // v1.6: thêm bộ đếm trọn đời cho nhiệm vụ Kỳ Duyên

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

/* -------------------------------------------------- v1.6 BÍ KÍP (phẩm B/A/S/SS, cấp 1→200, đột phá 50/100/150) */
const bkList = (s = load()) => (s.bk ||= []);
export const bkByUid = (u, s = load()) => bkList(s).find((b) => b.uid === u);
export function addBikip(id = null, r = null) { const s = load(); if (!id) { const rr = r ?? rollBkRank(s.char?.lv || 1); const L = BIKIP.filter((b) => b.r === rr); id = L[Math.floor(Math.random() * L.length)].id; }
  const it = { uid: "bk" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), id, lv: 1, exp: 0, brk: 0, on: null }; bkList(s).push(it); return it; }
export function heroBkStats(id, s = load()) { const o = { atk: 0, hp: 0, def: 0, crit: 0, dodge: 0, lifesteal: 0, spd: 0 }, my = s.heroes?.[id];
  for (const u of my?.bks || []) { const b = u && bkByUid(u, s); if (!b) continue; const d = BK[b.id]; for (const k of d.st) o[k] += bkStat(d.r, k, b.lv); } return o; }
export function bkEquip(heroId, slot, u) { const s = load(), my = s.heroes[heroId]; if (slot === 4 && heroLine(HERO[heroId], my) !== "tinanh") return "line"; if ((my.lv || 1) < bkSlotLv[slot]) return "lock"; my.bks = Array.from({ length: 5 }, (_, i) => my.bks?.[i] || null);
  const b = u && bkByUid(u, s); if (u && !b) return "none";
  if (b?.on && b.on !== heroId) { const o = s.heroes[b.on]; if (o?.bks) o.bks = o.bks.map((x) => (x === u ? null : x)); }
  if (b && my.bks.some((x, i) => i !== slot && x && bkByUid(x, s)?.id === b.id)) return "dup";
  const old = my.bks[slot] && bkByUid(my.bks[slot], s); if (old) old.on = null; my.bks[slot] = u || null; if (b) b.on = heroId; return "ok"; }
/** tu luyện: dùng n Tàn Trang loại rank (cùng phẩm hoặc thấp hơn đều được) */
export function bkTrain(u, pageId, n = 1) { const s = load(), b = bkByUid(u, s); if (!b) return { err: "none" }; const d = BK[b.id], cap = bkCap(b.brk);
  if (b.lv >= cap) return { err: b.lv >= 200 ? "max" : "break" }; if (b.lv >= (s.char.lv || 1) + 20 && b.lv >= 50) return { err: "charlv" };
  let used = 0, up = 0; while (used < n && b.lv < cap && count(pageId) > 0) { useItem(pageId); used++; b.exp += ITEMS[pageId].bkExp;
    while (b.lv < cap && b.exp >= bkExpNeed(d.r, b.lv)) { b.exp -= bkExpNeed(d.r, b.lv); b.lv++; up++; } }
  if (b.lv >= cap) b.exp = 0; if (used) dq("tuluyen", used); return { used, up, lv: b.lv }; }
export function bkBreak(u) { const s = load(), b = bkByUid(u, s); if (!b) return "none"; if (b.brk >= 3) return "max"; if (b.lv < bkCap(b.brk)) return "lv";
  const c = bkBreakCost(BK[b.id].r, b.brk); if (s.char.gold < c.gold) return "gold";
  const dup = bkList(s).find((x) => x.id === b.id && x.uid !== u && !x.on); if (!dup && count("dotphadan") < 1) return "dup";
  addGold(-c.gold); if (dup) s.bk = s.bk.filter((x) => x !== dup); else useItem("dotphadan"); b.brk++; return "ok"; }
export function bkDecomp(u) { const s = load(), b = bkByUid(u, s); if (!b || b.on) return null; const r = bkDecompose(b); s.bk = s.bk.filter((x) => x !== b); addItem(r.id, r.n); return r; }
/** tuyệt kỹ đệ tử trên tầng 10: nâng chắc chắn */
export function heroSkillUp(id) { const s = load(), my = s.heroes[id], sk = my.sk || 1; if (sk >= SK_HERO_MAX) return "max"; if (sk < 10) return "low";
  if (sk >= (my.lv || 1) + 10) return "herolv"; const c = skHeroCost(sk), books = ["kanglong", "dauchuyen", "batphuong"];
  if (s.char.gold < c.gold) return "gold"; if (books.reduce((a, b) => a + count(b), 0) < c.book) return "book"; if (c.page && count(c.page.id) < c.page.n) return "page";
  addGold(-c.gold); let k = c.book; for (const b of books) while (k > 0 && count(b) > 0) { useItem(b); k--; } if (c.page) useItem(c.page.id, c.page.n);
  my.sk = sk + 1; dq("thamngo"); return "ok"; }

/* -------------------------------------------------- v1.6 TRANG BỊ: rèn cấp tới 200, tiến phẩm tới SS */
export function findEquip(u, s = load()) { let it = s.bag.find((x) => x.uid === u); if (it) return { it, where: "bag" };
  it = (s.warehouse || []).find((x) => x.uid === u); if (it) return { it, where: "warehouse" };
  for (const [k, v] of Object.entries(s.equip || {})) if (v?.uid === u) return { it: v, where: "leader:" + k };
  for (const [id, h] of Object.entries(s.heroes || {})) for (const [k, v] of Object.entries(h.eq || {})) if (v?.uid === u) return { it: v, where: id + ":" + k };
  return null; }
export const allEquips = (s = load()) => [...s.bag.filter((x) => x.kind === "equip"), ...(s.warehouse || []).filter((x) => x.kind === "equip"), ...Object.values(s.equip || {}).filter(Boolean), ...Object.values(s.heroes || {}).flatMap((h) => Object.values(h.eq || {}).filter(Boolean))];
const rename = (it) => { ensureEquip(it); it.name = equipNameOf(it.slot, it.lv, it.q, equipLine(it)); };
export function useStones(n) { const L = [["stone", 1], ...[20, 60, 100, 140, 200].map((l) => ["stone" + l, ITEMS["stone" + l].stoneMul])]; let have = L.reduce((a, [id, m]) => a + count(id) * m, 0); if (have < n) return false;
  for (const [id, m] of L) while (n > 0 && count(id) > 0) { useItem(id); n -= m; } return true; }
export const stonePower = () => [["stone", 1], ...[20, 60, 100, 140, 200].map((l) => ["stone" + l, ITEMS["stone" + l].stoneMul])].reduce((a, [id, m]) => a + count(id) * m, 0);
export function eqLevelUp(u, times = 1) { const s = load(), f = findEquip(u, s); if (!f) return { err: "none" }; const it = f.it; let up = 0;
  while (up < times) { if (it.lv >= EQ_MAX_LV) return { err: up ? null : "max", up, it }; if (it.lv >= (s.char.lv || 1)) return { err: up ? null : "charlv", up, it };
    const c = eqLvCost(it.lv); if (s.char.gold < c.gold) return { err: up ? null : "gold", up, it }; if (!useStones(c.stone)) return { err: up ? null : "stone", up, it };
    addGold(-c.gold); const k = eqLvFactor(it.lv + 1) / eqLvFactor(it.lv), kc = (1 + (it.lv + 1) * 0.02) / (1 + it.lv * 0.02); for (const a of Object.keys(it.stats)) it.stats[a] = a === "crit" ? +(it.stats[a] * kc).toFixed(3) : Math.round(it.stats[a] * k);
    it.lv++; up++; rename(it); dq("renluyen"); }
  return { up, it }; }
/* tiến phẩm: ≤SS chắc chắn như cũ; SS→SR/SR+→SSS có tỉ lệ + bảo hiểm (phù hoặc bạc).
   Thất bại KHÔNG mất món chính; chỉ mất món hiến tế + nguyên liệu (bảo hiểm giữ lại món hiến tế, vẫn mất nguyên liệu). */
export const rankInsureGold = (q) => Math.round(eqRankCost(q).gold * 0.5);
export function eqRankUp(u, fodderUid, insure = "") { // insure: "" | "item" | "gold"
  const s = load(), f = findEquip(u, s); if (!f) return "none"; const it = ensureEquip(f.it), q = it.q + 1; if (q > 7) return "max";
  if (it.lv < EQ_RANK_NEED[q]) return "lv"; const c = eqRankCost(q);
  const ig = insure === "gold" && c.rate < 1 ? rankInsureGold(q) : 0;
  if (s.char.gold < c.gold + ig) return "gold";
  if (c.pill && count("dotphadan") < c.pill) return "pill";
  if (c.thantinh && count("thantinh") < c.thantinh) return "thantinh";
  if (insure === "item" && c.rate < 1 && !count("baohiem")) return "insure";
  const fd = s.bag.find((x) => x.uid === fodderUid && x.kind === "equip" && x.slot === it.slot && x.uid !== u &&
    (q >= 5 ? x.q === it.q : x.q >= it.q)); if (!fd) return "fodder";
  addGold(-c.gold - ig); if (c.pill) useItem("dotphadan", c.pill); if (c.thantinh) useItem("thantinh", c.thantinh);
  if (insure === "item" && c.rate < 1) useItem("baohiem");
  dq("tienpham");
  if (Math.random() >= c.rate) { if (!insure) removeUid(fd.uid); return insure ? "fail_insured" : "fail"; }
  removeUid(fd.uid);
  const k = QUALITY[q].mul / QUALITY[it.q].mul; for (const a of Object.keys(it.stats)) it.stats[a] = a === "crit" ? +(it.stats[a] * k).toFixed(3) : Math.round(it.stats[a] * k);
  const subs = ["atk", "hp", "def", "crit"].filter((x) => x !== SLOT[it.slot].main), a = subs[Math.floor(Math.random() * subs.length)], v = { atk: 6, hp: 55, def: 4, crit: 0.012 }[a] * (a === "crit" ? 1 + it.lv * 0.02 : eqLvFactor(it.lv)) * QUALITY[q].mul * 0.35;
  it.stats[a] = (it.stats[a] || 0) + (a === "crit" ? +v.toFixed(3) : Math.round(v)); if (it.stats.crit) it.stats.crit = +it.stats.crit.toFixed(3); it.q = q;
  rename(it);
  while ((it.subLines || []).length < SUBLINE_N[q] + (equipLine(it) === "tinanh" ? 1 : 0)) it.subLines.push(rollSubLine(q));
  return "ok"; }
/* hợp thành: 3 món cùng phẩm cùng ô trong túi (không ghim/khóa) → 1 món phẩm trên cùng ô/dòng của món đầu.
   SSS không hợp thành tiếp. Món tạo ra cấp = cấp thấp nhất trong 3 món, tối thiểu cấp rèn của phẩm mới nếu đủ. */
export function eqCombine(uids) {
  const s = load(), items = (uids || []).map(u => s.bag.find(x => x.uid === u && x.kind === "equip")).filter(Boolean);
  if (items.length !== 3) return { err: "need" };
  const [a] = items; if (a.q >= 7) return { err: "max" };
  if (!items.every(x => x.slot === a.slot && x.q === a.q)) return { err: "same" };
  if (items.some(x => isProtected(x.uid, s))) return { err: "protected" };
  const q = a.q + 1, lv = Math.max(Math.min(...items.map(x => x.lv)), Math.min(EQ_RANK_NEED[q] || 1, s.char.lv || 1));
  for (const x of items) removeUid(x.uid);
  const it = makeEquip(a.slot, lv, q, { line: equipLine(a), sect: a.set, he: a.he });
  const w = addEquip(it); dq("hopthanhtb");
  return { ok: true, it, where: w };
}
export const eqCombinePool = (slot, q, s = load()) => s.bag.filter(x => x.kind === "equip" && x.slot === slot && x.q === q && !isProtected(x.uid, s));

/* -------------------------------------------------- v1.7 SKILL + TRANG BỊ */
/** hiệu ứng đặc biệt của bí kíp đang đeo (cộng dồn, trần từng loại) */
export function heroBkFx(id, s = load()) {
  const o = {}, my = s.heroes?.[id];
  for (const u of my?.bks || []) { const b = u && bkByUid(u, s), f = b && bkFxVal(b); if (f) o[f.type] = (o[f.type] || 0) + f.v; }
  const cap = { rageStart: 70, rageTick: 6, ultCost: 35, reflect: 0.3, critLifesteal: 0.4, shieldStart: 0.35, healTick: 0.03 };
  for (const k of Object.keys(o)) o[k] = Math.min(cap[k] || o[k], o[k]);
  return o;
}
/** hợp thành bí kíp: 3 quyển cùng phẩm (không đang đeo, lấy cấp thấp nhất) → 1 quyển phẩm trên ngẫu nhiên.
    Phẩm SS hợp thành ra 1 quyển SS mới + 5 Tàn Trang SS (trần phẩm). */
export function bkCombine(r) {
  const s = load(), pool = (s.bk || []).filter((b) => BK[b.id].r === r && !b.on).sort((a, b) => a.lv - b.lv);
  if (pool.length < 3) return { err: "need", have: pool.length };
  const used = pool.slice(0, 3); s.bk = s.bk.filter((b) => !used.includes(b));
  const out = addBikip(null, Math.min(3, r + 1)); let extra = null;
  if (r >= 3) { addItem("tantrang3", 5); extra = "tantrang3"; }
  dq("hopthanhbk"); return { ok: true, bk: out, used, extra };
}
export const bkCombineHave = (r, s = load()) => (s.bk || []).filter((b) => BK[b.id].r === r && !b.on).length;
/** chọn/đổi hướng tuyệt kỹ mốc tầng 100/200: lần đầu miễn phí, đổi hướng tốn bạc + Tàn Trang */
export const ultPathCost = (tier) => ({ gold: tier >= 200 ? 2000000 : 500000, page: { id: "tantrang" + (tier >= 200 ? 3 : 2), n: tier >= 200 ? 5 : 3 } });
export function ultPathSet(id, tier, path) {
  const s = load(), my = s.heroes[id]; if (!my || ![100, 200].includes(tier) || !["A", "B"].includes(path)) return "none";
  if ((my.sk || 1) < tier) return "lock";
  my.ultPath ||= {}; if (my.ultPath[tier] === path) return "same";
  if (my.ultPath[tier]) { const c = ultPathCost(tier);
    if (s.char.gold < c.gold) return "gold"; if (count(c.page.id) < c.page.n) return "page";
    addGold(-c.gold); useItem(c.page.id, c.page.n); }
  my.ultPath[tier] = path; dq("thamngo"); return "ok";
}
/** nâng 1 kỹ năng phái (dùng chung bi-kip) */
export function skillUpOne(i) {
  const s = load(), lv = s.skills[i];
  if (s.char.lv < SKILL_KIT[i].unlock) return "lock";
  if (lv >= SKILL_MAX) return "max";
  if (lv >= s.char.lv + 10) return "charlv";
  const c = skillUpCost(lv);
  if (s.char.gold < c.gold) return "gold";
  if (c.book && count("bitich") < c.book) return "book";
  if (c.page && count(c.page.id) < c.page.n) return "page";
  addGold(-c.gold); if (c.book) useItem("bitich", c.book); if (c.page) useItem(c.page.id, c.page.n);
  s.skills[i]++; dq("thamngo"); return "ok";
}
/** tổng chi phí nâng hàng loạt mọi kỹ năng phái tới khi hết tài nguyên/giới hạn (mô phỏng, không trừ) */
export function skillBulkPlan(s = load()) {
  const lv = [...s.skills], cap = Math.min(SKILL_MAX, s.char.lv + 10);
  let gold = s.char.gold, book = count("bitich"), pages = [0, 1, 2, 3].map((r) => count("tantrang" + r));
  const cost = { gold: 0, book: 0, pages: [0, 0, 0, 0], ups: 0, per: [0, 0, 0, 0, 0, 0, 0, 0, 0] };
  let go = true;
  while (go) { go = false;
    for (let i = 0; i < 9; i++) { if (s.char.lv < SKILL_KIT[i].unlock || lv[i] >= cap) continue;
      const c = skillUpCost(lv[i]), pr = c.page ? +c.page.id.slice(-1) : -1;
      if (gold < c.gold || book < c.book || (pr >= 0 && pages[pr] < c.page.n)) continue;
      gold -= c.gold; book -= c.book; if (pr >= 0) pages[pr] -= c.page.n;
      cost.gold += c.gold; cost.book += c.book; if (pr >= 0) cost.pages[pr] += c.page.n;
      lv[i]++; cost.ups++; cost.per[i]++; go = true; } }
  return { ...cost, toLv: lv };
}
export function skillUpAll() {
  const s = load(), plan = skillBulkPlan(s); if (!plan.ups) return plan;
  addGold(-plan.gold); if (plan.book) useItem("bitich", plan.book);
  plan.pages.forEach((n, r) => { if (n) useItem("tantrang" + r, n); });
  s.skills = plan.toLv; dq("thamngo", plan.ups); return plan;
}
/** đặt lại kỹ năng phái về cấp 1, hoàn 80% bạc/Bí Tịch/Tàn Trang đã chi (tính tích lũy skillUpCost) */
export function skillResetRefund(s = load()) {
  const r = { gold: 0, book: 0, pages: [0, 0, 0, 0] };
  for (let i = 0; i < 9; i++) for (let lv = 1; lv < (s.skills[i] || 1); lv++) { const c = skillUpCost(lv);
    r.gold += c.gold; r.book += c.book; if (c.page) r.pages[+c.page.id.slice(-1)] += c.page.n; }
  r.gold = Math.floor(r.gold * 0.8); r.book = Math.floor(r.book * 0.8);
  r.pages = r.pages.map((n) => Math.floor(n * 0.8)); return r;
}
export function skillReset() {
  const s = load(), r = skillResetRefund(s);
  if (s.skills.every((x) => x <= 1)) return null;
  addGold(r.gold); if (r.book) addItem("bitich", r.book);
  r.pages.forEach((n, i) => { if (n) addItem("tantrang" + i, n); });
  s.skills = [1, 1, 1, 1, 1, 1, 1, 1, 1]; return r;
}
/** tẩy luyện dòng phụ: khóa dòng giữ nguyên, phí đá tăng theo số khóa */
export const rerollCost = (it, locks) => ({ stone: 1 + locks * 2, gold: Math.round((2000 + it.lv * it.lv * 8) * (1 + it.q * 0.6) * (1 + locks)) });
export function eqReroll(u, lockIdx = []) {
  const s = load(), f = findEquip(u, s); if (!f) return { err: "none" };
  const it = ensureEquip(f.it);
  if (!it.subLines.length) return { err: "noline" };
  const locks = lockIdx.filter((i) => it.subLines[i]).length, c = rerollCost(it, locks);
  if (count("da_tayluyen") < c.stone) return { err: "stone", cost: c };
  if (s.char.gold < c.gold) return { err: "gold", cost: c };
  useItem("da_tayluyen", c.stone); addGold(-c.gold);
  it.subLines = it.subLines.map((l, i) => lockIdx.includes(i) ? { ...l, lock: true } : rollSubLines(it.q)[0]);
  dq("tayluyen"); return { ok: true, it, cost: c };
}
/** khảm đá / tháo đá (tháo tốn bạc) / ghép đá 3→1 */
export const gemRemoveCost = (it) => Math.round(1000 + it.lv * 120);
export function gemSocket(u, hole, gemItemId) {
  const s = load(), f = findEquip(u, s); if (!f) return "none";
  const it = ensureEquip(f.it), d = ITEMS[gemItemId];
  if (!d?.gemHe && !d?.gemKind) return "gem";
  if (!gemHoleOpen(it, hole)) return "hole";
  if (it.gems[hole]) return "full";
  if (!count(gemItemId)) return "have";
  useItem(gemItemId); it.gems[hole] = gemItemId; dq("khamda"); return "ok";
}
export function gemRemove(u, hole) {
  const s = load(), f = findEquip(u, s); if (!f) return "none";
  const it = ensureEquip(f.it); if (!it.gems[hole]) return "empty";
  const c = gemRemoveCost(it); if (s.char.gold < c) return "gold";
  addGold(-c); addItem(it.gems[hole], 1); it.gems[hole] = null; return "ok";
}
export function gemMerge(heOrKind, lv) {
  if (lv >= 10) return "max";
  const isKind = !!GEM_KINDS[heOrKind];
  const id = isKind ? gemKindId(heOrKind, lv) : gemId(heOrKind, lv);
  if (count(id) < 3) return "need";
  useItem(id, 3); addItem(isKind ? gemKindId(heOrKind, lv + 1) : gemId(heOrKind, lv + 1), 1); dq("khamda"); return "ok";
}
/** cường hóa + : trần +15; từ +5 thất bại tụt 1 cấp trừ khi bảo hiểm (phù hoặc bạc) */
export const PLUS_MAX = 15;
export const insureGoldCost = (it) => Math.round(enhanceCost(it.plus || 0, it.lv || 1).gold * 0.8);
export function eqEnhance(u, insure = "") { // insure: "" | "item" | "gold"
  const s = load(), f = findEquip(u, s); if (!f) return { err: "none" };
  const it = ensureEquip(f.it), plus = it.plus || 0;
  if (plus >= PLUS_MAX) return { err: "max", it };
  const c = enhanceCost(plus, it.lv || 1);
  if (s.char.gold < c.gold) return { err: "gold", it, cost: c };
  if (stonePower() < c.stone) return { err: "stone", it, cost: c };
  if (insure === "item" && !count("baohiem")) return { err: "insure", it, cost: c };
  const ig = insure === "gold" ? insureGoldCost(it) : 0;
  if (ig && s.char.gold < c.gold + ig) return { err: "gold", it, cost: c };
  addGold(-c.gold - ig); useStones(c.stone); if (insure === "item") useItem("baohiem");
  dq("cuonghoa"); questProgress("enhance", null, 1);
  if (Math.random() < c.rate) { it.plus = plus + 1; return { ok: true, it, cost: c }; }
  const drop = plus >= 5 && !insure ? 1 : 0; it.plus = plus - drop;
  return { ok: false, it, cost: c, dropped: drop, insured: !!insure };
}
/** chuyển cấp rèn (+)/dòng phụ/đá khảm sang món mới cùng ô trong túi; món cũ về +0, dòng phụ sinh lại, đá tháo hết */
export const transferCost = (it) => Math.round((5000 + it.lv * it.lv * 20) * (1 + it.q * 0.8));
export function eqTransfer(fromU, toU) {
  const s = load(), a = findEquip(fromU, s), b = s.bag.find((x) => x.uid === toU && x.kind === "equip");
  if (!a || !b || a.it.uid === b.uid) return "none";
  if (a.it.slot !== b.slot) return "slot";
  const c = transferCost(a.it); if (s.char.gold < c) return "gold";
  addGold(-c); ensureEquip(a.it); ensureEquip(b);
  b.plus = a.it.plus || 0; b.subLines = a.it.subLines.map((l) => ({ ...l })); b.gems = [...a.it.gems];
  a.it.plus = 0; a.it.subLines = rollSubLines(a.it.q); a.it.gems = [null, null, null];
  dq("tayluyen"); return "ok";
}
/** tách trang bị trong túi thành đá cường hóa + Tàn Trang theo phẩm/cấp, đá khảm trả về túi */
export function eqDecompose(u) {
  const s = load(); if (isProtected(u, s)) return null;
  const it = s.bag.find((x) => x.uid === u && x.kind === "equip") || (s.warehouse || []).find((x) => x.uid === u && x.kind === "equip");
  if (!it) return null;
  ensureEquip(it);
  if (!removeUid(u)) { const i = s.warehouse.indexOf(it); if (i >= 0) s.warehouse.splice(i, 1); }
  const stones = Math.round((2 + it.lv / 4) * QUALITY[it.q].mul) + (it.plus || 0) * 2;
  const pageR = Math.min(3, Math.max(0, it.q - 1)), pages = it.q >= 1 ? 1 + Math.floor(it.lv / 40) + it.q : 0;
  addItem("stone", stones); if (pages) addItem("tantrang" + pageR, pages);
  const thantinh = it.q >= 7 ? 5 : it.q >= 6 ? 2 : 0; if (thantinh) addItem("thantinh", thantinh);
  const gems = it.gems.filter(Boolean); gems.forEach((g) => addItem(g, 1));
  return { stones, page: pages ? { id: "tantrang" + pageR, n: pages } : null, gems: gems.length, thantinh };
}
/** mặc nhanh bộ mạnh nhất từ túi cho đệ tử (4 ô gộp), không trùng món với chưởng môn/đệ tử khác vì chỉ lấy từ túi + đồ đang mặc của chính đệ tử */
export const HERO_SLOT_COMPAT = { vukhi: ["vukhi", "baotay"], mu: ["mu", "daychuyen"], ao: ["ao", "nhan"], giay: ["giay", "dai"] };
export const equipScore = (it) => { ensureEquip(it); const k = 1 + 0.08 * (it.plus || 0);
  let v = ((it.stats.atk || 0) * 8 + (it.stats.hp || 0) * 0.5 + (it.stats.def || 0) * 6 + (it.stats.crit || 0) * 3000) * k;
  for (const l of it.subLines) v += l.k === "spd" ? l.v * 20 : l.v * 20000;
  v *= 1 + Math.max(0, it.q - 4) * 0.08; if (equipLine(it) !== "thuong") v *= 1.05;
  for (const g of it.gems) if (g) v += (ITEMS[g]?.gemLv || 0) * 150;
  return Math.round(v); };
export function heroAutoEquip(id) {
  const s = load(), my = s.heroes[id]; if (!my) return 0;
  my.eq ||= {}; let changed = 0;
  for (const [key] of HERO_SLOTS) {
    const cur = my.eq[key], pool = [...s.bag.filter((b) => b.kind === "equip" && HERO_SLOT_COMPAT[key].includes(b.slot)), ...(cur ? [cur] : [])];
    if (!pool.length) continue;
    const best = pool.sort((a, b) => equipScore(b) - equipScore(a))[0];
    if (best === cur) continue;
    if (cur) s.bag.push(cur);
    s.bag = s.bag.filter((b) => b !== best); my.eq[key] = best; changed++;
  }
  return changed;
}
/** rơi đồ v1.7 theo cấp: đá ngũ hành (cấp đá theo cấp ải), đá tẩy luyện, Tàn Trang — trả dòng mô tả */
export function dropV17(lv, boss = false, src = "") {
  const lines = [], pr = rankAtLvS(lv);
  if (Math.random() < (boss ? 0.85 : 0.3)) { const he = HE_LIST[Math.floor(Math.random() * 5)];
    const gl = Math.max(1, Math.min(10, 1 + Math.floor(lv / 25) + (boss && Math.random() < 0.3 ? 1 : 0)));
    addItem(gemId(he, gl)); lines.push(`${HE_ICON_DROP[he]} ${ITEMS[gemId(he, gl)].name}`); }
  if (Math.random() < (boss ? 0.7 : 0.22)) { const n = boss ? 2 : 1; addItem("da_tayluyen", n); lines.push(`🌀 Đá Tẩy Luyện ×${n}`); }
  if (Math.random() < (boss ? 0.75 : 0.3)) { addItem("tantrang" + pr, boss ? 2 : 1); lines.push(`${ITEMS["tantrang" + pr].icon} ${ITEMS["tantrang" + pr].name} ×${boss ? 2 : 1}`); }
  if (boss && Math.random() < 0.25) { addItem("baohiem"); lines.push("🧿 Phù Bảo Hiểm Cường Hóa"); }
  /* v2.0: đá thuộc tính mới + Thần Tinh + trang bị SR/SR+/SSS theo cấp nguồn (không SSS cấp thấp) */
  if (lv >= 60 && Math.random() < (boss ? 0.5 : 0.15)) { const kind = ["phagiam","khangbao","satbao"][Math.floor(Math.random()*3)];
    const gl = Math.max(1, Math.min(10, 1 + Math.floor(lv / 25))); addItem(gemKindId(kind, gl));
    lines.push(`${ITEMS[gemKindId(kind, gl)].icon} ${ITEMS[gemKindId(kind, gl)].name}`); }
  if (lv >= 30 && Math.random() < (boss ? 0.45 : 0.10)) { addItem("thantinh", boss ? 2 : 1); lines.push(`🌟 Thần Tinh ×${boss ? 2 : 1}`); }
  if (lv >= 30 && Math.random() < (boss ? 0.35 : 0.08)) { addItem("tinhhoa", 1); lines.push("🌟 Tinh Hoa Đệ Tử ×1"); }
  if (lv >= 40 && boss && Math.random() < 0.18) { addItem("manh_sr", 1); lines.push("🧩 Hộp Mảnh Thần ×1"); }
  if (boss && Math.random() < 0.30) { const q = rollEquipQ(lv, true, src);
    if (q >= 5) { const it = makeEquip(null, lv, q, { boss: true, src }); addEquip(it);
      lines.push(`<span style="color:${QUALITY[it.q].color}">${it.name}</span> · ${EQ_LINES[equipLine(it)].name}`); } }
  return lines;
}
const HE_ICON_DROP = { "Kim": "⚔️", "Mộc": "🌿", "Thủy": "💧", "Hỏa": "🔥", "Thổ": "⛰️" };

/* -------------------------------------------------- v1.7 INVENTORY: hàng loạt + so sánh mặc nhanh */
/** ước lượng tách 1 món (khớp eqDecompose) để hiện tổng dự kiến trước khi xác nhận */
export const decomposeYield = (it) => { ensureEquip(it);
  return { stones: Math.round((2 + it.lv / 4) * QUALITY[it.q].mul) + (it.plus || 0) * 2,
    page: it.q >= 1 ? { id: "tantrang" + Math.min(3, Math.max(0, it.q - 1)), n: 1 + Math.floor(it.lv / 40) + it.q } : null,
    gems: it.gems.filter(Boolean).length, thantinh: it.q >= 7 ? 5 : it.q >= 6 ? 2 : 0 }; };
/** bán hàng loạt trang bị theo uid (bỏ qua ghim/khóa). Trả {n, gold, skipped}. */
export function bulkSellEquips(uids) {
  const s = load(); let n = 0, gold = 0, skipped = 0;
  for (const u of uids) { if (isProtected(u, s)) { skipped++; continue; }
    const g = sellEquip(u); if (g != null) { n++; gold += g; } else skipped++; }
  return { n, gold, skipped };
}
/** tách hàng loạt trang bị (bỏ qua ghim/khóa), cộng dồn đá/Tàn Trang/đá khảm trả về */
export function bulkDecompose(uids) {
  const s = load(); let n = 0, stones = 0, gems = 0, skipped = 0; const pages = {};
  for (const u of uids) { if (isProtected(u, s)) { skipped++; continue; }
    const r = eqDecompose(u); if (!r) { skipped++; continue; }
    n++; stones += r.stones; gems += r.gems; if (r.page) pages[r.page.id] = (pages[r.page.id] || 0) + r.page.n; }
  return { n, stones, gems, pages, skipped };
}
/** bán nhanh trang bị phẩm ≤ maxQ và cấp ≤ maxLv trong 1 ngăn (bỏ qua ghim/khóa) */
export function quickSell(maxQ, maxLv, where = "bag") {
  const s = load();
  const uids = invList(s, where).filter((x) => x.kind === "equip" && x.q <= maxQ && x.lv <= maxLv && !isProtected(x.uid, s)).map((x) => x.uid);
  return bulkSellEquips(uids);
}
export const quickSellPreview = (maxQ, maxLv, where = "bag") => {
  const s = load(), L = invList(s, where).filter((x) => x.kind === "equip" && x.q <= maxQ && x.lv <= maxLv && !isProtected(x.uid, s));
  return { n: L.length, gold: L.reduce((a, x) => a + SELL_EQUIP(x), 0) }; };
/** gộp dòng thưởng trùng nhau + cộng dồn bạc, cho popup tổng thưởng mở rương hàng loạt */
export function aggregateLines(lines) {
  const map = new Map(); let gold = 0;
  for (const l of lines) {
    const m = /^🪙 ([\d.]+) bạc$/.exec(l.replace(/<[^>]+>/g, ""));
    if (m) { gold += +m[1].replace(/\./g, ""); continue; }
    map.set(l, (map.get(l) || 0) + 1);
  }
  const out = [];
  if (gold) out.push(`🪙 ${gold.toLocaleString("vi-VN")} bạc (tổng)`);
  for (const [l, n] of map) out.push(n > 1 ? `${l} <b>×${n} lần</b>` : l);
  return out;
}
/** mở rương hàng loạt theo bậc (dùng openBox), trần 100 rương/lần, trả tổng thưởng đã gộp */
export function openBoxBulk(id, n = 10) {
  const lines = []; let opened = 0, err = null;
  for (let i = 0; i < Math.min(n, 100); i++) { const g = openBox(id);
    if (!g) break; if (g.err) { err = g.err; break; } opened++; lines.push(...g.lines); }
  return { opened, err, lines: aggregateLines(lines), raw: lines };
}
/** dùng hàng loạt vật phẩm đã chọn (theo id, dùng hết chồng trong túi): đan/rương dùng thật,
    bỏ qua id bị ghim/khóa (mọi chồng) và loại không dùng trực tiếp (nguyên liệu/nhiệm vụ/chọn bí kíp). */
export function bulkUseItems(ids) {
  const s = load(), lines = []; let used = 0, skipped = 0;
  for (const id of ids) {
    const d = ITEMS[id], stacks = s.bag.filter((b) => b.kind === "item" && b.id === id);
    if (!d || !stacks.length || stacks.some((b) => isProtected(b.uid, s))) { skipped++; continue; }
    if (d.type === "chest" || id === "rbikip") {
      const r = openBoxBulk(id, count(id));
      if (r.opened) { used += r.opened; lines.push(`🧧 Mở ${d.name} ×${r.opened}:`, ...r.lines.map((x) => "　" + x)); }
      else skipped++;
    } else if (d.type === "use") {
      const k = useConsumable(id, count(id));
      if (k) { used += k; lines.push(`${d.icon} Đã dùng ${d.name} ×${k}`); } else skipped++;
    } else skipped++;
  }
  return { used, skipped, lines };
}
/** ứng viên mặc 1 trang bị: chưởng môn (ô cùng loại) + đệ tử trong đội (ô gộp tương thích).
    Trả [{who, name, slotKey, cur, delta}] xếp chênh điểm giảm dần (delta>0 = mạnh hơn đang mặc). */
export function equipCandidates(it, s = load()) {
  const out = [{ who: "leader", name: s.char?.name || "Chưởng môn", slotKey: it.slot, cur: s.equip?.[it.slot] || null }];
  for (const id of (s.team || []).filter(Boolean)) {
    const key = Object.keys(HERO_SLOT_COMPAT).find((k) => HERO_SLOT_COMPAT[k].includes(it.slot));
    if (key && s.heroes?.[id]) out.push({ who: id, name: HERO[id]?.name || id, slotKey: key, cur: s.heroes[id].eq?.[key] || null });
  }
  const sc = equipScore(it);
  for (const c of out) c.delta = sc - (c.cur ? equipScore(c.cur) : 0);
  return out.sort((a, b) => b.delta - a.delta);
}
/** món có mạnh hơn đồ đang mặc của ít nhất 1 người (chưởng môn/đệ tử đội) không — lọc "chỉ đồ mạnh hơn" */
export const isStrongerThanWorn = (it, s = load()) => equipCandidates(it, s).some((c) => c.delta > 0);
/** mặc món (túi hoặc kho) cho 1 người: who = "leader" | heroId. Đồ cũ về túi (kho nếu túi đầy).
    Dùng equipItem/heroEquip sẵn có khi món ở túi; món ở kho chuyển vào túi trước nếu còn ô. */
export function equipTo(u, who) {
  const s = load(), f = findEquip(u, s);
  if (!f || (f.where !== "bag" && f.where !== "warehouse")) return { err: "none" };
  const it = f.it;
  if (f.where === "warehouse") {
    if (s.bag.length < bagMax(s)) { moveEntry(u, "warehouse", "bag"); }
    else { // túi đầy: hoán đổi thẳng, đồ cũ chiếm ô kho vừa trống
      const key = who === "leader" ? it.slot
        : Object.keys(HERO_SLOT_COMPAT).find((k) => HERO_SLOT_COMPAT[k].includes(it.slot));
      if (!key) return { err: "slot" };
      s.warehouse.splice(s.warehouse.indexOf(it), 1);
      const holder = who === "leader" ? s.equip : (s.heroes[who].eq ||= {});
      const old = holder[key]; holder[key] = it; if (old) s.warehouse.push(old);
      return { ok: true, who, name: who === "leader" ? s.char.name : HERO[who]?.name };
    }
  }
  if (who === "leader") { equipItem(u); return { ok: true, who, name: s.char.name }; }
  const key = Object.keys(HERO_SLOT_COMPAT).find((k) => HERO_SLOT_COMPAT[k].includes(it.slot));
  if (!key || !s.heroes[who]) return { err: "slot" };
  heroEquip(who, u, key);
  return { ok: true, who, name: HERO[who]?.name };
}
/** mặc cho người hưởng chênh điểm lớn nhất (phù hợp/mạnh nhất) */
export function equipToBest(u) {
  const s = load(), f = findEquip(u, s); if (!f) return { err: "none" };
  const best = equipCandidates(f.it, s)[0];
  return best ? { ...equipTo(u, best.who), delta: best.delta } : { err: "none" };
}

/* -------------------------------------------------- v1.8 Skill AOE (học bằng KNB) + Buff đệ tử + buff phái */
export function learnAoe(id) { // học lần đầu bằng KNB theo phẩm; chưa học thì trận không tung AOE
  const s = load(), my = s.heroes[id], h = HERO[id]; if (!my || !h) return "none";
  if ((my.aoeLv || 0) >= 1) return "learned";
  const cost = AOE_LEARN_KNB[heroQ(h, my)];
  if (s.char.ingot < cost) return { err: "knb", cost, have: s.char.ingot };
  addIngot(-cost); my.aoeLv = 1; my.aoeTier = 1; s.cnt ||= {}; s.cnt.aoeLearn = (s.cnt.aoeLearn || 0) + 1;
  return { ok: true, cost };
}
export function buyAoeTier2(id) { // AOE bậc cao mua thêm KNB: +30% sát thương, +1 mục tiêu
  const s = load(), my = s.heroes[id], h = HERO[id]; if (!my || !h) return "none";
  if ((my.aoeLv || 0) < 1) return "lock";
  if ((my.aoeTier || 1) >= 2) return "max";
  const cost = AOE_TIER2_KNB[heroQ(h, my)];
  if (s.char.ingot < cost) return { err: "knb", cost, have: s.char.ingot };
  addIngot(-cost); my.aoeTier = 2; return { ok: true, cost };
}
function upSkillV18(cur, q, set) {
  if (cur >= 200) return "max";
  const s = load(), c = skillUpCostV18(cur, q);
  if (s.char.gold < c.gold) return { err: "gold", cost: c };
  if (c.page && count(c.page.id) < c.page.n) return { err: "page", cost: c, have: count(c.page.id) };
  addGold(-c.gold); if (c.page) useItem(c.page.id, c.page.n);
  set(cur + 1); return { ok: true, lv: cur + 1, cost: c };
}
export function upgradeAoe(id, times = 1) {
  const s = load(), my = s.heroes[id], h = HERO[id]; if (!my || !h) return "none";
  if ((my.aoeLv || 0) < 1) return "lock"; // chưa học bằng KNB thì không nâng được
  let r = null, n = 0;
  for (let i = 0; i < times; i++) { r = upSkillV18(my.aoeLv, h.q, (v) => my.aoeLv = v); if (!r.ok) break; n++; }
  return n ? { ok: true, lv: my.aoeLv, n } : r;
}
export function upgradeBuff(id, times = 1) {
  const s = load(), my = s.heroes[id], h = HERO[id]; if (!my || !h) return "none";
  my.buffLv = Math.max(1, my.buffLv || 1);
  let r = null, n = 0;
  for (let i = 0; i < times; i++) { r = upSkillV18(my.buffLv, h.q, (v) => my.buffLv = v); if (!r.ok) break; n++; }
  return n ? { ok: true, lv: my.buffLv, n } : r;
}
export function upgradeSectBuff(times = 1) {
  const s = load(); s.sectBuffLv = Math.max(1, s.sectBuffLv || 1);
  const q = rankAtLvS(s.char.lv);
  let r = null, n = 0;
  for (let i = 0; i < times; i++) { r = upSkillV18(s.sectBuffLv, q, (v) => s.sectBuffLv = v); if (!r.ok) break; n++; }
  return n ? { ok: true, lv: s.sectBuffLv, n } : r;
}


/* ===== v2.0 thăng phẩm đệ tử + bể Hoàng Kim + ghép mảnh ===== */
export function heroRankUp(id, insure = "") { // insure: "" | "phu" (Phù Bảo Hiểm) | "knb"
  const s = load(), h = HERO[id], my = s.heroes[id]; if (!h || !my) return { err: "none" };
  const q = heroQ(h, my), c = HERO_RANKUP[q];
  if (!c) return { err: q >= 6 ? "max" : "lowq", q };
  if (my.lv < c.lv) return { err: "lv", need: c.lv, lv: my.lv, q };
  if (s.char.gold < c.gold) return { err: "gold", need: c.gold, q };
  if (count("thantinh") < c.thantinh) return { err: "thantinh", need: c.thantinh, have: count("thantinh"), q };
  if (count("tinhhoa") < c.tinhhoa) return { err: "tinhhoa", need: c.tinhhoa, have: count("tinhhoa"), q };
  if (insure === "phu" && count("baohiem") < 1) return { err: "phu", q };
  if (insure === "knb" && s.char.ingot < c.insureKnb) return { err: "knb", need: c.insureKnb, q };
  addGold(-c.gold); useItem("thantinh", c.thantinh);
  if (insure === "phu") useItem("baohiem"); if (insure === "knb") addIngot(-c.insureKnb);
  if (Math.random() < c.rate) { useItem("tinhhoa", c.tinhhoa); my.q = q + 1;
    return { ok: true, q: q + 1, name: h.name }; }
  if (!insure) useItem("tinhhoa", c.tinhhoa); // không bảo hiểm mất cả Tinh Hoa; có bảo hiểm giữ Tinh Hoa
  return { ok: false, q, insured: !!insure, name: h.name };
}
/** bể Hoàng Kim riêng: chỉ KNB (vé thường không dùng), x1 300 / x10 2.700 (giảm 10%),
    VIP giảm giá áp trên giá mới; SR 62/SR+ 30/SSS 8, 70% ra dòng Hoàng Kim, pity chung bể thường */
export const recruitHKCost = (times, s = load()) =>
  Math.max(1, Math.round((times === 10 ? RECRUIT_HK.cost10 : RECRUIT_HK.cost1) * (1 - vipPerks(s).shopOff)));
export function doRecruitHK(times = 1) {
  const s = load(); if (![1, 10].includes(times)) return { err: "Lượt quay không hợp lệ" };
  const cost = recruitHKCost(times, s);
  if (s.char.ingot < cost) return { err: `Không đủ KNB quay Hoàng Kim x${times}: cần 🔶 ${cost.toLocaleString("vi-VN")}, đang có 🔶 ${s.char.ingot.toLocaleString("vi-VN")} (vé thường không dùng cho Hoàng Kim)` };
  addIngot(-cost);
  s.rec = { day: "", free1: 0, t2: 0, t3: 0, total: 0, pityS: 0, pitySS: 0, pitySR: 0, pitySRp: 0, pitySSS: 0, ...(s.rec || {}) };
  const startLv = recruitStartLv(s.char.lv), results = [];
  for (let i = 0; i < times; i++) {
    s.rec.total++; s.rec.pityS++; s.rec.pitySS++; s.rec.pitySR++; s.rec.pitySRp++; s.rec.pitySSS++;
    let q = 6, r = Math.random() * 100;
    for (let k = 0; k < 7; k++) { if (r < RECRUIT_HK.rates[k]) { q = k; break; } r -= RECRUIT_HK.rates[k]; }
    if (s.rec.pitySSS >= RECRUIT_PITY.sss) q = 6;
    else if (s.rec.pitySRp >= RECRUIT_PITY.srp && q < 5) q = 5;
    if (q >= 2) s.rec.pityS = 0; if (q >= 3) s.rec.pitySS = 0;
    if (q >= 4) s.rec.pitySR = 0; if (q >= 5) s.rec.pitySRp = 0; if (q >= 6) s.rec.pitySSS = 0;
    let cands = HEROES.filter((h) => h.q === q);
    const hk = cands.filter((h) => h.line === "hoangkim");
    if (hk.length && Math.random() < RECRUIT_HK.hkShare) cands = hk;
    const fresh = cands.filter((h) => !s.heroes[h.id]);
    if (fresh.length && Math.random() < 0.7) cands = fresh;
    const h = cands[Math.floor(Math.random() * cands.length)];
    results.push({ id: h.id, q, ...addHeroOrShards(h.id, null, startLv) });
  }
  return { results, cost, pitySR: s.rec.pitySR, pitySRp: s.rec.pitySRp, pitySSS: s.rec.pitySSS, total: s.rec.total };
}
/** ghép mảnh thành đệ tử chưa sở hữu (mảnh tích trong save.heroes[id].shards dù chưa có đệ tử) */
export function heroShardMerge(id) {
  const s = load(), h = HERO[id]; if (!h) return { err: "none" };
  if (s.heroes[id]) return { err: "owned" };
  const need = HQ[h.q].shards, have = s.heroShards?.[id] || 0;
  if (have < need) return { err: "shards", need, have };
  s.heroShards[id] = have - need;
  s.heroes[id] = { lv: recruitStartLv(s.char.lv), exp: 0, star: 1, shards: have - need, var: rollVariant() };
  return { ok: true, id, q: h.q, lv: s.heroes[id].lv };
}
export const heroShardList = (s = load()) => HEROES.filter((h) => h.q >= 4 && !s.heroes[h.id])
  .map((h) => ({ id: h.id, q: h.q, line: heroLine(h), have: s.heroShards?.[h.id] || 0, need: HQ[h.q].shards }))
  .filter((x) => x.have > 0).sort((a, b) => b.have / b.need - a.have / a.need);


/* ===== v2.0 NHẬN THƯỞNG MỞ RỘNG TỚI CẤP 200 ===== */
export function logReward(src, lines) { const s = load(); s.rwHist ||= [];
  s.rwHist.unshift({ t: Date.now(), src, lines: lines.slice(0, 6) }); s.rwHist = s.rwHist.slice(0, 30); }
export const levelV20Claimable = (s = load()) =>
  LEVEL_REWARDS_V20.filter(([lv]) => (s.char?.lv || 0) >= lv && !(s.lvGot2 || []).includes(lv)).length;
export function claimLevelRewardV20(lv) { const s = load(), row = LEVEL_REWARDS_V20.find(([l]) => l === lv);
  if (!row || (s.char?.lv || 0) < lv || (s.lvGot2 || []).includes(lv)) return null;
  (s.lvGot2 ||= []).push(lv); const g = grant(row[1]); logReward("Thưởng cấp " + lv, g.lines); return g; }
export function claimSign30() { const s = load(), day = today();
  s.sign30 ||= { n: 0, lastDay: "" };
  if (s.sign30.lastDay === day) return { err: "got", n: s.sign30.n };
  const idx = s.sign30.n % 30; s.sign30.n++; s.sign30.lastDay = day;
  const g = grant(SIGN30[idx]); logReward(`Điểm danh ngày ${idx + 1}/30`, g.lines);
  return { ok: true, dayIdx: idx + 1, total: s.sign30.n, lines: g.lines }; }
const _weekKey = () => { const d = new Date(); return d.getFullYear() + "-W" + Math.floor((d - new Date(d.getFullYear(), 0, 1)) / (7 * 864e5)); };
const _monthKey = () => { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1); };
export function claimWeeklyReward() { const s = load(), k = _weekKey(), lv = s.char.lv;
  if (s.rwWeek === k) return { err: "got" }; s.rwWeek = k;
  const g = grant({ gold: 100000 + lv * 3000, ingot: 50 + Math.floor(lv / 2), stamina: 60,
    items: [["tantrang2", 3], ["thantinh", 1], ...(lv >= 80 ? [["manh_sr", 1]] : [])] });
  logReward("Thưởng tuần", g.lines); return { ok: true, lines: g.lines }; }
export function claimMonthlyReward() { const s = load(), k = _monthKey(), lv = s.char.lv;
  if (s.rwMonth === k) return { err: "got" }; s.rwMonth = k;
  const g = grant({ gold: 300000 + lv * 8000, ingot: 150 + lv, stamina: 120,
    items: [["ruongbaovat", 2], ["thantinh", 2], ["manh_sr", 1], ...(lv >= 80 ? [["ruong_sr", 1]] : [])] });
  logReward("Thưởng tháng", g.lines); return { ok: true, lines: g.lines }; }
export function claimActivityReward(pts) { const s = load(), day = today(), row = ACT_MILESTONES.find(([p]) => p === pts);
  s.act = s.act?.day === day ? s.act : { day, pts: 0, got: [] };
  if (!row || s.act.pts < pts || s.act.got.includes(pts)) return null;
  s.act.got.push(pts); const mul = 1 + Math.min(200, s.char.lv) / 100;
  const r = { ...row[1], gold: Math.round((row[1].gold || 0) * mul) };
  const g = grant(r); logReward(`Năng động ${pts} điểm`, g.lines); return g; }
export function claimVipDaily() { const s = load(), day = today(), vip = vipLv(s);
  if (!vip) return { err: "novip" };
  if (s.vipDailyDay === day) return { err: "got" }; s.vipDailyDay = day;
  const g = grant({ ingot: 10 + vip * 5, gold: 20000 * vip, stamina: 30 + vip * 5, items: [["gaquay", 2]] });
  logReward(`Quà VIP ${vip} hằng ngày`, g.lines); return { ok: true, lines: g.lines }; }
export function claimGiftBox(q) { const s = load(), box = GIFT_BOX_Q.find((b) => b.q === q);
  if (!box) return { err: "box" };
  if (s.char.lv < box.reqLv) return { err: "lv", need: box.reqLv };
  s.giftBoxGot ||= []; if (s.giftBoxGot.includes(q)) return { err: "got" };
  s.giftBoxGot.push(q);
  const it = makeEquip(null, Math.max(1, s.char.lv), q, { boss: q >= 5, src: "giftbox" }); addEquip(it);
  const g = grant({ gold: 10000 * q, ingot: 20 * q, items: q >= 5 ? [["thantinh", q - 3]] : [["stone", 3 * q]] });
  const lines = [`<span style="color:${QUALITY[it.q].color}">[${QUALITY[it.q].rank}] ${it.name}</span>`, ...g.lines];
  logReward(box.name, lines); return { ok: true, lines }; }
/** thưởng xếp hạng tuần mô phỏng local theo điểm Luận Kiếm hiện tại */
export function claimWeeklyRankReward() { const s = load(), k = _weekKey();
  if (s.rwRankWeek === k) return { err: "got" }; s.rwRankWeek = k;
  const pts = s.arena?.pts || 0, tier = pts >= 2000 ? 3 : pts >= 1500 ? 2 : pts >= 1100 ? 1 : 0;
  const g = grant({ gold: 50000 * (tier + 1), ingot: 30 * (tier + 1), items: [["ruongbaovat", tier + 1], ...(tier >= 2 ? [["manh_sr", 1]] : [])] });
  logReward("Xếp hạng tuần (mô phỏng local)", g.lines); return { ok: true, tier, lines: g.lines }; }
/** tổng số thưởng đang chờ nhận (chấm đỏ menu) */
export function rewardsClaimableCount(s = load()) {
  let n = levelRewardsClaimable(s) + levelV20Claimable(s);
  const day = today();
  if (s.sign30?.lastDay !== day) n++;
  if (s.rwWeek !== _weekKey()) n++;
  if (s.rwMonth !== _monthKey()) n++;
  if (vipLv(s) && s.vipDailyDay !== day) n++;
  const act = s.act?.day === day ? s.act : { pts: 0, got: [] };
  n += ACT_MILESTONES.filter(([p]) => act.pts >= p && !act.got.includes(p)).length;
  n += GIFT_BOX_Q.filter((b) => s.char.lv >= b.reqLv && !(s.giftBoxGot || []).includes(b.q)).length;
  return n;
}
/** nhận tất cả thưởng cấp (42 mốc cũ + mỗi cấp v2.0), chống nhận trùng bằng lvGot/lvGot2 */
export function claimAllLevelRewards() { const lines = []; let n = 0;
  for (const [lv] of LEVEL_REWARDS) { const g = claimLevelReward(lv); if (g) { n++; lines.push(...g.lines); } }
  for (const [lv] of LEVEL_REWARDS_V20) { const g = claimLevelRewardV20(lv); if (g) { n++; lines.push(...g.lines); } }
  return { n, lines }; }

/* ===== v2.1b KINH MẠCH: Nhâm/Đốc + Bát Mạch Kỳ Kinh + Chân Kinh =====
   10 mạch, 48 huyệt: Nhâm 8 + Đốc 8 (mở cấp 10), Bát mạch mỗi mạch 4 huyệt mở dần cấp 20→90.
   Huyệt mở tuần tự trong mạch bằng bạc + Linh Đan (nội lực). Mỗi huyệt cộng chỉ số thật cho
   chưởng môn + đệ tử; thông cả mạch mở hiệu ứng đặc biệt. Chân Kinh cấp 1→200 nhân hiệu quả
   toàn kinh mạch ×(1 + cấp×0,5%) (cấp 200 = ×2). */
export const MERIDIANS = [
  { id: "nham", name: "Nhâm Mạch", icon: "🌊", reqLv: 10, color: "#4ac8ff", per: { hp: 0.006 },
    points: ["Hội Âm", "Khúc Cốt", "Trung Cực", "Quan Nguyên", "Khí Hải", "Thần Khuyết", "Đản Trung", "Thừa Tương"],
    full: { healEff: 0.10 }, fullTxt: "Thông Nhâm Mạch: hiệu quả hồi máu +10%" },
  { id: "doc", name: "Đốc Mạch", icon: "🔥", reqLv: 10, color: "#ff7a3a", per: { atk: 0.006 },
    points: ["Trường Cường", "Mệnh Môn", "Chí Dương", "Đại Chùy", "Phong Phủ", "Bách Hội", "Thần Đình", "Ngân Giao"],
    full: { rageStart: 20 }, fullTxt: "Thông Đốc Mạch: vào trận +20 nộ" },
  { id: "xung", name: "Xung Mạch", icon: "⚡", reqLv: 20, color: "#ffe14a", per: { crit: 0.002 },
    points: ["Hoành Cốt", "Đại Hách", "Khí Huyệt", "U Môn"], full: { armorPen: 0.05 }, fullTxt: "Thông Xung Mạch: phá giáp +5%" },
  { id: "dai", name: "Đới Mạch", icon: "🌀", reqLv: 30, color: "#7affd4", per: { def: 0.006 },
    points: ["Đới Mạch Huyệt", "Ngũ Khu", "Duy Đạo", "Hoàn Khiêu"], full: { shieldStart: 0.06 }, fullTxt: "Thông Đới Mạch: khiên đầu trận 6% máu" },
  { id: "duongkieu", name: "Dương Kiều Mạch", icon: "🦶", reqLv: 40, color: "#ffb03a", per: { atk: 0.005 },
    points: ["Thân Mạch", "Bộc Tham", "Phụ Dương", "Cự Liêu"], full: { rageGain: 0.10 }, fullTxt: "Thông Dương Kiều: hồi nộ +10%" },
  { id: "amkieu", name: "Âm Kiều Mạch", icon: "🌙", reqLv: 50, color: "#c06bff", per: { hp: 0.005 },
    points: ["Chiếu Hải", "Giao Tín", "Tình Minh", "Thủy Tuyền"], full: { healEff: 0.08 }, fullTxt: "Thông Âm Kiều: hồi máu +8%" },
  { id: "duongduy", name: "Dương Duy Mạch", icon: "☀️", reqLv: 60, color: "#ff4d6a", per: { def: 0.005 },
    points: ["Kim Môn", "Dương Giao", "Nhu Hội", "Thiên Liêu"], full: { reflect: 0.05 }, fullTxt: "Thông Dương Duy: phản sát thương +5%" },
  { id: "amduy", name: "Âm Duy Mạch", icon: "🌑", reqLv: 70, color: "#8a9aff", per: { crit: 0.002 },
    points: ["Trúc Tân", "Phúc Ai", "Đại Hoành", "Kỳ Môn"], full: { ctrlResist: 0.10 }, fullTxt: "Thông Âm Duy: kháng khống chế +10%" },
  { id: "thaiam", name: "Thái Âm Mạch", icon: "🍃", reqLv: 80, color: "#4ae88a", per: { hp: 0.006 },
    points: ["Trung Phủ", "Vân Môn", "Thiên Phủ", "Xích Trạch"], full: { hp: 0.04 }, fullTxt: "Thông Thái Âm: Sinh lực +4%" },
  { id: "thieuduong", name: "Thiếu Dương Mạch", icon: "🌅", reqLv: 90, color: "#ff9a5a", per: { atk: 0.006 },
    points: ["Đồng Tử Liêu", "Thính Hội", "Thượng Quan", "Hàm Yếm"], full: { atk: 0.04 }, fullTxt: "Thông Thiếu Dương: Công +4%" }];
export const meridianOpenCount = (s = load()) => Object.values(s.v21?.meridian?.pts || {}).filter(Boolean).length;
export const meridianPointCost = (meridianIdx, pointIdx) => ({
  gold: Math.round(8000 * (pointIdx + 1) * (1 + meridianIdx * 0.6)), linhdan: 2 + pointIdx * 2 + meridianIdx });
export const chankinhCost = (lv) => ({ gold: Math.round(5000 * Math.pow(lv, 1.35)), linhdan: 1 + Math.floor(lv / 10) });
export function meridianBuff(s = load()) {
  const out = { atk: 0, hp: 0, def: 0, crit: 0, armorPen: 0, rageGain: 0, healEff: 0, reflect: 0,
    ctrlResist: 0, rageStart: 0, shieldStart: 0 };
  const m = s.v21?.meridian; if (!m) return out;
  const mul = 1 + Math.min(200, m.chankinh || 1) * 0.005;
  for (const d of MERIDIANS) {
    const n = d.points.filter((_, i) => m.pts?.[d.id + ":" + i]).length;
    for (const [k, v] of Object.entries(d.per)) out[k] += v * n;
    if (n >= d.points.length) for (const [k, v] of Object.entries(d.full)) out[k] += v;
  }
  for (const k of Object.keys(out)) out[k] *= mul;
  out.rageStart = Math.round(out.rageStart);
  return out;
}
/** mở 1 huyệt: kiểm cấp/tuần tự/tài nguyên, trừ thật. Trả {ok} hoặc {err} */
export function openMeridianPoint(mid, idx) {
  const s = load(); ensureV21(s); const m = s.v21.meridian;
  const mi = MERIDIANS.findIndex((d) => d.id === mid), d = MERIDIANS[mi];
  if (!d || idx < 0 || idx >= d.points.length) return { err: "Huyệt không hợp lệ" };
  if (s.char.lv < d.reqLv) return { err: `${d.name} mở ở cấp ${d.reqLv} (bạn cấp ${s.char.lv})` };
  if (m.pts[mid + ":" + idx]) return { err: "Huyệt đã mở" };
  if (idx > 0 && !m.pts[mid + ":" + (idx - 1)]) return { err: `Phải mở huyệt ${d.points[idx - 1]} trước` };
  const c = meridianPointCost(mi, idx);
  if (s.char.gold < c.gold) return { err: `Không đủ bạc: cần ⚪${c.gold.toLocaleString("vi-VN")}` };
  if (count("linhdan") < c.linhdan) return { err: `Thiếu Linh Đan (nội lực): cần ×${c.linhdan}, có ×${count("linhdan")}` };
  addGold(-c.gold); useItem("linhdan", c.linhdan); m.pts[mid + ":" + idx] = true; save();
  return { ok: true, cost: c, full: d.points.every((_, i) => m.pts[mid + ":" + i]) };
}
export function upgradeChankinh() {
  const s = load(); ensureV21(s); const m = s.v21.meridian, lv = m.chankinh || 1;
  if (lv >= 200) return { err: "Chân Kinh đã cấp 200 tối đa" };
  const c = chankinhCost(lv);
  if (s.char.gold < c.gold) return { err: `Không đủ bạc: cần ⚪${c.gold.toLocaleString("vi-VN")}` };
  if (count("linhdan") < c.linhdan) return { err: `Thiếu Linh Đan: cần ×${c.linhdan}, có ×${count("linhdan")}` };
  addGold(-c.gold); useItem("linhdan", c.linhdan); m.chankinh = lv + 1; save();
  return { ok: true, lv: m.chankinh, cost: c };
}

/* ===== v2.1b TRÙNG SINH ĐỆ TỬ CẤP 200 (mốc 1→10) =====
   Điều kiện duy nhất cấp 200 vì bản chất trùng sinh. Về cấp 1, GIỮ phẩm/sao/kỹ năng/AOE/Buff/
   trang bị/bí kíp/danh hiệu; HỆ SỐ THUỘC TÍNH NỀN NHÂN GẤP NHIỀU LẦN theo RB_MULT
   (1 lần ×2, 2 ×3,5, 3 ×5,5, 5 ×11, 10 ×42 — không trần cứng) + 100 điểm thuộc tính tự do/lần
   cộng tay Công/Máu/Thủ/Tốc/Bạo/Né; exp nhận +50%/lần nên lên cấp lại nhanh hơn. Không mất đồ. */
export const REBIRTH_MAX = 10;
/** hệ số thuộc tính nền theo số lần trùng sinh: gấp nhiều lần, tới 10 lần = ×42 (không trần cứng) */
export const RB_MULT = [1, 2, 3.5, 5.5, 8, 11, 15, 20, 26, 33, 42];
export const RB_APT_PER = 100; // điểm thuộc tính tự do nhận mỗi lần trùng sinh
export const aptFree = (my) => (my.rb || 0) * RB_APT_PER - Object.values(my.apt || {}).reduce((a, b) => a + b, 0);
export function allocateApt(id, key, n = 1) {
  const s = load(), my = s.heroes?.[id];
  if (!my || !["atk", "hp", "def", "spd", "crit", "dodge"].includes(key)) return { err: "Thuộc tính không hợp lệ" };
  if (n > 0 && aptFree(my) < n) return { err: `Không đủ điểm tự do (còn ${aptFree(my)})` };
  my.apt ||= {}; my.apt[key] = Math.max(0, (my.apt[key] || 0) + n); save();
  return { ok: true, apt: my.apt, free: aptFree(my) };
}
export function resetApt(id) { const s = load(), my = s.heroes?.[id]; if (!my) return { err: "Không tìm thấy đệ tử" };
  my.apt = {}; save(); return { ok: true, free: aptFree(my) }; }
export function rebirthHero(id) {
  const s = load(); ensureV21(s); const my = s.heroes?.[id];
  if (!my) return { err: "Không tìm thấy đệ tử" };
  if ((my.rb || 0) >= REBIRTH_MAX) return { err: "Đã trùng sinh tối đa 10 lần" };
  if (my.lv < 200) return { err: `Trùng sinh cần đệ tử cấp 200 (đang cấp ${my.lv})` };
  my.rb = (my.rb || 0) + 1; my.lv = 1; my.exp = 0; my.apt ||= {}; s.v21.rebirth.total++; save();
  return { ok: true, rb: my.rb, mul: RB_MULT[my.rb], aptGain: RB_APT_PER, name: HERO[id]?.name };
}
