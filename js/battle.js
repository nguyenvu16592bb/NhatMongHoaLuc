// Trận đánh thẻ tướng kiểu video Mộng Võ Lâm: hai đội (dưới: ta, trên: địch) tự lao vào nhau đánh THỜI GIAN THỰC,
// mỗi người có tốc đánh riêng, đánh trúng/bị đánh tích nộ, đủ 100 nộ tung tuyệt kỹ (tối màn hình + tên chiêu chữ tím + hiệu ứng lớn).
// Tự động hoặc chạm chân dung để tung. Dựng trên World (js/world.js) + MFX (js/fx-mvl.js).
import { Vector3 } from "@galacean/engine";
import { ROLES, HQ, FATES, FOES, SKILL_KIT, skillInfo } from "./data.js";
import { hitReact, fall, leap, hover, spin, cheer, enrage, tweens } from "./anim.js";
import { MODELS } from "./world.js";
import { PET, buildPet, petLvMul } from "./pets.js";
import { MFX } from "./fx-mvl.js";
import { SECT as VS } from "./vfx/vl-vfx.js";

const SKILL_ANIM = { hero: ["AttackComboVer2", "AttackDownward", "AttackCombo2Ver3"], kiemkhach: ["DocCoCuuKiem_FBX"], vosu: ["ToanPhongCuoc_FBX"], quai: ["Attack_Slash", "Kick"], hoathuong: [] };
const rnd = (a) => a[Math.floor(Math.random() * a.length)];
export const TIME_LIMIT = 90;

/** chỉ số kẻ địch theo cấp (cùng công thức với đệ tử) */
export function foeStats(f, ch = 1) {
  const R = ROLES[f.role], q = f.boss ? 2.2 : f.elite ? 1.35 : 0.8 + ch * 0.05, k = q * (1 + 0.09 * (f.lv - 1));
  return { key: f.key, monster: f.monster, minions: f.minions, lines: f.lines, name: f.name, lv: f.lv, model: f.model, tint: f.tint, h: f.h, melee: f.melee, role: f.role, slot: f.slot, boss: f.boss, q: f.boss ? 3 : 0,
    hp: Math.round(R.hp * k * (f.boss ? 3.2 : f.elite ? 1.8 : 1)), atk: Math.round(R.atk * k), def: Math.round(R.def * k), spd: R.spd - 4, crit: 0.06,
    skill: { name: f.boss ? "Tuyệt chiêu" : "Liều mạng", kind: f.skill || (f.role === "heal" ? "heal" : f.role === "ctrl" ? "stun" : f.role === "tank" ? "row" : "single"), mult: 1.6 } };
}

export class Battle {
  constructor(w, o = {}) {
    if (o.pet === undefined) try { const S = JSON.parse(localStorage.getItem("mvl_save_v1")); if (S?.pet) o.pet = { id: S.pet, lv: S.pets?.[S.pet]?.lv || 1 }; } catch {}
    this.w = w; this.o = o; this.units = []; this.auto = !!o.auto; this.t = 0; this.limit = o.limit || TIME_LIMIT; this.over = true; this.ults = 0;
    this.fx = w.__mfx || (w.__mfx = new MFX(w));
    w.on("tick", (dt) => this.tick(dt));
    w.on("damage", (s, t, d, crit) => { if (!t.side || !this.units.includes(t)) return; t.rage = Math.min(100, t.rage + 7);
      if (s?.side === "A" && !this.over) { this.combo++; this.comboT = 2.4; this.o.onCombo?.(this.combo); }
      if (!t.dead) hitReact(t, s, crit || this._strong); if (s?.side) this.kt[s.side] = Math.min(100, this.kt[s.side] + d / Math.max(1, this.totalHp(t.side)) * 140); this.o.onUpdate?.(); });
    w.on("death", (a) => { if (!this.units.includes(a)) return; const hasDead = !!a.clip("dead"); if (!hasDead) fall(a); if (a === this.boss) this.o.onBoss?.(a, "dead"); this.w.after(hasDead ? 1.1 : 0.9, () => { let k = 0; const step = () => { k += 0.08; a.e.transform.setScale(1 - k * 0.4, Math.max(0.01, 1 - k), 1 - k * 0.4); if (k < 1) this.w.after(0.03, step); else a.e.isActive = false; }; step(); }); this.o.onUpdate?.(); });
  }
  totalHp(side) { return this.units.filter((u) => u.side === side).reduce((a, u) => a + u.maxHp, 0); }
  pos(side, slot) { const row = slot < 3 ? 0 : 1, col = slot % 3; return { x: (col - 1) * 2.6, z: (side === "A" ? 1 : -1) * (3.6 + row * 2.6) }; }
  setup(allies, foes) {
    this.clear(); this.kt = { A: 0, B: 0 }; this.combo = 0; this.comboT = 0; this.boss = null; tweens(this.w);
    const mk = (d, side) => { const p = this.pos(side, d.slot);
      const a = this.w.spawn(d.model || "hero", { team: side, name: d.name, lv: d.lv, h: d.h || (d.model === "hero" ? 1.75 : 1.8), maxHp: d.hp, atk: d.atk * 2, def: d.def, crit: d.crit, tint: d.tint, x: p.x, z: p.z, boss: d.boss, hid: d.id });
      a.mdlE = a.model; Object.assign(a, { side, slot: d.slot, row: d.slot < 3 ? 0 : 1, col: d.slot % 3, spd: d.spd, rage: d.leader ? 40 : Math.random() * 20, skill: d.skill, melee: d.melee, vs: d.vfx || "vodang", data: d, model: d.model || "hero", stun: 0, cdA: Math.random() * 0.8, busy: 0, br: {} });
      a.home = p; a.face(side === "A" ? Math.PI : 0, true);
      a.ui.className = "hud3d unit " + (side === "A" ? "ally" : d.boss ? "boss" : "foe"); a.ui.querySelector(".nm").innerHTML = "";
      this.fx.footRing(a, side === "A" ? ["#3a9aff", "#c06bff", "#ff9a2a", "#ff3a4a"][d.q ?? 0] : "#ff3a3a");
      this.units.push(a); a.atkN = 0; a.data = a.data || d; a.dodge = d.dodge ?? ({ ctrl: 0.08, dps: 0.05, heal: 0.05, tank: 0.03 }[d.role] || 0.04); a.lifesteal = d.lifesteal ?? (d.vfx === "magiao" ? 0.06 : 0); if (d.boss && side === "B" && !this.boss) { this.boss = a; a.phase = 0; a.slamT = 5; }
      return a; };
    this._mk = mk;
    allies.forEach((d) => mk(d, "A")); foes.forEach((d) => mk(d, "B"));
    this.petSpawn();
    if (this.boss) { const b = this.boss; this.o.onBoss?.(b, "intro"); if (this.o.bossLines) this.w.after(0.6, () => { if (b.data.lines?.[0]) this.say(b, b.data.lines[0], 3); }); }
    this.o.onUpdate?.();
  }
  alive(side) { return this.units.filter((u) => u.side === side && !u.dead); }
  enemy(u) { return u.side === "A" ? "B" : "A"; }
  pickTarget(u) { const E = this.alive(this.enemy(u)); if (!E.length) return null; const t = u.data?.tactic || "near";
    const key = { hpMax: (e) => -e.hp, hpMin: (e) => e.hp, defMax: (e) => -e.def, defMin: (e) => e.def, atkMax: (e) => -e.atk, atkMin: (e) => e.atk, spdMax: (e) => -e.spd, spdMin: (e) => e.spd }[t];
    if (key) return E.sort((a, b) => key(a) - key(b))[0];
    return E.sort((a, b) => u.dist(a) + a.row * 1.5 - (u.dist(b) + b.row * 1.5))[0]; }
  /** bong bóng lời thoại trên đầu nhân vật (như boss nói trong video) */
  say(u, text, dur = 2.6) { const W = this.w, d = document.createElement("div"); d.className = "bubble"; d.innerHTML = `<b>${u.name}:</b>${text}`; W.ov.appendChild(d);
    const t0 = W.t, f = () => { if (!d.isConnected) return; if (W.t - t0 > dur || u.gone) return d.remove(); const p = W.project(u.x, u.y + u.h + 0.6, u.z); d.style.left = p.x + "px"; d.style.top = p.y + "px"; requestAnimationFrame(f); }; f(); }
  run() { this.over = false; this.t = 0; this.sectT = 6; this.sectIdx = 0; this.o.onLog?.("Khai chiến!"); return new Promise((res) => (this._done = res)); }
  finish() { if (this.over) return; this.over = true; const win = this.alive("A").length > 0 && !this.alive("B").length;
    for (const u of this.units) if (!u.dead) { u.play("idle", { force: true }); if (u.side === (win ? "A" : "B")) this.w.after(Math.random() * 0.3, () => cheer(u)); }
    this.combo = 0; this.o.onCombo?.(0);
    this.w.after(0.9, () => this._done?.({ win, round: Math.round(this.t), time: this.t, deaths: this.units.filter((u) => u.side === "A" && u.dead).length })); }
  tick(dt) {
    if (this.over || !this.units.length) return; this.t += dt; this.o.onTime?.(this.t);
    if (!this.alive("A").length || !this.alive("B").length || this.t >= this.limit) return this.finish();
    if (this.combo && (this.comboT -= dt) <= 0) { this.combo = 0; this.o.onCombo?.(0); }
    if (this.boss && !this.boss.dead) this.bossAI(this.boss, dt);
    this.sectSkillTick(dt);
    if (this.pet) this.petTick(dt);
    for (const u of this.units) {
      if (u.dead) continue; u.cdA -= dt;
      if (u.dot > 0) { u.dotT = (u.dotT || 0) + dt; if (u.dotT >= 1) { u.dotT = 0; u.dot--; this.w.damage(u.dotSrc, u, 0, { fixed: Math.round(u.dotV), noFx: true, color: "#b07aff" }); if (u.dead) continue; } }
      for (const k of Object.keys(u.br)) if ((u.br[k] -= dt) <= 0) { delete u.br[k]; delete u.buffs["b_" + k]; }
      if (u.busy > 0) { u.busy -= dt; continue; }
      if (u.stun > 0) { u.stun -= dt; u.play("idle"); continue; }
      if (u.rage >= 100 && (u.side === "B" || this.auto || u.queued)) { this.ult(u); continue; }
      let t = u.tgt && !u.tgt.dead ? u.tgt : (u.tgt = this.pickTarget(u)); if (!t) continue;
      const R = u.melee ? 1.15 + (t.boss ? 0.9 : 0) : 5.2, d = u.dist(t);
      if (d > R) { const sp = 2.9 * u.spd / 100 * dt, k = Math.min(1, sp / d); u.setPos(u.x + (t.x - u.x) * k, u.z + (t.z - u.z) * k); u.faceTo(t, false); u.play("run"); }
      else if (u.cdA <= 0) this.attack(u, t);
      else { u.faceTo(t, false); if (u.state !== "attack") u.play("idle"); }
    }
    // tách người chồng lên nhau
    const L = this.units.filter((u) => !u.dead);
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j]; let dx = b.x - a.x, dz = b.z - a.z; const d = Math.hypot(dx, dz) || 0.01, m = (a.boss || b.boss ? 1.5 : 0.85);
      if (d < m) { const k = (m - d) * 0.5 / d; if (!a.busy) a.setPos(a.x - dx * k, a.z - dz * k); if (!b.busy) b.setPos(b.x + dx * k, b.z + dz * k); } }
  }
  playFit(u, name, dur) { if (!name) return 0; const len = u.clipLen(name); u.play(null, { name, speed: Math.max(0.6, len / dur), force: true, fade: 0.06 }); return dur; }
  cm(u) { return u.side === "A" ? 1 + Math.min(0.2, Math.floor(this.combo / 5) * 0.01) : 1; }
  attack(u, t) {
    u.cdA = 1.45 * 100 / u.spd * (0.9 + Math.random() * 0.2); u.state = "attack"; u.faceTo(t); u.atkN++;
    const col = (VS[u.vs] || VS.vodang).colors.main, combos = MODELS[u.model]?.combo;
    if (u.atkN % 3 === 0 && combos?.length && u.melee) { // chuỗi liên kích: 3 đòn liền bằng clip combo của model
      u.busy = 1.15; u.cdA += 0.5; this.playFit(u, rnd(combos), 1.1); this.w.floatText(u, "Liên Kích!", "#ffd23a", true);
      [0.25, 0.55, 0.85].forEach((tt, i) => this.w.after(tt, () => { if (u.dead || t.dead) return; this._strong = i === 2; this.w.damage(u, t, 0.6 * this.cm(u)); this._strong = false; this.fx.spark(t, col, (t.boss ? 1.6 : 1) * (i === 2 ? 1.6 : 1)); if (i === 2) this.w.shake = 0.12; u.rage = Math.min(100, u.rage + 10); this.o.onUpdate?.(); }));
      this.w.after(1.1, () => { if (u.state === "attack") u.state = "idle"; }); return; }
    u.busy = 0.5; this.playFit(u, u.clip("atk"), 0.55);
    this.w.after(0.26, () => { if (u.dead || t.dead) return;
      const hit = () => { if (t.dead) return; this.w.damage(u, t, this.cm(u)); this.fx.spark(t, col, t.boss ? 1.6 : 1); u.rage = Math.min(100, u.rage + 20); this.o.onUpdate?.(); };
      if (u.melee) hit(); else this.fx.bolt({ x: u.x, z: u.z }, { x: t.x, z: t.z }, col, 0.28, hit); });
    this.w.after(0.5, () => { if (u.state === "attack") u.state = "idle"; });
  }
  /** v1.2: kỹ năng phái mở rộng (slot 5-9) tự tung trong trận theo cấp chưởng môn, xoay vòng chiêu đã mở */
  sectSkillTick(dt) {
    if ((this.sectT -= dt) > 0) return; this.sectT = 12;
    let S = null; try { S = JSON.parse(localStorage.getItem("mvl_save_v1")); } catch {}
    const sect = S?.char?.sect, lv = S?.char?.lv || 1; if (!sect) return;
    const slots = SKILL_KIT.filter((k) => k.slot >= 4 && lv >= k.unlock).map((k) => k.slot);
    if (!slots.length) return;
    const slot = slots[this.sectIdx++ % slots.length], sk = skillInfo(sect, slot, S.skills?.[slot] || 1);
    const allies = this.alive("A"), foes = this.alive("B"); if (!allies.length || !foes.length) return;
    const caster = allies[0], W = this.w, V = (VS[sect] || VS.vodang).colors;
    W.floatText(caster, sk.name + "!", "#d68aff", true); this.o.onLog?.(`<b>Kỹ năng phái</b>: <b style="color:#d68aff">${sk.name}</b>`);
    this.fx.runeCircle(caster, V.main, 2.2, 1.2); this.fx.pillar(caster, V.main, 1.0);
    const atkBase = allies.reduce((a, u) => a + u.atk, 0) / allies.length;
    if (sk.kind === "heal") { for (const a of allies) { a.stun = 0; a.dot = 0; W.heal(a, a.maxHp * 0.18); } }
    else if (sk.kind === "guard") { for (const a of allies) { a.br = a.br || {}; a.br.sect = 10; a.buffs["b_sect"] = { def: 0.35, atk: 0.12 }; W.heal(a, a.maxHp * 0.06); } }
    else if (sk.kind === "stun") { const t = foes[0]; W.damage(caster, t, sk.mult * 0.7); if (!t.dead && !t.boss) t.stun = 2; }
    else { const c = foes.reduce((a, e) => ({ x: a.x + e.x / foes.length, z: a.z + e.z / foes.length }), { x: 0, z: 0 });
      W.vfx.play(sect, "explosion", { at: new Vector3(c.x, 0, c.z), radius: 2.4, shake: 0.3 });
      for (const e of foes) W.damage(caster, e, (sk.mult * 0.45) * (atkBase / Math.max(1, caster.atk))); }
    this.o.onUpdate?.();
  }
  /** boss: đòn Chấn Địa báo trước bằng vòng đỏ, nổi giận dưới 50% máu, gọi thủ hạ dưới 30% */
  bossAI(b, dt) {
    const W = this.w, r = b.hp / b.maxHp;
    if (b.phase === 0 && r < 0.5) { b.phase = 1; b.atk *= 1.3; enrage(b); W.floatText(b, "Cuồng Nộ!", "#ff3a3a", true); W.shake = 0.4; this.o.onBoss?.(b, "rage"); if (b.data.lines?.[1]) this.say(b, b.data.lines[1], 3); this.fx.pillar(b, "#ff2a2a", 1.2); }
    if (!b.summoned && r < 0.3 && b.data.minions?.length) { b.summoned = true; this.o.onBoss?.(b, "summon"); W.floatText(b, "Gọi thủ hạ!", "#ffb03a", true);
      b.data.minions.slice(0, 2).forEach((k, i) => { const f = FOES[k]; if (!f || !W.res[f.model]) return; const d = foeStats({ ...f, key: k, lv: b.data.lv, slot: 3 + i * 2, boss: false }); const m = this._mk(d, "B");
        m.setPos(b.x + (i ? 1.6 : -1.6), b.z - 0.8); this.fx.runeCircle(m, "#ff5a2a", 1.4, 1); this.fx.pillar(m, "#ff7a3a", 0.8); }); }
    if (b.busy > 0 || b.stun > 0 || (b.slamT -= dt) > 0) return;
    b.slamT = b.phase ? 5.5 : 7.5; const T = this.alive("A").sort(() => Math.random() - 0.5).slice(0, b.phase ? 3 : 2); if (!T.length) return;
    const spots = T.map((t) => ({ x: t.x, z: t.z })); b.busy = 1.9; b.state = "attack"; this.o.onBoss?.(b, "cast");
    W.floatText(b, "Chấn Địa!", "#ff6a3a", true); if (b.mdef?.anims.cast) b.play("cast", { force: true }); else if (b.mdef?.anims.taunt) b.play("taunt", { force: true });
    for (const p of spots) this.fx.runeCircle(p, "#ff2a1a", 1.9, 1.3);
    W.after(1.2, () => { if (b.dead) return; const C = MODELS[b.model]?.combo; if (C?.length) this.playFit(b, rnd(C), 0.8); W.shake = 0.5;
      for (const p of spots) { W.vfx.play(b.vs, "explosion", { at: new Vector3(p.x, 0, p.z), radius: 1.6 }); for (const e of this.alive("A")) if (Math.hypot(e.x - p.x, e.z - p.z) < 2) { this._strong = true; W.damage(b, e, 1.5); this._strong = false; } } });
    W.after(1.9, () => { if (b.state === "attack") b.state = "idle"; });
  }
  dim(on) { this.ults += on ? 1 : -1; this.o.onDim?.(this.ults > 0); }
  ult(u) {
    u.rage = 0; u.queued = false; const sk = u.skill, E = this.enemy(u), V = (VS[u.vs] || VS.vodang).colors, fx = this.fx, W = this.w;
    u.busy = 1.5; u.state = "attack"; this.dim(true); W.after(1.6, () => this.dim(false));
    this.o.onSkill?.(u, sk); this.o.onLog?.(`<b>${u.name}</b>: <b style="color:#d68aff">${sk.name}</b>`);
    fx.runeCircle(u, V.main, 1.6, 1.3); fx.pillar(u, V.main, 0.9);
    const SA = MODELS[u.model]?.combo?.length ? MODELS[u.model].combo : SKILL_ANIM[u.model] || []; this.playFit(u, rnd(SA), 1.3); W.shake = 0.15;
    const foes = this.alive(E), allies = this.alive(u.side), t = (u.tgt && !u.tgt.dead && u.tgt) || this.pickTarget(u);
    if (t) u.faceTo(t);
    if (["heal", "buff", "guard"].includes(sk.kind)) hover(u, 1.3); else if (sk.kind === "all" || sk.kind === "poison") spin(u, 0.7, 2);
    else if (u.melee && t && u.dist(t) > 1.6) { const d = u.dist(t), k = (d - 1.2) / d; leap(u, u.x + (t.x - u.x) * k, u.z + (t.z - u.z) * k, 0.38, 1.7, () => { W.shake = 0.25; fx.runeCircle(u, V.main, 1.2, 0.6); }); }
    if (u.side === "A") this.joint(u, t);
    const center = (L) => L.reduce((a, b) => ({ x: a.x + b.x / L.length, z: a.z + b.z / L.length }), { x: 0, z: 0 });
    const area = (c, r) => this.alive(E).filter((e) => Math.hypot(e.x - c.x, e.z - c.z) < r);
    switch (sk.kind) {
      case "single": case "stun": case "drain": if (!t) break;
        W.after(0.45, () => { if (t.dead) return; fx.beam(u, t, V.main, 0.7); W.vfx.play(u.vs, "explosion", { at: new Vector3(t.x, 0, t.z), radius: 1.2 }); const hp0 = t.hp; W.damage(u, t, sk.mult); W.shake = 0.3;
          if (sk.kind === "stun" && !t.dead) { t.stun = 2; W.vfx.status("choang", t.e, { loop: false, duration: 2, height: t.h + 0.2 }); }
          if (sk.kind === "drain") W.heal(u, (hp0 - t.hp) * 0.6); }); break;
      case "row": case "col": case "all": {
        const c = t ? (sk.kind === "all" ? center(foes) : { x: t.x, z: t.z }) : center(foes), r = sk.kind === "all" ? 4.6 : 3;
        W.after(0.35, () => fx.swordRain(c, V.main, r, sk.kind === "all" ? 26 : 16, 1.2));
        W.after(0.95, () => { for (const e of area(c, r + 0.6)) W.damage(u, e, sk.mult || 1); W.shake = 0.35; }); break; }
      case "poison": { const c = center(foes); W.after(0.3, () => fx.vortex(c, "#a24dff", 3.4, 1.8));
        W.after(0.9, () => { for (const e of area(c, 4.4)) { W.damage(u, e, sk.mult || 1); if (!e.dead) { e.dot = 4; e.dotV = u.atk * 0.3; e.dotSrc = u; } } }); break; }
      case "heal": case "buff": case "guard": {
        const st = { heal: "hoimau", buff: "tangcong", guard: "tangthu" }[sk.kind], col = { heal: "#5ff08a", buff: "#ff8a3a", guard: "#ffd54a" }[sk.kind];
        fx.runeCircle(center(allies), "#ffb43a", 3.6, 1.6);
        W.after(0.6, () => { for (const a of this.alive(u.side)) { fx.pillar(a, col, 1); if (sk.kind === "heal") W.heal(a, u.atk * (sk.mult || 1.5) * 1.2);
          if (sk.kind === "buff") { a.buffs.b_atk = { t: 1e9, atk: 0.35 }; a.br.atk = 8; W.floatText(a, "Công +35%", "#ff9a5a"); }
          if (sk.kind === "guard") { a.buffs.b_def = { t: 1e9, def: 0.6 }; a.br.def = 8; W.heal(a, a.maxHp * 0.12); W.floatText(a, "Thủ +60%", "#ffd54a"); } } }); break; }
    }
    W.after(1.5, () => { if (u.state === "attack") u.state = "idle"; });
  }
  /** hợp kích: đệ tử có duyên phận cùng ra trận, đủ 50 nộ sẽ đánh theo */
  joint(u, t) { const f = FATES.find((x) => (x.a === u.data?.id || x.b === u.data?.id) && this.units.some((p) => p.side === "A" && !p.dead && p !== u && p.data?.id === (x.a === u.data.id ? x.b : x.a) && p.rage >= 50 && !(p.busy > 0)));
    if (!f || !t) return; const p = this.units.find((q) => q.side === "A" && q.data?.id === (f.a === u.data.id ? f.b : f.a)); const W = this.w, fx = this.fx; p.rage -= 50; p.busy = 1.6; p.state = "attack";
    W.after(0.7, () => { if (p.dead) return; this.o.onJoint?.(u, p, f.name); this.dim(true); W.after(1.3, () => this.dim(false)); const tgt = t.dead ? this.pickTarget(p) : t; if (!tgt) return;
      const d = p.dist(tgt), k = Math.max(0, (d - 1.4) / d); leap(p, p.x + (tgt.x - p.x) * k, p.z + (tgt.z - p.z) * k, 0.4, 2, () => { W.shake = 0.5; });
      const C = MODELS[p.model]?.combo; if (C?.length) this.playFit(p, rnd(C), 1.2);
      const c = { x: tgt.x, z: tgt.z }; W.after(0.35, () => fx.swordRain(c, "#ffd23a", 3.4, 24, 1.1)); W.after(0.45, () => fx.runeCircle(c, "#ffd23a", 3.2, 1.2));
      W.after(0.95, () => { for (const e of this.alive(this.enemy(p))) if (Math.hypot(e.x - c.x, e.z - c.z) < 3.8) { this._strong = true; W.damage(p, e, 1.8 * this.cm(p)); this._strong = false; } W.shake = 0.45; });
      W.after(1.6, () => { if (p.state === "attack") p.state = "idle"; }); }); }
  setSpeed(k) { this.w.engine.time.timeScale = k; this.w.maxDt = 0.05 * k; }
  /** thần thú xuất chiến: đứng góc dưới trái, mỗi 8 giây tung kỹ năng */
  petSpawn() { const o = this.o.pet; if (!o || !PET[o.id]) return; const def = PET[o.id], A = this.units.filter((u) => u.side === "A"); if (!A.length) return;
    const x = Math.min(...A.map((u) => u.x)) - 1.6, z = Math.max(...A.map((u) => u.z)) + 0.7, holder = this.w.scene.getRootEntity().createChild("BattlePet"); holder.transform.setPosition(x, 0, z); holder.transform.setRotation(0, 200, 0); holder.transform.setScale(0.8, 0.8, 0.8);
    const P = buildPet(this.w, holder, def), mul = petLvMul(o.lv || 1), lv = Math.round(A.reduce((a, u) => a + (u.data?.lv || 1), 0) / A.length), atk = A.reduce((a, u) => a + u.atk, 0) / A.length * 0.85 * mul;
    this.pet = { def, P, holder, x, z, y: 0, h: 1.2, cd: 3.5, mul, side: "A", team: "p", name: def.name, lv, buffs: {}, dead: false, stat: (k) => (k === "atk" ? atk : k === "crit" ? 0.12 : 0) }; }
  petTick(dt) { const p = this.pet; p.P.update(dt, false); if (this.over || (p.cd -= dt) > 0) return; p.cd = 8; const W = this.w, fx = this.fx, def = p.def, E = this.alive("B"), A = this.alive("A"); if (!E.length) return;
    p.P.act(); this.o.onSkill?.({ side: "A", name: def.name, vfx: "" }, { name: def.skill }); W.floatText(p, def.skill, def.color, true);
    const hit = (t, m) => { if (t.dead) return; W.damage(p, t, m * p.mul); fx.spark(t, def.color, 1.4); };
    if (def.sk === "heal") for (const a of A) { W.heal(a, a.maxHp * 0.1 * p.mul); fx.pillar(a, "#6aff8a", 1); }
    if (def.sk === "shield") for (const a of A) { a.buffs.b_def = { t: 6, def: 0.4 }; fx.runeCircle(a, def.color, 1.1, 1.2); }
    if (def.sk === "fire") E.sort(() => Math.random() - 0.5).slice(0, 3).forEach((t, i) => W.after(i * 0.15, () => fx.bolt({ x: p.x, z: p.z }, { x: t.x, z: t.z }, def.color, 0.35, () => hit(t, 1.1))));
    if (def.sk === "bolt") { const t = [...E].sort((a, b) => b.atk - a.atk)[0]; fx.pillar(t, "#a8c8ff", 1); W.after(0.25, () => { hit(t, 1.6); t.stun = Math.max(t.stun || 0, 2); W.floatText(t, "Choáng", "#ffe14a"); W.shake = 0.2; }); }
    if (def.sk === "nova") { const cx = E.reduce((a, u) => a + u.x, 0) / E.length, cz = E.reduce((a, u) => a + u.z, 0) / E.length; fx.runeCircle({ x: cx, z: cz }, def.color, 3.6, 1.2); W.after(0.6, () => { W.shake = 0.4; for (const t of E) hit(t, 1.1); }); }
    this.o.onUpdate?.(); }
  clear() { if (this.pet) { this.pet.holder.destroy(); this.pet = null; } for (const u of this.units) u.destroy(); this.w.actors = this.w.actors.filter((a) => !this.units.includes(a)); this.units = []; }
}
export const BATTLE_CSS = `.hud3d.unit .hb{display:block;width:46px;height:5px;border:1px solid #c88a2a;border-radius:2px}.hud3d.ally .hb i{background:linear-gradient(#8aff6a,#2aa01a)}.hud3d.foe .hb i,.hud3d.boss .hb i{background:linear-gradient(#ff5a4a,#b0100a)}
.hud3d.boss .hb{width:110px}.hud3d .nm small{font-size:10px}
.dmg{font:900 20px/1 "Segoe UI",sans-serif;color:#fff;-webkit-text-stroke:1px #000;text-shadow:0 2px 0 #000,0 0 6px #0008}.dmg.big{font-size:30px;color:#ffe14a}`;
