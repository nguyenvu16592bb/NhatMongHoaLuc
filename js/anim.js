// Động tác thủ tục (không cần clip): giật lùi khi trúng đòn, ngã khi chết, nhảy chém, bay lơ lửng, xoay, nhảy mừng thắng.
// Tác động lên model con của actor (không đụng vị trí nav), nên chồng được lên clip đang chạy.
const ease = (k) => k * k * (3 - 2 * k);
export function tweens(w) {
  if (w._tw) return w._tw; const L = [];
  w.on("tick", (dt) => { for (let i = L.length - 1; i >= 0; i--) { const t = L[i]; t.e += dt; const k = Math.min(1, t.e / t.d); try { t.f(k, dt); } catch { L.splice(i, 1); continue; } if (k >= 1) { L.splice(i, 1); t.done?.(); } } });
  return (w._tw = { add(d, f, done) { L.push({ d, f, e: 0, done }); } });
}
const mdl = (a) => a.mdlE || (typeof a.model === "object" ? a.model : a._lookRoot) || a.e.children?.[0];
const yawOf = (a) => a.mdef?.yaw || 0;
function pose(a, { y = 0, rx = 0, ry = 0, s = null } = {}) { const m = mdl(a); if (!m) return; m.transform.setPosition(0, (a.baseY || 0) + y, 0); m.transform.setRotation(rx, yawOf(a) + ry, 0); if (s) m.transform.setScale(s, s, s); }
/** giật lùi khi trúng đòn */
export function hitReact(a, src, strong = false) {
  if (a.dead || a._anim || !a.w) return; const T = tweens(a.w); a._anim = 1;
  const dx = a.x - (src?.x ?? a.x), dz = a.z - (src?.z ?? a.z - 1), d = Math.hypot(dx, dz) || 1, push = (strong ? 0.5 : 0.22) * (a.boss ? 0.3 : 1);
  if (!a.busy && a.w.nav?.ok?.(a.x + dx / d * push, a.z + dz / d * push)) a.setPos(a.x + dx / d * push, a.z + dz / d * push);
  if (a.mdef?.anims.hit && Math.random() < 0.5 && !a.busy) a.play("hit", { force: true, speed: 1.6 });
  const tilt = (strong ? -22 : -12) * (a.boss ? 0.4 : 1), hop = strong && !a.boss ? 0.35 : 0;
  T.add(strong ? 0.45 : 0.28, (k) => { const s = Math.sin(k * Math.PI); pose(a, { rx: tilt * s, y: hop * s }); }, () => { pose(a); a._anim = 0; });
}
/** ngã xuống khi chết (model không có clip chết) */
export function fall(a, done) { const T = tweens(a.w); a._anim = 1; const dir = Math.random() < 0.5 ? -1 : 1;
  T.add(0.5, (k) => { const e = ease(k); pose(a, { rx: -86 * e, ry: 20 * dir * e, y: 0.25 * Math.sin(k * Math.PI) - 0.1 * e }); }, done); }
/** nhảy vồng tới điểm (x,z), cao h, rồi gọi land() */
export function leap(a, x, z, dur = 0.45, h = 1.6, land) { const T = tweens(a.w), x0 = a.x, z0 = a.z; a._anim = 1; a.faceTo({ x, z });
  if (a.mdef?.anims.jump) a.play("jump", { force: true });
  T.add(dur, (k) => { const e = ease(k); a.setPos(x0 + (x - x0) * e, z0 + (z - z0) * e); pose(a, { y: h * Math.sin(k * Math.PI), rx: 18 * Math.sin(k * Math.PI) }); }, () => { pose(a); a._anim = 0; land?.(); }); }
/** bay lơ lửng (tuyệt kỹ hồi máu / tăng công) */
export function hover(a, dur = 1.2, h = 0.9) { const T = tweens(a.w); a._anim = 1;
  T.add(dur, (k) => { const up = k < 0.25 ? ease(k / 0.25) : k > 0.75 ? ease((1 - k) / 0.25) : 1; pose(a, { y: h * up + 0.06 * Math.sin(k * 20), ry: 360 * ease(k) }); }, () => { pose(a); a._anim = 0; }); }
/** xoay tròn (chiêu toàn thể) */
export function spin(a, dur = 0.6, turns = 2) { const T = tweens(a.w); a._anim = 1; T.add(dur, (k) => pose(a, { ry: 360 * turns * ease(k), y: 0.3 * Math.sin(k * Math.PI) }), () => { pose(a); a._anim = 0; }); }
/** nhảy mừng chiến thắng */
export function cheer(a) { const T = tweens(a.w); T.add(1.2, (k) => { const s = Math.abs(Math.sin(k * Math.PI * 2)); pose(a, { y: 0.45 * s, ry: k > 0.5 ? 360 * ease((k - 0.5) * 2) : 0 }); }, () => pose(a)); }
/** boss nổi giận: phình to, rung */
export function enrage(a, k0 = 1.15) { const T = tweens(a.w), m = mdl(a); if (!m) return; const s0 = m.transform.scale.x;
  T.add(0.8, (k) => { const s = s0 * (1 + (k0 - 1) * ease(k)) * (1 + 0.04 * Math.sin(k * 40)); m.transform.setScale(s, s, s); }); }
