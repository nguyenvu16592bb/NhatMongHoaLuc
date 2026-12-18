// Môn phái giả lập cho Top Môn Phái / Thông tin môn phái (sinh cố định theo số thứ tự).
import { SECT_NAMES, HEROES, HQ, ROLES } from "./data.js";
const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
export function fakeSect(i) {
  const r = rnd(1000 + i * 7919); const lv = Math.max(12, 192 - i * 6 - Math.floor(r() * 4)); const pool = HEROES.filter((h) => h.q >= (i < 4 ? 2 : 1));
  const heroes = []; while (heroes.length < 6) { const h = pool[Math.floor(r() * pool.length)]; if (!heroes.find((x) => x.id === h.id)) heroes.push(h); }
  const team = heroes.map((h) => { const k = HQ[h.q].mul * (1 + 0.09 * (lv - 1)) * (1 + 0.22 * (2 + Math.floor(r() * 3) - 1)), R = ROLES[h.role];
    return { id: h.id, lv: lv - Math.floor(r() * 3), star: 2 + Math.floor(r() * 3), hp: Math.round(R.hp * k), atk: Math.round(R.atk * k), def: Math.round(R.def * k), spd: R.spd + h.q * 3, crit: 0.08 + h.q * 0.02 + r() * 0.05, eq: Math.floor(r() * 5) }; });
  const power = team.reduce((a, u) => a + Math.round(u.hp * 0.5 + u.atk * 8 + u.def * 6 + u.spd * 2), 0);
  return { i, name: SECT_NAMES[i % SECT_NAMES.length] + (i >= SECT_NAMES.length ? " " + (1 + Math.floor(i / SECT_NAMES.length)) : ""), lv, exp: Math.floor(r() * 90000), power, team, vip: Math.floor(r() * 6), guild: ["Mai Hoa Viện", "Thiên Hạ Hội", "Tử Cấm Thành", "—"][Math.floor(r() * 4)] };
}
