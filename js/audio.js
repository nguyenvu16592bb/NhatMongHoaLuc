// Âm thanh tự tổng hợp bằng WebAudio (không dùng file nhạc của game gốc):
// nhạc nền ngũ cung kiểu đàn tranh/sáo, trống trận khi đánh, tiếng bấm nút, đánh trúng, tuyệt kỹ, nhận thưởng.
const KEY = "mvl_save_v1";
const on = () => { try { return JSON.parse(localStorage.getItem(KEY))?.settings?.sound !== false; } catch { return true; } };
let ctx = null, master = null, music = null, bgmTimer = null, mode = null, step = 0;
function ac() {
  if (ctx) return ctx; const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
  ctx = new C(); master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
  music = ctx.createGain(); music.gain.value = 0.35; music.connect(master);
  const conv = ctx.createConvolver(), n = Math.floor(ctx.sampleRate * 1.8), buf = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6); }
  conv.buffer = buf; const rg = ctx.createGain(); rg.gain.value = 0.35; music.connect(conv); conv.connect(rg); rg.connect(master); return ctx;
}
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
/** đàn tranh: dây gảy (sóng tam giác + cộng hưởng, tắt nhanh) */
function pluck(m, t, vel = 0.5, dest = music) {
  const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
  o.type = "triangle"; o2.type = "sawtooth"; o.frequency.value = midi(m); o2.frequency.value = midi(m) * 2.003; f.type = "lowpass"; f.frequency.setValueAtTime(4200, t); f.frequency.exponentialRampToValueAtTime(700, t + 0.6);
  const g2 = ctx.createGain(); g2.gain.value = 0.12; o2.connect(g2); g2.connect(f); o.connect(f); f.connect(g); g.connect(dest);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
  o.start(t); o2.start(t); o.stop(t + 1.7); o2.stop(t + 1.7);
}
/** sáo trúc: sin + rung nhẹ */
function flute(m, t, d, vel = 0.18) {
  const o = ctx.createOscillator(), l = ctx.createOscillator(), lg = ctx.createGain(), g = ctx.createGain(); o.type = "sine"; o.frequency.value = midi(m); l.frequency.value = 5.2; lg.gain.value = midi(m) * 0.006; l.connect(lg); lg.connect(o.frequency);
  o.connect(g); g.connect(music); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vel, t + 0.08); g.gain.setValueAtTime(vel, t + d * 0.7); g.gain.linearRampToValueAtTime(0.0001, t + d); o.start(t); l.start(t); o.stop(t + d + 0.05); l.stop(t + d + 0.05);
}
function drum(t, vel = 0.7, f0 = 110) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.25); o.connect(g); g.connect(master);
  g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35); o.start(t); o.stop(t + 0.4); }
function noise(t, d, vel, freq = 2000, q = 1, type = "bandpass") { const n = ctx.createBufferSource(), b = ctx.createBuffer(1, ctx.sampleRate * d, ctx.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
  n.buffer = b; const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const g = ctx.createGain(); n.connect(f); f.connect(g); g.connect(master); g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); n.start(t); return f; }
// thang ngũ cung (Cung-Thương-Giốc-Chủy-Vũ) quanh Rê
const PENTA = [0, 2, 4, 7, 9];
const note = (deg, base = 62) => base + PENTA[((deg % 5) + 5) % 5] + 12 * Math.floor(deg / 5);
let melo = 3;
function scheduleBar() {
  if (!ctx || !mode) return; const t0 = ctx.currentTime + 0.05, beat = mode === "battle" ? 0.3 : 0.48;
  if (mode === "battle") { for (let i = 0; i < 8; i++) { const t = t0 + i * beat; if (i % 4 === 0) drum(t, 0.55, 95); if (i % 4 === 2) drum(t, 0.35, 140); if (i % 2 === 1) noise(t, 0.06, 0.05, 6000, 0.8, "highpass"); }
    for (let i = 0; i < 8; i++) { melo = Math.max(0, Math.min(9, melo + [-1, 1, 1, -2, 2, 0][Math.floor(Math.random() * 6)])); if (Math.random() < 0.75) pluck(note(melo, 57), t0 + i * beat, 0.32); }
    pluck(note(0, 45), t0, 0.4); pluck(note(3, 45), t0 + 4 * beat, 0.35); }
  else { const n = 8; for (let i = 0; i < n; i++) { if (Math.random() < 0.6) { melo = Math.max(0, Math.min(9, melo + [-1, 1, -2, 2, 0, 1, -1][Math.floor(Math.random() * 7)])); pluck(note(melo), t0 + i * beat + (Math.random() < 0.2 ? beat / 2 : 0), 0.28); } }
    pluck(note(step % 2 ? 3 : 0, 38), t0, 0.35); pluck(note(step % 2 ? 3 : 0, 50), t0 + beat * 0.02, 0.2);
    if (step % 4 === 2) flute(note(5 + Math.floor(Math.random() * 4)), t0 + beat * 2, beat * 4); }
  step++; bgmTimer = setTimeout(scheduleBar, beat * 8 * 1000 - 60);
}
export const Audio = {
  /** bật nhạc nền: "city" (thong thả) | "battle" (trống trận) | null tắt */
  bgm(m) { mode = m; clearTimeout(bgmTimer); bgmTimer = null; if (!m || !on() || !ctx) return; if (ctx.state === "running") scheduleBar(); },
  click() { if (!on() || !ac()) return; const t = ctx.currentTime; pluck(note(7), t, 0.18, master); },
  hit(crit) { if (!on() || !ac()) return; const t = ctx.currentTime; noise(t, crit ? 0.18 : 0.09, crit ? 0.35 : 0.18, crit ? 900 : 1500, 1.2); drum(t, crit ? 0.4 : 0.2, crit ? 160 : 220); },
  skill() { if (!on() || !ac()) return; const t = ctx.currentTime, f = noise(t, 0.7, 0.35, 400, 2); f.frequency.exponentialRampToValueAtTime(5000, t + 0.6); [0, 2, 4, 7].forEach((d, i) => pluck(note(d, 69), t + 0.08 * i, 0.3, master)); },
  coin() { if (!on() || !ac()) return; const t = ctx.currentTime; [9, 12].forEach((d, i) => pluck(note(d, 72), t + i * 0.09, 0.3, master)); },
  win() { if (!on() || !ac()) return; mode = null; clearTimeout(bgmTimer); const t = ctx.currentTime; [0, 2, 3, 5, 7, 10].forEach((d, i) => pluck(note(d, 62), t + i * 0.12, 0.4, master)); drum(t, 0.6); drum(t + 0.72, 0.7); },
  lose() { if (!on() || !ac()) return; mode = null; clearTimeout(bgmTimer); const t = ctx.currentTime; [7, 5, 3, 1, 0].forEach((d, i) => pluck(note(d, 50), t + i * 0.22, 0.35, master)); },
  /** gọi trong sự kiện người dùng để trình duyệt cho phép phát */
  unlock() { if (!on() || !ac()) return; const go = () => { if (mode && !bgmTimer) scheduleBar(); }; ctx.state !== "running" ? ctx.resume().then(go) : go(); }
};
addEventListener("pointerdown", () => Audio.unlock(), { capture: true });
addEventListener("click", (e) => { if (e.target.closest?.(".btn,.bdanh,#nav a,#sub a,.tabs button")) Audio.click(); }, { capture: true });
window.MVLAudio = Audio;
