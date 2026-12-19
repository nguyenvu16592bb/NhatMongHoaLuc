// v2.1.1 Thành chính mở rộng: khu vực chạm được, NPC mới, sự kiện theo giờ (mô phỏng local),
// tiểu viện trang trí, mũi tên chỉ hướng (không mini map), nhiệm vụ thành chính ngày/tuần.
// Mọi thứ nằm trong tầm nhìn thu hẹp của world.js: biển hiệu/NPC ngoài bán kính tự ẩn, không sương.
import * as G from "@galacean/engine";
import { paper, toast, rewardPopup, refreshTop } from "./shell.js";
import { save, grant, addItem, useItem } from "./state.js";
import { ITEMS } from "./data.js";
import { quality } from "./perf.js";

export const CITY_PLACES = [
  { id: "tuulau", icon: "🍶", name: "Tửu Lâu", x: -18, z: -2, desc: "Ăn uống hồi thể lực, nghe tin đồn giang hồ." },
  { id: "tiemthuoc", icon: "🌿", name: "Tiệm Thuốc", x: -14, z: 2, desc: "Mua thuốc hồi phục, Linh Đan." },
  { id: "tiemren", icon: "🔨", name: "Tiệm Rèn", x: -21, z: -4, desc: "Cường hóa, mua Huyền Tinh Thạch." },
  { id: "cho", icon: "🛒", name: "Chợ Thành", x: -26, z: -2, desc: "Mua bán đủ loại vật phẩm." },
  { id: "ngankho", icon: "🏦", name: "Ngân Khố", x: -10, z: 4, desc: "Gửi bạc sinh lãi mỗi ngày, kho phụ." },
  { id: "voquan", icon: "🥋", name: "Võ Quán", x: 6, z: -2, desc: "Luyện công, thách đấu cao thủ." },
  { id: "tangkinh", icon: "📚", name: "Tàng Kinh Các", x: -18, z: 1, desc: "Bí kíp, đọc sách tăng kinh nghiệm." },
  { id: "bendo", icon: "⛵", name: "Bến Đò", x: 10, z: 8, desc: "Vận tiêu, thuê thuyền ngắm cảnh." },
  { id: "phuthanh", icon: "🏯", name: "Phủ Thành Chủ", x: -2, z: -10, desc: "Nhiệm vụ thành, bảng thông báo, xếp hạng thành." },
  { id: "dautruong", icon: "⚔️", name: "Đấu Trường", x: 8, z: -4, desc: "Luận kiếm, thách đấu." },
  { id: "vuonhoa", icon: "🌸", name: "Vườn Hoa", x: 2, z: 6, desc: "Hái Linh Quả, ngắm hoa hồi thể lực." },
  { id: "tieuvien", icon: "🏡", name: "Tiểu Viện", x: -24, z: 6, desc: "Nhà riêng trong thành, trang trí, về nhà hồi sức." },
];
export const CITY_EXTRA_NPCS = [
  { id: "thuongnhan", name: "Tiền Đa Đa", title: "Thương nhân", model: "vosu", x: -25, z: 0, line: "Hàng mới về từ Tây Vực, giá mềm cho chưởng môn!", rumor: "Nghe nói chợ phiên sáng sớm giá rẻ hơn hẳn đấy.", shop: [["gaquay", 15], ["linhdan", 25]] },
  { id: "thoren", name: "Âu Lão Thợ", title: "Thợ rèn phụ", model: "vosu", x: -22, z: -3, line: "Đá tốt thì kiếm mới sắc, chưởng môn cần Huyền Tinh không?", rumor: "Tiệm rèn có đá rẻ hơn chợ một chút.", shop: [["stone", 100]] },
  { id: "thaythuoc", name: "Hoa Đà Truyền Nhân", title: "Thầy thuốc", model: "hoathuong", x: -13, z: 3, line: "Mạch tượng ổn định, chỉ cần nghỉ ngơi và uống thuốc đều.", rumor: "Vườn hoa hái được Linh Quả miễn phí mỗi ngày.", shop: [["hp1", 30], ["mp1", 30]] },
  { id: "linhgac1", name: "Lính Gác Thành", title: "Tuần thành", model: "kiemkhach", x: -6, z: -9, line: "Thành chính yên ổn, chưởng môn cứ yên tâm dạo chơi.", rumor: "Tối có trộm cướp quanh chợ, cẩn thận túi tiền." },
  { id: "linhgac2", name: "Đội Trưởng Tuần Tra", title: "Tuần thành", model: "kiemkhach", x: 4, z: -8, line: "Có việc gì cứ báo phủ thành chủ, chúng tôi xử lý ngay.", rumor: "Cao thủ thách đấu thường tới võ quán buổi trưa." },
  { id: "dan1", name: "Bà Lão Bán Hoa", title: "Dân thường", model: "hoathuong", x: 1, z: 5, line: "Hoa mới hái sáng nay, tặng chưởng môn một bông lấy may.", rumor: "Lễ hội chiều tối ở vườn hoa đông vui lắm." },
  { id: "dan2", name: "Tiểu Đồng", title: "Dân thường", model: "vosu", x: -8, z: 1, line: "Chưởng môn ơi, sau này con cũng muốn học võ!", rumor: "Ông lão ở tửu lâu biết nhiều chuyện giang hồ lắm." },
  { id: "caothuan", name: "Người Áo Xám", title: "Cao thủ ẩn", model: "kiemkhach", x: -28, z: 8, line: "…Kiếm ý của ngươi, còn thiếu một phần trầm tĩnh.", rumor: "Đêm xuống, bến đò có thuyền lạ cập bến." },
];
const DECOR = [
  { id: "ban", icon: "🪑", name: "Bàn trà đá", price: 20000 }, { id: "cay", icon: "🌳", name: "Cây tùng cổ", price: 50000 },
  { id: "den", icon: "🏮", name: "Đèn lồng đỏ", price: 30000 }, { id: "ho", icon: "⛲", name: "Hồ cá nhỏ", price: 120000 },
  { id: "tuong", icon: "🗿", name: "Tượng kiếm khách", price: 200000 }, { id: "vuon", icon: "🌺", name: "Vườn hoa mẫu đơn", price: 80000 },
];
const RUMORS = ["Hoa Sơn Luận Kiếm đang mở, leo tầng nhận Kiếm Ý.", "Tần Thủy Hoàng Lăng có trang bị Thông Thiên/Cố Sơn.",
  "Trùng sinh đệ tử cấp 200 thuộc tính gấp nhiều lần.", "Kinh mạch Nhâm Đốc mở huyệt cộng chỉ số thật.",
  "Thương hội giao đơn lãi cao nếu xem giá trước.", "Danh hiệu đeo được 6 cái cùng lúc trên đầu."];
const today = () => new Date().toISOString().slice(0, 10);
const weekKey = () => { const d = new Date(), o = new Date(d.getFullYear(), 0, 1); return d.getFullYear() + "w" + Math.ceil(((d - o) / 864e5 + o.getDay() + 1) / 7); };

export function ensureCity(S) {
  S.city = S.city && typeof S.city === "object" ? S.city : {};
  const c = S.city;
  c.home = { owned: false, decor: [], claimDay: "", ...(c.home || {}) };
  c.bank = { gold: 0, day: "", ...(c.bank || {}) };
  c.stats = { talk: 0, place: 0, event: 0, buy: 0, home: 0, quest: 0, ...(c.stats || {}) };
  if (c.day !== today()) { c.day = today(); c.daily = {}; c.npcDay = {}; c.eventDone = {}; c.gardenDay = ""; }
  if (c.week !== weekKey()) { c.week = weekKey(); c.weekly = {}; }
  c.daily ||= {}; c.weekly ||= {}; c.npcDay ||= {}; c.eventDone ||= {};
  return c;
}
export function cityEventNow() {
  const h = new Date().getHours();
  if (h >= 6 && h < 9) return { id: "chophien", icon: "🧺", name: "Chợ Phiên Sáng", place: "cho", desc: "Giá chợ giảm, mua bán nhộn nhịp (mô phỏng local)." };
  if (h >= 11 && h < 13) return { id: "thachdau", icon: "⚔️", name: "Cao Thủ Thách Đấu", place: "voquan", desc: "Cao thủ tới võ quán thách đấu (mô phỏng local)." };
  if (h >= 17 && h < 20) return { id: "lehoi", icon: "🎆", name: "Lễ Hội Thành Chính", place: "vuonhoa", desc: "Đèn hoa rực rỡ ở vườn hoa (mô phỏng local)." };
  if (h >= 20 && h < 22) return { id: "tromcuop", icon: "🦹", name: "Trộm Cướp Quanh Chợ", place: "cho", desc: "Bắt trộm giữ yên thành chính (mô phỏng local)." };
  return { id: "thuongngay", icon: "🏮", name: "Thành Chính Yên Bình", place: "phuthanh", desc: "Dạo thành nhận quà điểm danh (mô phỏng local)." };
}
const QUESTS = [
  { id: "talk3", name: "Hỏi thăm 3 NPC thành chính", key: "talk", goal: 3, reward: { gold: 20000 } },
  { id: "place3", name: "Ghé 3 khu vực trong thành", key: "place", goal: 3, reward: { gold: 20000, items: [["gaquay", 2]] } },
  { id: "event1", name: "Tham gia 1 sự kiện thành chính", key: "event", goal: 1, reward: { ingot: 20 } },
  { id: "buy1", name: "Mua bán 1 lần trong thành", key: "buy", goal: 1, reward: { gold: 15000 } },
  { id: "home1", name: "Về tiểu viện 1 lần", key: "home", goal: 1, reward: { stamina: 20 } },
];

export function mountCity211(ctx) {
  const { w, P, S, scr } = ctx, C = S.char, city = ensureCity(S), ev = cityEventNow();
  const bump = (k, n = 1) => { city.stats[k] = (city.stats[k] || 0) + n;
    for (const q of QUESTS) if (q.key === k) { city.daily[q.id] = Math.min(q.goal, (city.daily[q.id] || 0) + n); city.weekly[q.id] = (city.weekly[q.id] || 0) + n; }
    save(); drawDot(); };
  const pay = (gold) => { if (C.gold < gold) { toast(`Thiếu bạc: cần ${gold.toLocaleString("vi-VN")}, có ${C.gold.toLocaleString("vi-VN")}`); return false; }
    C.gold -= gold; save(); refreshTop(); return true; };
  const gain = async (r, title) => { const g = grant(r); save(); refreshTop(); await rewardPopup(g.lines, title); };

  /* ---------- biển hiệu khu vực (ẩn ngoài tầm nhìn, bấm vào đi tới + mở bảng) ---------- */
  const signCss = document.createElement("style");
  signCss.textContent = `.citySign{position:absolute;left:0;top:0;z-index:18;pointer-events:auto;cursor:pointer;background:#2a1408cc;color:#ffe9b0;border:1.5px solid #c8a05a;border-radius:8px;padding:2px 7px;font:800 12px "Noto Serif",serif;white-space:nowrap;text-shadow:0 1px 2px #000}
  .cityArrow{position:absolute;z-index:19;pointer-events:auto;cursor:pointer;background:#7a1408dd;color:#fff;border:1.5px solid #ffd23a;border-radius:14px;padding:3px 8px;font:800 11.5px "Noto Serif",serif;white-space:nowrap}
  #screen #cityBtn{position:absolute;left:8px;top:86px;z-index:25}#cityBtn .dot{position:absolute;top:-4px;right:-4px;width:10px;height:10px;border-radius:50%;background:#ff2a2a;border:1.5px solid #fff}
  #screen #zoneLbl{position:absolute;left:8px;top:122px;z-index:24;background:#0009;color:#ffe9b0;border-radius:6px;padding:2px 7px;font:700 11px "Noto Serif",serif;pointer-events:none}
  #screen #evBanner{position:absolute;left:50%;transform:translateX(-50%);top:6px;z-index:24;background:#5a1408dd;color:#ffe9b0;border:1.5px solid #ffd23a;border-radius:10px;padding:3px 10px;font:800 12px "Noto Serif",serif;cursor:pointer;white-space:nowrap;max-width:92%}
  .rainFx{position:absolute;inset:0;z-index:15;pointer-events:none;overflow:hidden}.rainFx i{position:absolute;top:-10px;width:2px;height:14px;background:#bfe8ff88;animation:rainFall .7s linear infinite}
  @keyframes rainFall{to{transform:translateY(110vh)}}`;
  document.head.appendChild(signCss);
  const ov = document.getElementById("ov");
  const signs = CITY_PLACES.map((pl) => { const d = document.createElement("div"); d.className = "citySign"; d.textContent = `${pl.icon} ${pl.name}`;
    d.onclick = () => goPlace(pl); ov.appendChild(d); return { pl, d }; });
  const arrows = ["event", "quest", "home"].map((k) => { const d = document.createElement("div"); d.className = "cityArrow"; d.style.display = "none"; ov.appendChild(d); return { k, d }; });

  function goPlace(pl, open = true) {
    const p = w.nav.nearest(pl.x, pl.z) || pl;
    const arrive = () => { bump("place"); if (open) openPlace(pl); };
    if (Math.hypot(P.x - p.x, P.z - p.z) < 3) arrive();
    else if (!w.goTo(p.x, p.z, arrive)) arrive();
    else toast(`Đang đi tới ${pl.icon} ${pl.name}…`);
  }

  /* ---------- bảng tính năng từng khu vực ---------- */
  async function openPlace(pl) {
    const lv = C.lv, head = `<div class="small">${pl.desc}</div>`;
    let btns = [["Đóng", "red", 0]], extra = "";
    if (pl.id === "tuulau") btns.push(["🍗 Ăn gà quay hồi ⚡30 (5.000 bạc)", "", "eat"], ["🗣️ Nghe tin đồn", "blue", "rumor"]);
    if (pl.id === "tiemthuoc") btns.push(["🧪 Mua Kim Sang Dược ×5 (150 bạc)", "", "hp"], ["💊 Mua Linh Đan ×5 (125 bạc)", "", "linhdan"]);
    if (pl.id === "tiemren") btns.push(["💎 Mua Huyền Tinh ×5 (500 bạc)", "", "stone"], ["🔨 Sang Thần Binh Các", "blue", "go:luyen-khi.html"]);
    if (pl.id === "cho") btns.push(["🛒 Vào Chợ", "", "go:cua-hang.html"], ["🎴 Chiêu mộ đệ tử", "blue", "go:chieu-mo.html"]);
    if (pl.id === "ngankho") { extra = `<div class="small mt">Đang gửi: <b>${city.bank.gold.toLocaleString("vi-VN")} bạc</b> · lãi 1%/ngày (tối đa 100.000/ngày)</div>`;
      btns.push(["🏦 Gửi 100.000 bạc", "", "deposit"], ["💰 Rút hết + lãi", "blue", "withdraw"], ["🎒 Kho phụ (Túi nải)", "", "go:tui-do.html"]); }
    if (pl.id === "voquan") btns.push(["🥋 Luyện công ⚡10 → kinh nghiệm", "", "train"], ["⚔️ Thách đấu cao thủ", "blue", "duel"]);
    if (pl.id === "tangkinh") btns.push(["📕 Vào Bí Kíp", "", "go:bi-kip.html"], ["📖 Đọc sách ⚡5 → kinh nghiệm", "blue", "read"]);
    if (pl.id === "bendo") btns.push(["🛒 Vận tiêu", "", "go:van-tieu.html"], ["⛵ Thuê thuyền ngắm cảnh (10.000 bạc, ⚡+20)", "blue", "boat"]);
    if (pl.id === "phuthanh") btns.push(["📜 Nhiệm vụ thành chính", "", "quests"], ["📣 Bảng thông báo", "blue", "board"], ["🏆 Xếp hạng thành", "", "rank"]);
    if (pl.id === "dautruong") btns.push(["⚔️ Vào Lôi Đài", "", "go:loi-dai.html"], ["🥊 Thách đấu tại chỗ", "blue", "duel"]);
    if (pl.id === "vuonhoa") btns.push(["🍑 Hái Linh Quả (1 lần/ngày)", "", "fruit"], ["🌸 Ngắm hoa hồi ⚡10", "blue", "rest"]);
    if (pl.id === "tieuvien") return openHome();
    const r = await paper(head + extra, btns, `${pl.icon} ${pl.name}`);
    if (!r) return;
    if (String(r).startsWith("go:")) { location.href = r.slice(3); return; }
    if (r === "eat" && pay(5000)) { bump("buy"); await gain({ stamina: 30 }, "Tửu Lâu"); }
    if (r === "rumor") await paper(`<div class="small">🗣️ ${RUMORS[Math.floor(Math.random() * RUMORS.length)]}</div>`, [["Đóng", "red", 0]], "Tin đồn giang hồ");
    if (r === "hp" && pay(150)) { bump("buy"); addItem("hp1", 5); save(); toast("Đã mua Kim Sang Dược ×5"); }
    if (r === "linhdan" && pay(125)) { bump("buy"); addItem("linhdan", 5); save(); toast("Đã mua Linh Đan ×5"); }
    if (r === "stone" && pay(500)) { bump("buy"); addItem("stone", 5); save(); toast("Đã mua Huyền Tinh Thạch ×5"); }
    if (r === "deposit" && pay(100000)) { city.bank.gold += 100000; city.bank.day = city.bank.day || today(); save(); toast("Đã gửi 100.000 bạc vào ngân khố"); }
    if (r === "withdraw") { const days = city.bank.day ? Math.max(0, Math.round((Date.parse(today()) - Date.parse(city.bank.day)) / 864e5)) : 0;
      const interest = Math.min(100000 * Math.max(1, days), Math.floor(city.bank.gold * 0.01 * days));
      const total = city.bank.gold + interest; city.bank = { gold: 0, day: "" }; save();
      if (total > 0) await gain({ gold: total }, "Ngân Khố"); else toast("Ngân khố đang trống"); }
    if (r === "train") { if (!useStamina(10)) return; await gain({ exp: 200 + lv * 40 }, "Võ Quán luyện công"); }
    if (r === "read") { if (!useStamina(5)) return; await gain({ exp: 120 + lv * 25 }, "Tàng Kinh Các"); }
    if (r === "duel") { const win = Math.random() < 0.65;
      if (win) await gain({ gold: 15000 + lv * 500, exp: 100 + lv * 20 }, "Thách đấu thắng");
      else await paper(`<div class="small">Cao thủ mạnh hơn một bậc, chưởng môn thua trong gang tấc. Luyện thêm rồi tái đấu!</div>`, [["Đóng", "red", 0]], "Thách đấu"); }
    if (r === "boat" && pay(10000)) { bump("buy"); await gain({ stamina: 20 }, "Bến Đò"); }
    if (r === "fruit") { if (city.gardenDay === today()) return toast("Hôm nay đã hái Linh Quả rồi, mai quay lại nhé");
      city.gardenDay = today(); save(); await gain({ items: [["linhqua", 3]] }, "Vườn Hoa"); }
    if (r === "rest") await gain({ stamina: 10 }, "Vườn Hoa");
    if (r === "quests") return openQuests();
    if (r === "board") await paper(`<div class="small">📣 <b>${ev.icon} ${ev.name}</b> — ${ev.desc}<br>• Chợ phiên 6–9h · Thách đấu 11–13h · Lễ hội 17–20h · Trộm cướp 20–22h (mô phỏng local)<br>• ${RUMORS[new Date().getDate() % RUMORS.length]}</div>`, [["Đóng", "red", 0]], "Bảng thông báo thành");
    if (r === "rank") { const rows = [["Kiều Phong", 98200], ["Đoàn Dự", 87400], ["Hư Trúc", 81200], [C.name, 40000 + lv * 900], ["Tiểu Long Nữ", 35600]]
        .sort((a, b) => b[1] - a[1]).map(([n, p], i) => `<div class="itemrow"><div class="grow">${i + 1}. <b>${n}</b></div><b>${p.toLocaleString("vi-VN")}</b></div>`).join("");
      await paper(`<div class="small">Xếp hạng uy danh thành chính (mô phỏng local)</div>${rows}`, [["Đóng", "red", 0]], "🏆 Xếp hạng thành"); }
  }
  function useStamina(n) {
    const st = S.stamina; if ((st?.v || 0) < n) { toast(`Thiếu thể lực: cần ⚡${n}, có ⚡${st?.v || 0}`); return false; }
    st.v -= n; save(); refreshTop(); return true;
  }
  async function openHome() {
    if (!city.home.owned) {
      const r = await paper(`<div class="small">Tiểu viện yên tĩnh góc thành, mua <b>500.000 bạc</b> để trang trí và về nhà hồi sức mỗi ngày.</div>`,
        [["Đóng", "red", 0], ["🏡 Mua tiểu viện (500.000 bạc)", "", 1]], "🏡 Tiểu Viện");
      if (r === 1 && pay(500000)) { city.home.owned = true; save(); drawDecor(); toast("Đã mua tiểu viện!"); openHome(); }
      return;
    }
    bump("home");
    const owned = DECOR.filter((d) => city.home.decor.includes(d.id));
    const html = `<div class="small">Đồ trang trí: ${owned.length ? owned.map((d) => `${d.icon} ${d.name}`).join(" · ") : "chưa có"}<br>Về nhà hồi ⚡${10 + owned.length * 5}/ngày (đã gồm bonus trang trí).</div>`;
    const btns = [["Đóng", "red", 0], ["🛌 Nghỉ ngơi hồi sức", "", "rest"],
      ...DECOR.filter((d) => !city.home.decor.includes(d.id)).map((d) => [`${d.icon} ${d.name} (${d.price.toLocaleString("vi-VN")} bạc)`, "blue", "decor:" + d.id])];
    const r = await paper(html, btns, "🏡 Tiểu Viện của " + C.name);
    if (r === "rest") { if (city.home.claimDay === today()) return toast("Hôm nay đã nghỉ ngơi rồi, mai quay lại nhé");
      city.home.claimDay = today(); save(); await gain({ stamina: 10 + owned.length * 5 }, "Tiểu Viện"); }
    if (String(r).startsWith("decor:")) { const d = DECOR.find((x) => x.id === r.slice(6));
      if (d && pay(d.price)) { city.home.decor.push(d.id); save(); drawDecor(); toast(`Đã bày ${d.icon} ${d.name} trong tiểu viện`); } }
  }
  /* đồ trang trí hiện quanh điểm nhà (khối đơn giản, dùng chung vật liệu) */
  let decorRoot = null;
  function drawDecor() {
    decorRoot?.destroy(); decorRoot = null;
    if (!city.home.owned || !city.home.decor.length) return;
    const home = CITY_PLACES.find((p) => p.id === "tieuvien"), E = w.engine;
    decorRoot = w.root.createChild("TieuVien");
    const cols = { ban: [0.5, 0.35, 0.2], cay: [0.15, 0.45, 0.2], den: [0.85, 0.2, 0.12], ho: [0.2, 0.5, 0.8], tuong: [0.6, 0.58, 0.55], vuon: [0.9, 0.45, 0.65] };
    city.home.decor.forEach((id, i) => { const e = decorRoot.createChild(id);
      const a = i / Math.max(1, city.home.decor.length) * Math.PI * 2, x = home.x + Math.cos(a) * 2.2, z = home.z + Math.sin(a) * 2.2;
      const p = w.nav.nearest(x, z) || { x, z }; e.transform.setPosition(p.x, w.nav.h(p.x, p.z), p.z);
      const r = e.addComponent(G.MeshRenderer);
      r.mesh = id === "cay" ? G.PrimitiveMesh.createSphere(E, 0.9, 10) : id === "ho" ? G.PrimitiveMesh.createCylinder(E, 1.1, 1.1, 0.25, 14)
        : id === "tuong" ? G.PrimitiveMesh.createCapsule(E, 0.35, 1.1, 8) : G.PrimitiveMesh.createCuboid(E, 0.8, id === "den" ? 1.4 : 0.7, 0.8);
      const m = new G.PBRMaterial(E); m.baseColor.set(...(cols[id] || [0.7, 0.7, 0.7]), 1); m.roughness = 0.85; r.setMaterial(m);
      if (id === "cay" || id === "tuong" || id === "den") e.transform.setPosition(p.x, w.nav.h(p.x, p.z) + 0.8, p.z); });
  }
  drawDecor();

  /* ---------- nhiệm vụ thành chính ---------- */
  async function openQuests() {
    const rows = QUESTS.map((q) => { const cur = Math.min(q.goal, city.daily[q.id] || 0), done = cur >= q.goal, claimed = city.daily[q.id + "_got"];
      return `<div class="itemrow"><div class="grow"><b>${q.name}</b><br><span class="small">${cur}/${q.goal} · thưởng ${q.reward.gold ? q.reward.gold.toLocaleString("vi-VN") + " bạc" : q.reward.ingot ? q.reward.ingot + " KNB" : q.reward.stamina ? "⚡" + q.reward.stamina : "vật phẩm"}</span></div>${claimed ? "<b>Đã nhận</b>" : done ? `<button class="btn sm" data-q="${q.id}">Nhận</button>` : ""}</div>`; }).join("");
    const wk = QUESTS.reduce((a, q) => a + (city.weekly[q.id] || 0), 0);
    const p = paper(`<div class="small">Nhiệm vụ ngày thành chính · tuần này đã làm ${wk} lượt nhiệm vụ</div>${rows}`, [["Đóng", "red", 0]], "📜 Nhiệm vụ thành chính");
    setTimeout(() => document.querySelectorAll("[data-q]").forEach((b) => (b.onclick = async () => {
      const q = QUESTS.find((x) => x.id === b.dataset.q); if (!q || city.daily[q.id + "_got"]) return;
      city.daily[q.id + "_got"] = 1; city.stats.quest = (city.stats.quest || 0) + 1; save(); drawDot();
      document.querySelector(".mvmodal .btn")?.click(); await gain(q.reward, "Nhiệm vụ thành chính"); })), 60);
    await p;
  }
  const claimable = () => QUESTS.some((q) => (city.daily[q.id] || 0) >= q.goal && !city.daily[q.id + "_got"]) || !city.eventDone[ev.id];

  /* ---------- sự kiện theo giờ ---------- */
  const banner = document.createElement("div"); banner.id = "evBanner";
  banner.textContent = `${ev.icon} ${ev.name} · chạm để tới`; scr.appendChild(banner);
  banner.onclick = () => { const pl = CITY_PLACES.find((p) => p.id === ev.place); goPlace(pl, false);
    setTimeout(() => joinEvent(), Math.min(6000, Math.hypot(P.x - pl.x, P.z - pl.z) * 350)); };
  async function joinEvent() {
    if (city.eventDone[ev.id]) return toast("Sự kiện này hôm nay đã tham gia rồi");
    city.eventDone[ev.id] = 1; bump("event"); save(); drawDot();
    const lv = C.lv;
    if (ev.id === "tromcuop") { const win = Math.random() < 0.7;
      if (win) return gain({ gold: 30000 + lv * 800, ingot: 10 }, "Bắt trộm thành công");
      return paper(`<div class="small">Tên trộm nhanh chân thoát qua ngõ chợ, phủ thành chủ cảm ơn chưởng môn đã ra tay.</div>`, [["Đóng", "red", 0]], ev.name); }
    if (ev.id === "thachdau") return gain({ gold: 20000 + lv * 600, exp: 150 + lv * 30 }, ev.name);
    if (ev.id === "chophien") return gain({ gold: 15000 + lv * 400, items: [["gaquay", 3]] }, ev.name);
    if (ev.id === "lehoi") return gain({ stamina: 25, items: [["linhqua", 2]] }, ev.name);
    return gain({ gold: 10000 + lv * 300 }, ev.name);
  }
  /* mưa nhẹ đổi cảnh: chỉ mức Vừa/Cao, Thấp tắt hạt (không sương) */
  const hour = new Date().getHours();
  if ((hour >= 17 && hour < 20) && quality().tier !== "low") {
    const rain = document.createElement("div"); rain.className = "rainFx";
    rain.innerHTML = Array.from({ length: 36 }, () => `<i style="left:${Math.random() * 100}%;animation-delay:${Math.random()}s"></i>`).join("");
    scr.appendChild(rain); setTimeout(() => rain.remove(), 60000);
  }

  /* ---------- NPC mới ---------- */
  const extraNpcs = CITY_EXTRA_NPCS.map((n) => { const p = w.nav.nearest(n.x, n.z) || n;
    const a = w.spawn(n.model, { team: "n", name: n.name, title: n.title, h: 1.85, x: p.x, z: p.z, maxHp: 1, lazy: true, lazyPrio: 1, flash: false });
    a.cityNpc = n; a.faceTo(P); return a; });
  async function openCityNpc(a) {
    const n = a.cityNpc; bump("talk");
    const questDone = city.npcDay[n.id];
    const btns = [["Đóng", "red", 0], ["🗣️ Tin đồn", "blue", "rumor"]];
    if (n.shop) btns.push([`🛒 Mua ${ITEMS[n.shop[0][0]].name} (${n.shop[0][1]} bạc)`, "", "buy"]);
    if (!questDone) btns.push(["📜 Việc nhờ vả hôm nay", "", "quest"]);
    const r = await paper(`<div class="small"><b>${n.title}</b><br>${n.line}</div>`, btns, n.name);
    if (r === "rumor") await paper(`<div class="small">🗣️ ${n.rumor}<br>${RUMORS[Math.floor(Math.random() * RUMORS.length)]}</div>`, [["Đóng", "red", 0]], "Tin đồn");
    if (r === "buy" && pay(n.shop[0][1])) { bump("buy"); addItem(n.shop[0][0], 1); save(); toast(`Đã mua ${ITEMS[n.shop[0][0]].name}`); }
    if (r === "quest") { city.npcDay[n.id] = 1; save(); await gain({ gold: 8000 + C.lv * 300, exp: 80 + C.lv * 15 }, "Việc nhờ vả của " + n.name); }
  }

  /* ---------- nút thành chính + nhãn khu (không mini map) ---------- */
  const btn = document.createElement("button"); btn.className = "btn blue sm"; btn.id = "cityBtn"; btn.innerHTML = "🏙️ Thành chính";
  scr.appendChild(btn);
  const dot = document.createElement("span"); dot.className = "dot"; btn.appendChild(dot);
  function drawDot() { dot.style.display = claimable() ? "" : "none"; }
  drawDot();
  btn.onclick = async () => {
    const rows = CITY_PLACES.map((pl) => `<div class="itemrow" data-pl="${pl.id}" style="cursor:pointer"><div class="grow"><b>${pl.icon} ${pl.name}</b><br><span class="small">${pl.desc} · cách ${Math.round(Math.hypot(P.x - pl.x, P.z - pl.z))}m</span></div></div>`).join("");
    const p = paper(`<div class="small">${ev.icon} <b>${ev.name}</b> — ${ev.desc}<br>Chạm khu vực để tự chạy tới. Người trong thành là NPC + người chơi thật online.</div><div style="max-height:50vh;overflow:auto">${rows}</div>`,
      [["Đóng", "red", 0], ["📜 Nhiệm vụ", "", "quests"], ["🎉 Sự kiện", "blue", "event"]], "🏙️ Thành chính mở rộng");
    setTimeout(() => document.querySelectorAll("[data-pl]").forEach((r) => (r.onclick = () => {
      document.querySelector(".mvmodal .btn")?.click(); goPlace(CITY_PLACES.find((x) => x.id === r.dataset.pl)); })), 60);
    const r = await p;
    if (r === "quests") openQuests();
    if (r === "event") banner.onclick();
  };
  const zone = document.createElement("div"); zone.id = "zoneLbl"; scr.appendChild(zone);
  function updateZone() {
    let near = CITY_PLACES[0], nd = 1e9;
    for (const pl of CITY_PLACES) { const d = Math.hypot(P.x - pl.x, P.z - pl.z); if (d < nd) { nd = d; near = pl; } }
    const txt = `${near.icon} ${near.name} · (${Math.round(P.x)}, ${Math.round(P.z)})`;
    if (zone._txt !== txt) { zone._txt = txt; zone.textContent = txt; } // tránh layout lại DOM khi không đổi
  }
  updateZone();

  /* ---------- cập nhật biển hiệu/mũi tên/nhãn khu theo tầm nhìn ---------- */
  let acc = 9;
  w.on("tick", (dt) => { acc += dt; if (acc < (w.q.tier === "low" ? 0.3 : 0.15)) return; acc = 0;
    const vd = w.viewDist || 40, W = w.cv.clientWidth, H = w.cv.clientHeight;
    for (const { pl, d } of signs) {
      const dist = Math.hypot(P.x - pl.x, P.z - pl.z);
      if (dist > vd) { d.style.display = "none"; continue; }
      const s = w.project(pl.x, (w.nav.h(pl.x, pl.z) || 0) + 2.7, pl.z);
      if (s.x < -40 || s.y < 0 || s.x > W + 40 || s.y > H) { d.style.display = "none"; continue; }
      d.style.display = "";
      // v2.3.2 biển hiệu khu không bị cắt mép/cột icon phải che
      if (!d._w || d.offsetWidth > d._w) d._w = d.offsetWidth || 90;
      const half = Math.min(d._w / 2, Math.max(36, W / 2 - 56));
      const lx = Math.max(half + 4, Math.min(W - half - 52, s.x)), ly = Math.max(30, Math.min(H - 8, s.y));
      d.style.transform = `translate(${lx | 0}px,${ly | 0}px) translate(-50%,-100%)`;
    }
    const targets = { event: CITY_PLACES.find((p) => p.id === ev.place),
      quest: CITY_PLACES.find((p) => p.id === "phuthanh"), home: CITY_PLACES.find((p) => p.id === "tieuvien") };
    for (const { k, d } of arrows) { const pl = targets[k]; if (!pl) { d.style.display = "none"; continue; }
      const dist = Math.hypot(P.x - pl.x, P.z - pl.z);
      const s = w.project(pl.x, (w.nav.h(pl.x, pl.z) || 0) + 2, pl.z);
      const off = s.x < 30 || s.x > W - 30 || s.y < 50 || s.y > H - 60;
      if (dist <= vd && !off) { d.style.display = "none"; continue; }
      const ang = Math.atan2(pl.x - P.x, pl.z - P.z) - (w.view.yaw * Math.PI / 180);
      const ex = Math.max(36, Math.min(W - 110, W / 2 + Math.sin(ang) * W * 0.38));
      const ey = Math.max(56, Math.min(H - 90, H / 2 - Math.cos(ang) * H * 0.34));
      d.style.display = ""; d.style.left = ex + "px"; d.style.top = ey + "px";
      d.textContent = `${k === "event" ? ev.icon : pl.icon} ${Math.round(dist)}m ${["⬆", "⬈", "➡", "⬊", "⬇", "⬋", "⬅", "⬉"][Math.round(((ang * 180 / Math.PI) % 360 + 360) % 360 / 45) % 8]}`;
      d.onclick = () => goPlace(pl, k !== "event"); }
    updateZone();
  });
  return { places: CITY_PLACES, extraNpcs, openCityNpc, goPlace, openQuests, joinEvent, ev, city };
}
