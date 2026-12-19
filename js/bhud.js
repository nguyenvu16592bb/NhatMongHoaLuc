// HUD trận đấu kiểu video: thanh KHÍ THẾ + tên đội + tổng máu 2 bên, huy hiệu ÁP CHẾ, nút tốc độ X1 tròn, chân dung tròn để tung tuyệt kỹ, tối màn khi tung chiêu.
import { SECT as VS } from "./vfx/vl-vfx.js";
import { toast } from "./ui.js";
import { Audio } from "./audio.js";
import { HERO, SKILL_KIT, skillInfo, TITLES, SECT_BUFF2 } from "./data.js";
import { tierOf } from "./combo.js";
export function mountBattleHUD(S, o = {}) {
  if (!document.getElementById("bt")) (document.getElementById("app") || document.body).insertAdjacentHTML("beforeend", `<div id="dim"></div><div id="bt"><div id="bTime"></div><div id="bBtns"><button id="autoB">Tự động</button><button id="skipB" class="ghost">Bỏ qua</button></div>
    <div id="por"></div><div id="skBar"></div><button id="spdB">X1</button><div id="bLog"></div>
    <div id="bar2"><div class="side l"><div class="kt">KHÍ THẾ <span class="kb"><i id="ktA"></i></span></div><div class="tn" id="tnA"></div><div class="thp"><i id="hpA"></i></div></div>
      <div id="apche">ÁP<br>CHẾ</div>
      <div class="side r"><div class="kt"><span class="kb"><i id="ktB" style="margin-left:auto"></i></span> KHÍ THẾ</div><div class="tn" id="tnB"></div><div class="thp"><i id="hpB"></i></div></div></div></div><div id="skName"></div><div id="comboN"></div><div id="jointB"></div><div id="bossBar2"><div class="nm"></div><div class="hb"><i></i><b style="left:50%"></b><b style="left:30%"></b></div></div><div id="bossIn"></div><div id="insp"></div>`);
  if (!document.getElementById("bhud2css")) document.head.insertAdjacentHTML("beforeend", `<style id="bhud2css">
#comboN{position:absolute;right:8px;top:30%;max-width:52vw;z-index:46;text-align:right;pointer-events:none;display:none;font:900 italic 38px "Noto Serif",serif;color:#ffe14a;-webkit-text-stroke:1px #7a2a00;text-shadow:0 0 10px #ff8a00,0 3px 0 #5a1a00}
#skBar{position:fixed;left:50%;transform:translateX(-50%);bottom:178px;z-index:46;display:flex;gap:4px;max-width:98vw;flex-wrap:wrap;justify-content:center}
#skBar button{position:relative;width:36px;height:36px;border-radius:50%;border:2px solid #c8a05a;background:radial-gradient(#5a3a8a,#241040);color:#fff;font:900 13px sans-serif;cursor:pointer;padding:0}
#skBar button small{display:block;font-size:7px;font-weight:700;line-height:1}
#skBar button.hint{border-color:#ffe14a;box-shadow:0 0 14px #ffe14a,0 0 4px #fff}
#skBar button.cd{opacity:.45}#skBar button .cdt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:12px;color:#ffe14a;text-shadow:0 1px 2px #000}
#comboN .cbar{display:block;height:5px;background:#0008;border:1px solid #ffe14a;border-radius:3px;margin-top:3px;overflow:hidden}#comboN .cbar i{display:block;height:100%;background:linear-gradient(90deg,#ff8a00,#ffe14a)}
#comboN small{display:block;font:900 italic 15px "Noto Serif",serif;color:#fff;-webkit-text-stroke:0;text-shadow:0 0 6px #ff5a00,0 2px 0 #000}#comboN.pop{animation:cpop .18s}@keyframes cpop{from{transform:scale(1.5)}}
#jointB{position:absolute;left:0;right:0;top:22%;z-index:47;display:none;text-align:center;pointer-events:none;padding:8px 0;background:linear-gradient(90deg,transparent,#000b 15%,#000b 85%,transparent)}
#jointB .t{font:900 italic 16px "Noto Serif",serif;color:#ffd23a;letter-spacing:3px}#jointB .n{font:900 italic 32px "Noto Serif",serif;color:#fff2c0;text-shadow:0 0 12px #ffb000,0 3px 0 #6a2a00}#jointB .p{font:700 12px sans-serif;color:#fff}
#bossBar2{position:absolute;left:12%;right:12%;top:104px;z-index:44;display:none;text-align:center;pointer-events:none}#bossBar2 .nm{font:900 italic 14px "Noto Serif",serif;color:#ffd0c0;text-shadow:0 1px 3px #000}
#bossBar2 .hb{position:relative;height:12px;background:#1a0a0a;border:2px solid #c8902a;border-radius:3px;overflow:hidden}#bossBar2 .hb i{position:absolute;inset:0 auto 0 0;background:linear-gradient(#ff6a4a,#a80a0a);transition:width .2s}#bossBar2 .hb b{position:absolute;top:0;bottom:0;width:2px;background:#ffe14a}
#bossBar2.rage .hb i{background:linear-gradient(#ff2a2a,#5a0000);animation:rg .4s infinite alternate}@keyframes rg{to{filter:brightness(1.6)}}
#bt.hasBoss #bLog{top:136px}
#insp{position:absolute;left:4px;top:4px;z-index:49;display:none;width:62%;padding:5px 7px;background:linear-gradient(90deg,#000c,#0008 80%,transparent);color:#fff;font:700 11px sans-serif;border-radius:4px;pointer-events:none}
#insp .nm{font:900 italic 14px "Noto Serif",serif;color:#ffe9a0}#insp .bar{position:relative;height:13px;margin:2px 0;border:1px solid #fff6;border-radius:2px;background:#222;overflow:hidden;width:62%}
#insp .bar i{position:absolute;inset:0 auto 0 0}#insp .bar span{position:relative;font:700 10px/13px sans-serif;padding-left:4px;text-shadow:0 1px 1px #000}
#insp .hp i{background:linear-gradient(#5ad85a,#1a8a2a)}#insp .hp.en i{background:linear-gradient(#ff6a4a,#a81a0a)}#insp .mp i{background:linear-gradient(#5ab8ff,#1a5ab0)}
#insp .st{display:grid;grid-template-columns:repeat(3,auto);gap:1px 10px;margin-top:3px;font-size:11px}#insp .ic{display:flex;gap:3px;margin-top:3px}#insp .ic b{font-size:15px;filter:drop-shadow(0 0 2px #000)}
#bossIn{position:absolute;inset:0;z-index:48;display:none;align-items:center;justify-content:center;flex-direction:column;pointer-events:none;background:radial-gradient(transparent 30%,#300a 80%)}
#bossIn .w{font:900 18px sans-serif;color:#ff3a3a;letter-spacing:10px;text-shadow:0 0 8px #f00}#bossIn .n{font:900 italic 36px "Noto Serif",serif;color:#fff;text-shadow:0 0 14px #ff2a00,0 3px 0 #3a0000}
</style>`);
  const $ = (id) => document.getElementById(id);
  let battle = null, names = { A: "", B: "" };
  const sum = (side, k) => battle.units.filter((u) => u.side === side && !u.dead).reduce((a, u) => a + Math.max(0, u[k]), 0);
  const H = {
    show(v) { $("bt").style.display = v ? "block" : "none"; if (!v) { $("dim").classList.remove("on"); H.inspect(null); ["bossBar2", "comboN", "jointB"].forEach((k) => ($(k).style.display = "none")); } },
    bind(b, nA, nB) { battle = b; window.__battle = b; names = { A: nA, B: nB }; Audio.bgm("battle"); if (!b.w._sndHook) { b.w._sndHook = 1; let last = 0, lastDie = 0, lastHeal = 0;
      b.w.on("damage", (src, tgt, d, crit) => { const n = performance.now(); if (n - last > 90 || crit) { last = n; tgt.side === "A" ? Audio.hurt() : Audio.mobHit(crit); } });
      b.w.on("dodge", () => Audio.dodge());
      b.w.on("death", (a) => { const n = performance.now(); if (a.side === "B" && n - lastDie > 280) { lastDie = n; Audio.mobDie(); } });
      b.w.on("heal", (a) => { const n = performance.now(); if (n - lastHeal > 550) { lastHeal = n; a.side === "B" ? Audio.mobHeal() : Audio.heal(); } }); } if (!b.w._inspHook) { b.w._inspHook = 1; b.w.on("tapActor", (a) => H.inspect(a)); b.w.on("tapGround", () => H.inspect(null)); } H.inspect(null); b.o.onLog = H.log; b.o.onUpdate = () => { H.por(); H.bossHp(); }; b.o.onCombo = H.combo; b.o.onJoint = H.joint; b.o.onChain = H.chain; b.o.onHints = () => H.skBar(); H.skBar(); clearInterval(H._skI); H._skI = setInterval(() => H.skBar(), 300); b.o.onBoss = H.bossEv; $("bossBar2").style.display = "none"; $("bossBar2").classList.remove("rage"); $("bt").classList.remove("hasBoss"); $("comboN").style.display = "none"; b.o.onSkill = H.skill; b.o.onSectSkill = (sect, slot, sk) => Audio.skillSect(sect, slot, { lv: sk?.lv || 1 });
      b.o.onChainStep = (sect, step) => (step <= 1 ? Audio.chainOpen(sect) : Audio.chainStep(sect, step));
      b.o.onMount = () => Audio.mountCharge(); b.o.onDrain = () => Audio.drain(); b.o.onDim = (on) => $("dim").classList.toggle("on", on);
      b.o.onTime = (t) => { const r = Math.max(0, battle.limit - t); $("bTime").textContent = `${String(Math.floor(r / 60)).padStart(2, "0")}:${String(Math.floor(r % 60)).padStart(2, "0")}`; };
      b.auto = !!S.settings.auto; $("autoB").classList.toggle("on", b.auto); b.setSpeed(S.settings.speed || 1); $("spdB").textContent = "X" + (S.settings.speed || 1); $("bLog").innerHTML = ""; H.show(true); },
    inspect(a) { const el = $("insp"); clearInterval(H._it); if (!a || !battle?.units.includes(a)) { el.style.display = "none"; return; } el.style.display = "block";
      const upd = () => { if (a.dead) { el.style.display = "none"; clearInterval(H._it); return; } const B = Object.keys(a.buffs || {}).filter((k) => a.buffs[k] && (a.buffs[k].t ?? 1) > 0);
        const IC = { b_atk: "Công+", b_def: "Thủ+", vodich: "Vô địch", tangtoc: "Tốc+", poison: "Độc", doc: "Độc", stun: "Choáng", phandon: "Phản đòn" };
        el.innerHTML = `<div class="nm">${a.name} <span style="font-size:11px;color:#cfe">Lv ${a.data?.lv ?? a.lv ?? ""}</span></div>
          <div class="bar hp ${a.side === "B" ? "en" : ""}"><i style="width:${a.hp / a.maxHp * 100}%"></i><span>${Math.round(a.hp).toLocaleString("vi-VN")}/${Math.round(a.maxHp).toLocaleString("vi-VN")}</span></div>
          <div class="bar mp"><i style="width:${a.rage}%"></i><span>Nộ ${Math.round(a.rage)}/100</span></div>
          <div class="st"><span>Công ${Math.round(a.stat ? a.stat("atk") : a.atk)}</span><span>Bạo ${((a.stat ? a.stat("crit") : a.crit) * 100).toFixed(0)}%</span><span>Tốc ${(a.spd / 100).toFixed(2)}</span><span>Thủ ${Math.round(a.stat ? a.stat("def") : a.def)}</span><span>Né ${(a.dodge * 100).toFixed(0)}%</span><span>Hút ${(a.lifesteal * 100).toFixed(0)}%</span></div>
          <div class="ic"><span style="font-size:10px;color:#e8c8ff">${a.skill?.name || ""}</span>${B.map((k) => `<b title="${k}">${IC[k] || k}</b>`).join("")}${a.stun > 0 ? "<b>Choáng</b>" : ""}</div>`; };
      upd(); H._it = setInterval(upd, 250); setTimeout(() => { if (H._insp === a) { el.style.display = "none"; clearInterval(H._it); } }, 8000); H._insp = a; },
    combo(n, b) { const el = $("comboN"); if (n < 3) { el.style.display = "none"; return; } const tr = tierOf(n); if (tr && tr.n === n) Audio.comboTier(n);
      el.style.display = "block";
      el.innerHTML = `x${n}<small>${tr ? tr.title : "LIÊN KÍCH"} · +${Math.round((tr ? tr.bonus : Math.min(0.04, n * 0.004)) * 100)}% sát thương</small><small style="font-size:11px">Chuỗi ${Math.round(b?.comboDmg || 0).toLocaleString("vi-VN")} sát thương</small><span class="cbar"><i style="width:${Math.max(0, Math.min(100, (b?.comboT || 0) / 2.4 * 100))}%"></i></span>`;
      el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); },
    chain(title, name, sub, meta) { // v1.5 SE đúng loại sự kiện; mốc combo đã phát ở H.combo, tránh trùng
      if (!meta) Audio.react();
      else if (meta.type === "chain") Audio.chainBurst(meta.sect, meta.len, meta.ult);
      else if (meta.type === "react") Audio.react(meta.id);
      else if (meta.type === "joint") Audio.joint(meta.kind); const el = $("jointB"); el.innerHTML = `<div class="t">${title}</div><div class="n">${name}</div><div class="p">${sub || ""}</div>`; el.style.display = "block";
      el.animate([{ opacity: 0, transform: "scaleY(0.2)" }, { opacity: 1, transform: "scaleY(1)", offset: 0.12 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 1600 / battle.w.engine.time.timeScale }).onfinish = () => (el.style.display = "none"); },
    skBar() { const bar = $("skBar"); if (!bar || !battle) return; const sect = S.char.sect, lv = S.char.lv;
      const slots = SKILL_KIT.filter((k) => lv >= k.unlock), key = sect + ":" + slots.map((k) => k.slot).join(",");
      if (bar.dataset.key !== key) { bar.dataset.key = key;
        bar.innerHTML = slots.map((k) => { const info = skillInfo(sect, k.slot, S.skills?.[k.slot] || 1);
          return `<button data-slot="${k.slot}" title="${info.name}">${k.slot + 1}<small>${info.baseName.slice(0, 7)}</small><span class="cdt"></span></button>`; }).join("")
          + `<button data-sectbuff="1" title="${SECT_BUFF2[sect]?.name || "Buff phái"} Lv${S.sectBuffLv || 1}">🛡️<small>Buff phái</small><span class="cdt"></span></button>`;
        const sbBtn = bar.querySelector("[data-sectbuff]");
        if (sbBtn) sbBtn.onpointerdown = () => { if ((battle.sectBuffCd || 0) > 0) return toast("Buff phái đang hồi " + Math.ceil(battle.sectBuffCd) + "s");
          if (!battle.castSectBuff(true)) toast("Chưa tung được buff phái"); H.skBar(); };
        bar.querySelectorAll("button[data-slot]").forEach((btn) => (btn.onpointerdown = () => { const slot = +btn.dataset.slot;
          if ((battle.skillCd?.[slot] || 0) > 0) return toast("Chiêu đang hồi");
          battle.auto = false; $("autoB").classList.remove("on"); S.settings.auto = false;
          if (!battle.castSectSkill(slot, true)) toast("Chưa tung được chiêu"); H.skBar(); })); }
      bar.querySelectorAll("button[data-sectbuff]").forEach((btn) => { const cd = battle.sectBuffCd || 0;
        btn.classList.toggle("cd", cd > 0); btn.querySelector(".cdt").textContent = cd > 0 ? Math.ceil(cd) : ""; });
      bar.querySelectorAll("button[data-slot]").forEach((btn) => { const slot = +btn.dataset.slot, cd = battle.skillCd?.[slot] || 0;
        btn.classList.toggle("cd", cd > 0); btn.classList.toggle("hint", !!battle.hints?.includes(slot));
        btn.querySelector(".cdt").textContent = cd > 0 ? Math.ceil(cd) : ""; }); },
    joint(u, p, name) { Audio.joint("fate"); const el = $("jointB"); el.innerHTML = `<div class="t">HỢP KÍCH</div><div class="n">${name}</div><div class="p">${u.name} ✦ ${p.name}</div>`; el.style.display = "block";
      el.animate([{ opacity: 0, transform: "scaleY(0.2)" }, { opacity: 1, transform: "scaleY(1)", offset: 0.12 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 1800 / battle.w.engine.time.timeScale }).onfinish = () => (el.style.display = "none"); },
    bossHp() { const b = battle?.boss; if (!b) return; document.querySelector("#bossBar2 .hb i").style.width = Math.max(0, b.hp / b.maxHp * 100) + "%"; },
    bossEv(b, ev) { const bar = $("bossBar2");
      if (ev === "intro") { Audio.bgm("boss"); Audio.boss(); bar.style.display = "block"; $("bt").classList.add("hasBoss"); bar.querySelector(".nm").textContent = `BOSS · ${b.name} · Cấp ${b.data.lv}`; H.bossHp(); const el = $("bossIn"); el.innerHTML = `<div class="w">⚠ BOSS ⚠</div><div class="n">${b.name}</div>`; el.style.display = "flex";
        el.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], { duration: 2000 }).onfinish = () => (el.style.display = "none"); }
      if (ev === "warn" || ev === "cast" || ev === "summon") Audio.bossWarn();
      if (ev === "rage") { Audio.rage(); bar.classList.add("rage"); bar.querySelector(".nm").textContent = `BOSS · ${b.name} · CUỒNG NỘ`; }
      if (ev === "dead") setTimeout(() => (bar.style.display = "none"), 800); },
    log(h) { const d = document.createElement("div"); d.innerHTML = h; $("bLog").appendChild(d); while ($("bLog").children.length > 4) $("bLog").firstChild.remove(); },
    skill(u, sk) { // v1.5: thần thú / tuyệt kỹ đệ tử theo phái+phẩm / địch dùng chất âm phái của nó
      if (sk.pet) Audio.petSkill(sk.pet);
      else if (u.data?.sect) Audio.heroUlt(u.data.sect, u.data.q ?? 0, sk.lv || 1);
      else if (u.vs && Audio.sectSE[u.vs]) Audio.skillSect(u.vs, 3, { vel: 0.85 });
      else Audio.skill();
      if (u.side !== "A" && !u.boss) return; const el = $("skName"); el.innerHTML = `${sk.name}<small>${u.name}</small>`; el.style.display = "block"; const SC = { thieulam: "#ffb21a", ngami: "#ff6ad0", caibang: "#3ad84a", magiao: "#ff4a3a", ngudoc: "#2ae8b0", tieudao: "#c46cff" }, c = SC[u.vfx] || SC[u.sect] || "#c46cff"; el.style.color = c; el.style.textShadow = `0 0 14px ${c},0 0 28px ${c},0 3px 0 #000`;
      el.animate([{ opacity: 0, transform: "translate(-50%,-50%) scale(1.8)" }, { opacity: 1, transform: "translate(-50%,-50%) scale(1)", offset: 0.15 }, { opacity: 1, offset: 0.75 }, { opacity: 0, transform: "translate(-50%,-60%) scale(1)" }], { duration: 1500 / battle.w.engine.time.timeScale }).onfinish = () => (el.style.display = "none"); },
    por() {
      if (!battle?.units.length) return;
      const ap = sum("A", "hp"), am = sum("A", "maxHp"), bp = sum("B", "hp"), bm = sum("B", "maxHp");
      $("hpA").style.width = (ap / am * 100) + "%"; $("hpB").style.width = (bp / bm * 100) + "%";
      $("ktA").style.width = battle.kt.A + "%"; $("ktB").style.width = battle.kt.B + "%";
      const _tts = (S.titles || [S.title]).filter(Boolean).map((id) => TITLES.find((t) => t.id === id)).filter(Boolean);
      const _tt = _tts[0] || null;
      const rsv = battle.reserveLeft ? battle.reserveLeft("A") : 0, rsvB = battle.reserveLeft ? battle.reserveLeft("B") : 0;
      $("tnA").innerHTML = `${_tts.length ? `<span style="font-size:10px">${_tts.map((t) => `<span style="color:${t.color};font-weight:800">「${t.name}」</span>`).join("")}</span><br>` : ""}${names.A}${rsv ? ` <small style="color:#7affd4">🔄 dự bị ${rsv}</small>` : ""}<small>${Math.round(ap).toLocaleString("vi-VN")}</small>`; $("tnB").innerHTML = `<small>${Math.round(bp).toLocaleString("vi-VN")}</small>${names.B}${rsvB ? ` <small style="color:#ffb03a">🔄 dự bị ${rsvB}</small>` : ""}`;
      $("apche").style.visibility = ap / am > bp / bm + 0.15 ? "visible" : "hidden";
      const A = battle.units.filter((u) => u.side === "A" && !u.dead); // người chết được dự bị thay, chân dung hiện người đang trên sân
      $("por").innerHTML = A.map((u) => { const i = battle.units.indexOf(u), V = VS[u.vs]?.colors || VS.vodang.colors, C = 2 * Math.PI * 24;
        return `<div class="pt ${u.dead ? "dead" : ""} ${u.rage >= 100 && !u.dead ? "full" : ""} ${u.queued ? "q" : ""}" data-i="${i}" style="background:radial-gradient(${V.main},${V.edge})" title="${u.name}">
          <svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" fill="none" stroke="#000a" stroke-width="3"/><circle cx="26" cy="26" r="24" fill="none" stroke="#ffc23a" stroke-width="3" stroke-dasharray="${C * u.rage / 100} ${C}"/></svg>${u.name.split(" ").slice(-1)[0].slice(0, 3)}</div>`; }).join("");
      if (rsv) $("por").insertAdjacentHTML("beforeend", `<div class="pt" title="Dự bị còn ${rsv} đệ tử, tự ra thay khi người trên sân chết" style="background:radial-gradient(#2a7a5a,#0a3a2a);font-size:11px">🔄×${rsv}</div>`);
      $("por").querySelectorAll(".pt[data-i]").forEach((p) => (p.onpointerdown = () => { const u = battle.units[+p.dataset.i]; if (u.dead) return; if (u.rage < 100) return toast("Chưa đủ nộ"); u.queued = true; H.por(); }));
    }
  };
  $("autoB").onclick = () => { battle.auto = !battle.auto; S.settings.auto = battle.auto; $("autoB").classList.toggle("on", battle.auto); };
  $("spdB").onclick = () => { const k = { 1: 2, 2: 3, 3: 1 }[S.settings.speed || 1]; S.settings.speed = k; battle.setSpeed(k); $("spdB").textContent = "X" + k; };
  $("skipB").onclick = () => { battle.auto = true; battle.setSpeed(8); };
  return H;
}
/** camera nhìn chéo từ trên xuống, đội ta ở dưới (giống video); tự lùi xa khi màn hình dọc */
export function battleCamera(w, mode) { const portrait = w.cv.clientHeight > w.cv.clientWidth;
  if (mode === "forest") { w.camFocus = { x: 0, z: -1.5, y: 0 }; Object.assign(w.view, { dist: portrait ? 19 : 15, pitch: 42, yaw: 0 }); w.sunFollow = false; w.cam.fieldOfView = portrait ? 44 : 40; return; } w.camFocus = { x: 0, z: portrait ? 0.8 : -1.2, y: 0 }; Object.assign(w.view, { dist: portrait ? 23 : 21, pitch: portrait ? 58 : 54, yaw: 0 }); w.sunFollow = false; w.cam.fieldOfView = portrait ? 46 : 40; }

/** màn kết quả kiểu video: dải mực cam "Đại Thắng"/"Thất Bại" + sao + bạc/kinh nghiệm + chân dung đệ tử + "Xem lại"/"Đồng ý" */
export function resultScreen({ win, stars = 0, silver = 0, exp = 0, heroes = [], extra = "" }) {
  win ? Audio.win() : Audio.lose(); setTimeout(() => Audio.bgm("city"), 2500);
  return new Promise((res) => { const app = document.getElementById("app") || document.body, d = document.createElement("div"); d.className = "result" + (win ? "" : " lose");
    d.innerHTML = `<div class="ban"><h1>${win ? "Đại Thắng" : "Thất Bại"}</h1><div><div class="stars" style="font-size:26px">${"★".repeat(stars)}<i>${"★".repeat(3 - stars)}</i></div>
      <div style="font:700 13px sans-serif;text-shadow:0 1px 2px #000">⚪ +${silver} &nbsp; ✨ +${exp}</div></div></div>
      <div class="heroes">${heroes.map((h) => `<div class="h"><div class="por" style="background-image:url(assets/portraits/${h.por || HERO[h.id]?.por || h.id}.png)"><span class="lv">${h.lv}</span></div><div class="small"><b style="color:#ffd66a">✨ +${h.exp}</b><br>${h.name}</div></div>`).join("")}</div>
      <div style="margin:0 12px;font-size:12px;color:#ffe9b0">${extra}</div>
      <div style="margin-top:auto;margin-bottom:14%;display:flex;justify-content:space-around"><button class="btn" data-v="again">Đánh lại</button><button class="btn" data-v="ok">Đồng ý</button></div>`;
    d.onclick = (e) => { const b = e.target.closest("button"); if (b) { d.remove(); res(b.dataset.v); } }; app.appendChild(d); });
}
