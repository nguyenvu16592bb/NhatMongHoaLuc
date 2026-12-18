// HUD chiến đấu dùng chung cho Phó bản và Lôi đài (gameplay.html có HUD riêng đầy đủ hơn: minimap, nhiệm vụ, NPC).
import { stats, count, useItem, save } from "./state.js";
import { SECT, skillInfo, ITEMS } from "./data.js";
import { SECT as VS } from "./vfx/vl-vfx.js";
import { toast, fmt } from "./ui.js";

export function makePlayer(w, S, x, z) {
  const C = S.char, o = stats();
  const P = w.spawn("hero", { team: "p", name: C.name, sect: C.sect, lv: C.lv, h: 1.75, maxHp: o.hp, maxMp: o.mp, atk: o.atk, def: o.def, crit: o.crit, speed: o.speed, range: o.range, atkCd: 0.95, x, z, skillLv: S.skills });
  w.setPlayer(P); return P;
}
export function combatHUD(w, P, S, o = {}) {
  const C = S.char, V = VS[C.sect].colors, $ = (id) => document.getElementById(id);
  document.body.insertAdjacentHTML("beforeend", `
  <div class="H" id="me"><div id="ava" style="background:radial-gradient(#fff3,${V.edge})">${SECT[C.sect].name.split(" ").map((x) => x[0]).join("")}<b>${C.lv}</b></div><div class="bars"><b>${C.name} <span class="small dim">${SECT[C.sect].name}</span></b><div class="bar" id="hpB"><i></i><span></span></div><div class="bar" id="mpB"><i></i><span></span></div><div id="buffs"></div></div></div>
  <div class="H" id="tgt"><div id="tgtN"></div><div class="bar" style="height:10px"><i id="tgtB"></i></div></div>
  <div class="H panel" id="info" style="right:8px;top:8px;padding:8px 12px;min-width:170px;font-size:13px"></div>
  <div class="H" id="log"></div><div class="H" id="joy"><i></i></div>
  <div class="H" id="pots"><button id="hpP">🧪<small id="hpN">0</small></button><button id="mpP">💧<small id="mpN">0</small></button><a class="btn" id="exitB" href="${o.exit || "gameplay.html"}" style="width:52px;height:46px;padding:0;font-size:12px">Thoát</a></div>
  <button class="H" id="autoB">⚔ Tự đánh</button>
  <div class="H" id="skills"><div class="sk" id="atk">Đánh</div><div class="sk" id="s0"></div><div class="sk" id="s1"></div><div class="sk" id="s2"></div><div class="sk" id="s3"></div></div><div class="H" id="skills2" style="right:10px;bottom:228px;display:flex;gap:5px"><div class="sk" id="s4" style="position:relative;width:44px;height:44px;font-size:8px"></div><div class="sk" id="s5" style="position:relative;width:44px;height:44px;font-size:8px"></div><div class="sk" id="s6" style="position:relative;width:44px;height:44px;font-size:8px"></div><div class="sk" id="s7" style="position:relative;width:44px;height:44px;font-size:8px"></div><div class="sk" id="s8" style="position:relative;width:44px;height:44px;font-size:8px"></div></div>`);
  for (let i = 0; i < 9; i++) { const k = skillInfo(C.sect, i, S.skills[i]), el = $("s" + i); el.style.background = `radial-gradient(${V.main}, ${V.edge} 70%, #1a0c06)`;
    el.innerHTML = `${k.name}<span class="lv">${C.lv < k.unlock ? "Cấp " + k.unlock : "Lv" + S.skills[i]}</span><div class="cd"></div>`; el.classList.toggle("lock", C.lv < k.unlock); }
  w.joystick($("joy"));
  const press = (el, fn) => el.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); fn(); });
  const use = (i) => { const k = skillInfo(C.sect, i, S.skills[i]); if (C.lv < k.unlock) return toast(`Đạt cấp ${k.unlock} để mở`); w.order("skill", i); };
  press($("atk"), () => w.order("attack")); for (let i = 0; i < 9; i++) press($("s" + i), () => use(i));
  w.on("castResult", (i, r) => { const m = { mp: "Không đủ nội lực", notarget: "Không có mục tiêu" }[r]; if (m) toast(m); });
  w.on("tapGround", (p) => w.goTo(p.x, p.z)); w.on("tapActor", () => w.order("attack"));
  let potCd = 0; const pot = (id) => { if (P.dead || potCd > 0) return; if (!useItem(id)) return toast(`Hết ${ITEMS[id].name}`); potCd = 2;
    if (ITEMS[id].heal) w.heal(P, P.maxHp * ITEMS[id].heal); else P.mp = Math.min(P.maxMp, P.mp + P.maxMp * ITEMS[id].mana); };
  $("hpP").onclick = () => pot("hp1"); $("mpP").onclick = () => pot("mp1");
  const setAuto = (v) => { w.auto = v; $("autoB").classList.toggle("on", v); }; setAuto(!!S.settings.auto); $("autoB").onclick = () => { S.settings.auto = !w.auto; setAuto(S.settings.auto); save(); };
  w.on("key", (k) => { if (k === " " || k === "j") w.order("attack"); if ("1234".includes(k) && k.length === 1) use(+k - 1); if (k === "q") pot("hp1"); if (k === "e") pot("mp1"); });
  let acc = 0;
  w.on("tick", (dt) => { potCd -= dt; acc += dt; S.onlineMin += dt / 60;
    if (w.auto && !P.dead && potCd <= 0) { if (P.hp < P.maxHp * 0.45 && count("hp1")) pot("hp1"); else if (P.mp < P.maxMp * 0.2 && count("mp1")) pot("mp1"); }
    if (acc < 0.1) return; acc = 0;
    $("hpB").firstElementChild.style.width = (P.hp / P.maxHp * 100) + "%"; $("hpB").lastElementChild.textContent = `${fmt(P.hp)} / ${fmt(P.maxHp)}`;
    $("mpB").firstElementChild.style.width = (P.mp / P.maxMp * 100) + "%"; $("mpB").lastElementChild.textContent = `${fmt(P.mp)} / ${fmt(P.maxMp)}`;
    $("buffs").innerHTML = Object.entries(P.buffs).map(([k, b]) => `<span>${k} ${b.t.toFixed(0)}s</span>`).join("") + Object.entries(P.debuffs).map(([k, b]) => `<span style="border-color:#c33">${k} ${b.t.toFixed(0)}s</span>`).join("");
    $("hpN").textContent = count("hp1"); $("mpN").textContent = count("mp1");
    for (let i = 0; i < 9; i++) { const k = skillInfo(C.sect, i, S.skills[i]), el = $("s" + i), cd = P.cd["s" + i] || 0, c = el.querySelector(".cd"); c.style.setProperty("--p", (cd / k.cd * 100) + "%"); c.textContent = cd > 0 ? Math.ceil(cd) : ""; el.classList.toggle("nomp", P.mp < k.mp); }
    const t = w.target; if (t && !t.dead) { $("tgt").style.display = "block"; $("tgtN").innerHTML = `${t.name} <span class="small dim">Cấp ${t.lv}</span> · ${fmt(t.hp)}/${fmt(t.maxHp)}`; $("tgtB").style.width = (t.hp / t.maxHp * 100) + "%"; } else $("tgt").style.display = "none";
  });
  return {
    info: (h) => ($("info").innerHTML = h),
    log: (h) => { const d = document.createElement("div"); d.innerHTML = h; $("log").appendChild(d); while ($("log").children.length > 5) $("log").firstChild.remove(); },
    setAuto
  };
}
export function result(title, html, buttons) {
  const m = document.createElement("div"); m.className = "modal"; m.style.zIndex = 200;
  m.innerHTML = `<div class="panel" style="text-align:center"><div class="title" style="font-size:30px">${title}</div><div style="margin:10px 0">${html}</div><div class="row" style="justify-content:center">${buttons.map(([l, h, c = ""]) => `<a class="btn ${c}" href="${h}">${l}</a>`).join("")}</div></div>`;
  document.body.appendChild(m);
}
