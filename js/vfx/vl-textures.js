// Texture vẽ bằng canvas cho bộ VFX Võ Lâm 12 phái — không cần file ảnh.
// Mọi texture được cache theo (engine, khoá).
import { Texture2D, TextureWrapMode } from "@galacean/engine";

const cache = new WeakMap();
export function tex(engine, key, w, h, draw, wrap = "clamp") {
  let m = cache.get(engine); if (!m) cache.set(engine, (m = new Map()));
  if (m.has(key)) return m.get(key);
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new Texture2D(engine, w, h); t.setImageSource(c); t.generateMipmaps();
  t.wrapModeU = wrap === "repeat" || wrap === "repeatU" ? TextureWrapMode.Repeat : TextureWrapMode.Clamp;
  t.wrapModeV = wrap === "repeat" ? TextureWrapMode.Repeat : TextureWrapMode.Clamp;
  t.__key = key; t.__canvas = c; // dùng khi bake ra FBX
  m.set(key, t);
  return t;
}
export const rgba = (hex, a = 1) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const TAU = Math.PI * 2;
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function glowStroke(g, col, w, blur, a = 1) { g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; g.shadowColor = col; g.shadowBlur = blur; }
function circle(g, r) { g.beginPath(); g.arc(0, 0, r, 0, TAU); }

/* ------------------------------------------------------------------ cơ bản */
export const glowTex = (e) => tex(e, "glow", 128, 128, (g, W) => {
  const rg = g.createRadialGradient(W / 2, W / 2, 0, W / 2, W / 2, W / 2);
  rg.addColorStop(0, "rgba(255,255,255,1)"); rg.addColorStop(0.25, "rgba(255,255,255,0.55)"); rg.addColorStop(0.6, "rgba(255,255,255,0.12)"); rg.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = rg; g.fillRect(0, 0, W, W);
});
export const ringTex = (e) => tex(e, "ring", 256, 256, (g, W) => {
  const rg = g.createRadialGradient(W / 2, W / 2, W * 0.28, W / 2, W / 2, W / 2);
  rg.addColorStop(0, "rgba(255,255,255,0)"); rg.addColorStop(0.62, "rgba(255,255,255,1)"); rg.addColorStop(0.78, "rgba(255,255,255,0.45)"); rg.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = rg; g.fillRect(0, 0, W, W);
});
/** Vòng chỉ định mục tiêu: vòng + 4 móc góc */
export const reticleTex = (e) => tex(e, "reticle", 256, 256, (g, W) => {
  g.translate(W / 2, W / 2); glowStroke(g, "#ffffff", 6, 10);
  circle(g, 92); g.stroke(); g.lineWidth = 3; g.globalAlpha = 0.6; circle(g, 112); g.stroke(); g.globalAlpha = 1;
  g.lineWidth = 9;
  for (let i = 0; i < 4; i++) { g.save(); g.rotate(i * Math.PI / 2 + Math.PI / 4); g.beginPath(); g.moveTo(-22, -122); g.lineTo(0, -100); g.lineTo(22, -122); g.stroke(); g.restore(); }
});
export const chevronTex = (e) => tex(e, "chevron", 128, 128, (g, W) => {
  g.translate(W / 2, W / 2); g.fillStyle = "#fff"; g.shadowColor = "#fff"; g.shadowBlur = 12;
  g.beginPath(); g.moveTo(-40, -26); g.lineTo(0, 22); g.lineTo(40, -26); g.lineTo(26, -36); g.lineTo(0, -4); g.lineTo(-26, -36); g.closePath(); g.fill();
});
/** Vệt sáng dọc (cho dải xoắn ốc, vệt kéo theo, cột) — mềm 2 bên, lốm đốm theo chiều dài (lặp được) */
export const streakTex = (e) => tex(e, "streak", 64, 256, (g, W, H) => {
  const lg = g.createLinearGradient(0, 0, W, 0); lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.5, "rgba(255,255,255,1)"); lg.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = lg; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "destination-in";
  const vg = g.createLinearGradient(0, 0, 0, H); for (let i = 0; i <= 8; i++) vg.addColorStop(i / 8, `rgba(0,0,0,${i % 2 ? 0.35 : 1})`);
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
}, "repeat");
/** Cột sáng: mờ dần lên đỉnh (hàng 0 = đỉnh), vệt dọc lặp theo U */
export const beamColumnTex = (e) => tex(e, "beamcol", 128, 256, (g, W, H) => {
  const img = g.createImageData(W, H), d = img.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const v = 1 - y / H, u = x / W;
    const a = Math.pow(v, 1.3) * Math.min(1, (1 - v) * 10 + 0.1) * Math.min(1, v * 20) * (0.55 + 0.45 * Math.pow(0.5 + 0.5 * Math.sin(u * TAU * 4 + Math.sin(u * TAU * 2) * 1.4), 3));
    const i = (y * W + x) * 4; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = Math.min(255, a * 255);
  }
  g.putImageData(img, 0, 0);
}, "repeatU");
/** Lửa cuộn dọc (cột lửa, hào quang lửa) */
export const flameColumnTex = (e) => tex(e, "flamecol", 128, 256, (g, W, H) => {
  const r = rng(5);
  for (let i = 0; i < 90; i++) {
    const x = r() * W, y = r() * H, w = 6 + r() * 18, h = 30 + r() * 70;
    const lg = g.createRadialGradient(x, y, 0, x, y, h);
    lg.addColorStop(0, "rgba(255,255,255,0.55)"); lg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = lg; g.beginPath(); g.ellipse(x, y, w, h, 0, 0, TAU); g.fill();
    if (y < h) { g.beginPath(); g.ellipse(x, y + H, w, h, 0, 0, TAU); g.fill(); } if (y > H - h) { g.beginPath(); g.ellipse(x, y - H, w, h, 0, 0, TAU); g.fill(); }
  }
  g.globalCompositeOperation = "destination-in";
  const vg = g.createLinearGradient(0, 0, 0, H); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(0.45, "rgba(0,0,0,0.55)"); vg.addColorStop(0.9, "rgba(0,0,0,1)"); vg.addColorStop(1, "rgba(0,0,0,0.15)");
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
}, "repeatU");
/** Tia (beam) nằm ngang: lõi trắng, mềm 2 mép, 2 đầu thuôn */
export const beamTex = (e) => tex(e, "beam", 256, 64, (g, W, H) => {
  const lg = g.createLinearGradient(0, 0, 0, H); lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.42, "rgba(255,255,255,0.8)"); lg.addColorStop(0.5, "rgba(255,255,255,1)"); lg.addColorStop(0.58, "rgba(255,255,255,0.8)"); lg.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = lg; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "destination-in";
  const hg = g.createLinearGradient(0, 0, W, 0); hg.addColorStop(0, "rgba(0,0,0,0)"); hg.addColorStop(0.06, "rgba(0,0,0,1)"); hg.addColorStop(0.9, "rgba(0,0,0,1)"); hg.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = hg; g.fillRect(0, 0, W, H);
});
/** Vệt chém hình cung (dùng cho mesh quạt): sáng ở mép ngoài, mờ dần vào trong và về đuôi */
export const slashTex = (e) => tex(e, "slash", 256, 128, (g, W, H) => {
  const img = g.createImageData(W, H), d = img.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = x / W, v = y / H; // u: dọc cung (0 đuôi → 1 đầu), v: 0 trong → 1 ngoài
    const edge = Math.exp(-Math.pow((v - 0.85) / 0.08, 2)) * 1.0 + Math.pow(v, 3) * 0.6;
    const a = edge * Math.pow(u, 1.5) * Math.min(1, (1 - u) * 12);
    const i = (y * W + x) * 4; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = Math.min(255, a * 255);
  }
  g.putImageData(img, 0, 0);
});
/** Vết chém chữ X / vệt sáng khi trúng */
export const slashMarkTex = (e) => tex(e, "slashmark", 256, 64, (g, W, H) => {
  g.translate(W / 2, H / 2);
  const lg = g.createLinearGradient(-W / 2, 0, W / 2, 0); lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.5, "rgba(255,255,255,1)"); lg.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = lg; g.shadowColor = "#fff"; g.shadowBlur = 8;
  g.beginPath(); g.moveTo(-W / 2, 0); g.quadraticCurveTo(0, -H * 0.32, W / 2, 0); g.quadraticCurveTo(0, H * 0.12, -W / 2, 0); g.fill();
});
export const crackTex = (e) => tex(e, "crack", 256, 256, (g, W) => {
  const r = rng(9); g.translate(W / 2, W / 2); g.lineCap = "round";
  const branch = (x, y, a, len, w, depth) => {
    if (depth > 4 || len < 6) return;
    let px = x, py = y;
    const n = 4 + (r() * 4 | 0);
    for (let i = 0; i < n; i++) { const nx = px + Math.cos(a) * len / n, ny = py + Math.sin(a) * len / n; glowStroke(g, "#ffffff", w, 6, 0.9); g.beginPath(); g.moveTo(px, py); g.lineTo(nx, ny); g.stroke(); px = nx; py = ny; a += (r() - 0.5) * 0.7; }
    if (r() < 0.75) branch(px, py, a + (r() - 0.5) * 1.4, len * 0.6, w * 0.65, depth + 1);
    branch(px, py, a + (r() - 0.5) * 0.5, len * 0.55, w * 0.7, depth + 1);
  };
  for (let i = 0; i < 9; i++) branch(0, 0, (i / 9) * TAU + r() * 0.5, 60 + r() * 50, 6, 0);
  const rg = g.createRadialGradient(0, 0, 0, 0, 0, 40); rg.addColorStop(0, "rgba(255,255,255,0.9)"); rg.addColorStop(1, "rgba(255,255,255,0)");
  g.globalAlpha = 1; g.fillStyle = rg; g.fillRect(-40, -40, 80, 80);
});
/** Khói (dùng blend thường): cụm mây xám-trắng */
export const smokeTex = (e) => tex(e, "smoke", 128, 128, (g, W) => {
  const r = rng(3);
  for (let i = 0; i < 26; i++) {
    const a = r() * TAU, d = r() * W * 0.22, x = W / 2 + Math.cos(a) * d, y = W / 2 + Math.sin(a) * d, rad = W * (0.12 + r() * 0.16);
    const rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, "rgba(255,255,255,0.28)"); rg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = rg; g.fillRect(0, 0, W, W);
  }
});
/** 3 biến thể tia sét dọc (đỉnh → đáy) */
export const boltTex = (e, k) => tex(e, "bolt" + k, 64, 256, (g, W, H) => {
  const r = rng(17 + k * 31);
  const path = (x0, y0, len, w, a, depth) => {
    let x = x0, y = y0; const pts = [[x, y]];
    const n = 10;
    for (let i = 0; i < n; i++) { y += len / n; x += (r() - 0.5) * W * 0.32; x = Math.max(6, Math.min(W - 6, x)); pts.push([x, y]); }
    for (const [lw, al, bl] of [[w * 3, 0.35, 14], [w, 1, 4]]) { glowStroke(g, "#ffffff", lw, bl, al * a); g.beginPath(); pts.forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py))); g.stroke(); }
    if (depth < 2) for (let i = 2; i < n - 2; i += 3) if (r() < 0.6) path(pts[i][0], pts[i][1], len * 0.35, w * 0.6, a * 0.7, depth + 1);
  };
  path(W / 2, 0, H, 3.2, 1, 0);
});
/** Chữ số sát thương (mỗi số một texture nhỏ) */
export function numberCanvasTex(engine, text, color, crit) {
  const c = document.createElement("canvas"); c.width = 256; c.height = 96;
  const g = c.getContext("2d");
  g.font = `900 ${crit ? 72 : 58}px Anton, Impact, "Arial Black", sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  g.lineJoin = "round"; g.lineWidth = 10; g.strokeStyle = "rgba(20,8,0,0.95)"; g.strokeText(text, 128, 52);
  const lg = g.createLinearGradient(0, 20, 0, 84); lg.addColorStop(0, "#ffffff"); lg.addColorStop(0.5, color); lg.addColorStop(1, crit ? "#ff3b1f" : color);
  g.fillStyle = lg; g.fillText(text, 128, 52);
  const t = new Texture2D(engine, 256, 96); t.setImageSource(c); t.generateMipmaps(); t.__key = "so_" + (crit ? "crit" : "thuong"); t.__canvas = c; return t;
}

/* ------------------------------------------------------------------ hình hạt / đầu đạn */
export const shapeTex = {
  spark: (e) => tex(e, "p_spark", 64, 64, (g, W) => {
    const c = W / 2, rg = g.createRadialGradient(c, c, 0, c, c, c); rg.addColorStop(0, "rgba(255,255,255,1)"); rg.addColorStop(0.2, "rgba(255,255,255,0.7)"); rg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = rg; g.fillRect(0, 0, W, W);
    for (const [w, h] of [[W, 3], [3, W]]) { const lg = g.createRadialGradient(c, c, 0, c, c, c); lg.addColorStop(0, "rgba(255,255,255,1)"); lg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = lg; g.fillRect(c - w / 2, c - h / 2, w, h); }
  }),
  ember: (e) => tex(e, "p_ember", 64, 64, (g, W) => {
    const c = W / 2, rg = g.createRadialGradient(c, c, 0, c, c, c); rg.addColorStop(0, "rgba(255,255,255,1)"); rg.addColorStop(0.35, "rgba(255,255,255,0.5)"); rg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = rg; g.fillRect(0, 0, W, W);
  }),
  petal: (e) => tex(e, "p_petal", 64, 64, (g, W) => {
    g.translate(W / 2, W / 2); g.rotate(0.6);
    const lg = g.createLinearGradient(0, -26, 0, 26); lg.addColorStop(0, "rgba(255,255,255,1)"); lg.addColorStop(1, "rgba(255,255,255,0.55)");
    g.fillStyle = lg; g.shadowColor = "#fff"; g.shadowBlur = 6;
    g.beginPath(); g.moveTo(0, -26); g.bezierCurveTo(20, -14, 18, 16, 0, 26); g.bezierCurveTo(-18, 16, -20, -14, 0, -26); g.fill();
  }),
  snowflake: (e) => tex(e, "p_snow", 64, 64, (g, W) => {
    g.translate(W / 2, W / 2); glowStroke(g, "#fff", 3, 6);
    for (let i = 0; i < 6; i++) { g.save(); g.rotate(i * Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -26); g.moveTo(0, -14); g.lineTo(-7, -20); g.moveTo(0, -14); g.lineTo(7, -20); g.stroke(); g.restore(); }
  }),
  bubble: (e) => tex(e, "p_bubble", 64, 64, (g, W) => {
    g.translate(W / 2, W / 2);
    const rg = g.createRadialGradient(0, 0, 10, 0, 0, 26); rg.addColorStop(0, "rgba(255,255,255,0.15)"); rg.addColorStop(0.85, "rgba(255,255,255,0.9)"); rg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = rg; circle(g, 26); g.fill(); g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); g.ellipse(-8, -9, 6, 4, -0.6, 0, TAU); g.fill();
  }),
  leaf: (e) => tex(e, "p_leaf", 64, 64, (g, W) => {
    g.translate(W / 2, W / 2); g.rotate(-0.5); g.fillStyle = "#fff"; g.shadowColor = "#fff"; g.shadowBlur = 5;
    g.beginPath(); g.moveTo(0, -28); g.quadraticCurveTo(18, 0, 0, 28); g.quadraticCurveTo(-18, 0, 0, -28); g.fill();
    g.globalCompositeOperation = "destination-out"; g.lineWidth = 2; g.strokeStyle = "#000"; g.beginPath(); g.moveTo(0, -24); g.lineTo(0, 24); g.stroke();
  }),
  needle: (e) => tex(e, "p_needle", 128, 32, (g, W, H) => {
    const lg = g.createLinearGradient(0, 0, W, 0); lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.75, "rgba(255,255,255,0.9)"); lg.addColorStop(1, "rgba(255,255,255,1)");
    g.fillStyle = lg; g.shadowColor = "#fff"; g.shadowBlur = 6; g.beginPath(); g.moveTo(0, H / 2 - 2); g.lineTo(W * 0.85, H / 2 - 4); g.lineTo(W, H / 2); g.lineTo(W * 0.85, H / 2 + 4); g.lineTo(0, H / 2 + 2); g.fill();
  }),
  glyph: (e) => tex(e, "p_glyph", 64, 64, (g, W) => {
    g.fillStyle = "rgba(255,255,255,0.9)"; g.shadowColor = "#fff"; g.shadowBlur = 6; g.fillRect(20, 6, 24, 52);
    g.globalCompositeOperation = "destination-out"; g.strokeStyle = "#000"; g.lineWidth = 2.5; g.shadowBlur = 0;
    g.beginPath(); g.moveTo(26, 14); g.lineTo(38, 14); g.moveTo(32, 14); g.lineTo(32, 30); g.moveTo(25, 24); g.quadraticCurveTo(32, 36, 39, 24); g.moveTo(26, 40); g.lineTo(38, 48); g.moveTo(38, 40); g.lineTo(26, 48); g.stroke();
  }),
  flame: (e) => tex(e, "p_flame", 64, 64, (g, W) => {
    g.translate(W / 2, W / 2 + 6);
    const rg = g.createRadialGradient(0, 6, 2, 0, 0, 28); rg.addColorStop(0, "rgba(255,255,255,1)"); rg.addColorStop(0.5, "rgba(255,255,255,0.6)"); rg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = rg; g.beginPath(); g.moveTo(0, -30); g.bezierCurveTo(18, -8, 20, 14, 0, 20); g.bezierCurveTo(-20, 14, -18, -8, 0, -30); g.fill();
  }),
  shard: (e) => tex(e, "p_shard", 32, 128, (g, W, H) => {
    const lg = g.createLinearGradient(0, 0, W, 0); lg.addColorStop(0, "rgba(255,255,255,0.55)"); lg.addColorStop(0.5, "rgba(255,255,255,1)"); lg.addColorStop(1, "rgba(255,255,255,0.45)");
    g.fillStyle = lg; g.shadowColor = "#fff"; g.shadowBlur = 5; g.beginPath(); g.moveTo(W / 2, 2); g.lineTo(W - 4, H * 0.3); g.lineTo(W / 2, H - 2); g.lineTo(4, H * 0.3); g.closePath(); g.fill();
  }),
  /** chưởng: bàn tay xoè */
  palm: (e) => tex(e, "p_palm", 256, 256, (g, W) => {
    g.translate(W / 2, W / 2 + 18);
    const draw = () => {
      g.beginPath(); g.ellipse(0, 30, 58, 64, 0, 0, TAU); g.fill();
      for (const [x, len, a, w] of [[-44, 86, -0.18, 17], [-16, 104, -0.05, 18], [12, 104, 0.05, 18], [38, 88, 0.17, 17]]) { g.save(); g.translate(x, -10); g.rotate(a); g.beginPath(); g.roundRect(-w / 2, -len, w, len + 10, w / 2); g.fill(); g.restore(); }
      g.save(); g.translate(-56, 40); g.rotate(-0.9); g.beginPath(); g.roundRect(-10, -66, 21, 70, 10); g.fill(); g.restore();
    };
    g.shadowColor = "#fff"; g.shadowBlur = 30; g.fillStyle = "rgba(255,255,255,0.5)"; draw();
    g.shadowBlur = 8; g.fillStyle = "rgba(255,255,255,0.95)"; g.scale(0.82, 0.82); draw();
    g.globalCompositeOperation = "destination-out"; g.lineWidth = 3; g.strokeStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.arc(0, 40, 34, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  }),
  /** quả cầu năng lượng (độc / lửa) */
  orb: (e) => tex(e, "p_orb", 128, 128, (g, W) => {
    g.translate(W / 2, W / 2);
    const rg = g.createRadialGradient(0, 0, 0, 0, 0, W / 2); rg.addColorStop(0, "rgba(255,255,255,1)"); rg.addColorStop(0.3, "rgba(255,255,255,0.85)"); rg.addColorStop(0.55, "rgba(255,255,255,0.35)"); rg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = rg; g.fillRect(-W / 2, -W / 2, W, W);
    glowStroke(g, "#fff", 3, 8, 0.8); for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(0, 0, 22 + i * 6, i * 2.1, i * 2.1 + 2.2); g.stroke(); }
  }),
  /** kiếm khí: thanh kiếm nằm ngang (mũi bên phải) */
  sword: (e) => tex(e, "p_sword", 256, 64, (g, W, H) => {
    g.translate(0, H / 2); g.shadowColor = "#fff"; g.shadowBlur = 12;
    const lg = g.createLinearGradient(0, 0, W, 0); lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.35, "rgba(255,255,255,0.75)"); lg.addColorStop(1, "rgba(255,255,255,1)");
    g.fillStyle = lg; g.beginPath(); g.moveTo(10, -3); g.lineTo(W * 0.62, -7); g.lineTo(W - 6, 0); g.lineTo(W * 0.62, 7); g.lineTo(10, 3); g.fill();
    g.fillStyle = "rgba(255,255,255,0.9)"; g.fillRect(W * 0.3, -14, 6, 28);
  })
};

/* ------------------------------------------------------------------ vòng pháp 12 phái (nhìn từ trên xuống, 512²) */
function baseRings(g, c, accent) {
  glowStroke(g, c, 7, 18); circle(g, 238); g.stroke();
  glowStroke(g, "#ffffff", 2.5, 8, 0.9); circle(g, 224); g.stroke();
  glowStroke(g, c, 3, 12, 0.85); circle(g, 120); g.stroke();
  const rg = g.createRadialGradient(0, 0, 0, 0, 0, 250); rg.addColorStop(0, rgba(accent || c, 0.45)); rg.addColorStop(0.5, rgba(accent || c, 0.12)); rg.addColorStop(1, rgba(accent || c, 0));
  g.globalAlpha = 1; g.shadowBlur = 0; g.fillStyle = rg; circle(g, 250); g.fill();
}
function ticks(g, c, n, r0, r1, w = 2) { glowStroke(g, c, w, 6, 0.9); for (let i = 0; i < n; i++) { const a = i / n * TAU; g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); g.stroke(); } }
function polygon(g, n, r, rot = 0) { g.beginPath(); for (let i = 0; i <= n; i++) { const a = rot + i / n * TAU; g[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } }
function petalShape(g, len, wid) { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(wid, -len * 0.35, wid * 0.7, -len * 0.85, 0, -len); g.bezierCurveTo(-wid * 0.7, -len * 0.85, -wid, -len * 0.35, 0, 0); }

const MOTIFS = {
  lotus(g, c, s) { // Thiếu Lâm: bánh xe pháp luân + hoa sen
    ticks(g, "#fff", 72, 200, 222, 1.5);
    glowStroke(g, c, 3, 10); for (let i = 0; i < 16; i++) { g.save(); g.rotate(i / 16 * TAU); g.translate(0, -118); petalShape(g, 70, 22); g.stroke(); g.restore(); }
    glowStroke(g, c, 2, 8, 0.7); for (let i = 0; i < 16; i++) { g.save(); g.rotate((i + 0.5) / 16 * TAU); g.translate(0, -122); petalShape(g, 56, 16); g.stroke(); g.restore(); }
    glowStroke(g, "#fff", 3, 8); for (let i = 0; i < 8; i++) { g.save(); g.rotate(i / 8 * TAU); g.beginPath(); g.moveTo(0, -30); g.lineTo(0, -116); g.stroke(); g.restore(); }
    circle(g, 30); g.stroke(); glowStroke(g, c, 6, 14); circle(g, 60); g.stroke();
  },
  flame(g, c) { // Thiên Vương: vòng lửa + giáo chữ thập
    for (let i = 0; i < 24; i++) { g.save(); g.rotate(i / 24 * TAU); g.translate(0, -186); const lg = g.createLinearGradient(0, 26, 0, -38); lg.addColorStop(0, rgba(c, 0.95)); lg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = lg; g.shadowColor = c; g.shadowBlur = 10; g.beginPath(); g.moveTo(-13, 26); g.quadraticCurveTo(-10, -8, 0, -38); g.quadraticCurveTo(10, -8, 13, 26); g.fill(); g.restore(); }
    glowStroke(g, "#fff", 4, 10); for (let i = 0; i < 4; i++) { g.save(); g.rotate(i * Math.PI / 2 + Math.PI / 4); g.beginPath(); g.moveTo(0, -20); g.lineTo(0, -150); g.moveTo(-12, -128); g.lineTo(0, -156); g.lineTo(12, -128); g.stroke(); g.restore(); }
    glowStroke(g, c, 5, 14); polygon(g, 8, 90, Math.PI / 8); g.stroke();
  },
  gear(g, c) { // Đường Môn: bánh răng cơ quan + tâm ngắm
    glowStroke(g, c, 4, 10); g.beginPath();
    for (let i = 0; i < 32; i++) { const a0 = i / 32 * TAU, a1 = (i + 0.5) / 32 * TAU, a2 = (i + 1) / 32 * TAU; g.lineTo(Math.cos(a0) * 196, Math.sin(a0) * 196); g.lineTo(Math.cos(a0) * 214, Math.sin(a0) * 214); g.lineTo(Math.cos(a1) * 214, Math.sin(a1) * 214); g.lineTo(Math.cos(a1) * 196, Math.sin(a1) * 196); g.lineTo(Math.cos(a2) * 196, Math.sin(a2) * 196); }
    g.closePath(); g.stroke();
    glowStroke(g, "#fff", 2.5, 8); circle(g, 160); g.stroke(); for (let i = 0; i < 6; i++) { g.save(); g.rotate(i / 6 * TAU); g.beginPath(); g.moveTo(0, -60); g.lineTo(0, -160); g.stroke(); g.beginPath(); g.arc(0, -138, 12, 0, TAU); g.stroke(); g.restore(); }
    glowStroke(g, c, 3, 10); g.beginPath(); g.moveTo(-90, 0); g.lineTo(-30, 0); g.moveTo(30, 0); g.lineTo(90, 0); g.moveTo(0, -90); g.lineTo(0, -30); g.moveTo(0, 30); g.lineTo(0, 90); g.stroke(); circle(g, 30); g.stroke();
  },
  venom(g, c, s) { // Ngũ Độc: vòng gợn sóng + giọt độc + răng nanh
    glowStroke(g, s.alt, 3, 10); g.beginPath(); for (let i = 0; i <= 200; i++) { const a = i / 200 * TAU, r = 186 + Math.sin(a * 18) * 9; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.stroke();
    for (let i = 0; i < 10; i++) { g.save(); g.rotate(i / 10 * TAU); g.translate(0, -150); g.fillStyle = rgba(s.alt, 0.9); g.shadowColor = s.alt; g.shadowBlur = 10; g.beginPath(); g.moveTo(0, -18); g.bezierCurveTo(12, 0, 10, 14, 0, 14); g.bezierCurveTo(-10, 14, -12, 0, 0, -18); g.fill(); g.restore(); }
    glowStroke(g, c, 4, 12); for (let i = 0; i < 5; i++) { g.save(); g.rotate(i / 5 * TAU); g.beginPath(); g.moveTo(-18, -40); g.quadraticCurveTo(0, -60, 0, -108); g.quadraticCurveTo(0, -60, 18, -40); g.stroke(); g.restore(); }
    circle(g, 40); g.stroke();
  },
  blossom(g, c) { // Nga Mi: hoa đào 5 cánh quanh vòng
    for (let k = 0; k < 8; k++) { g.save(); g.rotate(k / 8 * TAU); g.translate(0, -170); g.fillStyle = rgba(c, 0.9); g.shadowColor = c; g.shadowBlur = 10; for (let i = 0; i < 5; i++) { g.save(); g.rotate(i / 5 * TAU); petalShape(g, 26, 12); g.fill(); g.restore(); } g.fillStyle = "#fff"; circle(g, 5); g.fill(); g.restore(); }
    glowStroke(g, "#fff", 2.5, 8); for (let i = 0; i < 5; i++) { g.save(); g.rotate(i / 5 * TAU); petalShape(g, 108, 44); g.stroke(); g.restore(); }
    glowStroke(g, c, 3, 10); circle(g, 26); g.stroke();
  },
  snow(g, c) { // Thúy Yên: bông tuyết lớn
    glowStroke(g, "#fff", 4, 12);
    for (let i = 0; i < 6; i++) { g.save(); g.rotate(i / 6 * TAU); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -200); for (const [y, l] of [[-70, 34], [-120, 40], [-165, 26]]) { g.moveTo(0, y); g.lineTo(-l, y - l * 0.9); g.moveTo(0, y); g.lineTo(l, y - l * 0.9); } g.stroke(); g.restore(); }
    glowStroke(g, c, 3, 10); polygon(g, 6, 60); g.stroke(); polygon(g, 6, 140, Math.PI / 6); g.stroke();
  },
  wind(g, c) { // Cái Bang: xoáy gió rồng cuộn
    for (let k = 0; k < 3; k++) { glowStroke(g, k ? c : "#fff", 6 - k, 12); g.beginPath(); for (let i = 0; i <= 120; i++) { const t = i / 120, a = t * Math.PI * 2.2 + k * TAU / 3, r = 20 + t * 190; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.stroke(); }
    ticks(g, c, 36, 204, 222, 2);
  },
  demon(g, c, s) { // Thiên Nhẫn: vòng gai + tam giác ngược
    g.fillStyle = rgba(c, 0.9); g.shadowColor = c; g.shadowBlur = 12;
    for (let i = 0; i < 18; i++) { g.save(); g.rotate(i / 18 * TAU); g.beginPath(); g.moveTo(-10, -196); g.lineTo(0, -236); g.lineTo(10, -196); g.fill(); g.restore(); }
    glowStroke(g, c, 4, 14); polygon(g, 3, 180, Math.PI / 2); g.stroke(); polygon(g, 3, 180, -Math.PI / 2); g.stroke();
    glowStroke(g, "#fff", 2.5, 8); circle(g, 90); g.stroke(); ticks(g, s.alt, 24, 92, 110, 3);
  },
  taiji(g, c) { // Võ Đang: thái cực + bát quái
    const R = 70; g.shadowBlur = 16; g.shadowColor = c;
    g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); g.arc(0, 0, R, -Math.PI / 2, Math.PI / 2); g.arc(0, R / 2, R / 2, Math.PI / 2, -Math.PI / 2, true); g.arc(0, -R / 2, R / 2, Math.PI / 2, -Math.PI / 2, false); g.fill();
    g.fillStyle = rgba(c, 0.55); g.beginPath(); g.arc(0, 0, R, Math.PI / 2, -Math.PI / 2); g.arc(0, -R / 2, R / 2, -Math.PI / 2, Math.PI / 2, false); g.arc(0, R / 2, R / 2, -Math.PI / 2, Math.PI / 2, true); g.fill();
    g.fillStyle = rgba(c, 0.9); circle(g, 9); g.translate(0, -R / 2); g.fill(); g.translate(0, R); g.fillStyle = "#fff"; circle(g, 9); g.fill(); g.translate(0, -R / 2);
    glowStroke(g, "#fff", 2, 6); circle(g, R); g.stroke();
    const tri = [[1, 1, 1], [0, 0, 0], [1, 0, 1], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 0], [0, 1, 1]];
    for (let i = 0; i < 8; i++) { g.save(); g.rotate(i / 8 * TAU); for (let k = 0; k < 3; k++) { const y = -150 - k * 16; glowStroke(g, k % 2 ? "#fff" : c, 7, 8); g.beginPath(); if (tri[i][k]) { g.moveTo(-28, y); g.lineTo(28, y); } else { g.moveTo(-28, y); g.lineTo(-6, y); g.moveTo(6, y); g.lineTo(28, y); } g.stroke(); } g.restore(); }
    glowStroke(g, c, 3, 10); polygon(g, 8, 205, Math.PI / 8); g.stroke();
  },
  thunder(g, c) { // Côn Lôn: bùa chú + sét zigzag
    for (let i = 0; i < 8; i++) { g.save(); g.rotate(i / 8 * TAU); g.translate(0, -176); g.fillStyle = "rgba(255,255,255,0.85)"; g.shadowColor = c; g.shadowBlur = 10; g.fillRect(-11, -24, 22, 48); g.globalCompositeOperation = "destination-out"; g.fillRect(-6, -18, 12, 3); g.fillRect(-2, -14, 4, 22); g.fillRect(-6, 10, 12, 3); g.restore(); }
    glowStroke(g, c, 4, 14); for (let i = 0; i < 6; i++) { g.save(); g.rotate(i / 6 * TAU); g.beginPath(); g.moveTo(0, -36); g.lineTo(-14, -64); g.lineTo(10, -82); g.lineTo(-8, -112); g.lineTo(12, -140); g.stroke(); g.restore(); }
    glowStroke(g, "#fff", 3, 8); circle(g, 34); g.stroke();
  },
  sun(g, c) { // Minh Giáo: thánh hoả mặt trời
    g.fillStyle = rgba(c, 0.9); g.shadowColor = c; g.shadowBlur = 14;
    for (let i = 0; i < 32; i++) { g.save(); g.rotate(i / 32 * TAU); g.beginPath(); g.moveTo(-8, -110); g.quadraticCurveTo(-4, -150, 0, i % 2 ? -168 : -196); g.quadraticCurveTo(4, -150, 8, -110); g.fill(); g.restore(); }
    const rg = g.createRadialGradient(0, 0, 0, 0, 0, 100); rg.addColorStop(0, "rgba(255,255,255,0.95)"); rg.addColorStop(0.6, rgba(c, 0.6)); rg.addColorStop(1, rgba(c, 0));
    g.fillStyle = rg; circle(g, 100); g.fill(); glowStroke(g, "#fff", 3, 8); circle(g, 100); g.stroke();
  },
  swords(g, c) { // Đoàn Thị: sáu thanh kiếm toả tròn (Lục Mạch)
    for (let i = 0; i < 6; i++) { g.save(); g.rotate(i / 6 * TAU); g.shadowColor = c; g.shadowBlur = 12; const lg = g.createLinearGradient(0, -40, 0, -200); lg.addColorStop(0, "rgba(255,255,255,0.4)"); lg.addColorStop(1, "rgba(255,255,255,1)"); g.fillStyle = lg; g.beginPath(); g.moveTo(-7, -50); g.lineTo(-9, -170); g.lineTo(0, -205); g.lineTo(9, -170); g.lineTo(7, -50); g.fill(); g.fillStyle = rgba(c, 0.95); g.fillRect(-20, -56, 40, 7); g.restore(); }
    glowStroke(g, c, 3, 10); polygon(g, 6, 150, Math.PI / 6); g.stroke(); glowStroke(g, "#fff", 3, 8); circle(g, 40); g.stroke();
  }
};
/** Vòng pháp của phái (màu đã nhuộm sẵn — dùng baseColor trắng) */
export function sectCircleTex(engine, sect) {
  return tex(engine, "circle_" + sect.id, 512, 512, (g, W) => {
    g.translate(W / 2, W / 2);
    baseRings(g, sect.colors.main, sect.colors.edge);
    g.save(); MOTIFS[sect.motif](g, sect.colors.main, { alt: sect.colors.alt || sect.colors.edge }); g.restore();
    // nhuộm màu lõi trắng sang màu core nhẹ
    g.globalCompositeOperation = "source-atop"; g.globalAlpha = 0.25; g.fillStyle = sect.colors.core; g.fillRect(-W / 2, -W / 2, W, W);
  });
}

/* ------------------------------------------------------------------ trạng thái (buff/debuff) */
/** dấu cộng (hồi máu) */
shapeTex.cross = (e) => tex(e, "p_cross", 64, 64, (g, W) => {
  g.translate(W / 2, W / 2); g.shadowColor = "#fff"; g.shadowBlur = 8; g.fillStyle = "#fff";
  g.fillRect(-7, -22, 14, 44); g.fillRect(-22, -7, 44, 14);
});
/** ngôi sao 5 cánh (choáng) */
shapeTex.star = (e) => tex(e, "p_star", 64, 64, (g, W) => {
  g.translate(W / 2, W / 2); g.shadowColor = "#fff"; g.shadowBlur = 8; g.fillStyle = "#fff"; g.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 10 : 25, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
  g.closePath(); g.fill();
});
/** mũi tên lên (tăng công / tăng tốc) */
shapeTex.arrow = (e) => tex(e, "p_arrow", 64, 64, (g, W) => {
  g.translate(W / 2, W / 2); g.shadowColor = "#fff"; g.shadowBlur = 8; g.fillStyle = "#fff"; g.beginPath();
  g.moveTo(0, -26); g.lineTo(20, -4); g.lineTo(8, -4); g.lineTo(8, 24); g.lineTo(-8, 24); g.lineTo(-8, -4); g.lineTo(-20, -4); g.closePath(); g.fill();
});
/** khiên lục giác bọc cầu (tăng thủ) — lặp theo U */
export const hexTex = (e) => tex(e, "hexshield", 256, 128, (g, W, H) => {
  const r = 14, hw = r * Math.sqrt(3);
  const rg = g.createLinearGradient(0, 0, 0, H); rg.addColorStop(0, "rgba(255,255,255,0.05)"); rg.addColorStop(0.5, "rgba(255,255,255,0.18)"); rg.addColorStop(1, "rgba(255,255,255,0.05)");
  g.fillStyle = rg; g.fillRect(0, 0, W, H);
  g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineWidth = 2; g.shadowColor = "#fff"; g.shadowBlur = 4;
  for (let row = -1; row < H / (r * 1.5) + 1; row++) for (let col = -1; col < W / hw + 1; col++) {
    const cx = col * hw + (row % 2 ? hw / 2 : 0), cy = row * r * 1.5; g.beginPath();
    for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; g.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92); }
    g.closePath(); g.stroke();
  }
}, "repeatU");
/** vòng phù văn (kháng tính / phong ấn) */
export const runeRingTex = (e) => tex(e, "runering", 256, 256, (g, W) => {
  const c = W / 2; g.translate(c, c); g.strokeStyle = "#fff"; g.fillStyle = "#fff"; g.shadowColor = "#fff"; g.shadowBlur = 6;
  g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 118, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 86, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 12; i++) { g.save(); g.rotate(i * Math.PI / 6); g.translate(0, -102);
    g.lineWidth = 2.5; g.beginPath(); const k = i % 4;
    if (k === 0) { g.moveTo(-7, -8); g.lineTo(7, 8); g.moveTo(7, -8); g.lineTo(-7, 8); }
    else if (k === 1) { g.moveTo(0, -9); g.lineTo(0, 9); g.moveTo(-7, -3); g.lineTo(7, -3); }
    else if (k === 2) { g.arc(0, 0, 7, 0, Math.PI * 2); g.moveTo(0, -9); g.lineTo(0, 9); }
    else { g.moveTo(-7, 8); g.lineTo(0, -9); g.lineTo(7, 8); g.moveTo(-4, 2); g.lineTo(4, 2); }
    g.stroke(); g.restore(); }
  for (let i = 0; i < 3; i++) { g.save(); g.rotate(i * Math.PI * 2 / 3); g.beginPath(); g.moveTo(0, -86); g.lineTo(74, 43); g.lineTo(-74, 43); g.closePath(); g.lineWidth = 1.5; g.stroke(); g.restore(); }
});
/** khối băng (đóng băng) */
export const iceBlockTex = (e) => tex(e, "iceblock", 128, 256, (g, W, H) => {
  const lg = g.createLinearGradient(0, 0, W, 0); lg.addColorStop(0, "rgba(255,255,255,0.55)"); lg.addColorStop(0.25, "rgba(255,255,255,0.15)"); lg.addColorStop(0.6, "rgba(255,255,255,0.3)"); lg.addColorStop(1, "rgba(255,255,255,0.6)");
  g.fillStyle = lg; g.beginPath(); g.moveTo(10, H); g.lineTo(4, 70); g.lineTo(40, 6); g.lineTo(96, 20); g.lineTo(124, 90); g.lineTo(118, H); g.closePath(); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineWidth = 3; g.stroke();
  g.lineWidth = 1.5; g.beginPath(); g.moveTo(40, 6); g.lineTo(58, 120); g.lineTo(30, 200); g.moveTo(58, 120); g.lineTo(100, 160); g.moveTo(96, 20); g.lineTo(80, 90); g.stroke();
});
