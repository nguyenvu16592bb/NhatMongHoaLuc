// v2.1: Hoa Sơn Luận Kiếm · Tần Thủy Hoàng Lăng · Thương Hội — logic dùng chung 3 trang.
// Đối thủ/bảng xếp hạng/giá chợ đều MÔ PHỎNG LOCAL (ghi rõ trong UI), trận đánh thật qua Battle hiện có.
import { load, save, grant, heroStats, teamPower, unitPower, reserveIds, reserveData, ensureV21, dq } from "./state.js";
import { HEROES, HERO, ROLES, HQ, SECT } from "./data.js";

export const today = () => new Date().toISOString().slice(0, 10);
export const weekKey = (d = new Date()) => { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = (t.getUTCDay() + 6) % 7; t.setUTCDate(t.getUTCDate() - day + 3);
  const first = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
  return t.getUTCFullYear() + "-W" + String(1 + Math.round(((t - first) / 864e5 - 3 + ((first.getUTCDay() + 6) % 7)) / 7)).padStart(2, "0"); };
const hash = (str) => { let h = 2166136261; for (const c of str) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
export const v21 = (s = load()) => ensureV21(s);

/* ================= HOA SƠN LUẬN KIẾM: 30 tầng ================= */
export const HS_BOSS = { 10: "Hồng Thất Công · Bắc Cái", 20: "Hoàng Dược Sư · Đông Tà", 30: "Vương Trùng Dương · Trung Thần Thông" };
export const hsReqLv = (f) => 15 + (f - 1) * 6; // tầng 1 cấp 15 → tầng 10 cấp 69 → tầng 20 cấp 129 → tầng 30 cấp 189
export const hsK = (f) => 0.55 + f * 0.022; // hệ số lực chiến địch so đội ta: tầng 1 ≈0,57 · 10 ≈0,77 · 20 ≈0,99 · 30 ≈1,21
export function hsReward(f, lv, first = false) {
  const r = { gold: Math.round((3000 + f * 900) * (1 + lv / 100)), kiemY: 4 + f,
    items: [["linhdan", 3 + Math.floor(f / 3)]] };
  if (f % 5 === 0) r.items.push(["thantinh", Math.floor(f / 5)]);
  if (HS_BOSS[f]) { r.items.push(["ruong_sr", 1]); r.ingot = 50 + f * 5; }
  if (first && HS_BOSS[f]) r.equipLine = "thongthien";
  return r;
}
export const hsSweepCost = 6; // thể lực quét 1 tầng đã qua
export function hsSweepReward(f, lv) { const r = hsReward(f, lv); return { gold: Math.round(r.gold * 0.6),
  kiemY: Math.max(1, Math.round(r.kiemY * 0.6)), items: r.items.filter(([id]) => id !== "ruong_sr") }; }
/** bảng xếp hạng luận kiếm mô phỏng local + mình (điểm tuần = tầng cao nhất×100 + thắng tuần×10) */
export function hsRank(s = load()) {
  const v = v21(s), wk = weekKey();
  if (v.hoason.week !== wk) { v.hoason.week = wk; v.hoason.weekPts = 0; }
  const names = ["Độc Cô Kiếm Khách", "Lệnh Hồ Xung", "Dương Quá", "Quách Tĩnh", "Trương Vô Kỵ", "Tiêu Phong", "Đoàn Dự", "Hư Trúc", "Viên Thừa Chí", "Mộ Dung Phục", "Nhậm Ngã Hành", "Đông Phương Bất Bại", "Phong Thanh Dương", "Trương Tam Phong", "Diệt Tuyệt Sư Thái"];
  const rows = names.map((n, i) => ({ name: n, floor: Math.max(1, 30 - Math.floor(hash(wk + n) * 26) - (i > 10 ? 6 : 0)),
    pts: Math.round(600 + hash(n + wk) * 2600), bot: true }));
  rows.push({ name: s.char.name + " (bạn)", floor: v.hoason.best, pts: v.hoason.best * 100 + v.hoason.weekPts, me: true });
  return rows.sort((a, b) => b.pts - a.pts);
}

/* ================= TẦN THỦY HOÀNG LĂNG: 6 khu × 3 độ khó ================= */
export const TL_DIFFS = [
  { id: "thuong", name: "Thường", reqLv: 25, k: 0.58, mul: 1 },
  { id: "kho", name: "Khó", reqLv: 60, k: 0.9, mul: 1.8 },
  { id: "dianguc", name: "Địa Ngục", reqLv: 110, k: 1.18, mul: 3 }];
export const TL_ZONES = [
  { id: "ngoailang", name: "Ngoài Lăng", icon: "🏺", reqLv: 25, desc: "Bia đá, tượng quan văn võ canh cổng lăng." },
  { id: "hammo", name: "Hầm Mộ", icon: "🕳️", reqLv: 35, desc: "Đường hầm tối, bẫy nỏ và đá lăn của thợ xây lăng." },
  { id: "datnung", name: "Đội Quân Đất Nung", icon: "🗿", reqLv: 50, desc: "Hàng nghìn tượng binh mã đất nung bỗng cử động." },
  { id: "thuyngan", name: "Phòng Thủy Ngân", icon: "☠️", reqLv: 70, desc: "Sông thủy ngân mô phỏng biển cả, hơi độc dày đặc." },
  { id: "cungdien", name: "Cung Điện Ngầm", icon: "🏯", reqLv: 90, desc: "Cung điện dưới lòng đất, cận vệ hoàng gia canh giữ." },
  { id: "quantai", name: "Quan Tài Tần Thủy Hoàng", icon: "👑", reqLv: 110, desc: "Quan tài đồng thau — Tần Thủy Hoàng cùng đội quân đất nung thức giấc.", boss: true }];
export const TL_TRAPS = [
  { id: "no", name: "Bẫy nỏ liên hoàn", a: ["Đi đường vòng an toàn", "Tránh bẫy, không mất gì nhưng bỏ qua kho báu cạnh bẫy."],
    b: ["Xông qua bẫy lấy kho báu", "Đội mất 12% máu (trừ vào thưởng bạc) nhưng mở rương kho báu."] },
  { id: "da", name: "Đá lăn chặn lối", a: ["Phá đá bằng nội lực", "Tốn sức: thưởng bạc giảm 15%, đi tiếp an toàn."],
    b: ["Leo qua khe đá", "50% trượt ngã mất 10% thưởng, 50% nhặt được Thần Tinh trong khe."] },
  { id: "doc", name: "Khí độc thủy ngân", a: ["Uống thuốc giải độc", "Mất 5.000 bạc mua thuốc của thương nhân canh lăng, qua an toàn."],
    b: ["Nín thở xông qua", "Đội trúng độc: thưởng giảm 20% nhưng nhận thêm Linh Đan."] },
  { id: "cua", name: "Cửa đá cơ quan", a: ["Giải cơ quan theo bát quái", "Giải đúng: mở phòng bí mật nhận rương kho báu."],
    b: ["Phá cửa bằng sức mạnh", "Cửa vỡ nhưng chuông báo động gọi thêm quái — trận khó hơn 15%, thưởng +25%."] }];
export const TL_RUNS_DAY = 3, TL_BUY_KNB = [30, 50, 80, 120];
export function tlReward(zoneIdx, diff, lv) {
  const m = diff.mul, z = zoneIdx + 1;
  const r = { gold: Math.round((6000 + z * 3500) * m * (1 + lv / 100)), items: [["linhdan", Math.round((5 + z * 2) * m)]] };
  if (z >= 3) r.items.push(["thantinh", Math.max(1, Math.round((z - 2) * m))]);
  if (TL_ZONES[zoneIdx].boss) { r.ingot = Math.round(80 * m); r.items.push(["ruong_sr", 1]); }
  return r;
}
/** phẩm trang bị rơi Tần Lăng theo độ khó/cấp: SR nền, SR+ Khó/Địa Ngục, SSS Địa Ngục boss */
export function tlEquipQ(diff, boss) {
  const r = Math.random();
  if (diff.id === "dianguc" && boss && r < 0.12) return 7;
  if (diff.id !== "thuong" && r < (diff.id === "dianguc" ? 0.35 : 0.18)) return 6;
  return 5;
}
export const tlSweepCost = 8;

/* ================= THƯƠNG HỘI ================= */
export const TH_CITIES = [
  { id: "that", name: "Thất Hiệp Trấn", x: 14, y: 62 }, { id: "duong", name: "Dương Châu", x: 42, y: 30 },
  { id: "lac", name: "Lạc Dương", x: 58, y: 58 }, { id: "truong", name: "Trường An", x: 30, y: 18 },
  { id: "dai", name: "Đại Lý", x: 76, y: 78 }, { id: "quang", name: "Quang Minh Đỉnh", x: 86, y: 34 }];
export const TH_GOODS = [
  { id: "tra", name: "Trà Long Tỉnh", icon: "🍵", base: 900 }, { id: "lua", name: "Lụa Tô Châu", icon: "🧵", base: 1600 },
  { id: "muoi", name: "Muối biển", icon: "🧂", base: 700 }, { id: "ruou", name: "Rượu Nữ Nhi Hồng", icon: "🍶", base: 2200 },
  { id: "thuoc", name: "Dược liệu quý", icon: "🌿", base: 3000 }, { id: "ngoc", name: "Ngọc bích", icon: "💎", base: 5200 },
  { id: "sat", name: "Huyền thiết", icon: "⛏️", base: 4200 }, { id: "gao", name: "Gạo thơm", icon: "🌾", base: 550 }];
/** giá theo ngày mô phỏng local: mỗi thành × mặt hàng × ngày → hệ số 0,65–1,55 cố định trong ngày */
export const thPrice = (cityId, goodId, day = today()) => {
  const g = TH_GOODS.find((x) => x.id === goodId);
  return Math.round(g.base * (0.65 + hash(day + cityId + goodId) * 0.9));
};
export const thCapacity = (s = load()) => { const t = v21(s).thuonghoi; return 20 + t.cart * 15 + t.warehouse * 10; };
export const thUpgradeCost = (lv) => ({ gold: 40000 * (lv + 1) * (lv + 1), knb: 30 + lv * 25 });
export const thLvNeed = (lv) => lv * 120; // exp thương hội lên cấp kế (cấp tối đa 10)
export function thOrders(s = load()) {
  const t = v21(s).thuonghoi, day = today(), cap = thCapacity(s), lvK = 1 + s.char.lv / 60;
  const out = [];
  for (let i = 0; i < 6; i++) {
    const seed = day + "ord" + i + Math.floor(t.total / 6);
    const gi = Math.floor(hash(seed + "g") * TH_GOODS.length), good = TH_GOODS[gi];
    let from = Math.floor(hash(seed + "f") * TH_CITIES.length), to = Math.floor(hash(seed + "t") * TH_CITIES.length);
    if (to === from) to = (to + 1) % TH_CITIES.length;
    const buy = thPrice(TH_CITIES[from].id, good.id, day), sell = thPrice(TH_CITIES[to].id, good.id, day);
    const qty = Math.min(cap, 8 + Math.floor(hash(seed + "q") * 18) + t.lv * 2);
    const dist = Math.round(Math.hypot(TH_CITIES[from].x - TH_CITIES[to].x, TH_CITIES[from].y - TH_CITIES[to].y));
    const fee = Math.round(dist * 60 * lvK * (1 - Math.min(0.4, t.team * 0.05)));
    const cost = buy * qty + fee, revenue = sell * qty, profit = revenue - cost;
    out.push({ id: "o" + i, good: good.id, from: TH_CITIES[from].id, to: TH_CITIES[to].id, qty, buy, sell, fee, cost, revenue, profit, dist,
      rob: Math.min(0.65, 0.15 + dist / 160 - t.team * 0.03), sta: 3 + Math.floor(dist / 25) });
  }
  return out;
}
export const TH_QUESTS = [
  { id: "d1", kind: "day", name: "Giao 1 đơn hôm nay", goal: 1, rw: { gold: 20000 } },
  { id: "d3", kind: "day", name: "Giao 3 đơn hôm nay", goal: 3, rw: { ingot: 30, items: [["gaquay", 2]] } },
  { id: "w10", kind: "week", name: "Giao 10 đơn trong tuần", goal: 10, rw: { ingot: 100, items: [["thantinh", 1]] } },
  { id: "w25", kind: "week", name: "Giao 25 đơn trong tuần", goal: 25, rw: { ingot: 250, items: [["ruong_sr", 1]] } },
  { id: "c50", kind: "chain", name: "Chuỗi thương lộ: 50 đơn trọn đời", goal: 50, rw: { ingot: 300, items: [["thantinh", 3]] } },
  { id: "c200", kind: "chain", name: "Chuỗi thương lộ: 200 đơn trọn đời", goal: 200, rw: { ingot: 800, items: [["ruong_sr", 1], ["thantinh", 5]] } }];

/** chấm đỏ v2.1: có việc làm được ngay */
export function v21Ready(s = load()) {
  if (!s.char) return {};
  const v = v21(s), lv = s.char.lv;
  const hs = lv >= hsReqLv(Math.min(30, v.hoason.best + 1)) && v.hoason.best < 30;
  const tl = lv >= TL_DIFFS[0].reqLv && (v.tanlang.day !== today() || v.tanlang.runs < TL_RUNS_DAY + v.tanlang.buys);
  const th = lv >= 20;
  const km = lv >= 10, pv = lv >= 25, vd = lv >= 30 && (v.vd.day !== today() || v.vd.runs < 3);
  const mc = lv >= 20 && (v.mc.day !== today() || v.mc.runs < 3), pld = lv >= 25, cc = lv >= 30;
  return { hoason: hs, tanlang: tl, thuonghoi: th, kinhmach: km, phongvan: pv, viemde: vd, mecung: mc,
    phonglang: pld, cuuchau: cc, any: hs || tl || th || pv || vd || mc || pld || cc };
}

/* ================= địch mô phỏng theo lực chiến đội (như Luận Kiếm) ================= */
export function makeFoes(k, opt = {}) {
  const s = load(), allyPow = Math.max(1, teamPower());
  const pool = HEROES.filter((h) => h.q >= (opt.minQ ?? 1));
  const pick = (i) => pool[Math.floor(hash((opt.seed || "") + i + Math.floor(Date.now() / 60000)) * pool.length)];
  const slots = [1, 0, 2, 4, 3, 5], n = opt.n || 6;
  const foes = Array.from({ length: n }, (_, i) => {
    const bossName = typeof opt.boss === "string" ? opt.boss : opt.boss ? (opt.bossName || "Boss") : null;
    const h = bossName && i === 1 ? null : pick(i);
    const role = h ? h.role : "tank", R = ROLES[role];
    const lv = Math.max(1, Math.round(s.char.lv * (opt.lvK || 1)));
    const kq = HQ[h ? h.q : 3].mul * (1 + 0.09 * (lv - 1));
    return { id: h?.id || "boss21", name: bossName && i === 1 ? bossName : h.name, sect: h?.sect || "thieulam",
      lv, model: h?.model || "hero", tint: h?.tint || [1.2, 0.9, 0.6], melee: h ? h.melee : true, role,
      slot: slots[i % 6], hp: R.hp * kq * (bossName && i === 1 ? 2.6 : 1), atk: R.atk * kq, def: R.def * kq,
      spd: R.spd + (h ? h.q * 3 : 0), crit: 0.1, boss: !!(bossName && i === 1), q: h ? h.q : 3,
      skill: h ? h.skill : { name: opt.bossSkill || "Tuyệt chiêu", kind: "all", mult: 1.5 }, vfx: h?.sect || "thieulam" };
  });
  const fp = foes.reduce((a, f) => a + unitPower(f), 0), sc = Math.max(0.2, (allyPow * k) / Math.max(1, fp));
  return foes.map((f) => ({ ...f, hp: Math.round(f.hp * sc), atk: Math.round(f.atk * sc), def: Math.round(f.def * sc) }));
}

/* ================= chạy 1 trận thật (World + Battle + HUD hiện có) ================= */
let _W = null, _M = null;
export async function runBattle21({ foes, foeReserve = [], name = "Địch", theme = null, onLog = null }) {
  const s = load();
  let bw = document.getElementById("bw21");
  if (!bw) { bw = document.createElement("div"); bw.id = "bw21";
    bw.style.cssText = "position:absolute;inset:0;z-index:40;display:none;background:#000";
    bw.innerHTML = `<canvas id="c21" style="position:absolute;inset:0;width:100%;height:100%"></canvas><div id="ov" style="position:absolute!important;inset:0;pointer-events:none;overflow:hidden"></div>`;
    document.getElementById("app").appendChild(bw); }
  bw.style.display = "block";
  if (!_W) {
    const [{ World, HUD3D_CSS }, BM, HM, CM] = await Promise.all([import("./world.js"), import("./battle.js"), import("./bhud.js"), import("./courtyard.js")]);
    _M = { BM, HM, CM };
    document.head.insertAdjacentHTML("beforeend", `<style>${HUD3D_CSS}${BM.BATTLE_CSS}#bw21 #bt{z-index:45!important}#bw21 #dim{z-index:41!important}#bw21 #skName{z-index:46!important}</style>`);
    _W = await World.create({ canvas: "c21", shadow: s.settings.shadow !== false }); _W.run(); _M.H = HM.mountBattleHUD(s);
  }
  const allyIds = s.team.filter(Boolean);
  const need = [...new Set([...[...allyIds, ...reserveIds(s)].map((id) => HERO[id].model),
    ...[...foes, ...foeReserve].map((f) => f.model), ...((s.pet === "kylan" || s.pet === "thienmabach") ? ["ngua"] : [])])].filter((k) => !_W.res[k]);
  if (need.length) await _W.loadModels(need);
  _M.CM.buildCourtyard(_W, theme ? { theme } : {}); _W.engine.canvas.resizeByClientSize(_W.dpr); _M.HM.battleCamera(_W);
  const logs = [];
  const b = new _M.BM.Battle(_W, { onLog: (h) => { logs.push(h); onLog?.(h); } });
  _M.H.bind(b, s.char.name, name);
  const _origLog = b.o.onLog; b.o.onLog = (h) => { logs.push(h); onLog?.(h); _origLog?.(h); };
  const allies = allyIds.map((id, slot) => ({ ...heroStats(id), slot: [1, 0, 2, 4, 3, 5][slot], vfx: HERO[id].sect }));
  b.setup(allies, foes, { reserveA: reserveData(s), reserveB: foeReserve });
  window.__b21 = b;
  const res = await b.run(); b.setSpeed(1); _M.H.show(false);
  const fx = { ttProcs: 0, ttDmg: 0, csProcs: 0 };
  for (const u of b.units) if (u.side === "A") { fx.ttProcs += u.ttProcs || 0; fx.ttDmg += u.ttDmg || 0; fx.csProcs += u.csProcs || 0; }
  const foeHpLost = Math.round(b.units.filter((u) => u.side === "B").reduce((a, u) => a + Math.max(0, u.maxHp - Math.max(0, u.hp)), 0));
  return { ...res, fx, logs, battle: b, allies: allyIds, foeHpLost,
    close: () => { b.clear(); bw.style.display = "none"; } };
}
export { grant, save, dq };
