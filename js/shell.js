// Khung giao diện chung theo video: dòng tin chạy + thanh trên + menu phụ + thanh dưới 6 nút, hộp thoại giấy, popup thưởng, hướng dẫn mũi tên.
import { load, save, stamina, fakeNews, count } from "./state.js";
import { Audio } from "./audio.js";
export { Audio };
import { SECT, ITEMS, QUALITY, expNeed, STAMINA_MAX, SECT_LEADER } from "./data.js";

export const $ = (s, r = document) => r.querySelector(s);
export const fmt = (n) => Math.round(n).toLocaleString("vi-VN");
export const por = (id) => `assets/portraits/${id}.png`;
const NAV = [
  ["hthanh", "🏯", "H.Thành", "thanh-chinh.html"], ["mphai", "🧑‍🦯", "M.Phái", "doi-hinh.html"], ["hdong", "🚩", "H.Động", "hoat-dong.html"],
  ["skien", "🪭", "S.Kiện", "su-kien.html"], ["cho", "🏮", "Chợ", "cua-hang.html"], ["bhoi", "📜", "B.Hội", "bang-hoi.html"]
];
export const SUBS = {
  mphai: [["Đội hình", "👥", "doi-hinh.html"], ["Đệ tử", "🧑", "de-tu.html"], ["Thú cưỡi", "🐎", "thu-cuoi.html"], ["Thần thú", "🦊", "than-thu.html"], ["Chiến thuật", "🔥", "chien-thuat.html"], ["Túi nải", "🎒", "tui-do.html"], ["Bí kíp", "📕", "bi-kip.html"], ["Đồ giám", "📖", "do-giam.html"]],
  hdong: [["Công phá", "🗼", "thap-cong-pha.html"], ["Luận kiếm", "⚔️", "loi-dai.html"], ["Hắc Mộc Nhai", "🏔️", "pho-ban.html"], ["Nhiệm vụ", "📜", "nhiem-vu.html"], ["Xếp hạng", "🏆", "xep-hang.html"], ["Top M.Phái", "🏯", "top-mon-phai.html"]],
  skien: [["Thể lực", "⚡", "su-kien.html#theluc"], ["Thăm bái", "🙏", "su-kien.html#thambai"], ["Thăng cấp", "⬆️", "su-kien.html#thangcap"], ["Nhận thưởng", "🎁", "su-kien.html#nhanthuong"], ["Thần tài", "💰", "su-kien.html#thantai"], ["Minh Chủ", "👑", "mong-minh-chu.html"]],
  cho: [["Đệ tử", "🎴", "chieu-mo.html"], ["Vật phẩm", "🧧", "cua-hang.html"], ["Nạp tiền", "💎", "mong-minh-chu.html#goi"]],
  hthanh: [["Hành tẩu", "🗺️", "gameplay.html"], ["Chat", "💬", "chat.html"], ["Thư", "✉️", "thu.html"], ["Danh hiệu", "🎖️", "danh-hieu.html"], ["Cài đặt", "⚙️", "cai-dat.html"]]
};
/** dựng khung. o: {nav:'mphai', sub:'doi-hinh.html', full:false, hideNav:false} → trả về phần tử #screen */
export function mountShell(o = {}) {
  const S = load(); if (!S.account) { location.href = "dang-nhap.html"; throw 0; } if (!S.char) { location.href = "tao-nhan-vat.html"; throw 0; }
  document.body.insertAdjacentHTML("afterbegin", `<div id="bgBlur"></div><div id="app"><div id="screen"></div>
    <div id="ticker"><span></span></div><div id="topbar"><div id="tbAva"><b></b></div><div id="tbMid"><span id="tbName"></span><div id="tbExp"><i></i><span></span></div></div>
    <div id="tbRes"><div><span>⚡ <b id="tbSta"></b></span></div><div><span>🔶 <b id="tbKnb"></b></span><span>⚪ <b id="tbBac"></b></span></div></div></div>
    <div id="sub"></div><div id="nav"></div></div>`);
  const app = $("#app"), scr = $("#screen");
  if (o.full) { scr.classList.add("full"); }
  if (o.hideTop) { $("#ticker").style.display = $("#topbar").style.display = "none"; scr.style.top = "0"; }
  if (o.hideNav) { $("#nav").style.display = $("#sub").style.display = "none"; scr.style.bottom = "0"; }
  const nav = o.nav || "";
  $("#nav").innerHTML = NAV.map(([k, ic, lb, h]) => `<a href="${k === "hthanh" && o.inCity ? "gameplay.html" : h}" class="${k === nav ? "on" : ""}" data-k="${k}"><span class="ic">${k === "hthanh" && o.inCity ? "🗺️" : ic}</span><span class="lb">${k === "hthanh" && o.inCity ? "H.Tẩu" : lb}</span>${k === "skien" ? '<span class="dot"></span>' : ""}</a>`).join("");
  const subs = o.subs || SUBS[nav];
  if (subs) { const cur = location.pathname.split("/").pop() + location.hash; $("#sub").innerHTML = `<span class="arr">◀</span>` + subs.map(([lb, ic, h]) => `<a href="${h}" class="${(o.sub || cur) === h || (!o.sub && h === location.pathname.split("/").pop()) ? "on" : ""}">${ic} ${lb}</a>`).join("") + `<span class="arr">▶</span>`; }
  else { $("#sub").style.display = "none"; if (!o.hideNav) scr.style.bottom = "54px"; }
  refreshTop(); Audio.bgm(o.music === undefined ? "city" : o.music);
  const tick = () => { const sp = $("#ticker span"); sp.textContent = fakeNews() + "          " + fakeNews(); sp.style.animation = "none"; void sp.offsetWidth; sp.style.animation = ""; };
  tick(); $("#ticker span").addEventListener("animationiteration", tick); setInterval(refreshTop, 4000);
  return scr;
}
export function refreshTop() {
  const S = load(), C = S.char; if (!$("#tbName")) return;
  const lead = S.team?.find((x) => x && x !== "leader") || SECT_LEADER[C.sect]?.hero;
  $("#tbAva").style.backgroundImage = `url(${por(lead)})`; $("#tbAva b").textContent = C.lv;
  $("#tbName").textContent = C.name; const need = expNeed(C.lv);
  $("#tbExp i").style.width = Math.min(100, C.exp / need * 100) + "%"; $("#tbExp span").textContent = `${fmt(C.exp)}/${fmt(need)}`;
  $("#tbSta").textContent = `${stamina()}/${STAMINA_MAX}`; $("#tbKnb").textContent = fmt(C.ingot); $("#tbBac").textContent = fmt(C.gold); save();
}
export function toast(t) { const d = document.createElement("div"); d.className = "toastmv"; d.innerHTML = t; ($("#app") || document.body).appendChild(d); setTimeout(() => d.remove(), 2300); }
/** hộp thoại giấy: buttons [[label, class, value]] */
export function paper(html, buttons = [["Đóng", "red"]], title = "") {
  return new Promise((res) => { const m = document.createElement("div"); m.className = "mvmodal";
    m.innerHTML = `<div class="paper">${title ? `<div class="ptitle">${title}</div>` : ""}${html}<div class="row mt" style="justify-content:center;gap:16px"></div></div>`;
    const row = m.querySelector(".paper>.row:last-child");
    for (const [l, c = "", v = l] of buttons) { const b = document.createElement("button"); b.className = "btn " + c; b.innerHTML = l; b.onclick = () => { m.remove(); res(v); }; row.appendChild(b); }
    ($("#app") || document.body).appendChild(m); });
}
export function itemIco(id, n) { const d = ITEMS[id]; return `<div class="ico">${d?.icon || "❔"}${n ? `<span class="n">${n > 999 ? fmt(n) : n}</span>` : ""}</div>`; }
/** popup "Phần thưởng nhận được" (lines: mảng html) */
export function rewardPopup(lines, title = "Phần thưởng nhận được", sub = "Chưởng môn đã nhận được") {
  Audio.coin();
  return paper(`<div class="center small dim" style="margin-top:-4px">${sub}</div><div class="paper" style="margin:8px 4px;padding:4px 8px;box-shadow:inset 0 0 10px #a07a3a;min-height:120px;background:#e8cc94">${lines.map((l) => `<div class="itemrow">${l}</div>`).join("")}</div>`, [["Đóng", "red"]], title);
}
/** hộp chọn số lượng như Chợ trong video: (−−)(−)[n](+)(++) */
export function qtyDialog(name, unit, max = 99) {
  return new Promise((res) => { let n = 1; const m = document.createElement("div"); m.className = "mvmodal";
    m.innerHTML = `<div class="paper"><div class="center mt">Nhập số lượng <b style="color:#e8700e">${name}</b> cần mua.</div>
      <div class="row mt" style="justify-content:center"><button class="btn red sm" data-d="-10">−−</button><button class="btn red sm" data-d="-1">−</button><b id="qn" style="width:46px;text-align:center;font-size:16px;background:#c8a06a;border-radius:4px;padding:3px">1</b><button class="btn sm" data-d="1">+</button><button class="btn sm" data-d="10">++</button></div>
      <div class="center mt">🔶 <b id="qp">${unit}</b></div><div class="row mt" style="justify-content:center;gap:20px"><button class="btn red" data-x="0">Đóng</button><button class="btn" data-x="1">Mua</button></div></div>`;
    m.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.d) { n = Math.max(1, Math.min(max, n + +b.dataset.d)); m.querySelector("#qn").textContent = n; m.querySelector("#qp").textContent = fmt(n * unit); } if (b.dataset.x) { m.remove(); res(b.dataset.x === "1" ? n : 0); } };
    ($("#app") || document.body).appendChild(m); });
}
/** hướng dẫn: cô gái + lời + mũi tên chỉ vào el (hoặc null) */
export function guide(text, el, girl = "lientinh") {
  clearGuide(); const app = $("#app"); const g = document.createElement("div"); g.id = "guide";
  g.innerHTML = `<div class="girl" style="background-image:url(${por(girl)});border-radius:8px"></div><div class="say">${text}</div>`; app.appendChild(g);
  if (el) { const a = document.createElement("div"); a.className = "garrow"; app.appendChild(a); const place = () => { if (!a.isConnected) return; const r = el.getBoundingClientRect(), R = app.getBoundingClientRect(); a.style.left = (r.left - R.left + r.width / 2 - 17) + "px"; a.style.top = (r.top - R.top - 44) + "px"; requestAnimationFrame(place); }; place(); }
}
export function clearGuide() { document.querySelectorAll("#guide,.garrow").forEach((e) => e.remove()); }
export const qColor = (q) => ["#5ab0ff", "#c06bff", "#ffa23a", "#ff4d4d"][q] || "#ccc";
export const itemName = (it) => (it.kind === "equip" ? `<span style="color:${QUALITY[it.q].color}">${it.name}${it.plus ? " +" + it.plus : ""}</span>` : ITEMS[it.id].name);
