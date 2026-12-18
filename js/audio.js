// Âm thanh tự tổng hợp bằng WebAudio (không file nhạc nặng) — v1.4 mở rộng theo tiến trình tới cấp 200:
// BGM riêng theo ngữ cảnh/mốc cấp (menu, thành, 5 vùng địa danh, trận, boss, phụ bản, tháp, lôi đài,
// chiêu mộ, cửa hàng), SE theo sự kiện, cài đặt BGM/SE + âm lượng riêng, tắt khi chuyển tab,
// giới hạn tiếng đồng thời (mức Thấp ít lớp hơn). API cũ giữ nguyên: bgm/click/hit/skill/coin/win/lose/unlock.
const KEY = "mvl_save_v1";
const settings = () => { try { return JSON.parse(localStorage.getItem(KEY))?.settings || {}; } catch { return {}; } };
const masterOn = () => settings().sound !== false;
const bgmOn = () => masterOn() && settings().bgmOn !== false;
const seOn = () => masterOn() && settings().seOn !== false;
const lowQ = () => settings().quality === "low";
let ctx = null, master = null, music = null, seBus = null, bgmTimer = null, mode = null, step = 0, melo = 3;
let seActive = 0, nodesMade = 0;
function ac() {
  if (ctx) return ctx; const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
  ctx = new C(); master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
  music = ctx.createGain(); music.connect(master);
  seBus = ctx.createGain(); seBus.connect(master);
  const conv = ctx.createConvolver(), n = Math.floor(ctx.sampleRate * 1.8), buf = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6); }
  conv.buffer = buf; const rg = ctx.createGain(); rg.gain.value = 0.35; music.connect(conv); conv.connect(rg); rg.connect(master);
  applyVolumes(); return ctx;
}
function applyVolumes() { if (!ctx) return; const s = settings();
  music.gain.setTargetAtTime(0.35 * (s.bgmVol ?? 1), ctx.currentTime, 0.1);
  seBus.gain.setTargetAtTime(s.seVol ?? 1, ctx.currentTime, 0.05); }
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
/** đàn tranh: dây gảy */
function pluck(m, t, vel = 0.5, dest = music) {
  nodesMade++;
  const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
  o.type = "triangle"; o2.type = "sawtooth"; o.frequency.value = midi(m); o2.frequency.value = midi(m) * 2.003; f.type = "lowpass"; f.frequency.setValueAtTime(4200, t); f.frequency.exponentialRampToValueAtTime(700, t + 0.6);
  const g2 = ctx.createGain(); g2.gain.value = 0.12; o2.connect(g2); g2.connect(f); o.connect(f); f.connect(g); g.connect(dest);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
  o.start(t); o2.start(t); o.stop(t + 1.7); o2.stop(t + 1.7);
}
/** sáo trúc: sin + rung nhẹ */
function flute(m, t, d, vel = 0.18) {
  nodesMade++;
  const o = ctx.createOscillator(), l = ctx.createOscillator(), lg = ctx.createGain(), g = ctx.createGain(); o.type = "sine"; o.frequency.value = midi(m); l.frequency.value = 5.2; lg.gain.value = midi(m) * 0.006; l.connect(lg); lg.connect(o.frequency);
  o.connect(g); g.connect(music); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vel, t + 0.08); g.gain.setValueAtTime(vel, t + d * 0.7); g.gain.linearRampToValueAtTime(0.0001, t + d); o.start(t); l.start(t); o.stop(t + d + 0.05); l.stop(t + d + 0.05);
}
/** chuông đồng: hài âm không nguyên, ngân dài */
function bell(m, t, vel = 0.2, dest = music) {
  nodesMade++;
  const g = ctx.createGain(); g.connect(dest);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
  [1, 2.76, 5.4].forEach((r, i) => { const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = midi(m) * r;
    const og = ctx.createGain(); og.gain.value = [1, 0.4, 0.15][i]; o.connect(og); og.connect(g); o.start(t); o.stop(t + 3); });
}
function drum(t, vel = 0.7, f0 = 110, dest = seBus) { nodesMade++; const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.25); o.connect(g); g.connect(dest);
  g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35); o.start(t); o.stop(t + 0.4); }
function noise(t, d, vel, freq = 2000, q = 1, type = "bandpass") { nodesMade++; const n = ctx.createBufferSource(), b = ctx.createBuffer(1, Math.max(1, ctx.sampleRate * d), ctx.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
  n.buffer = b; const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const g = ctx.createGain(); n.connect(f); f.connect(g); g.connect(seBus); g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); n.start(t); return f; }
// thang ngũ cung quanh Rê; mỗi vùng một âm gốc/nhịp/mật độ/nhạc cụ riêng
const PENTA = [0, 2, 4, 7, 9];
const note = (deg, base = 62) => base + PENTA[((deg % 5) + 5) % 5] + 12 * Math.floor(deg / 5);
export const BGM_TRACKS = {
  menu:    { name: "Màn hình đầu — sáo + chuông thong thả", base: 64, beat: 0.56, density: 0.45, flute: 0.5, bell: 0.5, drums: 0 },
  city:    { name: "Thành chính — đàn tranh chợ phiên", base: 62, beat: 0.48, density: 0.6, flute: 0.35, bell: 0.15, drums: 0 },
  map1:    { name: "Cấp 1–25 · Rừng trúc/Tuyết Sơn/Đào Hoa — sáo trong", base: 66, beat: 0.5, density: 0.55, flute: 0.55, bell: 0.1, drums: 0 },
  map2:    { name: "Cấp 26–50 · Hắc Mộc Nhai/Hoa Sơn — dây dồn", base: 60, beat: 0.44, density: 0.65, flute: 0.25, bell: 0.1, drums: 0.25 },
  map3:    { name: "Cấp 51–100 · Thiếu Thất/Võ Đang/Nga Mi — chuông chùa", base: 57, beat: 0.52, density: 0.5, flute: 0.3, bell: 0.6, drums: 0.15 },
  map4:    { name: "Cấp 101–150 · Cổ Mộ/Tương Dương/Đại Lý — trầm hùng", base: 55, beat: 0.46, density: 0.6, flute: 0.2, bell: 0.3, drums: 0.4 },
  map5:    { name: "Cấp 151–200 · Quang Minh Đỉnh/Kiếm Trủng — kiếm khí", base: 59, beat: 0.4, density: 0.7, flute: 0.35, bell: 0.45, drums: 0.5 },
  battle:  { name: "Trận thường — trống trận", base: 57, beat: 0.3, density: 0.75, flute: 0, bell: 0, drums: 1 },
  boss:    { name: "Trận boss — trống dồn + chuông trầm", base: 53, beat: 0.27, density: 0.85, flute: 0, bell: 0.5, drums: 1.3 },
  dungeon: { name: "Phụ bản — u tịch, chuông xa", base: 52, beat: 0.54, density: 0.4, flute: 0.15, bell: 0.7, drums: 0.2 },
  tower:   { name: "Tháp công phá — nhịp leo tháp", base: 61, beat: 0.38, density: 0.65, flute: 0.2, bell: 0.25, drums: 0.7 },
  arena:   { name: "Lôi đài — trống thách đấu", base: 58, beat: 0.34, density: 0.7, flute: 0.1, bell: 0.2, drums: 1.1 },
  recruit: { name: "Chiêu mộ — Phục Hổ Lâu rộn ràng", base: 65, beat: 0.42, density: 0.7, flute: 0.45, bell: 0.3, drums: 0.3 },
  shop:    { name: "Cửa hàng — đàn tranh tính tiền", base: 63, beat: 0.46, density: 0.55, flute: 0.3, bell: 0.2, drums: 0.1 }
};
/** vùng BGM hành tẩu theo cấp ải/chưởng môn */
export const mapTrackOf = (lv) => lv <= 25 ? "map1" : lv <= 50 ? "map2" : lv <= 100 ? "map3" : lv <= 150 ? "map4" : "map5";
function scheduleBar() {
  if (!ctx || !mode) return;
  const T = BGM_TRACKS[mode] || BGM_TRACKS.city, t0 = ctx.currentTime + 0.05, beat = T.beat, low = lowQ();
  if (T.drums) for (let i = 0; i < 8; i++) { const t = t0 + i * beat;
    if (i % 4 === 0) drum(t, 0.5 * T.drums, mode === "boss" ? 82 : 95, music);
    if (i % 4 === 2) drum(t, 0.32 * T.drums, 140, music);
    if (!low && i % 2 === 1) noise(t, 0.06, 0.04, 6000, 0.8, "highpass"); }
  for (let i = 0; i < 8; i++) {
    if (Math.random() < T.density * (low ? 0.7 : 1)) {
      melo = Math.max(0, Math.min(9, melo + [-1, 1, 1, -2, 2, 0, -1][Math.floor(Math.random() * 7)]));
      pluck(note(melo, T.base), t0 + i * beat + (Math.random() < 0.15 ? beat / 2 : 0), T.drums >= 1 ? 0.3 : 0.27);
    } }
  pluck(note(step % 2 ? 3 : 0, T.base - 24), t0, 0.34);
  if (!low) pluck(note(step % 2 ? 3 : 0, T.base - 12), t0 + beat * 0.02, 0.18);
  if (!low && T.flute && step % 4 === 2 && Math.random() < T.flute + 0.4) flute(note(5 + Math.floor(Math.random() * 4), T.base), t0 + beat * 2, beat * 4);
  if (T.bell && step % 8 === 4) bell(note(step % 16 === 4 ? 0 : 3, T.base - 12), t0, 0.16 * T.bell + 0.05);
  step++; bgmTimer = setTimeout(scheduleBar, beat * 8 * 1000 - 60);
}
/** SE có giới hạn đồng thời chống rè/lag */
function se(fn, dur = 0.4) {
  if (!seOn() || !ac()) return false;
  if (seActive >= (lowQ() ? 4 : 8)) return false;
  seActive++; setTimeout(() => seActive--, dur * 1000);
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  fn(ctx.currentTime); return true;
}
const arp = (degs, base, gap, vel = 0.32) => (t) => degs.forEach((d, i) => pluck(note(d, base), t + i * gap, vel, seBus));
export const Audio = {
  /** nhạc nền theo ngữ cảnh: tên track trong BGM_TRACKS, "map" kèm cấp, hoặc null tắt. Chuyển mượt: bar mới theo track mới. */
  bgm(m, lv) {
    if (m === "map") m = mapTrackOf(lv || settings()._lv || 1);
    if (m === mode && bgmTimer) return;
    mode = m; clearTimeout(bgmTimer); bgmTimer = null;
    if (!m || !bgmOn() || !ctx) return;
    if (ctx.state === "running") scheduleBar();
  },
  track: () => mode,
  tracks: BGM_TRACKS,
  mapTrackOf,
  /** áp lại cài đặt âm lượng/bật tắt sau khi đổi ở trang Cài đặt (không cần tải lại trang) */
  applySettings() { if (!ctx) return; applyVolumes();
    if (!bgmOn()) { clearTimeout(bgmTimer); bgmTimer = null; }
    else if (mode && !bgmTimer && ctx.state === "running") scheduleBar(); },
  /** trạng thái cho kiểm thử/gỡ lỗi */
  state: () => ({ ctx: ctx ? ctx.state : "none", track: mode, bgmTimer: !!bgmTimer, seActive, nodesMade,
    bgmOn: bgmOn(), seOn: seOn(), bgmVol: settings().bgmVol ?? 1, seVol: settings().seVol ?? 1 }),
  click() { se((t) => pluck(note(7), t, 0.16, seBus), 0.2); },
  page() { se((t) => { noise(t, 0.16, 0.07, 2600, 0.7); pluck(note(5), t + 0.03, 0.12, seBus); }, 0.25); },
  hit(crit) { se((t) => { noise(t, crit ? 0.18 : 0.09, crit ? 0.32 : 0.16, crit ? 900 : 1500, 1.2); drum(t, crit ? 0.38 : 0.18, crit ? 160 : 220); }, 0.25); },
  hurt() { se((t) => { drum(t, 0.3, 130); noise(t, 0.12, 0.14, 700, 1); }, 0.25); },
  dodge() { se((t) => { const f = noise(t, 0.18, 0.12, 3200, 2); f.frequency.exponentialRampToValueAtTime(900, t + 0.16); }, 0.25); },
  heal() { se(arp([5, 7, 10], 69, 0.09, 0.22), 0.5); },
  skill() { se((t) => { const f = noise(t, 0.7, 0.3, 400, 2); f.frequency.exponentialRampToValueAtTime(5000, t + 0.6); [0, 2, 4, 7].forEach((d, i) => pluck(note(d, 69), t + 0.08 * i, 0.28, seBus)); }, 0.8); },
  /** liên chiêu đạt mốc: cao độ tăng theo mốc combo */
  combo(n) { const up = Math.min(10, Math.floor(Math.log2(Math.max(2, n)))); se(arp([0, 2, 4, 7], 62 + up, 0.06, 0.3), 0.5); },
  joint() { se((t) => { arp([0, 4, 7, 10, 12], 62, 0.07, 0.34)(t); drum(t, 0.5, 90); bell(note(7, 62), t + 0.3, 0.18, seBus); }, 0.9); },
  react() { se((t) => { const f = noise(t, 0.35, 0.2, 500, 2); f.frequency.exponentialRampToValueAtTime(3400, t + 0.3); pluck(note(10, 66), t + 0.12, 0.26, seBus); }, 0.5); },
  boss() { se((t) => { drum(t, 0.8, 70); drum(t + 0.28, 0.7, 78); bell(note(0, 45), t, 0.3, seBus); }, 1.2); },
  rage() { se((t) => { drum(t, 0.75, 65); const f = noise(t, 0.6, 0.25, 300, 1.5); f.frequency.exponentialRampToValueAtTime(2400, t + 0.55); }, 0.8); },
  /** mở thẻ chiêu mộ theo phẩm 0 B · 1 A · 2 S · 3 SS */
  card(q) { const seq = [[5], [5, 7], [5, 7, 10], [5, 7, 10, 12, 15]][q] || [5];
    se((t) => { arp(seq, 67, 0.09, 0.3)(t); if (q >= 2) bell(note(10, 67), t + 0.3, 0.2, seBus); if (q >= 3) drum(t + 0.45, 0.55, 95); }, 0.9); },
  levelup() { se((t) => { arp([0, 2, 4, 7, 10], 62, 0.1, 0.34)(t); bell(note(7, 62), t + 0.5, 0.22, seBus); }, 1); },
  title() { se((t) => { bell(note(0, 57), t, 0.28, seBus); arp([4, 7, 10], 62, 0.12, 0.3)(t + 0.15); }, 1.2); },
  coin() { se(arp([9, 12], 72, 0.09, 0.28), 0.35); },
  buy() { se((t) => { arp([7, 10, 12], 70, 0.07, 0.28)(t); noise(t, 0.08, 0.08, 5000, 1, "highpass"); }, 0.4); },
  error() { se((t) => { pluck(note(2, 50), t, 0.26, seBus); pluck(note(1, 50), t + 0.14, 0.26, seBus); }, 0.4); },
  win() { mode = null; clearTimeout(bgmTimer); bgmTimer = null;
    se((t) => { arp([0, 2, 3, 5, 7, 10], 62, 0.12, 0.38)(t); drum(t, 0.55); drum(t + 0.72, 0.65); }, 1.2); },
  lose() { mode = null; clearTimeout(bgmTimer); bgmTimer = null;
    se(arp([7, 5, 3, 1, 0], 50, 0.22, 0.32), 1.3); },
  /** gọi trong sự kiện người dùng để trình duyệt cho phép phát */
  unlock() { if (!masterOn() || !ac()) return; applyVolumes();
    const go = () => { if (mode && bgmOn() && !bgmTimer) scheduleBar(); };
    ctx.state !== "running" ? ctx.resume().then(go).catch(() => {}) : go(); }
};
addEventListener("pointerdown", () => Audio.unlock(), { capture: true });
addEventListener("click", (e) => { if (e.target.closest?.(".btn,.bdanh,#nav a,#sub a,.tabs button")) Audio.click(); }, { capture: true });
// chuyển tab/thu nhỏ: tạm dừng hẳn AudioContext, quay lại phát tiếp (không chồng tiếng)
document.addEventListener("visibilitychange", () => { if (!ctx) return;
  if (document.hidden) ctx.suspend().catch(() => {});
  else if (masterOn()) ctx.resume().then(() => { if (mode && bgmOn() && !bgmTimer) scheduleBar(); }).catch(() => {}); });
window.MVLAudio = Audio;
