// Trận đánh thẻ tướng kiểu video Mộng Võ Lâm: hai đội (dưới: ta, trên: địch) tự lao vào nhau đánh THỜI GIAN THỰC,
// mỗi người có tốc đánh riêng, đánh trúng/bị đánh tích nộ, đủ 100 nộ tung tuyệt kỹ (tối màn hình + tên chiêu chữ tím + hiệu ứng lớn).
// Tự động hoặc chạm chân dung để tung. Dựng trên World (js/world.js) + MFX (js/fx-mvl.js).
import { Vector3 } from "@galacean/engine";
import { ROLES, HQ, FATES, FOES, SKILL_KIT, skillInfo, TITLES, SECT, HE_KHAC, HE_LIST, SECT_BUFF2, sectBuffVal, BUFF_CAP } from "./data.js";
import { hitReact, fall, leap, hover, spin, cheer, enrage, tweens } from "./anim.js";
import { MODELS } from "./world.js";
import { PET, buildPet, petLvMul, petEvo } from "./pets.js";
import { MFX } from "./fx-mvl.js";
import { SECT as VS } from "./vfx/vl-vfx.js";
import { matchChain, nextHints, tierOf, REACTIONS, ELEMENT, SINH, KHAC, CHAINS } from "./combo.js";

const SKILL_ANIM = { hero: ["AttackComboVer2", "AttackDownward", "AttackCombo2Ver3"], kiemkhach: ["DocCoCuuKiem_FBX"], vosu: ["ToanPhongCuoc_FBX"], quai: ["Attack_Slash", "Kick"], hoathuong: [] };
const rnd = (a) => a[Math.floor(Math.random() * a.length)];
export const TIME_LIMIT = 90;

/** chỉ số kẻ địch theo cấp (cùng công thức với đệ tử) */
export function foeStats(f, ch = 1) {
  // v1.5: boss HÀNH TẨU giảm mạnh theo phản hồi chơi thật (cấp 6: máu 9.187→~3.000, công 166→~91):
  // boss qua màn phải thắng được bằng đội thường chưa nạp; boss phụ bản/Ác Mộng dựng riêng ở pho-ban.html, giữ khó.
  const R = ROLES[f.role], late = Math.max(0, f.lv - 40);
  const bossQ = 1.2 + Math.min(0.35, f.lv / 500); // 1,21 ở cấp 6 → 1,55 ở cấp 200 (cũ 2,2)
  const q = (f.boss ? bossQ : f.elite ? 1.35 : 0.8 + ch * 0.05) * (1 + late * (f.boss ? 0.0035 : 0.01));
  const k = q * (1 + 0.09 * (f.lv - 1)) * (1 + Math.max(0, f.lv - 40) / 160 * 3.0); // v1.5 thang chỉ số đệ tử mới
  return { key: f.key, monster: f.monster, minions: f.minions, lines: f.lines, name: f.name, lv: f.lv, model: f.model, tint: f.tint, h: f.h, melee: f.melee, role: f.role, slot: f.slot, boss: f.boss, trip: !!f.boss, q: f.boss ? 3 : 0,
    he: f.he || SECT[f.sect]?.he || HE_LIST[[...String(f.key || f.name || "x")].reduce((a, c) => a + c.charCodeAt(0), 0) % 5], sect: f.sect,
    // boss cuối game máu dày hơn để trận có thử thách (công không tăng thêm — vẫn yếu hơn bản cũ)
    hp: Math.round(R.hp * k * (f.boss ? 1.9 * (1 + late / 160 * 3.4) : f.elite ? 1.8 : 1)),
    atk: Math.round(R.atk * k * (1 + late * (f.boss ? 0.006 : 0.014)) * (f.boss ? 1 / (1 + late / 160 * 0.9) : 1)),
    def: Math.round(R.def * k), spd: R.spd - (f.boss ? 12 : 4), crit: f.boss ? 0.03 : 0.06,
    skill: { name: f.boss ? "Tuyệt chiêu" : "Liều mạng", kind: f.skill || (f.role === "heal" ? "heal" : f.role === "ctrl" ? "stun" : f.role === "tank" ? "row" : "single"), mult: f.boss ? 1.25 : 1.6 } };
}

export class Battle {
  constructor(w, o = {}) {
    if (o.pet === undefined) try { const S = JSON.parse(localStorage.getItem("mvl_save_v1")); if (S?.pet) o.pet = { id: S.pet, lv: S.pets?.[S.pet]?.lv || 1 }; } catch {}
    this.w = w; this.o = o; this.units = []; this.auto = !!o.auto; this.t = 0; this.limit = o.limit || TIME_LIMIT; this.over = true; this.ults = 0;
    this.fx = w.__mfx || (w.__mfx = new MFX(w));
    w.on("tick", (dt) => this.tick(dt));
    w.on("damage", (s, t, d, crit) => { if (!t.side || !this.units.includes(t)) return;
      t.rage = Math.min(100, t.rage + 7 * (1 + (t.rageGain || 0)));
      if (s?.side && s !== t && d > 0 && s.rageDrain) { const steal = Math.min(t.rage, 30 * s.rageDrain); t.rage -= steal; s.rage = Math.min(100, s.rage + steal); } // v2.0 hút nộ
      if (s?.side === "A" && d > 0 && s.he && HE_KHAC[s.he] === t.he && this.t - (this._khacLogT || -9) > 6) { this._khacLogT = this.t;
        this.o.onLog?.(`<b style="color:#ffe14a">Ngũ hành: ${s.he} khắc ${t.he} (+15% sát thương)</b>`); }
      if (s?.side === "A" && !this.over) { this.combo++; this.comboT = 2.4; this.comboDmg = (this.comboDmg || 0) + d; this.comboBest = Math.max(this.comboBest || 0, this.combo);
        const tr = tierOf(this.combo); if (tr && tr.n === this.combo) { this.o.onChain?.("MỐC LIÊN KÍCH", `x${tr.n} · ${tr.title}`, `Sát thương chuỗi +${Math.round(tr.bonus * 100)}%`, { type: "tier", n: tr.n }); this.o.onLog?.(`<b style="color:#ffe14a">Liên kích x${tr.n} — ${tr.title}!</b>`); }
        this.o.onCombo?.(this.combo, this); }
      if (!t.dead) hitReact(t, s, crit || this._strong); if (s?.side) this.kt[s.side] = Math.min(100, this.kt[s.side] + d / Math.max(1, this.totalHp(t.side)) * 140); this.o.onUpdate?.(); });
    w.on("death", (a) => { if (!this.units.includes(a)) return; const hasDead = !!a.clip("dead"); if (!hasDead) fall(a); if (a === this.boss) this.o.onBoss?.(a, "dead");
      this.w.after(hasDead ? 1.1 : 0.9, () => { let k = 0; const step = () => { k += 0.08; a.e.transform.setScale(1 - k * 0.4, Math.max(0.01, 1 - k), 1 - k * 0.4); if (k < 1) this.w.after(0.03, step); else a.e.isActive = false; }; step(); });
      this.queueSub(a); // v1.7: dự bị tự ra thay đúng ô người vừa chết
      this.o.onUpdate?.(); });
  }
  applyStun(t, dur) { if (!t || t.dead) return; t.stun = Math.max(t.stun || 0, dur * (1 - Math.min(0.8, t.ctrlResist || 0))); }
  totalHp(side) { return this.initHp?.[side] || this.units.filter((u) => u.side === side).reduce((a, u) => a + u.maxHp, 0); }
  reserveLeft(side = "A") { return (this.reserve?.[side] || []).length; }
  /** xếp hàng thay người: chết → dự bị tiếp theo (ô 1→6) vào đúng ô, máu đầy, nộ 0 (+ tụ nộ bí kíp nếu có) */
  queueSub(dead) {
    if (this.over || !dead.side || dead.data?.boss) return;
    const q = this.reserve?.[dead.side]; if (!q?.length) return;
    const d = q.shift(); this.pendingSubs = (this.pendingSubs || 0) + 1;
    this.w.after(1.0, () => { this.pendingSubs--;
      if (this.over) return;
      const slot = dead.slot, home = this.pos(dead.side, slot);
      const u = this._mk({ ...d, slot }, dead.side, { entrant: true });
      u.setPos(home.x, home.z + (dead.side === "A" ? 2.4 : -2.4)); // chạy/nhảy từ hàng sau vào đúng ô
      u.busy = 0.85; u.cdA = Math.max(u.cdA, 0.85); // đánh bình thường từ lượt kế
      leap(u, home.x, home.z, 0.55, 1.5, () => { u.face(dead.side === "A" ? Math.PI : 0, true); });
      this.fx.runeCircle(u, dead.side === "A" ? "#3a9aff" : "#ff5a3a", 1.5, 1.1); this.fx.pillar(u, "#ffd23a", 0.9);
      this.w.floatText(u, `${u.name} ra trận!`, "#7affd4", true);
      this.o.onLog?.(`<b style="color:#7affd4">🔄 ${u.name} ra trận thay ${dead.name}!</b> (dự bị còn ${this.reserveLeft(dead.side)})`);
      this.o.onSub?.(u, dead, this.reserveLeft(dead.side));
      this.subs = (this.subs || 0) + 1;
      for (const e of this.units) if (!e.dead && e.tgt === dead) e.tgt = null; // boss/địch nhận mục tiêu mới
      this.o.onUpdate?.();
    });
  }
  pos(side, slot) { const row = slot < 3 ? 0 : 1, col = slot % 3; return { x: (col - 1) * 2.6, z: (side === "A" ? 1 : -1) * (3.6 + row * 2.6) }; }
  setup(allies, foes, reserve = {}) {
    this.clear(); this.kt = { A: 0, B: 0 };
    // v1.7 dự bị: mảng = dự bị đội ta; {reserveA, reserveB} cho PvP mã đội hình. Địch/boss thường không có dự bị.
    const R = Array.isArray(reserve) ? { A: reserve, B: [] } : { A: reserve.reserveA || [], B: reserve.reserveB || [] };
    this.reserve = { A: R.A.slice(0, 6), B: R.B.slice(0, 6) };
    this.reserveTotal = { A: this.reserve.A.length, B: this.reserve.B.length };
    this.pendingSubs = 0; this.subs = 0; this.combo = 0; this.comboT = 0; this.comboDmg = 0; this.comboBest = 0; this.boss = null; tweens(this.w);
    this.seq = []; this.seqT = 0; this.skillCd = {}; this.hints = []; this.cstats = { chains: 0, joints: 0, reactions: 0, elem: 0, role: 0 }; this.lastUlt = null; this._decayT = 0;
    try { const Sv = JSON.parse(localStorage.getItem("mvl_save_v1")); this.mySect = Sv?.char?.sect; this.myLv = Sv?.char?.lv || 1; this.ride = Sv?.ride;
      this.myName = Sv?.char?.name; this.myTitle = TITLES.find((t) => t.id === Sv?.title) || null;
      this.myTitles = (Sv?.titles || [Sv?.title]).filter(Boolean).map((id) => TITLES.find((t) => t.id === id)).filter(Boolean); } catch {}
    this.hints = this.mySect ? nextHints(this.mySect, []) : [];
    const mk = (d, side, opt = {}) => { const p = this.pos(side, d.slot);
      const a = this.w.spawn(d.model || "hero", { team: side, name: d.name, lv: d.lv, h: d.h || (d.model === "hero" ? 1.75 : 1.8), maxHp: d.hp, atk: d.atk * 2, def: d.def, crit: d.crit, tint: d.tint, x: p.x, z: p.z, boss: d.boss, hid: d.id });
      a.mdlE = a.model; Object.assign(a, { side, slot: d.slot, row: d.slot < 3 ? 0 : 1, col: d.slot % 3, spd: d.spd, rage: opt.entrant ? 0 : d.leader ? 40 : Math.random() * 20, skill: d.skill, melee: d.melee, vs: d.vfx || "vodang", data: d, model: d.model || "hero", stun: 0, cdA: Math.random() * 0.8, busy: 0, br: {} });
      a.home = p; a.face(side === "A" ? Math.PI : 0, true);
      a.ui.className = "hud3d unit " + (side === "A" ? "ally" : d.boss ? "boss" : "foe"); a.ui.querySelector(".nm").innerHTML = "";
      this.fx.footRing(a, side === "A" ? ["#3a9aff", "#c06bff", "#ff9a2a", "#ff3a4a", "#19d3da", "#ff4dd8", "#ffd700"][d.q ?? 0] : "#ff3a3a");
      this.units.push(a); a.atkN = 0; a.data = a.data || d; a.dodge = d.dodge ?? ({ ctrl: 0.08, dps: 0.05, heal: 0.05, tank: 0.03 }[d.role] || 0.04); a.lifesteal = d.lifesteal ?? (d.vfx === "magiao" ? 0.06 : 0); a.resist = d.resist || 0;
      for (const k of ["armorPen","critResist","critDmg","accuracy","ctrlResist","cdr","aoeDmg","buffEff","rageDrain","reflect","bossDmg","dmgReduce","rageGain","healEff","freeze","burn"]) a[k] = d[k] || 0;
      a.ttFx = d.ttFx || null; a.csFx = d.csFx || null; a.titleId = d.titleId || null;
      a.aoe = d.aoe || null; a.buffSk = d.buffSk || null; a.aoeCd = 2 + Math.random() * 2; a.buffCd = 2 + Math.random() * 4; a.he = d.he || SECT[d.sect]?.he || SECT[d.vfx]?.he || a.he; a.bkFx = d.bkFx || {};
      a.data.entrant = !!opt.entrant;
      if (a.bkFx.rageStart) a.rage = Math.min(100, a.rage + a.bkFx.rageStart); // bí kíp tụ nộ đầu trận áp cả người thay (nộ nền 0)
      if (side === "A" && a.bkFx.shieldStart) a.shield = (a.shield || 0) + a.maxHp * a.bkFx.shieldStart; if (d.boss && side === "B" && !this.boss) { this.boss = a; a.phase = 0; a.slamT = 5; }
      return a; };
    this._mk = mk;
    allies.forEach((d) => mk(d, "A")); foes.forEach((d) => mk(d, "B"));
    this.initHp = { A: this.units.filter((u) => u.side === "A").reduce((a, u) => a + u.maxHp, 0),
      B: this.units.filter((u) => u.side === "B").reduce((a, u) => a + u.maxHp, 0) };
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
  run() { this.over = false; this.t = 0; this.sectT = 6; this.sectIdx = 0;
    this.o.onLog?.(this.myTitles?.length ? this.myTitles.map((t) => `<b style="color:${t.color}">「${t.name}」</b>`).join(" ") + ` ${this.myName || ""} khai chiến!` : "Khai chiến!");
    if (this.ride) { this.o.onMount?.(); this.combo = 5; this.comboT = 2.4; this.comboBest = 5; this.o.onLog?.("<b style=\"color:#ffd23a\">Thú cưỡi xung phong mở chuỗi x5!</b>"); this.o.onCombo?.(5, this); } return new Promise((res) => (this._done = res)); }
  finish() { if (this.over || this.pendingSubs > 0) return; this.over = true; const win = this.alive("A").length > 0 && !this.alive("B").length;
    for (const u of this.units) if (!u.dead) { u.play("idle", { force: true }); if (u.side === (win ? "A" : "B")) this.w.after(Math.random() * 0.3, () => cheer(u)); }
    const cst = { best: this.comboBest || 0, chains: this.cstats?.chains || 0, joints: this.cstats?.joints || 0, reactions: this.cstats?.reactions || 0, elem: this.cstats?.elem || 0, role: this.cstats?.role || 0 };
    try { const old = JSON.parse(localStorage.getItem("mvl_combo_v1")) || {}; const rec = { best: Math.max(old.best || 0, cst.best), chains: (old.chains || 0) + cst.chains, joints: (old.joints || 0) + cst.joints, reactions: (old.reactions || 0) + cst.reactions, elem: (old.elem || 0) + cst.elem, role: (old.role || 0) + cst.role };
      localStorage.setItem("mvl_combo_v1", JSON.stringify(rec)); cst.record = rec.best; } catch {}
    this.combo = 0; this.o.onCombo?.(0, this);
    // deaths = người CHÍNH chết (luật sao 3 sao giữ nguyên như cũ); deathsAll gồm cả dự bị đã vào sân
    const mainDead = this.units.filter((u) => u.side === "A" && u.dead && !u.data?.entrant).length;
    const allDead = this.units.filter((u) => u.side === "A" && u.dead).length;
    const fielded = [...new Set(this.units.filter((u) => u.side === "A").map((u) => u.data?.id).filter(Boolean))];
    this.w.after(0.9, () => this._done?.({ win, round: Math.round(this.t), time: this.t, deaths: mainDead, deathsAll: allDead,
      subs: this.subs || 0, reserveLeft: this.reserveLeft("A"), fielded, combo: cst })); }
  tick(dt) {
    if (this.over || !this.units.length) return; this.t += dt; this.o.onTime?.(this.t);
    const aOut = !this.alive("A").length && !this.reserveLeft("A") && !this.pendingSubs;
    const bOut = !this.alive("B").length && !this.reserveLeft("B") && !this.pendingSubs;
    if (aOut || bOut || this.t >= this.limit) return this.finish();
    if (this.combo && (this.comboT -= dt) <= 0) { this._decayT += dt; if (this._decayT >= 0.7) { this._decayT = 0; this.combo = Math.floor(this.combo / 2); this.comboT = 0.7; if (this.combo < 3) { this.combo = 0; this.comboDmg = 0; } this.o.onCombo?.(this.combo, this); } }
    for (const k of Object.keys(this.skillCd || {})) if (this.skillCd[k] > 0) this.skillCd[k] -= dt;
    if (this.seq?.length && (this.seqT -= dt) <= 0) { this.seq = []; this.hints = this.mySect ? nextHints(this.mySect, []) : []; this.o.onHints?.(this.hints); }
    if (this.boss && !this.boss.dead) this.bossAI(this.boss, dt);
    this.sectSkillTick(dt); this.skillTickV18(dt);
    if (this.pet) this.petTick(dt);
    for (const u of this.units) {
      if (u.dead) continue; u.cdA -= dt;
      if (u.dot > 0) { u.dotT = (u.dotT || 0) + dt; if (u.dotT >= 1) { u.dotT = 0; u.dot--; this.w.damage(u.dotSrc, u, 0, { fixed: Math.round(u.dotV), noFx: true, color: "#b07aff" }); if (u.dead) continue; } }
      for (const k of Object.keys(u.br)) if ((u.br[k] -= dt) <= 0) { delete u.br[k]; delete u.buffs["b_" + k]; }
      if (u.busy > 0) { u.busy -= dt; continue; }
      if (u.stun > 0) { u.stun -= dt; u.play("idle"); continue; }
      if (u.side === "A" && u.bkFx) { if (u.bkFx.rageTick) u.rage = Math.min(100, u.rage + u.bkFx.rageTick * dt);
        if (u.bkFx.healTick) u.hp = Math.min(u.maxHp, u.hp + u.maxHp * u.bkFx.healTick * dt); }
      if (u.rage >= 100 - (u.bkFx?.ultCost || 0) && (u.side === "B" || this.auto || u.queued)) { this.ult(u); continue; }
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
  cm(u) { if (u.side !== "A") return 1; const tr = tierOf(this.combo); const b = tr ? tr.bonus : Math.min(0.04, this.combo * 0.004); return 1 + b * (this.auto ? 0.8 : 1); }
  attack(u, t) {
    u.cdA = 1.45 * 100 / u.spd * (0.9 + Math.random() * 0.2); u.state = "attack"; u.faceTo(t); u.atkN++;
    const col = (VS[u.vs] || VS.vodang).colors.main, combos = MODELS[u.model]?.combo;
    if (u.atkN % 3 === 0 && combos?.length && u.melee) { // chuỗi liên kích: 3 đòn liền bằng clip combo của model
      u.busy = 1.15; u.cdA += 0.5; this.playFit(u, rnd(combos), 1.1); this.w.floatText(u, "Liên Kích!", "#ffd23a", true);
      [0.25, 0.55, 0.85].forEach((tt, i) => this.w.after(tt, () => { if (u.dead || t.dead) return; this._strong = i === 2; this.w.damage(u, t, 0.6 * this.cm(u)); this._strong = false; this.fx.spark(t, col, (t.boss ? 1.6 : 1) * (i === 2 ? 1.6 : 1)); if (i === 2) this.w.shake = 0.12; u.rage = Math.min(100, u.rage + 10); this.o.onUpdate?.(); }));
      this.w.after(1.1, () => { if (u.state === "attack") u.state = "idle"; }); return; }
    u.busy = 0.5; this.playFit(u, u.clip("atk"), 0.55); const step = u.atkN % 3, stepMul = [1.25, 0.9, 1.05][step];
    if (u.side === "A" && step === 0 && this.combo >= 5) this.w.floatText(u, "Kết Liễu!", "#ffd23a");
    this.w.after(0.26, () => { if (u.dead || t.dead) return;
      const hit = () => { if (t.dead) return; this.w.damage(u, t, stepMul * this.cm(u)); this.applyState(u, t); this.fx.spark(t, col, t.boss ? 1.6 : 1); u.rage = Math.min(100, u.rage + 20 * (1 + (u.rageGain || 0))); this.o.onUpdate?.(); };
      if (u.melee) hit(); else this.fx.bolt({ x: u.x, z: u.z }, { x: t.x, z: t.z }, col, 0.28, hit); });
    this.w.after(0.5, () => { if (u.state === "attack") u.state = "idle"; });
  }
  /** v1.3: tung kỹ năng phái (bấm tay ở thanh chiêu hoặc auto xoay vòng); ghi chuỗi liên chiêu */
  castSectSkill(slot, manual = false) {
    let S = null; try { S = JSON.parse(localStorage.getItem("mvl_save_v1")); } catch {}
    const sect = S?.char?.sect, lv = S?.char?.lv || 1; if (!sect) return false;
    const kit = SKILL_KIT[slot]; if (!kit || lv < kit.unlock) return false;
    if ((this.skillCd[slot] || 0) > 0) return false;
    this.skillCd[slot] = [5, 8, 14, 20, 14, 20, 26, 30, 45][slot] * (1 - Math.min(0.5, this.units.find(x => x.data?.leader)?.cdr || 0));
    const sk = skillInfo(sect, slot, S.skills?.[slot] || 1);
    const allies = this.alive("A"), foes = this.alive("B"); if (!allies.length || !foes.length) return false;
    const caster = allies.find((u) => u.data?.leader) || allies[0], W = this.w, V = (VS[sect] || VS.vodang).colors;
    W.floatText(caster, sk.name + "!", "#d68aff", true); this.o.onLog?.(`<b>Kỹ năng phái</b>: <b style="color:#d68aff">${sk.name}</b>${manual ? " (bấm tay)" : ""}`);
    this.o.onSectSkill?.(sect, slot, sk); // v1.5 SE riêng chiêu phái+slot
    this.fx.runeCircle(caster, V.main, 2.2, 1.2); this.fx.pillar(caster, V.main, 1.0);
    const atkBase = allies.reduce((a, u) => a + u.atk, 0) / allies.length, pow = manual ? 1 : 0.85, fx = sk.evoFx || {};
    if (sk.evo?.length) this.o.onLog?.(`<span class="small">Tiến hóa: ${sk.evo.map((e) => e.name).join(" · ")} (${sk.heIcon || ""} hệ ${sk.he})</span>`);
    const evoSupport = (a) => { if (fx.heal) W.heal(a, a.maxHp * fx.heal * pow);
      if (fx.shield) { a.shield = (a.shield || 0) + a.maxHp * fx.shield; W.floatText(a, "Khiên", "#8ad8ff"); }
      if (fx.rage) a.rage = Math.min(100, a.rage + fx.rage);
      if (fx.reflect) { a.br = a.br || {}; a.br.guard = sk.dur || 10; a.buffs["b_guard"] = { reflect: fx.reflect }; }
      if (fx.atkBuff) { a.br = a.br || {}; a.br.evo = 8; a.buffs["b_evo"] = { atk: fx.atkBuff }; } };
    if (sk.kind === "heal") { for (const a of allies) { a.stun = 0; a.dot = 0; a.states = {}; W.heal(a, a.maxHp * 0.18 * pow); evoSupport(a); } }
    else if (sk.kind === "guard" || sk.kind === "buff") { for (const a of allies) { a.br = a.br || {}; a.br.sect = sk.dur || 10; a.buffs["b_sect"] = { def: 0.35, atk: 0.12 }; W.heal(a, a.maxHp * 0.06 * pow); evoSupport(a); } }
    else if (sk.kind === "stun" || sk.kind === "single") { const t = foes[0]; this.reactCheck(caster, t, sect);
      const dealt = W.damage(caster, t, sk.mult * 0.7 * pow); this.applyState(caster, t, sect);
      if (fx.lifesteal && dealt) W.heal(caster, dealt * fx.lifesteal);
      const st = (sk.kind === "stun" ? 2 : 0) + (fx.stun || 0); if (!t.dead && st) this.applyStun(t, t.boss ? st * 0.4 : st);
      if (fx.dot && !t.dead) { t.dot = fx.dot; t.dotV = caster.atk * 0.25; t.dotSrc = caster; }
      if (fx.extra) { const o = foes.find((e) => e !== t && !e.dead); if (o) { W.damage(caster, o, sk.mult * 0.35 * pow); if (fx.stun && !o.boss) this.applyStun(o, 1); } } }
    else { const c = foes.reduce((a, e) => ({ x: a.x + e.x / foes.length, z: a.z + e.z / foes.length }), { x: 0, z: 0 });
      W.vfx.play(sect, "explosion", { at: new Vector3(c.x, 0, c.z), radius: 2.4 + (fx.radius || 0), shake: 0.3 });
      const hitAll = (mul) => { for (const e of [...this.alive("B")]) { this.reactCheck(caster, e, sect);
        W.damage(caster, e, (sk.mult || 1.2) * mul * pow * (atkBase / Math.max(1, caster.atk))); this.applyState(caster, e, sect);
        if (fx.dot && !e.dead) { e.dot = fx.dot; e.dotV = caster.atk * 0.25; e.dotSrc = caster; }
        if (fx.stun && !e.dead) this.applyStun(e, e.boss ? fx.stun * 0.4 : fx.stun); } };
      hitAll(0.45); if (fx.wave) W.after(0.55, () => hitAll(0.45 * fx.wave)); }
    this.onSkillCast(slot, manual);
    this.o.onUpdate?.(); return true;
  }
  sectSkillTick(dt) {
    if ((this.sectT -= dt) > 0) return; this.sectT = 12;
    const slots = SKILL_KIT.filter((k) => k.slot >= 4 && (this.myLv || 1) >= k.unlock && (this.skillCd[k.slot] || 0) <= 0).map((k) => k.slot);
    if (!slots.length) return;
    const hinted = slots.find((x) => this.hints.includes(x));
    const slot = hinted ?? slots[this.sectIdx++ % slots.length];
    this.castSectSkill(slot, false);
  }
  /** ghi chiêu vào chuỗi, khớp liên chiêu phái thì kích hoạt thưởng chuỗi */
  onSkillCast(slot, manual) {
    if (!this.mySect) return;
    this.seq = [...(this.seq || []), slot].slice(-6); this.seqT = 9;
    const chain = matchChain(this.mySect, this.seq);
    this.hints = nextHints(this.mySect, this.seq); this.o.onHints?.(this.hints);
    if (chain) { this.seq = []; this.hints = nextHints(this.mySect, []); this.o.onHints?.(this.hints); this.triggerChain(chain, manual); }
    else this.o.onChainStep?.(this.mySect, this.seq.length); // v1.5 mở chuỗi/nối bước tăng cao độ
  }
  triggerChain(chain, manual) {
    const W = this.w, allies = this.alive("A"), foes = this.alive("B"); if (!allies.length || !foes.length) return;
    const caster = allies.find((u) => u.data?.leader) || allies[0], len = chain.seq.length;
    const mult = [0, 0, 0.55, 0.95, 1.45, 1.9][len] * (manual ? 1 : 0.8);
    this.cstats.chains++;
    this.o.onChain?.("LIÊN CHIÊU", chain.name, `${chain.seq.map((x) => x + 1).join(" → ")} · ${chain.desc || ""}`, { type: "chain", sect: this.mySect, len, ult: chain.seq.includes(8) || len >= 4 });
    this.o.onLog?.(`<b style="color:#ffd23a">Liên chiêu: ${chain.name}</b> (chuỗi ${len} chiêu${manual ? ", bấm tay" : ", tự động"})`);
    this.dim(true); W.after(1.2, () => this.dim(false)); W.shake = 0.35;
    const c = foes.reduce((a, e) => ({ x: a.x + e.x / foes.length, z: a.z + e.z / foes.length }), { x: 0, z: 0 });
    this.fx.runeCircle(c, "#ffd23a", 2 + len * 0.5, 1.3); this.fx.swordRain(c, "#ffd23a", 3.2, 14 + len * 6, 1.1);
    W.after(0.55, () => { for (const e of this.alive("B")) { const cap = e.boss ? e.maxHp * 0.1 : Infinity; const before = e.hp;
        this._strong = true; W.damage(caster, e, mult * this.cm(caster)); this._strong = false;
        if (before - e.hp > cap && !e.dead) e.hp = before - cap; // trần chống one-shot boss
        this.applyState(caster, e, this.mySect); }
      if (chain.fx === "heal") for (const a of this.alive("A")) W.heal(a, a.maxHp * 0.08);
      if (chain.fx === "buff") for (const a of this.alive("A")) { a.br = a.br || {}; a.br.chain = 8; a.buffs["b_chain"] = { atk: 0.18, def: 0.1 }; }
      if (chain.fx === "rage") for (const a of this.alive("A")) a.rage = Math.min(100, a.rage + 25);
      if (chain.fx === "debuff") for (const e of this.alive("B")) if (!e.boss) this.applyStun(e, 1.2);
      this.o.onUpdate?.(); });
  }
  /** trạng thái nguyên tố trên mục tiêu (độc/lửa/băng/chảy máu) phục vụ phản ứng */
  applyState(src, t, sectId) {
    if (!t || t.dead || src?.side !== "A") return;
    const atk = ELEMENT[sectId || src.data?.sect || this.mySect]?.atk; if (!atk) return;
    const st = { poison: "poison", fire: "burn", ice: "freeze", physical: "bleed" }[atk]; if (!st) return;
    t.states = t.states || {}; if (Math.random() < 0.55) t.states[st] = 5;
  }
  reactCheck(src, t, sectId) {
    if (!t || t.dead || src?.side !== "A" || (t.reactCd || 0) > this.t) return;
    const by = ELEMENT[sectId || src.data?.sect || this.mySect]?.atk; if (!by) return;
    const has = { ...(t.states || {}), stun: t.stun > 0 ? 1 : 0, poison: (t.dot > 0 || t.states?.poison) ? 1 : 0 };
    const r = REACTIONS.find((x) => x.by === by && has[x.need]); if (!r) return;
    t.reactCd = this.t + 4; if (t.states) delete t.states[r.need]; if (r.need === "poison") t.dot = 0;
    this.cstats.reactions++;
    this.o.onChain?.("PHẢN ỨNG", r.name, r.desc || "", { type: "react", id: r.id });
    this.o.onLog?.(`<b style="color:#7affd4">Phản ứng: ${r.name}</b> lên ${t.name}`);
    this.w.floatText(t, r.name + "!", "#7affd4", true); this.fx.spark(t, "#7affd4", 1.8);
    const cap = t.boss ? t.maxHp * 0.06 : Infinity, before = t.hp;
    this._strong = true; this.w.damage(src, t, (r.mult || 0.8) * this.cm(src)); this._strong = false;
    if (before - t.hp > cap && !t.dead) t.hp = before - cap;
    if (r.id === "drain" || by === "drain") { this.w.heal(src, src.maxHp * 0.05); this.o.onDrain?.(); }
  }
  /** hợp kích ngũ hành + vai trò khi hai tuyệt kỹ nối nhau trong 4 giây */
  ultCombo(u) {
    const sect = u.data?.sect, role = u.data?.role, now = this.t, prev = this.lastUlt;
    this.lastUlt = { sect, role, t: now, name: u.name };
    if (!prev || now - prev.t > 4 || prev.name === u.name) return;
    const he1 = ELEMENT[prev.sect]?.he, he2 = ELEMENT[sect]?.he;
    if (he1 && he2 && SINH[he1] === he2) { this.cstats.elem++; this.o.onChain?.("HỢP KÍCH NGŨ HÀNH", `${he1} sinh ${he2}`, `${prev.name} ✦ ${u.name} · đội +nộ, địch chịu thêm sát thương`, { type: "joint", kind: "elem-sinh" });
      for (const a of this.alive("A")) a.rage = Math.min(100, a.rage + 15);
      for (const e of this.alive("B")) this.w.damage(u, e, 0.5 * this.cm(u)); }
    else if (he1 && he2 && KHAC[he1] === he2) { this.cstats.elem++; this.o.onChain?.("HỢP KÍCH NGŨ HÀNH", `${he1} khắc ${he2}`, `${prev.name} ✦ ${u.name} · phá giáp địch`, { type: "joint", kind: "elem-khac" });
      for (const e of this.alive("B")) { e.br = e.br || {}; e.br.phagia = 6; e.buffs["b_phagia"] = { def: -0.3 }; this.w.floatText(e, "Phá Giáp", "#ffb03a"); } }
    if (prev.role === "tank" && role === "dps") { this.cstats.role++; this.o.onChain?.("COMBO VAI TRÒ", "Giữ Chân Bùng Nổ", `${prev.name} giữ chân → ${u.name} bùng nổ`, { type: "joint", kind: "role" });
      const t = this.pickTarget(u); if (t) this.w.damage(u, t, 0.9 * this.cm(u)); }
    if (prev.role === "ctrl" && role === "dps") { this.cstats.role++; this.o.onChain?.("COMBO VAI TRÒ", "Khóa Chặt Kết Liễu", `${prev.name} khống chế → ${u.name} kết liễu`, { type: "joint", kind: "role" });
      const t = this.pickTarget(u); if (t) { this.w.damage(u, t, 0.8 * this.cm(u)); if (!t.boss) this.applyStun(t, 1); } }
    if (role === "heal" && this.alive("A").some((a) => a.hp / a.maxHp < 0.35)) { this.cstats.role++; this.o.onChain?.("COMBO VAI TRÒ", "Cứu Nguy Hồi Xuân", `${u.name} cứu nguy đội hình`, { type: "joint", kind: "role" });
      for (const a of this.alive("A")) this.w.heal(a, a.maxHp * 0.08); }
  }
  /** boss: đòn Chấn Địa báo trước bằng vòng đỏ, nổi giận dưới 50% máu, gọi thủ hạ dưới 30% */
  bossAI(b, dt) {
    const W = this.w, r = b.hp / b.maxHp;
    if (b.phase === 0 && r < 0.5) { b.phase = 1; b.atk *= b.data.trip ? 1.15 : 1.3; enrage(b); W.floatText(b, "Cuồng Nộ!", "#ff3a3a", true); W.shake = 0.4; this.o.onBoss?.(b, "rage"); if (b.data.lines?.[1]) this.say(b, b.data.lines[1], 3); this.fx.pillar(b, "#ff2a2a", 1.2); }
    if (!b.summoned && r < 0.3 && b.data.minions?.length) { b.summoned = true; this.o.onBoss?.(b, "summon"); W.floatText(b, "Gọi thủ hạ!", "#ffb03a", true);
      b.data.minions.slice(0, b.data.trip ? 1 : 2).forEach((k, i) => { const f = FOES[k]; if (!f || !W.res[f.model]) return; const d = foeStats({ ...f, key: k, lv: b.data.lv, slot: 3 + i * 2, boss: false }); const m = this._mk(d, "B");
        m.setPos(b.x + (i ? 1.6 : -1.6), b.z - 0.8); this.fx.runeCircle(m, "#ff5a2a", 1.4, 1); this.fx.pillar(m, "#ff7a3a", 0.8); }); }
    if ((b.data.lv || 0) >= 60 && !b.chainBusy) { b.chainT = (b.chainT ?? 14) - dt;
      if (b.chainT <= 0) { b.chainT = 16; if (this.combo >= 20) { W.floatText(b, "Liên chiêu bị phá!", "#ffe14a", true); this.o.onLog?.(`<b style="color:#ffe14a">Combo x${this.combo} phá liên chiêu của ${b.name}!</b>`); }
        else { b.chainBusy = true; this.o.onBoss?.(b, "warn"); W.floatText(b, "⚠ Liên chiêu địch!", "#ff6a3a", true); this.fx.runeCircle(b, "#ff2a1a", 2.2, 1.2);
          W.after(1.2, () => { b.chainBusy = false; if (b.dead) return; const T2 = this.alive("A").slice(0, 2);
            T2.forEach((e, i) => W.after(i * 0.45, () => { if (!e.dead && !b.dead) { this._strong = i === 1; W.damage(b, e, (i === 1 ? 1.3 : 0.9) * (b.data.trip ? 0.75 : 1)); this._strong = false; } })); }); } } }
    if (b.busy > 0 || b.stun > 0 || (b.slamT -= dt) > 0) return;
    b.slamT = b.data.trip ? (b.phase ? 8 : 10) : (b.phase ? 5.5 : 7.5); const T = this.alive("A").sort(() => Math.random() - 0.5).slice(0, b.data.trip ? (b.phase ? 2 : 1) : (b.phase ? 3 : 2)); if (!T.length) return;
    const spots = T.map((t) => ({ x: t.x, z: t.z })); b.busy = 1.9; b.state = "attack"; this.o.onBoss?.(b, "cast");
    W.floatText(b, "Chấn Địa!", "#ff6a3a", true); if (b.mdef?.anims.cast) b.play("cast", { force: true }); else if (b.mdef?.anims.taunt) b.play("taunt", { force: true });
    for (const p of spots) this.fx.runeCircle(p, "#ff2a1a", 1.9, 1.3);
    W.after(1.2, () => { if (b.dead) return; const C = MODELS[b.model]?.combo; if (C?.length) this.playFit(b, rnd(C), 0.8); W.shake = 0.5;
      for (const p of spots) { W.vfx.play(b.vs, "explosion", { at: new Vector3(p.x, 0, p.z), radius: 1.6 }); for (const e of this.alive("A")) if (Math.hypot(e.x - p.x, e.z - p.z) < 2) { this._strong = true; W.damage(b, e, b.data.trip ? 1.05 : 1.5); this._strong = false; } } });
    W.after(1.9, () => { if (b.state === "attack") b.state = "idle"; });
  }

  /** v1.8: áp buff có trần tổng mỗi chỉ số BUFF_CAP (35%), không cộng dồn vô hạn */
  applyBuffCapped(a, key, fx, dur, label) {
    const capped = {};
    for (const [k, v] of Object.entries(fx || {})) {
      let cur = 0; for (const [bk, b] of Object.entries(a.buffs || {})) if (bk !== key && b[k]) cur += b[k];
      capped[k] = Math.max(0, Math.min(v, BUFF_CAP - cur));
    }
    a.buffs[key] = { t: dur, ...capped, label };
    if (label) this.w.floatText(a, label, "#ffe9a0");
    return capped;
  }
  /** v1.8 Skill AOE đệ tử: chỉ tung khi ĐÃ HỌC bằng KNB (aoe.learned), hồi chiêu + tốn 30 nộ, không thay tuyệt kỹ */
  castAoe(u) {
    const aoe = u.aoe; if (!aoe?.learned || u.dead) return false;
    const foes = this.alive(this.enemy(u)); if (!foes.length) return false;
    u.aoeCd = 14 * (1 - Math.min(0.5, u.cdr || 0)); u.rage = Math.max(0, u.rage - 30); u.busy = Math.max(u.busy || 0, 0.9);
    const W = this.w, V = (VS[u.vs] || VS.vodang).colors;
    const t = (u.tgt && !u.tgt.dead && u.tgt) || this.pickTarget(u);
    let targets;
    if (aoe.shape === "row") targets = foes.filter((e) => e.row === (t?.row ?? 0));
    else if (aoe.shape === "col") targets = foes.filter((e) => e.col === (t?.col ?? 1));
    else targets = [...foes];
    targets = targets.slice(0, aoe.targets);
    if (!targets.length) targets = foes.slice(0, aoe.targets);
    W.floatText(u, aoe.name + " Lv" + aoe.lv + "!", "#ffb03a", true);
    this.o.onLog?.(`<b style="color:#ffb03a">AOE ${u.name}</b>: ${aoe.name} Lv${aoe.lv}${aoe.tier >= 2 ? " bậc cao" : ""} trúng ${targets.length} mục tiêu`);
    this.o.onAoe?.(u, aoe, targets.length);
    const c = targets.reduce((a, e) => ({ x: a.x + e.x / targets.length, z: a.z + e.z / targets.length }), { x: 0, z: 0 });
    const lowFx = (() => { try { return JSON.parse(localStorage.getItem("mvl_save_v1"))?.settings?.quality === "low"; } catch { return false; } })();
    this.fx.swordRain(c, V.main, aoe.shape === "all" ? 4.4 : 3, lowFx ? 8 : 20, 1.1);
    W.vfx.play(u.vs, "explosion", { at: new Vector3(c.x, 0, c.z), radius: aoe.shape === "all" ? 3 : 2.2, shake: 0.25 });
    const hit = (mul) => { for (const e of targets) { if (e.dead) continue;
      const before = e.hp; W.damage(u, e, aoe.mult * mul * this.cm(u), { aoe: true });
      if (e.boss && before - e.hp > e.maxHp * 0.08 && !e.dead) e.hp = before - e.maxHp * 0.08; // trần sát thương AOE lên boss 8%/đợt
      if (aoe.lv >= 50 && !e.dead) { // hiệu ứng phụ theo hệ từ mốc 50
        if (aoe.he === "Hỏa" || aoe.he === "Mộc") { e.dot = 3; e.dotV = u.atk * 0.18; e.dotSrc = u; }
        else if (aoe.he === "Thủy" || aoe.he === "Thổ") this.applyStun(e, e.boss ? 0.4 : 1);
        else if (aoe.he === "Kim") W.heal(u, Math.max(0, before - e.hp) * 0.15);
      }
      this.applyState(u, e, u.data?.sect); } };
    W.after(0.45, () => { hit(1); if (aoe.lv >= 200) W.after(0.55, () => hit(0.5)); }); // mốc 200 đợt hai
    this.o.onUpdate?.(); return true;
  }
  /** v1.8 Skill Buff đệ tử: theo vai trò/phạm vi, icon + lượt còn trên đầu, trần buff 35% */
  castBuffSk(u) {
    const b = u.buffSk; if (!b || u.dead) return false;
    u.buffCd = 20 * (1 - Math.min(0.5, u.cdr || 0));
    const allies = this.alive(u.side);
    const targets = b.scope === "row" ? allies.filter((a) => a.row === 0)
      : b.scope === "back" ? allies.filter((a) => a.row === 1) : allies;
    const list = targets.length ? targets : allies;
    this.w.floatText(u, b.name + " Lv" + b.lv + "!", "#7affd4", true);
    this.o.onLog?.(`<b style="color:#7affd4">Buff ${u.name}</b>: ${b.name} Lv${b.lv} (${b.scopeName}, ${b.dur}s)`);
    this.o.onBuffSk?.(u, b, list.length);
    for (const a of list) {
      this.applyBuffCapped(a, "b_hero_" + (u.data?.id || u.name), Object.fromEntries(Object.entries(b.fx || {}).map(([k,v]) => [k, v * (1 + (u.buffEff || 0))])), b.dur, "✨" + b.name.slice(0, 8));
      if (b.shield) a.shield = (a.shield || 0) + a.maxHp * b.shield * (1 + (u.buffEff || 0));
      if (b.healTick) a.buffHeal = { v: b.healTick, t: b.dur };
      if (b.cleanse) { a.stun = 0; a.dot = 0; a.states = {}; a.debuffs = {}; }
      if (b.rage) a.rage = Math.min(100, a.rage + b.rage);
      this.fx.pillar(a, "#7affd4", 0.8);
    }
    this.o.onUpdate?.(); return true;
  }
  /** v1.8 buff đặc trưng phái chưởng môn: bấm tay (bhud) + auto khi đội máu thấp; hồi chiêu 30s */
  castSectBuff(manual = false) {
    let S = null; try { S = JSON.parse(localStorage.getItem("mvl_save_v1")); } catch {}
    const sect = S?.char?.sect, def = SECT_BUFF2[sect]; if (!def) return false;
    if ((this.sectBuffCd || 0) > 0) return false;
    const allies = this.alive("A"); if (!allies.length) return false;
    this.sectBuffCd = 30 * (1 - Math.min(0.5, this.units.find(x => x.data?.leader)?.cdr || 0));
    const lv = Math.max(1, Math.min(200, S.sectBuffLv || 1)), v = sectBuffVal(lv), dur = 10 + Math.floor(lv / 50) * 2;
    const caster = allies.find((u) => u.data?.leader) || allies[0];
    this.w.floatText(caster, def.name + " Lv" + lv + "!", "#ffd23a", true);
    this.o.onLog?.(`<b style="color:#ffd23a">Buff phái</b>: ${def.name} Lv${lv}${manual ? " (bấm tay)" : " (tự động)"} — ${def.desc}`);
    this.o.onSectBuff?.(sect, lv);
    const fxByKind = { shield: { def: v }, atk: { atk: v }, spd: { dodge: v * 0.6, crit: v * 0.4 },
      poison: { atk: v * 0.7 }, heal: { def: v * 0.5 }, cleanse: { def: v * 0.4 }, rage: { atk: v * 0.5 },
      guard: { def: v, atk: v * 0.5 }, drain: { atk: v * 0.7 } };
    for (const a of allies) {
      this.applyBuffCapped(a, "b_sectbuff", fxByKind[def.kind] || { atk: v }, dur, "🛡️" + def.name.slice(0, 8));
      if (def.kind === "shield") a.shield = (a.shield || 0) + a.maxHp * (0.08 + v);
      if (def.kind === "heal") { this.w.heal(a, a.maxHp * (0.1 + v)); a.stun = 0; a.dot = 0; a.states = {}; a.debuffs = {}; }
      if (def.kind === "cleanse") { a.stun = 0; a.dot = 0; a.states = {}; a.debuffs = {}; a.rage = Math.min(100, a.rage + 20 + lv / 10); }
      if (def.kind === "rage") a.rage = Math.min(100, a.rage + 25 + lv / 8);
      if (def.kind === "drain") a.buffs.b_sectbuff.lifesteal = v * 0.5;
      if (def.kind === "poison") a.poisonBuffT = dur;
      this.fx.pillar(a, "#ffd23a", 0.9);
    }
    this.o.onUpdate?.(); return true;
  }
  skillTickV18(dt) {
    if (this.sectBuffCd > 0) this.sectBuffCd -= dt;
    // auto buff phái khi đội máu thấp (<55%) hoặc mỗi ~35s nếu đang auto
    const A = this.alive("A");
    if (A.length && (this.sectBuffCd || 0) <= 0 && this.t > 4) {
      const pct = A.reduce((a, u) => a + Math.max(0, u.hp), 0) / Math.max(1, this.initHp?.A || 1);
      if (pct < 0.55) this.castSectBuff(false);
    }
    for (const u of this.units) {
      if (u.dead) continue;
      if (u.buffHeal && (u.buffHeal.t -= dt) > 0) u.hp = Math.min(u.maxHp, u.hp + u.maxHp * u.buffHeal.v * dt);
      if (u.poisonBuffT > 0) u.poisonBuffT -= dt;
      if (u.side !== "A" || u.busy > 0 || u.stun > 0) continue;
      if (u.aoe?.learned) { u.aoeCd -= dt; if (u.aoeCd <= 0 && u.rage >= 30 && this.alive("B").length >= 2) { this.castAoe(u); continue; } }
      if (u.buffSk) { u.buffCd -= dt; if (u.buffCd <= 0) this.castBuffSk(u); }
    }
    // icon buff + số giây còn lại trên đầu nhân vật
    if ((this._tagT = (this._tagT || 0) - dt) <= 0) { this._tagT = 0.5;
      for (const u of this.units) { if (!u.ui) continue;
        let tag = u.ui.querySelector(".buffTag");
        const bs = Object.entries(u.buffs || {}).filter(([, b]) => b.label && (b.t ?? 0) > 0 && b.t < 1e8);
        if (!bs.length) { if (tag) tag.remove(); continue; }
        if (!tag) { tag = document.createElement("span"); tag.className = "buffTag"; u.ui.appendChild(tag); }
        tag.textContent = bs.slice(0, 2).map(([, b]) => b.label + " " + Math.ceil(b.t) + "s").join(" · ");
      } }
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
    if (u.side === "A") { this.joint(u, t); this.ultCombo(u); if (t) { this.reactCheck(u, t, u.data?.sect); this.applyState(u, t, u.data?.sect); } }
    // v1.5 PvP: AI đối thủ cũng nối liên chiêu môn phái (banner + SE chainBurst + log)
    if (u.side === "B" && u.data?.sect && CHAINS[u.data.sect] && Math.random() < 0.45) {
      const ch = CHAINS[u.data.sect][Math.floor(Math.random() * CHAINS[u.data.sect].length)];
      this.o.onChain?.("LIÊN CHIÊU ĐỊCH", ch.name, `${u.name} · ${ch.seq.map((x) => x + 1).join(" → ")}`, { type: "chain", sect: u.data.sect, len: ch.seq.length, ult: ch.seq.length >= 4 });
      this.o.onLog?.(`<b style="color:#ff9a5a">Liên chiêu địch: ${ch.name}</b> (${u.name})`); }
    const center = (L) => L.reduce((a, b) => ({ x: a.x + b.x / L.length, z: a.z + b.z / L.length }), { x: 0, z: 0 });
    const area = (c, r) => this.alive(E).filter((e) => Math.hypot(e.x - c.x, e.z - c.z) < r);
    switch (sk.kind) {
      case "single": case "stun": case "drain": if (!t) break;
        W.after(0.45, () => { if (t.dead) return; fx.beam(u, t, V.main, 0.7); W.vfx.play(u.vs, "explosion", { at: new Vector3(t.x, 0, t.z), radius: 1.2 }); const hp0 = t.hp; W.damage(u, t, sk.mult); W.shake = 0.3;
          if (sk.kind === "stun" && !t.dead) { this.applyStun(t, 2); W.vfx.status("choang", t.e, { loop: false, duration: 2, height: t.h + 0.2 }); }
          if (sk.kind === "drain") { W.heal(u, (hp0 - t.hp) * 0.6); this.o.onDrain?.(); } }); break;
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
    if (sk.pathStun && t && !t.dead) W.after(0.5, () => { if (!t.dead) { this.applyStun(t, t.boss ? sk.pathStun * 0.4 : sk.pathStun); W.floatText(t, "Choáng", "#ffe14a"); } });
    W.after(1.5, () => { if (u.state === "attack") u.state = "idle"; });
  }
  /** hợp kích: đệ tử có duyên phận cùng ra trận, đủ 50 nộ sẽ đánh theo */
  joint(u, t) { const f = FATES.find((x) => (x.a === u.data?.id || x.b === u.data?.id) && this.units.some((p) => p.side === "A" && !p.dead && p !== u && p.data?.id === (x.a === u.data.id ? x.b : x.a) && p.rage >= 50 && !(p.busy > 0)));
    if (!f || !t) return; this.cstats.joints++; const p = this.units.find((q) => q.side === "A" && q.data?.id === (f.a === u.data.id ? f.b : f.a)); const W = this.w, fx = this.fx; p.rage -= 50; p.busy = 1.6; p.state = "attack";
    W.after(0.7, () => { if (p.dead) return; this.o.onJoint?.(u, p, f.name); this.dim(true); W.after(1.3, () => this.dim(false)); const tgt = t.dead ? this.pickTarget(p) : t; if (!tgt) return;
      const d = p.dist(tgt), k = Math.max(0, (d - 1.4) / d); leap(p, p.x + (tgt.x - p.x) * k, p.z + (tgt.z - p.z) * k, 0.4, 2, () => { W.shake = 0.5; });
      const C = MODELS[p.model]?.combo; if (C?.length) this.playFit(p, rnd(C), 1.2);
      const c = { x: tgt.x, z: tgt.z }; W.after(0.35, () => fx.swordRain(c, "#ffd23a", 3.4, 24, 1.1)); W.after(0.45, () => fx.runeCircle(c, "#ffd23a", 3.2, 1.2));
      W.after(0.95, () => { for (const e of this.alive(this.enemy(p))) if (Math.hypot(e.x - c.x, e.z - c.z) < 3.8) { this._strong = true; W.damage(p, e, 1.8 * this.cm(p)); this._strong = false; } W.shake = 0.45; });
      W.after(1.6, () => { if (p.state === "attack") p.state = "idle"; }); }); }
  setSpeed(k) { this.w.engine.time.timeScale = k; this.w.maxDt = 0.05 * k; }
  /** thần thú xuất chiến: đứng góc dưới trái, mỗi 8 giây tung kỹ năng */
  petSpawn() { const o = this.o.pet; if (!o || !PET[o.id]) return; const def = PET[o.id], A = this.units.filter((u) => u.side === "A"); if (!A.length) return;
    const x = Math.min(...A.map((u) => u.x)) + 0.8, z = Math.max(...A.map((u) => u.z)) + 0.8, holder = this.w.scene.getRootEntity().createChild("BattlePet"); holder.transform.setPosition(x, 0, z); holder.transform.setRotation(0, 200, 0); holder.transform.setScale(0.8, 0.8, 0.8);
    const P = buildPet(this.w, holder, def, o.lv || 1), mul = petLvMul(o.lv || 1), evo = petEvo(o.lv || 1), lv = Math.round(A.reduce((a, u) => a + (u.data?.lv || 1), 0) / A.length), atk = A.reduce((a, u) => a + u.atk, 0) / A.length * 0.85 * mul;
    this.pet = { def, P, holder, x, z, y: 0, h: 1.2, cd: 3.5, mul, evo, skillMul: mul * evo.skillMul, side: "A", team: "p", name: (evo.tier ? evo.name + " · " : "") + def.name, lv, buffs: {}, dead: false, stat: (k) => (k === "atk" ? atk : k === "crit" ? 0.12 : 0) }; }
  petTick(dt) { const p = this.pet; p.P.update(dt, false); if (this.over || (p.cd -= dt) > 0) return; p.cd = 8; const W = this.w, fx = this.fx, def = p.def, E = this.alive("B"), A = this.alive("A"); if (!E.length) return;
    p.P.act(); if (this.combo >= 10) { this.o.onLog?.(`<b style="color:#7affd4">Thần thú nối combo x${this.combo}!</b>`); for (const a of A) a.rage = Math.min(100, a.rage + 10); }
    this.o.onSkill?.({ side: "A", name: def.name, vfx: "" }, { name: def.skill, pet: def.sk }); W.floatText(p, def.skill, def.color, true);
    const hit = (t, m) => { if (t.dead) return; W.damage(p, t, m * p.skillMul); fx.spark(t, def.color, 1.4); };
    if (def.sk === "heal") for (const a of A) { W.heal(a, a.maxHp * 0.1 * p.skillMul); fx.pillar(a, "#6aff8a", 1); }
    if (def.sk === "shield") for (const a of A) { a.buffs.b_def = { t: 6 + p.evo.tier, def: 0.4 * p.evo.skillMul }; fx.runeCircle(a, def.color, 1.1, 1.2); }
    if (def.sk === "fire") E.sort(() => Math.random() - 0.5).slice(0, 3).forEach((t, i) => W.after(i * 0.15, () => fx.bolt({ x: p.x, z: p.z }, { x: t.x, z: t.z }, def.color, 0.35, () => hit(t, 1.1))));
    if (def.sk === "bolt") { const t = [...E].sort((a, b) => b.atk - a.atk)[0]; fx.pillar(t, "#a8c8ff", 1); W.after(0.25, () => { hit(t, 1.6); t.stun = Math.max(t.stun || 0, 2); W.floatText(t, "Choáng", "#ffe14a"); W.shake = 0.2; }); }
    if (def.sk === "nova") { const cx = E.reduce((a, u) => a + u.x, 0) / E.length, cz = E.reduce((a, u) => a + u.z, 0) / E.length; fx.runeCircle({ x: cx, z: cz }, def.color, 3.6, 1.2); W.after(0.6, () => { W.shake = 0.4; for (const t of E) hit(t, 1.1); }); }
    this.o.onUpdate?.(); }
  clear() { this.reserve = { A: [], B: [] }; this.pendingSubs = 0; if (this.pet) { this.pet.holder.destroy(); this.pet = null; } for (const u of this.units) u.destroy(); this.w.actors = this.w.actors.filter((a) => !this.units.includes(a)); this.units = []; }
}
export const BATTLE_CSS = `.hud3d.unit .hb{display:block;width:46px;height:5px;border:1px solid #c88a2a;border-radius:2px}.hud3d.ally .hb i{background:linear-gradient(#8aff6a,#2aa01a)}.hud3d.foe .hb i,.hud3d.boss .hb i{background:linear-gradient(#ff5a4a,#b0100a)}
.hud3d.boss .hb{width:110px}.hud3d .nm small{font-size:10px}
.hud3d .buffTag{display:block;font:800 9px sans-serif;color:#ffe9a0;text-shadow:0 1px 2px #000;white-space:nowrap}.dmg{font:900 20px/1 "Segoe UI",sans-serif;color:#fff;-webkit-text-stroke:1px #000;text-shadow:0 2px 0 #000,0 0 6px #0008}.dmg.big{font-size:30px;color:#ffe14a}`;
