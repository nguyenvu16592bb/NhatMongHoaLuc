// v1.5 PvP/PvE LOCAL: đối thủ "người chơi" là mô phỏng trên máy (ghi rõ trong giao diện,
// không phải online thật). Phần thật: mã chia sẻ đội hình xuất/nhập đấu đội bạn bè offline,
// 2 người cùng máy chọn đội đấu nhau. Dùng chung cân bằng v1.4 + SE kỹ năng v1.5 mọi trận.
import { BOTS, SECTS, SECT, HEROES, HERO, ROLES, HQ, DUNGEONS, heroStatsAt, heroQ, heroLine, HERO_LINES } from "./data.js";
import { unitPower } from "./state.js";

/** bậc hạng Luận Kiếm theo điểm (Đồng → Chí Tôn) + thưởng cuối mùa */
export const RANKS = [
  { name: "Đồng", pts: 0, color: "#c08a5a", reward: { gold: 20000 } },
  { name: "Bạc", pts: 1100, color: "#c8d4dc", reward: { gold: 50000, items: [["ruongbac", 2]] } },
  { name: "Vàng", pts: 1300, color: "#ffd23a", reward: { gold: 100000, ingot: 60, items: [["ruongvang", 1]] } },
  { name: "Bạch Kim", pts: 1500, color: "#7ae8dc", reward: { gold: 180000, ingot: 120, items: [["ruongvang", 2]] } },
  { name: "Kim Cương", pts: 1750, color: "#6ab8ff", reward: { gold: 300000, ingot: 220, items: [["ruongbaovat", 2]] } },
  { name: "Tông Sư", pts: 2000, color: "#c06bff", reward: { gold: 500000, ingot: 380, items: [["ruongbaovat", 3], ["hopmanhss", 1]] } },
  { name: "Chí Tôn", pts: 2400, color: "#ff5a3a", reward: { gold: 900000, ingot: 650, items: [["ruongbaovat", 5], ["hopmanhss", 3]] } }
];
export const rankOf = (pts) => { let r = RANKS[0]; for (const x of RANKS) if (pts >= x.pts) r = x; return r; };
export const nextRank = (pts) => RANKS.find((x) => x.pts > pts) || null;
/** mùa giải local 28 ngày theo lịch máy */
export function seasonOf(d = new Date()) {
  const days = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const idx = Math.floor(days / 28);
  return { idx, name: "Mùa " + (idx % 12 + 1) + " · năm " + (Math.floor(idx / 12) + 1), left: 28 - (days % 28) };
}
export function ensurePvp(S) { // bổ sung tại chỗ, không thay object (giữ tham chiếu trang đang cầm)
  S.pvp ||= {};
  for (const [k, v] of Object.entries({ season: seasonOf().idx, streak: 0, bestStreak: 0, history: [], codeWins: 0,
    codeFights: 0, masters: [], local2p: { a: 0, b: 0 }, banSect: "", size: 6, seasonReward: null }))
    if (S.pvp[k] === undefined) S.pvp[k] = v;
  S.pvp.history ||= []; S.pvp.masters ||= []; S.pvp.local2p ||= { a: 0, b: 0 };
  return S.pvp;
}
export function ensurePve(S) {
  S.pve ||= {};
  for (const [k, v] of Object.entries({ diff: "thuong", diffCleared: {}, weekly: { week: -1, dmg: 0, claimed: [] },
    challenge: { day: "", done: false }, challengesDone: 0, endlessBest: 0, acmongClears: 0 }))
    if (S.pve[k] === undefined) S.pve[k] = v;
  S.pve.diffCleared ||= {}; S.pve.weekly ||= { week: -1, dmg: 0, claimed: [] };
  return S.pve;
}
const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const shuffle = (a, r = Math.random) => a.map((x) => [r(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);

/** đội hình mô phỏng: ưu tiên đệ tử cùng phái đối thủ + đủ vai trò tank/dps/heal/ctrl */
export function genPool(sectId, size, maxQ, banSect = "", r = Math.random) {
  const pool = HEROES.filter((h) => h.q <= maxQ && h.sect !== banSect);
  const byRole = (role) => shuffle(pool.filter((h) => h.role === role), r)
    .sort((a, b) => (b.sect === sectId) - (a.sect === sectId));
  const team = [], used = new Set();
  for (const role of ["tank", "dps", "heal", "ctrl", "dps", "dps"]) {
    if (team.length >= size) break;
    const h = byRole(role).find((x) => !used.has(x.id)); if (h) { team.push(h); used.add(h.id); }
  }
  for (const h of shuffle(pool, r)) { if (team.length >= size) break; if (!used.has(h.id)) { team.push(h); used.add(h.id); } }
  return team.slice(0, size);
}
/** 5 đối thủ xếp hạng mô phỏng theo cấp/lực chiến người chơi */
export function genOpponents(S, myPow, { size = 6, banSect = "" } = {}) {
  const tiers = [[0.72, "Dễ"], [0.88, "Vừa"], [1.0, "Ngang tài"], [1.14, "Mạnh"], [1.3, "Cao thủ"]];
  return tiers.map(([k, label], i) => {
    const sect = SECTS[Math.floor(Math.random() * SECTS.length)];
    const lv = Math.max(1, Math.min(200, S.char.lv + Math.round((k - 1) * 14) + Math.floor(Math.random() * 5) - 2));
    const maxQ = lv >= 60 ? 6 : lv >= 45 ? 5 : lv >= 30 ? 4 : lv >= 25 ? 3 : lv >= 15 ? 2 : lv >= 8 ? 1 : 0;
    const bot = BOTS[Math.floor(Math.random() * BOTS.length)];
    return { name: bot.name, sect: sect.id, sectName: sect.name, k, label, lv, size,
      pool: genPool(sect.id, size, Math.min(6, maxQ + (i >= 3 ? 1 : 0)), banSect),
      pts: Math.max(0, Math.round(S.arena.pts + (k - 1) * 420 + (Math.random() * 60 - 30))),
      pow: Math.round(myPow * k), mode: "rank" };
  });
}
/** thách đấu chưởng môn 14 phái (mô phỏng), cấp tăng dần 30→200 */
export function sectMasters(S) {
  return SECTS.map((sect, i) => {
    const lv = Math.min(200, 30 + i * 13);
    const lead = HEROES.filter((h) => h.sect === sect.id).sort((a, b) => b.q - a.q)[0];
    return { name: "Chưởng môn " + sect.name, sect: sect.id, sectName: sect.name, lv, size: 6, mode: "master",
      k: 0.85 + i * 0.045, label: "Cao thủ", lead: lead?.id,
      pool: genPool(sect.id, 6, lv >= 60 ? 6 : lv >= 45 ? 5 : lv >= 30 ? 4 : lv >= 15 ? 2 : 1, "", rnd(4000 + i * 131)),
      pts: 1000 + i * 110, reward: { gold: 30000 + i * 25000, ingot: 30 + i * 15, items: [["ruongbaovat", 1]] } };
  });
}
/** điểm Elo local: thắng đối thủ mạnh được nhiều, thua đối thủ yếu mất nhiều */
export function eloDelta(myPts, oppPts, win) {
  const exp = 1 / (1 + Math.pow(10, (oppPts - myPts) / 400));
  return Math.max(win ? 6 : -42, Math.min(win ? 42 : -6, Math.round(36 * ((win ? 1 : 0) - exp))));
}
export function recordHistory(S, e) {
  const P = ensurePvp(S);
  P.history.unshift({ t: Date.now(), ...e }); P.history = P.history.slice(0, 30);
  if (e.win) { P.streak++; P.bestStreak = Math.max(P.bestStreak, P.streak); } else P.streak = 0;
}

/* ------------------------------------------------ mã chia sẻ đội hình (thật, offline) */
const b64e = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64d = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)));
const checksum = (s) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h.toString(36); };
export function encodeTeamCode(S) {
  const pack = (id) => { const m = S.heroes[id] || {}, h = HERO[id];
    return { id, lv: m.lv || 1, star: m.star || 1, sk: m.sk || 1, var: m.var || 0, q: h ? heroQ(h, m) : 0, line: h ? heroLine(h, m) : "thuong" }; };
  const team = S.team.filter(Boolean).map(pack);
  const reserve = (S.reserve || []).filter(Boolean).filter((id) => !S.team.includes(id)).slice(0, 6).map(pack); // v1.7 dự bị trong mã
  const payload = JSON.stringify({ v: 3, name: S.char.name, sect: S.char.sect, lv: S.char.lv, team, reserve, skills: S.skills });
  return "MVL15." + b64e(payload) + "." + checksum(payload);
}
export function decodeTeamCode(code) {
  try {
    const parts = String(code || "").trim().split(".");
    if (parts.length !== 3 || parts[0] !== "MVL15") return { err: "Mã không đúng định dạng MVL15" };
    const payload = b64d(parts[1]);
    if (checksum(payload) !== parts[2]) return { err: "Mã bị sửa/hỏng (sai checksum)" };
    const d = JSON.parse(payload);
    if (!Array.isArray(d.team) || !d.team.length) return { err: "Mã không có đệ tử" };
    d.team = d.team.filter((t) => HERO[t.id]).slice(0, 6).map((t) => ({ id: t.id,
      lv: Math.max(1, Math.min(200, t.lv | 0 || 1)), star: Math.max(1, Math.min(5, t.star | 0 || 1)),
      sk: Math.max(1, Math.min(10, t.sk | 0 || 1)), var: t.var || 0,
      q: Math.max(HERO[t.id].q, Math.min(6, t.q | 0 || 0)), line: HERO_LINES[t.line] ? t.line : heroLine(HERO[t.id]) }));
    if (!d.team.length) return { err: "Đệ tử trong mã không hợp lệ" };
    // mã cũ v1 không có reserve → dự bị rỗng, vẫn đọc được; mã v2 lọc trùng đội chính
    const inTeam = new Set(d.team.map((t) => t.id));
    d.reserve = (Array.isArray(d.reserve) ? d.reserve : []).filter((t) => HERO[t.id] && !inTeam.has(t.id)).slice(0, 6)
      .map((t) => ({ id: t.id, lv: Math.max(1, Math.min(200, t.lv | 0 || 1)), star: Math.max(1, Math.min(5, t.star | 0 || 1)),
        sk: Math.max(1, Math.min(10, t.sk | 0 || 1)), var: t.var || 0,
        q: Math.max(HERO[t.id].q, Math.min(6, t.q | 0 || 0)), line: HERO_LINES[t.line] ? t.line : heroLine(HERO[t.id]) }));
    d.name = String(d.name || "Đội bạn bè").slice(0, 24);
    d.lv = Math.max(1, Math.min(200, d.lv | 0 || 1));
    d.sect = SECT[d.sect] ? d.sect : d.team[0] && HERO[d.team[0].id].sect;
    return d;
  } catch { return { err: "Không đọc được mã đội hình" }; }
}
/** dựng đơn vị địch từ mã đội hình: chỉ số thật theo cấp/sao/tầng chiêu trong mã */
export function codeFoes(d) {
  const slots = [1, 0, 2, 4, 3, 5];
  return d.team.map((t, i) => { const h = HERO[t.id], st = heroStatsAt(h, t.lv, t.star, t.var || 0, t.q);
    return { id: h.id, name: h.name, sect: h.sect, lv: t.lv, model: h.model, tint: h.tint, melee: h.melee,
      role: h.role, slot: slots[i], hp: st.hp, atk: st.atk, def: st.def, spd: Math.round(st.spd),
      crit: st.crit, dodge: st.dodge, lifesteal: st.lifesteal, resist: st.resist, q: t.q ?? h.q, line: t.line, vfx: h.sect,
      skill: { ...h.skill, mult: h.skill.mult * (1 + 0.15 * (t.sk - 1)) * (1 + 0.08 * Math.max(0, (t.q ?? h.q) - h.q)), lv: t.sk } }; });
}
/** dự bị địch từ mã đội hình (cùng chỉ số thật như đội chính trong mã) */
export function codeReserve(d) {
  return (d.reserve || []).map((t) => { const h = HERO[t.id], st = heroStatsAt(h, t.lv, t.star, t.var || 0, t.q);
    return { id: h.id, name: h.name, sect: h.sect, lv: t.lv, model: h.model, tint: h.tint, melee: h.melee,
      role: h.role, hp: st.hp, atk: st.atk, def: st.def, spd: Math.round(st.spd),
      crit: st.crit, dodge: st.dodge, lifesteal: st.lifesteal, resist: st.resist, q: t.q ?? h.q, line: t.line, vfx: h.sect,
      skill: { ...h.skill, mult: h.skill.mult * (1 + 0.15 * (t.sk - 1)) * (1 + 0.08 * Math.max(0, (t.q ?? h.q) - h.q)), lv: t.sk } }; });
}
export const foesPower = (foes) => foes.reduce((a, f) => a + unitPower(f), 0);
/** đội 2 người cùng máy: người 2 tự chọn từ lưới đệ tử, chỉ số cân bằng theo lực chiến đội 1 */
export function draftFoes(ids, lv) {
  const slots = [1, 0, 2, 4, 3, 5];
  return ids.map((id, i) => { const h = HERO[id], st = heroStatsAt(h, lv, 1, 0);
    return { id: h.id, name: h.name, sect: h.sect, lv, model: h.model, tint: h.tint, melee: h.melee,
      role: h.role, slot: slots[i], hp: st.hp, atk: st.atk, def: st.def, spd: Math.round(st.spd),
      crit: st.crit, dodge: st.dodge, lifesteal: st.lifesteal, resist: st.resist, q: h.q, vfx: h.sect, skill: h.skill }; });
}

/* ------------------------------------------------ PvE: độ khó, boss tuần, thử thách */
export const DIFFS = {
  thuong: { name: "Thường", mul: 1, rw: 1, color: "#7ff0a0" },
  kho: { name: "Khó", mul: 1.45, rw: 1.8, color: "#ffb03a" },
  acmong: { name: "Ác Mộng", mul: 2.1, rw: 3, color: "#ff5a3a" }
};
export const weekIdx = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / (7 * 864e5));
/** boss tuần mô phỏng local: xoay vòng 10 phụ bản theo tuần, cấp theo người chơi */
export function weeklyBoss(S) {
  const w = weekIdx(), d = DUNGEONS[w % DUNGEONS.length];
  const lv = Math.max(20, Math.min(200, Math.round(S.char.lv / 10) * 10));
  return { ...d, week: w, lv, name: "Boss tuần · " + d.name, boss: d.boss + " (tuần này)" };
}
export const WEEKLY_TIERS = [
  { frac: 0.25, name: "Gây 25% máu boss tuần", reward: { gold: 60000, items: [["linhdan", 10]] } },
  { frac: 0.6, name: "Gây 60% máu boss tuần", reward: { gold: 140000, ingot: 80, items: [["ruongvang", 1]] } },
  { frac: 1, name: "Hạ boss tuần", reward: { gold: 300000, ingot: 200, items: [["ruongbaovat", 2], ["hopmanhss", 1]] } }
];
/** thử thách PvE ngày (xoay vòng theo ngày), luật kiểm được thật trước trận */
export function dailyChallenge(d = new Date()) {
  const dayN = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const sect = SECTS[dayN % SECTS.length];
  const list = [
    { id: "team3", name: "Ít mà tinh", desc: "Qua phụ bản bất kỳ với tối đa 3 đệ tử", reward: { ingot: 60, items: [["ruongvang", 1]] } },
    { id: "bansect", name: "Cấm phái " + sect.name, desc: `Qua phụ bản không dùng đệ tử phái ${sect.name}`, sect: sect.id, reward: { ingot: 60, items: [["ruongvang", 1]] } },
    { id: "onesect", name: "Đồng môn đồng lòng", desc: "Qua phụ bản với đội hình chỉ 1 môn phái", reward: { ingot: 80, items: [["ruongbaovat", 1]] } },
    { id: "nopet", name: "Không thần thú", desc: "Qua phụ bản không mang thần thú xuất chiến", reward: { ingot: 60, items: [["linhqua", 15]] } }
  ];
  return list[dayN % list.length];
}
export function challengeOk(S, ch) {
  const team = S.team.filter(Boolean);
  if (!team.length) return "Đội hình trống";
  if (ch.id === "team3" && team.length > 3) return "Thử thách yêu cầu tối đa 3 đệ tử (đang " + team.length + ")";
  if (ch.id === "bansect" && team.some((id) => HERO[id].sect === ch.sect)) return "Đội còn đệ tử phái bị cấm";
  if (ch.id === "onesect" && new Set(team.map((id) => HERO[id].sect)).size > 1) return "Đội phải cùng một môn phái";
  if (ch.id === "nopet" && S.pet) return "Hãy gỡ thần thú trước (trang Thần thú)";
  return null;
}
