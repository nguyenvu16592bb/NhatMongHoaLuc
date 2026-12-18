// Thần thú (pet): dựng bằng khối cơ bản có động tác (vỗ cánh, vẫy đuôi, nhún), theo chưởng môn trong thành,
// đứng góc dưới sân đấu và tự tung kỹ năng mỗi vài giây (giống các linh thú hai góc màn hình trong video livestream).
import * as G from "@galacean/engine";
export const PETS = [
  { id: "bachhac", name: "Bạch Hạc Tiên", kind: "bird", c1: "#f4f4f0", c2: "#1a1a1a", c3: "#e8200e", crane: true, skill: "Tiên Hạc Hồi Xuân", sk: "heal", buff: { hp: 0.04 }, color: "#7affa0", price: ["gold", 80000], desc: "Tiên hạc núi Côn Lôn, mỗi lần vỗ cánh hồi sinh lực cho cả đội." },
  { id: "hoaho", name: "Hỏa Hồ Ly", kind: "fox", c1: "#f07a2a", c2: "#fff0e0", c3: "#ffd23a", skill: "Hồ Hỏa Liệt Diễm", sk: "fire", buff: { atk: 0.04 }, color: "#ff7a2a", price: ["ingot", 300], desc: "Hồ ly ba đuôi, phun lửa thiêu ba kẻ địch." },
  { id: "huyenquy", name: "Huyền Vũ Quy", kind: "turtle", c1: "#3a7a4a", c2: "#c8b06a", c3: "#6ae8c8", skill: "Huyền Vũ Thuẫn", sk: "shield", buff: { def: 0.06 }, color: "#5ae8c8", price: ["ingot", 300], desc: "Rùa thần phương Bắc, dựng khiên tăng phòng thủ cho cả đội." },
  { id: "loiung", name: "Lôi Ưng", kind: "bird", c1: "#4a5ac8", c2: "#e8e8ff", c3: "#ffe14a", skill: "Lôi Đình Kích", sk: "bolt", buff: { atk: 0.03, crit: 0.03 }, color: "#8ab8ff", price: ["ingot", 500], desc: "Chim ưng gọi sét, đánh choáng kẻ địch mạnh nhất." },
  { id: "kylan", name: "Hỏa Kỳ Lân", kind: "glb", glb: "ngua", scale: 0.62, tint: [1.25, 1.0, 0.55], skill: "Kỳ Lân Giáng Thế", sk: "nova", buff: { atk: 0.06, hp: 0.06 }, color: "#ffb03a", price: ["vip", 3], desc: "Thần thú mang lửa, dẫm đất gây sát thương toàn bộ kẻ địch." }
];
export const PET = Object.fromEntries(PETS.map((p) => [p.id, p]));
export const petLvMul = (lv = 1) => 1 + 0.08 * (lv - 1);
const hexA = (h, k = 1) => { const n = parseInt(h.slice(1, 7), 16); return [((n >> 16) / 255) * k, (((n >> 8) & 255) / 255) * k, ((n & 255) / 255) * k, 1]; };

/** dựng thần thú dưới entity cha; trả về {e, update(dt, moving), act()} — act() là động tác tung kỹ năng */
export function buildPet(w, parent, def) {
  const E = w.engine, root = parent.createChild("Pet:" + def.id), body = root.createChild("b");
  const mat = (c, r = 0.6, em) => { const m = new G.PBRMaterial(E); m.baseColor.set(...hexA(c)); m.roughness = r; m.metallic = 0; if (em) { m.emissiveColor.set(...hexA(em, 0.6)); } return m; };
  const M = { sph: G.PrimitiveMesh.createSphere(E, 0.5, 14), cone: G.PrimitiveMesh.createCone(E, 0.5, 1, 14), cyl: G.PrimitiveMesh.createCylinder(E, 0.5, 0.5, 1, 10), cap: G.PrimitiveMesh.createCapsule(E, 0.5, 1, 10), box: G.PrimitiveMesh.createCuboid(E, 1, 1, 1) };
  const part = (p, mesh, m, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) => { const e = p.createChild("p"); const r = e.addComponent(G.MeshRenderer); r.mesh = M[mesh]; r.setMaterial(m); r.castShadows = true;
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
  } else if (def.kind === "glb" && w.res[def.glb]) { const inst = w.res[def.glb].instantiateSceneRoot(); body.addChild(inst); const k = def.scale || 0.6; inst.transform.setScale(k, k, k); inst.transform.setPosition(0, 0.9 * k, 0);
    for (const r of inst.getComponentsIncludeChildren(G.MeshRenderer, []).concat(inst.getComponentsIncludeChildren(G.SkinnedMeshRenderer, []))) for (let i = 0; i < r.getMaterials().length; i++) { const m = r.getMaterials()[i].clone(); if (m.baseColor) m.baseColor.set(m.baseColor.r * def.tint[0], m.baseColor.g * def.tint[1], m.baseColor.b * def.tint[2], 1); if (m.emissiveColor) m.emissiveColor.set(0.25, 0.12, 0, 1); r.setMaterial(i, m); }
    const an = inst.getComponentsIncludeChildren(G.Animator, [])[0]; let cur = ""; const play = (n) => { if (!an || cur === n) return; cur = n; try { an.crossFade(n, 0.2); } catch { an.play(n); } };
    for (const c of w.res[def.glb].animations || []) { const st = an?.findAnimatorState(c.name); if (st) st.wrapMode = /Idle|Walk|Run/.test(c.name) ? G.WrapMode.Loop : G.WrapMode.Once; }
    upd = (dt, mv) => { if (act > 0) play("Combo5_CuongNo"); else play(mv ? "Run" : "Idle"); };
  } else upd = () => {};
  // vòng sáng dưới chân
  const ring = part(root, "cyl", mat(def.color || "#fff", 0.2, def.color || "#fff"), 0, 0.01, 0, 0.9, 0.01, 0.9); ring.getComponent(G.MeshRenderer).castShadows = false;
  return { e: root, def, update(dt, mv) { act = Math.max(0, act - dt); upd(dt, mv); const s = 0.9 + Math.sin(performance.now() / 300) * 0.06; ring.transform.setScale(s, 0.01, s); }, act() { act = 1.2; } };
}

/** cho pet đi theo actor (thành chính) */
export function petFollow(w, actor, def) {
  const holder = w.scene.getRootEntity().createChild("PetHolder"); const P = buildPet(w, holder, def); let x = actor.x - 1, z = actor.z - 1, yaw = 0;
  holder.transform.setPosition(x, actor.y || 0, z);
  return (dt) => { const tx = actor.x - Math.sin(actor.e.transform.rotation.y / 57.3) * 1.3 + 0.8, tz = actor.z - Math.cos(actor.e.transform.rotation.y / 57.3) * 1.3; const d = Math.hypot(tx - x, tz - z), mv = d > 0.25;
    if (mv) { const k = Math.min(1, dt * 4); x += (tx - x) * k; z += (tz - z) * k; yaw = Math.atan2(tx - x, tz - z) * 57.3; } holder.transform.setPosition(x, actor.y || 0, z); holder.transform.setRotation(0, yaw, 0); P.update(dt, mv); };
}
