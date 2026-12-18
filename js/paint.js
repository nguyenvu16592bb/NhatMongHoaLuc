// Vẽ nền sân chùa/bang hội bằng canvas (giống nền Bang Hội trong video: trời sáng, mây mù, điện thờ mái cong, quảng trường đá tròn).
export function templeScene(W = 600, H = 1000, seed = 3) {
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"); let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  let sk = g.createLinearGradient(0, 0, 0, H * 0.55); sk.addColorStop(0, "#bfe2f0"); sk.addColorStop(1, "#f4f0e4"); g.fillStyle = sk; g.fillRect(0, 0, W, H);
  // núi xa
  for (let k = 0; k < 3; k++) { g.fillStyle = ["#c8d6da", "#b4c6c8", "#a4b8b4"][k]; g.beginPath(); g.moveTo(0, H * (0.3 + k * 0.05)); for (let x = 0; x <= W; x += 20) g.lineTo(x, H * (0.24 + k * 0.05) + Math.sin(x * 0.011 + k * 2) * 30 + r() * 10); g.lineTo(W, H); g.lineTo(0, H); g.fill(); }
  const roof = (cx, y, w, h, col = "#3a3a44") => { g.fillStyle = col; g.beginPath(); g.moveTo(cx - w / 2 - 18, y + h * 0.2); g.quadraticCurveTo(cx - w / 2, y + h, cx - w / 2 + 10, y + h); g.lineTo(cx + w / 2 - 10, y + h); g.quadraticCurveTo(cx + w / 2, y + h, cx + w / 2 + 18, y + h * 0.2); g.quadraticCurveTo(cx + w * 0.3, y + h * 0.55, cx, y); g.quadraticCurveTo(cx - w * 0.3, y + h * 0.55, cx - w / 2 - 18, y + h * 0.2); g.fill();
    g.strokeStyle = "#c8a04a"; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - w / 2 + 10, y + h); g.lineTo(cx + w / 2 - 10, y + h); g.stroke(); };
  const hall = (cx, base, w, hgt) => { g.fillStyle = "#e8dcc4"; g.fillRect(cx - w / 2 - 8, base - 10, w + 16, 14);
    g.fillStyle = "#8a2a1a"; g.fillRect(cx - w / 2, base - hgt, w, hgt - 10); g.fillStyle = "#5a1a10"; for (let i = 0; i <= 6; i++) g.fillRect(cx - w / 2 + i * (w / 6) - 3, base - hgt, 6, hgt - 10);
    g.fillStyle = "#3a1a10"; for (let i = 0; i < 6; i++) if (i !== 2 && i !== 3) { g.fillRect(cx - w / 2 + i * (w / 6) + 8, base - hgt + 18, w / 6 - 16, hgt - 40); }
    g.fillStyle = "#2a0a06"; g.fillRect(cx - w / 6 + 6, base - hgt + 14, w / 3 - 12, hgt - 24);
    roof(cx, base - hgt - 40, w + 30, 46); roof(cx, base - hgt - 80, w * 0.7, 40); g.fillStyle = "#c8a04a"; g.fillRect(cx - 34, base - hgt - 30, 68, 20); g.fillStyle = "#5a1a00"; g.font = "bold 13px serif"; g.textAlign = "center"; g.fillText("忠義堂", cx, base - hgt - 15); };
  const by = H * 0.48; hall(W * 0.12, by + 10, 110, 70); hall(W * 0.88, by + 10, 110, 70); hall(W / 2, by, 230, 110);
  // bậc thang + sân đá
  g.fillStyle = "#d8ccb4"; g.beginPath(); g.moveTo(W * 0.38, by + 4); g.lineTo(W * 0.62, by + 4); g.lineTo(W * 0.7, by + 60); g.lineTo(W * 0.3, by + 60); g.fill();
  g.strokeStyle = "#b0a080"; for (let i = 0; i < 8; i++) { const y = by + 8 + i * 7; g.beginPath(); g.moveTo(W * (0.38 - i * 0.01), y); g.lineTo(W * (0.62 + i * 0.01), y); g.stroke(); }
  const pg = g.createLinearGradient(0, by + 60, 0, H); pg.addColorStop(0, "#e4dccb"); pg.addColorStop(1, "#c8bca4"); g.fillStyle = pg; g.fillRect(0, by + 60, W, H);
  g.strokeStyle = "rgba(120,100,70,.35)"; g.lineWidth = 1; for (let y = by + 70; y < H; y += 26) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  for (let x = -W; x < W * 2; x += 46) { g.beginPath(); g.moveTo(W / 2 + (x - W / 2) * 0.35, by + 60); g.lineTo(x, H); g.stroke(); }
  const cy = H * 0.78; for (let k = 4; k > 0; k--) { g.strokeStyle = `rgba(110,90,60,${0.25 + k * 0.08})`; g.lineWidth = 3; g.beginPath(); g.ellipse(W / 2, cy, k * 44, k * 15, 0, 0, 7); g.stroke(); }
  // đỉnh hương + cây
  g.fillStyle = "#6a5a3a"; g.fillRect(W / 2 - 14, cy - 40, 28, 34); g.fillStyle = "#4a3a20"; g.fillRect(W / 2 - 22, cy - 46, 44, 8);
  for (const [x, k] of [[W * 0.02, 1], [W * 0.98, -1]]) { g.fillStyle = "#4a3a2a"; g.fillRect(x - 6, by - 40, 12, 160); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${60 + r() * 40},${110 + r() * 50},${60 + r() * 30},.85)`; g.beginPath(); g.arc(x + k * r() * 60 - k * 10, by - 60 + r() * 110, 14 + r() * 16, 0, 7); g.fill(); } }
  // sương mù
  for (let i = 0; i < 6; i++) { const gr = g.createRadialGradient(r() * W, by + r() * 100, 0, r() * W, by + r() * 100, 160); gr.addColorStop(0, "rgba(255,255,255,.45)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  return c;
}
