// v1.8 CHIẾN TRANH LOCAL: Bang Chiến · Công Thành Chiến · Tống Kim.
// Bang địch / phe đối lập / thành viên / bảng xếp hạng là MÔ PHỎNG LOCAL (ghi rõ trong game, không online).
// Trận của người chơi đánh THẬT bằng battle engine hiện có: đội 6 + dự bị 6, ngũ hành khắc chế,
// bí kíp/trang bị v1.7, tuyệt kỹ đệ tử (heroStats/reserveData). Chỉ code/text, không binary mới.
import { GUILDS, BOTS, SECT, SECTS, HERO, ROLES, HQ, ITEMS } from "./data.js";
import { load, save, heroStats, reserveData, reserveIds, teamPower, unitPower, grant, dq } from "./state.js";
import { genPool, weekIdx, foesPower } from "./pvp.js";
import { $, fmt, toast, showLoading } from "./shell.js";

export const today = () => new Date().toISOString().slice(0, 10);
export const srand = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
export const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ------------------------------------------------ kỹ năng chiến bang (nâng bằng cống hiến, áp thật) */
export const WAR_SKILLS = [
  { id: "bang", name: "⚔️ Chiến Kỳ Bang Hội", desc: "+2% Công/Máu/Thủ đội trong Bang Chiến mỗi cấp (tối đa 10)" },
  { id: "cong", name: "🏰 Phá Thành Quyết", desc: "+3% sát thương phá cổng +1% chỉ số đội trong Công Thành mỗi cấp (tối đa 10)" },
  { id: "tong", name: "🚩 Quân Uy Tống Kim", desc: "+2% chỉ số đội +2% chiến công trong Tống Kim mỗi cấp (tối đa 10)" }
];
export const warSkillCost = (lv) => 120 * (lv + 1);

/* ------------------------------------------------ 5 thành Công Thành */
export const CITIES = [
  { id: "thanh1", name: "Lâm An Thành", lv: 30, boss: "Thủ Tướng Lâm An", taxGold: 30000, taxKnb: 10, taxItem: ["stone", 5], mul: 0.9 },
  { id: "thanh2", name: "Tương Dương Thành", lv: 60, boss: "Quách Tĩnh (mô phỏng)", taxGold: 80000, taxKnb: 25, taxItem: ["tantrang1", 3], mul: 1.0 },
  { id: "thanh3", name: "Biện Kinh Thành", lv: 100, boss: "Đại Tướng Biện Kinh", taxGold: 200000, taxKnb: 60, taxItem: ["tantrang2", 3], mul: 1.15 },
  { id: "thanh4", name: "Trường An Thành", lv: 150, boss: "Trấn Quốc Đại Tướng", taxGold: 450000, taxKnb: 120, taxItem: ["tantrang3", 2], mul: 1.3 },
  { id: "thanh5", name: "Thiên Hạ Đệ Nhất Thành", lv: 200, boss: "Thành Chủ Thiên Hạ", taxGold: 1000000, taxKnb: 300, taxItem: ["dotphadan", 2], mul: 1.5 }
];
/** lực chiến đội chuẩn theo cấp (khớp đo heroStatsAt đội 6 phẩm S sao 3: 50≈103k, 100≈358k, 200≈1,37tr) */
export const powAtLv = (lv) => Math.round(103000 * Math.pow(Math.max(1, lv) / 50, 1.85));
export const gateHpMax = (city) => Math.round(powAtLv(city.lv) * 1.2 * city.mul);
export const flagHpMax = (city) => Math.round(powAtLv(city.lv) * 0.9 * city.mul);
export const ENGINES = [
  { id: "xe", name: "🛒 Xe công thành", desc: "+25% sát thương phá cổng mỗi xe", gold: 20000, contrib: 30, gate: 0.25 },
  { id: "da", name: "🪨 Máy bắn đá", desc: "+18% sát thương phá cổng + phá tháp canh nhanh hơn", gold: 30000, contrib: 45, gate: 0.18 },
  { id: "thang", name: "🪜 Thang mây", desc: "+12% sát thương phá cổng, giảm phản công 15% mỗi thang", gold: 15000, contrib: 25, gate: 0.12 }
];

/* ------------------------------------------------ Tống Kim */
export const TK_NODES = [
  { id: "n1", name: "Cửa ải Bắc", x: 50, y: 8, pts: 6 },
  { id: "n2", name: "Doanh trại Tây", x: 14, y: 34, pts: 4 },
  { id: "n3", name: "Trung quân", x: 50, y: 46, pts: 10 },
  { id: "n4", name: "Kho lương Đông", x: 86, y: 34, pts: 4 },
  { id: "n5", name: "Bến sông Nam", x: 50, y: 84, pts: 6 }
];
export const TK_RANKS = [
  { name: "Binh Sĩ", merit: 0, buff: 0 }, { name: "Ngũ Trưởng", merit: 300, buff: 0.01 },
  { name: "Thập Trưởng", merit: 800, buff: 0.02 }, { name: "Bách Hộ", merit: 1800, buff: 0.03 },
  { name: "Thiên Hộ", merit: 3500, buff: 0.04 }, { name: "Vạn Hộ", merit: 6000, buff: 0.05 },
  { name: "Phó Tướng", merit: 10000, buff: 0.06 }, { name: "Đại Tướng", merit: 16000, buff: 0.08 },
  { name: "Nguyên Soái", merit: 25000, buff: 0.1 }
];
export const tkRankOf = (total) => { let r = TK_RANKS[0]; for (const x of TK_RANKS) if (total >= x.merit) r = x; return r; };
export const TK_MILESTONES = [
  { merit: 200, reward: { gold: 50000, items: [["stone", 10]] } },
  { merit: 500, reward: { gold: 120000, ingot: 50, items: [["tantrang1", 5]] } },
  { merit: 1000, reward: { gold: 250000, ingot: 100, items: [["tantrang2", 5], ["ruongvang", 2]] } },
  { merit: 2000, reward: { gold: 500000, ingot: 200, items: [["tantrang3", 3], ["dotphadan", 1]] } },
  { merit: 4000, reward: { gold: 1000000, ingot: 400, items: [["ruongbaovat", 3], ["dotphadan", 2], ["ruong_sr", 1], ["thantinh", 2]] } }
];
export const BANG_MILESTONES = [
  { pts: 300, reward: { gold: 80000, items: [["stone", 15]] } },
  { pts: 800, reward: { gold: 200000, ingot: 80, items: [["tantrang1", 8]] } },
  { pts: 1500, reward: { gold: 400000, ingot: 150, items: [["tantrang2", 6], ["ruongvang", 2]] } },
  { pts: 3000, reward: { gold: 800000, ingot: 300, items: [["tantrang3", 4], ["ruongbaovat", 2], ["thantinh", 2]] } }
];
export const BANG_QUESTS = [
  { id: "d_fight", scope: "day", name: "Đánh 1 trận Bang Chiến hôm nay", key: "dayFights", n: 1, reward: { gold: 30000, items: [["stone", 5]] } },
  { id: "d_win", scope: "day", name: "Thắng 1 trận Bang Chiến hôm nay", key: "dayWins", n: 1, reward: { gold: 50000, items: [["tantrang1", 2]] } },
  { id: "w_fight", scope: "week", name: "Đánh 5 trận Bang Chiến trong tuần", key: "weekFights", n: 5, reward: { gold: 200000, ingot: 80, items: [["tantrang2", 4]] } },
  { id: "w_win", scope: "week", name: "Thắng 3 trận Bang Chiến trong tuần", key: "weekWins", n: 3, reward: { gold: 300000, ingot: 120, items: [["ruongbaovat", 1], ["tantrang2", 4]] } }
];
/** cửa hàng chiến công (đổi bằng chiến công khả dụng, vật phẩm v1.7 thật) */
export const MERIT_SHOP = [
  { id: "stone", n: 10, cost: 60 }, { id: "da_kim_3", n: 1, cost: 120 }, { id: "da_hoa_3", n: 1, cost: 120 },
  { id: "da_thuy_3", n: 1, cost: 120 }, { id: "tantrang1", n: 3, cost: 150 }, { id: "tantrang2", n: 2, cost: 300 },
  { id: "da_tayluyen", n: 5, cost: 200 }, { id: "baohiem", n: 1, cost: 250 },
  { id: "dotphadan", n: 1, cost: 800 }, { id: "tantrang3", n: 1, cost: 600 }, { id: "rbikip", n: 1, cost: 1000 },
  { id: "ruong_sr", n: 1, cost: 3000 }, { id: "thantinh", n: 1, cost: 900 }, { id: "tinhhoa", n: 1, cost: 1200 }, { id: "manh_sr", n: 1, cost: 1500 }, { id: "da_phagiam_3", n: 1, cost: 400 }, { id: "da_satbao_3", n: 1, cost: 400 }
];

/* ------------------------------------------------ save v1.8: tự bổ sung cho save cũ */
export function ensureWar(S = load()) {
  const _before = JSON.stringify(S.war || null);
  S.war ||= {};
  const W = S.war, wk = weekIdx(), day = today();
  W.skills = { bang: 0, cong: 0, tong: 0, ...(W.skills || {}) };
  W.bang = { week: wk, pts: 0, myPts: 0, weekFights: 0, weekWins: 0, day, dayFights: 0, dayWins: 0,
    totalFights: 0, totalWins: 0, milestones: [], questsGot: [], log: [], members: null, oppId: null,
    boss: { week: wk, dmg: 0, got: [] }, ...(W.bang || {}) };
  W.bang.boss = { week: wk, dmg: 0, got: [], ...(W.bang.boss || {}) };
  W.cong = { owned: {}, session: null, totalCaptured: 0, totalDefended: 0, totalLost: 0, ...(W.cong || {}) };
  W.cong.owned ||= {};
  W.tong = { side: null, sideCdUntil: 0, merit: 0, totalMerit: 0, week: wk, weekMerit: 0, milestones: [],
    session: null, wins: 0, losses: 0, totalFights: 0, bossKills: 0, ...(W.tong || {}) };
  // mùa tuần: reset mềm (điểm bang giữ 50%, mốc/nhiệm vụ tuần làm mới), seed theo tuần
  if (W.bang.week !== wk) {
    if (W.bang.pts > 0) mail(S, "🏆 Tổng kết Bang Chiến tuần trước",
      `Bang của bạn kết thúc mùa tuần với ${fmt(W.bang.pts)} điểm (mô phỏng local). Mùa mới giữ lại 50% điểm.`);
    W.bang = { ...W.bang, week: wk, pts: Math.floor(W.bang.pts * 0.5), myPts: 0, weekFights: 0, weekWins: 0,
      milestones: [], questsGot: W.bang.questsGot.filter((id) => id.startsWith("d_")), members: null, oppId: null, log: [] };
  }
  if (W.bang.boss.week !== wk) W.bang.boss = { week: wk, dmg: 0, got: [] };
  if (W.bang.day !== day) { W.bang.day = day; W.bang.dayFights = 0; W.bang.dayWins = 0;
    W.bang.questsGot = W.bang.questsGot.filter((id) => !id.startsWith("d_")); }
  if (W.tong.week !== wk) { W.tong.week = wk; W.tong.weekMerit = 0; W.tong.milestones = []; }
  // thủ thành định kỳ: tới hạn → thư báo chiến sự, chờ người chơi đánh trận quyết định
  for (const [cid, o] of Object.entries(W.cong.owned)) {
    const city = CITIES.find((c) => c.id === cid); if (!city) continue;
    if (!o.defendAt) o.defendAt = (o.since || Date.now()) + 3 * 864e5;
    if (Date.now() >= o.defendAt && !o.pendingDefend) {
      o.pendingDefend = true;
      mail(S, "🚨 Chiến sự: " + city.name + " bị vây!",
        `Quân địch mô phỏng đang vây ${city.name}. Vào Công Thành Chiến đánh trận thủ thành quyết định — thua sẽ mất thành và thuế.`);
    }
  }
  if (JSON.stringify(W) !== _before) save(); // thư thủ thành/reset tuần phải bền qua reload
  return W;
}
export function mail(S, title, body, r = null) {
  S.mail ||= [];
  S.mail.unshift({ id: "w" + Date.now().toString(36) + Math.floor(Math.random() * 999), kind: "ht", title, body, ...(r ? { r } : {}) });
  S.mail = S.mail.slice(0, 60);
}
export const warLog = (arr, text) => { arr.unshift(text); if (arr.length > 30) arr.length = 30; };

/** buff chỉ số đội thật theo hệ: kỹ năng chiến bang + quân hàm Tống Kim */
export function buffPct(S, sys) {
  const W = ensureWar(S);
  let b = (W.skills[sys] || 0) * (sys === "cong" ? 0.01 : 0.02);
  if (sys === "tong") b += tkRankOf(W.tong.totalMerit).buff;
  return b;
}
export const gateMul = (S, engines = {}) => {
  const W = ensureWar(S);
  return 1 + (W.skills.cong || 0) * 0.03 + ENGINES.reduce((a, e) => a + (engines[e.id] || 0) * e.gate, 0);
};

/* ------------------------------------------------ dựng đội địch mô phỏng, cân theo lực chiến đội ta */
export function makeFoes(S, { k = 1, lv = null, sect = null, size = 6, seed = null, bossName = null, bossMul = 2.6 } = {}) {
  const allyPow = Math.max(1, teamPower());
  const foeLv = lv ?? S.char.lv;
  const sectId = sect || SECTS[Math.floor(Math.random() * SECTS.length)].id;
  const pool = genPool(sectId, size, foeLv >= 120 ? 3 : foeLv >= 60 ? 2 : foeLv >= 25 ? 1 : 0, "", seed ? srand(seed) : Math.random);
  const slots = [1, 0, 2, 4, 3, 5];
  let foes = pool.map((h, i) => { const R = ROLES[h.role], kq = HQ[h.q].mul * (1 + 0.09 * (foeLv - 1));
    return { id: h.id, name: h.name, sect: h.sect, lv: foeLv, model: h.model, tint: h.tint, melee: h.melee, role: h.role,
      slot: slots[i], hp: R.hp * kq, atk: R.atk * kq, def: R.def * kq, spd: R.spd + h.q * 3, crit: 0.1, skill: h.skill, vfx: h.sect, q: h.q, he: SECT[h.sect]?.he }; });
  const fp = foesPower(foes), sc = Math.max(0.2, (allyPow * k) / Math.max(1, fp));
  foes = foes.map((f) => ({ ...f, hp: Math.round(f.hp * sc), atk: Math.round(f.atk * sc), def: Math.round(f.def * sc) }));
  if (bossName) { // boss thủ thành / Nguyên Soái: 1 boss to + tùy tùng, tổng lực ~ allyPow*k
    const b = { ...foes[0], name: bossName, boss: true, slot: 1, h: 2.3, hp: Math.round(foes[0].hp * bossMul),
      atk: Math.round(foes[0].atk * 1.25), def: Math.round(foes[0].def * 1.3), skill: { name: "Tuyệt chiêu thủ thành", kind: "all", mult: 1.5 } };
    foes = [b, ...foes.slice(1, 4).map((f, i) => ({ ...f, slot: [0, 2, 4][i] }))];
  }
  return foes;
}

/* ------------------------------------------------ chạy 1 trận thật (dùng chung 3 hệ) */
let _W = null, _M = null;
export async function runWarBattle(S, { foeName = "Đối thủ", foes, foeReserve = [], buff = 0, theme = null,
    silver = 0, exp = 0, resultExtra = null } = {}) {
  const allyIds = S.team.filter(Boolean);
  if (!allyIds.length) { toast("Đội hình trống — xếp đệ tử ở trang Môn phái trước"); return null; }
  let bw = $("#warBw");
  if (!bw) { $("#app").insertAdjacentHTML("beforeend",
    `<div id="warBw" style="position:absolute;inset:0;z-index:40;display:none;background:#000"><canvas id="warC" style="position:absolute;inset:0;width:100%;height:100%"></canvas><div id="warOv" style="position:absolute;inset:0;pointer-events:none;overflow:hidden"></div></div>`);
    bw = $("#warBw"); }
  bw.style.display = "block";
  if (!_W) {
    const [{ World, HUD3D_CSS }, BM, HM, CM] = await Promise.all([
      import("./world.js"), import("./battle.js"), import("./bhud.js"), import("./courtyard.js")]);
    _M = { BM, HM, CM };
    document.head.insertAdjacentHTML("beforeend", `<style>${HUD3D_CSS}${BM.BATTLE_CSS}#bt{z-index:45!important}#dim{z-index:41!important}#skName{z-index:46!important}</style>`);
    _W = await World.create({ shadow: S.settings.shadow !== false, canvas: "warC", overlay: "warOv" }); _W.run();
    _M.H = HM.mountBattleHUD(S);
  }
  const pool = foes;
  const need = [...new Set([...[...allyIds, ...reserveIds(S)].map((id) => HERO[id].model),
    ...[...pool, ...foeReserve].map((h) => h.model), ...((S.pet === "kylan" || S.pet === "thienmabach") ? ["ngua"] : [])])].filter((k) => !_W.res[k]);
  if (need.length) { const ld = showLoading("Đang tải model trận đấu…", () => {});
    await _W.loadModels(need, (k) => ld.set(k, `Tải model ${Math.round(k * need.length)}/${need.length}`)); ld.done(); }
  _M.CM.buildCourtyard(_W, { theme: theme || { sand: "#b8a888", sand2: "#8a7a60", cloth: "#8a2a2a" } });
  _W.engine.canvas.resizeByClientSize(_W.dpr); _M.HM.battleCamera(_W);
  const b = new _M.BM.Battle(_W, {}); _M.H.bind(b, S.char.name, foeName);
  window.__warBattle = b; // cho kiểm chứng tự động tăng tốc độ trận (nút X1/X2/X3 + Bỏ qua vẫn có trong HUD)
  const allies = allyIds.map((id, slot) => { const a = { ...heroStats(id), slot: [1, 0, 2, 4, 3, 5][slot], vfx: HERO[id].sect };
    if (buff) { a.hp = Math.round(a.hp * (1 + buff)); a.atk = Math.round(a.atk * (1 + buff)); a.def = Math.round(a.def * (1 + buff)); } return a; });
  const reserve = reserveData(S).map((a) => buff ? { ...a, hp: Math.round(a.hp * (1 + buff)), atk: Math.round(a.atk * (1 + buff)), def: Math.round(a.def * (1 + buff)) } : a);
  // buff chiến trường v1.8: thành đã chiếm + cứ điểm Tống Kim đang giữ cộng thật, ghi rõ nguồn
  const W2 = ensureWar(S);
  const cityN = Object.keys(W2.cong.owned).length;
  const nodeN = W2.tong.session ? W2.tong.session.nodes.filter((o) => o === W2.tong.side).length : 0;
  const fieldBuff = Math.min(0.05, cityN * 0.01) + Math.min(0.075, nodeN * 0.015);
  if (fieldBuff > 0) for (const a of [...allies, ...reserve]) { a.atk = Math.round(a.atk * (1 + fieldBuff)); a.hp = Math.round(a.hp * (1 + fieldBuff)); }
  b.setup(allies, foes, { reserveA: reserve, reserveB: foeReserve });
  if (fieldBuff > 0) b.o.onLog?.(`<b style="color:#7affd4">Buff chiến trường +${Math.round(fieldBuff * 100)}%</b> (thành đã chiếm ${cityN} · cứ điểm Tống Kim ${nodeN})`);
  const res = await b.run(); b.setSpeed(1); _M.H.show(false);
  res.dmgDealt = Math.round(b.comboDmg || 0);
  res.allyHpPct = Math.max(0, Math.min(1, b.units.filter((u) => u.side === "A" && !u.dead)
    .reduce((a, u) => a + Math.max(0, u.hp), 0) / Math.max(1, b.initHp?.A || 1)));
  res.foeHpPct = Math.max(0, Math.min(1, b.units.filter((u) => u.side === "B" && !u.dead)
    .reduce((a, u) => a + Math.max(0, u.hp), 0) / Math.max(1, b.initHp?.B || 1)));
  if (silver || exp) grant({ gold: silver, exp });
  const extra = resultExtra ? resultExtra(res) : "";
  save();
  await _M.HM.resultScreen({ win: res.win, stars: res.win ? 3 - Math.min(2, res.deaths) : 0, silver, exp,
    heroes: (res.fielded?.length ? res.fielded : allyIds).map((id) => ({ id, name: HERO[id].name, lv: S.heroes[id]?.lv || 1, exp: 0 })),
    extra: extra + (res.subs ? ` · 🔄 dự bị ra thay ${res.subs} lần (còn ${res.reserveLeft})` : "") });
  b.clear(); bw.style.display = "none";
  return res;
}

/* ------------------------------------------------ bảng xếp hạng bang mô phỏng (seed theo tuần) */
export function guildRanking(S) {
  const W = ensureWar(S), wk = weekIdx(), r = srand(9000 + wk * 77);
  const rows = GUILDS.map((g, i) => ({ name: g.name, lv: g.lv, members: g.members, leader: g.leader,
    pts: Math.round((2600 - i * 420) * (0.75 + r() * 0.6)), mine: false }));
  const extra = ["Huyết Sát Đường", "Ngạo Kiếm Sơn Trang", "Phong Vân Hội", "Thiết Huyết Minh"];
  extra.forEach((name, i) => rows.push({ name, lv: 2 + Math.floor(r() * 4), members: 12 + Math.floor(r() * 30),
    leader: BOTS[Math.floor(r() * BOTS.length)].name, pts: Math.round((1500 - i * 260) * (0.7 + r() * 0.7)), mine: false }));
  if (S.guild) rows.push({ name: S.guild.name + " (bang của bạn)", lv: S.guild.lv, members: S.guild.members,
    leader: S.guild.leader, pts: W.bang.pts + memberPts(S), mine: true });
  return rows.sort((a, b) => b.pts - a.pts);
}
/** ghép cặp bang địch theo lực chiến/cấp: gần nhất trong danh sách mô phỏng */
export function matchedGuild(S) {
  const rows = guildRanking(S).filter((x) => !x.mine && !(S.guild && x.name === S.guild.name));
  const myPow = teamPower();
  return rows.map((g) => ({ ...g, pow: Math.round(powAtLv(Math.max(10, S.char.lv)) * (0.7 + g.pts / 4000)) }))
    .sort((a, b) => Math.abs(a.pow - myPow) - Math.abs(b.pow - myPow))[0];
}
/** thành viên mô phỏng của bang mình + kết quả trận của họ trong tuần (seed theo tuần) */
export function guildMembers(S) {
  const W = ensureWar(S);
  if (!W.bang.members) {
    const r = srand(5000 + weekIdx() * 131 + (S.guild?.name || "").length * 17);
    const n = Math.min(9, Math.max(4, (S.guild?.members || 5) - 1));
    W.bang.members = BOTS.slice(0, n).map((b, i) => {
      const win = r() < 0.55;
      return { name: b.name, lv: Math.max(5, S.char.lv + Math.round(r() * 16 - 8)), done: r() < 0.8,
        win, pts: win ? 60 + Math.floor(r() * 70) : 15 + Math.floor(r() * 25) };
    });
    save();
  }
  return W.bang.members;
}
export const memberPts = (S) => guildMembers(S).filter((m) => m.done).reduce((a, m) => a + m.pts, 0);

/* ------------------------------------------------ CSS dùng chung 3 trang chiến tranh */
export const WAR_CSS = `
.war{position:absolute;inset:0;overflow-y:auto;padding:8px;box-sizing:border-box}
.war *{box-sizing:border-box}
.war .hd2{text-align:center;font:700 italic 20px "Noto Serif",serif;color:#ffe9b0;text-shadow:0 2px 4px #000;margin:2px 0 6px}
.war .card{background:linear-gradient(#fff6e0,#f0dcb0);border:2px solid #c8a05a;border-radius:8px;padding:8px;margin-bottom:8px;color:#4a2a00;font-size:12.5px}
.war .card h3{margin:0 0 4px;font:700 italic 15px "Noto Serif",serif;color:#8a2a0a}
.war .row2{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.war .row2 .btn{flex:1 1 28%;min-width:0;padding:0 6px;white-space:nowrap;font-size:11.5px}
.war .row2 #fight{flex:1.7 1 44%}
.war .grow{flex:1;min-width:0}
.war .tabs2{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px}
.war .tabs2 button{flex:1 1 22%;min-width:0;padding:7px 2px;line-height:1.25;border:2px solid #c8a05a;border-radius:6px;background:linear-gradient(#e8d0a0,#c8a05a);color:#4a2a00;font:700 12px "Noto Serif",serif;cursor:pointer}
.war .tabs2 button.on{background:linear-gradient(#ff9a3a,#c8400e);color:#fff}
.war .bar{height:10px;background:#5a3a1a;border-radius:5px;overflow:hidden;border:1px solid #c8a05a}
.war .bar i{display:block;height:100%;background:linear-gradient(90deg,#ff9a3a,#ffe07a)}
.war .bar.hp i{background:linear-gradient(90deg,#d82a0a,#ff8a3a)}
.war .log{max-height:150px;overflow-y:auto;font-size:11.5px;background:#2a1a08;color:#f0dcc0;border-radius:6px;padding:6px 8px}
.war .log div{padding:2px 0;border-bottom:1px dashed #6a4a2a}
.war .rankrow{display:flex;gap:6px;align-items:center;padding:4px 6px;border-radius:4px;font-size:12px}
.war .rankrow.me{background:#ffe0a0;font-weight:700}
.war a.btn{text-decoration:none;display:inline-block}
.war .small{font-size:11.5px}.war .dim{color:#8a6a4a}
.war .map{position:relative;width:100%;aspect-ratio:1/1.05;border:2px solid #c8a05a;border-radius:8px;overflow:hidden}
.war .node{position:absolute;transform:translate(-50%,-50%);text-align:center;cursor:pointer;background:none;border:none;padding:0;color:#fff;font:700 10.5px "Noto Serif",serif;text-shadow:0 1px 3px #000;z-index:3}
.war .node .ic{display:block;font-size:30px;line-height:1;filter:drop-shadow(0 2px 3px #000a)}
.war .node .hpbar{display:block;width:64px;height:6px;background:#000a;border:1px solid #ffd66a;border-radius:3px;margin:2px auto;overflow:hidden}
.war .node .hpbar i{display:block;height:100%;background:#ff5a3a}
`;
export const rewardText = (r) => [
  r.gold ? `⚪ ${fmt(r.gold)} bạc` : "", r.ingot ? `🔶 ${r.ingot} KNB` : "",
  ...(r.items || []).map(([id, n]) => `${ITEMS[id]?.icon || ""} ${ITEMS[id]?.name || id} ×${n}`)
].filter(Boolean).join(" · ");
export { fmt, toast };

/* ------------------------------------------------ UI Skill AOE (học bằng KNB) + Buff đệ tử (de-tu/bi-kip dùng chung) */
import { learnAoe, buyAoeTier2, upgradeAoe, upgradeBuff, count } from "./state.js";
import { aoeInfo, buffInfo, skillUpCostV18, HE_ICON, heroQ } from "./data.js";
export function aoeBuffHtml(S, id) {
  const h = HERO[id], my = S.heroes[id]; if (!h || !my) return "";
  const aoe = aoeInfo(h, my), bf = buffInfo(h, my);
  const costTxt = (lv) => { const c = skillUpCostV18(lv, heroQ(h, my));
    return `⚪${fmt(c.gold)}${c.page ? ` + ${ITEMS[c.page.id].icon}${ITEMS[c.page.id].name}×${c.page.n} (có ${count(c.page.id)})` : ""}${c.breakthrough ? " · đột phá" : ""}`; };
  const aoeBox = !aoe.learned
    ? `<div>🔒 <b>Skill AOE: ${aoe.name}</b> ${HE_ICON[aoe.he]} hệ ${aoe.he} · ${{ row: "hàng", col: "cột", all: "toàn sân" }[aoe.shape]}<br>
       <span class="small">Chưa học — trận sẽ <b>không tung AOE</b>. Học bằng KNB theo phẩm ${HQ[heroQ(h, my)].name} (B 50 · A 120 · S 300 · SS 600 · SR 1000 · SR+ 1600 · SSS 2600 KNB) rồi nâng 1→200 bằng bạc + Tàn Trang.</span>
       <div class="row mt" style="gap:6px"><button class="btn red sm" data-aoe-learn="${id}">🎓 Học AOE (${aoe.learnKnb} KNB)</button>
       <span class="small">KNB có: ${fmt(S.char.ingot)}</span></div></div>`
    : `<div>💥 <b>Skill AOE: ${aoe.name}</b> Lv${aoe.lv}${aoe.tier >= 2 ? " · bậc cao" : ""} ${HE_ICON[aoe.he]} hệ ${aoe.he}<br>
       <span class="small">Hệ số ${aoe.mult.toFixed(2)}/mục tiêu · tối đa ${aoe.targets} mục tiêu · hồi 14s, tốn 30 nộ${aoe.evo.length ? " · tiến hóa: " + aoe.evo.join(", ") : ""}</span>
       <div class="row mt" style="gap:6px;flex-wrap:wrap">
       ${aoe.lv < 200 ? `<button class="btn sm" data-aoe-up="${id}">Nâng AOE (${costTxt(aoe.lv)})</button>
       <button class="btn sm blue" data-aoe-up10="${id}">+10 cấp</button>` : "<b>AOE cấp 200 tối đa</b>"}
       ${aoe.tier < 2 ? `<button class="btn sm" data-aoe-tier="${id}">⬆️ AOE bậc cao (${aoe.tier2Knb} KNB)</button>` : ""}</div></div>`;
  const buffBox = `<div style="margin-top:6px">✨ <b>Skill Buff: ${bf.name}</b> Lv${bf.lv}<br>
    <span class="small">${bf.desc} · ${bf.dur}s · hồi 20s · trần tổng buff mỗi chỉ số 35%</span>
    <div class="row mt" style="gap:6px;flex-wrap:wrap">
    ${bf.lv < 200 ? `<button class="btn sm" data-buff-up="${id}">Nâng Buff (${costTxt(bf.lv)})</button>
    <button class="btn sm blue" data-buff-up10="${id}">+10 cấp</button>` : "<b>Buff cấp 200 tối đa</b>"}</div></div>`;
  return aoeBox + buffBox;
}
export function bindAoeBuff(el, S, redraw) {
  const msg = (r, okTxt) => {
    if (r?.ok) toast(okTxt);
    else if (r?.err === "knb") toast(`Không đủ KNB: cần ${r.cost}, có ${r.have}`);
    else if (r?.err === "gold") toast("Không đủ bạc (cần " + fmt(r.cost.gold) + " ⚪)");
    else if (r?.err === "page") toast(`Thiếu ${ITEMS[r.cost.page.id].name}: cần ${r.cost.page.n}, có ${r.have} (rơi hành tẩu/phụ bản/Tống Kim/chợ)`);
    else toast({ lock: "Chưa học AOE bằng KNB", max: "Đã tối đa", learned: "Đã học AOE rồi" }[r] || "Chưa thực hiện được");
    save(); redraw();
  };
  el.querySelectorAll("[data-aoe-learn]").forEach((b) => (b.onclick = () => { const r = learnAoe(b.dataset.aoeLearn);
    msg(r, `🎓 Đã học AOE ${aoeInfo(HERO[b.dataset.aoeLearn], S.heroes[b.dataset.aoeLearn]).name} (-${r.cost} KNB)`); }));
  el.querySelectorAll("[data-aoe-tier]").forEach((b) => (b.onclick = () => { const r = buyAoeTier2(b.dataset.aoeTier);
    msg(r, `⬆️ AOE bậc cao: +30% sát thương, +1 mục tiêu (-${r.cost} KNB)`); }));
  el.querySelectorAll("[data-aoe-up]").forEach((b) => (b.onclick = () => msg(upgradeAoe(b.dataset.aoeUp), "💥 AOE lên cấp " + S.heroes[b.dataset.aoeUp].aoeLv)));
  el.querySelectorAll("[data-aoe-up10]").forEach((b) => (b.onclick = () => msg(upgradeAoe(b.dataset.aoeUp10, 10), "💥 AOE lên cấp " + S.heroes[b.dataset.aoeUp10].aoeLv)));
  el.querySelectorAll("[data-buff-up]").forEach((b) => (b.onclick = () => msg(upgradeBuff(b.dataset.buffUp), "✨ Buff lên cấp " + S.heroes[b.dataset.buffUp].buffLv)));
  el.querySelectorAll("[data-buff-up10]").forEach((b) => (b.onclick = () => msg(upgradeBuff(b.dataset.buffUp10, 10), "✨ Buff lên cấp " + S.heroes[b.dataset.buffUp10].buffLv)));
}
