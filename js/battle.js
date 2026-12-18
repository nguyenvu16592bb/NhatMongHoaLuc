// Trận đánh thẻ tướng kiểu video Mộng Võ Lâm: hai đội (dưới: ta, trên: địch) tự lao vào nhau đánh THỜI GIAN THỰC,
// mỗi người có tốc đánh riêng, đánh trúng/bị đánh tích nộ, đủ 100 nộ tung tuyệt kỹ (tối màn hình + tên chiêu chữ tím + hiệu ứng lớn).
// Tự động hoặc chạm chân dung để tung. Dựng trên World (js/world.js) + MFX (js/fx-mvl.js).
import { Vector3 } from "@galacean/engine";
import { ROLES, HQ, FATES, FOES, SKILL_KIT, skillInfo, TITLES } from "./data.js";
import { hitReact, fall, leap, hover, spin, cheer, enrage, tweens } from "./anim.js";
import { MODELS } from "./world.js";
import { PET, buildPet, petLvMul } from "./pets.js";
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
    w.on("damage", (s, t, d, crit) => { if (!t.side || !this.units.includes(t)) return; t.rage = Math.min(100, t.rage + 7);
      if (s?.side === "A" && !this.over) { this.combo++; this.comboT = 2.4; this.comboDmg = (this.comboDmg || 0) + d; this.comboBest = Math.max(this.comboBest || 0, this.combo);
        const tr = tierOf(this.combo); if (tr && tr.n === this.combo) { this.o.onChain?.("MỐC LIÊN KÍCH", `x${tr.n} · ${tr.title}`, `Sát thương chuỗi +${Math.round(tr.bonus * 100)}%`, { type: "tier", n: tr.n }); this.o.onLog?.(`<b style="color:#ffe14a">Liên kích x${tr.n} — ${tr.title}!</b>`); }
        this.o.onCombo?.(this.combo, this); }
      if (!t.dead) hitReact(t, s, crit || this._strong); if (s?.side) this.kt[s.side] = Math.min(100, this.kt[s.side] + d / Math.max(1, this.totalHp(t.side)) * 140); this.o.onUpdate?.(); });
    w.on("death", (a) => { if (!this.units.includes(a)) return; const hasDead = !!a.clip("dead"); if (!hasDead) fall(a); if (a === this.boss) this.o.onBoss?.(a, "dead"); this.w.after(hasDead ? 1.1 : 0.9, () => { let k = 0; const step = () => { k += 0.08; a.e.transform.setScale(1 - k * 0.4, Math.max(0.01, 1 - k), 1 - k * 0.4); if (k < 1) this.w.after(0.03, step); else a.e.isActive = false; }; step(); }); this.o.onUpdate?.(); });
  }
  totalHp(side) { return this.units.filter((u) => u.side === side).reduce((a, u) => a + u.maxHp, 0); }
  pos(side, slot) { const row = slot < 3 ? 0 : 1, col = slot % 3; return { x: (col - 1) * 2.6, z: (side === "A" ? 1 : -1) * (3.6 + row * 2.6) }; }
  setup(allies, foes) {
    this.clear(); this.kt = { A: 0, B: 0 }; this.combo = 0; this.comboT = 0; this.comboDmg = 0; this.comboBest = 0; this.boss = null; tweens(this.w);
    this.seq = []; this.seqT = 0; this.skillCd = {}; this.hints = []; this.cstats = { chains: 0, joints: 0, reactions: 0, elem: 0, role: 0 }; this.lastUlt = null; this._decayT = 0;
    try { const Sv = JSON.parse(localStorage.getItem("mvl_save_v1")); this.mySect = Sv?.char?.sect; this.myLv = Sv?.char?.lv || 1; this.ride = Sv?.ride;
      this.myName = Sv?.char?.name; this.myTitle = TITLES.find((t) => t.id === Sv?.title) || null; } catch {}
    this.hints = this.mySect ? nextHints(this.mySect, []) : [];
    const mk = (d, side) => { const p = this.pos(side, d.slot);
      const a = this.w.spawn(d.model || "hero", { team: side, name: d.name, lv: d.lv, h: d.h || (d.model === "hero" ? 1.75 : 1.8), maxHp: d.hp, atk: d.atk * 2, def: d.def, crit: d.crit, tint: d.tint, x: p.x, z: p.z, boss: d.boss, hid: d.id });
      a.mdlE = a.model; Object.assign(a, { side, slot: d.slot, row: d.slot < 3 ? 0 : 1, col: d.slot % 3, spd: d.spd, rage: d.leader ? 40 : Math.random() * 20, skill: d.skill, melee: d.melee, vs: d.vfx || "vodang", data: d, model: d.model || "hero", stun: 0, cdA: Math.random() * 0.8, busy: 0, br: {} });
      a.home = p; a.face(side === "A" ? Math.PI : 0, true);
      a.ui.className = "hud3d unit " + (side === "A" ? "ally" : d.boss ? "boss" : "foe"); a.ui.querySelector(".nm").innerHTML = "";
      this.fx.footRing(a, side === "A" ? ["#3a9aff", "#c06bff", "#ff9a2a", "#ff3a4a"][d.q ?? 0] : "#ff3a3a");
      this.units.push(a); a.atkN = 0; a.data = a.data || d; a.dodge = d.dodge ?? ({ ctrl: 0.08, dps: 0.05, heal: 0.05, tank: 0.03 }[d.role] || 0.04); a.lifesteal = d.lifesteal ?? (d.vfx === "magiao" ? 0.06 : 0); a.resist = d.resist || 0; if (d.boss && side === "B" && !this.boss) { this.boss = a; a.phase = 0; a.slamT = 5; }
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
  run() { this.over = false; this.t = 0; this.sectT = 6; this.sectIdx = 0;
    this.o.onLog?.(this.myTitle ? `<b style="color:${this.myTitle.color}">「${this.myTitle.name}」</b> ${this.myName || ""} khai chiến!` : "Khai chiến!");
    if (this.ride) { this.o.onMount?.(); this.combo = 5; this.comboT = 2.4; this.comboBest = 5; this.o.onLog?.("<b style=\"color:#ffd23a\">Thú cưỡi xung phong mở chuỗi x5!</b>"); this.o.onCombo?.(5, this); } return new Promise((res) => (this._done = res)); }
  finish() { if (this.over) return; this.over = true; const win = this.alive("A").length > 0 && !this.alive("B").length;
    for (const u of this.units) if (!u.dead) { u.play("idle", { force: true }); if (u.side === (win ? "A" : "B")) this.w.after(Math.random() * 0.3, () => cheer(u)); }
    const cst = { best: this.comboBest || 0, chains: this.cstats?.chains || 0, joints: this.cstats?.joints || 0, reactions: this.cstats?.reactions || 0, elem: this.cstats?.elem || 0, role: this.cstats?.role || 0 };
    try { const old = JSON.parse(localStorage.getItem("mvl_combo_v1")) || {}; const rec = { best: Math.max(old.best || 0, cst.best), chains: (old.chains || 0) + cst.chains, joints: (old.joints || 0) + cst.joints, reactions: (old.reactions || 0) + cst.reactions, elem: (old.elem || 0) + cst.elem, role: (old.role || 0) + cst.role };
      localStorage.setItem("mvl_combo_v1", JSON.stringify(rec)); cst.record = rec.best; } catch {}
    this.combo = 0; this.o.onCombo?.(0, this);
    this.w.after(0.9, () => this._done?.({ win, round: Math.round(this.t), time: this.t, deaths: this.units.filter((u) => u.side === "A" && u.dead).length, combo: cst })); }
  tick(dt) {
    if (this.over || !this.units.length) return; this.t += dt; this.o.onTime?.(this.t);
    if (!this.alive("A").length || !this.alive("B").length || this.t >= this.limit) return this.finish();
    if (this.combo && (this.comboT -= dt) <= 0) { this._decayT += dt; if (this._decayT >= 0.7) { this._decayT = 0; this.combo = Math.floor(this.combo / 2); this.comboT = 0.7; if (this.combo < 3) { this.combo = 0; this.comboDmg = 0; } this.o.onCombo?.(this.combo, this); } }
    for (const k of Object.keys(this.skillCd || {})) if (this.skillCd[k] > 0) this.skillCd[k] -= dt;
    if (this.seq?.length && (this.seqT -= dt) <= 0) { this.seq = []; this.hints = this.mySect ? nextHints(this.mySect, []) : []; this.o.onHints?.(this.hints); }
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
      const hit = () => { if (t.dead) return; this.w.damage(u, t, stepMul * this.cm(u)); this.applyState(u, t); this.fx.spark(t, col, t.boss ? 1.6 : 1); u.rage = Math.min(100, u.rage + 20); this.o.onUpdate?.(); };
      if (u.melee) hit(); else this.fx.bolt({ x: u.x, z: u.z }, { x: t.x, z: t.z }, col, 0.28, hit); });
    this.w.after(0.5, () => { if (u.state === "attack") u.state = "idle"; });
  }
  /** v1.3: tung kỹ năng phái (bấm tay ở thanh chiêu hoặc auto xoay vòng); ghi chuỗi liên chiêu */
  castSectSkill(slot, manual = false) {
    let S = null; try { S = JSON.parse(localStorage.getItem("mvl_save_v1")); } catch {}
    const sect = S?.char?.sect, lv = S?.char?.lv || 1; if (!sect) return false;
    const kit = SKILL_KIT[slot]; if (!kit || lv < kit.unlock) return false;
    if ((this.skillCd[slot] || 0) > 0) return false;
    this.skillCd[slot] = [5, 8, 14, 20, 14, 20, 26, 30, 45][slot];
    const sk = skillInfo(sect, slot, S.skills?.[slot] || 1);
    const allies = this.alive("A"), foes = this.alive("B"); if (!allies.length || !foes.length) return false;
    const caster = allies.find((u) => u.data?.leader) || allies[0], W = this.w, V = (VS[sect] || VS.vodang).colors;
    W.floatText(caster, sk.name + "!", "#d68aff", true); this.o.onLog?.(`<b>Kỹ năng phái</b>: <b style="color:#d68aff">${sk.name}</b>${manual ? " (bấm tay)" : ""}`);
    this.o.onSectSkill?.(sect, slot, sk); // v1.5 SE riêng chiêu phái+slot
    this.fx.runeCircle(caster, V.main, 2.2, 1.2); this.fx.pillar(caster, V.main, 1.0);
    const atkBase = allies.reduce((a, u) => a + u.atk, 0) / allies.length, pow = manual ? 1 : 0.85;
    if (sk.kind === "heal") { for (const a of allies) { a.stun = 0; a.dot = 0; a.states = {}; W.heal(a, a.maxHp * 0.18 * pow); } }
    else if (sk.kind === "guard" || sk.kind === "buff") { for (const a of allies) { a.br = a.br || {}; a.br.sect = 10; a.buffs["b_sect"] = { def: 0.35, atk: 0.12 }; W.heal(a, a.maxHp * 0.06 * pow); } }
    else if (sk.kind === "stun") { const t = foes[0]; this.reactCheck(caster, t, sect); W.damage(caster, t, sk.mult * 0.7 * pow); this.applyState(caster, t, sect); if (!t.dead && !t.boss) t.stun = 2; }
    else { const c = foes.reduce((a, e) => ({ x: a.x + e.x / foes.length, z: a.z + e.z / foes.length }), { x: 0, z: 0 });
      W.vfx.play(sect, "explosion", { at: new Vector3(c.x, 0, c.z), radius: 2.4, shake: 0.3 });
      for (const e of [...foes]) { this.reactCheck(caster, e, sect); W.damage(caster, e, (sk.mult || 1.2) * 0.45 * pow * (atkBase / Math.max(1, caster.atk))); this.applyState(caster, e, sect); } }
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
      if (chain.fx === "debuff") for (const e of this.alive("B")) if (!e.boss) e.stun = Math.max(e.stun || 0, 1.2);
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
      const t = this.pickTarget(u); if (t) { this.w.damage(u, t, 0.8 * this.cm(u)); if (!t.boss) t.stun = Math.max(t.stun || 0, 1); } }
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
          if (sk.kind === "stun" && !t.dead) { t.stun = 2; W.vfx.status("choang", t.e, { loop: false, duration: 2, height: t.h + 0.2 }); }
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
    const x = Math.min(...A.map((u) => u.x)) - 1.6, z = Math.max(...A.map((u) => u.z)) + 0.7, holder = this.w.scene.getRootEntity().createChild("BattlePet"); holder.transform.setPosition(x, 0, z); holder.transform.setRotation(0, 200, 0); holder.transform.setScale(0.8, 0.8, 0.8);
    const P = buildPet(this.w, holder, def), mul = petLvMul(o.lv || 1), lv = Math.round(A.reduce((a, u) => a + (u.data?.lv || 1), 0) / A.length), atk = A.reduce((a, u) => a + u.atk, 0) / A.length * 0.85 * mul;
    this.pet = { def, P, holder, x, z, y: 0, h: 1.2, cd: 3.5, mul, side: "A", team: "p", name: def.name, lv, buffs: {}, dead: false, stat: (k) => (k === "atk" ? atk : k === "crit" ? 0.12 : 0) }; }
  petTick(dt) { const p = this.pet; p.P.update(dt, false); if (this.over || (p.cd -= dt) > 0) return; p.cd = 8; const W = this.w, fx = this.fx, def = p.def, E = this.alive("B"), A = this.alive("A"); if (!E.length) return;
    p.P.act(); if (this.combo >= 10) { this.o.onLog?.(`<b style="color:#7affd4">Thần thú nối combo x${this.combo}!</b>`); for (const a of A) a.rage = Math.min(100, a.rage + 10); }
    this.o.onSkill?.({ side: "A", name: def.name, vfx: "" }, { name: def.skill, pet: def.sk }); W.floatText(p, def.skill, def.color, true);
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
