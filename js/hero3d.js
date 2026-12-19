// Khung xem đệ tử 3D (nền trong suốt) dùng chung: Thông tin môn phái, Thông tin đệ tử.
import { World } from "./world.js";
import { HERO } from "./data.js";
export async function heroViewer(canvas, overlay, dist = 6.8) {
  const w = await World.create({ canvas, overlay, shadow: false, dpr: 1.25, alpha: true }); w.scene.background.solidColor.set(0, 0, 0, 0); // v2.3.2 trong suốt: không mảng màu trống che nền, nhân vật hiện trên nền trang w.scene.fogMode = 0;
  w.camFocus = { x: 0, z: 0, y: 0.15 }; Object.assign(w.view, { dist, pitch: 8, yaw: 0 }); w.cam.fieldOfView = 32; w.sunFollow = false; w._treeFade = () => {};
  const { Vector3 } = await import("@galacean/engine"); w.sunE.transform.setPosition(3, 6, 8); w.sunE.transform.lookAt(new Vector3(0, 1, 0)); w.scene.ambientLight.diffuseIntensity = 1;
  // v1.8.1 căn khung theo chiều cao canvas thật: nhân vật cao ~82% khung, tâm hơi trên giữa
  // (chân không chạm mép dưới/tên, đầu không chạm mép trên) ở mọi kích thước màn hình.
  const fit = () => { const H = w.cv.clientHeight, W = w.cv.clientWidth; if (!H || !W) return;
    const frac = Math.min(0.78, W / (0.85 * H)), d = Math.max(4.6, Math.min(9, 2.1 / (2 * Math.tan(16 * Math.PI / 180) * frac)));
    w.view.dist = d; const k = 0.73 * H / (2 * d * Math.tan(16 * Math.PI / 180));
    w.camFocus = { x: 0, z: 0, y: 0.05 + (0.46 - 0.5) * H / k }; };
  fit(); if (window.ResizeObserver) new ResizeObserver(fit).observe(w.cv);
  let actor = null, spin = 0; w.on("tick", (dt) => { if (actor) { spin += dt * 0.6; actor.face(Math.sin(spin) * 0.22, true); } }); w.run();
  return { w, async show(id) { const h = HERO[id]; if (!w.res[h.model]) await w.loadModels([h.model]); actor?.destroy(); w.actors = []; actor = w.spawn(h.model, { team: "n", hid: id, name: "", h: 2.1, x: 0, z: 0, maxHp: 1, tint: h.tint }); actor.ui?.remove(); actor.ui = null; fit(); } };
}
