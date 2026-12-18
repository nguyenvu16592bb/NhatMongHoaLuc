// Thú cưỡi dựng bằng khối cơ bản (không có model ngựa gốc): thân, cổ, đầu, bờm, đuôi, 4 chân đung đưa khi chạy, yên đỏ.
import * as G from "@galacean/engine";
import { quality } from "./perf.js";
const hexA = (h) => { const n = parseInt(h.slice(1, 7), 16), g = (v) => Math.pow(v / 255, 2.2); return [g(n >> 16), g((n >> 8) & 255), g(n & 255), 1]; };
export const MOUNTS = [
  { id: "xichtho", name: "Xích Thố", body: "#8a1a0e", mane: "#1a0604", saddle: "#e8b83a", speed: 0.35, atk: 0.04, hp: 0.02, price: ["ingot", 800], desc: "Thần câu của Quan Vân Trường, ngày đi ngàn dặm." },
  { id: "bachlong", name: "Bạch Long Câu", body: "#f0ece0", mane: "#c8d8f0", saddle: "#3a6ad0", speed: 0.3, atk: 0.02, hp: 0.04, price: ["ingot", 600], desc: "Ngựa trắng như tuyết, bờm ánh bạc." },
  { id: "otruy", name: "Ô Truy", body: "#26221e", mane: "#0a0a0a", saddle: "#c8200e", speed: 0.25, atk: 0.03, hp: 0.02, price: ["gold", 300000], desc: "Tuấn mã đen tuyền của Sở Bá Vương." },
  { id: "hoangphieu", name: "Hoàng Phiêu Mã", body: "#a8782a", mane: "#6a4a1a", saddle: "#2a7a3a", speed: 0.2, atk: 0.01, hp: 0.02, price: ["gold", 50000], desc: "Ngựa vàng hiền lành, hợp cho tân thủ." },
  { id: "mama", name: "Hắc Ma Mã", glb: "ngua", body: "#3a1a2a", mane: "#c8200e", saddle: "#8a1ac8", speed: 0.45, atk: 0.07, hp: 0.05, price: ["ingot", 1500], desc: "Ma mã một sừng khoác giáp, vó dẫm ra lửa. Có động tác chồm đá riêng." },
  { id: "ngockylan", name: "Ngọc Kỳ Lân", body: "#eef4ea", mane: "#2ae8b0", saddle: "#c8a02a", speed: 0.42, atk: 0.05, hp: 0.07, price: ["ingot", 1200], desc: "Kỳ lân ngọc trắng bờm xanh, điềm lành giáng thế." },
  { id: "hoadiem", name: "Hỏa Diệm Câu", body: "#3a0e08", mane: "#ff6a1a", saddle: "#8a1a0e", speed: 0.48, atk: 0.08, hp: 0.03, price: ["ingot", 1800], desc: "Ngựa lửa bờm cháy, chạy nhanh nhất giang hồ." },
  { id: "hanhuyet", name: "Hãn Huyết Bảo Mã", body: "#b8401a", mane: "#ffd66a", saddle: "#8a1ac8", speed: 0.4, atk: 0.06, hp: 0.06, price: ["vip", 4], desc: "Mồ hôi đỏ như máu, chỉ dành cho VIP 4." }
];
export const MOUNT = Object.fromEntries(MOUNTS.map((m) => [m.id, m]));

/** dựng ngựa dưới entity cha. Trả về {e, update(dt, moving)} — chiều cao lưng ≈ 1.05 (người cao 1.75) */
export function buildHorse(E, parent, def) {
  const mat = (c, rough = 0.7) => { const m = new G.PBRMaterial(E); m.baseColor.set(...hexA(c)); m.roughness = rough; m.metallic = 0; return m; };
  const mb = mat(def.body), mm = mat(def.mane, 0.9), ms = mat(def.saddle, 0.5), mh = mat("#1a1410", 0.6), mg = mat("#d8b04a", 0.3);
  const root = parent.createChild("Ngua");
  const part = (p, mesh, m, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => { const e = p.createChild("p"); const r = e.addComponent(G.MeshRenderer); r.mesh = mesh; r.setMaterial(m); r.castShadows = quality().shadow;
    e.transform.setPosition(x, y, z); e.transform.setRotation(rx, ry, rz); e.transform.setScale(sx, sy, sz); return e; };
  const sph = G.PrimitiveMesh.createSphere(E, 0.5, 16), box = G.PrimitiveMesh.createCuboid(E, 1, 1, 1), cyl = G.PrimitiveMesh.createCylinder(E, 0.5, 0.5, 1, 10), cap = G.PrimitiveMesh.createCapsule(E, 0.5, 1, 10);
  const body = root.createChild("Than"); body.transform.setPosition(0, 1.0, 0);
  part(body, sph, mb, 0, 0, 0, 0, 0, 0, 0.62, 0.62, 1.45);                 // thân
  part(body, sph, mb, 0, 0.02, 0.5, 0, 0, 0, 0.6, 0.6, 0.6);                // ngực
  part(body, sph, mb, 0, 0.04, -0.52, 0, 0, 0, 0.6, 0.6, 0.6);              // mông
  const neck = body.createChild("Co"); neck.transform.setPosition(0, 0.2, 0.6); neck.transform.setRotation(42, 0, 0);
  part(neck, cap, mb, 0, 0.36, 0, 0, 0, 0, 0.36, 0.62, 0.4);
  part(neck, box, mm, 0, 0.4, -0.17, 0, 0, 0, 0.07, 0.8, 0.14);           // bờm
  const head = body.createChild("Dau"); head.transform.setPosition(0, 0.78, 1.12); head.transform.setRotation(122, 0, 0);
  part(head, cap, mb, 0, 0.2, 0, 0, 0, 0, 0.3, 0.5, 0.32);
  part(head, sph, mb, 0, 0.44, -0.02, 0, 0, 0, 0.24, 0.26, 0.26);            // mõm
  part(head, sph, mh, 0, 0.55, -0.02, 0, 0, 0, 0.12, 0.06, 0.12);            // mũi
  part(head, box, mb, 0.08, -0.06, -0.16, 0, 0, 0, 0.06, 0.08, 0.2); part(head, box, mb, -0.08, -0.06, -0.16, 0, 0, 0, 0.06, 0.08, 0.2); // tai (dựng lên)
  part(head, sph, mh, 0.14, 0.08, -0.07, 0, 0, 0, 0.06, 0.06, 0.06); part(head, sph, mh, -0.14, 0.08, -0.07, 0, 0, 0, 0.06, 0.06, 0.06); // mắt
  part(head, box, mm, 0, -0.04, -0.15, 0, 0, 0, 0.06, 0.2, 0.08);
  part(head, box, mg, 0, 0.3, 0, 0, 0, 0, 0.32, 0.04, 0.34);                // dây cương vàng
  const tail = body.createChild("Duoi"); tail.transform.setPosition(0, 0.12, -0.78); tail.transform.setRotation(35, 0, 0);
  part(tail, cap, mm, 0, -0.32, 0, 0, 0, 0, 0.16, 0.55, 0.16);
  // yên + bàn đạp + đai vàng
  part(body, box, ms, 0, 0.31, -0.02, 0, 0, 0, 0.66, 0.08, 0.6);
  part(body, box, mg, 0, 0.36, -0.3, 0, 0, 0, 0.5, 0.12, 0.08); part(body, box, mg, 0, 0.36, 0.24, 0, 0, 0, 0.5, 0.14, 0.08);
  part(body, box, ms, 0.32, 0.12, -0.02, 0, 0, 0, 0.03, 0.3, 0.42); part(body, box, ms, -0.32, 0.12, -0.02, 0, 0, 0, 0.03, 0.3, 0.42);
  // chân: khớp ở hông, quay quanh trục X
  const legs = [[0.17, 0.48], [-0.17, 0.48], [0.17, -0.5], [-0.17, -0.5]].map(([x, z]) => { const hip = root.createChild("Hong"); hip.transform.setPosition(x, 0.95, z);
    part(hip, cap, mb, 0, -0.32, 0, 0, 0, 0, 0.17, 0.55, 0.17); part(hip, cyl, mb, 0, -0.7, 0, 0, 0, 0, 0.11, 0.42, 0.11); part(hip, cyl, mh, 0, -0.92, 0.02, 0, 0, 0, 0.14, 0.1, 0.15); return hip; });
  let t = 0, run = 0;
  return { e: root, seatY: 1.33, update(dt, moving) { run += ((moving ? 1 : 0) - run) * Math.min(1, dt * 8); t += dt * (6 + 6 * run);
    const a = Math.sin(t) * 32 * run, b = Math.sin(t + Math.PI) * 32 * run;
    legs[0].transform.setRotation(a, 0, 0); legs[3].transform.setRotation(a, 0, 0); legs[1].transform.setRotation(b, 0, 0); legs[2].transform.setRotation(b, 0, 0);
    const bob = Math.abs(Math.sin(t)) * 0.07 * run + Math.sin(t * 0.25) * 0.01; body.transform.setPosition(0, 1.0 + bob, 0);
    neck.transform.setRotation(42 + Math.sin(t) * 5 * run, 0, 0); head.transform.setPosition(0, 0.78 + bob * 0.3, 1.12); tail.transform.setRotation(35 + 15 * run + Math.sin(t * 0.7) * 8, Math.sin(t * 0.5) * 10, 0);
    return bob; } };
}
/** ngựa có model riêng (ngua.glb, có clip Idle/Run/combo) */
function glbHorse(w, actor, def) {
  const res = w.res[def.glb]; if (!res) return null; const inst = res.instantiateSceneRoot(); actor.e.addChild(inst); const k = 1.15; inst.transform.setScale(k, k, k); inst.transform.setPosition(0, 0.9 * k, 0);
  const an = inst.getComponent(G.Animator) || inst.getComponentsIncludeChildren(G.Animator, [])[0]; let cur = ""; const play = (n) => { if (!an || cur === n) return; cur = n; try { an.crossFade(n, 0.2); } catch { an.play(n); } };
  for (const c of res.animations || []) { const st = an?.findAnimatorState(c.name); if (st) st.wrapMode = /Idle|Walk|Run/.test(c.name) ? G.WrapMode.Loop : G.WrapMode.Once; } play("Idle");
  return { e: inst, seatY: 1.3, update(dt, moving) { play(moving ? "Run" : "Idle"); return 0; }, rear() { cur = ""; play("Combo5_CuongNo"); setTimeout(() => (cur = ""), 1800); } };
}
/** cho actor cưỡi ngựa: đặt người lên yên (chân lẫn vào thân ngựa), đổi run/walk → idle; trả về hàm gọi mỗi tick */
export function mountActor(w, actor, def) {
  const H = (def.glb && glbHorse(w, actor, def)) || buildHorse(w.engine, actor.e, def), m = actor.model; actor.horse = H; actor.h += 0.75;
  const orig = actor.play.bind(actor); actor.play = (k, o) => orig(k === "run" || k === "walk" ? "idle" : k, o);
  let px = actor.x, pz = actor.z, mv = 0;
  return (dt) => { const d = Math.hypot(actor.x - px, actor.z - pz); px = actor.x; pz = actor.z; mv = d > 0.002 ? 0.25 : mv - dt;
    const bob = H.update(dt, mv > 0); m.transform.setPosition(0, (def.glb ? 0.78 : 0.6) + bob, 0); };
}
