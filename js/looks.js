// Ngoại hình riêng cho từng đệ tử: gắn phụ kiện bằng khối cơ bản lên xương đầu (tóc dài, trâm, nón lá, kim quan, khăn, râu, băng đô)
// để 43 đệ tử dùng chung 5 model vẫn nhìn khác nhau.
import * as G from "@galacean/engine";
const FEMALE = (pin, hair = "#0c0709") => ({ hair: "long", hairC: hair, pin });
export const LOOKS = {
  dietuyet: { khan: "#8a8a8a" }, chichiNhuoc: FEMALE("#ff4a8a"), kyhieuphu: FEMALE("#7ad8ff"), detungami: FEMALE("#ffd66a"), hoangdung: FEMALE("#ffe14a"),
  doanhdoanh: FEMALE("#c8200e"), lamphuong: FEMALE("#3ae8a0", "#1a1a3a"), lythuthuy: FEMALE("#c46cff"), lientinh: FEMALE("#ffffff"), achau: FEMALE("#ff9a3a"),
  tieulongnu: FEMALE("#e8f0ff", "#2a1a1a"), vuongnguyen: FEMALE("#9affd0"), trieuman: FEMALE("#ff3a3a"), lymacsau: FEMALE("#b81a5a"), dongphuong: FEMALE("#ff2a2a", "#0a0a0a"),
  kieuphong: { band: "#2a1a0a" }, hongthat: { non: "#d8b86a", beard: "#d8d0c0" }, khatcai: { non: "#b89a5a" }, quachtinh: { band: "#6a3a1a" }, duongqua: { hair: "long", hairC: "#1a1014" },
  thachphathien: { khan: "#3a5a8a" }, nhamnga: { kimquan: "#d8a02a", beard: "#1a1010" }, giaodo: { khan: "#1a1a1a" }, thietchien: { band: "#c8200e" },
  taton: { hair: "long", hairC: "#f0e8d0", beard: "#f0e8d0" }, mdphuc: { kimquan: "#e8e0a0" }, duongtieu: { khan: "#202020", beard: "#202020" }, hathiet: { band: "#2a8a3a" },
  dongtu: { kimquan: "#3ad86a" }, aduongphong: { khan: "#e8e8e0", beard: "#c8c0b0" }, totinhha: { beard: "#e8e8e8" }, tieudaode: { khan: "#3a7ad0" },
  docobai: { hair: "long", hairC: "#e8e8e8", beard: "#e8e8e8" }, hoangduocsu: { kimquan: "#3ad8c8", beard: "#1a1010" }, doandu: { kimquan: "#7ae8a0" },
  tamphong: { kimquan: "#c8c8c8", beard: "#f4f4f4" }, phuongchan: { beard: "#f4f4f4" }, thietchien2: {}
};
const hexA = (h) => { const n = parseInt(h.slice(1, 7), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, 1]; };
const meshCache = new WeakMap();
function M(E) { let c = meshCache.get(E); if (!c) { c = { sph: G.PrimitiveMesh.createSphere(E, 0.5, 14), cone: G.PrimitiveMesh.createCone(E, 0.5, 1, 18), cyl: G.PrimitiveMesh.createCylinder(E, 0.5, 0.5, 1, 18), cap: G.PrimitiveMesh.createCapsule(E, 0.5, 1, 12), tor: G.PrimitiveMesh.createTorus(E, 0.5, 0.06, 10, 28) }; meshCache.set(E, c); } return c; }
function findBone(e, name) { if (e.name === name) return e; for (const c of e.children) { const r = findBone(c, name); if (r) return r; } return null; }
/** gắn ngoại hình cho actor (sau attachModel). Trả về entity phụ kiện hoặc null */
export function applyLook(actor, id) {
  let L = LOOKS[id];
  if (!L) { // v1.2: đệ tử phái mới chưa có ngoại hình riêng — suy ra phụ kiện cố định theo id để vẫn khác nhau
    let hsh = 0; for (const ch of String(id)) hsh = (hsh * 31 + ch.charCodeAt(0)) >>> 0;
    const cols = ["#c83a1a", "#2a6ac8", "#2a9a5a", "#c8a02a", "#7a3ac8", "#1a9ab0", "#d04a8a", "#5a6a7a"];
    const c = cols[hsh % cols.length];
    L = [{ band: c }, { kimquan: c }, { band: c }, { band: c, beard: "#2a2018" }, { hair: "long", hairC: "#14100e", pin: c }][hsh % 5];
  } const root = (actor._lookRoot ||= actor.model); if (!root || typeof root === "string") return null; const E = actor.w.engine, mesh = M(E);
  const bone = findBone(root, "mixamorig:Head"); if (!bone) return null;
  if (!actor._lookReady) { actor._lookReady = 1; const go = () => { if (!actor.gone) applyLook(actor, id); }; actor.w.after ? actor.w.after(0.08, go) : setTimeout(go, 120); return null; }
  const ls = bone.transform.lossyWorldScale, by = bone.transform.worldPosition.y - actor.e.transform.worldPosition.y;
  const Lh = Math.max(0.25, actor.h - by) * 0.92; // chiều cao phần đầu phía trên xương đầu
  const hd = bone.createChild("Look"); hd.transform.setScale(1 / ls.x, 1 / ls.y, 1 / ls.z);
  const mat = (c, r = 0.6, met = 0) => { const m = new G.PBRMaterial(E); m.baseColor.set(...hexA(c)); m.roughness = r; m.metallic = met; return m; };
  const part = (mesh, m, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) => { const e = hd.createChild("p"); const r = e.addComponent(G.MeshRenderer); r.mesh = mesh; r.setMaterial(m); r.castShadows = true;
    e.transform.setPosition(x * Lh, y * Lh, z * Lh); e.transform.setRotation(rx, ry, rz); e.transform.setScale(sx * Lh, sy * Lh, sz * Lh); return e; };
  if (L.hair === "long") { const m = mat(L.hairC, 0.95); part(mesh.cap, m, 0, -0.12, -0.4, 0.62, 0.58, 0.2, -6); part(mesh.sph, m, 0, 0.9, -0.2, 0.4, 0.34, 0.4); }
  if (L.pin) { const m = mat(L.pin, 0.3, 0.2); part(mesh.sph, m, 0.3, 0.86, -0.18, 0.16, 0.16, 0.16); part(mesh.cyl, mat("#e8c84a", 0.3, 0.6), -0.18, 0.98, -0.2, 0.04, 0.5, 0.04, 0, 0, 70); }
  if (L.non) { const m = mat(L.non, 0.85); part(mesh.cone, m, 0, 1.05, 0, 1.9, 0.5, 1.9); part(mesh.cyl, mat("#6a4a1a"), 0, 0.82, 0, 0.95, 0.08, 0.95); }
  if (L.kimquan) { const m = mat(L.kimquan, 0.25, 0.7); part(mesh.cyl, m, 0, 0.9, -0.1, 0.34, 0.2, 0.26); part(mesh.sph, mat("#c8200e", 0.3), 0, 0.96, 0.04, 0.1, 0.1, 0.1); part(mesh.cyl, m, 0, 0.95, -0.1, 0.05, 0.05, 0.7, 90); }
  if (L.khan) { const m = mat(L.khan, 0.8); part(mesh.sph, m, 0, 0.78, -0.06, 1.05, 0.62, 1.05); part(mesh.cap, m, 0, 0.45, -0.5, 0.18, 0.5, 0.1, 15); }
  if (L.band) { const m = mat(L.band, 0.7); part(mesh.tor, m, 0, 0.62, 0, 1.06, 1.06, 1.06, 90); part(mesh.cap, m, 0.1, 0.4, -0.52, 0.12, 0.45, 0.06, 20, 0, 12); part(mesh.cap, m, -0.1, 0.38, -0.52, 0.12, 0.42, 0.06, 20, 0, -12); }
  if (L.beard) { const m = mat(L.beard, 0.9); part(mesh.cone, m, 0, -0.12, 0.36, 0.5, 0.6, 0.36, 180 + 20); }
  actor.look = hd; return hd;
}
