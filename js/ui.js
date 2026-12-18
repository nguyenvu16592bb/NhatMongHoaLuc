// Tiện ích giao diện chung: thanh trên, toast, modal, ô vật phẩm.
import { load, power, vipLv, save, teamPower } from "./state.js";
import { SECT, QUALITY, ITEMS, SLOT, GAME } from "./data.js";

export const $ = (s, r = document) => r.querySelector(s);
export const fmt = (n) => Math.round(n).toLocaleString("vi-VN");
export const PAGES = [
  ["thanh-chinh.html", "🏯", "Thành chính"], ["gameplay.html", "🗺️", "Hành tẩu"], ["doi-hinh.html", "👥", "Môn phái"], ["chieu-mo.html", "🎴", "Thu nhận"], ["tui-do.html", "🎒", "Túi nải"],
  ["hoat-dong.html", "🚩", "Hoạt động"], ["su-kien.html", "🪭", "Sự kiện"], ["cua-hang.html", "🏮", "Chợ"], ["bang-hoi.html", "📜", "Bang hội"], ["the-gioi.html", "🌄", "Thế giới mở"], ["index.html", "📋", "Lộ trình"]
];
export function toast(html) {
  let box = $("#toasts"); if (!box) { box = document.createElement("div"); box.id = "toasts"; document.body.appendChild(box); }
  const t = document.createElement("div"); t.className = "toast"; t.innerHTML = html; box.appendChild(t); setTimeout(() => t.remove(), 3100);
}
export function modal(html, buttons = [["Đóng"]]) {
  return new Promise((res) => {
    const m = document.createElement("div"); m.className = "modal";
    m.innerHTML = `<div class="panel">${html}<div class="row" style="justify-content:flex-end;margin-top:12px"></div></div>`;
    const row = m.querySelector(".row:last-child");
    buttons.forEach(([label, cls = "", val = label]) => { const b = document.createElement("button"); b.className = cls; b.innerHTML = label; b.onclick = () => { m.remove(); res(val); }; row.appendChild(b); });
    m.onclick = (e) => { if (e.target === m) { m.remove(); res(null); } };
    document.body.appendChild(m);
  });
}
export function topbar(active) {
  const s = load(), c = s.char; if (!c) return;
  const el = document.createElement("div"); el.className = "topbar";
  el.innerHTML = `<a href="gameplay.html" class="btn sm" title="Về game">⚔️</a>
    <div class="who"><b>${c.name} <span class="tag">${SECT[c.sect].name}</span></b><span class="small dim">Cấp ${c.lv} · Lực chiến đội <b style="color:var(--gold2)" id="tbPow">${fmt(teamPower())}</b>${vipLv() ? " · VIP " + vipLv() : ""}</span></div>
    <div class="cur"><span>🪙 <b id="tbGold">${fmt(c.gold)}</b></span><span>🔶 <b id="tbIngot">${fmt(c.ingot)}</b></span></div>`;
  document.body.prepend(el);
  const nav = document.createElement("div"); nav.className = "navgrid";
  nav.innerHTML = PAGES.map(([h, i, n]) => `<a href="${h}" class="${h === active ? "on" : ""}"><b>${i}</b>${n}</a>`).join("");
  return nav;
}
export function refreshTop() { const s = load(); if (!s.char) return; const g = $("#tbGold"), i = $("#tbIngot"), p = $("#tbPow"); if (g) g.textContent = fmt(s.char.gold); if (i) i.textContent = fmt(s.char.ingot); if (p) p.textContent = fmt(teamPower()); save(); }
export function itemIcon(it) { return it.kind === "equip" ? SLOT[it.slot].icon : ITEMS[it.id]?.icon || "❔"; }
export function itemName(it) { return it.kind === "equip" ? `<span style="color:${QUALITY[it.q].color}">${it.name}${it.plus ? " +" + it.plus : ""}</span>` : ITEMS[it.id].name; }
export const STAT_NAME = { atk: "Tấn công", hp: "Sinh lực", def: "Phòng thủ", crit: "Bạo kích", mp: "Nội lực" };
export const statTxt = (k, v) => (k === "crit" ? `${STAT_NAME[k]} +${(v * 100).toFixed(1)}%` : `${STAT_NAME[k]} +${fmt(v)}`);
export function slotHTML(it, extra = "") {
  if (!it) return `<div class="slot" ${extra}></div>`;
  const border = it.kind === "equip" ? QUALITY[it.q].color : "#4a3a22";
  return `<div class="slot" data-uid="${it.uid}" style="border-color:${border}" ${extra}>${itemIcon(it)}${it.plus ? `<span class="p">+${it.plus}</span>` : ""}${it.n > 1 ? `<span class="n">${it.n}</span>` : ""}</div>`;
}
export function itemDetail(it) {
  if (it.kind === "equip") {
    const k = 1 + 0.08 * (it.plus || 0);
    return `<h3 style="margin:0 0 4px">${itemName(it)}</h3><div class="small dim">${SLOT[it.slot].name} · Cấp ${it.lv} · ${QUALITY[it.q].name}${it.plus ? ` · Cường hóa +${it.plus}` : ""}</div>
      <div style="margin-top:8px">${Object.entries(it.stats).map(([a, v]) => `<div>${statTxt(a, v * k)}</div>`).join("")}</div>`;
  }
  const d = ITEMS[it.id]; return `<h3 style="margin:0 0 4px">${d.icon} ${d.name} <span class="dim small">×${it.n}</span></h3><div class="dim">${d.desc}</div>`;
}
export function footer() { const f = document.createElement("div"); f.className = "wrap small dim"; f.style.textAlign = "center"; f.innerHTML = `${GAME.name} · ${GAME.version} · bản prototype, dữ liệu lưu trong trình duyệt`; document.body.appendChild(f); }
