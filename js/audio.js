// Âm thanh tự tổng hợp bằng WebAudio (không file nhạc nặng) — v1.5: SE kỹ năng riêng 126 chiêu/14 phái
// (3 lớp vận chiêu→tung→trúng đích, cao độ theo cấp chiêu), liên chiêu/combo/hợp kích/14 phản ứng,
// tuyệt kỹ đệ tử theo phẩm, thần thú/thú cưỡi/boss/quái, limiter ưu tiên + compressor, chế độ
// âm thanh đầy đủ/nhẹ/tắt (settings.seMode) + âm lượng SE kỹ năng riêng (settings.skillVol).
// v1.4: BGM mở rộng theo tiến trình tới cấp 200:
// BGM riêng theo ngữ cảnh/mốc cấp (menu, thành, 5 vùng địa danh, trận, boss, phụ bản, tháp, lôi đài,
// chiêu mộ, cửa hàng), SE theo sự kiện, cài đặt BGM/SE + âm lượng riêng, tắt khi chuyển tab,
// giới hạn tiếng đồng thời (mức Thấp ít lớp hơn). API cũ giữ nguyên: bgm/click/hit/skill/coin/win/lose/unlock.
const KEY = "mvl_save_v1";
const settings = () => { try { return JSON.parse(localStorage.getItem(KEY))?.settings || {}; } catch { return {}; } };
const masterOn = () => settings().sound !== false;
const bgmOn = () => masterOn() && settings().bgmOn !== false;
const seOn = () => masterOn() && settings().seOn !== false && settings().seMode !== "off";
const seMode = () => settings().seMode || "full"; // full | light | off
const lowQ = () => settings().quality === "low";
let ctx = null, master = null, music = null, seBus = null, skillBus = null, bgmTimer = null, mode = null, step = 0, melo = 3;
let seActive = 0, nodesMade = 0, sePlayed = 0, seBlocked = 0; const seByPrio = [0, 0, 0, 0];
function ac() {
  if (ctx) return ctx; const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
  ctx = new C(); master = ctx.createGain(); master.gain.value = 0.5;
  const comp = ctx.createDynamicsCompressor(); // chống clipping khi nhiều SE chồng nhau
  comp.threshold.value = -18; comp.knee.value = 24; comp.ratio.value = 8; comp.attack.value = 0.003; comp.release.value = 0.24;
  master.connect(comp); comp.connect(ctx.destination);
  music = ctx.createGain(); music.connect(master);
  seBus = ctx.createGain(); seBus.connect(master);
  skillBus = ctx.createGain(); skillBus.connect(master); // bus riêng SE kỹ năng (skillVol)
  const conv = ctx.createConvolver(), n = Math.floor(ctx.sampleRate * 1.8), buf = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6); }
  conv.buffer = buf; const rg = ctx.createGain(); rg.gain.value = 0.35; music.connect(conv); conv.connect(rg); rg.connect(master);
  applyVolumes(); return ctx;
}
function applyVolumes() { if (!ctx) return; const s = settings();
  music.gain.setTargetAtTime(0.35 * (s.bgmVol ?? 1), ctx.currentTime, 0.1);
  seBus.gain.setTargetAtTime(s.seVol ?? 1, ctx.currentTime, 0.05);
  if (skillBus) skillBus.gain.setTargetAtTime((s.seVol ?? 1) * (s.skillVol ?? 1), ctx.currentTime, 0.05); }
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
function noise(t, d, vel, freq = 2000, q = 1, type = "bandpass", dest = seBus) { nodesMade++; const n = ctx.createBufferSource(), b = ctx.createBuffer(1, Math.max(1, ctx.sampleRate * d), ctx.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
  n.buffer = b; const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const g = ctx.createGain(); n.connect(f); f.connect(g); g.connect(dest); g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); n.start(t); return f; }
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
/** SE có giới hạn đồng thời chống rè/lag, ưu tiên: 3 tuyệt kỹ/tối thượng/boss > 2 liên chiêu/combo/
 *  hợp kích/phản ứng > 1 chiêu thường/giao diện > 0 đánh thường. Đầy trần: prio 3 vẫn qua (trần cứng
 *  +4), prio 2 qua tới +2, còn lại bị chặn (đếm seBlocked). Chế độ nhẹ/Thấp: trần 4. */
const seCap = () => (lowQ() || seMode() === "light" ? 4 : 8);
function se(fn, dur = 0.4, prio = 1) {
  if (!seOn() || !ac()) return false;
  const cap = seCap();
  if (seActive >= cap && !(prio >= 3 && seActive < cap + 4) && !(prio === 2 && seActive < cap + 2)) { seBlocked++; return false; }
  if (prio === 0 && seMode() === "light" && seActive >= 2) { seBlocked++; return false; }
  seActive++; sePlayed++; seByPrio[prio] = (seByPrio[prio] || 0) + 1;
  setTimeout(() => seActive--, dur * 1000);
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  fn(ctx.currentTime); return true;
}
const arp = (degs, base, gap, vel = 0.32) => (t) => degs.forEach((d, i) => pluck(note(d, base), t + i * gap, vel, seBus));

/* ============================================================ v1.5 SE KỸ NĂNG
   14 phái × 9 slot = 126 chiêu, mỗi phái một chất âm, mỗi slot một loại chiêu,
   3 lớp vận chiêu (cast) → tung (release) → trúng đích (impact). Cấp chiêu càng
   cao cao độ càng sáng (+0,22 bán cung/cấp, trần +10; Lv10 thêm hài âm, Lv20
   thêm chuông lấp lánh). Chế độ nhẹ bỏ lớp vận chiêu + rút gọn motif. */
function tone(m, t, d, vel, type = "triangle", glide = 0, dest = skillBus, detune = 0) {
  nodesMade++; const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
  o.type = type; o.frequency.setValueAtTime(midi(m), t); o.detune.value = detune;
  if (glide) o.frequency.exponentialRampToValueAtTime(midi(m + glide), t + d);
  f.type = "lowpass"; f.frequency.value = type === "sawtooth" || type === "square" ? 2600 : 5200;
  o.connect(f); f.connect(g); g.connect(dest);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vel), t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.start(t); o.stop(t + d + 0.05);
}
const sweep = (t, d, vel, f0, f1, q = 2, dest = skillBus) => { const f = noise(t, d, vel, f0, q, "bandpass", dest); f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + d); return f; };
const crackle = (t, n, vel, freq = 1800) => { for (let i = 0; i < n; i++) noise(t + i * 0.045 + Math.random() * 0.02, 0.05, vel * (1 - i / (n + 1)), freq * (0.7 + Math.random() * 0.7), 1.4, "bandpass", skillBus); };
const lightSE = () => seMode() === "light" || lowQ();

/** chất âm từng phái: base = cao độ gốc (MIDI), motif = quãng đặc trưng (bán cung) */
export const SECT_SE = {
  thieulam:  { name: "Thiếu Lâm", timbre: "chuông đồng trầm + chưởng phong dày", base: 45, wave: "sine", motif: [0, 3, 5, 7], noise: [280, 850], bell: 0.9, drum: 0.8 },
  thienvuong:{ name: "Thiên Vương", timbre: "thương xé gió + trống trận", base: 50, wave: "sawtooth", motif: [0, 5, 7, 10], noise: [520, 2500], bell: 0.2, drum: 1 },
  duongmon:  { name: "Đường Môn", timbre: "ám khí xé gió cao, châm ghim lách tách", base: 74, wave: "square", motif: [10, 7, 12, 15], noise: [5400, 1700], bell: 0.1, drum: 0.1 },
  ngudoc:    { name: "Ngũ Độc", timbre: "độc xì lệch tông, cổ trùng vo ve", base: 56, wave: "sawtooth", motif: [0, 1, 6, 5], noise: [1650, 650], bell: 0, drum: 0.2, detune: 16 },
  ngami:     { name: "Nga Mi", timbre: "kiếm thanh trong, chuông nhỏ", base: 71, wave: "triangle", motif: [7, 10, 12, 15], noise: [3300, 5300], bell: 0.5, drum: 0.05 },
  thuyyen:   { name: "Thúy Yên", timbre: "băng pha lê vỡ, song đao loang loáng", base: 72, wave: "sine", motif: [12, 10, 15, 17], noise: [4300, 7000], bell: 0.7, drum: 0 },
  caibang:   { name: "Cái Bang", timbre: "chưởng gió cuộn + trống bổng", base: 53, wave: "triangle", motif: [0, 5, 3, 7], noise: [380, 1650], bell: 0.1, drum: 0.7 },
  thiennhan: { name: "Thiên Nhẫn", timbre: "lửa ma công gầm, tro nổ lách tách", base: 50, wave: "sawtooth", motif: [0, 3, 6, 10], noise: [850, 2700], bell: 0, drum: 0.6, detune: 9 },
  vodang:    { name: "Võ Đang", timbre: "kiếm khí thái cực xoáy tròn", base: 62, wave: "triangle", motif: [0, 4, 7, 11], noise: [1350, 3700], bell: 0.3, drum: 0.2 },
  conlon:    { name: "Côn Lôn", timbre: "lôi điện giật, bùa chú nổ", base: 58, wave: "square", motif: [12, 7, 3, 0], noise: [6200, 850], bell: 0.2, drum: 0.4 },
  minhgiao:  { name: "Minh Giáo", timbre: "thánh hỏa bùng, hợp xướng trầm", base: 55, wave: "sawtooth", motif: [0, 7, 10, 12], noise: [680, 2300], bell: 0.3, drum: 0.5 },
  doanthi:   { name: "Đoàn Thị", timbre: "chỉ pháp tia sáng, ping pha lê", base: 69, wave: "sine", motif: [12, 15, 19, 24], noise: [2700, 4700], bell: 0.4, drum: 0 },
  magiao:    { name: "Ma Giáo", timbre: "tà khí lệch tông, hút ngược u ám", base: 47, wave: "sawtooth", motif: [0, 1, 6, 11], noise: [520, 280], bell: 0.2, drum: 0.5, detune: 24 },
  tieudao:   { name: "Tiêu Dao", timbre: "tiêu trúc + cầm gảy phiêu dật", base: 65, wave: "sine", motif: [5, 9, 12, 14], noise: [1150, 2450], bell: 0.4, drum: 0.1, flute: 1 }
};
/** 9 slot chiêu (khớp SKILL_KIT trong data.js) */
export const SLOT_SE = [
  { kind: "single", label: "Đánh đơn", desc: "một nhát gọn, trúng đích đanh" },
  { kind: "aoe", label: "Diện rộng", desc: "quét vòng, ba đợt nổ lan" },
  { kind: "buff", label: "Buff trạng thái", desc: "hợp âm dâng mềm quanh thân" },
  { kind: "ult", label: "Tuyệt kỹ", desc: "vận công dài, bùng nổ + chuông/trống lớn" },
  { kind: "stun", label: "Khống chế", desc: "choang kim loại, cao độ tụt khóa chặt" },
  { kind: "heal", label: "Hồi máu", desc: "arp sáng dịu, lấp lánh hồi phục" },
  { kind: "guard", label: "Hộ vệ", desc: "khiên chuông trầm, hợp âm vững" },
  { kind: "jointaoe", label: "Hợp kích môn phái", desc: "hai bè hòa quãng năm, nổ diện rộng" },
  { kind: "supreme", label: "Tối thượng cấp 200", desc: "toàn bộ chất âm phái + bùng nổ hai nhịp" }
];
function sectVoice(id, t, phase, kind, lv = 1, vel = 1) {
  const V = SECT_SE[id] || SECT_SE.vodang, up = Math.min(10, Math.max(0, lv - 1) * 0.22), base = V.base + up, light = lightSE();
  const big = kind === "ult" || kind === "supreme", soft = kind === "buff" || kind === "heal" || kind === "guard";
  if (phase === "cast") { // vận chiêu: gió tụ + cao độ dâng
    sweep(t, big ? 0.34 : 0.24, 0.09 * vel, V.noise[0], V.noise[1], 2.2);
    tone(base + V.motif[0], t, big ? 0.36 : 0.26, 0.13 * vel, V.wave, big ? 12 : 7, skillBus, V.detune || 0);
    if (V.bell > 0.35 && !light) bell(base + 12, t + 0.04, 0.07 * vel * V.bell, skillBus);
    if (id === "ngudoc" || id === "thiennhan" || id === "minhgiao") crackle(t, light ? 2 : 4, 0.05 * vel, id === "ngudoc" ? 2600 : 1500);
    return;
  }
  if (phase === "release") { // tung chiêu: motif phái + vệt gió
    const n = light ? 2 : big || kind === "jointaoe" ? 4 : 3;
    for (let i = 0; i < n; i++) {
      const m = base + V.motif[i % V.motif.length] + (kind === "jointaoe" && i % 2 ? 7 : 0);
      if (V.flute || V.wave === "triangle") pluck(m, t + i * 0.055, 0.2 * vel, skillBus);
      else tone(m, t + i * 0.055, 0.22, 0.16 * vel, V.wave, kind === "stun" ? -5 : 0, skillBus, V.detune || 0);
    }
    sweep(t, soft ? 0.3 : 0.2, (soft ? 0.05 : 0.11) * vel, V.noise[1], V.noise[0], 1.8);
    if (lv >= 10 && !light) tone(base + V.motif[0] + 12, t + 0.05, 0.3, 0.07 * vel, "sine");
    return;
  }
  // impact: trúng đích
  if (soft) {
    [0, 4, 7, 12].slice(0, light ? 3 : 4).forEach((d, i) => pluck(base + 12 + d, t + i * 0.08, 0.18 * vel, skillBus));
    if (kind === "guard") { drum(t, 0.3 * vel, 78, skillBus); bell(base, t, 0.16 * vel, skillBus); }
    if (kind === "heal" && !light) bell(base + 19, t + 0.2, 0.1 * vel, skillBus);
    return;
  }
  drum(t, vel * (big ? 0.75 : 0.5) * Math.max(V.drum, 0.28), big ? 58 : 74 + V.base * 0.5, skillBus);
  noise(t, big ? 0.4 : 0.2, (big ? 0.26 : 0.17) * vel, big ? 650 : 1050, 0.9, "lowpass", skillBus);
  tone(base + V.motif[V.motif.length - 1] - 12, t, big ? 0.7 : 0.38, 0.18 * vel, V.wave, -4, skillBus, V.detune || 0);
  if (V.bell > 0.15) bell(base + (big ? 0 : 12), t + 0.02, vel * (big ? 0.24 : 0.11) * V.bell + 0.02, skillBus);
  if (kind === "aoe" || kind === "jointaoe") [0.09, 0.18].forEach((dt, i) => { noise(t + dt, 0.18, 0.13 * vel, 900 + i * 500, 1, "lowpass", skillBus); drum(t + dt, 0.26 * vel, 95 + i * 25, skillBus); });
  if (kind === "stun") { bell(base + 24, t, 0.16 * vel, skillBus); tone(base + 17, t + 0.03, 0.4, 0.14 * vel, "square", -12); }
  if (big) { V.motif.forEach((d, i) => pluck(base + 12 + d, t + 0.06 + i * 0.07, 0.22 * vel, skillBus)); sweep(t, 0.5, 0.14 * vel, V.noise[0], V.noise[1] * 1.4, 1.4); }
  if (kind === "supreme") { drum(t + 0.24, 0.7 * vel, 52, skillBus); bell(base - 12, t + 0.24, 0.26 * vel, skillBus);
    if (!light) [0, 7, 12].forEach((d) => tone(base + d, t + 0.1, 0.9, 0.09 * vel, "sawtooth", 0, skillBus, (V.detune || 0) + 6)); }
  if (lv >= 20 && !light) bell(base + 24, t + 0.12, 0.09 * vel, skillBus);
}
/** SE 126 chiêu: skillSect(phái, slot 0–8, {lv, phase: "all"|"cast"|"release"|"impact", vel}) */
function skillSectSE(sectId, slot, o = {}) {
  const kind = SLOT_SE[slot]?.kind || "single", phase = o.phase || "all", lv = o.lv || 1, vel = o.vel ?? 1;
  const prio = slot === 3 || slot === 8 ? 3 : slot === 7 ? 2 : 1;
  const big = kind === "ult" || kind === "supreme";
  return se((t) => {
    if (phase !== "all") return sectVoice(sectId, t, phase, kind, lv, vel);
    const castD = big ? 0.34 : kind === "buff" || kind === "heal" || kind === "guard" ? 0.22 : 0.16;
    if (!lightSE()) sectVoice(sectId, t, "cast", kind, lv, vel);
    sectVoice(sectId, t + castD, "release", kind, lv, vel);
    sectVoice(sectId, t + castD + (big ? 0.3 : 0.2), "impact", kind, lv, vel);
  }, phase === "all" ? (big ? 1.6 : 1.05) : 0.55, prio);
}
/** 14 phản ứng trạng thái (id khớp REACTIONS trong combo.js), mỗi cái một âm riêng */
export const REACT_SE = {
  "bung-doc":        { name: "Bùng Độc", desc: "độc xì rồi nổ bụp", base: 54, wave: "sawtooth", noise: [2200, 500], motif: [0, 6] },
  "pha-bang":        { name: "Phá Băng", desc: "băng vỡ giòn + trống đập", base: 76, wave: "sine", noise: [6500, 2400], motif: [12, 5] },
  "thieu-dot-bung-no":{ name: "Thiêu Đốt Bùng Nổ", desc: "lửa bùng hai nhịp", base: 52, wave: "sawtooth", noise: [700, 2600], motif: [0, 7] },
  "ket-lieu-choang": { name: "Kết Liễu Choáng", desc: "choang chuông + chém kết liễu", base: 68, wave: "square", noise: [3600, 900], motif: [12, 0] },
  "huyet-am":        { name: "Huyết Ẩm", desc: "hút ngược trầm, máu về người", base: 48, wave: "sine", noise: [900, 240], motif: [7, 0] },
  "dien-giat-uot":   { name: "Điện Giật Ướt", desc: "sét giật lan trên nước", base: 64, wave: "square", noise: [6000, 1100], motif: [15, 3] },
  "doc-bang-ket-tinh":{ name: "Độc Băng Kết Tinh", desc: "pha lê độc kết tinh leng keng", base: 72, wave: "sine", noise: [4800, 6600], motif: [10, 15] },
  "soc-nhiet":       { name: "Sốc Nhiệt", desc: "hơi nước xì bùng choáng", base: 60, wave: "triangle", noise: [1400, 4200], motif: [5, 12] },
  "thieu-vet-thuong":{ name: "Thiêu Vết Thương", desc: "lửa xèo trên vết thương", base: 56, wave: "sawtooth", noise: [2600, 900], motif: [3, 10] },
  "loi-dinh-te-liet":{ name: "Lôi Đình Tê Liệt", desc: "sét khóa cứng, rung tê", base: 58, wave: "square", noise: [5200, 700], motif: [12, 12] },
  "doc-huyet-hoi-sinh":{ name: "Độc Huyết Hồi Sinh", desc: "hút độc hóa sinh khí dâng", base: 57, wave: "triangle", noise: [800, 2000], motif: [0, 9] },
  "tan-bang-boc-hoi":{ name: "Tan Băng Bốc Hơi", desc: "băng tan xì khói che mắt", base: 70, wave: "sine", noise: [3800, 1500], motif: [12, 7] },
  "xe-rach-vet-thuong":{ name: "Xé Rách Vết Thương", desc: "xé toạc, chảy máu thêm tầng", base: 50, wave: "sawtooth", noise: [1900, 420], motif: [6, 1] },
  "doc-hoa-cong-tam": { name: "Độc Hỏa Công Tâm", desc: "độc lửa công tâm, nhịp tim dồn", base: 51, wave: "sawtooth", noise: [1000, 3000], motif: [0, 6] }
};
const COMBO_TIER_N = [10, 25, 50, 100, 150, 200];
/** bảng đếm tổng SE (cho kiểm thử/báo cáo, không hiện giao diện) */
export const SE_CATALOG = {
  skill: Object.keys(SECT_SE).length * SLOT_SE.length, // 126
  chainPerSect: 4, chain: Object.keys(SECT_SE).length * 4, // mở/nối/bùng/bùng tối thượng × 14 phái
  comboTier: COMBO_TIER_N.length, joint: 4, react: Object.keys(REACT_SE).length,
  heroUlt: 4, pet: 5, mount: 1, boss: 3, mob: 6, uiNew: 1 + 4 + 1 // nâng chiêu + rương 4 bậc + thăm bái
};
SE_CATALOG.total = SE_CATALOG.skill + SE_CATALOG.chain + SE_CATALOG.comboTier + SE_CATALOG.joint +
  SE_CATALOG.react + SE_CATALOG.heroUlt + SE_CATALOG.pet + SE_CATALOG.mount + SE_CATALOG.boss + SE_CATALOG.mob + SE_CATALOG.uiNew;
let lastBossWarn = 0;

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
    sePlayed, seBlocked, seByPrio: [...seByPrio], seCap: seCap(), seMode: seMode(),
    bgmOn: bgmOn(), seOn: seOn(), bgmVol: settings().bgmVol ?? 1, seVol: settings().seVol ?? 1, skillVol: settings().skillVol ?? 1 }),
  catalog: SE_CATALOG, sectSE: SECT_SE, slotSE: SLOT_SE, reactSE: REACT_SE,
  click() { se((t) => pluck(note(7), t, 0.16, seBus), 0.2); },
  page() { se((t) => { noise(t, 0.16, 0.07, 2600, 0.7); pluck(note(5), t + 0.03, 0.12, seBus); }, 0.25); },
  hit(crit) { return se((t) => { noise(t, crit ? 0.18 : 0.09, crit ? 0.32 : 0.16, crit ? 900 : 1500, 1.2); drum(t, crit ? 0.38 : 0.18, crit ? 160 : 220); }, 0.25, 0); },
  hurt() { return se((t) => { drum(t, 0.3, 130); noise(t, 0.12, 0.14, 700, 1); }, 0.25, 0); },
  dodge() { return se((t) => { const f = noise(t, 0.18, 0.12, 3200, 2); f.frequency.exponentialRampToValueAtTime(900, t + 0.16); }, 0.25, 0); },
  heal() { se(arp([5, 7, 10], 69, 0.09, 0.22), 0.5); },
  skill() { return se((t) => { const f = noise(t, 0.7, 0.3, 400, 2); f.frequency.exponentialRampToValueAtTime(5000, t + 0.6); [0, 2, 4, 7].forEach((d, i) => pluck(note(d, 69), t + 0.08 * i, 0.28, seBus)); }, 0.8, 1); },
  /** v1.5: SE riêng 126 chiêu — skillSect(phái, slot 0–8, {lv, phase, vel}) */
  skillSect(sectId, slot, o) { return skillSectSE(sectId, slot, o); },
  /** tuyệt kỹ đệ tử theo phẩm 0 B · 1 A · 2 S · 3 SS (chất âm phái + lớp phẩm) */
  heroUlt(sectId, q = 0, lv = 1) { return se((t) => { const V = SECT_SE[sectId] || SECT_SE.vodang;
    if (!lightSE()) sectVoice(sectId, t, "cast", "ult", lv, 0.9 + q * 0.12);
    sectVoice(sectId, t + 0.34, "release", "ult", lv, 0.9 + q * 0.12);
    sectVoice(sectId, t + 0.64, "impact", "ult", lv, 0.9 + q * 0.12);
    if (q >= 1) [0, 4, 7].forEach((d, i) => pluck(V.base + 19 + d, t + 0.7 + i * 0.07, 0.18, skillBus));
    if (q >= 2) bell(V.base + 12, t + 0.85, 0.2, skillBus);
    if (q >= 3) { drum(t + 1.0, 0.6, 60, skillBus); [12, 16, 19, 24].forEach((d, i) => pluck(V.base + d, t + 1.0 + i * 0.06, 0.22, skillBus)); }
  }, 1.7, 3); },
  /** liên chiêu: mở chuỗi (bước 1) */
  chainOpen(sectId) { const V = SECT_SE[sectId] || SECT_SE.vodang;
    return se((t) => { pluck(V.base + 12 + V.motif[0], t, 0.14, skillBus); sweep(t, 0.18, 0.05, V.noise[0], V.noise[1], 2.4); }, 0.35, 2); },
  /** liên chiêu: nối bước, cao độ tăng theo bước */
  chainStep(sectId, step = 2) { const V = SECT_SE[sectId] || SECT_SE.vodang;
    return se((t) => { pluck(V.base + 12 + V.motif[step % V.motif.length] + step * 2, t, 0.17, skillBus);
      pluck(V.base + 19 + step * 2, t + 0.06, 0.12, skillBus); }, 0.35, 2); },
  /** liên chiêu: bùng chuỗi theo độ dài; chuỗi tối thượng (dài ≥4 hoặc ult) bùng lớn riêng phái */
  chainBurst(sectId, len = 2, ult = false) { const V = SECT_SE[sectId] || SECT_SE.vodang, big = ult || len >= 4;
    return se((t) => { const n = Math.min(6, len + 2);
      for (let i = 0; i < n; i++) pluck(V.base + 12 + V.motif[i % V.motif.length] + Math.floor(i / V.motif.length) * 12, t + i * 0.06, 0.24, skillBus);
      drum(t + n * 0.06, big ? 0.75 : 0.5, big ? 56 : 72, skillBus);
      noise(t + n * 0.06, big ? 0.45 : 0.28, big ? 0.26 : 0.17, 700, 0.9, "lowpass", skillBus);
      bell(V.base + (big ? 0 : 12), t + n * 0.06, big ? 0.26 : 0.15, skillBus);
      if (big && !lightSE()) sectVoice(sectId, t + n * 0.06 + 0.1, "impact", "supreme", 10, 0.85);
    }, big ? 1.6 : 1.0, big ? 3 : 2); },
  /** mốc combo x10/25/50/100/150/200 — mỗi mốc một âm, càng cao càng hoành tráng */
  comboTier(n) { let idx = COMBO_TIER_N.findIndex((x) => x >= n); if (idx < 0) idx = 5;
    return se((t) => { const degs = [0, 2, 4, 7, 10, 12, 15, 19].slice(0, 3 + idx);
      degs.forEach((d, i) => pluck(note(d, 60 + idx * 2), t + i * 0.055, 0.26, skillBus));
      if (idx >= 2) drum(t, 0.45 + idx * 0.06, 84 - idx * 4, skillBus);
      if (idx >= 3) bell(note(7, 60 + idx * 2), t + degs.length * 0.055, 0.2, skillBus);
      if (idx >= 5) { drum(t + 0.5, 0.7, 55, skillBus); bell(48, t + 0.5, 0.28, skillBus); }
    }, 0.6 + idx * 0.15, 2); },
  combo(n) { return Audio.comboTier(n); },
  /** hợp kích: "fate" duyên phận · "elem-sinh" ngũ hành tương sinh · "elem-khac" tương khắc · "role" vai trò */
  joint(kind = "fate") { return se((t) => {
    if (kind === "elem-sinh") { [0, 2, 4, 7, 9, 12].forEach((d, i) => pluck(note(d, 62), t + i * 0.06, 0.26, skillBus)); bell(note(10, 62), t + 0.38, 0.18, skillBus); }
    else if (kind === "elem-khac") { tone(62, t, 0.4, 0.2, "sawtooth", -6, skillBus, 18); tone(68, t + 0.05, 0.4, 0.18, "sawtooth", -9, skillBus, -14); drum(t + 0.12, 0.55, 70, skillBus); noise(t + 0.12, 0.3, 0.2, 800, 0.9, "lowpass", skillBus); }
    else if (kind === "role") { [0, 0.16, 0.3].forEach((dt, i) => drum(t + dt, 0.4 + i * 0.12, 110 - i * 14, skillBus)); [0, 4, 7].forEach((d, i) => pluck(note(d, 64), t + 0.3 + i * 0.06, 0.24, skillBus)); }
    else { arp([0, 4, 7, 10, 12], 62, 0.07, 0.3)(t); drum(t, 0.5, 90, skillBus); bell(note(7, 62), t + 0.3, 0.18, skillBus); }
  }, 0.95, 2); },
  /** phản ứng trạng thái theo id REACTIONS (14 âm riêng); không id = âm chung cũ */
  react(id) { const R = REACT_SE[id];
    if (!R) return se((t) => { const f = noise(t, 0.35, 0.2, 500, 2); f.frequency.exponentialRampToValueAtTime(3400, t + 0.3); pluck(note(10, 66), t + 0.12, 0.26, seBus); }, 0.5, 2);
    return se((t) => { sweep(t, 0.32, 0.16, R.noise[0], R.noise[1], 1.8);
      tone(R.base + R.motif[0], t + 0.03, 0.3, 0.17, R.wave, R.motif[1] - R.motif[0], skillBus);
      drum(t + 0.16, 0.4, 76, skillBus); noise(t + 0.16, 0.22, 0.16, 850, 0.9, "lowpass", skillBus);
      if (!lightSE()) pluck(R.base + 12 + R.motif[1], t + 0.2, 0.16, skillBus);
    }, 0.7, 2); },
  /** chiêu thần thú: fire · bolt · nova · heal · shield */
  petSkill(kind) { return se((t) => {
    if (kind === "bolt") { tone(88, t, 0.28, 0.2, "square", -30, skillBus); noise(t, 0.2, 0.2, 5200, 1.2, "highpass", skillBus); drum(t + 0.18, 0.45, 72, skillBus); }
    else if (kind === "nova") { drum(t, 0.65, 58, skillBus); noise(t, 0.45, 0.24, 620, 0.8, "lowpass", skillBus); [0, 7, 12].forEach((d, i) => pluck(57 + d, t + 0.08 + i * 0.07, 0.2, skillBus)); }
    else if (kind === "heal") { [0, 4, 7, 12].forEach((d, i) => pluck(69 + d, t + i * 0.08, 0.18, skillBus)); bell(81, t + 0.25, 0.12, skillBus); }
    else if (kind === "shield") { bell(57, t, 0.22, skillBus); bell(64, t + 0.08, 0.16, skillBus); drum(t, 0.3, 80, skillBus); }
    else { crackle(t, lightSE() ? 3 : 7, 0.14, 1600); sweep(t, 0.4, 0.16, 700, 2600, 1.6); drum(t + 0.3, 0.45, 68, skillBus); }
  }, 0.9, 2); },
  /** thú cưỡi xung phong mở trận: vó ngựa dồn + tù và */
  mountCharge() { return se((t) => { [0, 0.22, 0.42, 0.6, 0.76, 0.9].forEach((dt, i) => drum(t + dt, 0.3 + i * 0.07, 120 - i * 7, skillBus));
    tone(55, t + 0.1, 0.7, 0.14, "sawtooth", 7, skillBus); tone(62, t + 0.45, 0.6, 0.13, "sawtooth", 5, skillBus); }, 1.3, 2); },
  /** boss báo trước liên chiêu/Chấn Địa (chống spam 1,4s) */
  bossWarn() { const now = performance.now(); if (now - lastBossWarn < 1400) return false; lastBossWarn = now;
    return se((t) => { bell(41, t, 0.3, skillBus); bell(41, t + 0.32, 0.34, skillBus); drum(t, 0.55, 62, skillBus); drum(t + 0.32, 0.65, 58, skillBus);
      sweep(t, 0.6, 0.1, 300, 1500, 2.4); }, 1.1, 2); },
  /** quái trúng đòn / bạo kích (ưu tiên thấp, throttle ở nơi gọi) */
  mobHit(crit) { return Audio.hit(crit); },
  mobDie() { return se((t) => { tone(58, t, 0.45, 0.16, "sawtooth", -16, skillBus); noise(t + 0.08, 0.3, 0.15, 520, 0.9, "lowpass", skillBus); drum(t + 0.2, 0.35, 64, skillBus); }, 0.6, 1); },
  /** hút máu: vệt hút ngược + nốt trầm về người */
  drain() { return se((t) => { sweep(t, 0.35, 0.13, 2400, 420, 2.2); pluck(57, t + 0.22, 0.18, skillBus); pluck(64, t + 0.32, 0.14, skillBus); }, 0.55, 1); },
  mobHeal() { return se((t) => { [0, 4, 7].forEach((d, i) => pluck(72 + d, t + i * 0.07, 0.13, skillBus)); }, 0.45, 0); },
  /** nâng cấp kỹ năng (cao độ theo cấp mới) */
  skillUp(lv = 1) { const up = Math.min(12, lv); return se((t) => { [0, 4, 7, 12].forEach((d, i) => pluck(62 + up + d, t + i * 0.07, 0.24, skillBus));
    bell(74 + up, t + 0.3, 0.16, skillBus); }, 0.8, 1); },
  /** mở rương theo bậc 0 thường · 1 bạc · 2 vàng/bảo vật · 3 rương cấp cao */
  chest(tier = 0) { const q = Math.max(0, Math.min(3, tier)); return se((t) => {
    sweep(t, 0.28, 0.12, 420, 1500, 3, seBus); noise(t + 0.24, 0.12, 0.14, 900, 1, "lowpass", seBus);
    [0, 4, 7, 12, 16].slice(0, 2 + q).forEach((d, i) => pluck(69 + d, t + 0.3 + i * 0.07, 0.24, seBus));
    if (q >= 2) bell(81, t + 0.55, 0.18, seBus); if (q >= 3) drum(t + 0.62, 0.5, 78, seBus);
  }, 1.0, 1); },
  /** thăm bái cao thủ; lên bậc thân mật thêm chuông + arp */
  visit(tierUp = false) { return se((t) => { bell(57, t, 0.2, seBus); pluck(69, t + 0.12, 0.2, seBus); pluck(76, t + 0.24, 0.18, seBus);
    if (tierUp) { [0, 4, 7, 12].forEach((d, i) => pluck(69 + d, t + 0.36 + i * 0.07, 0.24, seBus)); bell(81, t + 0.66, 0.2, seBus); }
  }, tierUp ? 1.2 : 0.7, 1); },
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
