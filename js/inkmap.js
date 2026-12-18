// Vẽ bản đồ thủy mặc (núi mực, mây, thác, thông) bằng canvas — giống bản đồ "Hành tẩu giang hồ" trong video.
export function inkMap(W = 600, H = 1000, seed = 3) {
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
  let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#d8d4c6"); bg.addColorStop(0.5, "#ebe7da"); bg.addColorStop(1, "#d0ccbc"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(120,110,90,${r() * 0.05})`; g.fillRect(r() * W, r() * H, 2 + r() * 6, 1 + r() * 3); } // thớ giấy
  const ridge = (y0, amp, dark, mist, step = 14) => { g.beginPath(); g.moveTo(0, H); let y = y0; const pts = [];
    for (let x = 0; x <= W + step; x += step) { y += (r() - 0.5) * amp * 0.35; y = Math.max(y0 - amp, Math.min(y0 + amp * 0.4, y)); const peak = Math.sin(x / W * Math.PI * (2 + r())) * amp * 0.5; pts.push([x, y - Math.abs(peak)]); }
    for (const [x, yy] of pts) g.lineTo(x, yy); g.lineTo(W, H); g.closePath();
    const lg = g.createLinearGradient(0, y0 - amp, 0, y0 + 220); lg.addColorStop(0, `rgba(40,38,34,${dark})`); lg.addColorStop(0.35, `rgba(70,68,60,${dark * 0.7})`); lg.addColorStop(1, `rgba(235,231,218,${mist})`); g.fillStyle = lg; g.fill();
    g.strokeStyle = `rgba(20,20,18,${dark * 0.8})`; g.lineWidth = 1.5; g.beginPath(); pts.forEach(([x, yy], i) => (i ? g.lineTo(x, yy) : g.moveTo(x, yy))); g.stroke();
    for (const [x, yy] of pts) if (r() < 0.25) for (let k = 0; k < 4; k++) { g.fillStyle = `rgba(20,30,20,${dark * 0.8})`; g.beginPath(); g.ellipse(x + (r() - 0.5) * 20, yy + 6 + r() * 16, 3 + r() * 4, 6 + r() * 6, 0, 0, 7); g.fill(); } // thông
  };
  // các lớp núi từ xa tới gần
  for (let L = 0; L < 7; L++) { ridge(80 + L * 140 + r() * 40, 90 + r() * 60, 0.25 + L * 0.08, 0.95, 10 + L * 2);
    const mg = g.createLinearGradient(0, 120 + L * 140, 0, 220 + L * 140); mg.addColorStop(0, "rgba(240,238,228,0)"); mg.addColorStop(0.6, "rgba(240,238,228,.75)"); mg.addColorStop(1, "rgba(240,238,228,0)"); g.fillStyle = mg; g.fillRect(0, 120 + L * 140, W, 120); }
  // thác nước + sông
  g.strokeStyle = "rgba(255,255,255,.85)"; for (let i = 0; i < 26; i++) { g.lineWidth = 1 + r() * 2; g.beginPath(); const x = W * 0.48 + r() * 26; g.moveTo(x, H * 0.52); g.lineTo(x + (r() - 0.5) * 6, H * 0.66); g.stroke(); }
  const rv = g.createRadialGradient(W * 0.5, H * 0.7, 10, W * 0.5, H * 0.7, 90); rv.addColorStop(0, "rgba(255,255,255,.95)"); rv.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = rv; g.fillRect(0, H * 0.6, W, 200);
  // chim
  g.strokeStyle = "rgba(30,30,30,.7)"; g.lineWidth = 1.5; for (let i = 0; i < 7; i++) { const x = W * 0.6 + r() * W * 0.3, y = H * 0.08 + r() * 80; g.beginPath(); g.moveTo(x - 6, y); g.quadraticCurveTo(x - 3, y - 4, x, y); g.quadraticCurveTo(x + 3, y - 4, x + 6, y); g.stroke(); }
  return c;
}
