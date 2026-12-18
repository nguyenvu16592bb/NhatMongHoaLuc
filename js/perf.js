// Hiệu năng v1.1: mức chất lượng Thấp/Vừa/Cao + Tự động theo thiết bị và FPS thật.
// Mục tiêu: điện thoại yếu (TECNO SPARK 20 / Mali-G57) hết giật mà máy mạnh vẫn đẹp.
// Cài đặt lưu trong save.settings.quality: "auto" | "low" | "med" | "high".
const KEY = "mvl_save_v1";
export const PRESETS = {
  low:  { id: "low",  name: "Thấp", dpr: 1,    shadow: false, shadowRes: "Low",    shadowDist: 26, aa: false, particles: 0.4,  npc: 3, cityNpc: 12,  hudMs: 100, treeMs: 300, far: 26, chatMs: 9000, animFar: 18 },
  med:  { id: "med",  name: "Vừa",  dpr: 1.25, shadow: true,  shadowRes: "Low",    shadowDist: 36, aa: true,  particles: 0.7,  npc: 6, cityNpc: 24, hudMs: 50,  treeMs: 150, far: 34, chatMs: 6000, animFar: 26 },
  high: { id: "high", name: "Cao",  dpr: 1.5,  shadow: true,  shadowRes: "Medium", shadowDist: 45, aa: true,  particles: 1,    npc: 10, cityNpc: 36, hudMs: 33,  treeMs: 60,  far: 42, chatMs: 4500, animFar: 40 },
};
const ORDER = ["low", "med", "high"];
export function readSettings() {
  try { return JSON.parse(localStorage.getItem(KEY))?.settings || {}; } catch { return {}; }
}
export function gpuName() {
  try {
    const c = document.createElement("canvas"), gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) return "";
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    return String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) || "");
  } catch { return ""; }
}
/** đoán mức máy: GPU yếu / RAM ít / ít nhân → Thấp; máy khỏe → Cao; còn lại Vừa */
export function detectTier() {
  const gpu = gpuName(), cores = navigator.hardwareConcurrency || 4, mem = navigator.deviceMemory || 0;
  if (/swiftshader|llvmpipe|software/i.test(gpu)) return "med"; // headless kiểm thử: mức giữa để đo A/B
  if (/mali-g5|mali-t|powervr|adreno \(tm\) [1-5]\d\d|adreno [1-5]\d\d|xclipse/i.test(gpu)) return "low";
  if (mem && mem <= 3) return "low";
  if (cores <= 4 && (devicePixelRatio || 1) > 2) return "low";
  if (/apple|adreno \(tm\) 7|adreno 7|mali-g7|immortalis|geforce|radeon|nvidia|intel\(r\) (iris|uhd|arc)/i.test(gpu) && cores >= 6) return "high";
  if (cores >= 8 && mem >= 8) return "high";
  return "med";
}
let _q = null;
/** preset đang dùng (đã áp lựa chọn của người chơi + công tắc bóng đổ cũ) */
export function quality() {
  if (_q) return _q;
  const s = readSettings(), want = s.quality || "auto";
  const tier = PRESETS[want] ? want : detectTier();
  _q = { ...PRESETS[tier], mode: want, tier, auto: want === "auto" };
  if (s.shadow === false) _q.shadow = false; // tôn trọng công tắc "Bóng đổ" người chơi đã tắt từ bản cũ
  return _q;
}
export function setQualityMode(mode) {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY)) || {};
    raw.settings = { ...(raw.settings || {}), quality: mode };
    if (mode === "low") raw.settings.shadow = false;
    if (mode === "med" || mode === "high") raw.settings.shadow = true;
    localStorage.setItem(KEY, JSON.stringify(raw));
  } catch {}
  _q = null; return quality();
}
/**
 * Tự chỉnh theo FPS thật (chỉ khi mode=auto): tụt mức khi FPS thấp bền, nâng lại khi dư sức.
 * apply(preset) do World cung cấp để đổi dpr/bóng/hạt ngay trong trận, không tải lại trang.
 */
export class FpsGovernor {
  constructor(apply) { this.apply = apply; this.acc = 0; this.n = 0; this.cool = 4; this.tier = quality().tier; this.fps = 60; }
  frame(dt) {
    if (!quality().auto || dt <= 0 || dt > 1.5) return;
    this.acc += dt; this.n++; this.cool -= dt;
    if (this.acc < 2.5) return;
    this.fps = this.n / this.acc; this.acc = 0; this.n = 0;
    if (this.cool > 0) return;
    const i = ORDER.indexOf(this.tier);
    if (this.fps < 27 && i > 0) { this.tier = ORDER[i - 1]; this.cool = 6; this.apply({ ...PRESETS[this.tier], mode: "auto", tier: this.tier, auto: true }); }
    else if (this.fps > 56 && i < ORDER.length - 1 && this.tier !== detectTier()) { this.tier = ORDER[i + 1]; this.cool = 10; this.apply({ ...PRESETS[this.tier], mode: "auto", tier: this.tier, auto: true }); }
  }
}
/** cache tài nguyên dùng chung giữa các trang trong cùng phiên duyệt (model GLB qua Cache Storage nếu có) */
export async function warmCache(urls) {
  if (!("caches" in window)) return 0;
  try {
    const c = await caches.open("mvl-assets-v11"); let n = 0;
    for (const u of urls) { if (await c.match(u)) { n++; continue; } const r = await fetch(u); if (r.ok) { await c.put(u, r.clone()); n++; } }
    return n;
  } catch { return 0; }
}
