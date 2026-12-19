// Khung giao diện chung theo video: dòng tin chạy + thanh trên + menu phụ + thanh dưới 6 nút, hộp thoại giấy, popup thưởng, hướng dẫn mũi tên.
import { load, save, stamina, fakeNews, count, staminaMax, levelRewardsClaimable, rewardsClaimableCount, staminaInfo } from "./state.js";
import { v21Ready } from "./v21.js";
import { Audio } from "./audio.js";
export { Audio };
import { SECT, ITEMS, QUALITY, expNeed, STAMINA_MAX, SECT_LEADER, HERO } from "./data.js";

export const $ = (s, r = document) => r.querySelector(s);
try { const _q = JSON.parse(localStorage.getItem("mvl_save_v1"))?.settings?.quality; if (_q === "low") document.documentElement.classList.add("lowq"); } catch {} // v2.0 mức Thấp tắt hào quang động SSS
export const fmt = (n) => Math.round(n).toLocaleString("vi-VN");
export const por = (id) => `assets/portraits/${HERO[id]?.por || id}.png`;
const NAV = [
  ["hthanh", "🏯", "H.Thành", "thanh-chinh.html"], ["mphai", "🧑‍🦯", "M.Phái", "doi-hinh.html"], ["hdong", "🚩", "H.Động", "hoat-dong.html"],
  ["skien", "🪭", "S.Kiện", "su-kien.html"], ["cho", "🏮", "Chợ", "cua-hang.html"], ["bhoi", "📜", "B.Hội", "bang-hoi.html"]
];
export const SUBS = {
  mphai: [["Đội hình", "👥", "doi-hinh.html"], ["Đệ tử", "🧑", "de-tu.html"], ["Thú cưỡi", "🐎", "thu-cuoi.html"], ["Thần thú", "🦊", "than-thu.html"], ["Chiến thuật", "🔥", "chien-thuat.html"], ["Túi nải", "🎒", "tui-do.html"], ["Thần binh", "🔨", "luyen-khi.html"], ["Kinh mạch", "🧘", "kinh-mach.html"], ["Bí kíp", "📕", "bi-kip.html"], ["Đồ giám", "📖", "do-giam.html"]],
  hdong: [["Hoa Sơn", "🗡️", "hoa-son.html"], ["Tần Lăng", "🏺", "tan-lang.html"], ["Thương Hội", "🧧", "thuong-hoi.html"], ["Phong Vân", "🌪️", "phong-van.html"], ["Viêm Đế", "🔥", "viem-de.html"], ["Mê Cung", "🌫️", "me-cung.html"], ["Phong Lăng", "⛵", "phong-lang-do.html"], ["Cửu Châu", "🏯", "cuu-chau.html"], ["Bang Chiến", "⚔️", "bang-hoi.html#bangchien"], ["Công Thành", "🏰", "cong-thanh.html"], ["Tống Kim", "🚩", "tong-kim.html"], ["Công phá", "🗼", "thap-cong-pha.html"], ["Luận kiếm", "⚔️", "loi-dai.html"], ["Thành tựu", "🏅", "thanh-tuu.html"], ["Vận tiêu", "🛒", "van-tieu.html"], ["Hắc Mộc Nhai", "🏔️", "pho-ban.html"], ["Nhiệm vụ", "📜", "nhiem-vu.html"], ["Xếp hạng", "🏆", "xep-hang.html"], ["Top M.Phái", "🏯", "top-mon-phai.html"]],
  skien: [["Thể lực", "⚡", "su-kien.html#theluc"], ["Thăm bái", "🙏", "su-kien.html#thambai"], ["Thăng cấp", "⬆️", "su-kien.html#thangcap"], ["Nhận thưởng", "🎁", "su-kien.html#nhanthuong"], ["Thần tài", "💰", "su-kien.html#thantai"], ["Minh Chủ", "👑", "mong-minh-chu.html"]],
  cho: [["Chiêu mộ", "🎴", "chieu-mo.html"], ["Vật phẩm", "🧧", "cua-hang.html"], ["Nạp tiền", "💎", "mong-minh-chu.html#goi"]],
  bhoi: [["Bang hội", "🏯", "bang-hoi.html"], ["Bang Chiến", "⚔️", "bang-hoi.html#bangchien"], ["Công Thành", "🏰", "cong-thanh.html"], ["Tống Kim", "🚩", "tong-kim.html"], ["Top M.Phái", "🏆", "top-mon-phai.html"], ["Danh hiệu", "🎖️", "danh-hieu.html"]],
  hthanh: [["Thành chính", "🏯", "thanh-chinh.html"], ["Hành tẩu", "🗺️", "gameplay.html"], ["Chat", "💬", "chat.html"], ["Thư", "✉️", "thu.html"], ["Danh hiệu", "🎖️", "danh-hieu.html"], ["Cài đặt", "⚙️", "cai-dat.html"]]
};
/** dựng khung. o: {nav:'mphai', sub:'doi-hinh.html', full:false, hideNav:false} → trả về phần tử #screen */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
window.addEventListener("error", (e) => { if (String(e.message || e.error).includes("__mvl_redirect")) e.preventDefault(); });
/** có lượt chiêu mộ miễn phí hoặc vé chiêu mộ → chấm đỏ lối vào Chiêu mộ */
export function recruitReady(S = load()) { const r = S.rec || {}, day = new Date().toISOString().slice(0, 10);
  return count("vechieumo") > 0 || r.day !== day || (r.free1 || 0) < 5 || Date.now() - (r.t2 || 0) > 864e5 || Date.now() - (r.t3 || 0) > 3 * 864e5; }
export function mountShell(o = {}) {
  const S = load(); if (!S.account) { location.href = "dang-nhap.html"; throw new Error("__mvl_redirect"); } if (!S.char) { location.href = "tao-nhan-vat.html"; throw new Error("__mvl_redirect"); }
  document.body.insertAdjacentHTML("afterbegin", `<div id="bgBlur"></div><div id="app"><div id="screen"></div>
    <div id="ticker"><span></span></div><div id="topbar"><div id="tbAva"><b></b></div><div id="tbMid"><span id="tbName"></span><div id="tbExp"><i></i><span></span></div></div>
    <div id="tbRes"><div><button id="sndQuick" title="Bật/tắt âm thanh" style="background:none;border:none;font-size:15px;padding:0 2px;cursor:pointer">🔊</button><span>⚡ <b id="tbSta"></b></span></div><div><span>🔶 <b id="tbKnb"></b></span><span>⚪ <b id="tbBac"></b></span></div></div></div>
    <div id="sub"></div><div id="nav"></div></div>`);
  const app = $("#app"), scr = $("#screen");
  if (o.full) { scr.classList.add("full"); }
  if (o.hideTop) { $("#ticker").style.display = $("#topbar").style.display = "none"; scr.style.top = "0"; }
  if (o.hideNav) { $("#nav").style.display = $("#sub").style.display = "none"; scr.style.bottom = "0"; }
  const nav = o.nav || "";
  // v2.1.1: nút đầu luôn là 🏯 H.Thành vào thành chính (trước trong thành đổi thành H.Tẩu nên user tưởng mất nút);
  // Hành tẩu nằm ở tab phụ đầu tiên của nhóm H.Thành.
  $("#nav").innerHTML = NAV.map(([k, ic, lb, h]) => `<a href="${h}" class="${k === nav ? "on" : ""}" data-k="${k}"><span class="ic">${ic}</span><span class="lb">${lb}</span>${(k === "skien" && rewardsClaimableCount(S)) || (k === "cho" && recruitReady(S)) || (k === "hdong" && v21Ready(S).any) ? '<span class="dot"></span>' : ""}</a>`).join("");
  const subs = o.subs || SUBS[nav];
  if (subs) { const cur = location.pathname.split("/").pop() + location.hash; $("#sub").innerHTML = `<button class="arr" data-dir="-1" aria-label="Tab trước">◀</button><div id="subScroll">` + subs.map(([lb, ic, h]) => `<a href="${h}" class="${(o.sub || cur) === h || (!o.sub && h === location.pathname.split("/").pop()) ? "on" : ""}" style="position:relative">${ic} ${lb}${(h === "chieu-mo.html" && recruitReady(S)) || (h === "hoa-son.html" && v21Ready(S).hoason) || (h === "tan-lang.html" && v21Ready(S).tanlang) || (h === "thuong-hoi.html" && v21Ready(S).thuonghoi) || (h === "cuu-chau.html" && v21Ready(S).cuuchau) || (h === "phong-lang-do.html" && v21Ready(S).phonglang) || (h === "me-cung.html" && v21Ready(S).mecung) || (h === "viem-de.html" && v21Ready(S).viemde) || (h === "phong-van.html" && v21Ready(S).phongvan) ? '<span class="dot" style="position:absolute;top:1px;right:2px;width:8px;height:8px;border-radius:50%;background:#ff2a2a;border:1px solid #fff"></span>' : ""}</a>`).join("") + `</div><button class="arr" data-dir="1" aria-label="Tab tiếp">▶</button>`;
    $("#sub").querySelectorAll(".arr").forEach((b) => (b.onclick = () => $("#subScroll").scrollBy({ left: +b.dataset.dir * $("#subScroll").clientWidth * 0.85, behavior: "smooth" }))); }
  const _subOn = document.querySelector("#sub a.on");
  // v2.1.1: thanh phụ ngang góc dưới LUÔN hiện khi có tab (trước ẩn hẳn nếu trang hiện tại không trùng tab nào —
  // thành chính/cài đặt/thư mất cả thanh có nút Cài đặt). Không có tab đang mở thì hiện từ đầu thanh.
  if (_subOn) { const _sub = $("#subScroll"); if (_sub) _sub.scrollLeft = Math.max(0, _subOn.offsetLeft - (_sub.clientWidth - _subOn.offsetWidth) / 2); }
  else if (!subs) { $("#sub").style.display = "none"; if (!o.hideNav) scr.style.bottom = "54px"; }
  const _sq = $("#sndQuick"), _drawSq = () => { _sq.textContent = S.settings?.sound === false ? "🔇" : "🔊"; };
  _drawSq(); _sq.onclick = (e) => { e.stopPropagation(); S.settings ||= {}; S.settings.sound = S.settings.sound === false; save(); Audio.applySettings(); if (S.settings.sound) Audio.unlock(); _drawSq(); };
  refreshTop();
  const _pg = location.pathname.split("/").pop();
  const _track = { "index.html": "menu", "dang-nhap.html": "menu", "mo-dau.html": "menu", "tao-nhan-vat.html": "menu",
    "chieu-mo.html": "recruit", "cua-hang.html": "shop", "mong-minh-chu.html": "shop", "loi-dai.html": "arena",
    "pho-ban.html": "dungeon", "thap-cong-pha.html": "tower", "gameplay.html": "map", "the-gioi.html": "map" }[_pg] || "city";
  Audio.bgm(o.music === undefined ? _track : o.music, S.char?.lv); Audio.page();
  const tick = () => { const sp = $("#ticker span"); sp.textContent = fakeNews() + "          " + fakeNews(); sp.style.animation = "none"; void sp.offsetWidth; sp.style.animation = ""; };
  tick(); $("#ticker span").addEventListener("animationiteration", tick); setInterval(refreshTop, 4000);
  // v2.3: nút 📖 Cốt truyện riêng của hoạt động ngay trong trang hoạt động (nạp lười tránh vòng import)
  import("./act-story.js").then(({ ACTS, openActStory, actStoryState }) => {
    const pg = location.pathname.split("/").pop() + location.hash;
    const act = ACTS.find((a) => a.href === pg || a.href.split("#")[0] === location.pathname.split("/").pop());
    if (!act || location.pathname.endsWith("hoat-dong.html")) return;
    const b = document.createElement("button"); const done = actStoryState(S).done[act.id] !== undefined;
    b.textContent = "📖 Cốt truyện" + (done ? " ✓" : "");
    b.style.cssText = "position:absolute;right:8px;bottom:92px;z-index:60;border:1px solid #ffd66a;border-radius:14px;padding:6px 12px;font-size:12px;font-weight:700;background:#3a2414e6;color:#ffe9b0;cursor:pointer;box-shadow:0 2px 6px #000a";
    b.onclick = async () => { await openActStory(act.id); b.textContent = "📖 Cốt truyện ✓"; };
    ($("#app") || document.body).appendChild(b);
  }).catch(() => {});
  return scr;
}
let _onlineT = Date.now();
export function refreshTop() {
  const S = load(), C = S.char; if (!$("#tbName")) return;
  const now = Date.now(); S.onlineMin = (S.onlineMin || 0) + (now - _onlineT) / 60000; _onlineT = now;
  const lead = S.team?.find((x) => x && x !== "leader") || SECT_LEADER[C.sect]?.hero;
  $("#tbAva").style.backgroundImage = `url(${por(lead)})`; $("#tbAva b").textContent = C.lv;
  $("#tbName").textContent = C.name; const need = expNeed(C.lv);
  $("#tbExp i").style.width = Math.min(100, C.exp / need * 100) + "%"; $("#tbExp span").textContent = `${fmt(C.exp)}/${fmt(need)}`;
  const _si = staminaInfo(S); $("#tbSta").textContent = `${_si.v}/${_si.max}${_si.reserve ? "+" + _si.reserve : ""}`;
  $("#tbSta").title = `Thể lực ${_si.v}/${_si.max} · dự trữ ${_si.reserve} · hồi 1/${_si.perMin.toFixed(1)} phút${_si.fullMin ? ` · đầy sau ~${_si.fullMin} phút` : " · đã đầy"}`;
  $("#tbSta").style.color = _si.nearFull ? "#ff8a5a" : ""; $("#tbKnb").textContent = fmt(C.ingot); $("#tbBac").textContent = fmt(C.gold); /* không save() ở đây: tránh ghi localStorage mỗi 4 giây gây khựng máy yếu */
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
  return paper(`<div class="center reward-sub">${sub}</div><div class="paper reward-lines">${lines.map((l) => `<div class="itemrow">${l}</div>`).join("")}</div>`, [["Đóng", "red"]], title);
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
  clearGuide(); const app = $("#app"); if (!app) return; const g = document.createElement("div"); g.id = "guide";
  g.innerHTML = `<div class="girl" style="background-image:url(${por(girl)});border-radius:8px"></div><div class="say">${text}<button class="gskip" type="button">Bỏ qua hướng dẫn</button></div>`; app.appendChild(g);
  g.querySelector(".gskip").onclick = () => { const S = load(); S.guide = 99; save(); clearGuide(); toast("Đã bỏ qua hướng dẫn tân thủ"); };
  if (el) { el.classList.add("gtarget");
    try { el.scrollIntoView({ block: "nearest", inline: "center" }); } catch {}
    const a = document.createElement("div"); a.className = "garrow"; app.appendChild(a);
    const place = () => { if (!a.isConnected || !el.isConnected) { clearInterval(iv); a.remove(); return; }
      const r = el.getBoundingClientRect(), R = app.getBoundingClientRect();
      if (!r.width || !r.height) { a.style.display = "none"; return; } a.style.display = "";
      a.style.left = Math.max(2, Math.min(R.width - 36, r.left - R.left + r.width / 2 - 17)) + "px";
      a.style.top = Math.max(2, Math.min(R.height - 46, r.top - R.top - 44)) + "px"; };
    const iv = setInterval(place, 300); place(); }
}
export function clearGuide() { document.querySelectorAll("#guide,.garrow").forEach((e) => e.remove()); document.querySelectorAll(".gtarget").forEach((e) => e.classList.remove("gtarget")); }
export const qColor = (q) => ["#5ab0ff", "#c06bff", "#ffa23a", "#ff4d4d", "#19d3da", "#ff4dd8", "#ffd700"][q] || "#ccc";
export const itemName = (it) => (it.kind === "equip" ? `<span style="color:${QUALITY[it.q].color}">${it.name}${it.plus ? " +" + it.plus : ""}</span>` : ITEMS[it.id].name);

/** Màn hình tải chuẩn: % + bước hiện tại + thời gian đã chờ/ETA + nút Hủy (quy tắc đứng).
 *  set(k, step): k 0..1 đo được thật; k=null → chỉ hiện thời gian đã chờ, không bịa %. */
export function showLoading(title = "Đang tải…", onCancel = null) {
  const t0 = performance.now();
  const d = document.createElement("div"); d.id = "loadOv";
  d.innerHTML = `<div class="lo-box"><div class="lo-t">${title}</div><div class="lo-step">Chuẩn bị…</div>
    <div class="lo-bar"><i></i></div><div class="lo-meta"><span class="lo-pct">0%</span><span class="lo-eta">đã chờ 0s</span></div>
    <button class="btn red sm lo-cancel">Hủy</button></div>`;
  ($("#app") || document.body).appendChild(d);
  let k = 0, cancelled = false;
  const iv = setInterval(() => { const el = (performance.now() - t0) / 1000;
    d.querySelector(".lo-eta").textContent = k > 0.03 && k < 1 ? `đã chờ ${el.toFixed(0)}s · còn khoảng ${Math.max(1, Math.round(el / k - el))}s` : `đã chờ ${el.toFixed(0)}s`;
  }, 500);
  d.querySelector(".lo-cancel").onclick = () => { cancelled = true; clearInterval(iv); d.remove(); (onCancel || (() => history.back()))(); };
  return {
    pause() { d.style.display = "none"; }, // v1.5.1: ẩn màn tải khi hiện hộp thoại (cướp tiêu) để bấm được nút
    resume() { if (!cancelled) d.style.display = "flex"; },
    set(nk, step) { if (cancelled) return; if (nk != null) { k = Math.max(k, Math.min(1, nk)); d.querySelector(".lo-bar i").style.width = k * 100 + "%"; d.querySelector(".lo-pct").textContent = Math.round(k * 100) + "%"; }
      if (step) d.querySelector(".lo-step").textContent = step; },
    get cancelled() { return cancelled; },
    done() { clearInterval(iv); d.remove(); }
  };
}
