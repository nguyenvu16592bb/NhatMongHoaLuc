// v2.2.3 Module thành chính theo vùng: chia renderer bản đồ vào lưới ô 12x12m.
// Chỉ module trong (tầm nhìn + đệm) mới bật; module xa tắt hẳn, bật/tắt qua hàng đợi
// vài module mỗi khung để qua khu mới không khựng. Dùng chung geometry/material của
// GLB (không clone thêm). Vật AABB trải quá rộng (địa hình/nước/tường/hàng rào/đạo cụ
// rải khắp map) luôn hiện như cũ. LOD cây: xa hơn lodTreeDist ẩn lớp lá phụ leaves_dark.
export class CityModules {
  constructor(items, cell = 12) {
    this.cell = cell;
    this.items = items;
    this.modules = new Map();
    this.queueOn = [];
    this.queueOff = [];
    this.viewDist = 28; this.pad = 4; this.perFrame = 3; this.lodTreeDist = 15; this.shadowOn = false;
    this.acc = 9; this.lastX = 1e9; this.lastZ = 1e9; this.stamp = 0;
    this.enabledCount = 0; this.drawEst = 0; this.casters = 0; this.alwaysCount = 0;
    for (const it of items) {
      it.on = false; it.mods = []; it.modOn = 0; it.want = false; it.lodOff = false; it._stamp = 0;
      it.mats = Math.max(1, it.r.getMaterials().length);
      const spanX = Math.floor(it.maxX / cell) - Math.floor(it.minX / cell) + 1;
      const spanZ = Math.floor(it.maxZ / cell) - Math.floor(it.minZ / cell) + 1;
      if (it.always || spanX * spanZ > 16) { // trải khắp map: luôn hiện, không vào module
        it.always = true; this.alwaysCount++;
        this._setOn(it, true);
        continue;
      }
      this._setOn(it, false);
      for (let gx = Math.floor(it.minX / cell); gx <= Math.floor(it.maxX / cell); gx++)
        for (let gz = Math.floor(it.minZ / cell); gz <= Math.floor(it.maxZ / cell); gz++) {
          const key = gx + "," + gz;
          let m = this.modules.get(key);
          if (!m) {
            m = { key, gx, gz, x0: gx * cell, z0: gz * cell, x1: gx * cell + cell, z1: gz * cell + cell, items: [], state: "off", dist: 1e9 };
            this.modules.set(key, m);
          }
          m.items.push(it); it.mods.push(m);
        }
    }
    this.stats = {};
    this._stats();
  }
  setQuality(q, viewDist) {
    this.viewDist = viewDist || q.view || this.viewDist;
    this.pad = q.modPad ?? 4; this.perFrame = q.modPerFrame ?? 3;
    this.lodTreeDist = q.lodTreeDist ?? 15; this.shadowOn = !!q.shadow;
    this.acc = 9; // quét lại ngay khung tới (đổi mức/module radius/bóng/LOD)
    for (const it of this.items) if (it.on) it.r.castShadows = !!(it.cast && this.shadowOn);
  }
  _setOn(it, on) {
    if (it.on === on) { it.r.enabled = on; return; }
    it.on = on; it.r.enabled = on;
    it.r.castShadows = !!(on && it.cast && this.shadowOn);
    this.enabledCount += on ? 1 : -1;
    this.drawEst += on ? it.mats : -it.mats;
    if (it.cast) this.casters += on ? 1 : -1;
  }
  _refresh(it) { this._setOn(it, !it.treeHidden && (it.always || (it.modOn > 0 && it.want && !it.lodOff))); }
  _modDist(m, px, pz) {
    const dx = px < m.x0 ? m.x0 - px : px > m.x1 ? px - m.x1 : 0;
    const dz = pz < m.z0 ? m.z0 - pz : pz > m.z1 ? pz - m.z1 : 0;
    return Math.hypot(dx, dz);
  }
  _enableModule(m) {
    if (m.state === "on") return;
    m.state = "on";
    for (const it of m.items) { it.modOn++; this._refresh(it); }
  }
  _disableModule(m) {
    if (m.state === "off") return;
    m.state = "off";
    for (const it of m.items) { it.modOn = Math.max(0, it.modOn - 1); this._refresh(it); }
  }
  /** quét module + tính want cho vật trong module gần (không quét cả 420 vật xa) */
  _rescan(px, pz) {
    const R = this.viewDist + this.pad, vd = this.viewDist;
    const toOn = [];
    for (const m of this.modules.values()) {
      m.dist = this._modDist(m, px, pz);
      if (m.state === "off" && m.dist <= R) toOn.push(m);
      else if (m.state === "on" && m.dist > R + 4) { m.state = "queuedOff"; this.queueOff.push(m); }
      else if (m.state === "queuedOff" && m.dist <= R + 4) m.state = "on";
    }
    toOn.sort((a, b) => a.dist - b.dist);
    for (const m of toOn) { m.state = "queuedOn"; this.queueOn.push(m); }
    this.queueOn.sort((a, b) => a.dist - b.dist);
    // want/LOD chỉ cho vật thuộc module đang bật hoặc sắp bật
    this.stamp++;
    for (const m of this.modules.values()) {
      if (m.state === "off") continue;
      for (const it of m.items) {
        if (it._stamp === this.stamp) continue;
        it._stamp = this.stamp;
        const d = Math.hypot(it.cx - px, it.cz - pz);
        it.want = it.on ? d - it.rad <= vd + 3 : d - it.rad <= vd;
        it.lodOff = it.leafSecondary && d > this.lodTreeDist;
        this._refresh(it);
      }
    }
  }
  /** bật ngay module lõi quanh nhân vật (vào thành lần đầu / nhảy vị trí xa): không trống map */
  forceSync(px, pz) {
    this._rescan(px, pz);
    for (const m of [...this.queueOn]) if (m.dist <= this.viewDist) this._enableModule(m);
    this.queueOn = this.queueOn.filter((m) => m.state === "queuedOn");
    this._rescan(px, pz); // tính want cho vật vừa bật lõi
    this.lastX = px; this.lastZ = pz; this.acc = 0;
    this._stats();
  }
  tick(dt, px, pz, rawDt = dt) {
    // nhảy xa (teleport/khôi phục vị trí): đồng bộ lõi ngay, không chờ hàng đợi
    if (Math.hypot(px - this.lastX, pz - this.lastZ) > this.cell * 1.8) { this.forceSync(px, pz); return; }
    this.acc += dt;
    if (this.acc >= 0.2) { this.acc = 0; this._rescan(px, pz); }
    // hàng đợi mỗi khung: bật vài module gần nhất trước, tắt module xa.
    // Ngân sách theo thời gian khung thật (khung dài bù thêm, tối đa x4) để không dồn ứ.
    this._budget = Math.min(12, (this._budget || 0) + this.perFrame * Math.min(4, Math.max(0.5, rawDt * 30)));
    let n = Math.floor(this._budget); this._budget -= n;
    while (n-- > 0 && this.queueOn.length) {
      const m = this.queueOn.shift();
      if (m.state !== "queuedOn") continue;
      this._enableModule(m);
      // vật trong module vừa bật: tính want ngay để hiện đúng khung này
      for (const it of m.items) {
        const d = Math.hypot(it.cx - px, it.cz - pz);
        it.want = d - it.rad <= this.viewDist + 3;
        it.lodOff = it.leafSecondary && d > this.lodTreeDist;
        this._refresh(it);
      }
    }
    n = Math.max(2, this.perFrame * 2);
    while (n-- > 0 && this.queueOff.length) {
      const m = this.queueOff.shift();
      if (m.state === "queuedOff") this._disableModule(m);
    }
    this._stats();
  }
  _stats() {
    let active = 0;
    for (const m of this.modules.values()) if (m.state === "on") active++;
    this.stats = {
      cell: this.cell, modulesTotal: this.modules.size, modulesActive: active,
      modulesQueued: this.queueOn.length + this.queueOff.length,
      renderersTotal: this.items.length, renderersEnabled: this.enabledCount,
      renderersAlways: this.alwaysCount, drawEst: this.drawEst,
      casters: this.shadowOn ? this.casters : 0,
      viewDist: this.viewDist, pad: this.pad, lodTreeDist: this.lodTreeDist,
    };
    return this.stats;
  }
}
