// Thần thú (pet): dựng bằng khối cơ bản có động tác (vỗ cánh, vẫy đuôi, nhún), theo chưởng môn trong thành,
// đứng góc dưới sân đấu và tự tung kỹ năng mỗi vài giây (giống các linh thú hai góc màn hình trong video livestream).
import * as G from "@galacean/engine";
import { PET_MAX_LV, petLvMul, petEvo, petExpNeed, petExpToMax, petFeedPlan, petGainExp, PET_EVO } from "./data.js";
export { PET_MAX_LV, petLvMul, petEvo, petExpNeed, petExpToMax, petFeedPlan, petGainExp, PET_EVO };
export const PETS = [
  { id: "bachhac", name: "Bạch Hạc Tiên", kind: "bird", c1: "#f4f4f0", c2: "#1a1a1a", c3: "#e8200e", crane: true, skill: "Tiên Hạc Hồi Xuân", sk: "heal", buff: { hp: 0.04 }, color: "#7affa0", price: ["gold", 80000], desc: "Tiên hạc núi Côn Lôn, mỗi lần vỗ cánh hồi sinh lực cho cả đội." },
  { id: "hoaho", name: "Hỏa Hồ Ly", kind: "fox", c1: "#e84e12", c2: "#ffe0c0", c3: "#ff9a1a", skill: "Hồ Hỏa Liệt Diễm", sk: "fire", buff: { atk: 0.04 }, color: "#ff7a2a", price: ["ingot", 300], desc: "Hồ ly ba đuôi, phun lửa thiêu ba kẻ địch." },
  { id: "huyenquy", name: "Huyền Vũ Quy", kind: "turtle", c1: "#3a7a4a", c2: "#c8b06a", c3: "#6ae8c8", skill: "Huyền Vũ Thuẫn", sk: "shield", buff: { def: 0.06 }, color: "#5ae8c8", price: ["ingot", 300], desc: "Rùa thần phương Bắc, dựng khiên tăng phòng thủ cho cả đội." },
  { id: "loiung", name: "Lôi Ưng", kind: "bird", c1: "#4a5ac8", c2: "#e8e8ff", c3: "#ffe14a", skill: "Lôi Đình Kích", sk: "bolt", buff: { atk: 0.03, crit: 0.03 }, color: "#8ab8ff", price: ["ingot", 500], desc: "Chim ưng gọi sét, đánh choáng kẻ địch mạnh nhất." },
  { id: "thanhlong", name: "Thanh Long", kind: "dragon", c1: "#1a9a6a", c2: "#ffe9a0", c3: "#2ae8b0", skill: "Thanh Long Xuất Hải", sk: "nova", buff: { atk: 0.05, crit: 0.03 }, color: "#2ae8b0", price: ["ingot", 800], desc: "Rồng xanh phương Đông, quẫy đuôi chấn động toàn bộ kẻ địch." },
  { id: "chutuoc", name: "Chu Tước", kind: "bird", c1: "#e83a1a", c2: "#ff9a2a", c3: "#ffe14a", skill: "Chu Tước Phần Thiên", sk: "fire", buff: { atk: 0.06 }, color: "#ff6a2a", price: ["ingot", 650], desc: "Phượng hoàng lửa phương Nam, phun lửa thiêu ba kẻ địch." },
  { id: "kylan", name: "Hỏa Kỳ Lân", kind: "glb", glb: "ngua", scale: 0.62, tint: [1.25, 1.0, 0.55], skill: "Kỳ Lân Giáng Thế", sk: "nova", buff: { atk: 0.06, hp: 0.06 }, color: "#ffb03a", price: ["vip", 3], desc: "Thần thú mang lửa, dẫm đất gây sát thương toàn bộ kẻ địch." },
  /* v1.9: 6 thần thú mới (tổng 13), dùng kind dựng hình sẵn có, không thêm model/tải nặng */
  { id: "bachho", name: "Bạch Hổ", kind: "fox", c1: "#f2f2ea", c2: "#2a2a33", c3: "#ffb03a", skill: "Bạch Hổ Khiếu Thiên", sk: "nova", buff: { atk: 0.05, def: 0.04 }, color: "#e8e8d8", price: ["gold", 600000], desc: "Thánh thú phương Tây, gầm một tiếng chấn động toàn bộ kẻ địch." },
  { id: "thachquy", name: "Thạch Quy", kind: "turtle", c1: "#6a6a72", c2: "#a89a7a", c3: "#ffd66a", skill: "Thạch Quy Trấn Sơn", sk: "shield", buff: { def: 0.08, hp: 0.02 }, color: "#b8b0a0", price: ["gold", 450000], desc: "Rùa đá ngàn năm, mai cứng như thành đồng dựng khiên cho cả đội." },
  { id: "kimphuong", name: "Kim Phượng Hoàng", kind: "bird", c1: "#ffb03a", c2: "#ff6ad0", c3: "#ffe14a", skill: "Phượng Vũ Hồi Sinh", sk: "heal", buff: { hp: 0.05, crit: 0.02 }, color: "#ffd66a", price: ["ingot", 900], desc: "Phượng hoàng vàng, mỗi lần vỗ cánh hồi sinh lực cho cả đội." },
  { id: "banglong", name: "Băng Long", kind: "dragon", c1: "#4a9ae8", c2: "#e8f6ff", c3: "#8ae8ff", skill: "Băng Long Phá Thiên", sk: "bolt", buff: { atk: 0.05, hp: 0.03 }, color: "#8ae8ff", price: ["ingot", 1000], desc: "Rồng băng phương Bắc, gọi sét băng đánh choáng kẻ địch mạnh nhất." },
  { id: "thienmabach", name: "Thiên Mã", kind: "glb", glb: "ngua", scale: 0.66, tint: [1.15, 1.15, 1.3], skill: "Thiên Mã Hộ Thể", sk: "shield", buff: { hp: 0.05, def: 0.03 }, color: "#c8e8ff", price: ["gold", 900000], desc: "Ngựa trời trắng xanh, hí vang dựng khiên tăng phòng thủ cho cả đội." },
  { id: "haclong", name: "Hắc Long", kind: "dragon", c1: "#2a2438", c2: "#6a5a8a", c3: "#c46cff", skill: "Hắc Long Diệt Thế", sk: "nova", buff: { atk: 0.07, crit: 0.02 }, color: "#c46cff", price: ["vip", 5], desc: "Rồng đen vực sâu, quẫy đuôi chấn động toàn bộ kẻ địch." }
];
export const PET = Object.fromEntries(PETS.map((p) => [p.id, p]));
const hexA = (h, k = 1) => { if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3];
  const n = parseInt(h.slice(1, 7), 16), g = (v) => Math.pow(v / 255, 2.2) * k; // sRGB -> tuyen tinh, tranh mau bi rua nhat
  return [g(n >> 16), g((n >> 8) & 255), g(n & 255), 1]; };

/** dựng thần thú dưới entity cha; trả về {e, update(dt, moving), act()} — act() là động tác tung kỹ năng */
export function buildPet(w, parent, def, lv = 1) { const evo = petEvo(lv);
  const E = w.engine, root = parent.createChild("Pet:" + def.id), body = root.createChild("b");
  const mat = (c, r = 0.6, em) => { const m = new G.PBRMaterial(E); m.baseColor.set(...hexA(c)); m.roughness = r; m.metallic = 0; if (em) { m.emissiveColor.set(...hexA(em, 0.6)); } return m; };
  const M = { sph: G.PrimitiveMesh.createSphere(E, 0.5, 14), cone: G.PrimitiveMesh.createCone(E, 0.5, 1, 14), cyl: G.PrimitiveMesh.createCylinder(E, 0.5, 0.5, 1, 10), cap: G.PrimitiveMesh.createCapsule(E, 0.5, 1, 10), box: G.PrimitiveMesh.createCuboid(E, 1, 1, 1) };
  const part = (p, mesh, m, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) => { const e = p.createChild("p"); const r = e.addComponent(G.MeshRenderer); r.mesh = M[mesh]; r.setMaterial(m); r.castShadows = !!w.q?.shadow;
    e.transform.setPosition(x, y, z); e.transform.setRotation(rx, ry, rz); e.transform.setScale(sx, sy, sz); return e; };
  let t = Math.random() * 6, act = 0, upd;
  if (def.kind === "bird") { const c1 = mat(def.c1), c2 = mat(def.c2), c3 = mat(def.c3, 0.4, def.c3), cr = !!def.crane;
    part(body, "sph", c1, 0, 0, 0, 0.5, 0.45, 0.8); part(body, "cone", c2, 0, 0.02, -0.5, 0.28, 0.4, 0.1, -95);
    const neck = body.createChild("n"); neck.transform.setPosition(0, 0.12, 0.3); part(neck, "cap", c1, 0, cr ? 0.35 : 0.12, 0.05, 0.13, cr ? 0.55 : 0.2, 0.13, 15);
    const head = neck.createChild("h"); head.transform.setPosition(0, cr ? 0.72 : 0.32, 0.14); part(head, "sph", c1, 0, 0, 0, 0.24, 0.22, 0.28); part(head, "cone", c3, 0, -0.02, 0.26, 0.07, cr ? 0.42 : 0.2, 0.07, 90);
    part(head, "sph", c3, 0, 0.11, -0.02, 0.1, 0.06, 0.12); part(head, "sph", mat("#000"), 0.1, 0.04, 0.07, 0.04, 0.04, 0.04); part(head, "sph", mat("#000"), -0.1, 0.04, 0.07, 0.04, 0.04, 0.04);
    const wings = [1, -1].map((sd) => { const wg = body.createChild("w"); wg.transform.setPosition(0.22 * sd, 0.1, 0.02); part(wg, "sph", c1, 0.42 * sd, 0, -0.05, 0.85, 0.07, 0.5); part(wg, "sph", c2, 0.7 * sd, -0.01, -0.12, 0.45, 0.05, 0.35); return wg; });
    const legs = [1, -1].map((sd) => part(root, "cyl", c3, 0.1 * sd, cr ? 0.35 : 0.22, 0.02, 0.03, cr ? 0.7 : 0.44, 0.03));
    body.transform.setPosition(0, cr ? 0.85 : 0.6, 0);
    upd = (dt, mv) => { const fly = mv || act > 0; const f = fly ? 9 : 2.2; t += dt * f; const flap = fly ? Math.sin(t) * 45 : Math.sin(t) * 6 + 8;
      wings[0].transform.setRotation(0, 0, flap); wings[1].transform.setRotation(0, 0, -flap); const hy = fly ? 0.5 + Math.sin(t * 0.5) * 0.1 : 0;
      body.transform.setPosition(0, (cr ? 0.85 : 0.6) + hy, 0); legs.forEach((l) => (l.isActive = !fly)); neck.transform.setRotation(Math.sin(t * 0.3) * 8, 0, 0); };
  } else if (def.kind === "fox") { const c1 = mat(def.c1, 0.8), c2 = mat(def.c2, 0.8), c3 = mat(def.c3, 0.4, def.c3);
    part(body, "cap", c1, 0, 0, 0, 0.36, 0.42, 0.36, 90); part(body, "sph", c2, 0, -0.06, 0.22, 0.3, 0.26, 0.3);
    const head = body.createChild("h"); head.transform.setPosition(0, 0.22, 0.42); part(head, "sph", c1, 0, 0, 0, 0.34, 0.3, 0.32); part(head, "cone", c2, 0, -0.04, 0.2, 0.14, 0.22, 0.14, 90);
    part(head, "sph", mat("#1a0a0a"), 0, -0.04, 0.32, 0.05, 0.05, 0.05); [1, -1].forEach((sd) => { part(head, "cone", c1, 0.11 * sd, 0.2, -0.02, 0.1, 0.2, 0.08, 0, 0, -12 * sd); part(head, "sph", mat("#000"), 0.09 * sd, 0.05, 0.13, 0.05, 0.05, 0.05); });
    const tails = [-1, 0, 1].map((k) => { const tl = body.createChild("t"); tl.transform.setPosition(0.06 * k, 0.06, -0.32); part(tl, "cap", c1, 0, 0.26, -0.1, 0.13, 0.32, 0.13, -40); part(tl, "sph", c3, 0, 0.5, -0.3, 0.12, 0.12, 0.12); return tl; });
    const legs = [[0.12, 0.2], [-0.12, 0.2], [0.12, -0.2], [-0.12, -0.2]].map(([x, z]) => { const h = root.createChild("l"); h.transform.setPosition(x, 0.32, z); part(h, "cyl", c1, 0, -0.16, 0, 0.08, 0.32, 0.08); return h; });
    body.transform.setPosition(0, 0.42, 0);
    upd = (dt, mv) => { t += dt * (mv ? 12 : 3); tails.forEach((tl, i) => tl.transform.setRotation(Math.sin(t * 0.6 + i) * 12, Math.sin(t * 0.8 + i * 1.3) * 25 + (i - 1) * 25, 0));
      legs.forEach((l, i) => l.transform.setRotation(mv ? Math.sin(t + (i % 3 ? Math.PI : 0)) * 35 : 0, 0, 0)); body.transform.setPosition(0, 0.42 + (mv ? Math.abs(Math.sin(t)) * 0.05 : Math.sin(t * 0.5) * 0.01) + (act > 0 ? Math.sin(act * 8) * 0.15 : 0), 0); head.transform.setRotation(act > 0 ? -25 : Math.sin(t * 0.25) * 6, 0, 0); };
  } else if (def.kind === "turtle") { const c1 = mat(def.c1, 0.5), c2 = mat(def.c2, 0.8), c3 = mat(def.c3, 0.3, def.c3);
    part(body, "sph", c1, 0, 0.1, 0, 0.9, 0.5, 1.0); part(body, "cyl", c2, 0, -0.06, 0, 0.92, 0.08, 1.02); for (let i = 0; i < 5; i++) part(body, "sph", c3, Math.cos(i * 1.26) * 0.22, 0.33, Math.sin(i * 1.26) * 0.26, 0.16, 0.06, 0.16);
    const head = body.createChild("h"); head.transform.setPosition(0, 0.02, 0.55); part(head, "sph", c2, 0, 0, 0.08, 0.26, 0.24, 0.32); [1, -1].forEach((sd) => part(head, "sph", mat("#000"), 0.1 * sd, 0.06, 0.18, 0.05, 0.05, 0.05));
    const legs = [[0.38, 0.32], [-0.38, 0.32], [0.38, -0.32], [-0.38, -0.32]].map(([x, z]) => part(body, "sph", c2, x, -0.08, z, 0.26, 0.14, 0.2));
    body.transform.setPosition(0, 0.3, 0);
    upd = (dt, mv) => { t += dt * (mv ? 5 : 1.5); legs.forEach((l, i) => l.transform.setRotation(0, Math.sin(t + i) * (mv ? 30 : 6), 0)); head.transform.setPosition(0, 0.02 + (act > 0 ? 0.08 : 0), 0.55 + Math.sin(t * 0.5) * 0.04 + (act > 0 ? 0.1 : 0)); body.transform.setPosition(0, 0.3 + (act > 0 ? Math.abs(Math.sin(act * 6)) * 0.12 : 0), 0); };
  } else if (def.kind === "dragon") { const c1 = mat(def.c1, 0.45), c2 = mat(def.c2, 0.5), c3 = mat(def.c3, 0.3, def.c3);
    const segs = [];
    for (let i = 0; i < 7; i++) { const sg = body.createChild("seg"); sg.transform.setPosition(0, 0, 0.55 - i * 0.22);
      part(sg, "sph", c1, 0, 0, 0, 0.34 - i * 0.025, 0.3 - i * 0.02, 0.3);
      part(sg, "sph", c2, 0, -0.1, 0.02, 0.24 - i * 0.02, 0.16, 0.24);
      part(sg, "cone", c3, 0, 0.2, -0.04, 0.09, 0.22, 0.05, -25);
      segs.push(sg); }
    const head = body.createChild("h"); head.transform.setPosition(0, 0.12, 0.85);
    part(head, "sph", c1, 0, 0, 0, 0.36, 0.32, 0.42); part(head, "box", c1, 0, -0.06, 0.3, 0.24, 0.16, 0.3);
    [1, -1].forEach((sd) => { part(head, "cone", c2, 0.13 * sd, 0.24, -0.1, 0.07, 0.34, 0.07, -35, 0, -18 * sd);
      part(head, "sph", mat("#fff"), 0.14 * sd, 0.08, 0.16, 0.09, 0.09, 0.09); part(head, "sph", mat("#000"), 0.16 * sd, 0.08, 0.22, 0.045, 0.045, 0.045);
      part(head, "cap", c2, 0.2 * sd, -0.08, 0.42, 0.025, 0.3, 0.025, 65, 0, 40 * sd); });
    const legs = [[0.2, 0.35], [-0.2, 0.35], [0.18, -0.45], [-0.18, -0.45]].map(([x, z]) => { const h = root.createChild("l"); h.transform.setPosition(x, 0.42, z);
      part(h, "cyl", c1, 0, -0.18, 0, 0.1, 0.36, 0.1); part(h, "sph", c2, 0, -0.38, 0.05, 0.13, 0.08, 0.16); return h; });
    const tail = body.createChild("tail"); tail.transform.setPosition(0, 0.05, -0.95); part(tail, "cone", c3, 0, 0.12, -0.18, 0.16, 0.5, 0.06, -70);
    body.transform.setPosition(0, 0.55, 0);
    upd = (dt, mv) => { t += dt * (mv ? 7 : 2.4);
      segs.forEach((sg, i) => sg.transform.setPosition(Math.sin(t - i * 0.75) * 0.09 * (mv ? 1.6 : 1), Math.sin(t * 0.8 - i * 0.6) * 0.035, 0.55 - i * 0.22));
      head.transform.setPosition(Math.sin(t + 0.6) * 0.07, 0.12 + (act > 0 ? 0.22 : Math.sin(t * 0.5) * 0.03), 0.85);
      head.transform.setRotation(act > 0 ? -22 : 0, Math.sin(t * 0.4) * 10, 0);
      legs.forEach((l, i) => l.transform.setRotation(mv ? Math.sin(t + (i % 2 ? Math.PI : 0)) * 30 : 0, 0, 0));
      tail.transform.setRotation(0, Math.sin(t - 4) * 28, 0);
      body.transform.setPosition(0, 0.55 + Math.sin(t * 0.7) * 0.05 + (act > 0 ? Math.abs(Math.sin(act * 5)) * 0.16 : 0), 0); };
  } else if (def.kind === "glb" && w.res[def.glb]) { const inst = w.res[def.glb].instantiateSceneRoot(); body.addChild(inst); const k = def.scale || 0.6; inst.transform.setScale(k, k, k); inst.transform.setPosition(0, 0.9 * k, 0);
    for (const r of inst.getComponentsIncludeChildren(G.MeshRenderer, []).concat(inst.getComponentsIncludeChildren(G.SkinnedMeshRenderer, []))) for (let i = 0; i < r.getMaterials().length; i++) { const m = r.getMaterials()[i].clone(); if (m.baseColor) m.baseColor.set(m.baseColor.r * def.tint[0], m.baseColor.g * def.tint[1], m.baseColor.b * def.tint[2], 1); if (m.emissiveColor) m.emissiveColor.set(0.25, 0.12, 0, 1); r.setMaterial(i, m); }
    const an = inst.getComponentsIncludeChildren(G.Animator, [])[0]; let cur = ""; const play = (n) => { if (!an || cur === n) return; cur = n; try { an.crossFade(n, 0.2); } catch { an.play(n); } };
    for (const c of w.res[def.glb].animations || []) { const st = an?.findAnimatorState(c.name); if (st) st.wrapMode = /Idle|Walk|Run/.test(c.name) ? G.WrapMode.Loop : G.WrapMode.Once; }
    upd = (dt, mv) => { if (act > 0) play("Combo5_CuongNo"); else play(mv ? "Run" : "Idle"); };
  } else upd = () => {};
  // vòng sáng dưới chân; v1.9 tiến hóa: thêm vòng hào quang theo mốc 50/100/150/200 (màu riêng, to dần, hạt sáng bay quanh) + thân to dần
  const ring = part(root, "cyl", mat(def.color || "#fff", 0.2, def.color || "#fff"), 0, 0.01, 0, 0.9, 0.01, 0.9); ring.getComponent(G.MeshRenderer).castShadows = false;
  const rings = [], orbs = [];
  if (evo.tier > 0) { const em = mat(evo.color, 0.15, evo.color);
    for (let i = 0; i < evo.tier; i++) { const r = root.createChild("evoRing"), rr = r.addComponent(G.MeshRenderer);
      rr.mesh = G.PrimitiveMesh.createTorus(E, 0.52 + i * 0.11, 0.022, 24, 8); rr.setMaterial(em); rr.castShadows = false;
      r.transform.setPosition(0, 0.04 + i * 0.05, 0); r.transform.setRotation(90, 0, 0); rings.push(r); }
    for (let i = 0; i < evo.tier + 2; i++) { const o = part(root, "sph", em, 0, 0.8, 0, 0.09, 0.09, 0.09); o.getComponent(G.MeshRenderer).castShadows = false; orbs.push(o); }
    const ks = 1 + evo.tier * 0.04; body.transform.setScale(ks, ks, ks); }
  return { e: root, def, evo, update(dt, mv) { act = Math.max(0, act - dt); upd(dt, mv); const now = performance.now() / 300, s = 0.9 + Math.sin(now) * 0.06; ring.transform.setScale(s, 0.01, s);
      rings.forEach((r, i) => { const rs = 1 + Math.sin(now * 1.4 + i) * 0.05; r.transform.setScale(rs, rs, 1); });
      orbs.forEach((o, i) => { const a = now * 0.9 + i * 6.283 / orbs.length; o.transform.setPosition(Math.cos(a) * 0.62, 0.75 + Math.sin(now * 2 + i * 1.7) * 0.16, Math.sin(a) * 0.62); }); },
    act() { act = 1.2; } };
}

/** cho pet đi theo actor (thành chính) */
export function petFollow(w, actor, def, lv = 1) {
  const holder = w.scene.getRootEntity().createChild("PetHolder"); const P = buildPet(w, holder, def, lv); let x = actor.x - 1, z = actor.z - 1, yaw = 0;
  holder.transform.setPosition(x, actor.y || 0, z);
  return (dt) => { const tx = actor.x - Math.sin(actor.e.transform.rotation.y / 57.3) * 1.3 + 0.8, tz = actor.z - Math.cos(actor.e.transform.rotation.y / 57.3) * 1.3; const d = Math.hypot(tx - x, tz - z), mv = d > 0.25;
    if (mv) { const k = Math.min(1, dt * 4); x += (tx - x) * k; z += (tz - z) * k; yaw = Math.atan2(tx - x, tz - z) * 57.3; } holder.transform.setPosition(x, actor.y || 0, z); holder.transform.setRotation(0, yaw, 0); P.update(dt, mv); };
}
