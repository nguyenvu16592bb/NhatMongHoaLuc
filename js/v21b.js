// v2.1b: Phong Vân Luận Kiếm · Viêm Đế · Mê Cung Thiên Trì · Phong Lăng Độ · Loạn Chiến Cửu Châu
// Đối thủ/phe/bảng xếp hạng/sát thương toàn server đều MÔ PHỎNG LOCAL (ghi rõ trong UI).
import { load, ensureV21 } from "./state.js";
import { today, weekKey } from "./v21.js";
export { today, weekKey };
export const v21b = (s = load()) => ensureV21(s);
const hash = (str) => { let h = 2166136261; for (const c of str) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };

/* Phong Vân Luận Kiếm: bracket 8/16, mở cấp 25, mùa tuần */
export const PV_REQ_LV = 25;
export const pvReward = (round, total, lv) => round >= total - 1
  ? { gold: Math.round(60000 * (1 + lv / 100)), ingot: 200, items: [["ruong_sr", 1], ["thantinh", 2]], kiemY: 30 }
  : { gold: Math.round((12000 + round * 9000) * (1 + lv / 100)), items: [["linhdan", 8 + round * 4]], kiemY: 8 + round * 6 };
export function pvRank(s = load()) {
  const v = v21b(s), wk = weekKey();
  if (v.pv.week !== wk) { v.pv.week = wk; v.pv.pts = 0; }
  const names = ["Bộ Kinh Vân", "Nhiếp Phong", "Hùng Bá", "Vô Danh", "Kiếm Thánh", "Đoạn Lãng", "Tần Sương", "Minh Nguyệt", "Độc Cô Nhất Phương", "Tuyệt Vô Thần"];
  const rows = names.map((n) => ({ name: n, pts: Math.round(400 + hash(wk + n) * 2200), bot: true }));
  rows.push({ name: s.char.name + " (bạn)", pts: v.pv.pts + v.pv.cups * 100, me: true });
  return rows.sort((a, b) => b.pts - a.pts);
}

/* Viêm Đế: boss lửa theo ngày, 3 lượt/ngày, mốc sát thương */
export const VD_REQ_LV = 30, VD_RUNS = 3;
export const VD_TIERS = [
  { dmg: 200000, rw: { gold: 50000, items: [["linhdan", 20]] } },
  { dmg: 600000, rw: { ingot: 100, items: [["thantinh", 1]] } },
  { dmg: 1500000, rw: { ingot: 250, items: [["ruong_sr", 1]] } },
  { dmg: 3000000, rw: { ingot: 500, items: [["thantinh", 3], ["ruong_sr", 1]] } }];
/** kháng hỏa: trang bị Băng Tâm/Cố Sơn đang mặc + kinh mạch Âm Kiều → giảm sức Viêm Đế, tăng sát thương ghi nhận */
export function fireResist(s = load()) {
  const worn = [...Object.values(s.equip || {}), ...Object.values(s.heroes || {}).flatMap((h) => Object.values(h.eq || {}))].filter(Boolean);
  const bang = worn.filter((i) => i.line === "bangtam").length, cs = worn.filter((i) => i.line === "coson").length;
  const amkieu = [0, 1, 2, 3].filter((i) => s.v21?.meridian?.pts?.["amkieu:" + i]).length;
  return Math.min(0.5, bang * 0.03 + cs * 0.02 + amkieu * 0.02);
}
/** sát thương toàn server mô phỏng theo giờ trong ngày (ghi rõ mô phỏng local) */
export const vdServerDmg = () => Math.round((new Date().getHours() * 60 + new Date().getMinutes()) / 1440 * 48000000);

/* Mê Cung Thiên Trì: lưới 7x7, tầng sâu dần, 3 lượt/ngày */
export const MC_REQ_LV = 20, MC_RUNS = 3, MC_SIZE = 7;
export const mcReqLv = (floor) => 20 + (floor - 1) * 8;
export function mcLayout(floor, day = today()) {
  const seed = day + "mc" + floor, cells = [];
  for (let y = 0; y < MC_SIZE; y++) for (let x = 0; x < MC_SIZE; x++) {
    const r = hash(seed + x + "," + y);
    let type = "empty";
    if (x === 0 && y === MC_SIZE - 1) type = "start";
    else if (x === MC_SIZE - 1 && y === 0) type = "exit";
    else if (r < 0.14) type = "wall";
    else if (r < 0.24) type = "chest";
    else if (r < 0.32) type = "trap";
    else if (r < 0.44) type = "monster";
    cells.push({ x, y, type });
  }
  // đảm bảo có chìa khóa + đường đi dọc biên trái/trên không bị tường chặn
  const keyCell = cells.find((c) => c.x === MC_SIZE - 1 && c.y === MC_SIZE - 1);
  keyCell.type = "key";
  for (const c of cells) if (c.x === 0 || c.y === 0) { if (c.type === "wall") c.type = "empty"; }
  return cells;
}
export const mcReward = (floor, lv) => ({ gold: Math.round((15000 + floor * 8000) * (1 + lv / 100)),
  items: [["thantinh", Math.max(1, Math.floor(floor / 2))], ["linhdan", 10 + floor * 3]] });

/* Phong Lăng Độ: 5 đợt, bảo vệ thuyền, độ khó mở cấp thấp */
export const PLD_DIFFS = [
  { id: "thuong", name: "Thường", reqLv: 25, k: 0.55, mul: 1 },
  { id: "kho", name: "Khó", reqLv: 60, k: 0.82, mul: 1.8 },
  { id: "dianguc", name: "Địa Ngục", reqLv: 110, k: 1.1, mul: 3 }];
export const PLD_WAVES = ["Thủy tặc chặn bến", "Cung thủ hai bờ", "Thuyền lửa lao tới", "Hắc y nhân cướp thuyền", "👑 Thủy Tặc Vương"];
export const pldWaveReward = (wave, diff, lv) => ({ gold: Math.round((8000 + wave * 6000) * diff.mul * (1 + lv / 100)),
  items: wave >= 4 ? [["thantinh", Math.round(2 * diff.mul)], ["ruong_sr", 1]] : [["linhdan", Math.round((6 + wave * 3) * diff.mul)]] });

/* Loạn Chiến Cửu Châu: 9 châu, mùa tuần, thuế châu */
export const CC_REQ_LV = 30;
export const CC_PROVINCES = ["Ký Châu", "Duyện Châu", "Thanh Châu", "Từ Châu", "Dương Châu", "Kinh Châu", "Dự Châu", "Lương Châu", "Ung Châu"]
  .map((name, i) => ({ id: "chau" + i, name, x: i % 3, y: Math.floor(i / 3), reqLv: 30 + i * 12, tax: 20000 + i * 15000 }));
export const CC_FACTIONS = ["Chính Phái", "Tà Phái", "Bang Hội Tự Do", "Triều Đình"];
export function ccOwners(s = load()) {
  const v = v21b(s), wk = weekKey();
  if (v.cc.week !== wk) { v.cc.week = wk; v.cc.pts = 0; }
  return CC_PROVINCES.map((p) => ({ ...p,
    owner: v.cc.owned[p.id] ? "Bạn" : CC_FACTIONS[Math.floor(hash(wk + p.id) * CC_FACTIONS.length)],
    mine: !!v.cc.owned[p.id] }));
}
