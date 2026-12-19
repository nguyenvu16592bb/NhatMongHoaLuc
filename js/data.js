// Dữ liệu tĩnh của Nhất Mộng Hoa Lục (prototype, tên cũ Mộng Võ Lâm). Mọi trang đều import file này.
export const GAME = { name: "Nhất Mộng Hoa Lục", publisher: "SohaGame (prototype)", version: "2.3.2" };

/* ---------------------------------------------------------------- MÁY CHỦ */
export const SERVERS = [
  { id: "s1", name: "S1 · Thiên Hạ Đệ Nhất", status: "Đông", tag: "hot" },
  { id: "s2", name: "S2 · Tuyệt Đỉnh Võ Công", status: "Tốt", tag: "" },
  { id: "s3", name: "S3 · Hoa Sơn Luận Kiếm", status: "Tốt", tag: "" },
  { id: "s4", name: "S4 · Mộng Giang Hồ", status: "Mới", tag: "new" }
];

/* ---------------------------------------------------------------- 12 MÔN PHÁI
   range: tầm đánh thường (m). base: chỉ số cấp 1. grow: tăng mỗi cấp.
   skills: [đánh đơn, diện rộng, buff, tuyệt kỹ]  — VFX lấy từ bộ vl-vfx cùng id phái. */
const S = (id, name, he, role, desc, range, base, grow, skills) => ({ id, name, he, role, desc, range, base, grow, skills });
const B = (hp, mp, atk, def, crit) => ({ hp, mp, atk, def, crit });
export const SECTS = [
  S("thieulam", "Thiếu Lâm", "Kim", "Cận chiến · Chống chịu", "Phật môn chính tông, thân như kim cương, giữ tuyến đầu.", 2.6, B(620, 120, 46, 30, 0.05), B(70, 10, 5.5, 4, 0),
    ["Kim Cang Chưởng", "La Hán Trận", "Kim Chung Tráo", "Như Lai Thiên Diệp"]),
  S("thienvuong", "Thiên Vương", "Kim", "Cận chiến · Sát thương", "Thương pháp bá đạo, càng đánh càng hăng.", 2.8, B(560, 110, 54, 22, 0.08), B(62, 9, 6.5, 3, 0),
    ["Hồi Phong Lạc Nhạn", "Phá Thiên Trảm", "Thiên Vương Chiến Ý", "Thừa Long Quyết"]),
  S("duongmon", "Đường Môn", "Mộc", "Tầm xa · Ám khí", "Ám khí cơ quan, ra tay không để lại dấu vết.", 7, B(470, 140, 58, 16, 0.12), B(52, 11, 7, 2.2, 0),
    ["Truy Tâm Tiễn", "Bạo Vũ Lê Hoa", "Mê Ảnh Tung", "Loạn Hoàn Kích"]),
  S("ngudoc", "Ngũ Độc", "Mộc", "Tầm xa · Độc", "Cổ độc Miêu Cương, sát thương lan dần.", 6.5, B(480, 150, 55, 17, 0.08), B(54, 12, 6.8, 2.3, 0),
    ["Âm Phong Thực Cốt", "Bách Độc Xuyên Tâm", "Ngũ Độc Kỳ Kinh", "Thiên Cương Địa Sát"]),
  S("ngami", "Nga Mi", "Thủy", "Tầm xa · Trị liệu", "Phật kiếm thanh nhã, hồi máu mạnh nhất võ lâm.", 6.5, B(500, 170, 48, 19, 0.06), B(56, 14, 5.8, 2.6, 0),
    ["Phiêu Tuyết Xuyên Vân", "Phong Sương Toái Ảnh", "Mộng Điệp", "Tam Nga Tề Tuyết"]),
  S("thuyyen", "Thúy Yên", "Thủy", "Tầm xa · Băng", "Song đao như tuyết, làm chậm kẻ địch.", 6, B(490, 160, 53, 18, 0.1), B(55, 13, 6.5, 2.4, 0),
    ["Phù Vân Tán Tuyết", "Băng Tung Vô Ảnh", "Băng Tâm Quyết", "Bích Hải Triều Sinh"]),
  S("caibang", "Cái Bang", "Hỏa", "Cận chiến · Chưởng", "Đệ nhất bang, Giáng Long Thập Bát Chưởng.", 2.8, B(580, 120, 52, 25, 0.07), B(66, 9, 6.2, 3.4, 0),
    ["Giáng Long Chưởng", "Đả Cẩu Trận", "Túy Điệp Cuồng Vũ", "Phi Long Tại Thiên"]),
  S("thiennhan", "Thiên Nhẫn", "Hỏa", "Cận chiến · Bạo kích", "Ma công Kim quốc, đổi máu lấy sức mạnh.", 2.8, B(540, 130, 57, 20, 0.14), B(60, 10, 7, 2.8, 0),
    ["Liệt Hỏa Tình Thiên", "Thiên Ma Giải Thể", "Ma Âm Phệ Phách", "Vân Long Kích"]),
  S("vodang", "Võ Đang", "Thổ", "Tầm xa · Kiếm khí", "Thái cực kiếm ý, công thủ toàn diện.", 6.5, B(520, 150, 54, 21, 0.09), B(58, 12, 6.6, 2.9, 0),
    ["Thái Cực Kiếm", "Kiếm Phi Kinh Thiên", "Thái Cực Thần Công", "Thiên Địa Vô Cực"]),
  S("conlon", "Côn Lôn", "Thổ", "Tầm xa · Lôi", "Bùa chú gọi sấm, khống chế diện rộng.", 7, B(480, 160, 56, 18, 0.08), B(54, 13, 6.8, 2.4, 0),
    ["Cuồng Phong Sậu Điện", "Ngũ Lôi Chánh Pháp", "Thanh Phong Phù", "Ngạo Tuyết Tiêu Phong"]),
  S("minhgiao", "Minh Giáo", "Hỏa", "Tầm xa · Thánh hỏa", "Thánh hỏa thiêu đốt, sát thương theo thời gian.", 7, B(470, 150, 59, 16, 0.1), B(52, 12, 7.1, 2.2, 0),
    ["Thánh Hỏa Lệnh", "Càn Khôn Đại Na Di", "Thánh Hỏa Phần Tâm", "Đại Thánh Hỏa"]),
  S("doanthi", "Đoàn Thị", "Thủy", "Tầm xa · Chỉ pháp", "Nhất Dương Chỉ, Lục Mạch Thần Kiếm.", 7.5, B(490, 160, 55, 18, 0.11), B(55, 13, 6.8, 2.4, 0),
    ["Nhất Dương Chỉ", "Lục Mạch Thần Kiếm", "Đoàn Gia Tâm Pháp", "Kim Ngọc Mãn Đường"])
];
export const SECT = Object.fromEntries(SECTS.map((s) => [s.id, s]));

/* Khuôn 4 kỹ năng (giống nhau cho mọi phái, khác tên + VFX + trạng thái buff).
   mult: hệ số sát thương · cd: hồi chiêu (s) · mp: nội lực · unlock: cấp mở · anim: clip nhân vật */
export const SKILL_KIT = [
  { slot: 0, kind: "single", mult: 1.8, cd: 3, mp: 12, range: 8, unlock: 1, anim: "AttackDownward", animSpeed: 1.9, hitAt: 0.45, desc: "Đánh một mục tiêu, sát thương cao." },
  { slot: 1, kind: "aoe", mult: 1.25, cd: 8, mp: 28, range: 8, radius: 4.5, unlock: 3, anim: "AttackCombo2Ver3", animSpeed: 2.1, hitAt: 0.75, desc: "Sát thương diện rộng quanh mục tiêu." },
  { slot: 2, kind: "buff", cd: 22, mp: 30, dur: 10, unlock: 6, anim: null, desc: "Buff trạng thái môn phái trong 10 giây." },
  { slot: 3, kind: "ult", mult: 3.6, cd: 25, mp: 55, range: 8, radius: 3.5, unlock: 10, anim: "AttackComboVer2", animSpeed: 2.4, hitAt: 0.9, desc: "Tuyệt kỹ: vận công rồi bộc phát, sát thương cực lớn." },
  { slot: 4, kind: "stun", mult: 1.7, cd: 14, mp: 35, range: 8, unlock: 20, anim: "AttackDownward", animSpeed: 2.0, hitAt: 0.5, desc: "Khống chế: sát thương + choáng/trúng debuff phái 2 giây." },
  { slot: 5, kind: "heal", mult: 0, cd: 20, mp: 40, range: 8, unlock: 50, anim: null, desc: "Hồi máu 25% + giải khống chế/debuff, hồi nội lực." },
  { slot: 6, kind: "guard", mult: 0, cd: 26, mp: 45, range: 8, dur: 10, unlock: 100, anim: null, desc: "Hộ vệ: khiên + buff môn phái 10 giây, miễn khống chế ngắn." },
  { slot: 7, kind: "aoe", mult: 2.1, cd: 30, mp: 60, range: 8, radius: 5.5, unlock: 150, anim: "AttackCombo2Ver3", animSpeed: 2.2, hitAt: 0.75, desc: "Hợp kích môn phái: sát thương diện rộng lớn + debuff phái." },
  { slot: 8, kind: "ult", mult: 4.4, cd: 45, mp: 80, range: 8, radius: 4.5, unlock: 200, anim: "AttackComboVer2", animSpeed: 2.6, hitAt: 0.9, desc: "Tuyệt kỹ tối thượng cấp 200: bộc phát cực lớn, hồi chiêu dài." }
];
// trạng thái buff của từng phái (id khớp STATES trong vl-vfx) và tác dụng
export const SECT_BUFF = {
  thieulam: { state: "tangthu", def: 0.6 }, thienvuong: { state: "tangcong", atk: 0.35 }, duongmon: { state: "tangtoc", spd: 0.4, crit: 0.1 },
  ngudoc: { state: "khangtinh", def: 0.3, atk: 0.15 }, ngami: { state: "hoimau", heal: 0.35 }, thuyyen: { state: "hoinoi", mpRegen: 8, atk: 0.15 },
  caibang: { state: "phandon", reflect: 0.3, def: 0.2 }, thiennhan: { state: "tangcong", atk: 0.45 }, vodang: { state: "vodich", invuln: 3, atk: 0.15 },
  conlon: { state: "khangtinh", def: 0.3, atk: 0.15 }, minhgiao: { state: "tangcong", atk: 0.35 }, doanthi: { state: "hoimau", heal: 0.25, atk: 0.1 }
};
// debuff mà đòn đánh của phái gây ra (tuyệt kỹ / diện rộng)
export const SECT_DEBUFF = { ngudoc: "trungdoc", minhgiao: "bong", thiennhan: "bong", thuyyen: "lamcham", conlon: "choang", thieulam: "choang", doanthi: null,
  duongmon: "trungdoc", ngami: "lamcham", thienvuong: null, caibang: "choang", vodang: "lamcham" };

/* v1.7: ngũ hành chiêu theo phái + tiến hóa kỹ năng mốc cấp kỹ năng 50/100/150/200.
   Mọi phái đều có he (Kim/Mộc/Thủy/Hỏa/Thổ) trong SECTS; khắc +15%, bị khắc -10% sát thương thật (world.damage). */
export const HE_LIST = ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"];
export const HE_ICON = { "Kim": "⚔️", "Mộc": "🌿", "Thủy": "💧", "Hỏa": "🔥", "Thổ": "⛰️" };
export const HE_COLOR = { "Kim": "#e8c84a", "Mộc": "#3ad84a", "Thủy": "#3ab0ff", "Hỏa": "#ff5a3a", "Thổ": "#c88a4a" };
export const HE_KHAC = { "Kim": "Mộc", "Mộc": "Thổ", "Thổ": "Thủy", "Thủy": "Hỏa", "Hỏa": "Kim" };
export const heMul = (a, b) => (!a || !b ? 1 : HE_KHAC[a] === b ? 1.15 : HE_KHAC[b] === a ? 0.9 : 1);
export const sectHe = (sectId) => SECT[sectId]?.he || null;
/** tiến hóa theo loại chiêu: mỗi mốc thêm hiệu ứng phụ THẬT (áp ở battle.castSectSkill + world.cast) */
export const SKILL_EVO = {
  single: [[50, "Phá Phong", "Đánh lan thêm 1 mục tiêu phụ (50% sát thương)", { extra: 1 }],
    [100, "Định Huyệt", "Mục tiêu chính choáng 1 giây (boss 0,4 giây)", { stun: 1 }],
    [150, "Hấp Huyết", "Hút máu 15% sát thương gây ra", { lifesteal: 0.15 }],
    [200, "Vô Song", "Uy lực chiêu +20%", { mul: 1.2 }]],
  aoe: [[50, "Khoách Tán", "Bán kính diện rộng +1,2 m", { radius: 1.2 }],
    [100, "Thực Cốt", "Địch trúng chiêu chịu độc 3 giây", { dot: 3 }],
    [150, "Liên Hoàn", "Nổ đợt hai 50% sát thương", { wave: 0.5 }],
    [200, "Thiên La", "Uy lực chiêu +20%, bán kính +0,8 m", { mul: 1.2, radius: 0.8 }]],
  buff: [[50, "Dưỡng Khí", "Hồi 8% sinh lực khi kích hoạt", { heal: 0.08 }],
    [100, "Kim Cương", "Thêm khiên hấp thụ 10% sinh lực tối đa", { shield: 0.1 }],
    [150, "Tụ Khí", "Đội +20 nộ (trận đội) / hồi nội lực (thế giới mở)", { rage: 20 }],
    [200, "Thần Hộ", "Thời gian buff +5 giây, hồi thêm 7% sinh lực", { dur: 5, heal: 0.07 }]],
  ult: [[50, "Bạo Liệt", "Bán kính +1 m", { radius: 1 }],
    [100, "Chấn Hồn", "Địch trong vùng choáng 1 giây (boss 0,4 giây)", { stun: 1 }],
    [150, "Diệt Thế", "Nổ đợt hai 60% sát thương", { wave: 0.6 }],
    [200, "Hóa Cảnh", "Uy lực chiêu +20%", { mul: 1.2 }]],
  stun: [[50, "Khóa Mạch", "Choáng thêm 1 giây", { stun: 1 }],
    [100, "Lan Tỏa", "Lan sang 1 mục tiêu phụ (60% sát thương + choáng 1 giây)", { extra: 1 }],
    [150, "Thực Tâm", "Mục tiêu chịu độc 4 giây", { dot: 4 }],
    [200, "Tuyệt Khóa", "Uy lực +20%, hút máu 10% sát thương", { mul: 1.2, lifesteal: 0.1 }]],
  heal: [[50, "Hộ Tâm", "Người được hồi nhận khiên 8% sinh lực tối đa", { shield: 0.08 }],
    [100, "Tụ Khí", "Đội +20 nộ (trận đội) / hồi nội lực (thế giới mở)", { rage: 20 }],
    [150, "Sinh Sinh", "Hồi thêm 10% sinh lực", { heal: 0.1 }],
    [200, "Hồi Xuân", "Đội tăng Công 15% trong 8 giây", { atkBuff: 0.15 }]],
  guard: [[50, "Thiết Bích", "Khiên hấp thụ 12% sinh lực tối đa", { shield: 0.12 }],
    [100, "Phản Chấn", "Phản đòn 15% sát thương nhận trong thời gian hộ vệ", { reflect: 0.15 }],
    [150, "Tụ Khí", "Đội +20 nộ (trận đội) / hồi nội lực (thế giới mở)", { rage: 20 }],
    [200, "Bất Hoại", "Thời gian +5 giây, hồi thêm 8% sinh lực", { dur: 5, heal: 0.08 }]]
};
export const skillEvoAt = (kind, lv) => (SKILL_EVO[kind] || []).filter(([need]) => lv >= need)
  .map(([need, name, desc, fx]) => ({ need, name, desc, fx }));
export const skillEvoFx = (kind, lv) => { const o = {}; for (const e of skillEvoAt(kind, lv))
  for (const [k, v] of Object.entries(e.fx)) o[k] = k === "mul" ? (o[k] || 1) * v : (o[k] || 0) + v; return o; };

export function skillInfo(sectId, slot, lv = 1) {
  const k = SKILL_KIT[slot], s = SECT[sectId];
  const base = s.skills[slot] || k.kind, evo = skillEvoAt(k.kind, lv), fx = skillEvoFx(k.kind, lv);
  return { ...k, name: (lv >= 150 ? "Hóa Cảnh · " : lv >= 100 ? "Thần · " : lv >= 20 ? "Tuyệt · " : lv >= 10 ? "Chân · " : "") + base + (evo.length ? " · " + evo[evo.length - 1].name : ""),
    baseName: base, lv, rank: skRank(lv), he: s.he, heIcon: HE_ICON[s.he], evo, evoFx: fx,
    radius: (k.radius || 0) + (fx.radius || 0), dur: (k.dur || 0) + (fx.dur || 0),
    mult: k.mult ? +(k.mult * (1 + 0.12 * (Math.min(lv, 50) - 1) + 0.03 * Math.max(0, lv - 50)) * (fx.mul || 1)).toFixed(2) : 0, buff: SECT_BUFF[sectId] }; // v1.6 cấp 200; v1.7 tiến hóa 50/100/150/200 + hệ ngũ hành
}
/** v1.6: kỹ năng môn phái tới cấp 200 — từ cấp 50 cần thêm Tàn Trang theo phẩm (51–100 A, 101–150 S, 151–200 SS) */
export const skRank = (lv) => (lv > 150 ? 3 : lv > 100 ? 2 : lv > 50 ? 1 : 0);
export const skillUpCost = (lv) => ({ gold: Math.round(lv <= 50 ? 300 * lv * lv : 750000 + 9000 * Math.pow(lv - 50, 1.6)), book: lv >= 5 ? Math.min(40, Math.ceil(lv / 5)) : 0,
  page: lv >= 50 ? { id: "tantrang" + skRank(lv + 1), n: 1 + Math.floor(((lv - 50) % 50) / 10) } : null });
export const SKILL_MAX = 200;

/* ---------------------------------------------------------------- KINH NGHIỆM */
export const MAX_LV = 200;
export const expNeed = (lv) => Math.round(80 * Math.pow(lv, 1.75) + 40);

/* ---------------------------------------------------------------- VẬT PHẨM */
export const QUALITY = [ // v1.6: phẩm trang bị theo hạng B/A/S/SS (cùng màu với hạng đệ tử)
  { id: 0, name: "Thường", rank: "C", color: "#d8d8d8", mul: 1 },
  { id: 1, name: "B · Tinh", rank: "B", color: "#5ab0ff", mul: 1.35 },
  { id: 2, name: "A · Hiếm", rank: "A", color: "#c06bff", mul: 1.8 },
  { id: 3, name: "S · Truyền thuyết", rank: "S", color: "#ffa23a", mul: 2.4 },
  { id: 4, name: "SS · Hoàng kim", rank: "SS", color: "#ff4d4d", mul: 3.2 },
  { id: 5, name: "SR · Thần", rank: "SR", color: "#19d3da", mul: 4.3 },
  { id: 6, name: "SR+ · Thần Vương", rank: "SR+", color: "#ff4dd8", mul: 5.6 },
  { id: 7, name: "SSS · Thần Thoại", rank: "SSS", color: "#ffd700", mul: 7.5 }
];
/* ===== v2.0 TRANG BỊ: dòng đặc biệt + thuộc tính mới (đồ cũ không có line = thường/môn phái theo set cũ) ===== */
export const EQ_ATTRS = ["atk","hp","def","crit","dodge","lifesteal","spd","armorPen","critResist","critDmg","accuracy","ctrlResist","cdr","aoeDmg","buffEff","rageDrain","reflect","bossDmg","dmgReduce","rageGain","healEff","freeze","burn"];
export const EQ_ATTR_NAME = { atk:"Công", hp:"Sinh lực", def:"Thủ", crit:"Bạo kích", dodge:"Né tránh", lifesteal:"Hút máu", spd:"Tốc độ",
  armorPen:"Phá giáp", critResist:"Kháng bạo", critDmg:"Sát thương bạo", accuracy:"Chính xác", ctrlResist:"Kháng khống chế",
  cdr:"Giảm hồi chiêu", aoeDmg:"Sát thương AOE", buffEff:"Hiệu quả buff", rageDrain:"Hút nộ", reflect:"Phản sát thương",
  bossDmg:"Sát thương lên boss", dmgReduce:"Giảm sát thương nhận", rageGain:"Tốc độ hồi nộ", healEff:"Hiệu quả hồi máu",
  freeze:"Đóng băng", burn:"Thiêu đốt" };
/* trần TỔNG từ trang bị (bộ+dòng phụ+đá) — tránh phình vô hạn */
export const EQ_ATTR_CAP = { atk:.85, hp:.85, def:.85, crit:.25, dodge:.15, lifesteal:.12, spd:80, armorPen:.45, critResist:.40,
  critDmg:.90, accuracy:.30, ctrlResist:.60, cdr:.35, aoeDmg:.50, buffEff:.50, rageDrain:.30, reflect:.30, bossDmg:.60,
  dmgReduce:.35, rageGain:.60, healEff:.50, freeze:.25, burn:.30 };
const _L=(id,name,icon,color,desc,bonuses)=>({id,name,icon,color,desc,bonuses});
export const EQ_LINES = {
  thuong:_L("thuong","Thường","⚪","#d8d8d8","Trang bị thường, không bonus dòng.",{}),
  hoangkim:_L("hoangkim","Hoàng Kim","👑","#ffcf2a","Bộ 8 món Hoàng Kim: chỉ số lớn, sát thương boss + giảm sát thương nhận. Nguồn: công thành/Tống Kim/boss bang/rương SR.",
    {2:{atk:.06,hp:.06},4:{atk:.08,def:.06,crit:.03},6:{atk:.08,hp:.08,bossDmg:.12},8:{atk:.12,hp:.10,def:.08,critDmg:.25,dmgReduce:.10,bossDmg:.18}}),
  monphai:_L("monphai","Môn Phái","🏯","#c86a00","Bộ riêng 14 phái mốc 4/6/8 (cộng thêm bộ phái 2/4/6/8 sẵn có). Đúng phái bonus tối đa, phái khác mặc bonus giảm nửa.",
    {4:{},6:{},8:{}}),
  tinanh:_L("tinanh","Tinh Anh","⭐","#7affd4","Chỉ số nền +15% cùng phẩm, thêm 1 dòng phụ tẩy luyện. Nguồn: phụ bản tinh anh/tháp cao/boss hành tẩu.",
    {2:{critResist:.04},4:{atk:.05,hp:.05,accuracy:.05},6:{atk:.06,def:.06,ctrlResist:.08}}),
  kimphong:_L("kimphong","Kim Phong","🌪️","#ffe14a","Tốc độ/bạo kích/phá giáp; bộ 3/5 tăng tốc đánh + liên chiêu (hồi nộ, AOE). Nguồn: Luận Kiếm/Tống Kim.",
    {3:{spd:12,crit:.04,armorPen:.08},5:{spd:18,crit:.05,armorPen:.10,rageGain:.20,aoeDmg:.12,cdr:.08}}),
  huyenthiet:_L("huyenthiet","Huyền Thiết","🛡️","#9ab0c8","Thủ/kháng: phòng thủ, kháng bạo, kháng khống chế, giảm sát thương nhận.",
    {2:{def:.07,critResist:.05},4:{def:.08,hp:.06,ctrlResist:.10},6:{def:.10,dmgReduce:.10,reflect:.08,critResist:.08}}),
  bangtam:_L("bangtam","Băng Tâm","❄️","#6ad8ff","Khống chế/đóng băng: đòn đánh có tỉ lệ đóng băng, kháng khống chế cao.",
    {2:{ctrlResist:.10,freeze:.04},4:{hp:.06,def:.05,freeze:.06,cdr:.05},6:{freeze:.08,ctrlResist:.15,aoeDmg:.10,accuracy:.06}}),
  lietdiem:_L("lietdiem","Liệt Diệm","🔥","#ff5a2a","Thiêu đốt/công hỏa: đòn đánh gây thiêu đốt theo % Công, tăng sát thương bạo/AOE.",
    {2:{atk:.06,burn:.05},4:{atk:.07,critDmg:.15,burn:.06},6:{atk:.09,aoeDmg:.15,burn:.10,bossDmg:.08}}),
  sinhmenh:_L("sinhmenh","Sinh Mệnh","💚","#4ae88a","Máu/hồi máu: sinh lực, hiệu quả hồi máu, hút máu, hiệu quả buff.",
    {2:{hp:.08,healEff:.08},4:{hp:.08,lifesteal:.03,buffEff:.10},6:{hp:.12,healEff:.15,def:.06,dmgReduce:.06}}),
  thongthien:_L("thongthien","Thông Thiên","🌌","#19d3da","v2.1 Công/phá giáp/giảm hồi chiêu. Bộ 4: đòn đánh 18% kích hoạt Thông Thiên Nhất Kích (+60% sát thương đòn đó, có log/số đo). Nguồn: Tần Thủy Hoàng Lăng + Hoa Sơn Luận Kiếm (phẩm SR/SR+/SSS).",
    {2:{atk:.06,armorPen:.06},4:{atk:.07,armorPen:.08,cdr:.06},6:{atk:.08,critDmg:.15,cdr:.06},8:{atk:.10,armorPen:.10,cdr:.08,crit:.04}}),
  coson:_L("coson","Cố Sơn","⛰️","#c8a05a","v2.1 Thủ/máu/kháng khống chế/phản sát thương. Bộ 4: máu tụt dưới 30% lần đầu mỗi trận dựng khiên Cố Sơn Bất Động = 15% máu tối đa (có log/số đo). Nguồn: Tần Thủy Hoàng Lăng + Thương Hội (phẩm SR/SR+/SSS).",
    {2:{def:.06,hp:.05},4:{def:.07,hp:.07,ctrlResist:.10},6:{def:.08,hp:.08,reflect:.06,dmgReduce:.05},8:{def:.10,hp:.10,ctrlResist:.12,reflect:.08}})
};
export const EQ_LINE_LIST = Object.values(EQ_LINES);
/* bonus đặc trưng Môn Phái theo phái (mốc 4/6/8, cộng trên bộ phái sẵn có; sai phái giảm nửa toàn bộ) */
export const SECT_LINE_EXTRA = {
  thieulam:{4:{def:.06,ctrlResist:.10},6:{hp:.06,dmgReduce:.06},8:{def:.08,reflect:.10,ctrlResist:.10}},
  thienvuong:{4:{atk:.06,armorPen:.06},6:{bossDmg:.10},8:{atk:.08,bossDmg:.12,critDmg:.15}},
  duongmon:{4:{crit:.04,accuracy:.08},6:{armorPen:.10},8:{critDmg:.25,crit:.04,accuracy:.08}},
  ngudoc:{4:{burn:.08,atk:.04},6:{aoeDmg:.10},8:{burn:.12,ctrlResist:.08,atk:.06}},
  ngami:{4:{healEff:.15,hp:.04},6:{buffEff:.12},8:{healEff:.20,cdr:.08,hp:.06}},
  thuyyen:{4:{freeze:.06,ctrlResist:.08},6:{cdr:.06},8:{freeze:.10,aoeDmg:.10,accuracy:.06}},
  caibang:{4:{spd:10,rageGain:.15},6:{atk:.06},8:{spd:14,rageGain:.20,crit:.04}},
  thiennhan:{4:{crit:.04,critDmg:.15},6:{atk:.07},8:{critDmg:.25,lifesteal:.04,atk:.06}},
  vodang:{4:{def:.05,atk:.04,ctrlResist:.08},6:{cdr:.06},8:{atk:.06,def:.06,buffEff:.10}},
  conlon:{4:{accuracy:.08,aoeDmg:.08},6:{freeze:.05},8:{aoeDmg:.15,cdr:.08,crit:.04}},
  minhgiao:{4:{burn:.08,atk:.05},6:{aoeDmg:.10},8:{burn:.12,bossDmg:.10,atk:.06}},
  doanthi:{4:{accuracy:.08,crit:.03},6:{healEff:.10},8:{critDmg:.20,accuracy:.08,cdr:.06}},
  magiao:{4:{atk:.06,rageDrain:.08},6:{lifesteal:.04},8:{atk:.08,rageDrain:.12,critDmg:.15}},
  tieudao:{4:{ctrlResist:.10,cdr:.06},6:{buffEff:.10},8:{freeze:.06,cdr:.10,def:.06}}
};
export const equipLine = (it) => EQ_LINES[it?.line] ? it.line : (it?.set ? "monphai" : "thuong");
export const equipLineName = (it) => { const l=equipLine(it); return l==="monphai" && it.set && EQ_SET[it.set] ? "Môn Phái · "+EQ_SET[it.set].name : EQ_LINES[l].name; };
/* phẩm rơi (mốc hạ cuối theo user): SR có cơ hội từ đầu game, SR+ boss cấp 30+, SSS boss cấp 50+ tỉ lệ 0,8% (hiếm nhất) */
export function rollEquipQ(lv=1, boss=false, src="") {
  const r=Math.random();
  if (lv>=50 && boss && r<0.008) return 7;
  if (lv>=30 && boss && r<0.03) return 6;
  if (r<(boss?0.08+Math.min(0.08,lv/2000):0.01)) return 5;
  if (lv>=140 && r<(boss?0.38:0.08)) return 4;
  if (r<(boss?0.65:0.15)) return 3;
  if (r<(boss?0.9:0.38)) return 2;
  return r<0.72?1:0;
}
export function rollEquipLine(lv=1,q=0,src="") {
  if (q<2) return "thuong";
  const war=["congthanh","tongkim","bangboss","ruongsr"].includes(src), arena=["loi-dai","tongkim"].includes(src);
  if (src==="tanlang") return Math.random()<0.5?"thongthien":"coson"; // v2.1 Tần Lăng rơi Thông Thiên/Cố Sơn
  if (src==="hoason") return "thongthien"; if (src==="thuonghoi") return "coson";
  const elite=["phuban","thap","boss"].includes(src);
  let pool=[];
  if (war && lv>=100) pool.push(["hoangkim",3]);
  if (arena && lv>=60) pool.push(["kimphong",3]);
  if (elite && lv>=40) pool.push(["tinanh",3]);
  if (lv>=80) pool.push(["huyenthiet",1.4],["bangtam",1.4],["lietdiem",1.4],["sinhmenh",1.4],["kimphong",1.2],["tinanh",1.2]);
  if (lv>=120) pool.push(["hoangkim",1]);
  const specialChance = lv>=140?0.34:lv>=80?0.22:lv>=40?0.10:0;
  if (!pool.length || Math.random()>=specialChance) return "monphai";
  const sum=pool.reduce((a,x)=>a+x[1],0); let r=Math.random()*sum;
  for (const [id,w] of pool) { if ((r-=w)<=0) return id; }
  return "monphai";
}

/** tên bậc trang bị theo cấp (10 bậc tới cấp 200; cấp ≤60 giữ đúng tên cũ) */
export const eqTier = (lv) => (lv <= 60 ? Math.min(4, Math.floor(lv / 12)) : Math.min(9, 5 + Math.floor((lv - 61) / 28)));
export const SLOTS = [
  { id: "vukhi", name: "Vũ khí", icon: "🗡️", main: "atk" }, { id: "mu", name: "Mũ", icon: "🎩", main: "hp" },
  { id: "ao", name: "Áo", icon: "🥋", main: "def" }, { id: "dai", name: "Đai lưng", icon: "🎗️", main: "hp" },
  { id: "baotay", name: "Bao tay", icon: "🧤", main: "atk" }, { id: "giay", name: "Giày", icon: "👢", main: "def" },
  { id: "daychuyen", name: "Dây chuyền", icon: "📿", main: "crit" }, { id: "nhan", name: "Nhẫn", icon: "💍", main: "atk" }
];
export const SLOT = Object.fromEntries(SLOTS.map((s) => [s.id, s]));
export const EQ_NAMES = {
  vukhi: ["Thiết", "Huyền Thiết", "Long Tuyền", "Ỷ Thiên", "Đồ Long", "Huyết Ẩm", "Huyền Thiên", "Thái A", "Hiên Viên", "Hỗn Nguyên","Thần Vương Kiếm","Thái Sơ Thần Kiếm","Hỗn Độn SSS Kiếm"],
  mu: ["Bố Cân", "Tử Kim Quan", "Phượng Sí Quan", "Thiên Cơ Quan", "Hoàng Long Quan", "Tử Vân Quan", "Lưu Ly Quan", "Cửu Long Quan", "Thái Cực Quan", "Hỗn Độn Quan","Thần Vương Quan","Thái Sơ Thần Quan","Hỗn Độn SSS Quan"],
  ao: ["Bố Y", "Nhuyễn Giáp", "Kim Ti Giáp", "Long Lân Giáp", "Thiên Tàm Bảo Y", "Huyền Vũ Giáp", "Chu Tước Bào", "Thanh Long Giáp", "Bạch Hổ Giáp", "Hỗn Nguyên Bảo Y","Thần Vương Giáp","Thái Sơ Thần Giáp","Hỗn Độn SSS Giáp"],
  dai: ["Bố Đai", "Ngọc Đai", "Bích Ngọc Đai", "Long Văn Đai", "Hoàng Kim Đai", "Thất Bảo Đai", "Lưu Vân Đai", "Thiên Cơ Đai", "Càn Khôn Đai", "Hỗn Độn Đai","Thần Vương Đai","Thái Sơ Thần Đai","Hỗn Độn SSS Đai"],
  baotay: ["Bố Thủ", "Hộ Uyển", "Thiết Thủ", "Kim Cương Thủ", "Thiên Tàm Thủ", "Long Trảo Thủ", "Phượng Dực Thủ", "Huyền Băng Thủ", "Thái Ất Thủ", "Vô Cực Thủ","Thần Vương Thủ","Thái Sơ Thần Thủ","Hỗn Độn SSS Thủ"],
  giay: ["Bố Hài", "Khinh Hài", "Truy Phong Ngoa", "Đạp Tuyết Ngoa", "Lăng Ba Ngoa", "Phi Vân Ngoa", "Truy Nguyệt Ngoa", "Thiên Lý Ngoa", "Thái Hư Ngoa", "Vô Ảnh Ngoa","Thần Vương Ngoa","Thái Sơ Thần Ngoa","Hỗn Độn SSS Ngoa"],
  daychuyen: ["Mộc Liên", "Ngọc Liên", "Hổ Phách Liên", "Long Châu Liên", "Xá Lợi Liên", "Lưu Ly Liên", "Thất Tinh Liên", "Thiên Châu Liên", "Hỗn Nguyên Liên", "Thần Thoại Liên","Thần Vương Liên","Thái Sơ Thần Liên","Hỗn Độn SSS Liên"],
  nhan: ["Đồng Giới", "Ngân Giới", "Bích Ngọc Giới", "Huyết Ngọc Giới", "Càn Khôn Giới", "Tử Kim Giới", "Long Văn Giới", "Thiên Tinh Giới", "Thái Cực Giới", "Hỗn Độn Giới","Thần Vương Giới","Thái Sơ Thần Giới","Hỗn Độn SSS Giới"]
};
// vật phẩm dùng / nguyên liệu
export const ITEMS = {
  hp1: { name: "Kim Sang Dược", icon: "🧪", type: "use", desc: "Hồi 35% sinh lực.", heal: 0.35, price: 40, stack: 99 },
  mp1: { name: "Ngũ Hoa Ngọc Lộ", icon: "💧", type: "use", desc: "Hồi 40% nội lực.", mana: 0.4, price: 40, stack: 99 },
  stone: { name: "Huyền Tinh Thạch", icon: "💎", type: "mat", desc: "Dùng cường hóa trang bị.", price: 120, stack: 999 },
  book: { name: "Võ Học Bí Kíp", icon: "📘", type: "mat", desc: "Nâng kỹ năng từ cấp 5 trở lên.", price: 400, stack: 999 },
  secret: { name: "Mật Thư", icon: "✉️", type: "quest", desc: "Thư mật của Hắc Y Nhân.", stack: 99 },
  chest: { name: "Rương Sơn Trại", icon: "🧰", type: "chest", desc: "Mở ra nhận bạc, đá và trang bị ngẫu nhiên.", price: 300, stack: 99 },
  tp: { name: "Hồi Thành Phù", icon: "📜", type: "use", desc: "Về ngay quảng trường làng.", price: 60, stack: 99 },
  exp1: { name: "Tu Luyện Đan", icon: "🟡", type: "use", desc: "Nhận ngay kinh nghiệm.", exp: 600, price: 200, stack: 99 }
};
let uidc = Date.now() % 100000;
export const uid = () => "i" + (uidc++).toString(36) + Math.random().toString(36).slice(2, 5);
/** sinh trang bị ngẫu nhiên */
export const equipNameOf = (slot, lv, q=0, line="thuong") => {
  const tier = q>=5 ? 9+(q-4) : eqTier(lv);
  const pre = line && line!=="thuong" && line!=="monphai" ? EQ_LINES[line].name+" · " : q>=5 ? QUALITY[q].rank+" · " : "";
  return pre + EQ_NAMES[slot][tier] + " " + SLOT[slot].name.replace("Vũ khí", "Đao");
};
export function makeEquip(slot, lv, q = null, opt = {}) {
  if (!slot) slot = SLOTS[Math.floor(Math.random() * SLOTS.length)].id;
  if (q === null) q = rollEquipQ(lv, !!opt.boss, opt.src || "");
  q = Math.max(0, Math.min(7, q|0));
  const line = opt.line || rollEquipLine(lv, q, opt.src || "");
  const Q = QUALITY[q], base = SLOT[slot].main;
  const v = (k) => ({ atk: 6, hp: 55, def: 4, crit: 0.012 }[k] * (k === "crit" ? 1 + lv * 0.02 : 1 + lv * 0.35) * Q.mul);
  const stats = { [base]: base === "crit" ? +v(base).toFixed(3) : Math.round(v(base) * (1 + 0.06 * Math.max(0, q - 4))) };
  const subs = ["atk", "hp", "def", "crit"].filter((k) => k !== base);
  for (let i = 0; i < Math.min(q, 4); i++) { const k = subs[Math.floor(Math.random() * subs.length)]; const x = v(k) * 0.35; stats[k] = (stats[k] || 0) + (k === "crit" ? +x.toFixed(3) : Math.round(x)); }
  if (line === "tinanh") for (const k of Object.keys(stats)) stats[k] = k === "crit" ? +(stats[k] * 1.15).toFixed(3) : Math.round(stats[k] * 1.15);
  if (stats.crit) stats.crit = +stats.crit.toFixed(3);
  const it = { uid: uid(), kind: "equip", slot, lv, q, plus: 0, line, name: equipNameOf(slot, lv, q, line), stats, gems: [null, null, null] };
  if (line === "monphai") { it.set = opt.sect || EQ_SETS[Math.floor(Math.random() * EQ_SETS.length)].id; it.he = SECT[it.set]?.he || HE_LIST[Math.floor(Math.random() * 5)]; }
  else it.he = opt.he || HE_LIST[Math.floor(Math.random() * 5)];
  it.subLines = rollSubLines(q, line);
  return it;
}
// v1.4: phí cường hóa theo cấp trang bị, bạc cuối game có chỗ tiêu
export const enhanceCost = (plus, lv = 1) => ({ gold: Math.round(200 * (plus + 1) * (plus + 1) * (1 + lv / 25)), stone: 1 + Math.floor(plus / 2), rate: Math.max(0.25, 1 - plus * 0.07) });
export const SELL_EQUIP = (it) => Math.round((20 + it.lv * 6) * QUALITY[it.q].mul);

/* ---------------------------------------------------------------- QUÁI (model "quai" = người gỗ võ lâm, nhuộm màu) */
export const MOBS = {
  sontac: { name: "Sơn Yêu", lv: 2, hp: 260, atk: 17, aggro: 0, def: 8, exp: 42, gold: [6, 14], tint: [1, 1, 1], h: 1.5, speed: 2.6, range: 1.8, atkCd: 1.6, drops: [["hp1", 0.18], ["stone", 0.08], ["equip", 0.07], ["chest", 0.02]] },
  hacy: { name: "Hắc Y Nhân", lv: 5, hp: 520, atk: 34, aggro: 5, def: 14, exp: 95, gold: [12, 26], tint: [0.42, 0.4, 0.55], h: 1.6, speed: 2.9, range: 1.8, atkCd: 1.4, drops: [["secret", 0.45], ["hp1", 0.18], ["stone", 0.1], ["equip", 0.09]] },
  huyetdao: { name: "Huyết Ma Đồ", lv: 8, hp: 900, atk: 58, def: 22, exp: 170, gold: [20, 40], tint: [1.25, 0.5, 0.42], h: 1.7, speed: 3.0, range: 1.9, atkCd: 1.3, drops: [["hp1", 0.2], ["mp1", 0.12], ["stone", 0.14], ["equip", 0.11], ["book", 0.03]] },
  trachu: { name: "Sơn Yêu Đại Vương", lv: 12, hp: 9000, atk: 95, def: 30, exp: 1500, gold: [300, 500], tint: [1.05, 0.85, 0.35], h: 2.6, speed: 2.6, range: 2.6, atkCd: 1.8, boss: true, respawn: 60, drops: [["equip", 1], ["equip", 0.6], ["book", 0.6], ["stone", 1], ["chest", 0.5]] },
  // phó bản
  vechinh: { name: "Hắc Phong Ma Vệ", lv: 10, hp: 1300, atk: 70, def: 26, exp: 150, gold: [20, 35], tint: [0.4, 0.55, 0.45], h: 1.7, speed: 3.1, range: 1.9, atkCd: 1.3, drops: [["hp1", 0.15], ["stone", 0.15]] },
  hacphong: { name: "Hắc Phong Lão Quái", lv: 15, hp: 26000, atk: 130, def: 38, exp: 4000, gold: [800, 1200], tint: [0.55, 0.3, 0.75], h: 3.0, speed: 2.8, range: 3.0, atkCd: 1.7, boss: true, drops: [["equip", 1], ["equip", 1], ["book", 1], ["chest", 1]] }
};
// vùng quái trên bản đồ làng (toạ độ thế giới m)
export const ZONES = [
  { mob: "sontac", x: -32, z: 24, r: 7, n: 7, label: "Rừng Đá Tây Nam" },
  { mob: "hacy", x: 46, z: 27, r: 8, n: 7, label: "Bãi Hoang Đông Nam" },
  { mob: "huyetdao", x: 52, z: -33, r: 8, n: 6, label: "Đồi Đông Bắc" },
  { mob: "trachu", x: -32, z: -40, r: 3, n: 1, label: "Sơn Trại Tây Bắc" }
];
export const SPAWN = { x: -9, z: 2 };
export const NPCS = [
  { id: "hoathuong", name: "Huyền Trừng Đại Sư", title: "Nhiệm vụ chính tuyến", model: "hoathuong", x: -12, z: -3, h: 1.75, line: "A Di Đà Phật. Thí chủ mới nhập giang hồ, hãy giúp lão nạp trừ hại cho dân làng." },
  { id: "kiemkhach", name: "Độc Cô Khách", title: "Thương nhân · Cửa hàng", model: "kiemkhach", x: -21, z: -9, h: 1.8, line: "Đao kiếm, thuốc men, bí kíp... có bạc thì có hàng.", shop: true },
  { id: "vosu", name: "Lâm Võ Sư", title: "Phó bản · Lôi đài", model: "vosu", x: 28, z: -3, h: 1.8, line: "Muốn thử sức? Phó bản Hắc Phong Trại và Lôi Đài đều do ta quản." }
];

/* ---------------------------------------------------------------- NHIỆM VỤ CHÍNH TUYẾN
   type: talk (npc) · kill (mob, n) · collect (item, n) */
export const MAIN_QUESTS = [
  { id: 1, name: "Nhập giang hồ", type: "talk", npc: "hoathuong", text: "Đến gặp Huyền Trừng Đại Sư ở quảng trường.", reward: { exp: 120, gold: 100, items: [["hp1", 5]] } },
  { id: 2, name: "Trừ sơn yêu", type: "kill", mob: "sontac", n: 5, from: "hoathuong", text: "Diệt 5 Sơn Yêu ở Rừng Đá Tây Nam.", reward: { exp: 350, gold: 200, equip: ["vukhi", 1] } },
  { id: 3, name: "Tìm thương nhân", type: "talk", npc: "kiemkhach", text: "Báo tin cho Độc Cô Khách.", reward: { exp: 200, gold: 300, items: [["mp1", 5], ["stone", 3]] } },
  { id: 4, name: "Bóng đen trong đêm", type: "kill", mob: "hacy", n: 6, from: "kiemkhach", text: "Hạ 6 Hắc Y Nhân ở Bãi Hoang Đông Nam.", reward: { exp: 900, gold: 400, equip: ["ao", 1] } },
  { id: 5, name: "Mật thư", type: "collect", item: "secret", n: 5, mob: "hacy", text: "Thu 5 Mật Thư từ Hắc Y Nhân.", reward: { exp: 1100, gold: 500, items: [["book", 1]] } },
  { id: 6, name: "Huyết Ma", type: "kill", mob: "huyetdao", n: 8, text: "Đánh lui 8 Huyết Ma Đồ ở Đồi Đông Bắc.", reward: { exp: 2400, gold: 800, equip: ["nhan", 2] } },
  { id: 7, name: "Đại vương sơn trại", type: "kill", mob: "trachu", n: 1, text: "Hạ Sơn Yêu Đại Vương ở Sơn Trại Tây Bắc.", reward: { exp: 5000, gold: 2000, equip: ["vukhi", 3], items: [["chest", 2]] } },
  { id: 8, name: "Thử thách võ sư", type: "talk", npc: "vosu", text: "Gặp Lâm Võ Sư để mở Phó bản và Lôi đài.", reward: { exp: 2000, gold: 1000, ingot: 50 }, unlock: ["phoban", "loidai"] }
];
// nhiệm vụ hằng ngày
export const DAILY_QUESTS = [
  { id: "d1", name: "Tuần tra", type: "killany", n: 20, text: "Hạ 20 quái bất kỳ.", reward: { exp: 800, gold: 500 } },
  { id: "d2", name: "Truy nã", type: "kill", mob: "huyetdao", n: 10, text: "Hạ 10 Huyết Ma Đồ.", reward: { exp: 1500, gold: 700, items: [["stone", 3]] } },
  { id: "d3", name: "Phó bản", type: "dungeon", n: 1, text: "Vượt Phó bản Hắc Phong Trại 1 lần.", reward: { exp: 2000, ingot: 20 } },
  { id: "d4", name: "Luận võ", type: "arena", n: 3, text: "Đấu Lôi đài 3 trận.", reward: { gold: 1200, items: [["book", 1]] } },
  { id: "d5", name: "Rèn binh", type: "enhance", n: 2, text: "Cường hóa trang bị 2 lần.", reward: { gold: 600, items: [["stone", 2]] } }
];

/* ---------------------------------------------------------------- CỬA HÀNG */
export const SHOP = {
  tap: { name: "Tạp hóa (bạc)", cur: "gold", list: [["hp1", 40], ["mp1", 40], ["tp", 60], ["stone", 150], ["book", 600]] },
  tranbao: { name: "Trân Bảo Các (nguyên bảo)", cur: "ingot", list: [["chest", 10], ["exp1", 8], ["book", 15], ["stone", 3], ["equip3", 120]] }
};
/* ---------------------------------------------------------------- SỰ KIỆN */
export const CHECKIN = [
  { gold: 500 }, { items: [["hp1", 10]] }, { ingot: 20 }, { items: [["stone", 5]] }, { gold: 2000 }, { items: [["book", 2]] }, { ingot: 100, equip: ["vukhi", 3] }
];
export const GIFTCODES = { MONGVOLAM: { gold: 5000, items: [["hp1", 20], ["mp1", 20]] }, TANTHU2026: { ingot: 200, items: [["chest", 3]] }, SOHAGAME: { items: [["book", 3], ["stone", 10]] } };
export const ONLINE_GIFTS = [{ min: 5, gold: 300 }, { min: 15, items: [["stone", 2]] }, { min: 30, ingot: 10 }, { min: 60, items: [["chest", 1]] }];
export const VIP = [0, 100, 500, 1500, 4000, 10000]; // nguyên bảo tích luỹ để lên VIP 1..5

/* ===== v1.4: Thăng cấp tới 200 + VIP theo cấp =====
   VIP mở dần theo cấp chưởng môn khi nhận mốc thăng cấp (VIP1 cấp 4 → VIP15 cấp 200),
   đồng thời vẫn lên VIP 1–5 bằng tích lũy tiêu KNB như cũ; vipLv = bậc cao hơn trong hai đường.
   6 mốc đầu (4/7/10/12/15/20) giữ nguyên thưởng cũ, trạng thái đã nhận lưu ở save.lvGot. */
export const VIP_BY_LEVEL = [[1, 4], [2, 10], [3, 20], [4, 30], [5, 45], [6, 60], [7, 75], [8, 90],
  [9, 105], [10, 120], [11, 135], [12, 150], [13, 165], [14, 180], [15, 200]]; // [bậc VIP, cấp mở]
export const VIP_MAX = 15;
/** đặc quyền thật theo bậc VIP (áp trong state.js + các trang phụ bản/vận tiêu/luận kiếm/chợ) */
export const vipPerksAt = (vip) => ({ vip,
  staminaMax: vip * 10,                                       // v2.0: VIP cộng trần thể lực +10/bậc (trần nền theo cấp ở staminaMaxAt)
  dungeonTries: 3 + (vip >= 5) + (vip >= 10) + (vip >= 15),   // lượt mỗi phụ bản/ngày 3 → 6
  vantieuMax: 3 + (vip >= 6) + (vip >= 12),                   // chuyến vận tiêu/ngày 3 → 5
  bracketMax: 2 + (vip >= 8) + (vip >= 14),                   // lượt Giải Luận Kiếm/ngày 2 → 4
  shopOff: Math.min(0.15, vip * 0.01),                        // giảm giá chợ vật phẩm 1%/bậc, trần 15%
  bagMax: 60 + vip * 2,                                       // ô túi nải 60 → 90
  statBonus: Math.min(vip, 5) * 0.02 + Math.max(0, vip - 5) * 0.005 }); // +Công/Sinh lực chưởng môn, VIP15 = +15%
/** dòng mô tả đặc quyền tích lũy tới bậc vip (hiện ở trang Thăng cấp + Mộng Minh Chủ) */
export const vipPerkLines = (vip) => { const p = vipPerksAt(vip); if (!vip) return ["Chưa có đặc quyền VIP"];
  return [`Trần thể lực +${p.staminaMax} (VIP)`, `Túi nải ${p.bagMax} ô`, `Giảm ${Math.round(p.shopOff * 100)}% giá chợ vật phẩm`,
    `+${Math.round(p.statBonus * 1000) / 10}% Công/Sinh lực chưởng môn`,
    ...(vip >= 5 ? [`Phụ bản ${p.dungeonTries} lượt/mỗi phụ bản/ngày`] : []),
    ...(vip >= 6 ? [`Vận tiêu ${p.vantieuMax} chuyến/ngày`] : []),
    ...(vip >= 8 ? [`Giải Luận Kiếm ${p.bracketMax} lượt/ngày`] : [])]; };
/* thưởng mốc 25→200 (mỗi 5 cấp): bạc/KNB tăng dần vừa phải so giá chiêu mộ cao cấp 30 KNB/lượt,
   tổng KNB toàn chuỗi ~4,3k (gồm 6 mốc cũ) rải suốt quá trình lên cấp 200, không phát ồ ạt một lúc */
const _lrItems = (lv) => { const cyc = [["stone", 5 + Math.floor(lv / 5)], ["linhqua", 5 + Math.floor(lv / 10)],
    ["boiduong", 10 + Math.floor(lv / 5)], ["bitich", lv >= 100 ? 2 : 1], ["ruongvang", lv >= 100 ? 3 : 2],
    ["book", 3 + Math.floor(lv / 20)], ["nguyenkhi", 2 + Math.floor(lv / 25)], ["chiakhoa", 2 + Math.floor(lv / 50)]];
  const items = [["gaquay", 2 + Math.floor(lv / 25)], ["linhdan", 3 + Math.floor(lv / 10)], cyc[(lv / 5) % cyc.length]];
  if (lv % 25 === 0) items.push(["ruongbaovat", lv >= 200 ? 5 : lv >= 100 ? 3 : 2]);
  return items; };
const _vipAtLv = Object.fromEntries(VIP_BY_LEVEL.map(([v, lv]) => [lv, v]));
export const LEVEL_REWARDS = [
  [4, { ingot: 30, gold: 60000, vip: 1 }], [7, { ingot: 50, gold: 70000, items: [["gaquay", 3]] }],
  [10, { ingot: 100, gold: 80000, vip: 2 }], [12, { ingot: 200, items: [["ruongbaovat", 1], ["gaquay", 3]] }],
  [15, { ingot: 300, items: [["ruongvang", 5]] }], [20, { ingot: 500, vip: 3 }],
  ...Array.from({ length: 36 }, (_, i) => 25 + i * 5).map((lv) => [lv, {
    gold: Math.round(1200 * Math.pow(lv, 1.3) / 1000) * 1000,
    ingot: 30 + Math.floor(lv / 2) + (lv % 25 === 0 ? 50 : 0) + (lv >= 200 ? 200 : 0),
    stamina: 10, shards: 10 + Math.floor(lv / 2), items: _lrItems(lv),
    ...(_vipAtLv[lv] ? { vip: _vipAtLv[lv] } : {}) }])
];

/* ---------------------------------------------------------------- BANG HỘI */
export const GUILDS = [
  { id: "g1", name: "Thiên Hạ Hội", lv: 5, members: 48, max: 50, leader: "Hùng Bá", power: 612000 },
  { id: "g2", name: "Cái Bang Phân Đà", lv: 4, members: 37, max: 45, leader: "Kiều Phong", power: 455000 },
  { id: "g3", name: "Nhạn Môn Quan", lv: 3, members: 22, max: 40, leader: "Tiêu Viễn Sơn", power: 210000 },
  { id: "g4", name: "Đào Hoa Đảo", lv: 2, members: 15, max: 35, leader: "Hoàng Dược Sư", power: 120000 }
];
export const GUILD_SKILLS = [
  { id: "atk", name: "Bang kỹ · Công", per: 0.02, desc: "+2% tấn công mỗi cấp" },
  { id: "hp", name: "Bang kỹ · Sinh lực", per: 0.03, desc: "+3% sinh lực mỗi cấp" },
  { id: "def", name: "Bang kỹ · Phòng thủ", per: 0.02, desc: "+2% phòng thủ mỗi cấp" }
];
// người chơi ảo cho xếp hạng / lôi đài
export const BOTS = ["Vô Danh", "Độc Cô Bại", "Phong Thanh Dương", "Tiểu Long Nữ", "Lệnh Hồ Xung", "Đoàn Dự", "Hư Trúc", "Kiều Phong", "Trương Vô Kỵ", "Hoàng Dung",
  "Dương Quá", "Quách Tĩnh", "Nhậm Doanh Doanh", "Chu Chỉ Nhược", "Triệu Mẫn", "Tạ Tốn", "Âu Dương Phong", "Hồng Thất Công", "Mộ Dung Phục", "Vương Ngữ Yên"]
  .map((name, i) => ({ name, sect: SECTS[(i * 5) % 12].id, lv: 58 - i * 2 - (i % 3), power: Math.round(260000 / (1 + i * 0.22)), arena: 2400 - i * 70 }));

/* ======================================================================================
   MỘNG VÕ LÂM (2014, Hiker Games × SohaGame): nhập vai thẻ tướng 3D đánh theo lượt.
   Người chơi là chưởng môn, thu nhận đệ tử (anh hùng Kim Dung), xếp đội hình 6 ô, vượt phụ bản.
   6 môn phái: Thiếu Lâm · Nga Mi · Cái Bang · Ma Giáo · Ngũ Độc · Tiêu Dao
   ====================================================================================== */
SECTS.push(
  S("magiao", "Ma Giáo", "Hỏa", "Sát thương · Ma công", "Nhật Nguyệt Thần Giáo, võ công tà mị, sát thương bùng nổ.", 2.8, B(540, 130, 58, 19, 0.14), B(60, 10, 7.1, 2.7, 0),
    ["Hấp Tinh Đại Pháp", "Quỳ Hoa Bảo Điển", "Thiên Ma Giải Thể", "Nhật Nguyệt Đồng Huy"]),
  S("tieudao", "Tiêu Dao", "Thủy", "Toàn diện · Khống chế", "Tiêu Dao Phái, Bắc Minh Thần Công, Thiên Sơn Lục Dương Chưởng.", 6.5, B(530, 160, 54, 21, 0.09), B(58, 12, 6.6, 2.9, 0),
    ["Thiên Sơn Chiết Mai Thủ", "Thiên Sơn Lục Dương Chưởng", "Bắc Minh Thần Công", "Tiểu Vô Tướng Công"])
);
SECT.magiao = SECTS.find((s) => s.id === "magiao"); SECT.tieudao = SECTS.find((s) => s.id === "tieudao");
SECT_BUFF.magiao = { state: "tangcong", atk: 0.4 }; SECT_BUFF.tieudao = { state: "khangtinh", def: 0.35, atk: 0.1 };
SECT_DEBUFF.magiao = "bong"; SECT_DEBUFF.tieudao = "choang";
export const MVL_SECTS = ["thieulam", "ngami", "caibang", "magiao", "ngudoc", "tieudao"];

/* ---------------- ĐỆ TỬ (thẻ tướng) */
export const HQ = [ // phẩm chất đệ tử
  { id: 0, name: "B", label: "Lam", color: "#5ab0ff", mul: 1, shards: 10 },
  { id: 1, name: "A", label: "Tím", color: "#c06bff", mul: 1.25, shards: 20 },
  { id: 2, name: "S", label: "Cam", color: "#ffa23a", mul: 1.6, shards: 40 },
  { id: 3, name: "SS", label: "Đỏ", color: "#ff4d4d", mul: 2.1, shards: 60 },
  { id: 4, name: "SR", label: "Thần", color: "#19d3da", mul: 2.8, shards: 90 },
  { id: 5, name: "SR+", label: "Thần Vương", color: "#ff4dd8", mul: 3.7, shards: 120 },
  { id: 6, name: "SSS", label: "Thần Thoại", color: "#ffd700", mul: 5.0, shards: 160 }
];
export const ROLES = {
  tank: { name: "Phòng thủ", hp: 900, atk: 52, def: 42, spd: 82 },
  dps: { name: "Tấn công", hp: 620, atk: 86, def: 22, spd: 100 },
  heal: { name: "Hỗ trợ", hp: 660, atk: 60, def: 26, spd: 96 },
  ctrl: { name: "Khống chế", hp: 690, atk: 70, def: 28, spd: 106 }
};
/* skill.kind: single · row (hàng trước địch) · col (cột) · all · heal (cả đội) · buff (tăng công cả đội) · guard (tăng thủ cả đội) · stun · poison · drain
   model: hero | kiemkhach | hoathuong | vosu ; tint: nhân màu */
const Hh = (id, name, sect, q, role, model, tint, skill, kind, mult, melee) => ({ id, name, sect, q, role, model, tint, skill: { name: skill, kind, mult }, melee });
export const HEROES = [
  Hh("huyentu", "Huyền Từ Phương Trượng", "thieulam", 2, "tank", "hoathuong", [1, 0.95, 0.85], "Kim Chung Tráo", "guard", 0, true),
  Hh("taodia", "Tảo Địa Tăng", "thieulam", 3, "ctrl", "hoathuong", [0.75, 0.75, 0.8], "Vô Tướng Kiếp Chỉ", "all", 1.25, false),
  Hh("giacvien", "Giác Viễn", "thieulam", 1, "tank", "vosu", [1, 0.9, 0.75], "La Hán Quyền", "row", 1.4, true),
  Hh("tieuhoa", "Tiểu Hòa Thượng", "thieulam", 0, "tank", "hoathuong", [1.1, 1, 0.9], "Thiếu Lâm Côn", "stun", 1.5, true),
  Hh("dietuyet", "Diệt Tuyệt Sư Thái", "ngami", 2, "dps", "kiemkhach", [0.85, 0.85, 0.95], "Ỷ Thiên Kiếm Pháp", "single", 3.0, true),
  Hh("chichiNhuoc", "Chu Chỉ Nhược", "ngami", 3, "dps", "kiemkhach", [1.15, 0.85, 1.05], "Cửu Âm Bạch Cốt Trảo", "all", 1.35, true),
  Hh("kyhieuphu", "Kỷ Hiểu Phù", "ngami", 1, "heal", "kiemkhach", [1.15, 0.95, 1.05], "Phật Quang Phổ Chiếu", "heal", 1.6, false),
  Hh("detungami", "Đệ Tử Nga Mi", "ngami", 0, "heal", "kiemkhach", [1.1, 1, 1.1], "Tĩnh Tâm Quyết", "heal", 1.2, false),
  Hh("kieuphong", "Kiều Phong", "caibang", 3, "dps", "hero", [1.05, 0.95, 0.8], "Giáng Long Thập Bát Chưởng", "row", 2.0, true),
  Hh("hongthat", "Hồng Thất Công", "caibang", 2, "tank", "vosu", [1, 0.9, 0.7], "Đả Cẩu Bổng Pháp", "stun", 2.0, true),
  Hh("hoangdung", "Hoàng Dung", "caibang", 1, "heal", "kiemkhach", [1.15, 1.05, 0.85], "Lạc Anh Thần Kiếm Chưởng", "buff", 0, false),
  Hh("khatcai", "Khất Cái", "caibang", 0, "dps", "hero", [0.9, 0.85, 0.7], "Liên Hoa Lạc", "single", 2.2, true),
  Hh("dongphuong", "Đông Phương Bất Bại", "magiao", 3, "dps", "kiemkhach", [1.25, 0.7, 0.75], "Quỳ Hoa Bảo Điển", "all", 1.4, true),
  Hh("nhamnga", "Nhậm Ngã Hành", "magiao", 2, "dps", "hero", [0.7, 0.6, 0.65], "Hấp Tinh Đại Pháp", "drain", 2.6, true),
  Hh("doanhdoanh", "Nhậm Doanh Doanh", "magiao", 1, "heal", "kiemkhach", [0.9, 0.75, 1.0], "Thanh Tâm Phổ Thiện Chú", "heal", 1.5, false),
  Hh("giaodo", "Giáo Đồ Nhật Nguyệt", "magiao", 0, "dps", "hero", [0.8, 0.5, 0.5], "Hắc Huyết Thần Châm", "single", 2.2, false),
  Hh("lamphuong", "Lam Phượng Hoàng", "ngudoc", 2, "ctrl", "kiemkhach", [0.7, 0.85, 1.2], "Bách Độc Vạn Cổ", "poison", 0.9, false),
  Hh("hathiet", "Hà Thiết Thủ", "ngudoc", 1, "dps", "hero", [0.75, 1.0, 0.8], "Ngũ Độc Thần Chưởng", "poison", 0.8, true),
  Hh("dongtu", "Ngũ Độc Đồng Tử", "ngudoc", 0, "ctrl", "hero", [0.7, 1.05, 0.7], "Cổ Độc Phệ Tâm", "stun", 1.4, false),
  Hh("hutruc", "Hư Trúc", "tieudao", 3, "tank", "hoathuong", [1.0, 1.05, 1.15], "Thiên Sơn Lục Dương Chưởng", "col", 2.2, true),
  Hh("lythuthuy", "Lý Thu Thủy", "tieudao", 2, "dps", "kiemkhach", [0.9, 1.05, 1.2], "Bạch Hồng Chưởng Lực", "row", 1.8, false),
  Hh("totinhha", "Tô Tinh Hà", "tieudao", 1, "heal", "vosu", [0.9, 1, 1.1], "Bắc Minh Thần Công", "heal", 1.5, false),
  Hh("tieudaode", "Đệ Tử Tiêu Dao", "tieudao", 0, "ctrl", "kiemkhach", [0.85, 1, 1.0], "Chiết Mai Thủ", "stun", 1.4, true)
];
export const HERO = Object.fromEntries(HEROES.map((h) => [h.id, h]));
/* ============================================================ v1.5 THIẾT KẾ LẠI CHỈ SỐ ĐỆ TỬ
   Mỗi đệ tử một bộ chỉ số riêng sinh từ ARRAY chỉ số lớn theo hạng B<A<S<SS (SS vượt trội),
   vai trò và phái; random trong khoảng hạng, cố định seed theo id nên ổn định mọi máy.
   Tăng trưởng tăng tốc sau cấp 40 theo hạng → cấp 200 damage hàng chục/trăm nghìn.
   Biến thể chiêu mộ: 0 Thường ×1 · 1 Tốt ×1,12 · 2 Cực phẩm ×1,28 (roll khi nhận đệ tử). */
export const HERO_VARIANTS = [
  { id: 0, name: "Thường", mul: 1, color: "#d8d8d8", rate: 0.7 },
  { id: 1, name: "Tốt", mul: 1.12, color: "#5ab0ff", rate: 0.22 },
  { id: 2, name: "Cực phẩm", mul: 1.28, color: "#ff9a2a", rate: 0.08 }
];
export const rollVariant = (r = Math.random()) => r < 0.08 ? 2 : r < 0.3 ? 1 : 0;
/** array chỉ số theo hạng: [min,max] gốc cấp 1 và tăng trưởng mỗi cấp */
export const RANK_STATS = [
  { name: "B", accel: 2.2, base: { hp: [560, 720], mp: [90, 125], atk: [52, 68], def: [20, 30], spd: [88, 102], crit: [0.03, 0.06], dodge: [0.02, 0.045], lifesteal: [0, 0.012], resist: [0.01, 0.03] },
    grow: { hp: [48, 60], mp: [7, 10], atk: [4.6, 5.8], def: [1.9, 2.7], spd: [0.02, 0.05], crit: [0.0002, 0.0004], dodge: [0.0001, 0.00025], lifesteal: [0, 0.00006], resist: [0.0001, 0.0002] } },
  { name: "A", accel: 2.9, base: { hp: [720, 920], mp: [118, 158], atk: [64, 84], def: [28, 40], spd: [94, 110], crit: [0.05, 0.09], dodge: [0.03, 0.065], lifesteal: [0.004, 0.02], resist: [0.02, 0.05] },
    grow: { hp: [64, 80], mp: [9, 13], atk: [6.2, 7.8], def: [2.7, 3.7], spd: [0.03, 0.06], crit: [0.0003, 0.0005], dodge: [0.00015, 0.0003], lifesteal: [0.00003, 0.0001], resist: [0.00015, 0.0003] } },
  { name: "S", accel: 3.7, base: { hp: [940, 1200], mp: [150, 198], atk: [86, 112], def: [38, 54], spd: [100, 118], crit: [0.08, 0.13], dodge: [0.05, 0.085], lifesteal: [0.01, 0.035], resist: [0.04, 0.08] },
    grow: { hp: [86, 108], mp: [12, 16], atk: [8.4, 10.6], def: [3.7, 5.1], spd: [0.04, 0.08], crit: [0.0004, 0.0007], dodge: [0.0002, 0.0004], lifesteal: [0.00006, 0.00016], resist: [0.0002, 0.0004] } },
  { name: "SS", accel: 4.8, base: { hp: [1260, 1620], mp: [192, 258], atk: [118, 156], def: [52, 74], spd: [108, 130], crit: [0.12, 0.19], dodge: [0.07, 0.12], lifesteal: [0.025, 0.06], resist: [0.07, 0.13] },
    grow: { hp: [120, 152], mp: [16, 22], atk: [12, 15.6], def: [5.4, 7.6], spd: [0.05, 0.1], crit: [0.0006, 0.001], dodge: [0.0003, 0.00055], lifesteal: [0.0001, 0.00025], resist: [0.0003, 0.00055] } },
  { name: "SR", accel: 6.0, base: { hp: [1700, 2180], mp: [258, 348], atk: [160, 212], def: [70, 100], spd: [116, 140], crit: [0.16, 0.25], dodge: [0.09, 0.15], lifesteal: [0.035, 0.08], resist: [0.09, 0.17] },
    grow: { hp: [164, 208], mp: [22, 30], atk: [16.4, 21.2], def: [7.4, 10.2], spd: [0.06, 0.12], crit: [0.0008, 0.0013], dodge: [0.0004, 0.0007], lifesteal: [0.00014, 0.00033], resist: [0.0004, 0.0007] } },
  { name: "SR+", accel: 7.4, base: { hp: [2300, 2940], mp: [348, 468], atk: [216, 286], def: [94, 134], spd: [124, 150], crit: [0.21, 0.32], dodge: [0.12, 0.19], lifesteal: [0.05, 0.105], resist: [0.12, 0.22] },
    grow: { hp: [222, 282], mp: [30, 40], atk: [22.2, 28.6], def: [10, 13.8], spd: [0.07, 0.14], crit: [0.001, 0.0017], dodge: [0.0005, 0.0009], lifesteal: [0.00019, 0.00044], resist: [0.0005, 0.0009] } },
  { name: "SSS", accel: 9.0, base: { hp: [3100, 3960], mp: [468, 630], atk: [292, 386], def: [126, 180], spd: [132, 162], crit: [0.27, 0.40], dodge: [0.15, 0.24], lifesteal: [0.07, 0.14], resist: [0.16, 0.28] },
    grow: { hp: [300, 380], mp: [40, 54], atk: [30, 38.6], def: [13.6, 18.6], spd: [0.08, 0.16], crit: [0.0014, 0.0022], dodge: [0.0007, 0.0012], lifesteal: [0.00026, 0.0006], resist: [0.0007, 0.0012] } }
];
const ROLE_MUL = {
  tank: { hp: 1.45, atk: 0.72, def: 1.5, spd: 0.86, mp: 0.9 },
  dps: { hp: 0.92, atk: 1.28, def: 0.82, spd: 1.02, crit: 1.1 },
  heal: { hp: 1.0, atk: 0.88, def: 0.95, spd: 0.98, mp: 1.4, lifesteal: 1.2 },
  ctrl: { hp: 0.98, atk: 1.02, def: 0.9, spd: 1.13, crit: 1.15, dodge: 1.15 }
};
const SECT_MUL = {
  thieulam: { hp: 1.1, def: 1.12, resist: 1.2 }, thienvuong: { atk: 1.08, hp: 1.05 },
  duongmon: { crit: 1.25, spd: 1.08, dodge: 1.2 }, ngudoc: { lifesteal: 1.5, resist: 1.25 },
  ngami: { mp: 1.15, crit: 1.1 }, thuyyen: { spd: 1.07, dodge: 1.15 },
  caibang: { hp: 1.08, atk: 1.05 }, thiennhan: { atk: 1.1, crit: 1.15, lifesteal: 1.3 },
  vodang: { def: 1.06, resist: 1.2, mp: 1.08 }, conlon: { crit: 1.12, atk: 1.05 },
  minhgiao: { atk: 1.09, lifesteal: 1.2 }, doanthi: { crit: 1.18, spd: 1.05 },
  magiao: { atk: 1.1, lifesteal: 1.6 }, tieudao: { mp: 1.18, dodge: 1.18, resist: 1.15 }
};
const _seedOf = (id) => { let h = 2166136261; for (let i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const _rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const _heroCache = {};
/** bộ chỉ số riêng của đệ tử: {base, grow} đã nhân vai trò/phái, seed cố định theo id */
export function heroBaseStats(h, qOv = null) {
  const q = qOv == null ? h.q : Math.max(h.q, Math.min(6, qOv)), key = h.id + ":" + q;
  if (_heroCache[key]) return _heroCache[key];
  const R = RANK_STATS[q], r = _rng(_seedOf(h.id) % 2147483646 + 1);
  const pick = (obj) => Object.fromEntries(Object.entries(obj).map(([k, [a, b]]) =>
    [k, (a + r() * (b - a)) * (ROLE_MUL[h.role]?.[k] || 1) * (SECT_MUL[h.sect]?.[k] || 1)]));
  return (_heroCache[key] = { base: pick(R.base), grow: pick(R.grow), accel: R.accel });
}
/** chỉ số đệ tử ở cấp/sao/biến thể (chưa buff/equip/duyên phận) */
export function heroStatsAt(h, lv = 1, star = 1, variant = 0, qOv = null) {
  const { base, grow, accel } = heroBaseStats(h, qOv);
  const L = Math.max(0, lv - 1), late = 1 + Math.max(0, lv - 40) / 160 * accel;
  const vm = HERO_VARIANTS[variant]?.mul || 1, sm = 1 + 0.22 * (star - 1);
  const o = {};
  for (const k of Object.keys(base)) {
    const v = base[k] + grow[k] * L * (["hp", "mp", "atk", "def"].includes(k) ? late : 1);
    o[k] = ["crit", "dodge", "lifesteal", "resist"].includes(k)
      ? Math.min(k === "crit" ? 0.65 : 0.45, v * (1 + (vm - 1) * 0.5))
      : Math.round(v * vm * sm);
  }
  o.spd = Math.round(o.spd * 100) / 100;
  if (h.line === "tinanh") { o.hp = Math.round(o.hp * 1.15); o.atk = Math.round(o.atk * 1.15); o.def = Math.round(o.def * 1.15); } // v2.0 Tinh Anh +15% nền
  return o;
}
/** số damage gọn cho mobile: 999 · 12,8K · 128K · 1,2M */
export const fmtDmg = (n) => { n = Math.round(Math.abs(n));
  if (n < 10000) return n.toLocaleString("vi-VN");
  if (n < 1e6) return (n / 1000).toFixed(n < 100000 ? 1 : 0).replace(".", ",") + "K";
  return (n / 1e6).toFixed(n < 1e7 ? 2 : 1).replace(".", ",") + "M"; };

/* duyên phận: cùng ra trận → +15% công & sinh lực cho cả hai */
export const FATES = [
  { a: "kieuphong", b: "hutruc", name: "Kết nghĩa huynh đệ" }, { a: "hongthat", b: "hoangdung", name: "Thầy trò Cái Bang" },
  { a: "nhamnga", b: "doanhdoanh", name: "Phụ tử tình thâm" }, { a: "dietuyet", b: "chichiNhuoc", name: "Y bát Nga Mi" },
  { a: "hutruc", b: "totinhha", name: "Tiêu Dao truyền nhân" }, { a: "huyentu", b: "taodia", name: "Thiếu Lâm cao tăng" },
  { a: "lamphuong", b: "hathiet", name: "Ngũ Độc song kiệt" }, { a: "dongphuong", b: "nhamnga", name: "Túc địch giáo chủ" },
  { a: "hutruc", b: "lythuthuy", name: "Tiêu Dao đồng môn" }
];
export const RECRUIT = {
  thuong: { name: "Chiêu mộ thường", cur: "gold", price: 3000, rates: [0.62, 0.32, 0.055, 0.005] },
  caocap: { name: "Chiêu mộ cao cấp", cur: "ingot", price: 30, rates: [0.3, 0.45, 0.2, 0.05] }
};
export const heroUpCost = (lv) => Math.round(40 * Math.pow(lv, 1.6) + 200); // v1.2: đường cong nhẹ hơn để nâng đệ tử tới cấp 200 khả thi
export const starCost = (star, q) => HQ[q].shards * star;
export const STAMINA_MAX = 30, STAMINA_REGEN_MIN = 4; // v1.4: hồi thể lực 4 phút/điểm (trước 6)

/* ---------------- KẺ ĐỊCH + PHỤ BẢN */
export const FOES = {
  sonyeu: { name: "Sơn Yêu", model: "quai", tint: [1, 1, 1], role: "tank", melee: true, h: 1.5 },
  sonyeuhoa: { name: "Hỏa Sơn Yêu", model: "quai", tint: [1.3, 0.6, 0.45], role: "dps", melee: true, h: 1.5 },
  hacy: { name: "Hắc Y Nhân", model: "hero", tint: [0.35, 0.35, 0.42], role: "dps", melee: true, h: 1.7 },
  phiTac: { name: "Phi Tặc", model: "kiemkhach", tint: [0.6, 0.55, 0.5], role: "ctrl", melee: false, h: 1.7 },
  maVe: { name: "Hắc Phong Ma Vệ", model: "quai", tint: [0.5, 0.45, 0.7], role: "tank", melee: true, h: 1.7 },
  tuThu: { name: "Tà Sư", model: "vosu", tint: [0.6, 0.5, 0.75], role: "heal", melee: false, h: 1.75 },
  maGiaoDo: { name: "Ma Giáo Hộ Pháp", model: "hero", tint: [1.1, 0.45, 0.45], role: "dps", melee: true, h: 1.75 },
  kiemKhach: { name: "Hoa Sơn Kiếm Khách", model: "kiemkhach", tint: [0.8, 0.85, 1.0], role: "dps", melee: true, h: 1.75 }
};
export const CHAPTERS = [
  { id: 1, name: "Thất Hiệp Trấn", desc: "Sơn yêu quấy nhiễu dân lành.", pool: ["sonyeu", "sonyeuhoa", "phiTac"], boss: { name: "Sơn Yêu Đại Vương", model: "quai", tint: [1.1, 0.9, 0.4], h: 2.6, role: "tank", melee: true, skill: "row" }, shard: "giacvien", bg: { floor: "#5a4a3a", hue: 30, glyph: "鎮" } },
  { id: 2, name: "Hắc Phong Trại", desc: "Sào huyệt Hắc Phong Lão Quái.", pool: ["hacy", "maVe", "tuThu"], boss: { name: "Hắc Phong Lão Quái", model: "quai", tint: [0.6, 0.35, 0.85], h: 2.9, role: "dps", melee: true, skill: "all" }, shard: "hoangdung", bg: { floor: "#3a2a30", hue: 300, glyph: "魔", line: "#a04ac8" } },
  { id: 3, name: "Quang Minh Đỉnh", desc: "Lục đại môn phái vây công Minh Giáo.", pool: ["maGiaoDo", "tuThu", "hacy"], boss: { name: "Dương Tiêu", model: "kiemkhach", tint: [1.2, 0.6, 0.5], h: 2.0, role: "ctrl", melee: false, skill: "stun" }, shard: "lamphuong", bg: { floor: "#5a3020", hue: 15, glyph: "明", line: "#ff8a3a" } },
  { id: 4, name: "Hoa Sơn Luận Kiếm", desc: "Thiên hạ đệ nhất, ai dám tranh?", pool: ["kiemKhach", "phiTac", "maGiaoDo"], boss: { name: "Nhạc Bất Quần", model: "kiemkhach", tint: [0.7, 0.75, 0.9], h: 2.0, role: "dps", melee: true, skill: "all" }, shard: "lythuthuy", bg: { floor: "#4a5058", hue: 210, glyph: "劍", line: "#9fd8ff" } }
];
export const STAGES_PER_CH = 8;
/** sinh ải: ch 1..4, st 1..8 */
export function makeStage(ch, st) {
  const C = CHAPTERS[ch - 1], lv = Math.round(1 + (ch - 1) * 9 + (st - 1) * 1.2), boss = st === STAGES_PER_CH;
  const n = boss ? 5 : Math.min(6, 2 + Math.ceil(st / 2)), foes = [];
  const slots = boss ? [1, 0, 2, 3, 5] : [1, 0, 2, 4, 3, 5];
  for (let i = 0; i < n; i++) { const key = C.pool[(i + st + ch) % C.pool.length]; foes.push({ key, ...FOES[key], slot: slots[i], lv }); }
  if (boss) foes[0] = { key: "boss", ...C.boss, slot: 1, lv: lv + 2, boss: true };
  return { ch, st, id: `${ch}-${st}`, name: boss ? C.boss.name : `${C.name} ${ch}-${st}`, lv, boss, foes, cost: boss ? 12 : 6,
    reward: { exp: Math.round(40 + lv * 22 * (boss ? 2.5 : 1)), gold: Math.round(60 + lv * 25 * (boss ? 2 : 1)) }, power: Math.round(900 * Math.pow(lv, 1.35) * (boss ? 1.3 : 1)) };
}

/* ======================================================================================
   v0.4 — theo 2 video "Trải nghiệm lối chơi Mộng Võ Lâm" & "Mộng Minh Chủ"
   ====================================================================================== */
HEROES.push(
  Hh("phuongchan", "Phương Chân Đại Sư", "thieulam", 2, "tank", "hoathuong", [1.05, 0.95, 0.9], "Dịch Cân Kinh", "guard", 0, true),
  Hh("lientinh", "Liên Tinh", "ngami", 1, "ctrl", "kiemkhach", [1.1, 1.0, 1.2], "Di Hoa Tiếp Ngọc", "stun", 1.6, false),
  Hh("achau", "A Châu", "caibang", 1, "heal", "kiemkhach", [1.15, 1.05, 0.95], "Dịch Dung Thuật", "heal", 1.4, false),
  Hh("thietchien", "Thiết Chiến", "magiao", 0, "dps", "hero", [0.85, 0.75, 0.6], "Thiết Chưởng", "single", 2.2, true)
);
for (const h of HEROES.slice(-4)) HERO[h.id] = h;
export const FACTIONS = {
  chinh: { name: "Chính phái", sects: ["thieulam", "ngami", "caibang"] },
  ta: { name: "Tà phái", sects: ["magiao", "ngudoc", "tieudao"] }
};
// chưởng môn mỗi phái tặng đệ tử khởi đầu + lời giới thiệu (như màn chọn phái trong video)
export const SECT_LEADER = {
  thieulam: { hero: "phuongchan", text: "Phương Chân - phương trượng Thiếu Lâm, tinh thông Dịch Cân Kinh, là một người đức cao vọng trọng.", color: "#1a8ad0" },
  ngami: { hero: "chichiNhuoc", text: "Chu Chỉ Nhược - chưởng môn đời thứ tư Nga Mi, đệ tử của Diệt Tuyệt Sư Thái. Là một nữ tử tuyệt sắc.", color: "#e07a10" },
  caibang: { hero: "hongthat", text: "Hồng Thất Công - bang chủ thứ mười tám Cái Bang, ham ăn uống. Được giang hồ đặt biệt hiệu là Cửu Chỉ Thần Cái.", color: "#6aa02a" },
  magiao: { hero: "nhamnga", text: "Nhậm Ngã Hành - tiền nhiệm giáo chủ Ma Giáo, luyện kỳ công có thể hút nội lực kẻ khác.", color: "#1a8ad0" },
  ngudoc: { hero: "lamphuong", text: "Lam Phượng Hoàng - vốn là người vùng Miêu Cương, giáo chủ Ngũ Độc giáo, giỏi y thuật, từng cứu mạng Lệnh Hồ Xung.", color: "#e07a10" },
  tieudao: { hero: "lythuthuy", text: "Lý Thu Thủy - đứng thứ ba trong Tiêu Dao tam lão, là một mỹ nhân nhưng dung nhan bị hủy hoại.", color: "#6aa02a" }
};
// vật phẩm thêm (theo Túi nải / Chợ trong video)
Object.assign(ITEMS, {
  gaquay: { name: "Gà quay", icon: "🍗", type: "use", desc: "Hồi 8 thể lực.", stamina: 8, price: 20, stack: 999 },
  ruongvang: { name: "Rương vàng", icon: "🧧", type: "chest", desc: "Rương thần bí mạ vàng, mở ra có thể tuyệt kỹ võ học, võ lâm chí bảo, có tỉ lệ nhỏ mở ra được trang bị Giáp Cấp.", price: 40, stack: 999, key: "chiakhoa" },
  chiakhoa: { name: "Chìa khóa rương vàng", icon: "🗝️", type: "mat", desc: "Chìa khóa dùng để mở rương vàng.", price: 60, stack: 999 },
  ruongbac: { name: "Rương bạc", icon: "📦", type: "chest", desc: "Rương thần bí mạ bạc, mở ra có xác suất nhỏ được tuyệt kỹ võ học, võ lâm chí bảo.", price: 20, stack: 999 },
  ruongbaovat: { name: "Rương Bảo Vật", icon: "🎁", type: "chest", desc: "Rương thần bí, bên trong cất giữ bảo vật.", price: 200, stack: 999 },
  linhdan: { name: "Linh Đan", icon: "💊", type: "use", desc: "Dùng tăng kinh nghiệm đệ tử ra trận.", heroExp: 300, price: 30, stack: 9999 },
  kanglong: { name: "Kháng Long Hữu Hối", icon: "🐉", type: "book2", desc: "Tàn chương võ công. Dùng để tham ngộ bí kíp.", price: 50, stack: 999 },
  dauchuyen: { name: "Đấu Chuyển Tinh Di", icon: "🌀", type: "book2", desc: "Tàn chương võ công. Dùng để tham ngộ bí kíp.", price: 50, stack: 999 },
  batphuong: { name: "Bát Phương Phong Vũ", icon: "🌪️", type: "book2", desc: "Tàn chương võ công. Dùng để tham ngộ bí kíp.", price: 50, stack: 999 }
});
export const BOOK_ITEMS = ["kanglong", "dauchuyen", "batphuong"];
// chiến thuật chọn mục tiêu (màn "Chọn mục tiêu" trong video)
export const TARGET_RULES = [
  ["near", "Gần nhất"], ["hpMax", "Máu nhiều nhất"], ["hpMin", "Máu ít nhất"], ["defMax", "Thủ cao nhất"], ["defMin", "Thủ thấp nhất"],
  ["atkMax", "Công lớn nhất"], ["atkMin", "Công nhỏ nhất"], ["spdMax", "Nội lực cao nhất"], ["spdMin", "Nội lực thấp nhất"]
];
/* ---------------- HÀNH TẨU GIANG HỒ: địa danh trên bản đồ thủy mặc (x,y % trong bản đồ) */
const ST = (name, foe, lv, boss = false, n = 3) => ({ name, foe, lv, boss, n });
export const LOCATIONS = [
  { id: "cuuli", name: "Cửu Lí Nhai", x: 40, y: 74, need: 5, scene: "forest", stages: [ST("Kẻ chặn đường", "kechan", 1), ST("Hắc Y Nhân", "hacy", 2), ST("Những kẻ lạ mặt", "phiTac", 3), ST("Thần bí môn phái", "maGiaoDo", 4), ST("Bọn cướp đường", "cuopduong", 5), ST("Kim Luân Pháp Vương", "kimluan", 6, true, 3)] },
  { id: "vutruc", name: "Vụ Trúc Cốc", x: 16, y: 58, need: 10, scene: "forest", stages: [ST("Lại gặp cướp", "cuopduong", 7), ST("Thích Khách", "hacy", 8), ST("Sơn Tặc", "sonyeu", 9), ST("Ma Giáo Nam Đệ Tử", "maGiaoDo", 10), ST("Hắc Đạo Cao Thủ", "kiemKhach", 11), ST("Đinh Xuân Thu", "dinhxuanthu", 12, true)] },
  { id: "lancoc", name: "Lan Cốc", x: 38, y: 40, need: 10, scene: "forest", stages: [ST("Độc trùng", "sonyeuhoa", 13), ST("Ngũ Độc đệ tử", "phiTac", 14), ST("Sơn Yêu", "sonyeu", 15), ST("Hỏa Sơn Yêu", "sonyeuhoa", 16), ST("Tà Sư", "tuThu", 17), ST("Sơn Yêu Đại Vương", "sonyeuvuong", 18, true)] },
  { id: "thaiyen", name: "Thái Yên Nhai", x: 82, y: 44, need: 10, scene: "courtyard", stages: [ST("Hắc Phong Ma Vệ", "maVe", 19), ST("Tà Sư", "tuThu", 20), ST("Hắc Y Nhân", "hacy", 21), ST("Ma Giáo Hộ Pháp", "maGiaoDo", 22), ST("Hắc Phong Ma Vệ", "maVe", 23), ST("Hắc Phong Lão Quái", "hacphong", 24, true)] },
  { id: "thanmoc", name: "Thần Mộc Đỉnh", x: 80, y: 20, need: 10, scene: "courtyard", stages: [ST("Hoa Sơn Kiếm Khách", "kiemKhach", 25), ST("Phi Tặc", "phiTac", 26), ST("Ma Giáo Hộ Pháp", "maGiaoDo", 27), ST("Kiếm khách áo đen", "kiemKhach", 28), ST("Tà Sư", "tuThu", 29), ST("Nhạc Bất Quần", "nhacbatquan", 30, true)] }
];
Object.assign(FOES, {
  kechan: { name: "Kẻ chặn đường", model: "vosu", tint: [0.85, 0.8, 0.75], role: "tank", melee: true, h: 1.75 },
  cuopduong: { name: "Bọn cướp đường", model: "hero", tint: [0.75, 0.6, 0.45], role: "dps", melee: true, h: 1.7 },
  kimluan: { name: "Kim Luân Pháp Vương", model: "vosu", tint: [1.2, 1.0, 0.4], role: "tank", melee: true, h: 2.3, skill: "row" },
  dinhxuanthu: { name: "Đinh Xuân Thu", model: "hoathuong", tint: [0.6, 0.9, 0.6], role: "ctrl", melee: false, h: 2.2, skill: "poison" },
  sonyeuvuong: { name: "Sơn Yêu Đại Vương", model: "quai", tint: [1.1, 0.9, 0.4], role: "tank", melee: true, h: 2.8, skill: "row" },
  hacphong: { name: "Hắc Phong Lão Quái", model: "quai", tint: [0.6, 0.35, 0.85], role: "dps", melee: true, h: 3.0, skill: "all" },
  nhacbatquan: { name: "Nhạc Bất Quần", model: "kiemkhach", tint: [0.7, 0.75, 0.9], role: "dps", melee: true, h: 2.2, skill: "all" }
});
/** ải hành tẩu: li = chỉ số địa danh, si = chỉ số ải */
export function makeLocStage(li, si) {
  const L = LOCATIONS[li], s = L.stages[si], f = FOES[s.foe], n = s.boss ? 3 : Math.min(4, 2 + Math.floor(si / 2));
  const foes = []; const slots = [1, 0, 2, 4, 3, 5];
  const pool = L.stages.filter((x) => !x.boss).map((x) => x.foe);
  const elite = !s.boss && s.lv >= 40 && ((li * 7 + si * 13 + new Date().getDate()) % 4 === 0);
  for (let i = 0; i < n; i++) { const key = i === 0 || !s.boss ? s.foe : (FOES[s.foe].minions?.[i - 1] || pool[i % pool.length] || "phiTac");
    foes.push({ key, ...FOES[key], slot: slots[i], lv: s.lv, boss: s.boss && i === 0, elite: elite && i === 0, name: elite && i === 0 ? "Tinh Anh · " + FOES[key].name : FOES[key].name, h: (FOES[key].h || 1.8) * (elite && i === 0 ? 1.18 : 1), skill: FOES[key].skill }); }
  return { ch: Math.min(4, 1 + Math.floor(li / 1.5)), li, si, id: `${L.id}-${si}`, name: s.name, loc: L.name, lv: s.lv, boss: s.boss, elite, foes, foeKey: s.foe, cost: 1,
    reward: { exp: Math.round(Math.max(18 + s.lv * 6 + (s.boss ? 40 : 0), expNeed(s.lv) * (0.1 + Math.min(0.1, s.lv * 0.0005)) * (s.boss ? 1.6 : 1)) * (elite ? 1.5 : 1)), gold: Math.round((60 + s.lv * 18 + (s.boss ? 120 : 0)) * (1 + s.lv / 8) * (elite ? 1.5 : 1)) }, scene: L.scene };
}

/* ============ v0.5: theo video "Mộng Minh Chủ" ============ */
ITEMS.bitich = { name: "Bí Tịch Phong Vân", icon: "📗", type: "pick", desc: "Bảo rương cất giữ nhiều võ học tuyệt thế. Mở ra chọn 1 bí kíp.", price: 80, stack: 999 };
ITEMS.boiduong = { name: "Bồi Dưỡng Đan", icon: "🔴", type: "mat", desc: "Kích thích tiềm năng của đệ tử (bồi dưỡng tư chất).", price: 25, stack: 9999 };
ITEMS.nguyenkhi = { name: "Nguyên Khí Đan", icon: "🟤", type: "use", desc: "Tăng kinh nghiệm chưởng môn.", exp: 1500, price: 60, stack: 999 };
FATES.push({ a: "phuongchan", b: "huyentu", name: "Thiếu Lâm đồng tông" }, { a: "lientinh", b: "chichiNhuoc", name: "Nga Mi tỷ muội" }, { a: "achau", b: "kieuphong", name: "Tình sâu nghĩa nặng" },
  { a: "thietchien", b: "nhamnga", name: "Nhật Nguyệt tả hữu" }, { a: "lythuthuy", b: "totinhha", name: "Tiêu Dao cố nhân" }, { a: "hoangdung", b: "achau", name: "Giang hồ tri kỷ" });
/** tiểu sử đệ tử (ngắn, tự viết) */
export function heroBio(id) {
  const h = HERO[id], L = Object.values(SECT_LEADER).find((x) => x.hero === id);
  if (L) return L.text;
  const R = { tank: "trầm ổn như núi, gánh đòn cho đồng môn", dps: "ra tay nhanh, chuyên đả thương địch thủ", heal: "tinh thông y thuật, hồi phục cho đồng đội", ctrl: "giỏi khống chế, khiến đối phương khó bề xoay xở" }[h.role];
  return `${h.name} – cao thủ ${SECT[h.sect]?.name || "giang hồ"}, sở trường ${h.skill.name}, ${R}.`;
}
/** danh hiệu v1.4: đeo 1 cái (hiện trên đầu ở thành chính/thế giới mở/trận), buff áp cho đệ tử trong heroStats.
    Mỗi danh hiệu: group (5 nhóm) + tier 1–6 (màu bậc) + progress(s) → [hiện tại, mục tiêu] + test(s).
    Mọi điều kiện dùng trường save thật; progress/test bọc try/catch, save cũ thiếu trường → 0, không lỗi.
    Cộng dồn sưu tầm (state.js): mỗi danh hiệu đã mở +0,1% Công/Sinh lực cho đệ tử, trần +5%.
    7 id cũ (tanthu/kytai/hanhhiep/luankiem/dietma/phuhao/minhchu) giữ nguyên tên/màu/điều kiện/buff. */
export const TITLE_GROUPS = [["capdo", "Cấp độ", "⬆️"], ["hanhtau", "Hành tẩu", "🗺️"], ["chiendau", "Chiến đấu", "⚔️"], ["suutam", "Sưu tầm", "🎒"], ["xahoi", "Xã hội", "🏯"], ["hoason", "Hoa Sơn", "🗡️"], ["tanlang", "Tần Lăng", "🏺"], ["thuonghoi", "Thương Hội", "🧧"], ["trangbi", "Thông Thiên·Cố Sơn", "🌌"], ["kinhmach", "Kinh Mạch", "🧘"], ["chientruong", "Chiến Trường Mới", "🏯"]];
export const TITLE_TIERS = [null,
  { name: "Bậc I · Lam", color: "#9ad0ff" }, { name: "Bậc II · Lục", color: "#7ff0a0" },
  { name: "Bậc III · Tím", color: "#c06bff" }, { name: "Bậc IV · Cam", color: "#ffa23a" },
  { name: "Bậc V · Đỏ", color: "#ff4d4d" }, { name: "Bậc VI · Kim", color: "#ffd700" }];
/* buff theo bậc: tổng atk+hp+def trần 12% ở bậc VI (chuỗi cấp trần 15% ở cấp 200), chia theo tính chất nhóm */
const _tBuff = (group, tier) => { const sum = [0, 0.02, 0.035, 0.05, 0.07, 0.095, 0.12][tier],
  pr = { capdo: [0.4, 0.4, 0.2], hanhtau: [0.25, 0.45, 0.3], chiendau: [0.55, 0.3, 0.15], suutam: [0.35, 0.4, 0.25], xahoi: [0.2, 0.45, 0.35], hoason: [0.6, 0.25, 0.15], tanlang: [0.35, 0.4, 0.25], thuonghoi: [0.2, 0.5, 0.3], trangbi: [0.45, 0.35, 0.2], kinhmach: [0.35, 0.4, 0.25], chientruong: [0.55, 0.3, 0.15] }[group] || [0.4, 0.4, 0.2],
  r = (v) => Math.round(v * 1000) / 1000; return { atk: r(sum * pr[0]), hp: r(sum * pr[1]), def: r(sum * pr[2]) }; };
const _tt = (id, name, group, tier, need, cur, goal, buff, color) => ({ id, name, group, tier,
  color: color || TITLE_TIERS[tier].color, need, buff: buff || _tBuff(group, tier),
  progress: (s) => { try { return [Math.max(0, Math.floor(cur(s) || 0)), goal]; } catch { return [0, goal]; } },
  test: (s) => { try { return cur(s) >= goal; } catch { return false; } } });
/* --- bộ đếm từ trường save thật --- */
const _tLv = (s) => s.char?.lv || 0, _tGold = (s) => s.char?.gold || 0;
const _tHeroN = (s) => Object.keys(s.heroes || {}).length;
const _tSS = (s) => Object.keys(s.heroes || {}).filter((id) => HERO[id]?.q === 3).length;
const _tStar5 = (s) => Object.values(s.heroes || {}).filter((h) => (h.star || 1) >= 5).length;
const _tLoc = (s) => (s.trip?.li || 0) + 1; // địa danh đã mở tới (1..23)
const _tStars = (s) => Object.values(s.trip?.stars || {}).reduce((a, v) => a + (v || 0), 0);
const _tStages = (s) => Object.values(s.trip?.stars || {}).filter((v) => v > 0).length;
const _tBossLv = (s) => Math.max(0, ...LOCATIONS.map((L, li) => ((s.trip?.stars?.[`${L.id}-${L.stages.length - 1}`] || 0) > 0 ? L.stages[L.stages.length - 1].lv : 0)));
const _tEqAll = (s) => [...(s.bag || []), ...(s.warehouse || []), ...Object.values(s.equip || {}),
  ...Object.values(s.heroes || {}).flatMap((h) => Object.values(h.eq || {}))].filter((i) => i && i.kind === "equip");
const _tEqQ = (q) => (s) => _tEqAll(s).filter((i) => (i.q || 0) >= q).length;
const _tSetWorn = (s) => Math.max(0, ...[Object.values(s.equip || {}),
  ...Object.values(s.heroes || {}).map((h) => Object.values(h.eq || {}))].map((items) => {
    const c = {}; for (const i of items) if (i?.set) c[i.set] = (c[i.set] || 0) + 1; return Math.max(0, ...Object.values(c)); }));
const _tPlus = (s) => Math.max(0, ..._tEqAll(s).map((i) => i.plus || 0));
const _tBossDmg = (s) => Math.max(s.dungeon?.best || 0, ...Object.values(s.dungeon2?.best || {}));
const _tPetLv = (s) => Math.max(0, ...Object.values(s.pets || {}).map((x) => x.lv || 0));
const _tChatOwn = (s) => (s.chat || []).filter((m) => m.n === s.char?.name).length;
const _tGuildSk = (s) => Object.values(s.guildSkills || {}).reduce((a, v) => a + (v || 0), 0);
/* chuỗi cấp: mỗi 5 cấp tới 100, mỗi 10 cấp tới 200 (30 mốc, cấp 10 là kytai cũ) */
const _LV_NAMES = ["Giang Hồ Tân Tú", null, "Thiếu Niên Anh Kiệt", "Danh Chấn Một Phương", "Hào Kiệt Sơ Thành",
  "Kiếm Khách Giang Hồ", "Hành Tẩu Thiên Nhai", "Uy Chấn Một Phương", "Võ Nghệ Tinh Thông", "Cao Thủ Võ Lâm",
  "Danh Động Giang Hồ", "Nhất Phương Cao Thủ", "Hào Khí Ngút Trời", "Tông Sư Sơ Cảnh", "Võ Lâm Hào Kiệt",
  "Uy Danh Thiên Hạ", "Tuyệt Thế Cao Thủ", "Nhất Đại Tông Sư", "Thần Công Cái Thế", "Võ Lâm Thái Sơn",
  "Bắc Đẩu Võ Lâm", "Thiên Hạ Vô Song", "Độc Bộ Giang Hồ", "Võ Học Đại Tông Sư", "Thái Sơn Bắc Đẩu",
  "Thần Thoại Võ Lâm", "Vô Địch Thiên Hạ", "Chí Tôn Võ Đạo", "Bán Bộ Chí Tôn", "Võ Lâm Chí Tôn"];
const _LVS = [...Array.from({ length: 20 }, (_, i) => 5 + i * 5), ...Array.from({ length: 10 }, (_, i) => 110 + i * 10)];
const _lvBuff = (L) => { const a = 0.006 + 0.054 * L / 200, r = (v) => Math.round(v * 10000) / 10000; return { atk: r(a), hp: r(a), def: r(a / 2) }; };
const _lvTier = (L) => (L <= 20 ? 1 : L <= 50 ? 2 : L <= 90 ? 3 : L <= 130 ? 4 : L <= 170 ? 5 : 6);
export const TITLES = [
  /* ===== Cấp độ (31) ===== */
  _tt("tanthu", "Sơ Nhập Giang Hồ", "capdo", 1, "Tạo môn phái", (s) => (s.char ? 1 : 0), 1, { atk: 0.01 }, "#9ad0ff"),
  ..._LVS.map((L, i) => L === 10
    ? _tt("kytai", "Kỳ Tài Xuất Chúng", "capdo", 2, "Chưởng môn đạt cấp 10", _tLv, 10, { atk: 0.03, hp: 0.03 }, "#ffd66a")
    : _tt("lv" + L, _LV_NAMES[i], "capdo", _lvTier(L), `Chưởng môn đạt cấp ${L}`, _tLv, L, _lvBuff(L))),
  /* ===== Hành tẩu (17) ===== */
  _tt("hanhhiep", "Hành Hiệp Trượng Nghĩa", "hanhtau", 2, "Vượt qua Vụ Trúc Cốc", (s) => s.trip?.li || 0, 2, { hp: 0.05 }, "#7ff0a0"),
  _tt("ht_loc4", "Vạn Dặm Hành Trình", "hanhtau", 1, "Mở tới địa danh thứ 4 (Thái Yên Nhai)", _tLoc, 4),
  _tt("ht_loc7", "Đào Hoa Đảo Khách", "hanhtau", 2, "Mở tới Đào Hoa Đảo (địa danh 7)", _tLoc, 7),
  _tt("ht_loc9", "Đăng Lâm Hoa Sơn", "hanhtau", 2, "Mở tới Hoa Sơn (địa danh 9)", _tLoc, 9),
  _tt("ht_loc13", "Chung Nam Ẩn Khách", "hanhtau", 3, "Mở tới Cổ Mộ (địa danh 13)", _tLoc, 13),
  _tt("ht_loc17", "Đại Lý Du Khách", "hanhtau", 3, "Mở tới Đại Lý (địa danh 17)", _tLoc, 17),
  _tt("ht_loc20", "Quang Minh Thánh Sứ", "hanhtau", 4, "Mở tới Quang Minh Đỉnh (địa danh 20)", _tLoc, 20),
  _tt("ht_loc23", "Kiếm Trủng Triều Thánh", "hanhtau", 5, "Mở tới Kiếm Trủng (địa danh cuối 23)", _tLoc, 23),
  _tt("ht_boss50", "Trảm Yêu Trừ Ma", "hanhtau", 2, "Hạ boss hành tẩu cấp 50 trở lên", _tBossLv, 50),
  _tt("ht_boss100", "Phục Ma Đại Hiệp", "hanhtau", 3, "Hạ boss hành tẩu cấp 100 trở lên", _tBossLv, 100),
  _tt("ht_boss150", "Hàng Long Phục Hổ", "hanhtau", 4, "Hạ boss hành tẩu cấp 150 trở lên", _tBossLv, 150),
  _tt("ht_boss200", "Kiếm Bại Độc Cô", "hanhtau", 6, "Hạ Độc Cô Cầu Bại cấp 200 ở Kiếm Trủng", _tBossLv, 200),
  _tt("ht_star50", "Tinh Quang Sơ Hiện", "hanhtau", 1, "Tích lũy 50 sao ải hành tẩu", _tStars, 50),
  _tt("ht_star150", "Tam Tinh Cao Thủ", "hanhtau", 3, "Tích lũy 150 sao ải hành tẩu", _tStars, 150),
  _tt("ht_star300", "Tinh Hà Rực Rỡ", "hanhtau", 4, "Tích lũy 300 sao ải hành tẩu", _tStars, 300),
  _tt("ht_star414", "Thập Toàn Thập Mỹ", "hanhtau", 6, "Đạt 3 sao cả 138 ải (414 sao)", _tStars, 414),
  _tt("ht_stage138", "Nhất Thống Giang Hồ", "hanhtau", 6, "Qua cả 138 ải hành tẩu", _tStages, 138),
  /* ===== Chiến đấu (29) ===== */
  _tt("luankiem", "Luận Kiếm Danh Gia", "chiendau", 2, "1.200 điểm luận kiếm", (s) => s.arena?.pts || 0, 1200, { atk: 0.05 }, "#ff9a5a"),
  _tt("dietma", "Diệt Ma Anh Hùng", "chiendau", 3, "Gây 50.000 sát thương lên boss Hắc Mộc Nhai", (s) => s.dungeon?.best || 0, 50000, { atk: 0.04, hp: 0.04 }, "#ff5a5a"),
  _tt("cd_combo25", "Liên Kích Sơ Thành", "chiendau", 1, "Đạt combo x25 trong một trận", (s) => s.combo?.best || 0, 25),
  _tt("cd_combo50", "Liên Hoàn Bất Tuyệt", "chiendau", 2, "Đạt combo x50 trong một trận", (s) => s.combo?.best || 0, 50),
  _tt("cd_combo100", "Bách Liên Kích", "chiendau", 3, "Đạt combo x100 trong một trận", (s) => s.combo?.best || 0, 100),
  _tt("cd_combo150", "Liên Kích Tông Sư", "chiendau", 4, "Đạt combo x150 trong một trận", (s) => s.combo?.best || 0, 150),
  _tt("cd_combo200", "Vạn Kích Quy Tông", "chiendau", 6, "Đạt combo x200 trong một trận", (s) => s.combo?.best || 0, 200),
  _tt("cd_chain10", "Liên Chiêu Sơ Ngộ", "chiendau", 1, "Kích hoạt 10 chuỗi liên chiêu môn phái", (s) => s.combo?.chains || 0, 10),
  _tt("cd_chain50", "Liên Chiêu Tông Sư", "chiendau", 3, "Kích hoạt 50 chuỗi liên chiêu môn phái", (s) => s.combo?.chains || 0, 50),
  _tt("cd_joint50", "Hợp Kích Vô Song", "chiendau", 3, "Kích hoạt 50 hợp kích (duyên phận/ngũ hành/vai trò)", (s) => (s.combo?.joints || 0) + (s.combo?.elem || 0) + (s.combo?.role || 0), 50),
  _tt("cd_dun1", "Phụ Bản Sơ Chiến", "chiendau", 1, "Qua 1 phụ bản boss", (s) => Object.keys(s.dungeon2?.cleared || {}).length, 1),
  _tt("cd_dun3", "Phụ Bản Thợ Săn", "chiendau", 2, "Qua 3 phụ bản boss", (s) => Object.keys(s.dungeon2?.cleared || {}).length, 3),
  _tt("cd_dun5", "Diệt Ma Tiên Phong", "chiendau", 3, "Qua 5 phụ bản boss", (s) => Object.keys(s.dungeon2?.cleared || {}).length, 5),
  _tt("cd_dun10", "Thập Bản Xưng Hùng", "chiendau", 5, "Qua cả 10 phụ bản boss tới cấp 200", (s) => Object.keys(s.dungeon2?.cleared || {}).length, 10),
  _tt("cd_tower10", "Đoạt Đỉnh Sơ Thành", "chiendau", 2, "Leo tới tầng 10 Đoạt Đỉnh Công Phá", (s) => s.tower?.best || 0, 10),
  _tt("cd_tower20", "Đoạt Đỉnh Cao Thủ", "chiendau", 3, "Leo tới tầng 20 Đoạt Đỉnh Công Phá", (s) => s.tower?.best || 0, 20),
  _tt("cd_tower35", "Lăng Tuyệt Đỉnh", "chiendau", 4, "Leo tới tầng 35 Đoạt Đỉnh Công Phá", (s) => s.tower?.best || 0, 35),
  _tt("cd_tower50", "Đoạt Đỉnh Chí Tôn", "chiendau", 5, "Leo tới tầng 50 Đoạt Đỉnh Công Phá", (s) => s.tower?.best || 0, 50),
  _tt("cd_arena1500", "Luận Kiếm Cao Thủ", "chiendau", 2, "Đạt 1.500 điểm luận kiếm", (s) => s.arena?.pts || 0, 1500),
  _tt("cd_arena2000", "Hoa Sơn Luận Kiếm", "chiendau", 4, "Đạt 2.000 điểm luận kiếm", (s) => s.arena?.pts || 0, 2000),
  _tt("cd_win10", "Sơ Chiến Lôi Đài", "chiendau", 1, "Thắng luận kiếm 10 trận", (s) => s.arena?.win || 0, 10),
  _tt("cd_win50", "Chiến Tích Huy Hoàng", "chiendau", 3, "Thắng luận kiếm 50 trận", (s) => s.arena?.win || 0, 50),
  _tt("cd_cup1", "Luận Kiếm Quán Quân", "chiendau", 3, "Vô địch Giải Luận Kiếm bracket 1 lần", (s) => s.bracket?.cups || 0, 1),
  _tt("cd_cup3", "Tam Quan Vương", "chiendau", 4, "Vô địch Giải Luận Kiếm bracket 3 lần", (s) => s.bracket?.cups || 0, 3),
  _tt("cd_cup10", "Thập Quan Vương", "chiendau", 5, "Vô địch Giải Luận Kiếm bracket 10 lần", (s) => s.bracket?.cups || 0, 10),
  _tt("cd_dmg200k", "Sát Thương Kinh Nhân", "chiendau", 3, "Gây 200.000 sát thương trong một trận phụ bản boss", _tBossDmg, 200000),
  _tt("cd_dmg2m", "Phá Thiên Sát Thương", "chiendau", 5, "Gây 2.000.000 sát thương trong một trận phụ bản boss", _tBossDmg, 2000000),
  _tt("cd_kill100", "Trừ Gian Diệt Bạo", "chiendau", 1, "Hạ 100 quái ở thế giới mở", (s) => s.kills || 0, 100),
  _tt("cd_kill1000", "Sát Phạt Quyết Đoán", "chiendau", 3, "Hạ 1.000 quái ở thế giới mở", (s) => s.kills || 0, 1000),
  /* ===== Sưu tầm (26) ===== */
  _tt("phuhao", "Phú Giáp Thiên Hạ", "suutam", 3, "Sở hữu 1.000.000 bạc", _tGold, 1000000, { def: 0.05 }, "#ffe14a"),
  _tt("minhchu", "Mộng Minh Chủ", "suutam", 6, "Tích lũy tiêu 5.000 KNB", (s) => s.vipSpent || 0, 5000, { atk: 0.08, hp: 0.08 }, "#ff4dff"),
  _tt("st_hero10", "Môn Đồ Đông Đúc", "suutam", 1, "Sở hữu 10 đệ tử", _tHeroN, 10),
  _tt("st_hero50", "Đệ Tử Như Vân", "suutam", 3, "Sở hữu 50 đệ tử", _tHeroN, 50),
  _tt("st_hero100", "Bách Đồ Triều Tông", "suutam", 4, "Sở hữu 100 đệ tử", _tHeroN, 100),
  _tt("st_hero200", "Anh Kiệt Quy Tâm", "suutam", 6, "Sở hữu cả 200 đệ tử", _tHeroN, 200),
  _tt("st_ss1", "Thần Tướng Giáng Lâm", "suutam", 2, "Sở hữu 1 đệ tử phẩm SS", _tSS, 1),
  _tt("st_ss5", "Ngũ Hổ Tướng", "suutam", 3, "Sở hữu 5 đệ tử phẩm SS", _tSS, 5),
  _tt("st_ss10", "Thập Đại Thần Tướng", "suutam", 4, "Sở hữu 10 đệ tử phẩm SS", _tSS, 10),
  _tt("st_ss35", "Thần Tướng Như Vân", "suutam", 6, "Sở hữu cả 35 đệ tử phẩm SS", _tSS, 35),
  _tt("st_star5", "Đệ Tử Ngũ Tinh", "suutam", 3, "Có 1 đệ tử đạt 5 sao", _tStar5, 1),
  _tt("st_pet3", "Linh Thú Tam Hữu", "suutam", 2, "Thu phục 3 thần thú", (s) => Object.keys(s.pets || {}).length, 3),
  _tt("st_pet7", "Thất Linh Thú Chủ", "suutam", 4, "Thu phục cả 7 thần thú", (s) => Object.keys(s.pets || {}).length, 7),
  _tt("st_petlv10", "Thần Thú Sơ Thành", "suutam", 2, "Một thần thú đạt cấp 10", _tPetLv, 10),
  _tt("st_petlv30", "Thần Thú Viên Mãn", "suutam", 4, "Một thần thú đạt cấp 30", _tPetLv, 30),
  _tt("st_mount3", "Tuấn Mã Tam Thất", "suutam", 2, "Sở hữu 3 thú cưỡi", (s) => (s.mounts || []).length, 3),
  _tt("st_mount8", "Bát Tuấn Đồ", "suutam", 4, "Sở hữu cả 8 thú cưỡi", (s) => (s.mounts || []).length, 8),
  _tt("st_eq3_1", "Truyền Thuyết Sơ Hiện", "suutam", 2, "Sở hữu 1 trang bị phẩm Truyền thuyết trở lên", _tEqQ(3), 1),
  _tt("st_eq3_8", "Truyền Thuyết Mãn Thân", "suutam", 4, "Sở hữu 8 trang bị phẩm Truyền thuyết trở lên", _tEqQ(3), 8),
  _tt("st_eq4_1", "Hoàng Kim Sơ Hiện", "suutam", 3, "Sở hữu 1 trang bị phẩm Hoàng kim", _tEqQ(4), 1),
  _tt("st_eq4_4", "Hoàng Kim Chiến Giáp", "suutam", 5, "Sở hữu 4 trang bị phẩm Hoàng kim", _tEqQ(4), 4),
  _tt("st_set4", "Bộ Phái Viên Mãn", "suutam", 3, "Một người mặc đủ 4 món cùng bộ trang bị phái", _tSetWorn, 4),
  _tt("st_plus10", "Cường Hóa Tông Sư", "suutam", 3, "Sở hữu trang bị cường hóa +10", _tPlus, 10),
  _tt("st_gold10m", "Kim Sơn Ngân Hải", "suutam", 4, "Sở hữu 10.000.000 bạc", _tGold, 10000000),
  _tt("st_vip10k", "Thiên Hạ Đệ Nhất Phú", "suutam", 5, "Tích lũy tiêu 10.000 KNB", (s) => s.vipSpent || 0, 10000),
  _tt("st_ingot5k", "Nguyên Bảo Đầy Kho", "suutam", 3, "Sở hữu 5.000 KNB trong tay", (s) => s.char?.ingot || 0, 5000),
  /* ===== Xã hội (16) ===== */
  _tt("xh_guild", "Bang Chúng Giang Hồ", "xahoi", 1, "Gia nhập hoặc lập bang hội", (s) => (s.guild ? 1 : 0), 1),
  _tt("xh_contrib500", "Cống Hiến Sơ Thành", "xahoi", 1, "Tích lũy 500 cống hiến bang hội", (s) => s.contrib || 0, 500),
  _tt("xh_contrib2000", "Bang Hội Trụ Cột", "xahoi", 2, "Tích lũy 2.000 cống hiến bang hội", (s) => s.contrib || 0, 2000),
  _tt("xh_contrib5000", "Bang Hội Nguyên Lão", "xahoi", 3, "Tích lũy 5.000 cống hiến bang hội", (s) => s.contrib || 0, 5000),
  _tt("xh_gskill5", "Võ Học Bang Hội", "xahoi", 2, "Học tổng 5 cấp kỹ năng bang hội", _tGuildSk, 5),
  _tt("xh_gskill15", "Bang Phái Tông Sư", "xahoi", 3, "Học tổng 15 cấp kỹ năng bang hội", _tGuildSk, 15),
  _tt("xh_vt1", "Tiêu Cục Sơ Hành", "xahoi", 1, "Hoàn thành 1 chuyến vận tiêu", (s) => s.vantieu?.total || 0, 1),
  _tt("xh_vt10", "Hộ Tiêu Cao Thủ", "xahoi", 2, "Hoàn thành 10 chuyến vận tiêu", (s) => s.vantieu?.total || 0, 10),
  _tt("xh_vt30", "Vạn Dặm Hộ Tiêu", "xahoi", 3, "Hoàn thành 30 chuyến vận tiêu", (s) => s.vantieu?.total || 0, 30),
  _tt("xh_vt100", "Tiêu Cục Tông Sư", "xahoi", 4, "Hoàn thành 100 chuyến vận tiêu", (s) => s.vantieu?.total || 0, 100),
  _tt("xh_chat10", "Hàn Huyên Giang Hồ", "xahoi", 1, "Gửi 10 tin nhắn chat", _tChatOwn, 10),
  _tt("xh_chat50", "Danh Chấn Diễn Đàn", "xahoi", 2, "Gửi 50 tin nhắn chat", _tChatOwn, 50),
  _tt("xh_sign7", "Thất Nhật Cần Tu", "xahoi", 1, "Điểm danh đủ 7 ngày (chuỗi sự kiện)", (s) => s.signN || 0, 7),
  _tt("xh_achv5", "Thành Tựu Sơ Thành", "xahoi", 1, "Nhận thưởng 5 thành tựu", (s) => Object.keys(s.achv || {}).length, 5),
  _tt("xh_achv15", "Thành Tựu Huy Hoàng", "xahoi", 2, "Nhận thưởng 15 thành tựu", (s) => Object.keys(s.achv || {}).length, 15),
  _tt("xh_achv30", "Công Thành Danh Toại", "xahoi", 4, "Nhận thưởng 30 thành tựu", (s) => Object.keys(s.achv || {}).length, 30)
];
/** Mộng Minh Chủ: mốc tích nạp / tiêu phí (giả lập, không có thanh toán thật) */
export const MMC_TOPUP = [[100, "Nạp lần đầu", [["ingot", 100], ["gaquay", 10], ["bitich", 2]]], [500, "Tích nạp 500", [["gold", 50000], ["linhdan", 50], ["ruongvang", 2]]], [2000, "Tích nạp 2.000", [["ingot", 500], ["ruongbaovat", 1], ["bitich", 5]]], [5000, "Tích nạp 5.000", [["gold", 500000], ["ruongbaovat", 2], ["boiduong", 100]]]];
export const MMC_SPEND = [[300, [["gaquay", 5]]], [1000, [["linhdan", 100], ["chiakhoa", 2]]], [3000, [["bitich", 3], ["ruongvang", 2]]], [8000, [["ruongbaovat", 2]]]];
export const MMC_PACKS = [[30000, 300], [60000, 600], [150000, 1600], [300000, 3300], [600000, 6800], [1500000, 18000]]; // [VNĐ, KNB]
export const MMC_CARDS = { tuan: { name: "Thẻ tuần", price: 50000, days: 7, now: 300, daily: 100 }, thang: { name: "Thẻ tháng", price: 150000, days: 30, now: 1000, daily: 150 } };
export const SECT_NAMES = ["Thiên Long Huynh Đệ", "Hỏa Long Gia", "Thái Cực Thành", "Bông Lai Kiếm Phái", "Đoàn Thạch Kiếm Phái", "Hàn Lâm Viện", "Phá Quân Nhai", "Tử Hà Kiếm Phái", "Trường Sinh Giáo", "Cửu Chuy TOP", "Thiên Ma Tiên Phật", "Hư Lão Ma", "Bắc Hải Đường", "Đoạt Hồn Trại", "Sát Long Môn", "Nghịch Thiên Các"];

/** chỉ số thú cưỡi (bản đầy đủ trong js/mount.js) */
export const MOUNT_BUFF = { xichtho: { atk: 0.04, hp: 0.02 }, bachlong: { atk: 0.02, hp: 0.04 }, otruy: { atk: 0.03, hp: 0.02 }, hoangphieu: { atk: 0.01, hp: 0.02 }, hanhuyet: { atk: 0.06, hp: 0.06 }, mama: { atk: 0.07, hp: 0.05 }, ngockylan: { atk: 0.05, hp: 0.07 }, hoadiem: { atk: 0.08, hp: 0.03 } };

/* ============ v0.7: mở rộng danh sách đệ tử (giống bảng đồ giám trong video) ============ */
[["vodanh", "Vô Danh Thần Tăng", "thieulam", 3, "ctrl", "hoathuong", [0.85, 0.8, 0.7], "Bát Nhã Chưởng", "all", 1.3, false],
 ["tamphong", "Trương Tam Phong", "thieulam", 3, "tank", "vosu", [1.15, 1.15, 1.15], "Thái Cực Quyền", "guard", 0, true],
 ["tieulongnu", "Tiểu Long Nữ", "ngami", 3, "dps", "kiemkhach", [1.25, 1.25, 1.3], "Ngọc Nữ Tố Tâm Kiếm", "all", 1.35, true],
 ["vuongnguyen", "Vương Ngữ Yên", "ngami", 1, "heal", "kiemkhach", [1.2, 1.05, 1.15], "Lang Hoàn Ngọc Động", "heal", 1.4, false],
 ["trieuman", "Triệu Mẫn", "ngami", 2, "ctrl", "kiemkhach", [1.2, 0.85, 0.9], "Thập Hương Nhuyễn Cân Tán", "stun", 1.5, false],
 ["quachtinh", "Quách Tĩnh", "caibang", 3, "tank", "hero", [0.95, 0.9, 0.75], "Hàng Long Hữu Hối", "row", 1.9, true],
 ["duongqua", "Dương Quá", "caibang", 3, "dps", "hero", [0.75, 0.75, 0.85], "Ảm Nhiên Tiêu Hồn Chưởng", "row", 2.0, true],
 ["thachphathien", "Thạch Phá Thiên", "caibang", 1, "dps", "hero", [1.05, 0.95, 0.8], "Thái Huyền Kinh", "single", 2.4, true],
 ["taton", "Tạ Tốn", "magiao", 2, "dps", "vosu", [1.2, 1.1, 0.9], "Thất Thương Quyền", "drain", 2.4, true],
 ["mdphuc", "Mộ Dung Phục", "magiao", 1, "dps", "hero", [0.9, 0.95, 1.15], "Đấu Chuyển Tinh Di", "single", 2.3, true],
 ["duongtieu", "Dương Tiêu", "magiao", 2, "tank", "vosu", [0.75, 0.7, 0.75], "Càn Khôn Đại Na Di", "guard", 0, true],
 ["aduongphong", "Âu Dương Phong", "ngudoc", 3, "dps", "vosu", [0.75, 0.95, 0.7], "Cáp Mô Công", "poison", 1.0, true],
 ["lymacsau", "Lý Mạc Sầu", "ngudoc", 2, "ctrl", "kiemkhach", [1.0, 0.8, 1.15], "Xích Luyện Thần Chưởng", "poison", 0.9, false],
 ["docobai", "Độc Cô Cầu Bại", "tieudao", 3, "dps", "kiemkhach", [0.7, 0.75, 0.9], "Độc Cô Cửu Kiếm", "all", 1.45, true],
 ["hoangduocsu", "Hoàng Dược Sư", "tieudao", 3, "ctrl", "vosu", [0.8, 1.05, 0.95], "Bích Hải Triều Sinh Khúc", "stun", 1.6, false],
 ["doandu", "Đoàn Dự", "tieudao", 2, "dps", "hero", [1.1, 1.05, 1.15], "Lục Mạch Thần Kiếm", "col", 2.2, false]
].forEach((a) => { const h = Hh(...a); HEROES.push(h); HERO[h.id] = h; });
FATES.push({ a: "duongqua", b: "tieulongnu", name: "Thần điêu hiệp lữ" }, { a: "quachtinh", b: "hoangdung", name: "Xạ điêu anh hùng" }, { a: "doandu", b: "vuongnguyen", name: "Si tình công tử" },
  { a: "mdphuc", b: "vuongnguyen", name: "Biểu huynh muội" }, { a: "doandu", b: "kieuphong", name: "Kết nghĩa kim lan" }, { a: "hoangduocsu", b: "hoangdung", name: "Đào Hoa phụ nữ" },
  { a: "aduongphong", b: "hoangduocsu", name: "Hoa Sơn luận kiếm" }, { a: "taton", b: "duongtieu", name: "Minh Giáo cựu bộ" }, { a: "docobai", b: "dongphuong", name: "Cầu bại khó cầu" }, { a: "lymacsau", b: "tieulongnu", name: "Cổ Mộ đồng môn" });

/* ============ v0.9: quái vật & boss mới (model có chuỗi combo) ============ */
Object.assign(FOES, {
  magiapnguu: { name: "Thiết Giáp Ma Ngưu", model: "monster1", tint: [1, 1, 1], role: "tank", melee: true, h: 2.1, monster: true },
  hacmama: { name: "Hắc Ma Mã", model: "ngua", tint: [1, 1, 1], role: "dps", melee: true, h: 1.9, monster: true },
  sontacdaulinh: { name: "Sơn Tặc Đầu Lĩnh", model: "naraka", tint: [1, 1, 1], role: "dps", melee: true, h: 2.0 },
  doathondaovuong: { name: "Đoạt Hồn Đao Vương", model: "naraka", tint: [1.1, 0.75, 0.7], role: "dps", melee: true, h: 2.7, skill: "row", lines: ["Đao của ta chưa từng tha ai!", "Các ngươi chịu chết đi!"] },
  manguuvuong: { name: "Ma Ngưu Vương", model: "monster1", tint: [0.85, 0.72, 0.66], role: "tank", melee: true, h: 3.2, skill: "all", monster: true, lines: ["Grừ… kẻ nào dám xâm phạm Ma Ngưu Động!", "Ta sẽ nghiền nát các ngươi!"] }
});
FOES.sonyeuvuong.minions = ["magiapnguu", "magiapnguu"]; FOES.hacphong.minions = ["hacmama", "hacmama"]; FOES.manguuvuong.minions = ["magiapnguu", "hacmama"]; FOES.doathondaovuong.minions = ["sontacdaulinh", "cuopduong"];
FOES.kimluan.lines = ["Hừ! Cuối cùng cũng bị các ngươi đuổi kịp.", "Chờ khi Thánh Giáo ta vào trung nguyên là lúc kết thúc của đám nhân sĩ các ngươi!"];
FOES.hacphong.lines = ["Kẻ nào dám xông vào Hắc Mộc Nhai!", "Hắc Phong Diệt Thế!"]; FOES.sonyeuvuong.lines = ["Ngửi thấy mùi người…", "Ăn thịt các ngươi!"];
FOES.nhacbatquan.lines = ["Tịch Tà Kiếm Pháp, thiên hạ vô địch!"]; FOES.dinhxuanthu.lines = ["Tinh Tú Lão Tiên pháp lực vô biên!"];
(() => { const S = (li, si, name, foe, boss) => { const st = LOCATIONS[li].stages[si]; Object.assign(st, { name, foe }); if (boss != null) st.boss = boss; };
  S(1, 2, "Sơn Tặc Đầu Lĩnh", "sontacdaulinh"); S(2, 2, "Thiết Giáp Ma Ngưu", "magiapnguu"); S(3, 4, "Hắc Ma Mã", "hacmama"); S(4, 3, "Đoạt Hồn Đao Vương", "doathondaovuong", true); S(4, 4, "Ma Ngưu Vương", "manguuvuong", true); })();

/** chỉ số thần thú (bản đầy đủ trong js/pets.js), nhân theo cấp pet */
export const PET_BUFF = { bachhac: { hp: 0.04 }, hoaho: { atk: 0.04 }, huyenquy: { def: 0.06 }, loiung: { atk: 0.03, crit: 0.03 }, kylan: { atk: 0.06, hp: 0.06 }, thanhlong: { atk: 0.05, crit: 0.03 }, chutuoc: { atk: 0.06 },
  bachho: { atk: 0.05, def: 0.04 }, thachquy: { def: 0.08, hp: 0.02 }, kimphuong: { hp: 0.05, crit: 0.02 }, banglong: { atk: 0.05, hp: 0.03 }, thienmabach: { hp: 0.05, def: 0.03 }, haclong: { atk: 0.07, crit: 0.02 } };
/* ===== v1.9: Thần thú cấp 1→200 (save cũ cấp ≤30 giữ nguyên cấp/exp, save key mvl_save_v1 không đổi) =====
   Hệ số sức mạnh: cấp ≤30 GIỮ NGUYÊN công thức cũ 1+0,08×(cấp−1) (cấp 30 = ×3,32, không nerf người chơi cũ);
   sau 30 tăng chậm dần về trần ×4,50: cấp 50 ×3,65 · 100 ×4,13 · 150 ×4,34 · 200 ×4,43 (kéo thẳng công thức cũ tới 200 sẽ là ×16,92).
   Exp lên cấp: cấp <30 giữ 100×cấp như cũ; từ 30: 3.000+40×(cấp−30) (cấp 100 cần 5.800, cấp 199 cần 9.760).
   Tổng exp 1→200 = 1.128.100 ≈ 141 Thần Quả (8.000 exp) / 565 Bàn Đào (2.000) — dùng Linh Quả bậc cao, không bắt ăn chục nghìn quả thường. */
export const PET_MAX_LV = 200;
export const petLvMul = (lv = 1) => { lv = Math.max(1, Math.min(PET_MAX_LV, lv || 1));
  return lv <= 30 ? 1 + 0.08 * (lv - 1) : 3.32 + 1.18 * (1 - Math.exp(-(lv - 30) / 60)); };
export const petExpNeed = (lv) => (lv >= PET_MAX_LV ? 0 : lv < 30 ? 100 * lv : 3000 + 40 * (lv - 30));
export const petExpToMax = (lv, exp = 0) => { let t = -Math.max(0, exp || 0);
  for (let l = Math.max(1, lv || 1); l < PET_MAX_LV; l++) t += petExpNeed(l); return Math.max(0, t); };
/** mốc tiến hóa/thức tỉnh: skillMul nhân uy lực kỹ năng trong trận, team = buff phẳng Công/Máu/Thủ cả đội (Bạo = team/2) */
export const PET_EVO = [
  { lv: 50, tier: 1, name: "Thức Tỉnh I", skillMul: 1.05, team: 0.01, color: "#7ff0a0" },
  { lv: 100, tier: 2, name: "Thức Tỉnh II", skillMul: 1.10, team: 0.02, color: "#6ac8ff" },
  { lv: 150, tier: 3, name: "Thức Tỉnh III", skillMul: 1.15, team: 0.03, color: "#c46cff" },
  { lv: 200, tier: 4, name: "Thần Thoại", skillMul: 1.25, team: 0.05, color: "#ffe14a" }];
export const petEvo = (lv = 1) => { let cur = { tier: 0, name: "Linh Thú", skillMul: 1, team: 0, color: null, next: PET_EVO[0] };
  PET_EVO.forEach((e, i) => { if ((lv || 1) >= e.lv) cur = { ...e, next: PET_EVO[i + 1] || null }; }); return cur; };
/** kế hoạch cho ăn: tiers=[[id,exp/quả,số có]...], maxFruits=số quả tối đa (Infinity = ăn tối đa), remaining=exp còn thiếu tới cấp 200.
    Ăn thường dùng quả bậc thấp trước (giữ quả bậc cao); khi sắp max thì chọn tổ hợp vừa đủ, phí exp ít nhất. */
export function petFeedPlan(tiers, maxFruits, remaining) {
  const avail = tiers.filter((t) => t[2] > 0), use = {}; let fruits = 0, gain = 0;
  const take = (id, exp, n) => { if (n > 0) { use[id] = (use[id] || 0) + n; fruits += n; gain += n * exp; } };
  if (!avail.length || !(maxFruits > 0) || remaining <= 0) return { use, fruits, gain, waste: 0 };
  const asc = [...avail].sort((a, b) => a[1] - b[1]);
  let smallGain = 0, smallCount = 0;
  for (const [, exp, c] of asc) { const n = Math.min(c, maxFruits - smallCount); smallGain += n * exp; smallCount += n; if (smallCount >= maxFruits) break; }
  if (smallGain <= remaining) { let left = maxFruits;
    for (const [id, exp, c] of asc) { const n = Math.min(c, left); take(id, exp, n); left -= n; if (!left) break; } }
  else { const counts = {}; let need = remaining, left = maxFruits;
    for (const [id, exp, c] of [...asc].reverse()) { if (exp > need) continue;
      const n = Math.min(c, left, Math.floor(need / exp)); if (n) { counts[id] = n; need -= n * exp; left -= n; } }
    if (need > 0 && left > 0) { const cand = asc.find(([id, exp, c]) => exp >= need && (counts[id] || 0) < c);
      if (cand) { counts[cand[0]] = (counts[cand[0]] || 0) + 1; need = 0; } }
    if (need > 0) { let l = maxFruits; for (const [id, exp, c] of asc) { const n = Math.min(c, l); take(id, exp, n); l -= n; if (!l) break; } }
    else for (const [id, exp] of avail) take(id, exp, counts[id] || 0); }
  return { use, fruits, gain, waste: Math.max(0, gain - remaining) };
}
/** cộng exp cho thần thú {lv,exp} (sửa tại chỗ), chặn cấp 200, exp thừa ở cấp 200 bị bỏ (wasted) */
export function petGainExp(pet, gain) { const before = petEvo(pet.lv).tier; let up = 0;
  pet.exp = Math.max(0, pet.exp || 0) + Math.max(0, gain || 0);
  while (pet.lv < PET_MAX_LV && pet.exp >= petExpNeed(pet.lv)) { pet.exp -= petExpNeed(pet.lv); pet.lv++; up++; }
  let wasted = 0; if (pet.lv >= PET_MAX_LV) { wasted = pet.exp; pet.exp = 0; }
  const evo = petEvo(pet.lv); return { up, wasted, evo, evoUp: evo.tier > before }; }
ITEMS.linhqua = { name: "Linh Quả", icon: "🍑", type: "mat", desc: "Thức ăn cho thần thú, mỗi quả +100 kinh nghiệm thần thú.", price: 20, stack: 9999 };
/** võ công lắp cho Đoạt Đỉnh Công Phá: 3 ô mỗi đệ tử (Chiêu thức / Nội công / Bộ pháp) */
export const TOWER_SKILLS = [
  { id: "lanhngao", name: "Lãnh Ngạo Kiếm Tuyệt", type: "chieu", q: 3, eff: { atk: 0.12 }, txt: "Quần thể" }, { id: "docco", name: "Độc Cô Cửu Kiếm", type: "chieu", q: 3, eff: { atk: 0.1, crit: 0.05 }, txt: "Quần thể" },
  { id: "thiendia", name: "Thiên Địa Vô Cực", type: "chieu", q: 2, eff: { atk: 0.08 }, txt: "Quần thể" }, { id: "sutu", name: "Sư Tử Hống", type: "chieu", q: 2, eff: { atk: 0.06, hp: 0.04 }, txt: "Quần thể" },
  { id: "doantinh", name: "Đoạn Tình Thất Tuyệt", type: "chieu", q: 1, eff: { atk: 0.06 }, txt: "Đơn thể" }, { id: "hoiphong", name: "Hồi Phong Lạc Nhạn", type: "chieu", q: 1, eff: { atk: 0.05, crit: 0.02 }, txt: "Đơn thể" },
  { id: "cuuduong", name: "Cửu Dương Thần Công", type: "noi", q: 3, eff: { hp: 0.14 }, txt: "Nội công" }, { id: "quyhoa", name: "Quỳ Hoa Bảo Điển", type: "noi", q: 3, eff: { hp: 0.08, crit: 0.05 }, txt: "Nội công" },
  { id: "cankhon", name: "Càn Khôn Đại Na Di", type: "noi", q: 2, eff: { hp: 0.08, def: 0.06 }, txt: "Nội công" }, { id: "thuanduong", name: "Thuần Dương Vô Cực", type: "noi", q: 2, eff: { hp: 0.1 }, txt: "Nội công" },
  { id: "tieuvotuong", name: "Tiểu Vô Tướng Công", type: "noi", q: 1, eff: { hp: 0.06 }, txt: "Nội công" }, { id: "hapting", name: "Hấp Tinh Đại Pháp", type: "noi", q: 3, eff: { hp: 0.06, lifesteal: 0.08 }, txt: "Nội công" },
  { id: "langba", name: "Lăng Ba Vi Bộ", type: "bo", q: 3, eff: { dodge: 0.1, spd: 10 }, txt: "Bộ pháp" }, { id: "bophong", name: "Bộ Phong Tróc Ảnh", type: "bo", q: 2, eff: { dodge: 0.06, spd: 8 }, txt: "Bộ pháp" },
  { id: "luuquang", name: "Lưu Quang Chuyển Thế", type: "bo", q: 2, eff: { spd: 12 }, txt: "Bộ pháp" }, { id: "langtuyet", name: "Lăng Tuyệt Vi", type: "bo", q: 1, eff: { dodge: 0.05 }, txt: "Bộ pháp" }
];
export const TOWER_SKILL = Object.fromEntries(TOWER_SKILLS.map((x) => [x.id, x]));
export const TS_TYPE = { chieu: ["Chiêu thức", "💥"], noi: ["Nội công", "🔵"], bo: ["Bộ pháp", "👣"] };

/* ============ v1.1: mở rộng giang hồ (địa danh mới, bộ trang bị, thành tựu) ============ */
Object.assign(FOES, {
  tuyetlang: { name: "Tuyết Lang", model: "quai", tint: [0.95, 1.05, 1.25], role: "dps", melee: true, h: 1.6, por: "f_sonyeu" },
  bangve: { name: "Băng Vệ", model: "hero", tint: [0.75, 0.9, 1.25], role: "tank", melee: true, h: 1.85, por: "f_maVe" },
  tuyetnu: { name: "Tuyết Nữ", model: "kiemkhach", tint: [0.9, 1.0, 1.3], role: "ctrl", melee: false, h: 1.75, por: "f_hacy" },
  auduongphong: { name: "Âu Dương Phong", model: "vosu", tint: [0.85, 0.95, 0.6], role: "ctrl", melee: false, h: 2.3, skill: "poison", por: "aduongphong", lines: ["Cáp Mô Công của lão phu, ai dám đỡ?", "Thiên hạ đệ nhất… phải là ta!"] },
  daohoa: { name: "Đào Hoa Đệ Tử", model: "kiemkhach", tint: [1.2, 0.85, 0.95], role: "dps", melee: true, h: 1.75, por: "f_kiemKhach" },
  coatrandon: { name: "Trận Pháp Cổ", model: "quai", tint: [0.7, 0.9, 0.7], role: "tank", melee: true, h: 2.0, por: "f_magiapnguu" },
  hoangduocsu: { name: "Hoàng Dược Sư", model: "kiemkhach", tint: [0.75, 1.05, 0.85], role: "ctrl", melee: false, h: 2.3, skill: "all", por: "hoangduocsu", lines: ["Đào Hoa Đảo không tiếp khách không mời.", "Ngọc Tiêu Kiếm Pháp — nghe cho rõ đây!"] },
  thanlong: { name: "Thần Long Sứ Giả", model: "naraka", tint: [0.8, 0.95, 1.2], role: "dps", melee: true, h: 2.6, skill: "row", por: "f_doathondaovuong", lines: ["Thần Long Giáo giáng lâm!", "Thuận ta thì sống, nghịch ta thì vong!"] }
});
FOES.auduongphong.minions = ["tuyetlang", "tuyetnu"];
FOES.hoangduocsu.minions = ["daohoa", "coatrandon"];
LOCATIONS.push(
  { id: "tuyetson", name: "Tuyết Sơn", x: 58, y: 27, need: 12, scene: "forest", stages: [ST("Tuyết Lang chặn lối", "tuyetlang", 31), ST("Băng Vệ tuần sơn", "bangve", 32), ST("Tuyết Nữ mê hồn", "tuyetnu", 33), ST("Đàn sói tuyết", "tuyetlang", 34), ST("Băng Vệ trưởng", "bangve", 35), ST("Âu Dương Phong", "auduongphong", 36, true)] },
  { id: "daohoa", name: "Đào Hoa Đảo", x: 25, y: 20, need: 14, scene: "courtyard", stages: [ST("Đào Hoa đệ tử", "daohoa", 37), ST("Trận pháp cổ", "coatrandon", 38), ST("Kiếm trận đào hoa", "daohoa", 39), ST("Thần Long sứ giả", "thanlong", 40), ST("Trận pháp biến hóa", "coatrandon", 41), ST("Hoàng Dược Sư", "hoangduocsu", 42, true)] }
);
/** bộ trang bị: mặc đủ 2/4 món cùng bộ → cộng chỉ số (áp dụng cho chưởng môn + đệ tử) */
export const EQ_SETS = [ // v1.7: mốc 2/4/6/8 món (mốc 6 và 8 mỗi mốc ≤6%); đủ 14 phái, id bộ = id phái
  { id: "thieulam", name: "Thiếu Lâm La Hán", color: "#ffb21a", b2: { hp: 0.06 }, b4: { def: 0.1, hp: 0.06 }, b6: { def: 0.05, hp: 0.04 }, b8: { hp: 0.06, def: 0.04 } },
  { id: "ngami", name: "Nga Mi Ỷ Thiên", color: "#ff6ad0", b2: { crit: 0.03 }, b4: { atk: 0.08, crit: 0.03 }, b6: { atk: 0.05, crit: 0.02 }, b8: { crit: 0.04, atk: 0.04 } },
  { id: "caibang", name: "Cái Bang Hàng Long", color: "#3ad84a", b2: { atk: 0.06 }, b4: { atk: 0.08, hp: 0.05 }, b6: { atk: 0.05, hp: 0.03 }, b8: { atk: 0.06, def: 0.03 } },
  { id: "magiao", name: "Ma Giáo Huyết Sát", color: "#ff4a3a", b2: { atk: 0.08 }, b4: { crit: 0.05, atk: 0.06 }, b6: { atk: 0.05, crit: 0.02 }, b8: { atk: 0.06, hp: 0.03 } },
  { id: "ngudoc", name: "Ngũ Độc Bách Cổ", color: "#2ae8b0", b2: { def: 0.06 }, b4: { hp: 0.1, def: 0.05 }, b6: { hp: 0.05, def: 0.03 }, b8: { def: 0.05, hp: 0.04 } },
  { id: "tieudao", name: "Tiêu Dao Bắc Minh", color: "#c46cff", b2: { hp: 0.08 }, b4: { atk: 0.06, def: 0.06 }, b6: { atk: 0.04, hp: 0.04 }, b8: { atk: 0.05, def: 0.04 } }
];
export const EQ_SET = Object.fromEntries(EQ_SETS.map((x) => [x.id, x]));
/** thành tựu: test(save) → [hiện tại, mục tiêu]; nhận thưởng 1 lần */
export const ACHIEVEMENTS = [
  { id: "a_lv10", name: "Tiểu thành", desc: "Chưởng môn đạt cấp 10", test: (s) => [s.char.lv, 10], reward: { gold: 20000, items: [["linhdan", 10]] } },
  { id: "a_lv25", name: "Danh chấn một phương", desc: "Chưởng môn đạt cấp 25", test: (s) => [s.char.lv, 25], reward: { ingot: 100, items: [["ruongbaovat", 1]] } },
  { id: "a_heroes6", name: "Đệ tử đầy nhà", desc: "Sở hữu 6 đệ tử", test: (s) => [Object.keys(s.heroes || {}).length, 6], reward: { gold: 30000, items: [["boiduong", 30]] } },
  { id: "a_heroes15", name: "Môn phái hưng thịnh", desc: "Sở hữu 15 đệ tử", test: (s) => [Object.keys(s.heroes || {}).length, 15], reward: { ingot: 200, items: [["bitich", 2]] } },
  { id: "a_trip3", name: "Hành hiệp giang hồ", desc: "Mở tới địa danh thứ 4", test: (s) => [s.trip.li + 1, 4], reward: { gold: 40000, items: [["gaquay", 5]] } },
  { id: "a_trip7", name: "Thiên hạ nhất thống", desc: "Mở tới Đào Hoa Đảo", test: (s) => [s.trip.li + 1, 7], reward: { ingot: 300, items: [["ruongbaovat", 2]] } },
  { id: "a_tower5", name: "Đăng phong tạo cực", desc: "Leo tới tầng 5 Đoạt Đỉnh", test: (s) => [s.tower?.best || 0, 5], reward: { items: [["linhqua", 20]], gold: 50000 } },
  { id: "a_tower10", name: "Đoạt Đỉnh cao thủ", desc: "Leo tới tầng 10 Đoạt Đỉnh", test: (s) => [s.tower?.best || 0, 10], reward: { ingot: 200, items: [["linhqua", 40]] } },
  { id: "a_arena10", name: "Luận kiếm mười thắng", desc: "Thắng luận kiếm 10 trận", test: (s) => [s.arena?.win || 0, 10], reward: { gold: 60000, items: [["stone", 20]] } },
  { id: "a_cup1", name: "Võ lâm minh chủ (giả lập)", desc: "Vô địch giải Luận Kiếm bracket 1 lần", test: (s) => [s.bracket?.cups || 0, 1], reward: { ingot: 150, items: [["ruongvang", 2], ["chiakhoa", 2]] } },
  { id: "a_pet10", name: "Thần thú trưởng thành", desc: "1 thần thú đạt cấp 10", test: (s) => [Math.max(0, ...Object.values(s.pets || {}).map((p) => p.lv || 0)), 10], reward: { items: [["linhqua", 30]] } },
  { id: "a_gold1m", name: "Phú giáp thiên hạ", desc: "Sở hữu 1.000.000 bạc", test: (s) => [s.char.gold, 1000000], reward: { ingot: 100 } },
  { id: "a_vantieu10", name: "Tiêu cục uy tín", desc: "Hoàn thành vận tiêu 10 chuyến", test: (s) => [s.vantieu?.total || 0, 10], reward: { gold: 100000, items: [["gaquay", 5]] } },
  { id: "a_kills100", name: "Trừ ma vệ đạo", desc: "Hạ 100 quái ở thế giới mở", test: (s) => [s.kills || 0, 100], reward: { items: [["stone", 30], ["book", 3]] } }
];
Object.assign(ITEMS, {
  tuyetlien: { name: "Tuyết Liên", icon: "❄️", type: "use", desc: "Hồi đầy thể lực + tăng kinh nghiệm chưởng môn.", stamina: 30, exp: 800, price: 120, stack: 99 },
  daotien: { name: "Đào Tiên", icon: "🍑", type: "use", desc: "Đào tiên Đào Hoa Đảo: đệ tử ra trận nhận nhiều kinh nghiệm.", heroExp: 1500, price: 150, stack: 99 }
});

/* ============ v1.2: mở 8 phái mới (Thiên Vương/Đường Môn/Thúy Yên/Thiên Nhẫn/Võ Đang/Côn Lôn/Minh Giáo/Đoàn Thị) + 3 đệ tử Ngũ Độc ============ */
// Chân dung đệ tử mới tái dùng ảnh sẵn có (trường por) để không thêm file binary/nặng game; ngoại hình 3D riêng theo phái ở js/looks.js.
const HEROES_V12 = [{"id": "duongdienchieu", "name": "Dương Diên Chiêu", "sect": "thienvuong", "q": 3, "role": "tank", "model": "hero", "tint": [1.15, 1.0, 0.75], "skill": {"name": "Thừa Long Thương Quyết", "kind": "row", "mult": 2.0}, "melee": true, "por": "kieuphong"}, {"id": "duongtongbao", "name": "Dương Tông Bảo", "sect": "thienvuong", "q": 2, "role": "dps", "model": "hero", "tint": [1.1, 0.95, 0.8], "skill": {"name": "Dương Gia Thương Pháp", "kind": "col", "mult": 2.1}, "melee": true, "por": "khatcai"}, {"id": "mocqueanh", "name": "Mộc Quế Anh", "sect": "thienvuong", "q": 2, "role": "ctrl", "model": "kiemkhach", "tint": [1.15, 0.85, 0.9], "skill": {"name": "Phá Thiên Môn Trận", "kind": "stun", "mult": 1.8}, "melee": false, "por": "dietuyet"}, {"id": "duongthiettam", "name": "Dương Thiết Tâm", "sect": "thienvuong", "q": 1, "role": "tank", "model": "vosu", "tint": [1.0, 0.9, 0.75], "skill": {"name": "Dương Gia Thiết Thương", "kind": "single", "mult": 2.6}, "melee": true, "por": "giacvien"}, {"id": "mucniemtu", "name": "Mục Niệm Từ", "sect": "thienvuong", "q": 1, "role": "heal", "model": "kiemkhach", "tint": [1.15, 1.0, 0.9], "skill": {"name": "Niệm Từ Hồi Xuân", "kind": "heal", "mult": 1.4}, "melee": false, "por": "chichiNhuoc"}, {"id": "duongkhang", "name": "Dương Khang", "sect": "thienvuong", "q": 1, "role": "dps", "model": "hero", "tint": [1.05, 0.85, 0.7], "skill": {"name": "Thiên Vương Bá Thương", "kind": "single", "mult": 2.8}, "melee": true, "por": "nhamnga"}, {"id": "baotichnhuoc", "name": "Bao Tích Nhược", "sect": "thienvuong", "q": 0, "role": "heal", "model": "kiemkhach", "tint": [1.1, 1.0, 0.95], "skill": {"name": "Tích Nhược An Thần", "kind": "heal", "mult": 1.2}, "melee": false, "por": "kyhieuphu"}, {"id": "duongvanquang", "name": "Dương Văn Quảng", "sect": "thienvuong", "q": 0, "role": "dps", "model": "hero", "tint": [1.05, 0.95, 0.8], "skill": {"name": "Hồi Phong Lạc Nhạn", "kind": "row", "mult": 1.8}, "melee": true, "por": "giaodo"}, {"id": "duongngaothien", "name": "Đường Ngạo Thiên", "sect": "duongmon", "q": 3, "role": "dps", "model": "kiemkhach", "tint": [0.8, 1.05, 0.75], "skill": {"name": "Bạo Vũ Lê Hoa Châm", "kind": "all", "mult": 1.4}, "melee": false, "por": "detungami"}, {"id": "duonganh", "name": "Đường Ảnh", "sect": "duongmon", "q": 2, "role": "ctrl", "model": "hero", "tint": [0.75, 0.9, 0.8], "skill": {"name": "Truy Tâm Tiễn", "kind": "stun", "mult": 1.9}, "melee": false, "por": "hathiet"}, {"id": "duongtieuduong", "name": "Đường Tiểu Đường", "sect": "duongmon", "q": 2, "role": "heal", "model": "kiemkhach", "tint": [0.95, 1.15, 0.85], "skill": {"name": "Giải Độc Hoàn Hồn Tán", "kind": "heal", "mult": 1.5}, "melee": false, "por": "hoangdung"}, {"id": "duongphiyen", "name": "Đường Phi Yến", "sect": "duongmon", "q": 1, "role": "dps", "model": "kiemkhach", "tint": [0.9, 1.1, 0.8], "skill": {"name": "Loạn Hoàn Kích", "kind": "col", "mult": 2.0}, "melee": false, "por": "dongphuong"}, {"id": "duongbatnhiem", "name": "Đường Bất Nhiễm", "sect": "duongmon", "q": 1, "role": "tank", "model": "vosu", "tint": [0.85, 1.0, 0.75], "skill": {"name": "Thiên La Địa Võng", "kind": "guard", "mult": 0}, "melee": true, "por": "hongthat"}, {"id": "duonglang", "name": "Đường Lãng", "sect": "duongmon", "q": 1, "role": "ctrl", "model": "hero", "tint": [0.8, 1.05, 0.7], "skill": {"name": "Mê Ảnh Tung", "kind": "poison", "mult": 0.9}, "melee": false, "por": "dongtu"}, {"id": "duongthiet", "name": "Đường Thiết", "sect": "duongmon", "q": 0, "role": "dps", "model": "hero", "tint": [0.9, 0.95, 0.8], "skill": {"name": "Thiết Liên Tử", "kind": "single", "mult": 2.3}, "melee": false, "por": "thietchien"}, {"id": "duongtuyet", "name": "Đường Tuyết", "sect": "duongmon", "q": 0, "role": "heal", "model": "kiemkhach", "tint": [1.0, 1.1, 0.95], "skill": {"name": "Thanh Tâm Giải Độc", "kind": "heal", "mult": 1.25}, "melee": false, "por": "doanhdoanh"}, {"id": "lamtrieuanh", "name": "Lâm Triều Anh", "sect": "thuyyen", "q": 3, "role": "dps", "model": "kiemkhach", "tint": [1.1, 1.1, 1.25], "skill": {"name": "Ngọc Nữ Kiếm Pháp", "kind": "all", "mult": 1.4}, "melee": true, "por": "lamphuong"}, {"id": "trinhanh", "name": "Trình Anh", "sect": "thuyyen", "q": 2, "role": "heal", "model": "kiemkhach", "tint": [0.95, 1.1, 1.15], "skill": {"name": "Bích Hải Hồi Xuân", "kind": "heal", "mult": 1.5}, "melee": false, "por": "lythuthuy"}, {"id": "lucvosong", "name": "Lục Vô Song", "sect": "thuyyen", "q": 2, "role": "ctrl", "model": "kiemkhach", "tint": [0.9, 1.0, 1.2], "skill": {"name": "Băng Phách Ngân Châm", "kind": "poison", "mult": 0.9}, "melee": false, "por": "tieudaode"}, {"id": "quachphu", "name": "Quách Phù", "sect": "thuyyen", "q": 1, "role": "tank", "model": "kiemkhach", "tint": [1.05, 0.95, 1.1], "skill": {"name": "Việt Nữ Kiếm Hộ Thể", "kind": "guard", "mult": 0}, "melee": true, "por": "lientinh"}, {"id": "congtonlucngac", "name": "Công Tôn Lục Ngạc", "sect": "thuyyen", "q": 1, "role": "heal", "model": "kiemkhach", "tint": [0.95, 1.15, 1.05], "skill": {"name": "Tuyệt Tình Hồi Xuân", "kind": "heal", "mult": 1.4}, "melee": false, "por": "achau"}, {"id": "anly", "name": "Ân Ly", "sect": "thuyyen", "q": 1, "role": "dps", "model": "kiemkhach", "tint": [0.85, 1.05, 1.15], "skill": {"name": "Băng Tuyết Song Đao", "kind": "single", "mult": 2.6}, "melee": true, "por": "tieulongnu"}, {"id": "vuthanhanh", "name": "Vũ Thanh Anh", "sect": "thuyyen", "q": 0, "role": "ctrl", "model": "kiemkhach", "tint": [0.9, 1.05, 1.2], "skill": {"name": "Phù Vân Tán Tuyết", "kind": "stun", "mult": 1.5}, "melee": true, "por": "vuongnguyen"}, {"id": "hantieuanh", "name": "Hàn Tiểu Oanh", "sect": "thuyyen", "q": 0, "role": "dps", "model": "kiemkhach", "tint": [1.0, 1.0, 1.1], "skill": {"name": "Việt Nữ Kiếm", "kind": "single", "mult": 2.3}, "melee": true, "por": "trieuman"}, {"id": "hoannhanhongliet", "name": "Hoàn Nhan Hồng Liệt", "sect": "thiennhan", "q": 3, "role": "dps", "model": "hero", "tint": [1.25, 0.8, 0.7], "skill": {"name": "Liệt Hỏa Tình Thiên", "kind": "all", "mult": 1.45}, "melee": false, "por": "quachtinh"}, {"id": "cuuthiennhan", "name": "Cừu Thiên Nhận", "sect": "thiennhan", "q": 2, "role": "tank", "model": "vosu", "tint": [1.1, 0.85, 0.75], "skill": {"name": "Thiết Chưởng Thủy Thượng Phiêu", "kind": "row", "mult": 2.0}, "melee": true, "por": "totinhha"}, {"id": "linhtrithuongnhan", "name": "Linh Trí Thượng Nhân", "sect": "thiennhan", "q": 2, "role": "ctrl", "model": "hoathuong", "tint": [1.15, 0.8, 0.7], "skill": {"name": "Đại Thủ Ấn", "kind": "stun", "mult": 1.8}, "melee": true, "por": "huyentu"}, {"id": "banhlienho", "name": "Bành Liên Hổ", "sect": "thiennhan", "q": 1, "role": "dps", "model": "hero", "tint": [1.15, 0.9, 0.75], "skill": {"name": "Thiên Thủ Nhân Đồ", "kind": "single", "mult": 2.7}, "melee": true, "por": "duongqua"}, {"id": "sathongthien", "name": "Sa Thông Thiên", "sect": "thiennhan", "q": 1, "role": "tank", "model": "vosu", "tint": [1.05, 0.85, 0.8], "skill": {"name": "Di Sơn Điền Hải", "kind": "guard", "mult": 0}, "melee": true, "por": "tamphong"}, {"id": "luongtuong", "name": "Lương Tử Ông", "sect": "thiennhan", "q": 1, "role": "heal", "model": "vosu", "tint": [0.95, 1.05, 0.8], "skill": {"name": "Tham Tiên Linh Dược", "kind": "heal", "mult": 1.4}, "melee": false, "por": "taton"}, {"id": "hauthonghai", "name": "Hầu Thông Hải", "sect": "thiennhan", "q": 0, "role": "dps", "model": "hero", "tint": [1.1, 0.9, 0.8], "skill": {"name": "Tam Đầu Giao Xoa", "kind": "col", "mult": 1.9}, "melee": true, "por": "thachphathien"}, {"id": "cuuthientruong", "name": "Cừu Thiên Trượng", "sect": "thiennhan", "q": 0, "role": "ctrl", "model": "vosu", "tint": [1.0, 0.85, 0.75], "skill": {"name": "Thiết Chưởng Giả Diện", "kind": "stun", "mult": 1.5}, "melee": true, "por": "duongtieu"}, {"id": "truongvoky", "name": "Trương Vô Kỵ", "sect": "vodang", "q": 3, "role": "dps", "model": "kiemkhach", "tint": [1.0, 1.05, 1.2], "skill": {"name": "Thái Cực Kiếm", "kind": "col", "mult": 2.2}, "melee": true, "por": "lymacsau"}, {"id": "tongvienkieu", "name": "Tống Viễn Kiều", "sect": "vodang", "q": 2, "role": "tank", "model": "vosu", "tint": [0.95, 1.0, 1.15], "skill": {"name": "Thuần Dương Vô Cực Công", "kind": "guard", "mult": 0}, "melee": true, "por": "aduongphong"}, {"id": "truongthuyson", "name": "Trương Thúy Sơn", "sect": "vodang", "q": 2, "role": "dps", "model": "kiemkhach", "tint": [0.9, 1.0, 1.2], "skill": {"name": "Ngân Câu Thiết Họa", "kind": "single", "mult": 2.9}, "melee": true, "por": "docobai"}, {"id": "dulienchau", "name": "Du Liên Châu", "sect": "vodang", "q": 1, "role": "dps", "model": "kiemkhach", "tint": [0.95, 1.05, 1.1], "skill": {"name": "Võ Đang Kiếm Trận", "kind": "row", "mult": 1.9}, "melee": true, "por": "dietuyet"}, {"id": "dudainham", "name": "Du Đại Nham", "sect": "vodang", "q": 1, "role": "tank", "model": "vosu", "tint": [0.9, 0.95, 1.05], "skill": {"name": "Hổ Trảo Tuyệt Hộ Thủ", "kind": "stun", "mult": 1.7}, "melee": true, "por": "hoangduocsu"}, {"id": "anledinh", "name": "Ân Lê Đình", "sect": "vodang", "q": 1, "role": "heal", "model": "kiemkhach", "tint": [1.0, 1.05, 1.15], "skill": {"name": "Thái Cực Hồi Nguyên", "kind": "heal", "mult": 1.45}, "melee": false, "por": "chichiNhuoc"}, {"id": "mocthanhcoc", "name": "Mạc Thanh Cốc", "sect": "vodang", "q": 0, "role": "dps", "model": "kiemkhach", "tint": [0.95, 1.0, 1.1], "skill": {"name": "Mạc Gia Kiếm Pháp", "kind": "single", "mult": 2.4}, "melee": true, "por": "kyhieuphu"}, {"id": "tongthanhthu", "name": "Tống Thanh Thư", "sect": "vodang", "q": 0, "role": "ctrl", "model": "kiemkhach", "tint": [0.9, 1.0, 1.15], "skill": {"name": "Thê Vân Tung", "kind": "stun", "mult": 1.5}, "melee": true, "por": "detungami"}, {"id": "hatucdao", "name": "Hà Túc Đạo", "sect": "conlon", "q": 3, "role": "ctrl", "model": "vosu", "tint": [0.9, 0.95, 1.2], "skill": {"name": "Cầm Kỳ Kiếm Tam Tuyệt", "kind": "stun", "mult": 2.0}, "melee": false, "por": "giacvien"}, {"id": "hathaixung", "name": "Hà Thái Xung", "sect": "conlon", "q": 2, "role": "dps", "model": "kiemkhach", "tint": [0.95, 1.0, 1.15], "skill": {"name": "Lưỡng Nghi Kiếm Pháp", "kind": "col", "mult": 2.1}, "melee": true, "por": "hoangdung"}, {"id": "banthucnhan", "name": "Ban Thục Nhàn", "sect": "conlon", "q": 2, "role": "heal", "model": "kiemkhach", "tint": [1.0, 1.05, 1.15], "skill": {"name": "Thanh Phong Phù", "kind": "heal", "mult": 1.5}, "melee": false, "por": "dongphuong"}, {"id": "tayhoatu", "name": "Tây Hoa Tử", "sect": "conlon", "q": 1, "role": "dps", "model": "kiemkhach", "tint": [0.9, 1.0, 1.2], "skill": {"name": "Ngũ Lôi Chánh Pháp", "kind": "single", "mult": 2.6}, "melee": false, "por": "doanhdoanh"}, {"id": "vetunuong", "name": "Vệ Tứ Nương", "sect": "conlon", "q": 1, "role": "ctrl", "model": "kiemkhach", "tint": [0.95, 1.05, 1.2], "skill": {"name": "Cuồng Phong Sậu Điện", "kind": "stun", "mult": 1.7}, "melee": false, "por": "lamphuong"}, {"id": "totapchi", "name": "Tô Tập Chi", "sect": "conlon", "q": 1, "role": "tank", "model": "vosu", "tint": [0.9, 0.95, 1.1], "skill": {"name": "Côn Lôn Hộ Sơn Trận", "kind": "guard", "mult": 0}, "melee": true, "por": "hongthat"}, {"id": "chiemxuan", "name": "Chiêm Xuân", "sect": "conlon", "q": 0, "role": "heal", "model": "kiemkhach", "tint": [1.0, 1.05, 1.1], "skill": {"name": "Ngạo Tuyết Hồi Xuân", "kind": "heal", "mult": 1.3}, "melee": false, "por": "lythuthuy"}, {"id": "caotacthanh", "name": "Cao Tắc Thành", "sect": "conlon", "q": 0, "role": "dps", "model": "kiemkhach", "tint": [0.95, 1.0, 1.1], "skill": {"name": "Tấn Lôi Kiếm Pháp", "kind": "row", "mult": 1.8}, "melee": true, "por": "tieudaode"}, {"id": "duongdinhtien", "name": "Dương Đỉnh Thiên", "sect": "minhgiao", "q": 3, "role": "tank", "model": "vosu", "tint": [1.2, 0.85, 0.7], "skill": {"name": "Thánh Hỏa Hộ Thể", "kind": "guard", "mult": 0}, "melee": true, "por": "totinhha"}, {"id": "phamdao", "name": "Phạm Dao", "sect": "minhgiao", "q": 2, "role": "dps", "model": "kiemkhach", "tint": [1.15, 0.8, 0.75], "skill": {"name": "Quang Minh Hữu Sứ Kiếm", "kind": "single", "mult": 3.0}, "melee": true, "por": "lientinh"}, {"id": "vinhattieu", "name": "Vi Nhất Tiếu", "sect": "minhgiao", "q": 2, "role": "ctrl", "model": "hero", "tint": [0.85, 1.0, 0.9], "skill": {"name": "Thanh Dực Bức Vương Trảo", "kind": "drain", "mult": 2.5}, "melee": true, "por": "mdphuc"}, {"id": "anthienchinh", "name": "Ân Thiên Chính", "sect": "minhgiao", "q": 1, "role": "tank", "model": "vosu", "tint": [1.1, 0.95, 0.85], "skill": {"name": "Ưng Trảo Cầm Nã Thủ", "kind": "row", "mult": 2.0}, "melee": true, "por": "tamphong"}, {"id": "tieuchieu", "name": "Tiểu Chiêu", "sect": "minhgiao", "q": 1, "role": "heal", "model": "kiemkhach", "tint": [1.15, 1.0, 0.9], "skill": {"name": "Thánh Hỏa Hồi Xuân", "kind": "heal", "mult": 1.55}, "melee": false, "por": "achau"}, {"id": "chudien", "name": "Chu Điên", "sect": "minhgiao", "q": 1, "role": "dps", "model": "hero", "tint": [1.15, 0.85, 0.75], "skill": {"name": "Ngũ Tán Nhân Loạn Kích", "kind": "all", "mult": 1.3}, "melee": true, "por": "doandu"}, {"id": "banhhoanhngoc", "name": "Bành Oánh Ngọc", "sect": "minhgiao", "q": 0, "role": "heal", "model": "hoathuong", "tint": [1.1, 0.95, 0.8], "skill": {"name": "Di Lặc Hồi Xuân", "kind": "heal", "mult": 1.3}, "melee": false, "por": "taodia"}, {"id": "thuyetbatdac", "name": "Thuyết Bất Đắc", "sect": "minhgiao", "q": 0, "role": "dps", "model": "hero", "tint": [1.1, 0.9, 0.8], "skill": {"name": "Bố Đại Càn Khôn", "kind": "single", "mult": 2.4}, "melee": true, "por": "kieuphong"}, {"id": "doantrihung", "name": "Đoàn Trí Hưng", "sect": "doanthi", "q": 3, "role": "heal", "model": "hoathuong", "tint": [1.15, 1.05, 0.85], "skill": {"name": "Nhất Dương Chỉ Hồi Xuân", "kind": "heal", "mult": 1.6}, "melee": false, "por": "tieuhoa"}, {"id": "doandienkhanh", "name": "Đoàn Diên Khánh", "sect": "doanthi", "q": 2, "role": "dps", "model": "vosu", "tint": [0.8, 0.85, 0.95], "skill": {"name": "Nhất Dương Chỉ", "kind": "single", "mult": 2.9}, "melee": false, "por": "taton"}, {"id": "doanchinhthuan", "name": "Đoàn Chính Thuần", "sect": "doanthi", "q": 2, "role": "ctrl", "model": "hero", "tint": [1.05, 1.0, 0.9], "skill": {"name": "Đoàn Gia Kiếm Pháp", "kind": "stun", "mult": 1.8}, "melee": true, "por": "khatcai"}, {"id": "doanchinhminh", "name": "Đoàn Chính Minh", "sect": "doanthi", "q": 1, "role": "tank", "model": "hero", "tint": [1.1, 1.05, 0.9], "skill": {"name": "Đại Lý Hoàng Gia Hộ Thể", "kind": "guard", "mult": 0}, "melee": true, "por": "nhamnga"}, {"id": "daobachphuong", "name": "Đao Bạch Phượng", "sect": "doanthi", "q": 1, "role": "heal", "model": "kiemkhach", "tint": [1.15, 1.05, 1.0], "skill": {"name": "Bạch Phượng Hồi Xuân", "kind": "heal", "mult": 1.45}, "melee": false, "por": "tieulongnu"}, {"id": "caothangthai", "name": "Cao Thăng Thái", "sect": "doanthi", "q": 1, "role": "tank", "model": "vosu", "tint": [1.0, 0.95, 0.85], "skill": {"name": "Cao Gia Thương Pháp", "kind": "row", "mult": 1.9}, "melee": true, "por": "duongtieu"}, {"id": "chudanthan", "name": "Chu Đan Thần", "sect": "doanthi", "q": 0, "role": "dps", "model": "kiemkhach", "tint": [1.0, 1.0, 0.9], "skill": {"name": "Đan Thần Kiếm Pháp", "kind": "col", "mult": 1.9}, "melee": true, "por": "vuongnguyen"}, {"id": "bathienthach", "name": "Ba Thiên Thạch", "sect": "doanthi", "q": 0, "role": "ctrl", "model": "vosu", "tint": [0.95, 0.95, 0.85], "skill": {"name": "Thạch Cổ Chùy Pháp", "kind": "stun", "mult": 1.5}, "melee": false, "por": "aduongphong"}, {"id": "auduongkhac", "name": "Âu Dương Khắc", "sect": "ngudoc", "q": 1, "role": "dps", "model": "kiemkhach", "tint": [0.85, 1.05, 0.8], "skill": {"name": "Linh Xà Quyền Pháp", "kind": "poison", "mult": 0.9}, "melee": true, "por": "trieuman"}, {"id": "hahongduoc", "name": "Hà Hồng Dược", "sect": "ngudoc", "q": 2, "role": "heal", "model": "kiemkhach", "tint": [0.9, 1.1, 0.95], "skill": {"name": "Hồng Dược Giải Độc", "kind": "heal", "mult": 1.55}, "melee": false, "por": "lymacsau"}, {"id": "trinhlinhto", "name": "Trình Linh Tố", "sect": "ngudoc", "q": 1, "role": "heal", "model": "kiemkhach", "tint": [0.95, 1.15, 0.9], "skill": {"name": "Dược Vương Hồi Xuân", "kind": "heal", "mult": 1.45}, "melee": false, "por": "docobai"}];
for (const h of HEROES_V12) { const x = Hh(h.id, h.name, h.sect, h.q, h.role, h.model, h.tint, h.skill.name, h.skill.kind, h.skill.mult, h.melee); x.por = h.por; HEROES.push(x); HERO[h.id] = x; }
FATES.push(...[{"a": "duongdienchieu", "b": "duongtongbao", "name": "Dương môn hổ tướng"}, {"a": "duongthiettam", "b": "mucniemtu", "name": "Dương gia phu phụ"}, {"a": "duongkhang", "b": "mucniemtu", "name": "Mẫu tử tình thâm"}, {"a": "duongngaothien", "b": "duonganh", "name": "Đường Môn song sát"}, {"a": "duongtieuduong", "b": "duongphiyen", "name": "Đường gia tỷ muội"}, {"a": "lamtrieuanh", "b": "lucvosong", "name": "Cổ Mộ truyền nhân"}, {"a": "trinhanh", "b": "congtonlucngac", "name": "Tuyệt Tình tri kỷ"}, {"a": "hoannhanhongliet", "b": "cuuthiennhan", "name": "Kim quốc hộ quốc"}, {"a": "sathongthien", "b": "hauthonghai", "name": "Hoàng Hà sư huynh đệ"}, {"a": "truongvoky", "b": "truongthuyson", "name": "Phụ tử Võ Đang"}, {"a": "tongvienkieu", "b": "tongthanhthu", "name": "Tống gia phụ tử"}, {"a": "hathaixung", "b": "banthucnhan", "name": "Côn Lôn phu phụ"}, {"a": "hatucdao", "b": "hathaixung", "name": "Côn Lôn truyền thừa"}, {"a": "duongdinhtien", "b": "phamdao", "name": "Quang Minh tả hữu"}, {"a": "anthienchinh", "b": "vinhattieu", "name": "Tứ đại pháp vương"}, {"a": "tieuchieu", "b": "truongvoky", "name": "Thánh nữ Minh Giáo"}, {"a": "doantrihung", "b": "doandienkhanh", "name": "Đoàn gia ân oán"}, {"a": "doanchinhthuan", "b": "daobachphuong", "name": "Trấn Nam vương phi"}, {"a": "doanchinhminh", "b": "doanchinhthuan", "name": "Huynh đệ Đại Lý"}, {"a": "auduongkhac", "b": "aduongphong", "name": "Bạch Đà thúc điệt"}, {"a": "hahongduoc", "b": "lamphuong", "name": "Miêu Cương song giáo"}, {"a": "trinhlinhto", "b": "hahongduoc", "name": "Dược độc song tuyệt"}]);
SECT_LEADER["thienvuong"] = {"hero": "duongdienchieu", "text": "Dương Diên Chiêu - danh tướng Dương gia, thương pháp Thừa Long trấn giữ Thiên Vương Bang. Một cây thương, giữ vững biên cương.", "color": "#c8912a"};
EQ_SETS.push({"id": "thienvuong", "name": "Thiên Vương Thừa Long", "color": "#e8b13a", "b2": {"atk": 0.06}, "b4": {"atk": 0.06, "hp": 0.06}}); EQ_SET["thienvuong"] = EQ_SETS[EQ_SETS.length-1];
SECT_LEADER["duongmon"] = {"hero": "duongngaothien", "text": "Đường Ngạo Thiên - chưởng môn Đường Môn đất Thục, ám khí cơ quan thiên hạ vô song. Ra tay không để lại dấu vết.", "color": "#5a8a2a"};
EQ_SETS.push({"id": "duongmon", "name": "Đường Môn Bạo Vũ", "color": "#a8d83a", "b2": {"crit": 0.04}, "b4": {"atk": 0.08, "crit": 0.03}}); EQ_SET["duongmon"] = EQ_SETS[EQ_SETS.length-1];
SECT_LEADER["thuyyen"] = {"hero": "lamtrieuanh", "text": "Lâm Triều Anh - nữ hiệp tuyệt thế, song kiếm như tuyết giữa trời đông. Thúy Yên môn hạ, băng thanh ngọc khiết.", "color": "#2a9ad8"};
EQ_SETS.push({"id": "thuyyen", "name": "Thúy Yên Băng Tuyết", "color": "#6ad8ff", "b2": {"hp": 0.06}, "b4": {"def": 0.08, "hp": 0.05}}); EQ_SET["thuyyen"] = EQ_SETS[EQ_SETS.length-1];
SECT_LEADER["thiennhan"] = {"hero": "hoannhanhongliet", "text": "Hoàn Nhan Hồng Liệt - vương gia Kim quốc, lập Thiên Nhẫn giáo thu nạp kỳ nhân dị sĩ. Ma công liệt hỏa, đổi máu lấy sức mạnh.", "color": "#c83a1a"};
EQ_SETS.push({"id": "thiennhan", "name": "Thiên Nhẫn Liệt Hỏa", "color": "#ff6a2a", "b2": {"atk": 0.07}, "b4": {"crit": 0.04, "atk": 0.06}}); EQ_SET["thiennhan"] = EQ_SETS[EQ_SETS.length-1];
SECT_LEADER["vodang"] = {"hero": "truongvoky", "text": "Trương Vô Kỵ - đệ tử Võ Đang, thân mang Cửu Dương Thần Công và Thái Cực Kiếm ý. Công thủ toàn diện, lấy nhu thắng cương.", "color": "#2a6ac8"};
EQ_SETS.push({"id": "vodang", "name": "Võ Đang Thái Cực", "color": "#3a7bd5", "b2": {"def": 0.06}, "b4": {"hp": 0.07, "def": 0.06}}); EQ_SET["vodang"] = EQ_SETS[EQ_SETS.length-1];
SECT_LEADER["conlon"] = {"hero": "hatucdao", "text": "Hà Túc Đạo - Côn Lôn Tam Thánh, cầm kỳ kiếm tam tuyệt. Bùa chú gọi sấm, khống chế quần hùng.", "color": "#6a4ac8"};
EQ_SETS.push({"id": "conlon", "name": "Côn Lôn Ngũ Lôi", "color": "#7a5aff", "b2": {"crit": 0.03}, "b4": {"atk": 0.07, "def": 0.05}}); EQ_SET["conlon"] = EQ_SETS[EQ_SETS.length-1];
SECT_LEADER["minhgiao"] = {"hero": "duongdinhtien", "text": "Dương Đỉnh Thiên - giáo chủ Minh Giáo, Thánh Hỏa lệnh trong tay, quần hùng cúi đầu. Thánh hỏa thiêu đốt, quang minh trường tồn.", "color": "#e85a10"};
EQ_SETS.push({"id": "minhgiao", "name": "Minh Giáo Thánh Hỏa", "color": "#ff8a1a", "b2": {"atk": 0.06}, "b4": {"atk": 0.07, "hp": 0.05}}); EQ_SET["minhgiao"] = EQ_SETS[EQ_SETS.length-1];
SECT_LEADER["doanthi"] = {"hero": "doantrihung", "text": "Đoàn Trí Hưng - Nhất Đăng đại sư, Nhất Dương Chỉ cứu người hơn giết người. Đoàn Thị Đại Lý, chỉ pháp thiên hạ đệ nhất.", "color": "#b89a2a"};
EQ_SETS.push({"id": "doanthi", "name": "Đoàn Thị Nhất Dương", "color": "#e8d44a", "b2": {"hp": 0.07}, "b4": {"atk": 0.06, "hp": 0.06}}); EQ_SET["doanthi"] = EQ_SETS[EQ_SETS.length-1];
MVL_SECTS.push("thienvuong","duongmon","thuyyen","thiennhan","vodang","conlon","minhgiao","doanthi");
FACTIONS.chinh.sects.push("thienvuong","duongmon","thuyyen","vodang","conlon","doanthi");
FACTIONS.ta.sects.push("thiennhan","minhgiao");
/* v1.7: mốc 6/8 cho 8 bộ phái bổ sung ở trên (mỗi mốc ≤6%) */
Object.assign(EQ_SET.thienvuong, { b6: { atk: 0.05, def: 0.02 }, b8: { atk: 0.06, crit: 0.02 } });
Object.assign(EQ_SET.duongmon, { b6: { atk: 0.04, crit: 0.02 }, b8: { atk: 0.05, crit: 0.03 } });
Object.assign(EQ_SET.thuyyen, { b6: { atk: 0.04, def: 0.03 }, b8: { hp: 0.05, atk: 0.04 } });
Object.assign(EQ_SET.thiennhan, { b6: { atk: 0.05, hp: 0.02 }, b8: { crit: 0.04, atk: 0.04 } });
Object.assign(EQ_SET.vodang, { b6: { hp: 0.04, def: 0.04 }, b8: { atk: 0.05, def: 0.04 } });
Object.assign(EQ_SET.conlon, { b6: { atk: 0.04, hp: 0.03 }, b8: { atk: 0.06, def: 0.02 } });
Object.assign(EQ_SET.minhgiao, { b6: { atk: 0.05, crit: 0.02 }, b8: { atk: 0.06, hp: 0.03 } });
Object.assign(EQ_SET.doanthi, { b6: { atk: 0.04, def: 0.03 }, b8: { atk: 0.05, crit: 0.03 } });

/* ============ v1.2: lộ trình hành tẩu tới cấp 200 (16 địa danh mới sau Đào Hoa Đảo) ============ */
Object.assign(FOES, {"nhatnguyetve": {"name": "Nhật Nguyệt Vệ", "model": "hero", "tint": [1.1, 0.45, 0.45], "role": "tank", "melee": true, "h": 1.85, "skill": "row", "por": "f_maGiaoDo", "lines": []}, "hacmocsatthu": {"name": "Hắc Mộc Sát Thủ", "model": "kiemkhach", "tint": [0.45, 0.4, 0.55], "role": "dps", "melee": true, "h": 1.75, "skill": "single", "por": "f_hacy", "lines": []}, "nhatnguyetphap": {"name": "Nhật Nguyệt Pháp Sư", "model": "vosu", "tint": [0.85, 0.5, 0.9], "role": "ctrl", "melee": false, "h": 1.75, "skill": "stun", "por": "f_tuThu", "lines": []}, "boss_dongphuong": {"name": "Đông Phương Bất Bại", "model": "kiemkhach", "tint": [1.25, 0.7, 0.75], "role": "dps", "melee": true, "h": 2.3, "skill": "all", "por": "dongphuong", "lines": ["Hắc Mộc Nhai không phải nơi các ngươi muốn đến là đến.", "Kim thêu trong tay ta, nhanh hơn kiếm của các ngươi."]}, "hoasonkiemsi": {"name": "Hoa Sơn Kiếm Sĩ", "model": "kiemkhach", "tint": [0.8, 0.85, 1.0], "role": "dps", "melee": true, "h": 1.75, "skill": "single", "por": "f_kiemKhach", "lines": []}, "tuhadetu": {"name": "Tử Hà Đệ Tử", "model": "hero", "tint": [0.85, 0.6, 1.1], "role": "ctrl", "melee": false, "h": 1.7, "skill": "stun", "por": "f_phiTac", "lines": []}, "khitongcaothu": {"name": "Khí Tông Cao Thủ", "model": "vosu", "tint": [0.75, 0.8, 0.95], "role": "tank", "melee": true, "h": 1.85, "skill": "row", "por": "f_kechan", "lines": []}, "boss_phongthanhduong": {"name": "Phong Thanh Dương", "model": "kiemkhach", "tint": [0.85, 0.9, 1.0], "role": "dps", "melee": true, "h": 2.3, "skill": "all", "por": "docobai", "lines": ["Kiếm pháp trọng ở ý, không trọng ở chiêu.", "Để lão phu xem các ngươi phá Độc Cô Cửu Kiếm thế nào."]}, "thieulamlaohan": {"name": "Thiếu Lâm La Hán", "model": "hoathuong", "tint": [1.05, 0.9, 0.7], "role": "tank", "melee": true, "h": 1.85, "skill": "row", "por": "f_maVe", "lines": []}, "thieulamcontang": {"name": "Thiếu Lâm Côn Tăng", "model": "hoathuong", "tint": [0.95, 0.85, 0.7], "role": "dps", "melee": true, "h": 1.8, "skill": "stun", "por": "f_kechan", "lines": []}, "tangkinhthutang": {"name": "Tàng Kinh Thủ Tăng", "model": "vosu", "tint": [0.9, 0.9, 0.8], "role": "heal", "melee": false, "h": 1.75, "skill": "heal", "por": "f_tuThu", "lines": []}, "boss_huyentu": {"name": "Huyền Từ Phương Trượng", "model": "hoathuong", "tint": [1, 0.95, 0.85], "role": "tank", "melee": true, "h": 2.35, "skill": "row", "por": "huyentu", "lines": ["A Di Đà Phật, thí chủ dừng bước tại sơn môn.", "Muốn vào Tàng Kinh Các, trước hết qua được lão nạp."]}, "vodangkiemsi": {"name": "Võ Đang Kiếm Sĩ", "model": "kiemkhach", "tint": [0.9, 1.0, 1.2], "role": "dps", "melee": true, "h": 1.75, "skill": "col", "por": "f_kiemKhach", "lines": []}, "thaicucdaosi": {"name": "Thái Cực Đạo Sĩ", "model": "vosu", "tint": [0.95, 1.05, 1.15], "role": "ctrl", "melee": false, "h": 1.8, "skill": "stun", "por": "f_tuThu", "lines": []}, "chanvuvve": {"name": "Chân Vũ Vệ", "model": "hero", "tint": [0.85, 0.95, 1.1], "role": "tank", "melee": true, "h": 1.9, "skill": "guard", "por": "f_maVe", "lines": []}, "boss_tamphong": {"name": "Trương Tam Phong", "model": "vosu", "tint": [1.15, 1.15, 1.15], "role": "ctrl", "melee": true, "h": 2.4, "skill": "all", "por": "tamphong", "lines": ["Thái cực sinh lưỡng nghi, lấy nhu thắng cương.", "Các ngươi cứ ra tay, lão đạo chỉ mượn lực đả lực."]}, "ngamikiemni": {"name": "Nga Mi Kiếm Ni", "model": "kiemkhach", "tint": [1.1, 0.95, 1.1], "role": "dps", "melee": true, "h": 1.7, "skill": "single", "por": "detungami", "lines": []}, "ngamihophap": {"name": "Nga Mi Hộ Pháp", "model": "hero", "tint": [1.0, 0.9, 1.15], "role": "heal", "melee": false, "h": 1.75, "skill": "heal", "por": "kyhieuphu", "lines": []}, "kimdinhve": {"name": "Kim Đỉnh Vệ", "model": "kiemkhach", "tint": [0.9, 0.9, 1.05], "role": "tank", "melee": true, "h": 1.85, "skill": "row", "por": "f_kiemKhach", "lines": []}, "boss_diettuyet": {"name": "Diệt Tuyệt Sư Thái", "model": "kiemkhach", "tint": [0.85, 0.85, 0.95], "role": "dps", "melee": true, "h": 2.3, "skill": "single", "por": "dietuyet", "lines": ["Ỷ Thiên kiếm đã rút, không dung kẻ xâm phạm Nga Mi.", "Hôm nay bần ni thay trời hành đạo!"]}, "comodetu": {"name": "Cổ Mộ Đệ Tử", "model": "kiemkhach", "tint": [1.15, 1.15, 1.25], "role": "dps", "melee": true, "h": 1.7, "skill": "all", "por": "tieulongnu", "lines": []}, "ngocnukiemkhach": {"name": "Ngọc Nữ Kiếm Khách", "model": "kiemkhach", "tint": [1.05, 1.1, 1.2], "role": "ctrl", "melee": true, "h": 1.7, "skill": "stun", "por": "lientinh", "lines": []}, "hanbangve": {"name": "Hàn Băng Vệ", "model": "hero", "tint": [0.8, 0.95, 1.25], "role": "tank", "melee": true, "h": 1.9, "skill": "guard", "por": "f_maVe", "lines": []}, "boss_lymacsau": {"name": "Lý Mạc Sầu", "model": "kiemkhach", "tint": [1.0, 0.8, 1.15], "role": "ctrl", "melee": false, "h": 2.3, "skill": "poison", "por": "lymacsau", "lines": ["Hỏi thế gian tình là chi, mà khiến người sống chết có nhau?", "Ngọc Nữ Tâm Kinh, hôm nay ta nhất định lấy được!"]}, "tuyettinhve": {"name": "Tuyệt Tình Vệ", "model": "hero", "tint": [0.7, 0.9, 0.65], "role": "tank", "melee": true, "h": 1.85, "skill": "row", "por": "f_sontacdaulinh", "lines": []}, "tinhhoadocsu": {"name": "Tình Hoa Độc Sư", "model": "vosu", "tint": [0.65, 1.05, 0.6], "role": "ctrl", "melee": false, "h": 1.75, "skill": "poison", "por": "f_tuThu", "lines": []}, "congtonvve": {"name": "Công Tôn Gia Vệ", "model": "kiemkhach", "tint": [0.8, 0.95, 0.7], "role": "dps", "melee": true, "h": 1.8, "skill": "single", "por": "f_hacy", "lines": []}, "boss_congtonchi": {"name": "Công Tôn Chỉ", "model": "vosu", "tint": [0.85, 0.95, 0.8], "role": "dps", "melee": true, "h": 2.35, "skill": "row", "por": "mdphuc", "lines": ["Tuyệt Tình Cốc là nhà của ta, khách không mời phải chết.", "Tình hoa đã nở, các ngươi không còn đường lui."]}, "mongcokybinhtuong": {"name": "Mông Cổ Kỵ Binh", "model": "ngua", "tint": [1.05, 0.9, 0.8], "role": "dps", "melee": true, "h": 1.95, "skill": "row", "por": "f_hacmama", "lines": []}, "tuongduongthuquan": {"name": "Tương Dương Thủ Quân", "model": "hero", "tint": [0.95, 0.9, 0.75], "role": "tank", "melee": true, "h": 1.85, "skill": "guard", "por": "f_sontacdaulinh", "lines": []}, "thietgiapbinh": {"name": "Thiết Giáp Binh", "model": "naraka", "tint": [0.85, 0.85, 0.9], "role": "tank", "melee": true, "h": 2.1, "skill": "row", "por": "f_magiapnguu", "lines": []}, "boss_quachtinh": {"name": "Quách Tĩnh", "model": "hero", "tint": [0.95, 0.9, 0.75], "role": "tank", "melee": true, "h": 2.45, "skill": "row", "por": "quachtinh", "lines": ["Hiệp chi đại giả, vì nước vì dân.", "Muốn qua Tương Dương, trước hết đỡ Hàng Long Thập Bát Chưởng!"]}, "khietdankybinh": {"name": "Khiết Đan Kỵ Binh", "model": "ngua", "tint": [0.95, 0.85, 0.75], "role": "dps", "melee": true, "h": 1.95, "skill": "row", "por": "f_hacmama", "lines": []}, "nhanmonthuve": {"name": "Nhạn Môn Thủ Vệ", "model": "hero", "tint": [0.9, 0.85, 0.8], "role": "tank", "melee": true, "h": 1.9, "skill": "guard", "por": "f_maVe", "lines": []}, "hacthichkhach": {"name": "Hắc Y Thích Khách", "model": "kiemkhach", "tint": [0.4, 0.4, 0.5], "role": "dps", "melee": true, "h": 1.75, "skill": "single", "por": "f_hacy", "lines": []}, "boss_tieuvienson": {"name": "Tiêu Viễn Sơn", "model": "vosu", "tint": [0.7, 0.65, 0.7], "role": "dps", "melee": true, "h": 2.45, "skill": "drain", "por": "taton", "lines": ["Ba mươi năm hận thù, hôm nay phải tính cho rõ.", "Nhạn Môn Quan này, ta đã chờ các ngươi rất lâu rồi."]}, "dailicamve": {"name": "Đại Lý Cấm Vệ", "model": "hero", "tint": [1.1, 1.0, 0.8], "role": "tank", "melee": true, "h": 1.85, "skill": "guard", "por": "f_maVe", "lines": []}, "thienlongtang": {"name": "Thiên Long Tự Tăng", "model": "hoathuong", "tint": [1.05, 0.95, 0.8], "role": "heal", "melee": false, "h": 1.8, "skill": "heal", "por": "tieuhoa", "lines": []}, "nhatduongchikhach": {"name": "Nhất Dương Chỉ Khách", "model": "vosu", "tint": [1.1, 1.05, 0.9], "role": "ctrl", "melee": false, "h": 1.8, "skill": "stun", "por": "doandu", "lines": []}, "boss_doandienkhanh": {"name": "Đoàn Diên Khánh", "model": "vosu", "tint": [0.8, 0.85, 0.95], "role": "dps", "melee": false, "h": 2.4, "skill": "single", "por": "doandu", "lines": ["Ngôi vị Đại Lý vốn là của ta, ai dám tranh?", "Nhất Dương Chỉ của ta, không chừa một ai."]}, "tayhave": {"name": "Tây Hạ Nhất Phẩm Đường Vệ", "model": "hero", "tint": [0.85, 0.9, 1.1], "role": "tank", "melee": true, "h": 1.9, "skill": "row", "por": "f_maGiaoDo", "lines": []}, "tayhavosi": {"name": "Võ Sĩ Tây Hạ", "model": "naraka", "tint": [0.9, 0.85, 1.0], "role": "dps", "melee": true, "h": 2.1, "skill": "row", "por": "f_doathondaovuong", "lines": []}, "bangtamdocsu": {"name": "Băng Tằm Độc Sư", "model": "vosu", "tint": [0.75, 1.0, 1.2], "role": "ctrl", "melee": false, "h": 1.8, "skill": "poison", "por": "f_tuThu", "lines": []}, "boss_lythuthuy": {"name": "Lý Thu Thủy", "model": "kiemkhach", "tint": [0.9, 1.05, 1.2], "role": "ctrl", "melee": false, "h": 2.4, "skill": "row", "por": "lythuthuy", "lines": ["Tây Hạ hoàng cung, không phải chốn giang hồ các ngươi tùy tiện ra vào.", "Bạch Hồng Chưởng Lực, cong thẳng tùy tâm!"]}, "linhthuucungnu": {"name": "Linh Thứu Cung Nữ", "model": "kiemkhach", "tint": [1.1, 0.95, 1.15], "role": "dps", "melee": true, "h": 1.7, "skill": "single", "por": "doanhdoanh", "lines": []}, "thiensonkiemkhach": {"name": "Thiên Sơn Kiếm Khách", "model": "kiemkhach", "tint": [0.9, 1.0, 1.2], "role": "dps", "melee": true, "h": 1.8, "skill": "col", "por": "f_kiemKhach", "lines": []}, "bangphuve": {"name": "Băng Phù Vệ", "model": "hero", "tint": [0.8, 0.95, 1.25], "role": "tank", "melee": true, "h": 1.9, "skill": "guard", "por": "f_maVe", "lines": []}, "boss_donglao": {"name": "Thiên Sơn Đồng Lão", "model": "kiemkhach", "tint": [1.15, 0.9, 1.1], "role": "ctrl", "melee": true, "h": 2.35, "skill": "stun", "por": "doanhdoanh", "lines": ["Linh Thứu Cung là của bà bà ta, ai dám làm càn?", "Sinh Tử Phù đã gieo, sống chết do ta định đoạt."]}, "minhgiaothanhhoave": {"name": "Minh Giáo Thánh Hỏa Vệ", "model": "hero", "tint": [1.2, 0.75, 0.6], "role": "tank", "melee": true, "h": 1.9, "skill": "row", "por": "f_maGiaoDo", "lines": []}, "nguhanhkybinh": {"name": "Ngũ Hành Kỳ Binh", "model": "kiemkhach", "tint": [1.1, 0.85, 0.7], "role": "dps", "melee": true, "h": 1.8, "skill": "col", "por": "f_kiemKhach", "lines": []}, "thanhhoaphapsu": {"name": "Thánh Hỏa Pháp Sư", "model": "vosu", "tint": [1.25, 0.65, 0.5], "role": "ctrl", "melee": false, "h": 1.8, "skill": "all", "por": "f_tuThu", "lines": []}, "boss_duongdinhtien": {"name": "Dương Đỉnh Thiên", "model": "vosu", "tint": [1.2, 0.85, 0.7], "role": "tank", "melee": true, "h": 2.5, "skill": "all", "por": "duongtieu", "lines": ["Thánh hỏa trường tồn, Minh Giáo không thể diệt vong.", "Quang Minh Đỉnh này, ta quyết giữ đến cùng!"]}, "conlonkiemsi": {"name": "Côn Lôn Kiếm Sĩ", "model": "kiemkhach", "tint": [0.95, 1.0, 1.15], "role": "dps", "melee": true, "h": 1.8, "skill": "col", "por": "f_kiemKhach", "lines": []}, "nguloidaosi": {"name": "Ngũ Lôi Đạo Sĩ", "model": "vosu", "tint": [0.85, 0.9, 1.25], "role": "ctrl", "melee": false, "h": 1.8, "skill": "stun", "por": "f_tuThu", "lines": []}, "conlonhosonve": {"name": "Côn Lôn Hộ Sơn Vệ", "model": "hero", "tint": [0.9, 0.95, 1.1], "role": "tank", "melee": true, "h": 1.95, "skill": "guard", "por": "f_maVe", "lines": []}, "boss_hatucdao": {"name": "Hà Túc Đạo", "model": "vosu", "tint": [0.9, 0.95, 1.2], "role": "ctrl", "melee": false, "h": 2.45, "skill": "stun", "por": "giacvien", "lines": ["Cầm kỳ kiếm tam tuyệt, các ngươi chọn một mà phá.", "Côn Lôn sơn môn, không tiếp kẻ hiếu thắng."]}, "mongcothietky": {"name": "Mông Cổ Thiết Kỵ", "model": "ngua", "tint": [1.1, 0.95, 0.85], "role": "dps", "melee": true, "h": 2.0, "skill": "row", "por": "f_hacmama", "lines": []}, "thaonguyenxathu": {"name": "Thảo Nguyên Xạ Thủ", "model": "hero", "tint": [1.0, 0.9, 0.75], "role": "ctrl", "melee": false, "h": 1.8, "skill": "col", "por": "f_phiTac", "lines": []}, "daihanhanve": {"name": "Đại Hãn Thân Vệ", "model": "naraka", "tint": [1.05, 0.9, 0.8], "role": "tank", "melee": true, "h": 2.2, "skill": "row", "por": "f_sontacdaulinh", "lines": []}, "boss_thietmocchan": {"name": "Thiết Mộc Chân", "model": "hero", "tint": [1.1, 0.95, 0.8], "role": "tank", "melee": true, "h": 2.55, "skill": "row", "por": "kieuphong", "lines": ["Thảo nguyên này là thiên hạ của người Mông Cổ.", "Muốn gặp đại hãn, trước hết qua được vạn quân của ta!"]}, "kiemtrungthuve": {"name": "Kiếm Trủng Thủ Vệ", "model": "kiemkhach", "tint": [0.75, 0.8, 0.95], "role": "tank", "melee": true, "h": 1.95, "skill": "guard", "por": "f_kiemKhach", "lines": []}, "huyenthietkiemkhach": {"name": "Huyền Thiết Kiếm Khách", "model": "naraka", "tint": [0.7, 0.75, 0.9], "role": "dps", "melee": true, "h": 2.2, "skill": "row", "por": "f_doathondaovuong", "lines": []}, "thankiemaoanh": {"name": "Thần Kiếm Ảo Ảnh", "model": "kiemkhach", "tint": [0.9, 0.95, 1.2], "role": "ctrl", "melee": true, "h": 1.85, "skill": "all", "por": "docobai", "lines": []}, "boss_dococaubai": {"name": "Độc Cô Cầu Bại", "model": "kiemkhach", "tint": [0.7, 0.75, 0.9], "role": "dps", "melee": true, "h": 2.6, "skill": "all", "por": "docobai", "lines": ["Cả đời ta chỉ cầu một bại, mà không thể được.", "Kiếm của các ngươi, đã đủ sức khiến ta rút kiếm chưa?"]}});
LOCATIONS.push(...[{"id": "hacmocnhai", "name": "Hắc Mộc Nhai", "x": 62, "y": 62, "need": 10, "reqLv": 43, "scene": "courtyard", "stages": [{"name": "Đường lên Hắc Mộc", "foe": "nhatnguyetve", "lv": 45, "boss": false, "n": 3}, {"name": "Vệ binh Nhật Nguyệt", "foe": "hacmocsatthu", "lv": 47, "boss": false, "n": 3}, {"name": "Ám sát trong sương", "foe": "nhatnguyetphap", "lv": 48, "boss": false, "n": 3}, {"name": "Trận pháp thánh giáo", "foe": "nhatnguyetve", "lv": 50, "boss": false, "n": 3}, {"name": "Hộ pháp chặn đỉnh", "foe": "hacmocsatthu", "lv": 52, "boss": false, "n": 3}, {"name": "Đông Phương Bất Bại", "foe": "boss_dongphuong", "lv": 53, "boss": true, "n": 3}]}, {"id": "hoason", "name": "Hoa Sơn", "x": 50, "y": 52, "need": 10, "reqLv": 53, "scene": "forest", "stages": [{"name": "Tư Quá Nhai", "foe": "hoasonkiemsi", "lv": 55, "boss": false, "n": 3}, {"name": "Kiếm khí Hoa Sơn", "foe": "tuhadetu", "lv": 56, "boss": false, "n": 3}, {"name": "Tử Hà chân khí", "foe": "hoasonkiemsi", "lv": 58, "boss": false, "n": 3}, {"name": "Đỉnh Ngọc Nữ", "foe": "khitongcaothu", "lv": 60, "boss": false, "n": 3}, {"name": "Kiếm tông khí tông", "foe": "tuhadetu", "lv": 61, "boss": false, "n": 3}, {"name": "Phong Thanh Dương", "foe": "boss_phongthanhduong", "lv": 63, "boss": true, "n": 3}]}, {"id": "thieuthatson", "name": "Thiếu Thất Sơn", "x": 38, "y": 60, "need": 10, "reqLv": 63, "scene": "courtyard", "stages": [{"name": "Sơn môn Thiếu Lâm", "foe": "thieulamcontang", "lv": 65, "boss": false, "n": 3}, {"name": "La Hán trận", "foe": "thieulamlaohan", "lv": 66, "boss": false, "n": 3}, {"name": "Côn pháp Thiếu Lâm", "foe": "tangkinhthutang", "lv": 68, "boss": false, "n": 3}, {"name": "Tàng Kinh Các", "foe": "thieulamcontang", "lv": 69, "boss": false, "n": 3}, {"name": "Thập Bát Đồng Nhân", "foe": "thieulamlaohan", "lv": 71, "boss": false, "n": 3}, {"name": "Huyền Từ Phương Trượng", "foe": "boss_huyentu", "lv": 73, "boss": true, "n": 3}]}, {"id": "vodangson", "name": "Võ Đang Sơn", "x": 24, "y": 88, "need": 10, "reqLv": 72, "scene": "courtyard", "stages": [{"name": "Giải Kiếm Trì", "foe": "vodangkiemsi", "lv": 74, "boss": false, "n": 3}, {"name": "Thái Cực kiếm trận", "foe": "chanvuvve", "lv": 76, "boss": false, "n": 3}, {"name": "Chân Vũ đại điện", "foe": "thaicucdaosi", "lv": 78, "boss": false, "n": 3}, {"name": "Thê Vân Tung", "foe": "vodangkiemsi", "lv": 79, "boss": false, "n": 3}, {"name": "Tử Tiêu Cung", "foe": "chanvuvve", "lv": 81, "boss": false, "n": 3}, {"name": "Trương Tam Phong", "foe": "boss_tamphong", "lv": 83, "boss": true, "n": 3}]}, {"id": "ngamison", "name": "Nga Mi Sơn", "x": 8, "y": 78, "need": 10, "reqLv": 82, "scene": "courtyard", "stages": [{"name": "Đường lên Kim Đỉnh", "foe": "ngamikiemni", "lv": 84, "boss": false, "n": 3}, {"name": "Kiếm ni Nga Mi", "foe": "ngamihophap", "lv": 86, "boss": false, "n": 3}, {"name": "Phật quang hộ sơn", "foe": "kimdinhve", "lv": 87, "boss": false, "n": 3}, {"name": "Ỷ Thiên kiếm khí", "foe": "ngamikiemni", "lv": 89, "boss": false, "n": 3}, {"name": "Kim Đỉnh quyết đấu", "foe": "ngamihophap", "lv": 91, "boss": false, "n": 3}, {"name": "Diệt Tuyệt Sư Thái", "foe": "boss_diettuyet", "lv": 92, "boss": true, "n": 3}]}, {"id": "como", "name": "Cổ Mộ", "x": 8, "y": 34, "need": 10, "reqLv": 92, "scene": "forest", "stages": [{"name": "Chung Nam sơn đạo", "foe": "comodetu", "lv": 94, "boss": false, "n": 3}, {"name": "Cửa đá Cổ Mộ", "foe": "ngocnukiemkhach", "lv": 96, "boss": false, "n": 3}, {"name": "Ngọc Nữ kiếm pháp", "foe": "comodetu", "lv": 97, "boss": false, "n": 3}, {"name": "Hàn ngọc sàng", "foe": "hanbangve", "lv": 99, "boss": false, "n": 3}, {"name": "Xích Luyện chưởng", "foe": "ngocnukiemkhach", "lv": 100, "boss": false, "n": 3}, {"name": "Lý Mạc Sầu", "foe": "boss_lymacsau", "lv": 102, "boss": true, "n": 3}]}, {"id": "tuyettinhcoc", "name": "Tuyệt Tình Cốc", "x": 24, "y": 36, "need": 10, "reqLv": 102, "scene": "forest", "stages": [{"name": "Tình hoa độc", "foe": "tinhhoadocsu", "lv": 104, "boss": false, "n": 3}, {"name": "Cầu dây Tuyệt Tình", "foe": "tuyettinhve", "lv": 105, "boss": false, "n": 3}, {"name": "Đan phòng Công Tôn", "foe": "congtonvve", "lv": 107, "boss": false, "n": 3}, {"name": "Lưới cá kim ty", "foe": "tinhhoadocsu", "lv": 109, "boss": false, "n": 3}, {"name": "Kiếm pháp Âm Dương", "foe": "tuyettinhve", "lv": 110, "boss": false, "n": 3}, {"name": "Công Tôn Chỉ", "foe": "boss_congtonchi", "lv": 112, "boss": true, "n": 3}]}, {"id": "tuongduong", "name": "Tương Dương", "x": 62, "y": 48, "need": 10, "reqLv": 112, "scene": "courtyard", "stages": [{"name": "Ngoài thành Tương Dương", "foe": "mongcokybinhtuong", "lv": 114, "boss": false, "n": 3}, {"name": "Kỵ binh Mông Cổ", "foe": "thietgiapbinh", "lv": 115, "boss": false, "n": 3}, {"name": "Thiết giáp công thành", "foe": "tuongduongthuquan", "lv": 117, "boss": false, "n": 3}, {"name": "Thủ quân huyết chiến", "foe": "mongcokybinhtuong", "lv": 118, "boss": false, "n": 3}, {"name": "Hàng Long chưởng khí", "foe": "thietgiapbinh", "lv": 120, "boss": false, "n": 3}, {"name": "Quách Tĩnh", "foe": "boss_quachtinh", "lv": 122, "boss": true, "n": 3}]}, {"id": "nhanmonquan", "name": "Nhạn Môn Quan", "x": 92, "y": 62, "need": 10, "reqLv": 121, "scene": "courtyard", "stages": [{"name": "Quan ải gió cát", "foe": "khietdankybinh", "lv": 123, "boss": false, "n": 3}, {"name": "Kỵ binh Khiết Đan", "foe": "nhanmonthuve", "lv": 125, "boss": false, "n": 3}, {"name": "Thích khách đêm trăng", "foe": "hacthichkhach", "lv": 127, "boss": false, "n": 3}, {"name": "Vách đá Nhạn Môn", "foe": "khietdankybinh", "lv": 128, "boss": false, "n": 3}, {"name": "Hận thù ba mươi năm", "foe": "nhanmonthuve", "lv": 130, "boss": false, "n": 3}, {"name": "Tiêu Viễn Sơn", "foe": "boss_tieuvienson", "lv": 131, "boss": true, "n": 3}]}, {"id": "daili", "name": "Đại Lý", "x": 8, "y": 8, "need": 10, "reqLv": 131, "scene": "courtyard", "stages": [{"name": "Thành Đại Lý", "foe": "dailicamve", "lv": 133, "boss": false, "n": 3}, {"name": "Thiên Long Tự", "foe": "thienlongtang", "lv": 135, "boss": false, "n": 3}, {"name": "Lục Mạch kiếm khí", "foe": "dailicamve", "lv": 136, "boss": false, "n": 3}, {"name": "Tứ đại ác nhân", "foe": "nhatduongchikhach", "lv": 138, "boss": false, "n": 3}, {"name": "Nhất Dương Chỉ", "foe": "thienlongtang", "lv": 140, "boss": false, "n": 3}, {"name": "Đoàn Diên Khánh", "foe": "boss_doandienkhanh", "lv": 141, "boss": true, "n": 3}]}, {"id": "tayha", "name": "Tây Hạ", "x": 40, "y": 8, "need": 10, "reqLv": 141, "scene": "courtyard", "stages": [{"name": "Hoàng cung Tây Hạ", "foe": "tayhavosi", "lv": 143, "boss": false, "n": 3}, {"name": "Nhất Phẩm Đường", "foe": "tayhave", "lv": 145, "boss": false, "n": 3}, {"name": "Băng tằm độc", "foe": "bangtamdocsu", "lv": 146, "boss": false, "n": 3}, {"name": "Hầm băng hoàng cung", "foe": "tayhavosi", "lv": 148, "boss": false, "n": 3}, {"name": "Bạch Hồng chưởng lực", "foe": "tayhave", "lv": 149, "boss": false, "n": 3}, {"name": "Lý Thu Thủy", "foe": "boss_lythuthuy", "lv": 151, "boss": true, "n": 3}]}, {"id": "thienson", "name": "Thiên Sơn", "x": 58, "y": 88, "need": 10, "reqLv": 151, "scene": "forest", "stages": [{"name": "Phiêu Miểu Phong", "foe": "linhthuucungnu", "lv": 153, "boss": false, "n": 3}, {"name": "Linh Thứu Cung", "foe": "bangphuve", "lv": 154, "boss": false, "n": 3}, {"name": "Sinh Tử Phù", "foe": "thiensonkiemkhach", "lv": 156, "boss": false, "n": 3}, {"name": "Thiên Sơn Chiết Mai", "foe": "linhthuucungnu", "lv": 158, "boss": false, "n": 3}, {"name": "Lục Dương Chưởng", "foe": "bangphuve", "lv": 159, "boss": false, "n": 3}, {"name": "Thiên Sơn Đồng Lão", "foe": "boss_donglao", "lv": 161, "boss": true, "n": 3}]}, {"id": "quangminhdinh", "name": "Quang Minh Đỉnh", "x": 92, "y": 84, "need": 10, "reqLv": 160, "scene": "courtyard", "stages": [{"name": "Đường hầm Quang Minh", "foe": "minhgiaothanhhoave", "lv": 162, "boss": false, "n": 3}, {"name": "Ngũ Hành Kỳ", "foe": "nguhanhkybinh", "lv": 164, "boss": false, "n": 3}, {"name": "Thánh hỏa lệnh", "foe": "thanhhoaphapsu", "lv": 166, "boss": false, "n": 3}, {"name": "Càn Khôn Đại Na Di", "foe": "minhgiaothanhhoave", "lv": 167, "boss": false, "n": 3}, {"name": "Lục đại phái vây công", "foe": "nguhanhkybinh", "lv": 169, "boss": false, "n": 3}, {"name": "Dương Đỉnh Thiên", "foe": "boss_duongdinhtien", "lv": 171, "boss": true, "n": 3}]}, {"id": "conlonson", "name": "Côn Lôn Sơn", "x": 92, "y": 32, "need": 10, "reqLv": 170, "scene": "forest", "stages": [{"name": "Côn Lôn sơn đạo", "foe": "conlonkiemsi", "lv": 172, "boss": false, "n": 3}, {"name": "Ngũ Lôi chánh pháp", "foe": "nguloidaosi", "lv": 174, "boss": false, "n": 3}, {"name": "Cầm kỳ kiếm", "foe": "conlonkiemsi", "lv": 176, "boss": false, "n": 3}, {"name": "Lưỡng Nghi kiếm trận", "foe": "conlonhosonve", "lv": 177, "boss": false, "n": 3}, {"name": "Tam Thánh chi uy", "foe": "nguloidaosi", "lv": 179, "boss": false, "n": 3}, {"name": "Hà Túc Đạo", "foe": "boss_hatucdao", "lv": 180, "boss": true, "n": 3}]}, {"id": "mongcothaonguyen", "name": "Mông Cổ Thảo Nguyên", "x": 92, "y": 8, "need": 10, "reqLv": 180, "scene": "forest", "stages": [{"name": "Thảo nguyên vô tận", "foe": "thaonguyenxathu", "lv": 182, "boss": false, "n": 3}, {"name": "Thiết kỵ Mông Cổ", "foe": "mongcothietky", "lv": 184, "boss": false, "n": 3}, {"name": "Xạ điêu anh hùng", "foe": "daihanhanve", "lv": 185, "boss": false, "n": 3}, {"name": "Doanh trướng đại hãn", "foe": "thaonguyenxathu", "lv": 187, "boss": false, "n": 3}, {"name": "Vạn quân xung phong", "foe": "mongcothietky", "lv": 189, "boss": false, "n": 3}, {"name": "Thiết Mộc Chân", "foe": "boss_thietmocchan", "lv": 190, "boss": true, "n": 3}]}, {"id": "kiemtrung", "name": "Kiếm Trủng", "x": 66, "y": 8, "need": 10, "reqLv": 190, "scene": "forest", "stages": [{"name": "Mộ kiếm hoang vu", "foe": "kiemtrungthuve", "lv": 192, "boss": false, "n": 3}, {"name": "Huyền Thiết trọng kiếm", "foe": "thankiemaoanh", "lv": 193, "boss": false, "n": 3}, {"name": "Kiếm ý vô hình", "foe": "huyenthietkiemkhach", "lv": 195, "boss": false, "n": 3}, {"name": "Vạn kiếm quy tông", "foe": "kiemtrungthuve", "lv": 197, "boss": false, "n": 3}, {"name": "Vô kiếm thắng hữu kiếm", "foe": "thankiemaoanh", "lv": 198, "boss": false, "n": 3}, {"name": "Độc Cô Cầu Bại", "foe": "boss_dococaubai", "lv": 200, "boss": true, "n": 3}]}]);
ACHIEVEMENTS.push(
  { id: "a_lv50", name: "Giang hồ danh túc", desc: "Chưởng môn đạt cấp 50", test: (s) => [s.char.lv, 50], reward: { ingot: 200, items: [["ruongbaovat", 2]] } },
  { id: "a_lv100", name: "Tông sư một phái", desc: "Chưởng môn đạt cấp 100", test: (s) => [s.char.lv, 100], reward: { ingot: 400, items: [["ruongbaovat", 3], ["gaquay", 10]] } },
  { id: "a_lv150", name: "Võ lâm thái sơn", desc: "Chưởng môn đạt cấp 150", test: (s) => [s.char.lv, 150], reward: { ingot: 700, items: [["ruongvang", 3], ["chiakhoa", 3]] } },
  { id: "a_lv200", name: "Thiên hạ đệ nhất", desc: "Chưởng môn đạt cấp 200", test: (s) => [s.char.lv, 200], reward: { ingot: 1500, items: [["ruongvang", 5], ["chiakhoa", 5]] } },
  { id: "a_trip23", name: "Bắc thượng giang hồ", desc: "Mở tới địa danh thứ 15", test: (s) => [s.trip.li + 1, 15], reward: { gold: 500000, items: [["gaquay", 10]] } },
  { id: "a_trip23end", name: "Kiếm Trủng chi đỉnh", desc: "Mở tới Kiếm Trủng (địa danh cuối, boss cấp 200)", test: (s) => [s.trip.li + 1, LOCATIONS.length], reward: { ingot: 1000, items: [["ruongbaovat", 5]] } }
);

/* ============ v1.2: 36 NPC thành chính (14 đại diện phái + 22 chức năng) ============ */
export const CITY_NPCS = [{"id": "phai-thieu-lam", "name": "Huyền Từ Đại Sư", "title": "Thiếu Lâm · Phương trượng", "group": "phai", "href": "doi-hinh.html", "model": "hoathuong", "x": -28, "z": -12, "por": "huyentu", "line": "A Di Đà Phật, chưởng môn cấp {lv} muốn xem đội hình Thiếu Lâm Thập Bát Đồng Nhân chứ?", "prio": 1}, {"id": "phai-nga-mi", "name": "Diệt Tuyệt Sư Thái", "title": "Nga Mi · Chưởng môn", "group": "phai", "href": "doi-hinh.html", "model": "kiemkhach", "x": -24, "z": -12, "por": "dietuyet", "line": "Kiếm Nga Mi không dung kẻ tà đạo — để ta xem đội hình của ngươi có xứng không.", "prio": 2}, {"id": "phai-cai-bang", "name": "Hồng Thất Công", "title": "Cái Bang · Bang chủ", "group": "phai", "href": "doi-hinh.html", "model": "vosu", "x": -20, "z": -12, "por": "hongthat", "line": "Haha, có gà quay không? Không có thì xem đội hình Cái Bang của lão ăn mày này vậy.", "prio": 2}, {"id": "phai-vo-dang", "name": "Trương Tam Phong", "title": "Võ Đang · Tổ sư", "group": "phai", "href": "doi-hinh.html", "model": "hoathuong", "x": -16, "z": -12, "por": "tamphong", "line": "Thái Cực lấy nhu thắng cương, đội hình của chưởng môn cấp {lv} đã cân bằng âm dương chưa?", "prio": 1}, {"id": "phai-tieu-dao", "name": "Hư Trúc", "title": "Tiêu Dao · Chưởng môn", "group": "phai", "href": "doi-hinh.html", "model": "hoathuong", "x": -12, "z": -12, "por": "hutruc", "line": "Tiểu tăng... à không, tại hạ giữ phái Tiêu Dao, mời chưởng môn xem đội hình.", "prio": 2}, {"id": "phai-doan-thi", "name": "Đoàn Dự", "title": "Đoàn Thị · Thế tử Đại Lý", "group": "phai", "href": "doi-hinh.html", "model": "hero", "x": -8, "z": -12, "por": "doandu", "line": "Lục Mạch Thần Kiếm của Đoàn Thị ta, chưởng môn muốn xếp vào đội hình không?", "prio": 2}, {"id": "phai-ma-giao", "name": "Nhậm Ngã Hành", "title": "Ma Giáo · Giáo chủ", "group": "phai", "href": "do-giam.html", "model": "hero", "x": -4, "z": -12, "por": "nhamnga", "line": "Hấp Tinh Đại Pháp vô địch thiên hạ — mở đồ giám mà xem cho rõ, đừng hối hận.", "prio": 3}, {"id": "phai-ngu-doc", "name": "Hà Thiết Thủ", "title": "Ngũ Độc · Giáo chủ", "group": "phai", "href": "do-giam.html", "model": "kiemkhach", "x": -26, "z": -8, "por": "hathiet", "line": "Độc của Ngũ Độc giáo ta, chạm vào là biết — đồ giám có ghi đủ cả đấy.", "prio": 3}, {"id": "phai-duong-mon", "name": "Đường Tiếu", "title": "Đường Môn · Thiếu chủ", "group": "phai", "href": "do-giam.html", "model": "kiemkhach", "x": -22, "z": -8, "por": "duongtieu", "line": "Ám khí Đường Môn xuất quỷ nhập thần, xem đồ giám trước khi đối đầu với ta.", "prio": 3}, {"id": "phai-thuy-yen", "name": "Liễu Như Yên", "title": "Thúy Yên · Môn chủ", "group": "phai", "href": "do-giam.html", "model": "kiemkhach", "x": -18, "z": -8, "por": "lientinh", "line": "Vũ khúc Thúy Yên mê hoặc lòng người, chưởng môn cấp {lv} có dám xem đồ giám không?", "prio": 3}, {"id": "phai-thien-nhan", "name": "Kim Luân Pháp Vương", "title": "Thiên Nhẫn · Hộ giáo pháp vương", "group": "phai", "href": "do-giam.html", "model": "vosu", "x": -14, "z": -8, "por": "f_kimluan", "line": "Long Tượng Bàn Nhược Công tầng mười, đồ giám giang hồ đều phải ghi tên ta.", "prio": 3}, {"id": "phai-thien-vuong", "name": "Thiết Chiến", "title": "Thiên Vương · Hộ pháp trưởng lão", "group": "phai", "href": "doi-hinh.html", "model": "vosu", "x": -10, "z": -8, "por": "thietchien", "line": "Chùy Thiên Vương nặng ngàn cân, đội hình thiếu tiên phong thì tìm ta.", "prio": 3}, {"id": "phai-con-lon", "name": "Hà Thái Xung", "title": "Côn Lôn · Chưởng môn", "group": "phai", "href": "do-giam.html", "model": "kiemkhach", "x": -6, "z": -8, "por": "vodanh", "line": "Kiếm pháp Côn Lôn chính tông, mở đồ giám mà lĩnh hội tinh hoa Tây Vực.", "prio": 3}, {"id": "phai-minh-giao", "name": "Dương Tiêu", "title": "Minh Giáo · Quang Minh Tả Sứ", "group": "phai", "href": "do-giam.html", "model": "hero", "x": -2, "z": -8, "por": "mdphuc", "line": "Thánh hỏa lệnh của Minh Giáo đã hiện thế, chưởng môn xem đồ giám cho kỹ.", "prio": 3}, {"id": "npc-thiem-dien-dieu", "name": "Thiểm Điện Điêu", "title": "Tạp hóa · Chợ", "group": "cho", "href": "cua-hang.html", "model": "kiemkhach", "x": -28, "z": -4, "por": "achau", "line": "Rương vàng, chìa khóa, gà quay… muốn gì có nấy, chưởng môn cấp {lv} ghé xem!", "prio": 1}, {"id": "npc-kim-man-lau", "name": "Kim Mãn Lâu", "title": "Trân Bảo Các · Đấu giá", "group": "cho", "href": "cua-hang.html", "model": "hero", "x": -24, "z": -4, "por": "trieuman", "line": "Trân bảo các hôm nay mở đấu giá, bảo vật hiếm chỉ chờ người có duyên.", "prio": 2}, {"id": "npc-au-da-tu", "name": "Âu Dã Tử", "title": "Rèn · Cường hóa · Túi nải", "group": "cho", "href": "tui-do.html", "model": "vosu", "x": -20, "z": -4, "por": "aduongphong", "line": "Đưa binh khí đây, lão rèn cường hóa cho — tiện tay kiểm luôn túi nải của ngươi.", "prio": 1}, {"id": "npc-phuc-ho-lau", "name": "Phục Hổ Lâu", "title": "Chiêu mộ đệ tử", "group": "cho", "href": "chieu-mo.html", "model": "hoathuong", "x": -16, "z": -4, "por": "phuongchan", "line": "Thu nhận đệ tử mới ngay, anh hùng hào kiệt khắp nơi đang chờ chưởng môn!", "prio": 1}, {"id": "npc-chu-sinh", "name": "Chu Sinh", "title": "Nhiệm vụ chính", "group": "cho", "href": "nhiem-vu.html", "model": "hoathuong", "x": -12, "z": -4, "por": "vuongnguyen", "line": "Giang hồ hiểm ác, nhiệm vụ chính tuyến đang chờ chưởng môn cấp {lv} ra tay.", "prio": 1}, {"id": "npc-lao-tuan-tra", "name": "Lão Tuần Tra", "title": "Nhiệm vụ hằng ngày · Hoạt động", "group": "cho", "href": "hoat-dong.html", "model": "vosu", "x": -8, "z": -4, "por": "khatcai", "line": "Tuần tra, trừ yêu mỗi ngày đều có thưởng — hoạt động hôm nay chưởng môn làm chưa?", "prio": 1}, {"id": "npc-hoang-dung", "name": "Hoàng Dung", "title": "Đội hình · Chiến thuật", "group": "dau", "href": "doi-hinh.html", "model": "kiemkhach", "x": -4, "z": -4, "por": "hoangdung", "line": "Bày binh bố trận là sở trường của ta, đội hình và chiến thuật cứ để ta lo.", "prio": 1}, {"id": "npc-mai-hoa-vien", "name": "Mai Hoa Viện", "title": "Bang hội", "group": "dau", "href": "bang-hoi.html", "model": "kiemkhach", "x": 0, "z": -4, "por": "doanhdoanh", "line": "Đồng tâm hiệp lực, lập bang lập hội — chưởng môn đã có bang hội chưa?", "prio": 1}, {"id": "npc-thach-pha-thien", "name": "Thạch Phá Thiên", "title": "Tháp công phá", "group": "dau", "href": "thap-cong-pha.html", "model": "vosu", "x": 4, "z": -4, "por": "thachphathien", "line": "Đoạt Đỉnh Công Phá đang mở, leo tháp tới đỉnh mới là hảo hán!", "prio": 2}, {"id": "npc-kim-cuong-phong", "name": "Kim Cương Phong", "title": "Lôi đài · Bracket Luận Kiếm", "group": "dau", "href": "loi-dai.html", "model": "vosu", "x": 8, "z": -4, "por": "kieuphong", "line": "Muốn thử tài cao thấp? Lôi đài bracket Luận Kiếm đang chờ chưởng môn cấp {lv}!", "prio": 1}, {"id": "npc-bach-thu", "name": "Bách Thú Lão Nhân", "title": "Thần thú", "group": "dau", "href": "than-thu.html", "model": "vosu", "x": -26, "z": 0.5, "por": "f_sonyeuvuong", "line": "Thần thú trấn phái không dễ thuần phục, chưởng môn có duyên với con nào?", "prio": 2}, {"id": "npc-thien-ly-ma-phu", "name": "Thiên Lý Mã Phu", "title": "Thú cưỡi", "group": "dau", "href": "thu-cuoi.html", "model": "hero", "x": -22, "z": 0.5, "por": "f_manguuvuong", "line": "Ngựa tốt, thú cưỡi hiếm đều ở chuồng này, cưỡi lên là oai phong lẫm liệt.", "prio": 2}, {"id": "npc-tang-kinh-cac", "name": "Tàng Kinh Các Chủ", "title": "Bí kíp", "group": "cho", "href": "bi-kip.html", "model": "hoathuong", "x": -18, "z": 0.5, "por": "giacvien", "line": "Bí kíp võ công thất truyền đều cất ở đây, chưởng môn muốn lĩnh ngộ quyển nào?", "prio": 2}, {"id": "npc-van-vat", "name": "Vạn Vật Lão Nhân", "title": "Đồ giám", "group": "cho", "href": "do-giam.html", "model": "hoathuong", "x": -14, "z": 0.5, "por": "taodia", "line": "Anh hùng, binh khí, thần thú thiên hạ — đồ giám của lão ghi không thiếu một ai.", "prio": 3}, {"id": "npc-to-tinh-ha", "name": "Tô Tinh Hà", "title": "Thành tựu · Danh hiệu", "group": "cho", "href": "thanh-tuu.html", "model": "hero", "x": -10, "z": 0.5, "por": "totinhha", "line": "Thành tựu giang hồ và danh hiệu vang danh, chưởng môn cấp {lv} đã đạt được mấy phần?", "prio": 2}, {"id": "npc-tieu-hoa", "name": "Tiểu Hoa", "title": "Sự kiện", "group": "cho", "href": "su-kien.html", "model": "kiemkhach", "x": -6, "z": 0.5, "por": "tieuhoa", "line": "Sự kiện lễ hội đang náo nhiệt lắm, chưởng môn mau vào xem kẻo lỡ quà!", "prio": 2}, {"id": "npc-tra-quan", "name": "Trà Quán Lão Bản", "title": "Trà quán · Chat giang hồ", "group": "cho", "href": "chat.html", "model": "hoathuong", "x": -2, "z": 0.5, "por": "dongtu", "line": "Ngồi xuống uống chén trà, nghe giang hồ bàn tán — vào chat trò chuyện nào.", "prio": 2}, {"id": "npc-bach-hieu-sinh", "name": "Bách Hiểu Sinh", "title": "Xếp hạng · Top môn phái", "group": "dau", "href": "xep-hang.html", "model": "hero", "x": 2, "z": 0.5, "por": "tieudaode", "line": "Bảng xếp hạng và top môn phái mới cập nhật, chưởng môn đang đứng thứ mấy?", "prio": 3}, {"id": "npc-tay-hai-ve", "name": "Tây Hải Vệ", "title": "Phó bản · Hắc Mộc Nhai", "group": "dau", "href": "pho-ban.html", "model": "vosu", "x": 6, "z": 0.5, "por": "f_maVe", "line": "Hắc Phong Lão Quái đang tác loạn trên Hắc Mộc Nhai, phó bản này nguy hiểm lắm!", "prio": 1}, {"id": "npc-hong-nhan", "name": "Hồng Nhạn Sứ Giả", "title": "Thư tín", "group": "cho", "href": "thu.html", "model": "kiemkhach", "x": -20, "z": 5, "por": "kyhieuphu", "line": "Thư giang hồ gửi tới chưởng môn đây, mở ra xem có tin gì quan trọng không.", "prio": 3}, {"id": "npc-co-quan-su", "name": "Cơ Quan Sư", "title": "Cài đặt · Cơ quan", "group": "cho", "href": "cai-dat.html", "model": "kiemkhach", "x": -8, "z": 5, "por": "lamphuong", "line": "Âm thanh, hình ảnh, cơ quan trong thành — muốn chỉnh cài đặt cứ tìm ta.", "prio": 3}, {"id": "npc-tong-tieu-dau", "name": "Tổng Tiêu Đầu", "title": "Vận tiêu", "group": "dau", "href": "van-tieu.html", "model": "hero", "x": 4, "z": 5, "por": "quachtinh", "line": "Tiêu xa sắp khởi hành, chưởng môn cấp {lv} hộ tống vận tiêu chuyến này chứ?", "prio": 1}];
/* ============ v1.2: quái thường thế giới mở cấp cao tới 200 (model/tint sẵn có) ============ */
{
  const defs = [
    ["bangve", "Băng Vệ Tuyết Sơn", 25, [0.7, 0.9, 1.25], 1.8], ["daohuadao", "Đào Hoa Đảo Đệ Tử", 40, [1.2, 0.8, 0.9], 1.75],
    ["nhatnguyetmave", "Nhật Nguyệt Ma Vệ", 60, [1.15, 0.45, 0.45], 1.9], ["thienma", "Thiên Ma Hộ Pháp", 85, [0.6, 0.35, 0.9], 2.0],
    ["thanlongsu", "Thần Long Sứ Giả", 110, [0.5, 0.9, 1.1], 2.1], ["thanhthu", "Thánh Thú Quang Minh", 135, [1.25, 1.0, 0.55], 2.3],
    ["mongcoma", "Mông Cổ Thiết Kỵ", 165, [0.9, 0.75, 0.55], 1.95], ["kiemthan", "Kiếm Trủng Thủ Hộ", 195, [0.85, 0.9, 1.2], 2.4]
  ];
  for (const [id, name, lv, tint, h] of defs) {
    const k = 1 + 0.09 * (lv - 1);
    MOBS[id] = { name, lv, hp: Math.round(620 * k), atk: Math.round(52 * k), aggro: 5, def: Math.round(26 * k),
      exp: Math.round(expNeed(lv) * 0.02), gold: [lv * 25, lv * 45], tint, h, speed: 3.0, range: 1.9, atkCd: 1.35, respawn: 20,
      drops: [["hp1", 0.15], ["stone", 0.2], ["equip", 0.18], ["book", 0.08], ["chest", 0.05]] };
  }
  ZONES.push(
    { mob: "bangve", x: -48, z: 8, r: 7, n: 4, label: "Sườn Tuyết Sơn (cấp 25)" }, { mob: "daohuadao", x: 48, z: 10, r: 7, n: 4, label: "Bến Đào Hoa (cấp 40)" },
    { mob: "nhatnguyetmave", x: -48, z: -22, r: 7, n: 4, label: "Hắc Mộc Lâm (cấp 60)" }, { mob: "thienma", x: 48, z: -16, r: 7, n: 4, label: "Thiên Ma Cốc (cấp 85)" },
    { mob: "thanlongsu", x: -20, z: 44, r: 7, n: 4, label: "Thần Long Đàm (cấp 110)" }, { mob: "thanhthu", x: 20, z: 44, r: 7, n: 4, label: "Quang Minh Dốc (cấp 135)" },
    { mob: "mongcoma", x: -14, z: -52, r: 7, n: 4, label: "Thảo Nguyên Bắc (cấp 165)" }, { mob: "kiemthan", x: 14, z: -52, r: 7, n: 3, label: "Kiếm Trủng Ngoại Vi (cấp 195)" }
  );
}

/* ============ v1.2: mở rộng đệ tử lên tổng 200 (14 phái, mỗi phái 14-15) ============ */
const HEROES_V12B = [{"id": "datmato", "name": "Đạt Ma Tổ Sư", "sect": "thieulam", "q": 3, "role": "dps", "model": "hoathuong", "tint": [1.03, 0.95, 0.82], "skill": {"name": "Dịch Cân Tẩy Tủy Chưởng", "kind": "all", "mult": 1.45}, "melee": true, "por": "tieuhoa"}, {"id": "huyenkho", "name": "Huyền Khổ Đại Sư", "sect": "thieulam", "q": 2, "role": "tank", "model": "hoathuong", "tint": [1.1, 1.02, 0.7], "skill": {"name": "Kim Cương Bất Hoại Thể", "kind": "guard", "mult": 0}, "melee": true, "por": "hutruc"}, {"id": "huyennan", "name": "Huyền Nan Đại Sư", "sect": "thieulam", "q": 2, "role": "ctrl", "model": "hoathuong", "tint": [1.17, 0.88, 0.75], "skill": {"name": "Tụ Lý Càn Khôn", "kind": "stun", "mult": 1.9}, "melee": false, "por": "phuongchan"}, {"id": "khongvan", "name": "Không Văn Thần Tăng", "sect": "thieulam", "q": 1, "role": "tank", "model": "hoathuong", "tint": [1.03, 0.95, 0.82], "skill": {"name": "Đại Lực Kim Cương Chỉ", "kind": "row", "mult": 2.0}, "melee": true, "por": "huyentu"}, {"id": "khongtri", "name": "Không Trí Thần Tăng", "sect": "thieulam", "q": 1, "role": "dps", "model": "hoathuong", "tint": [1.1, 1.02, 0.7], "skill": {"name": "Long Trảo Thủ", "kind": "single", "mult": 2.8}, "melee": true, "por": "taodia"}, {"id": "huyenthong", "name": "Huyền Thông Đại Sư", "sect": "thieulam", "q": 1, "role": "heal", "model": "hoathuong", "tint": [1.17, 0.88, 0.75], "skill": {"name": "Phật Quang Hồi Nguyên", "kind": "heal", "mult": 1.4}, "melee": false, "por": "tieuhoa"}, {"id": "trungquang", "name": "Trừng Quang Hòa Thượng", "sect": "thieulam", "q": 0, "role": "ctrl", "model": "hoathuong", "tint": [1.03, 0.95, 0.82], "skill": {"name": "Nhất Phách Lưỡng Tán", "kind": "stun", "mult": 1.5}, "melee": true, "por": "hutruc"}, {"id": "quachtuong", "name": "Quách Tương", "sect": "ngami", "q": 3, "role": "dps", "model": "kiemkhach", "tint": [1.08, 0.9, 1.17], "skill": {"name": "Nga Mi Kiếm Pháp Tổ Truyền", "kind": "col", "mult": 2.2}, "melee": true, "por": "lamphuong"}, {"id": "phonglang", "name": "Phong Lăng Sư Thái", "sect": "ngami", "q": 2, "role": "heal", "model": "kiemkhach", "tint": [1.15, 0.97, 1.03], "skill": {"name": "Phong Lăng Hồi Xuân Quyết", "kind": "heal", "mult": 1.55}, "melee": false, "por": "lythuthuy"}, {"id": "tinhhuyen", "name": "Tĩnh Huyền Sư Thái", "sect": "ngami", "q": 2, "role": "ctrl", "model": "kiemkhach", "tint": [1.22, 0.83, 1.1], "skill": {"name": "Diệt Kiếm Trận", "kind": "stun", "mult": 1.8}, "melee": true, "por": "tieudaode"}, {"id": "tinhhu", "name": "Tĩnh Hư Sư Thái", "sect": "ngami", "q": 1, "role": "tank", "model": "kiemkhach", "tint": [1.08, 0.9, 1.17], "skill": {"name": "Kim Đỉnh Miên Chưởng", "kind": "guard", "mult": 0}, "melee": true, "por": "lientinh"}, {"id": "boicamn", "name": "Bối Cẩm Nghi", "sect": "ngami", "q": 1, "role": "dps", "model": "kiemkhach", "tint": [1.15, 0.97, 1.03], "skill": {"name": "Phiêu Tuyết Xuyên Vân Chưởng", "kind": "single", "mult": 2.6}, "melee": true, "por": "achau"}, {"id": "dinhmanquan", "name": "Đinh Mẫn Quân", "sect": "ngami", "q": 1, "role": "ctrl", "model": "kiemkhach", "tint": [1.22, 0.83, 1.1], "skill": {"name": "Tiệt Thủ Cửu Thức", "kind": "stun", "mult": 1.6}, "melee": true, "por": "dietuyet"}, {"id": "tomongthanh", "name": "Tô Mộng Thanh", "sect": "ngami", "q": 0, "role": "heal", "model": "kiemkhach", "tint": [1.08, 0.9, 1.17], "skill": {"name": "Thanh Tâm Phổ Thiện", "kind": "heal", "mult": 1.25}, "melee": false, "por": "chichiNhuoc"}, {"id": "uongkiemthong", "name": "Uông Kiếm Thông", "sect": "caibang", "q": 3, "role": "tank", "model": "vosu", "tint": [0.88, 1.05, 0.82], "skill": {"name": "Hàng Long Hộ Thể Quyết", "kind": "guard", "mult": 0}, "melee": true, "por": "hongthat"}, {"id": "suhoalong", "name": "Sử Hỏa Long", "sect": "caibang", "q": 2, "role": "dps", "model": "hero", "tint": [0.95, 1.12, 0.7], "skill": {"name": "Hàng Long Thập Nhị Chưởng", "kind": "row", "mult": 2.1}, "melee": true, "por": "kieuphong"}, {"id": "tranhuuluong", "name": "Trần Hữu Lượng", "sect": "caibang", "q": 2, "role": "ctrl", "model": "hero", "tint": [1.02, 0.98, 0.75], "skill": {"name": "Cửu Nang Mưu Kế", "kind": "stun", "mult": 1.8}, "melee": false, "por": "khatcai"}, {"id": "lohuucuoc", "name": "Lỗ Hữu Cước", "sect": "caibang", "q": 1, "role": "dps", "model": "hero", "tint": [0.88, 1.05, 0.82], "skill": {"name": "Đả Cẩu Bổng Liên Hoàn", "kind": "col", "mult": 1.9}, "melee": true, "por": "nhamnga"}, {"id": "banhchuonglao", "name": "Bành Trưởng Lão", "sect": "caibang", "q": 1, "role": "tank", "model": "vosu", "tint": [0.95, 1.12, 0.7], "skill": {"name": "Thiết Bố Sam Công", "kind": "row", "mult": 1.8}, "melee": true, "por": "totinhha"}, {"id": "toanquanthanh", "name": "Toàn Quán Thanh", "sect": "caibang", "q": 1, "role": "ctrl", "model": "hero", "tint": [1.02, 0.98, 0.75], "skill": {"name": "Thập Phương Mai Phục", "kind": "buff", "mult": 0}, "melee": false, "por": "giaodo"}, {"id": "lesinh", "name": "Lê Sinh", "sect": "caibang", "q": 0, "role": "heal", "model": "hero", "tint": [0.88, 1.05, 0.82], "skill": {"name": "Nghĩa Cái Hồi Xuân", "kind": "heal", "mult": 1.3}, "melee": false, "por": "hathiet"}, {"id": "huongvanthien", "name": "Hướng Vấn Thiên", "sect": "magiao", "q": 3, "role": "tank", "model": "vosu", "tint": [1.13, 0.75, 0.87], "skill": {"name": "Thiên Vương Lão Tử Hộ Giáo", "kind": "guard", "mult": 0}, "melee": true, "por": "giacvien"}, {"id": "khucduong", "name": "Khúc Dương", "sect": "magiao", "q": 2, "role": "heal", "model": "kiemkhach", "tint": [1.2, 0.82, 0.73], "skill": {"name": "Tiếu Ngạo Giang Hồ Khúc", "kind": "heal", "mult": 1.6}, "melee": false, "por": "kyhieuphu"}, {"id": "thuongquanvan", "name": "Thượng Quan Vân", "sect": "magiao", "q": 2, "role": "dps", "model": "hero", "tint": [1.25, 0.7, 0.8], "skill": {"name": "Bạch Hổ Đường Đao Pháp", "kind": "single", "mult": 2.9}, "melee": true, "por": "dongtu"}, {"id": "dongbachhung", "name": "Đồng Bách Hùng", "sect": "magiao", "q": 1, "role": "tank", "model": "vosu", "tint": [1.13, 0.75, 0.87], "skill": {"name": "Phong Lôi Đường Quyền", "kind": "row", "mult": 1.9}, "melee": true, "por": "hongthat"}, {"id": "cobo", "name": "Cổ Bố", "sect": "magiao", "q": 1, "role": "ctrl", "model": "hero", "tint": [1.2, 0.82, 0.73], "skill": {"name": "Hoàng Hà Lão Tổ Trảo", "kind": "stun", "mult": 1.7}, "melee": true, "por": "thietchien"}, {"id": "tangtamnuong", "name": "Tang Tam Nương", "sect": "magiao", "q": 0, "role": "dps", "model": "kiemkhach", "tint": [1.25, 0.7, 0.8], "skill": {"name": "Thanh Long Đường Kiếm", "kind": "single", "mult": 2.4}, "melee": true, "por": "detungami"}, {"id": "dinhxuanthu", "name": "Đinh Xuân Thu", "sect": "ngudoc", "q": 3, "role": "ctrl", "model": "vosu", "tint": [0.73, 1.1, 0.92], "skill": {"name": "Hóa Công Đại Pháp", "kind": "poison", "mult": 0.9}, "melee": false, "por": "totinhha"}, {"id": "atu", "name": "A Tử", "sect": "ngudoc", "q": 2, "role": "dps", "model": "kiemkhach", "tint": [0.8, 1.17, 0.78], "skill": {"name": "Thần Mộc Vương Đỉnh Độc", "kind": "poison", "mult": 0.9}, "melee": false, "por": "hoangdung"}, {"id": "duthanchi", "name": "Du Thản Chi", "sect": "ngudoc", "q": 2, "role": "tank", "model": "hero", "tint": [0.87, 1.03, 0.85], "skill": {"name": "Băng Tằm Độc Chưởng", "kind": "drain", "mult": 2.5}, "melee": true, "por": "kieuphong"}, {"id": "mocuyen", "name": "Mộc Uyển Thanh", "sect": "ngudoc", "q": 1, "role": "dps", "model": "kiemkhach", "tint": [0.73, 1.1, 0.92], "skill": {"name": "Tụ Tiễn Xuyên Tâm", "kind": "single", "mult": 2.6}, "melee": false, "por": "dongphuong"}, {"id": "chunglinh", "name": "Chung Linh", "sect": "ngudoc", "q": 1, "role": "heal", "model": "kiemkhach", "tint": [0.8, 1.17, 0.78], "skill": {"name": "Thiểm Điện Điêu Hồi Xuân", "kind": "heal", "mult": 1.4}, "melee": false, "por": "doanhdoanh"}, {"id": "lamtieungoc", "name": "Lam Tiểu Ngọc", "sect": "ngudoc", "q": 0, "role": "heal", "model": "kiemkhach", "tint": [0.87, 1.03, 0.85], "skill": {"name": "Ngũ Tiên Giải Độc Tán", "kind": "heal", "mult": 1.25}, "melee": false, "por": "lamphuong"}, {"id": "vonhaito", "name": "Vô Nhai Tử", "sect": "tieudao", "q": 3, "role": "dps", "model": "vosu", "tint": [0.88, 1.0, 1.25], "skill": {"name": "Bắc Minh Hấp Công", "kind": "drain", "mult": 2.5}, "melee": false, "por": "giacvien"}, {"id": "thiensondonglao", "name": "Thiên Sơn Đồng Lão", "sect": "tieudao", "q": 2, "role": "ctrl", "model": "kiemkhach", "tint": [0.95, 1.07, 1.13], "skill": {"name": "Sinh Tử Phù", "kind": "stun", "mult": 2.0}, "melee": false, "por": "lythuthuy"}, {"id": "tietmohoa", "name": "Tiết Mộ Hoa", "sect": "tieudao", "q": 2, "role": "heal", "model": "vosu", "tint": [1.02, 0.93, 1.2], "skill": {"name": "Diêm Vương Địch Hồi Sinh", "kind": "heal", "mult": 1.6}, "melee": false, "por": "hongthat"}, {"id": "khangquanglang", "name": "Khang Quảng Lăng", "sect": "tieudao", "q": 1, "role": "dps", "model": "kiemkhach", "tint": [0.88, 1.0, 1.25], "skill": {"name": "Cầm Ma Âm Công", "kind": "col", "mult": 2.0}, "melee": false, "por": "tieudaode"}, {"id": "phambachlinh", "name": "Phạm Bách Linh", "sect": "tieudao", "q": 1, "role": "ctrl", "model": "vosu", "tint": [0.95, 1.07, 1.13], "skill": {"name": "Trân Lung Kỳ Cục", "kind": "stun", "mult": 1.7}, "melee": false, "por": "totinhha"}, {"id": "phungatam", "name": "Phùng A Tam", "sect": "tieudao", "q": 0, "role": "tank", "model": "vosu", "tint": [1.02, 0.93, 1.2], "skill": {"name": "Thiết Tượng Hộ Thân", "kind": "guard", "mult": 0}, "melee": true, "por": "giacvien"}, {"id": "thachthanhlo", "name": "Thạch Thanh Lộ", "sect": "tieudao", "q": 0, "role": "heal", "model": "kiemkhach", "tint": [0.88, 1.0, 1.25], "skill": {"name": "Hoa Si Hồi Xuân", "kind": "heal", "mult": 1.3}, "melee": false, "por": "lientinh"}, {"id": "duongbaiphong", "name": "Dương Bài Phong", "sect": "thienvuong", "q": 3, "role": "tank", "model": "vosu", "tint": [1.08, 1.0, 0.87], "skill": {"name": "Hỏa Đầu Quân Thiết Côn", "kind": "row", "mult": 2.2}, "melee": true, "por": "hongthat"}, {"id": "saiquan", "name": "Sài Quận Chúa", "sect": "thienvuong", "q": 2, "role": "heal", "model": "kiemkhach", "tint": [1.15, 1.07, 0.73], "skill": {"name": "Dương Môn Hồi Xuân Lệnh", "kind": "heal", "mult": 1.5}, "melee": false, "por": "achau"}, {"id": "duongdienduc", "name": "Dương Diên Đức", "sect": "thienvuong", "q": 2, "role": "dps", "model": "hero", "tint": [1.22, 0.93, 0.8], "skill": {"name": "Ngũ Đài Sơn Thương Pháp", "kind": "single", "mult": 2.9}, "melee": true, "por": "khatcai"}, {"id": "duongdiendinh", "name": "Dương Diên Định", "sect": "thienvuong", "q": 1, "role": "dps", "model": "hero", "tint": [1.08, 1.0, 0.87], "skill": {"name": "Dương Gia Hồi Mã Thương", "kind": "col", "mult": 2.0}, "melee": true, "por": "nhamnga"}, {"id": "duongbatmuoi", "name": "Dương Bát Muội", "sect": "thienvuong", "q": 1, "role": "ctrl", "model": "kiemkhach", "tint": [1.15, 1.07, 0.73], "skill": {"name": "Thiên Ba Phủ Kiếm Trận", "kind": "stun", "mult": 1.7}, "melee": true, "por": "dietuyet"}, {"id": "duongcuumuoi", "name": "Dương Cửu Muội", "sect": "thienvuong", "q": 0, "role": "dps", "model": "kiemkhach", "tint": [1.22, 0.93, 0.8], "skill": {"name": "Dương Môn Nữ Tướng Kiếm", "kind": "single", "mult": 2.4}, "melee": true, "por": "chichiNhuoc"}, {"id": "duongvosong", "name": "Đường Vô Song", "sect": "duongmon", "q": 3, "role": "dps", "model": "kiemkhach", "tint": [0.78, 1.1, 0.87], "skill": {"name": "Vạn Độc Xuyên Tâm Châm", "kind": "all", "mult": 1.42}, "melee": false, "por": "kyhieuphu"}, {"id": "duongthiensuong", "name": "Đường Thiên Sương", "sect": "duongmon", "q": 2, "role": "ctrl", "model": "hero", "tint": [0.85, 1.17, 0.73], "skill": {"name": "Băng Phách Hàn Châm", "kind": "stun", "mult": 1.9}, "melee": false, "por": "giaodo"}, {"id": "duongthanhphong", "name": "Đường Thanh Phong", "sect": "duongmon", "q": 2, "role": "tank", "model": "vosu", "tint": [0.92, 1.03, 0.8], "skill": {"name": "Thiên La Tán Hộ Thể", "kind": "guard", "mult": 0}, "melee": true, "por": "totinhha"}, {"id": "duongnhuyen", "name": "Đường Như Yên", "sect": "duongmon", "q": 1, "role": "heal", "model": "kiemkhach", "tint": [0.78, 1.1, 0.87], "skill": {"name": "Ngọc Lộ Giải Độc Hoàn", "kind": "heal", "mult": 1.45}, "melee": false, "por": "detungami"}, {"id": "duongliet", "name": "Đường Liệt", "sect": "duongmon", "q": 1, "role": "dps", "model": "hero", "tint": [0.85, 1.17, 0.73], "skill": {"name": "Liệt Diễm Phi Đao", "kind": "row", "mult": 2.0}, "melee": false, "por": "hathiet"}, {"id": "duongtieuman", "name": "Đường Tiểu Mãn", "sect": "duongmon", "q": 0, "role": "ctrl", "model": "kiemkhach", "tint": [0.92, 1.03, 0.8], "skill": {"name": "Mê Hồn Tán", "kind": "poison", "mult": 0.9}, "melee": false, "por": "hoangdung"}, {"id": "hoangsam", "name": "Hoàng Sam Nữ Tử", "sect": "thuyyen", "q": 3, "role": "dps", "model": "kiemkhach", "tint": [0.98, 1.05, 1.25], "skill": {"name": "Cửu Âm Chân Kinh Tốc Công", "kind": "all", "mult": 1.4}, "melee": true, "por": "dongphuong"}, {"id": "chuccuchan", "name": "Chu Cửu Chân", "sect": "thuyyen", "q": 2, "role": "heal", "model": "kiemkhach", "tint": [1.05, 1.12, 1.13], "skill": {"name": "Hồng Mai Sơn Trang Hồi Xuân", "kind": "heal", "mult": 1.5}, "melee": false, "por": "doanhdoanh"}, {"id": "tonbaba", "name": "Tôn Bà Bà", "sect": "thuyyen", "q": 2, "role": "tank", "model": "vosu", "tint": [1.12, 0.98, 1.2], "skill": {"name": "Cổ Mộ Hộ Pháp Chưởng", "kind": "guard", "mult": 0}, "melee": true, "por": "giacvien"}, {"id": "honglangba", "name": "Hồng Lăng Ba", "sect": "thuyyen", "q": 1, "role": "dps", "model": "kiemkhach", "tint": [0.98, 1.05, 1.25], "skill": {"name": "Ngũ Độc Bí Truyền Kiếm", "kind": "single", "mult": 2.6}, "melee": true, "por": "lamphuong"}, {"id": "abich", "name": "A Bích", "sect": "thuyyen", "q": 1, "role": "heal", "model": "kiemkhach", "tint": [1.05, 1.12, 1.13], "skill": {"name": "Cầm Vận Hồi Nguyên", "kind": "heal", "mult": 1.4}, "melee": false, "por": "lythuthuy"}, {"id": "hongtuyen", "name": "Hồng Tuyến Nữ", "sect": "thuyyen", "q": 0, "role": "ctrl", "model": "kiemkhach", "tint": [1.12, 0.98, 1.2], "skill": {"name": "Hồng Tuyến Triền Ti", "kind": "stun", "mult": 1.5}, "melee": false, "por": "tieudaode"}, {"id": "kimluanphapvuong", "name": "Kim Luân Pháp Vương", "sect": "thiennhan", "q": 3, "role": "tank", "model": "vosu", "tint": [1.13, 0.85, 0.82], "skill": {"name": "Long Tượng Bàn Nhược Công", "kind": "row", "mult": 2.2}, "melee": true, "por": "hongthat"}, {"id": "tieutuongtu", "name": "Tiêu Tương Tử", "sect": "thiennhan", "q": 2, "role": "dps", "model": "hero", "tint": [1.2, 0.92, 0.7], "skill": {"name": "Khốc Tang Bổng Pháp", "kind": "single", "mult": 2.9}, "melee": true, "por": "dongtu"}, {"id": "nimatinh", "name": "Ni Ma Tinh", "sect": "thiennhan", "q": 2, "role": "ctrl", "model": "vosu", "tint": [1.25, 0.78, 0.75], "skill": {"name": "Thích Già Trịch Tượng Công", "kind": "stun", "mult": 1.9}, "melee": true, "por": "totinhha"}, {"id": "doankhactay", "name": "Doãn Khắc Tây", "sect": "thiennhan", "q": 1, "role": "dps", "model": "hero", "tint": [1.13, 0.85, 0.82], "skill": {"name": "Kim Long Tiên Pháp", "kind": "col", "mult": 2.0}, "melee": true, "por": "thietchien"}, {"id": "maquangta", "name": "Mã Quang Tá", "sect": "thiennhan", "q": 1, "role": "tank", "model": "vosu", "tint": [1.2, 0.92, 0.7], "skill": {"name": "Đại Lực Kim Cương Quyền", "kind": "row", "mult": 1.8}, "melee": true, "por": "giacvien"}, {"id": "hoannhanbinh", "name": "Hoàn Nhan Bình", "sect": "thiennhan", "q": 0, "role": "heal", "model": "kiemkhach", "tint": [1.25, 0.78, 0.75], "skill": {"name": "Kim Quốc Hồi Xuân Tán", "kind": "heal", "mult": 1.3}, "melee": false, "por": "lientinh"}, {"id": "mocdaonhan", "name": "Mộc Đạo Nhân", "sect": "vodang", "q": 3, "role": "dps", "model": "kiemkhach", "tint": [0.88, 1.05, 1.22], "skill": {"name": "Thái Cực Kiếm Ý Tuyệt Đỉnh", "kind": "col", "mult": 2.2}, "melee": true, "por": "achau"}, {"id": "truongtungkhe", "name": "Trương Tùng Khê", "sect": "vodang", "q": 2, "role": "tank", "model": "vosu", "tint": [0.95, 1.12, 1.08], "skill": {"name": "Hổ Trảo Cầm Nã", "kind": "stun", "mult": 1.9}, "melee": true, "por": "hongthat"}, {"id": "xunghu", "name": "Xung Hư Đạo Trưởng", "sect": "vodang", "q": 2, "role": "heal", "model": "kiemkhach", "tint": [1.02, 0.98, 1.15], "skill": {"name": "Thái Cực Hồi Nguyên Kiếm", "kind": "heal", "mult": 1.55}, "melee": false, "por": "dietuyet"}, {"id": "thanhhu", "name": "Thanh Hư Đạo Nhân", "sect": "vodang", "q": 1, "role": "dps", "model": "kiemkhach", "tint": [0.88, 1.05, 1.22], "skill": {"name": "Thần Môn Thập Tam Kiếm", "kind": "single", "mult": 2.7}, "melee": true, "por": "chichiNhuoc"}, {"id": "linhhu", "name": "Linh Hư Đạo Nhân", "sect": "vodang", "q": 1, "role": "ctrl", "model": "kiemkhach", "tint": [0.95, 1.12, 1.08], "skill": {"name": "Võ Đang Miên Chưởng", "kind": "stun", "mult": 1.6}, "melee": true, "por": "kyhieuphu"}, {"id": "dungu", "name": "Du Ngư Đồng", "sect": "vodang", "q": 0, "role": "dps", "model": "kiemkhach", "tint": [1.02, 0.98, 1.15], "skill": {"name": "Võ Đang Trường Quyền", "kind": "single", "mult": 2.3}, "melee": true, "por": "detungami"}, {"id": "cochutu", "name": "Cốc Hư Tử", "sect": "vodang", "q": 0, "role": "heal", "model": "kiemkhach", "tint": [0.88, 1.05, 1.22], "skill": {"name": "Đạo Gia Dưỡng Sinh Quyết", "kind": "heal", "mult": 1.25}, "melee": false, "por": "hoangdung"}, {"id": "linhbao", "name": "Linh Bảo Đạo Nhân", "sect": "conlon", "q": 3, "role": "dps", "model": "kiemkhach", "tint": [0.83, 1.0, 1.25], "skill": {"name": "Côn Lôn Tam Thánh Kiếm", "kind": "all", "mult": 1.38}, "melee": true, "por": "dongphuong"}, {"id": "duduongtu", "name": "Dư Dương Tử", "sect": "conlon", "q": 2, "role": "ctrl", "model": "vosu", "tint": [0.9, 1.07, 1.13], "skill": {"name": "Côn Lôn Vân Long Tam Chiết", "kind": "stun", "mult": 1.9}, "melee": true, "por": "totinhha"}, {"id": "chansontu", "name": "Chấn Sơn Tử", "sect": "conlon", "q": 2, "role": "tank", "model": "vosu", "tint": [0.97, 0.93, 1.2], "skill": {"name": "Côn Lôn Hộ Sơn Chưởng", "kind": "guard", "mult": 0}, "melee": true, "por": "giacvien"}, {"id": "tuongdao", "name": "Tưởng Đào", "sect": "conlon", "q": 1, "role": "dps", "model": "kiemkhach", "tint": [0.83, 1.0, 1.25], "skill": {"name": "Tấn Lôi Kiếm Liên Hoàn", "kind": "row", "mult": 1.9}, "melee": true, "por": "doanhdoanh"}, {"id": "bachvantu", "name": "Bạch Vân Tử", "sect": "conlon", "q": 1, "role": "heal", "model": "kiemkhach", "tint": [0.9, 1.07, 1.13], "skill": {"name": "Côn Lôn Hồi Xuân Phù", "kind": "heal", "mult": 1.45}, "melee": false, "por": "lamphuong"}, {"id": "thanhtungtu", "name": "Thanh Tùng Tử", "sect": "conlon", "q": 0, "role": "dps", "model": "kiemkhach", "tint": [0.97, 0.93, 1.2], "skill": {"name": "Thanh Tùng Kiếm Pháp", "kind": "single", "mult": 2.4}, "melee": true, "por": "lythuthuy"}, {"id": "chunguyenchuong", "name": "Chu Nguyên Chương", "sect": "minhgiao", "q": 3, "role": "ctrl", "model": "hero", "tint": [1.13, 0.85, 0.82], "skill": {"name": "Minh Giáo Hồng Cân Quân Lệnh", "kind": "buff", "mult": 0}, "melee": false, "por": "kieuphong"}, {"id": "lanhkhiem", "name": "Lãnh Khiêm", "sect": "minhgiao", "q": 2, "role": "heal", "model": "vosu", "tint": [1.2, 0.92, 0.7], "skill": {"name": "Ngũ Tán Nhân Hồi Xuân", "kind": "heal", "mult": 1.55}, "melee": false, "por": "hongthat"}, {"id": "truongtrung", "name": "Trương Trung", "sect": "minhgiao", "q": 2, "role": "dps", "model": "hero", "tint": [1.25, 0.78, 0.75], "skill": {"name": "Thiết Quan Đạo Nhân Chưởng", "kind": "single", "mult": 2.9}, "melee": true, "por": "khatcai"}, {"id": "tannhien", "name": "Tân Nhiên", "sect": "minhgiao", "q": 1, "role": "dps", "model": "vosu", "tint": [1.13, 0.85, 0.82], "skill": {"name": "Liệt Hỏa Kỳ Quyền", "kind": "row", "mult": 2.0}, "melee": true, "por": "totinhha"}, {"id": "nhanvien", "name": "Nhan Viên", "sect": "minhgiao", "q": 1, "role": "tank", "model": "vosu", "tint": [1.2, 0.92, 0.7], "skill": {"name": "Hậu Thổ Kỳ Hộ Thể", "kind": "guard", "mult": 0}, "melee": true, "por": "giacvien"}, {"id": "trangtranh", "name": "Trang Tranh", "sect": "minhgiao", "q": 0, "role": "dps", "model": "hero", "tint": [1.25, 0.78, 0.75], "skill": {"name": "Duệ Kim Kỳ Đao Pháp", "kind": "single", "mult": 2.4}, "melee": true, "por": "nhamnga"}, {"id": "duongbathoi", "name": "Dương Bất Hối", "sect": "minhgiao", "q": 0, "role": "heal", "model": "kiemkhach", "tint": [1.13, 0.85, 0.82], "skill": {"name": "Quang Minh Hồi Xuân", "kind": "heal", "mult": 1.3}, "melee": false, "por": "tieudaode"}, {"id": "doantubinh", "name": "Đoàn Tư Bình", "sect": "doanthi", "q": 3, "role": "dps", "model": "hero", "tint": [1.03, 1.05, 0.97], "skill": {"name": "Đại Lý Khai Quốc Kiếm", "kind": "col", "mult": 2.2}, "melee": true, "por": "giaodo"}, {"id": "doantuliem", "name": "Đoàn Tư Liêm", "sect": "doanthi", "q": 2, "role": "tank", "model": "vosu", "tint": [1.1, 1.12, 0.83], "skill": {"name": "Đoàn Gia Hộ Quốc Công", "kind": "guard", "mult": 0}, "melee": true, "por": "hongthat"}, {"id": "caotrithang", "name": "Cao Trí Thăng", "sect": "doanthi", "q": 2, "role": "ctrl", "model": "vosu", "tint": [1.17, 0.98, 0.9], "skill": {"name": "Thiện Xiển Hầu Cầm Nã", "kind": "stun", "mult": 1.9}, "melee": true, "por": "totinhha"}, {"id": "hoahaccan", "name": "Hoa Hách Cấn", "sect": "doanthi", "q": 1, "role": "dps", "model": "hero", "tint": [1.03, 1.05, 0.97], "skill": {"name": "Hoa Gia Thương Pháp", "kind": "row", "mult": 1.9}, "melee": true, "por": "hathiet"}, {"id": "phamhoa", "name": "Phạm Hoa", "sect": "doanthi", "q": 1, "role": "heal", "model": "kiemkhach", "tint": [1.1, 1.12, 0.83], "skill": {"name": "Đại Lý Ngư Tiều Hồi Xuân", "kind": "heal", "mult": 1.45}, "melee": false, "por": "lientinh"}, {"id": "photurquy", "name": "Phó Tư Quy", "sect": "doanthi", "q": 0, "role": "ctrl", "model": "hero", "tint": [1.17, 0.98, 0.9], "skill": {"name": "Đoàn Gia Tứ Vệ Trận", "kind": "stun", "mult": 1.6}, "melee": true, "por": "dongtu"}];
for (const h of HEROES_V12B) { const x = Hh(h.id, h.name, h.sect, h.q, h.role, h.model, h.tint, h.skill.name, h.skill.kind, h.skill.mult, h.melee); x.por = h.por; HEROES.push(x); HERO[h.id] = x; }
FATES.push(...[{"a": "datmato", "b": "vodanh", "name": "Đạt Ma truyền thừa"}, {"a": "huyenkho", "b": "huyentu", "name": "Huyền tự bối Thiếu Lâm"}, {"a": "quachtuong", "b": "dietuyet", "name": "Nga Mi khai sơn"}, {"a": "boicamn", "b": "chichiNhuoc", "name": "Nga Mi đồng môn"}, {"a": "uongkiemthong", "b": "hongthat", "name": "Cái Bang bang chủ truyền thừa"}, {"a": "suhoalong", "b": "quachtinh", "name": "Hàng Long truyền nhân"}, {"a": "huongvanthien", "b": "nhamnga", "name": "Nhật Nguyệt tả hữu sứ"}, {"a": "khucduong", "b": "doanhdoanh", "name": "Tiếu Ngạo khúc tri âm"}, {"a": "dinhxuanthu", "b": "atu", "name": "Tinh Tú độc môn"}, {"a": "mocuyen", "b": "doandu", "name": "Đại Lý tình duyên"}, {"a": "vonhaito", "b": "totinhha", "name": "Tiêu Dao chưởng môn truyền thừa"}, {"a": "thiensondonglao", "b": "lythuthuy", "name": "Tiêu Dao tam lão"}, {"a": "duongbaiphong", "b": "duongdienchieu", "name": "Dương gia tướng môn"}, {"a": "saiquan", "b": "mocqueanh", "name": "Dương Môn nữ tướng"}, {"a": "duongvosong", "b": "duongngaothien", "name": "Đường Môn song tuyệt"}, {"a": "duongnhuyen", "b": "duongtieuduong", "name": "Đường Môn dược đường"}, {"a": "hoangsam", "b": "tieulongnu", "name": "Cổ Mộ hậu nhân"}, {"a": "tonbaba", "b": "lamtrieuanh", "name": "Cổ Mộ hộ pháp"}, {"a": "kimluanphapvuong", "b": "hoannhanhongliet", "name": "Kim Quốc quốc sư"}, {"a": "tieutuongtu", "b": "cuuthiennhan", "name": "Thiên Nhẫn khách khanh"}, {"a": "mocdaonhan", "b": "tamphong", "name": "Võ Đang ẩn thế cao nhân"}, {"a": "truongtungkhe", "b": "truongthuyson", "name": "Võ Đang thất hiệp"}, {"a": "linhbao", "b": "hatucdao", "name": "Côn Lôn tam thánh"}, {"a": "bachvantu", "b": "banthucnhan", "name": "Côn Lôn đồng môn"}, {"a": "chunguyenchuong", "b": "duongdinhtien", "name": "Minh Giáo hồng cân khởi nghĩa"}, {"a": "duongbathoi", "b": "duongtieu", "name": "Phụ nữ Minh Giáo"}, {"a": "doantubinh", "b": "doantrihung", "name": "Đại Lý Đoàn thị tổ truyền"}, {"a": "phamhoa", "b": "doanchinhthuan", "name": "Đại Lý tứ vệ"}]);
/* ============ v1.2: chuỗi phụ bản boss mốc cấp 20-200 ============ */
export const DUNGEONS = [
  { id: "hacmoc", name: "Hắc Mộc Nhai", lv: 20, boss: "Hắc Phong Ma Ngưu", model: "monster1", tint: [0.75, 0.6, 0.9], h: 3.6, role: "dps", skill: { name: "Hắc Phong Diệt Thế", kind: "all", mult: 1.2 }, vfx: "ngudoc", minions: ["maGiaoDo", "hacy"], lines: ["Kẻ nào dám xông vào Hắc Mộc Nhai!", "Grào! Các ngươi chọc giận ta rồi!"] },
  { id: "bangphong", name: "Băng Phong Động", lv: 40, boss: "Băng Tằm Cổ Thú", model: "quai", tint: [0.65, 0.9, 1.25], h: 3.2, role: "ctrl", skill: { name: "Hàn Băng Phong Ấn", kind: "stun", mult: 1.5 }, vfx: "thuyyen", minions: ["sonyeuhoa", "tuThu"], lines: ["Hàn khí ngàn năm, kẻ phàm tục không chịu nổi!", "Đóng băng hết cho ta!"] },
  { id: "hoadiem", name: "Hỏa Diệm Sơn", lv: 60, boss: "Hỏa Kỳ Lân Ma", model: "monster1", tint: [1.3, 0.55, 0.35], h: 3.5, role: "dps", skill: { name: "Phần Thiên Liệt Diễm", kind: "all", mult: 1.3 }, vfx: "thiennhan", minions: ["maVe", "tuThu"], lines: ["Lửa của ta thiêu rụi cả giang hồ!", "Cháy! Cháy hết đi!"] },
  { id: "docchieu", name: "Độc Chiểu Cổ Đầm", lv: 80, boss: "Vạn Độc Cổ Vương", model: "quai", tint: [0.55, 1.1, 0.5], h: 3.3, role: "ctrl", skill: { name: "Vạn Cổ Phệ Tâm", kind: "poison", mult: 1.1 }, vfx: "ngudoc", minions: ["phiTac", "maGiaoDo"], lines: ["Độc của ta, thần tiên cũng khó cứu!", "Cổ trùng, ăn sạch chúng!"] },
  { id: "loiding", name: "Lôi Đình Tuyệt Bích", lv: 100, boss: "Lôi Thần Hộ Vệ", model: "vosu", tint: [0.8, 0.8, 1.3], h: 3.0, role: "dps", skill: { name: "Ngũ Lôi Oanh Đỉnh", kind: "col", mult: 2.0 }, vfx: "conlon", minions: ["kiemKhach", "hacy"], lines: ["Thiên lôi giáng thế, ai dám chống trời!", "Sấm sét, nghe lệnh ta!"] },
  { id: "quangminh", name: "Quang Minh Thánh Điện", lv: 120, boss: "Thánh Hỏa Ma Tôn", model: "hero", tint: [1.3, 0.8, 0.4], h: 2.6, role: "tank", skill: { name: "Thánh Hỏa Phần Tâm", kind: "row", mult: 2.0 }, vfx: "minhgiao", minions: ["maVe", "maGiaoDo"], lines: ["Thánh hỏa bất diệt, ma tôn giáng lâm!", "Quỳ xuống trước thánh hỏa!"] },
  { id: "thienma", name: "Thiên Ma Cổ Mộ", lv: 140, boss: "Thiên Ma Lão Tổ", model: "hoathuong", tint: [0.55, 0.4, 0.85], h: 2.7, role: "ctrl", skill: { name: "Ma Âm Phệ Phách", kind: "stun", mult: 1.8 }, vfx: "thiennhan", minions: ["tuThu", "hacy"], lines: ["Ngàn năm ngủ say, nay ta tỉnh giấc!", "Ma âm vang vọng, hồn phách tan biến!"] },
  { id: "thanlong", name: "Thần Long Bí Cảnh", lv: 160, boss: "Thần Long Ma Ảnh", model: "monster1", tint: [0.45, 0.95, 1.15], h: 3.8, role: "dps", skill: { name: "Long Ngâm Cửu Thiên", kind: "all", mult: 1.4 }, vfx: "doanthi", minions: ["kiemKhach", "maVe"], lines: ["Long uy không thể phạm!", "Cửu thiên long ngâm, vạn vật thần phục!"] },
  { id: "thaonguyen", name: "Thảo Nguyên Ma Trại", lv: 180, boss: "Thiết Mộc Chân Ma", model: "vosu", tint: [0.95, 0.75, 0.5], h: 2.8, role: "tank", skill: { name: "Vạn Mã Bôn Đằng", kind: "row", mult: 2.1 }, vfx: "thienvuong", minions: ["cuopduong", "phiTac"], lines: ["Thảo nguyên là của ta, ai dám tranh!", "Thiết kỵ xung phong, san bằng tất cả!"] },
  { id: "kiemtrung", name: "Kiếm Trủng Tuyệt Địa", lv: 200, boss: "Độc Cô Kiếm Ma", model: "kiemkhach", tint: [0.9, 0.95, 1.25], h: 2.9, role: "dps", skill: { name: "Vạn Kiếm Quy Tông", kind: "all", mult: 1.45 }, vfx: "vodang", minions: ["kiemKhach", "kiemKhach"], lines: ["Kiếm đạo vô địch, cầu một trận bại!", "Vạn kiếm quy tông — tiếp chiêu!"] }
];
ACHIEVEMENTS.push(
  { id: "a_dun3", name: "Phụ bản thợ săn", desc: "Qua 3 phụ bản boss", test: (s) => [Object.keys(s.dungeon2?.cleared || {}).length, 3], reward: { ingot: 200, items: [["ruongbaovat", 2]] } },
  { id: "a_dun10", name: "Diệt ma vô song", desc: "Qua cả 10 phụ bản boss tới cấp 200", test: (s) => [Object.keys(s.dungeon2?.cleared || {}).length, 10], reward: { ingot: 1000, items: [["ruongvang", 3], ["linhqua", 30]] } }
);
/* ============ v1.2: kỹ năng phái mở rộng slot 5-9 (cấp 20/50/100/150/200), tổng 9 chiêu/phái ============ */
{
  const EXTRA = {
    thieulam: ["Kim Cương Phục Ma Quyển", "Dịch Cân Tẩy Tủy", "La Hán Kim Thân", "Thập Bát La Hán Trận", "Như Lai Thần Chưởng"],
    thienvuong: ["Phá Quân Thương Pháp", "Dương Gia Hồi Xuân", "Thiết Bích Kim Thuẫn", "Dương Môn Thất Tướng Trận", "Thừa Long Phá Thiên"],
    duongmon: ["Mạn Thiên Hoa Vũ", "Giải Độc Hoàn Hồn Tán", "Cơ Quan Hộ Vệ", "Đường Môn Thập Nhị Sát", "Bạo Vũ Diệt Môn"],
    ngudoc: ["Ngũ Độc Đoạn Trường", "Cổ Vương Hồi Sinh", "Bách Cổ Hộ Thể", "Ngũ Độc Đại Trận", "Thiên Cổ Phệ Thiên"],
    ngami: ["Ỷ Thiên Kiếm Khí", "Cửu Âm Hồi Xuân", "Phật Quang Hộ Thể", "Nga Mi Kiếm Trận", "Ỷ Thiên Đồ Long"],
    thuyyen: ["Băng Phong Vạn Lý", "Ngọc Nữ Hồi Xuân", "Băng Tâm Hộ Thể", "Thúy Yên Song Đao Trận", "Bích Hải Triều Thiên"],
    caibang: ["Đả Cẩu Bổng Pháp", "Túy Quyền Hồi Khí", "Hàng Long Hộ Thể", "Cái Bang Đại Trận", "Giáng Long Thập Bát Chưởng"],
    thiennhan: ["Ma Âm Đoạn Hồn", "Huyết Ma Hồi Sinh", "Thiên Ma Kim Thân", "Thập Nhị Sát Trận", "Thiên Ma Diệt Thế"],
    vodang: ["Thái Cực Vô Cực Kiếm", "Thuần Dương Hồi Khí", "Thái Cực Hộ Thể", "Chân Vũ Thất Tiệt Trận", "Thái Cực Sinh Lưỡng Nghi"],
    conlon: ["Ngũ Lôi Oanh Đỉnh", "Thanh Phong Hồi Xuân", "Kim Quang Hộ Thể", "Côn Lôn Kiếm Trận", "Cửu Thiên Ngũ Lôi"],
    minhgiao: ["Thánh Hỏa Phần Thiên", "Càn Khôn Hồi Sinh", "Thánh Hỏa Hộ Thể", "Minh Giáo Thánh Trận", "Đại Thánh Hỏa Diệt Thế"],
    doanthi: ["Lục Mạch Tề Phát", "Nhất Dương Hồi Xuân", "Đoàn Gia Hộ Thể", "Lục Mạch Kiếm Trận", "Nhất Dương Chỉ Thiên"],
    magiao: ["Quỳ Hoa Đoạn Hồn", "Hấp Tinh Hồi Khí", "Ma Giáo Hộ Thể", "Nhật Nguyệt Đại Trận", "Quỳ Hoa Diệt Thế"],
    tieudao: ["Bắc Minh Thần Công", "Lăng Ba Hồi Xuân", "Tiêu Dao Hộ Thể", "Tiêu Dao Kiếm Trận", "Thiên Sơn Lục Dương Chưởng"]
  };
  for (const s of SECTS) if (EXTRA[s.id] && s.skills.length < 9) s.skills.push(...EXTRA[s.id]);
}


/* ============ v1.4: vật phẩm theo bậc cấp 20→200 (59 món mới, id mới, giữ nguyên id/giá cũ) ============
   Mỗi bậc 20/40/.../200: rương + chìa khóa + đan EXP chưởng môn + đan EXP đệ tử (40 món);
   bậc 20/60/100/140/200 thêm: món thể lực, Linh Quả thần thú, đá cường hóa (15 món);
   đặc biệt: thẻ đổi tên, chiến cổ lệnh (buff trận), vé quét phụ bản, hộp mảnh SS (4 món).
   Hiệu quả đan EXP tính % cấp hiện tại nên không lỗi thời ở cấp cao. shop = giá KNB ở Chợ, reqLv = cấp mở bán. */
export const ITEM_GROUPS = [["all", "Tất cả", "🎒"], ["ruong", "Rương", "🧧"], ["danduoc", "Đan dược", "💊"],
  ["theluc", "Thể lực", "⚡"], ["thanthu", "Thần thú", "🍑"], ["cuonghoa", "Cường hóa", "💎"], ["dacbiet", "Đặc biệt", "✨"]];
{
  const TIERS = [20, 40, 60, 80, 100, 120, 140, 160, 180, 200];
  const CHEST = ["Tử Kim", "Huyền Thiết", "Long Văn", "Phượng Vũ", "Kỳ Lân", "Thanh Long", "Chu Tước", "Huyền Vũ", "Bạch Hổ", "Thần Thoại"];
  const DAN = ["Tụ Khí", "Ngưng Khí", "Hóa Khí", "Kim Đan", "Nguyên Anh", "Hóa Thần", "Luyện Hư", "Hợp Thể", "Đại Thừa", "Phi Thăng"];
  const HDAN = ["Linh Đan Thượng Phẩm", "Tẩy Tủy Đan", "Dịch Cân Đan", "Hoán Cốt Đan", "Ngọc Lộ Đan", "Tiên Linh Đan", "Thần Lực Đan", "Hỗn Nguyên Đan", "Cửu Chuyển Đan", "Thái Ất Kim Đan"];
  const chestPrice = [60, 80, 100, 130, 160, 200, 240, 290, 350, 450], keyPrice = [25, 35, 45, 55, 70, 85, 100, 120, 150, 200];
  TIERS.forEach((lv, i) => {
    ITEMS["ruong" + lv] = { name: `Rương ${CHEST[i]}`, icon: "🧧", type: "chest", chestLv: lv, key: "chiakhoa" + lv,
      desc: `Rương bậc cấp ${lv}: mở ra bạc lớn, trang bị phẩm ${lv >= 140 ? "Hoàng kim" : lv >= 80 ? "Truyền thuyết" : "Hiếm"} theo cấp chưởng môn, mảnh đệ tử${lv >= 100 ? " SS" : ""}, đan dược. Cần Chìa khóa ${CHEST[i]}.`,
      price: chestPrice[i] * 100, shop: chestPrice[i], reqLv: lv, group: "ruong", stack: 999 };
    ITEMS["chiakhoa" + lv] = { name: `Chìa khóa ${CHEST[i]}`, icon: "🗝️", type: "mat",
      desc: `Chìa khóa mở Rương ${CHEST[i]} (bậc cấp ${lv}).`, price: keyPrice[i] * 100, shop: keyPrice[i], reqLv: lv, group: "ruong", stack: 999 };
    ITEMS["danexp" + lv] = { name: DAN[i] + " Đan", icon: "🟠", type: "use", expPct: 0.05 + i * 0.005,
      desc: `Đan dược bậc cấp ${lv}: chưởng môn nhận kinh nghiệm bằng ${5 + i * 0.5}% cấp hiện tại.`,
      price: 3000 + i * 3000, shop: 30 + i * 30, reqLv: lv, group: "danduoc", stack: 999 };
    ITEMS["danhd" + lv] = { name: HDAN[i], icon: "💊", type: "use", heroExpPct: 0.1 + i * 0.01,
      desc: `Đan dược bậc cấp ${lv}: đệ tử ra trận nhận kinh nghiệm bằng ${10 + i}% cấp chưởng môn.`,
      price: 3000 + i * 3000, shop: 30 + i * 30, reqLv: lv, group: "danduoc", stack: 9999 };
  });
  const FOOD = [[20, "Yến Tiệc Giang Hồ", "🍖", 15, 30], [60, "Bát Trân Ngọc Thực", "🍲", 25, 60],
    [100, "Long Nhục Phượng Tủy", "🍗", 35, 100], [140, "Tiên Gia Yến", "🍱", 45, 150], [200, "Thần Tiên Yến Tiệc", "🍽️", 60, 220]];
  for (const [lv, name, icon, sta, shop] of FOOD)
    ITEMS["theluc" + lv] = { name, icon, type: "use", stamina: sta, desc: `Món ăn bậc cấp ${lv}: hồi ${sta} thể lực.`,
      price: shop * 100, shop, reqLv: lv, group: "theluc", stack: 999 };
  const FRUIT = [[20, "Linh Quả Thượng Phẩm", 300, 40], [60, "Chu Quả", 800, 80], [100, "Bàn Đào", 2000, 140],
    [140, "Nhân Sâm Quả", 4000, 220], [200, "Thần Quả", 8000, 350]];
  for (const [lv, name, petExp, shop] of FRUIT)
    ITEMS["linhqua" + lv] = { name, icon: "🍑", type: "mat", petExp,
      desc: `Thức ăn thần thú bậc cấp ${lv}: mỗi quả +${petExp.toLocaleString("vi-VN")} kinh nghiệm thần thú (cho ăn ở trang Thần thú).`,
      price: shop * 100, shop, reqLv: lv, group: "thanthu", stack: 9999 };
  const STONE = [[20, "Huyền Tinh Thượng Phẩm", 3, 8], [60, "Tử Tinh Thạch", 6, 16], [100, "Long Tinh Thạch", 10, 28],
    [140, "Thần Tinh Thạch", 16, 45], [200, "Hỗn Độn Tinh Thạch", 25, 70]];
  for (const [lv, name, mul, shop] of STONE)
    ITEMS["stone" + lv] = { name, icon: "💎", type: "mat", stoneMul: mul,
      desc: `Đá cường hóa bậc cấp ${lv}: khi cường hóa trang bị, 1 viên tính bằng ${mul} Huyền Tinh Thạch.`,
      price: shop * 100, shop, reqLv: lv, group: "cuonghoa", stack: 999 };
  ITEMS.thedoiten = { name: "Thẻ Đổi Tên", icon: "🏷️", type: "special", desc: "Đổi tên chưởng môn (dùng trong Túi nải).",
    price: 20000, shop: 200, reqLv: 1, group: "dacbiet", stack: 99 };
  ITEMS.chiencolenh = { name: "Chiến Cổ Lệnh", icon: "🥁", type: "use", buffMin: 30,
    desc: "Đánh trống trận: đệ tử +10% Công trong 30 phút (dùng chồng tối đa 2 giờ).",
    price: 8000, shop: 80, reqLv: 40, group: "dacbiet", stack: 999 };
  ITEMS.vequet = { name: "Vé Quét Phụ Bản", icon: "🎟️", type: "use", sweep: 1,
    desc: "Dùng để hồi 1 lượt cho mọi phụ bản boss hôm nay (không vượt trần lượt theo VIP).",
    price: 10000, shop: 100, reqLv: 60, group: "dacbiet", stack: 999 };
  ITEMS.hopmanhss = { name: "Hộp Mảnh Thần Tướng", icon: "🎴", type: "chest", shardBox: 20,
    desc: "Mở ra nhận 20 mảnh của một đệ tử phẩm SS ngẫu nhiên (chưa có sẽ gia nhập).",
    price: 30000, shop: 300, reqLv: 100, group: "dacbiet", stack: 999 };
}
/** nhóm/cấp mở bán của vật phẩm cũ (mới đã có sẵn trong định nghĩa) — dùng cho Chợ + Túi nải lọc */
export const itemMeta = (id) => { const d = ITEMS[id] || {};
  if (d.group) return { group: d.group, reqLv: d.reqLv || 1 };
  const OLD = { ruongvang: ["ruong", 1], chiakhoa: ["ruong", 1], ruongbac: ["ruong", 1], ruongbaovat: ["ruong", 1], chest: ["ruong", 1],
    linhdan: ["danduoc", 1], nguyenkhi: ["danduoc", 1], exp1: ["danduoc", 1], daotien: ["danduoc", 1], hp1: ["danduoc", 1], mp1: ["danduoc", 1],
    gaquay: ["theluc", 1], tuyetlien: ["theluc", 1], linhqua: ["thanthu", 1], stone: ["cuonghoa", 1], boiduong: ["cuonghoa", 1],
    book: ["dacbiet", 1], bitich: ["dacbiet", 1], kanglong: ["dacbiet", 1], dauchuyen: ["dacbiet", 1], batphuong: ["dacbiet", 1], tp: ["dacbiet", 1] };
  const [group, reqLv] = OLD[id] || ["dacbiet", 1]; return { group, reqLv }; };


/* ============ v1.4: chiêu mộ đệ tử theo cấp chưởng môn tới 200 ============
   Bể mở dần theo mốc cấp: tỉ lệ S/SS tăng dần; người mới cấp thấp vẫn quay được B/A + cơ hội S/SS.
   Bảo hiểm: chắc chắn S trở lên sau 10 lần, SS sau 50 lần (đếm ở save.rec.pityS/pitySS).
   Sự kiện tuần mô phỏng local: phái luân phiên theo tuần được tăng trọng số ×3 trong bể. */
export const RECRUIT_POOLS = [ // [cấp mở bể, tỉ lệ % B/A/S/SS/SR/SR+/SSS] — mốc hạ cuối: SR từ cấp 1 (0,3%), SR+ cấp 20, SSS cấp 40 (hiếm nhất)
  [1, [49.7, 38, 10, 2, 0.3, 0, 0]], [20, [41.5, 40, 15, 3, 0.4, 0.1, 0]], [40, [34.4, 42, 19, 4, 0.5, 0.1, 0.05]], [60, [26.5, 41.5, 23.5, 6.5, 1.5, 0.4, 0.1]],
  [80, [20.6, 39, 29.6, 7.8, 2.2, 0.65, 0.15]], [100, [14.7, 37, 33.6, 11.4, 2.4, 0.75, 0.15]], [120, [10.7, 33, 37.4, 15, 2.9, 0.85, 0.15]], [140, [7.7, 29, 41, 18.6, 2.9, 0.7, 0.15]],
  [160, [4.8, 24, 43, 22.4, 4.5, 1.1, 0.2]], [180, [2.8, 19, 44, 26.3, 5.9, 1.7, 0.3]], [200, [0, 13.8, 46, 31.2, 6.7, 1.9, 0.4]]];
export const recruitPoolAt = (lv) => { let cur = RECRUIT_POOLS[0], next = null;
  for (const p of RECRUIT_POOLS) { if (lv >= p[0]) cur = p; else { next = p; break; } }
  return { lv: cur[0], rates: cur[1], next: next ? { lv: next[0], rates: next[1] } : null }; };
export const RECRUIT_COST = { knb: { 1: 30, 10: 270, 50: 1200 }, gold: { 1: 30000, 10: 270000, 50: 1200000 }, ticket: { 1: 1, 10: 10, 50: 50 } };
export const RECRUIT_PITY = { s: 10, ss: 50, sr: 40, srp: 100, sss: 300 }; // v2.0 thêm bảo hiểm SR/SR+/SSS
export const RECRUIT_HK = { cost1: 300, cost10: 2700, rates: [0, 0, 0, 0, 62, 30, 8], hkShare: 0.7 }; // v2.1 tăng giá theo user: x1 300 KNB, x10 2.700 KNB (giảm 10%); SR 62/SR+ 30/SSS 8, 70% dòng Hoàng Kim; chỉ trả KNB (vé thường không dùng), VIP giảm giá áp trên giá mới
/** phái tăng tỉ lệ tuần này (mô phỏng local, luân phiên 14 phái theo số tuần) */
export const recruitEventSect = (date = new Date()) => {
  const week = Math.floor((date - new Date(date.getFullYear(), 0, 1)) / (7 * 864e5));
  return SECTS[week % SECTS.length]; };
/** cấp khởi đầu của đệ tử mới chiêu mộ theo cấp chưởng môn (không còn cấp 1 ở chưởng môn 200) */
export const recruitStartLv = (charLv) => (charLv <= 10 ? 1 : Math.round(charLv * 0.75));
ITEMS.vechieumo = { name: "Vé Chiêu Mộ", icon: "🎟️", type: "mat", desc: "Vé quay bể chiêu mộ đệ tử theo cấp (1 vé = 1 lượt, dùng ở Phục Hổ Lâu). Không dùng cho bể Hoàng Kim — Hoàng Kim chỉ trả KNB.",
  price: 2500, shop: 25, reqLv: 1, group: "dacbiet", stack: 9999 };

/* ============ v1.3: thành tựu liên chiêu/combo ============ */
ACHIEVEMENTS.push(
  { id: "a_combo25", name: "Liên kích nhập môn", desc: "Đạt combo x25 trong một trận", test: (s) => [s.combo?.best || 0, 25], reward: { gold: 60000, items: [["book", 3]] } },
  { id: "a_combo50", name: "Liên hoàn bất tuyệt", desc: "Đạt combo x50 trong một trận", test: (s) => [s.combo?.best || 0, 50], reward: { ingot: 150, items: [["gaquay", 5]] } },
  { id: "a_combo100", name: "Bách liên kích", desc: "Đạt combo x100 trong một trận", test: (s) => [s.combo?.best || 0, 100], reward: { ingot: 300, items: [["ruongbaovat", 2]] } },
  { id: "a_combo200", name: "Thiên hạ vô song", desc: "Đạt combo x200 trong một trận", test: (s) => [s.combo?.best || 0, 200], reward: { ingot: 800, items: [["ruongvang", 3], ["chiakhoa", 3]] } },
  { id: "a_chain10", name: "Liên chiêu thành thục", desc: "Kích hoạt 10 chuỗi liên chiêu môn phái", test: (s) => [s.combo?.chains || 0, 10], reward: { gold: 100000, items: [["book", 5]] } },
  { id: "a_chain50", name: "Liên chiêu tông sư", desc: "Kích hoạt 50 chuỗi liên chiêu môn phái", test: (s) => [s.combo?.chains || 0, 50], reward: { ingot: 400, items: [["bitich", 5]] } },
  { id: "a_react20", name: "Ngũ hành biến hóa", desc: "Kích hoạt 20 phản ứng trạng thái", test: (s) => [s.combo?.reactions || 0, 20], reward: { ingot: 200, items: [["linhqua", 30]] } },
  { id: "a_joint20", name: "Song kiếm hợp bích", desc: "Kích hoạt 20 hợp kích duyên phận/ngũ hành/vai trò", test: (s) => [(s.combo?.joints || 0) + (s.combo?.elem || 0) + (s.combo?.role || 0), 20], reward: { ingot: 250, items: [["gaquay", 8]] } },
  /* v1.4: thành tựu chiêu mộ */
  { id: "a_rec10", name: "Chiêu mộ sơ thành", desc: "Chiêu mộ đệ tử 10 lần", test: (s) => [s.rec?.total || 0, 10], reward: { items: [["vechieumo", 3], ["linhdan", 10]] } },
  { id: "a_rec50", name: "Môn đồ hưng thịnh", desc: "Chiêu mộ đệ tử 50 lần", test: (s) => [s.rec?.total || 0, 50], reward: { ingot: 200, items: [["vechieumo", 5]] } },
  { id: "a_rec100", name: "Bách đồ quy tông", desc: "Chiêu mộ đệ tử 100 lần", test: (s) => [s.rec?.total || 0, 100], reward: { ingot: 400, items: [["vechieumo", 10], ["ruongbaovat", 2]] } },
  { id: "a_rec500", name: "Vạn đồ triều tông", desc: "Chiêu mộ đệ tử 500 lần", test: (s) => [s.rec?.total || 0, 500], reward: { ingot: 1000, items: [["vechieumo", 20], ["hopmanhss", 1]] } },
  { id: "a_heroes200", name: "Anh kiệt đầy nhà", desc: "Sở hữu cả 200 đệ tử", test: (s) => [Object.keys(s.heroes || {}).length, 200], reward: { ingot: 1000, items: [["vechieumo", 20], ["ruong200", 1], ["chiakhoa200", 1]] } }
);

/* ================================================================ v1.4 THĂM BÁI TỚI CẤP 200
   14 chưởng môn môn phái (mở dần cấp 1→70) + 10 cao thủ ẩn thế mốc 20/40/…/200.
   Quà tính trong state.js visitMaster(): bạc/EXP/KNB theo cấp mở × hệ số thân mật,
   vật phẩm xoay vòng theo gift; lên bậc thân mật tặng rương+chìa bậc tương ứng. */
export const VISIT_TIERS = [
  { n: 0, name: "Sơ giao", mul: 1 }, { n: 5, name: "Quen biết", mul: 1.25 },
  { n: 15, name: "Thân thiết", mul: 1.5 }, { n: 30, name: "Tri kỷ", mul: 1.75 },
  { n: 60, name: "Tâm giao", mul: 2 }];
export const visitTierAt = (aff = 0) => VISIT_TIERS.reduce((t, x, i) => (aff >= x.n ? i : t), 0);
const _VM_SECT_LV = { thieulam: 1, ngami: 1, caibang: 1, magiao: 5, ngudoc: 5, tieudao: 10,
  thienvuong: 15, duongmon: 20, thuyyen: 25, thiennhan: 30, vodang: 40, conlon: 50, minhgiao: 60, doanthi: 70 };
const _VM_GIFT = ["linhdan", "book", "linhqua", "vechieumo"];
export const VISIT_MASTERS = [
  ...MVL_SECTS.map((sid, i) => { const L = SECT_LEADER[sid], h = HERO[L.hero];
    return { id: "vm-" + sid, sect: sid, hero: L.hero, name: h.name, title: "Chưởng môn " + SECT[sid].name,
      unlock: _VM_SECT_LV[sid], por: h.por || L.hero, gift: _VM_GIFT[i % 4], line: L.text }; }),
  { id: "vm-hoangthuong", name: "Hoàng Thường", title: "Cao thủ ẩn thế · Cửu Âm tác giả", unlock: 20, por: "vodanh", gift: "book",
    line: "Cửu Âm Chân Kinh viết ra từ thù hận, đọc được nó phải buông được thù. Chưởng môn trẻ, ngồi xuống uống trà." },
  { id: "vm-chubathong", name: "Chu Bá Thông", title: "Cao thủ ẩn thế · Lão Ngoan Đồng", unlock: 40, por: "khatcai", gift: "linhqua",
    line: "Haha! Song Thủ Hỗ Bác vui lắm, tay trái đánh tay phải! Ngươi chơi với lão ngoan đồng này một ván không?" },
  { id: "vm-vodanhthantang", name: "Vô Danh Thần Tăng", title: "Cao thủ ẩn thế · Tàng Kinh Các", unlock: 60, por: "taodia", gift: "linhdan",
    line: "Quét lá bốn mươi năm, mới hiểu võ học là để buông. Chưởng môn đã đi xa hơn nhiều người rồi." },
  { id: "vm-truongtamphong", name: "Trương Tam Phong", title: "Cao thủ ẩn thế · Võ Đang tổ sư", unlock: 80, por: "tamphong", gift: "book",
    line: "Thái Cực sinh Lưỡng Nghi, lấy nhu thắng cương. Cấp 80 mà tâm còn tĩnh, đáng khen." },
  { id: "vm-vuongtrungduong", name: "Vương Trùng Dương", title: "Cao thủ ẩn thế · Toàn Chân giáo tổ", unlock: 100, por: "giaodo", gift: "vechieumo",
    line: "Hoa Sơn luận kiếm năm xưa, thiên hạ đệ nhất cũng chỉ là hư danh. Ngươi tới cấp 100, giữ được tâm không?" },
  { id: "vm-tieudao-tu", name: "Tiêu Dao Tử", title: "Cao thủ ẩn thế · Tiêu Dao phái tổ", unlock: 120, por: "hutruc", gift: "linhqua",
    line: "Bắc Minh Thần Công thu nạp trăm sông. Tiêu dao tự tại, không tranh mà thắng." },
  { id: "vm-dococaubai", name: "Độc Cô Cầu Bại", title: "Cao thủ ẩn thế · Kiếm Ma", unlock: 140, por: "docobai", gift: "book",
    line: "Cả đời cầu một bại mà không được. Kiếm Trủng gió lạnh, ngươi là người đầu tiên leo tới đây thăm ta." },
  { id: "vm-datma", name: "Đạt Ma Tổ Sư", title: "Cao thủ ẩn thế · Thiền tông sơ tổ", unlock: 160, por: "huyentu", gift: "linhdan",
    line: "Diện bích chín năm, một hoa năm cánh. Võ và thiền vốn một gốc, chưởng môn hiểu được mấy phần?" },
  { id: "vm-duongqua", name: "Dương Quá", title: "Cao thủ ẩn thế · Thần Điêu Đại Hiệp", unlock: 180, por: "duongqua", gift: "vechieumo",
    line: "Ám Nhiên Tiêu Hồn Chưởng chỉ mạnh khi lòng đau. Mong chưởng môn không phải dùng tới nó." },
  { id: "vm-hoaluctienong", name: "Hoa Lục Tiên Ông", title: "Cao thủ ẩn thế · Nhất Mộng Hoa Lục", unlock: 200, por: "totinhha", gift: "linhqua",
    line: "Nhất mộng hoa lục, tỉnh giấc giang hồ. Cấp 200 rồi — cả võ lâm này là một giấc mộng đẹp của ngươi." }];
export const VISIT_STREAK = [[3, { gold: 20000, items: [["gaquay", 3]] }], [7, { ingot: 100, items: [["ruongbaovat", 1]] }],
  [14, { ingot: 200, items: [["vechieumo", 5]] }], [30, { ingot: 500, items: [["hopmanhss", 1], ["ruongbaovat", 2]] }]];
/* danh hiệu + thành tựu thăm bái (nhóm Xã hội) */
TITLES.push(
  _tt("visit10", "Kính Lão Đắc Thọ", "xahoi", 1, "Thăm bái cao thủ 10 lần", (s) => s.visit?.total || 0, 10),
  _tt("visit50", "Lễ Hiền Hạ Sĩ", "xahoi", 2, "Thăm bái cao thủ 50 lần", (s) => s.visit?.total || 0, 50),
  _tt("visit100", "Bái Sư Học Đạo", "xahoi", 3, "Thăm bái cao thủ 100 lần", (s) => s.visit?.total || 0, 100),
  _tt("visit300", "Vạn Lý Bái Sư", "xahoi", 5, "Thăm bái cao thủ 300 lần", (s) => s.visit?.total || 0, 300),
  _tt("visitaff", "Tâm Giao Chi Hữu", "xahoi", 4, "Đạt thân mật Tâm giao với 1 cao thủ",
    (s) => Math.max(0, ...Object.values(s.visit?.aff || {})), 60));
ACHIEVEMENTS.push(
  { id: "a_visit10", name: "Kính lão đắc thọ", desc: "Thăm bái cao thủ 10 lần", test: (s) => [s.visit?.total || 0, 10], reward: { gold: 30000, items: [["linhdan", 10]] } },
  { id: "a_visit50", name: "Lễ hiền hạ sĩ", desc: "Thăm bái cao thủ 50 lần", test: (s) => [s.visit?.total || 0, 50], reward: { ingot: 150, items: [["vechieumo", 3]] } },
  { id: "a_visit100", name: "Bái sư học đạo", desc: "Thăm bái cao thủ 100 lần", test: (s) => [s.visit?.total || 0, 100], reward: { ingot: 300, items: [["ruongbaovat", 2]] } },
  { id: "a_visit300", name: "Vạn lý bái sư", desc: "Thăm bái cao thủ 300 lần", test: (s) => [s.visit?.total || 0, 300], reward: { ingot: 800, items: [["hopmanhss", 1]] } },
  { id: "a_visitstreak7", name: "Ngày ngày thăm bái", desc: "Thăm bái 7 ngày liên tục", test: (s) => [s.visit?.streakBest || 0, 7], reward: { ingot: 200, items: [["vechieumo", 5]] } });
/* NPC đại diện 14 phái trong thành → nối thẳng tab Thăm bái */
for (const n of CITY_NPCS) if (n.group === "phai") { n.href = "su-kien.html#thambai"; if (!n.title.includes("Thăm bái")) n.title += " · Thăm bái"; }

/* ===== v1.5 PvP/PvE local: danh hiệu + thành tựu mới (đối thủ mô phỏng local) ===== */
TITLES.push(
  _tt("pvp_bachkim", "Luận Kiếm Bạch Kim", "chiendau", 3, "Đạt 1.500 điểm luận kiếm (hạng Bạch Kim)", (s) => s.arena?.pts || 0, 1500),
  _tt("pvp_tongsu", "Luận Kiếm Tông Sư", "chiendau", 5, "Đạt 2.000 điểm luận kiếm (hạng Tông Sư)", (s) => s.arena?.pts || 0, 2000),
  _tt("pvp_chiton", "Luận Kiếm Chí Tôn", "chiendau", 6, "Đạt 2.400 điểm luận kiếm (hạng Chí Tôn)", (s) => s.arena?.pts || 0, 2400),
  _tt("pvp_cup5", "Ngũ Quan Vương", "chiendau", 3, "Vô địch Giải Luận Kiếm 5 lần", (s) => s.bracket?.cups || 0, 5),
  _tt("pvp_cup20", "Thập Nhị Liên Quan", "chiendau", 5, "Vô địch Giải Luận Kiếm 20 lần", (s) => s.bracket?.cups || 0, 20),
  _tt("pvp_code1", "Giao Hữu Tỉ Võ", "chiendau", 2, "Thắng 1 trận mã đội hình bạn bè", (s) => s.pvp?.codeWins || 0, 1),
  _tt("pvp_code10", "Bách Chiến Giao Hữu", "chiendau", 4, "Thắng 10 trận mã đội hình bạn bè", (s) => s.pvp?.codeWins || 0, 10),
  _tt("pvp_master14", "Bại Tận Thập Tứ Phái", "chiendau", 6, "Thắng chưởng môn cả 14 phái", (s) => s.pvp?.masters?.length || 0, 14),
  _tt("pvp_streak10", "Thập Liên Thắng", "chiendau", 4, "Chuỗi thắng luận kiếm 10 trận", (s) => s.pvp?.bestStreak || 0, 10),
  _tt("pve_acmong1", "Ác Mộng Sơ Phá", "chiendau", 3, "Qua 1 phụ bản độ khó Ác Mộng", (s) => s.pve?.acmongClears || 0, 1),
  _tt("pve_acmong10", "Ác Mộng Chi Vương", "chiendau", 6, "Qua 10 lượt phụ bản Ác Mộng", (s) => s.pve?.acmongClears || 0, 10),
  _tt("pve_endless30", "Đăng Tháp Tam Thập", "chiendau", 3, "Leo tháp vô tận tới tầng 30", (s) => Math.max(s.pve?.endlessBest || 0, s.tower?.best || 0), 30),
  _tt("pve_endless50", "Đoạt Đỉnh Vô Song", "chiendau", 5, "Leo tháp vô tận tới tầng 50", (s) => Math.max(s.pve?.endlessBest || 0, s.tower?.best || 0), 50),
  _tt("pve_chal20", "Thử Thách Vô Song", "chiendau", 4, "Hoàn thành 20 thử thách PvE ngày", (s) => s.pve?.challengesDone || 0, 20)
);
ACHIEVEMENTS.push(
  { id: "a_pvp1500", name: "Hạng Bạch Kim", desc: "Đạt 1.500 điểm luận kiếm", test: (s) => [s.arena?.pts || 0, 1500], reward: { ingot: 300, items: [["ruongvang", 2]] } },
  { id: "a_pvp2400", name: "Hạng Chí Tôn", desc: "Đạt 2.400 điểm luận kiếm", test: (s) => [s.arena?.pts || 0, 2400], reward: { ingot: 1200, items: [["ruongbaovat", 3], ["hopmanhss", 2]] } },
  { id: "a_pvpcode5", name: "Tỉ võ giao hữu", desc: "Thắng 5 trận mã đội hình", test: (s) => [s.pvp?.codeWins || 0, 5], reward: { ingot: 250, items: [["ruongvang", 2]] } },
  { id: "a_pvpmaster7", name: "Khiêu chiến thất phái", desc: "Thắng chưởng môn 7 phái", test: (s) => [s.pvp?.masters?.length || 0, 7], reward: { ingot: 400, items: [["ruongbaovat", 2]] } },
  { id: "a_pveacmong5", name: "Phá Ác Mộng", desc: "Qua 5 lượt phụ bản Ác Mộng", test: (s) => [s.pve?.acmongClears || 0, 5], reward: { ingot: 600, items: [["ruongbaovat", 3]] } },
  { id: "a_pvechal10", name: "Thử thách ngày", desc: "Hoàn thành 10 thử thách PvE ngày", test: (s) => [s.pve?.challengesDone || 0, 10], reward: { ingot: 300, items: [["linhqua", 20]] } }
);

/* ============ v1.6: BÍ KÍP · TRANG BỊ · NHIỆM VỤ tới cấp 200, phẩm B / A / S / SS ============ */
export const RANKS = [ // dùng chung cho bí kíp, nhiệm vụ (trang bị dùng QUALITY 1..4 = B..SS)
  { id: 0, name: "B", color: "#5ab0ff", mul: 1 }, { id: 1, name: "A", color: "#c06bff", mul: 1.35 },
  { id: 2, name: "S", color: "#ffa23a", mul: 1.8 }, { id: 3, name: "SS", color: "#ff4d4d", mul: 2.5 }];
export const rankAtLv = (lv) => (lv > 150 ? 3 : lv > 100 ? 2 : lv > 50 ? 1 : 0);
/** Tàn Trang võ học theo phẩm: kinh nghiệm tu luyện bí kíp + nguyên liệu nâng tuyệt kỹ / kỹ năng trên cấp 50 */
[["Tàn Trang Lam (B)", 200, 30], ["Tàn Trang Tử (A)", 800, 80], ["Tàn Trang Kim (S)", 3000, 200], ["Tàn Trang Huyết (SS)", 10000, 500]].forEach(([name, exp, shop], r) => {
  ITEMS["tantrang" + r] = { name, icon: ["📄", "📜", "🧾", "📕"][r], type: "mat", bkExp: exp, rank: r, group: "dacbiet", reqLv: [1, 40, 90, 140][r], price: shop * 100, shop,
    desc: `Tàn trang võ học phẩm ${RANKS[r].name}: +${exp.toLocaleString("vi-VN")} kinh nghiệm khi tu luyện bí kíp; nguyên liệu nâng tuyệt kỹ/kỹ năng cấp ${[1, 51, 101, 151][r]}+.` }; });
ITEMS.rbikip = { name: "Rương Bí Kíp", icon: "📦", type: "special", group: "ruong", reqLv: 10, price: 30000, shop: 300, stack: 999, desc: "Mở ra 1 bí kíp ngẫu nhiên, phẩm theo cấp chưởng môn (cấp càng cao càng dễ ra S/SS)." };
ITEMS.dotphadan = { name: "Đột Phá Đan", icon: "🔮", type: "mat", group: "dacbiet", reqLv: 40, price: 20000, shop: 200, stack: 999, desc: "Thay bản trùng khi đột phá bí kíp (cấp 50/100/150) hoặc tiến phẩm trang bị." };

/** 40 bí kíp võ học (10 mỗi phẩm). stats: 2 chỉ số %; crit/dodge/lifesteal cộng thẳng, spd cộng điểm */
const _BK = (id, name, r, a, b, icon, desc) => ({ id, name, r, st: [a, b], icon, desc });
export const BIKIP = [
  _BK("thaito", "Thái Tổ Trường Quyền", 0, "atk", "hp", "👊", "Quyền pháp nhập môn của Cái Bang."), _BK("lahan", "La Hán Quyền", 0, "atk", "def", "🙏", "Quyền pháp Thiếu Lâm cơ bản."),
  _BK("thietbosam", "Thiết Bố Sam", 0, "def", "hp", "🛡️", "Ngoại công luyện da thịt cứng như sắt."), _BK("khinhthan", "Khinh Thân Thuật", 0, "spd", "dodge", "🍃", "Thân pháp nhẹ như chim yến."),
  _BK("phithach", "Phi Thạch Thủ", 0, "crit", "atk", "🪨", "Ném đá trúng huyệt."), _BK("nganghai", "Ngân Hải Kiếm Pháp", 0, "atk", "crit", "🗡️", "Kiếm pháp nhập môn Hoa Sơn."),
  _BK("duongsinh", "Dưỡng Sinh Thuật", 0, "hp", "lifesteal", "🌿", "Nội công điều hòa khí huyết."), _BK("baquai", "Bát Quái Chưởng", 0, "def", "dodge", "☯️", "Chưởng pháp xoay theo bát quái."),
  _BK("hoangsonkiem", "Hằng Sơn Kiếm Pháp", 0, "atk", "spd", "⚔️", "Kiếm pháp nữ đệ tử Hằng Sơn."), _BK("thiettuyen", "Thiết Tuyến Quyền", 0, "hp", "def", "🔗", "Quyền pháp luyện gân cốt."),
  _BK("kimchung", "Kim Chung Tráo", 1, "def", "hp", "🔔", "Hộ thể chân khí như chuông vàng."), _BK("nhatduong", "Nhất Dương Chỉ", 1, "atk", "crit", "☝️", "Chỉ pháp Đoàn thị Đại Lý."),
  _BK("thatthuong", "Thất Thương Quyền", 1, "atk", "lifesteal", "💢", "Quyền pháp bảy loại nội kình của Không Động."), _BK("bachdatoa", "Bạch Đà Sơn Quyền", 1, "atk", "hp", "🐫", "Quyền pháp Tây Vực."),
  _BK("thiensonlucduong", "Thiên Sơn Lục Dương Chưởng", 1, "atk", "def", "❄️", "Chưởng pháp của Thiên Sơn Đồng Mỗ."), _BK("ngocnu", "Ngọc Nữ Tâm Kinh", 1, "crit", "dodge", "🌸", "Tâm pháp Cổ Mộ phái."),
  _BK("hongthuy", "Hồng Thủy Thần Công", 1, "hp", "lifesteal", "🌊", "Nội công vận khí như sóng."), _BK("doanhon", "Đoạn Hồn Đao", 1, "atk", "spd", "🔪", "Đao pháp đoạt mạng."),
  _BK("thaicuckiem", "Thái Cực Kiếm", 1, "def", "dodge", "☯️", "Kiếm pháp Võ Đang lấy nhu chế cương."), _BK("huyetdao", "Huyết Đao Đại Pháp", 1, "atk", "crit", "🩸", "Tà công Huyết Đao môn."),
  _BK("dichcan", "Dịch Cân Kinh", 2, "hp", "def", "📿", "Thần công trấn tự của Thiếu Lâm."), _BK("cuuam", "Cửu Âm Chân Kinh", 2, "atk", "crit", "🌑", "Võ học tối thượng của Hoàng Thường."),
  _BK("lanhba", "Lăng Ba Vi Bộ", 2, "dodge", "spd", "💨", "Bộ pháp tuyệt thế của Tiêu Dao phái."), _BK("hoalongchuong", "Hỏa Diệm Đao", 2, "atk", "lifesteal", "🔥", "Đao khí lửa của Cưu Ma Trí."),
  _BK("tieudaobac", "Thiên Sơn Chiết Mai Thủ", 2, "atk", "dodge", "🌺", "Thủ pháp bẻ hoa của Tiêu Dao."), _BK("ammien", "Ám Nhiên Tiêu Hồn Chưởng", 2, "atk", "hp", "🖐️", "Chưởng pháp tự sáng của Dương Quá."),
  _BK("thaihuyen", "Thái Huyền Kinh", 2, "crit", "spd", "🌀", "Kinh văn khắc đá Hiệp Khách Đảo."), _BK("khanglong", "Kháng Long Hữu Hối", 2, "atk", "def", "🐉", "Chiêu mạnh nhất của Hàng Long."),
  _BK("tutduong", "Tử Hà Thần Công", 2, "hp", "crit", "🟣", "Nội công Hoa Sơn khí tông."), _BK("hapinh", "Hấp Tinh Đại Pháp", 2, "lifesteal", "hp", "🧲", "Hút nội lực đối thủ."),
  _BK("cuuduong", "Cửu Dương Thần Công", 3, "hp", "def", "☀️", "Thần công hộ thể, nội lực sinh sinh bất tức."), _BK("quyhoa", "Quỳ Hoa Bảo Điển", 3, "atk", "spd", "🌻", "Võ học nhanh nhất thiên hạ."),
  _BK("bacminh", "Bắc Minh Thần Công", 3, "lifesteal", "hp", "🌌", "Hút nội lực như biển nhận trăm sông."), _BK("doccocuukiem", "Độc Cô Cửu Kiếm", 3, "atk", "crit", "🗡️", "Kiếm pháp phá mọi chiêu thức."),
  _BK("hanglong", "Hàng Long Thập Bát Chưởng", 3, "atk", "def", "🐲", "Chưởng pháp chí cương chí dương."), _BK("lucmach", "Lục Mạch Thần Kiếm", 3, "atk", "crit", "✴️", "Kiếm khí vô hình từ sáu mạch."),
  _BK("cankhon", "Càn Khôn Đại Na Di", 3, "def", "dodge", "♾️", "Chuyển lực đánh trả, tâm pháp Minh Giáo."), _BK("thientaithu", "Tiên Thiên Công", 3, "hp", "lifesteal", "🌅", "Huyền công đệ nhất của Vương Trùng Dương."),
  _BK("vothuong", "Vô Tướng Kiếp Chỉ", 3, "crit", "spd", "👆", "Chỉ pháp biến ảo vô tướng."), _BK("thaicucthancong", "Thái Cực Thần Công", 3, "def", "hp", "☯️", "Tinh hoa Võ Đang, tứ lạng bạt thiên cân.")
];
export const BK = Object.fromEntries(BIKIP.map((b) => [b.id, b]));
export const BK_STAT_NAME = { atk: "Công", hp: "Sinh lực", def: "Thủ", crit: "Bạo kích", dodge: "Né tránh", lifesteal: "Hút máu", spd: "Tốc độ" };
export const BK_MAX = 200, BK_BREAKS = [50, 100, 150];
export const bkCap = (brk = 0) => (brk >= 3 ? 200 : BK_BREAKS[brk]);
/** giá trị 1 chỉ số của bí kíp ở cấp lv (tỉ lệ % hoặc điểm tốc) */
export function bkStat(r, key, lv) {
  const base = [0.015, 0.025, 0.035, 0.05][r], grow = [0.0003, 0.0004, 0.0006, 0.00075][r], v = base + grow * (lv - 1); // SS cấp 200 ≈ +20%/dòng
  if (key === "spd") return Math.round((v * 100) * 0.8);
  if (key === "crit" || key === "dodge") return +(v * 0.35).toFixed(4);
  if (key === "lifesteal") return +(v * 0.25).toFixed(4);
  return +v.toFixed(4);
}
export const bkExpNeed = (r, lv) => Math.round(40 * Math.pow(lv, 1.45) * [1, 1.3, 1.7, 2.2][r]);
export const bkBreakCost = (r, brk) => ({ gold: [20000, 120000, 600000][brk] * (1 + r), dup: 1 });
export const bkSlotLv = [1, 50, 100, 150, 180]; // ô 5 cấp 180 chỉ đệ tử Tinh Anh (v2.0)
export const bkDecompose = (b) => ({ id: "tantrang" + BK[b.id].r, n: 3 + Math.floor((b.lv || 1) / 10) + (b.brk || 0) * 3 });
/** phẩm bí kíp rơi theo cấp (B→SS) */
export function rollBkRank(lv, boost = 0) { const r = Math.random() * 100, w = lv > 150 ? [25, 35, 28, 12] : lv > 100 ? [35, 38, 20, 7] : lv > 50 ? [50, 33, 13, 4] : [70, 24, 5, 1];
  const ww = boost ? [w[0] * 0.5, w[1], w[2] * 1.5, w[3] * 2] : w, sum = ww.reduce((a, b) => a + b, 0); let acc = 0; for (let i = 0; i < 4; i++) { acc += ww[i] / sum * 100; if (r < acc) return i; } return 3; }

/** tuyệt kỹ đệ tử: tầng 1→200. Tầng ≤10 tham ngộ tỉ lệ bằng tàn chương; trên 10 nâng chắc chắn bằng bạc + tàn chương + Tàn Trang theo phẩm */
export const SK_HERO_MAX = 200;
export const skHeroMul = (sk = 1) => 1 + 0.15 * (Math.min(sk, 10) - 1) + 0.012 * Math.max(0, sk - 10);
export const skHeroCost = (sk) => ({ gold: Math.round(2000 * Math.pow(sk, 1.4)), book: Math.min(10, Math.ceil(sk / 20)), page: sk >= 50 ? { id: "tantrang" + skRank(sk + 1), n: 1 + Math.floor((sk % 50) / 10) } : (sk >= 20 ? { id: "tantrang0", n: 1 } : null) });

/** trang bị: rèn cấp 1→200 (không vượt cấp chưởng môn) và tiến phẩm Thường→B→A→S→SS */
export const EQ_MAX_LV = 200;
export const eqLvFactor = (lv) => 1 + lv * 0.35;
export const eqLvCost = (lv) => ({ gold: Math.round(60 * Math.pow(lv, 1.6)), stone: 1 + Math.floor(lv / 15) });
export const EQ_RANK_NEED = [0, 1, 10, 20, 30, 40, 60, 80]; // cấp rèn tiến phẩm (mốc hạ cuối): SS 30 · SR 40 · SR+ 60 · SSS 80
export const eqRankCost = (q) => ({ gold: [0, 5000, 40000, 250000, 1200000, 3000000, 6000000, 12000000][q], fodder: 1, pill: [0,0,0,1,2,3,5,8][q], thantinh: [0,0,0,0,0,2,5,12][q], rate: [1,1,1,1,1,0.75,0.60,0.45][q] });

/** NHIỆM VỤ tới cấp 200: chính tuyến chia 4 hồi theo phẩm (B 1–50, A 51–100, S 101–150, SS 151–200) */
export function mainQuests200() {
  const Q = [], push = (rank, id, nm, ds, kind, arg, goal, rw, go) => Q.push({ rank, id, nm, ds, kind, arg, goal, rw, go });
  const rwLv = (lv) => ({ gold: Math.round(3000 + lv * lv * 20), ingot: 20 + Math.floor(lv / 2), items: [["tantrang" + rankAtLv(lv), 2 + Math.floor(lv / 25)], ...(lv % 20 === 0 ? [["rbikip", 1]] : [])] });
  for (let lv = 5; lv <= 200; lv += 5) {
    const r = rankAtLv(lv), L = LOCATIONS.findIndex((x) => x.stages[x.stages.length - 1].lv >= lv);
    push(r, "q" + lv + "a", `Cảnh giới cấp ${lv}`, `Chưởng môn đạt cấp ${lv}`, "lv", null, lv, rwLv(lv), "gameplay.html");
    if (L >= 0 && lv % 10 === 0) push(r, "q" + lv + "b", `Chinh phục ${LOCATIONS[L].name}`, `Vượt qua địa danh ${LOCATIONS[L].name}`, "loc", L, L + 1, rwLv(lv), "gameplay.html");
    if (lv % 20 === 0) push(r, "q" + lv + "c", `Tu luyện bí kíp cấp ${lv}`, `Có 1 bí kíp đạt cấp ${lv}`, "bklv", null, lv, { items: [["tantrang" + r, 5 + lv / 10], ["dotphadan", 1]] }, "bi-kip.html#bikip");
    if (lv % 20 === 10) push(r, "q" + lv + "d", `Rèn binh khí cấp ${lv}`, `Có 1 trang bị cấp ${lv} trở lên`, "eqlv", null, lv, { gold: lv * 3000, items: [["stone", 10 + lv / 5]] }, "luyen-khi.html");
    if (lv % 25 === 0) push(r, "q" + lv + "e", `Tuyệt kỹ tầng ${lv}`, `Có 1 đệ tử tuyệt kỹ tầng ${lv}`, "sklv", null, lv, { items: [["tantrang" + r, 6], ["bitich", 2]] }, "bi-kip.html");
    if (lv === 50 || lv === 100 || lv === 150 || lv === 200) { const q = [0, 2, 3, 4, 4][lv / 50];
      push(r, "q" + lv + "f", `Thần binh phẩm ${QUALITY[q].rank}`, `Có trang bị phẩm ${QUALITY[q].rank}${lv === 200 ? " cấp 200" : ""}`, "eqq", lv === 200 ? 200 : 0, q, { ingot: lv * 2, items: [["dotphadan", 2]] }, "luyen-khi.html");
      push(r, "q" + lv + "g", `Bí kíp phẩm ${RANKS[Math.min(3, lv / 50)].name}`, `Sở hữu bí kíp phẩm ${RANKS[Math.min(3, lv / 50)].name}`, "bkr", null, Math.min(3, lv / 50), { items: [["rbikip", 2]] }, "bi-kip.html#bikip"); }
  }
  push(3, "v20_sr", "Thần binh phẩm SR", "Có trang bị phẩm SR trở lên (tiến phẩm ở Thần Binh Các cấp rèn 40)", "eqq", 0, 5, { ingot: 400, items: [["thantinh", 2]] }, "luyen-khi.html");
  push(3, "v20_srp", "Thần binh phẩm SR+", "Có trang bị phẩm SR+ trở lên (cấp rèn 60)", "eqq", 0, 6, { ingot: 800, items: [["thantinh", 3], ["ruong_sr", 1]] }, "luyen-khi.html");
  push(3, "v20_sss", "Thần binh phẩm SSS", "Có trang bị phẩm SSS (cấp rèn 200)", "eqq", 0, 7, { ingot: 1500, items: [["thantinh", 5], ["ruong_sr", 2]] }, "luyen-khi.html");
  push(3, "v20_hk", "Bộ Hoàng Kim", "Sở hữu 4 trang bị dòng Hoàng Kim", "eqline", "hoangkim", 4, { ingot: 600, items: [["thantinh", 2]] }, "tui-do.html");
  push(3, "v20_kp", "Bộ Kim Phong", "Sở hữu 3 trang bị dòng Kim Phong", "eqline", "kimphong", 3, { ingot: 400, items: [["da_phagiam_3", 1]] }, "tui-do.html");
  push(3, "v20_mp", "Bộ Môn Phái", "Sở hữu 4 trang bị dòng Môn Phái", "eqline", "monphai", 4, { ingot: 400, items: [["dotphadan", 2]] }, "tui-do.html");
  return Q;
}
/** Kỳ Duyên: bảng 4 nhiệm vụ phẩm B/A/S/SS làm mới được — mục tiêu đếm từ lúc nhận */
export const KY_DUYEN = [
  ["trip", "Hành hiệp trượng nghĩa", "Thắng {n} trận hành tẩu", [8, 15, 25, 40]], ["arena", "Luận kiếm tranh hùng", "Luận kiếm {n} trận", [2, 4, 6, 10]],
  ["dungeon", "Diệt ma vệ đạo", "Đánh boss phụ bản {n} lần", [1, 2, 3, 5]], ["recruit", "Chiêu hiền nạp sĩ", "Thu nhận đệ tử {n} lần", [1, 3, 5, 10]],
  ["tuluyen", "Bế quan tu luyện", "Tu luyện bí kíp {n} lần", [3, 6, 10, 20]], ["renluyen", "Thần binh lò luyện", "Rèn trang bị {n} cấp", [5, 10, 20, 40]],
  ["thamngo", "Ngộ đạo võ học", "Nâng tuyệt kỹ/kỹ năng {n} lần", [2, 4, 8, 15]], ["tower", "Công phá đỉnh cao", "Vượt {n} tầng Đoạt Đỉnh", [1, 2, 3, 5]]];
export const kdRankRoll = (lv) => { const r = Math.random() * 100, w = lv > 150 ? [20, 35, 30, 15] : lv > 100 ? [30, 38, 24, 8] : lv > 50 ? [45, 35, 15, 5] : [65, 27, 7, 1]; let a = 0; for (let i = 0; i < 4; i++) { a += w[i]; if (r < a) return i; } return 3; };
export const kdReward = (r, lv) => ({ gold: Math.round((2000 + lv * lv * 6) * [1, 2, 4, 8][r]), ingot: [0, 10, 30, 80][r], items: [["tantrang" + r, [2, 3, 4, 5][r]], ...(r >= 2 ? [["rbikip", 1]] : []), ...(r === 3 ? [["dotphadan", 1]] : [])] });

/* ============ v1.7: SKILL + TRANG BỊ (tiến hóa chiêu, ngũ hành khắc chế, bí kíp đặc biệt,
   bộ phái 2/4/6/8 + bộ ngũ hành 3/5, dòng phụ tẩy luyện, khảm đá, cường hóa an toàn) ============ */

/** bộ ngũ hành: mặc 3/5 món cùng hệ (hệ ghi trên món; món cũ suy từ bộ phái) */
export const HE_SETS = {
  "Kim": { name: "Kim · Sắc Bén", b3: { atk: 0.04 }, b5: { atk: 0.04, crit: 0.02 } },
  "Mộc": { name: "Mộc · Sinh Sôi", b3: { hp: 0.04 }, b5: { hp: 0.04, def: 0.02 } },
  "Thủy": { name: "Thủy · Nhu Hòa", b3: { def: 0.04 }, b5: { def: 0.03, hp: 0.03 } },
  "Hỏa": { name: "Hỏa · Liệt Diệm", b3: { crit: 0.025 }, b5: { atk: 0.04, crit: 0.015 } },
  "Thổ": { name: "Thổ · Hậu Trọng", b3: { hp: 0.03, def: 0.02 }, b5: { def: 0.04, hp: 0.03 } }
};
export const equipHe = (it) => it?.he || (it?.set ? SECT[it.set]?.he : null) || null;

/** dòng phụ tẩy luyện: số dòng theo phẩm Thường 0 / B 1 / A 2 / S 3 / SS 4.
    v là tỉ lệ cộng vào chỉ số người mặc (atk/hp/def %; crit/dodge/lifesteal cộng thẳng; spd điểm). Trần mỗi dòng theo phẩm. */
export const SUBLINE_N = [0, 1, 2, 3, 4, 5, 6, 7]; // Thường0 B1 A2 S3 SS4 SR5 SR+6 SSS7 (+1 nếu Tinh Anh)
export const SUBLINE_KEYS = EQ_ATTRS.slice();
export const SUBLINE_NAME = EQ_ATTR_NAME;
export const SUBLINE_BASE = { atk:.012,hp:.012,def:.012,crit:.004,dodge:.003,lifesteal:.003,spd:2,armorPen:.006,critResist:.005,
  critDmg:.012,accuracy:.005,ctrlResist:.007,cdr:.004,aoeDmg:.008,buffEff:.008,rageDrain:.004,reflect:.005,bossDmg:.010,
  dmgReduce:.004,rageGain:.008,healEff:.008,freeze:.003,burn:.005 };
/* trần 1 dòng tẩy luyện ở SSS (q=7, roll tối đa 1,5×): ghi rõ UI/README */
export const subLineCap = (k,q=7) => k==="spd" ? Math.round(SUBLINE_BASE[k]*(0.7+q*0.35)*1.5)
  : +(SUBLINE_BASE[k]*(0.7+q*0.35)*1.5).toFixed(4);
export function rollSubLine(q) {
  let keys = ["atk","hp","def","crit","dodge","lifesteal","spd"];
  if (q>=2) keys.push("armorPen","critResist","accuracy","bossDmg","rageGain");
  if (q>=3) keys.push("critDmg","ctrlResist","aoeDmg","dmgReduce","healEff");
  if (q>=4) keys.push("cdr","buffEff","rageDrain","reflect","freeze","burn");
  const k = keys[Math.floor(Math.random()*keys.length)], t = 0.5 + Math.random();
  const v = SUBLINE_BASE[k] * (0.7 + q * 0.35) * t;
  return { k, v: k === "spd" ? Math.max(1, Math.round(v)) : +v.toFixed(4), lock: false };
}
export const rollSubLines = (q, line="") => Array.from({ length: (SUBLINE_N[q]||0) + (line==="tinanh"?1:0) }, () => rollSubLine(q));
export const subLineTxt = (l) => `${SUBLINE_NAME[l.k]||l.k} ${l.k === "spd" ? "+" + l.v : "+" + (l.v * 100).toFixed(2).replace(/\.?0+$/, "") + "%"}`;
/** bổ sung trường v1.7 cho món cũ (save 1.5.1/1.6): hệ suy từ bộ, dòng phụ sinh theo phẩm, 3 lỗ đá trống */
export function ensureEquip(it) {
  if (!it || it.kind !== "equip") return it;
  it.q = Math.max(0, Math.min(7, it.q|0));
  if (!EQ_LINES[it.line]) it.line = it.set ? "monphai" : "thuong"; // đồ cũ: giữ nguyên chỉ số/phẩm, chỉ suy dòng
  if (!it.he) it.he = equipHe(it) || HE_LIST[[...String(it.uid || "x")].reduce((a, c) => a + c.charCodeAt(0), 0) % 5];
  if (!Array.isArray(it.subLines)) it.subLines = rollSubLines(it.q || 0, it.line);
  else if (it.line==="tinanh") while (it.subLines.length < (SUBLINE_N[it.q]||0)+1) it.subLines.push(rollSubLine(it.q));
  if (!Array.isArray(it.gems)) it.gems = [null, null, null];
  while (it.gems.length < 3) it.gems.push(null);
  return it;
}
/** lỗ đá mở theo phẩm/cấp rèn: lỗ 1 phẩm B+, lỗ 2 phẩm A+ hoặc cấp rèn 80, lỗ 3 phẩm S+ hoặc cấp rèn 140 */
export const gemHoleOpen = (it, i) => i === 0 ? it.q >= 1 : i === 1 ? (it.q >= 2 || it.lv >= 80) : (it.q >= 3 || it.lv >= 140);
export const gemHoleNeed = ["phẩm B trở lên", "phẩm A trở lên hoặc cấp rèn 80", "phẩm S trở lên hoặc cấp rèn 140"];

/** đá ngũ hành 5 hệ cấp 1–10: Kim Công, Mộc Sinh lực, Thủy Né, Hỏa Bạo, Thổ Thủ.
    Mỗi viên tối đa +4% (cấp 10); ghép 3 viên cùng hệ cùng cấp → 1 viên cấp trên. */
export const GEM_STAT = { "Kim": "atk", "Mộc": "hp", "Thủy": "dodge", "Hỏa": "crit", "Thổ": "def" };
export const gemId = (he, lv) => "da_" + { "Kim": "kim", "Mộc": "moc", "Thủy": "thuy", "Hỏa": "hoa", "Thổ": "tho" }[he] + "_" + lv;
export const gemVal = (he, lv) => { const k = GEM_STAT[he];
  return (k === "crit" || k === "dodge") ? +(0.0015 * lv).toFixed(4) : +(0.004 * lv).toFixed(4); };
for (const he of HE_LIST) for (let lv = 1; lv <= 10; lv++) {
  const k = GEM_STAT[he];
  ITEMS[gemId(he, lv)] = { name: `Đá ${he} cấp ${lv}`, icon: HE_ICON[he], type: "mat", group: "cuonghoa",
    gemHe: he, gemLv: lv, reqLv: lv === 1 ? 1 : 20 + lv * 15, shop: lv === 1 ? 15 : undefined, price: 1500 * lv, stack: 999,
    desc: `Khảm vào trang bị: ${SUBLINE_NAME[k]} +${(gemVal(he, lv) * 100).toFixed(2).replace(/\.?0+$/, "")}%. ${lv < 10 ? "Ghép 3 viên cùng hệ cùng cấp thành cấp " + (lv + 1) + " (Thần Binh Các)." : "Cấp tối đa."} 3 đá cùng hệ trên người +2% chỉ số hệ, 5 đá +5%.` };
}
ITEMS.da_tayluyen = { name: "Đá Tẩy Luyện", icon: "🌀", type: "mat", group: "cuonghoa", reqLv: 1, shop: 10, price: 1000, stack: 999,
  desc: "Tẩy luyện dòng phụ trang bị ở Thần Binh Các (khóa dòng giữ tốn thêm đá)." };
ITEMS.baohiem = { name: "Phù Bảo Hiểm Cường Hóa", icon: "🧿", type: "mat", group: "cuonghoa", reqLv: 1, shop: 25, price: 2500, stack: 999,
  desc: "Cường hóa thất bại không bị tụt cấp + (từ +5 trở lên thất bại sẽ tụt 1 cấp nếu không bảo hiểm). Dùng ở Túi nải / Thần Binh Các." };
/* v2.0 đá thuộc tính mới cấp 1–10, ghép 3→1 như đá ngũ hành */
export const GEM_KINDS = { phagiam:{name:"Đá Phá Giáp",icon:"🪓",stat:"armorPen",per:.003},
  khangbao:{name:"Đá Kháng Bạo",icon:"🛡️",stat:"critResist",per:.003},
  satbao:{name:"Đá Sát Thương Bạo",icon:"💥",stat:"critDmg",per:.008} };
export const gemKindId = (kind,lv) => "da_"+kind+"_"+lv;
export const gemKindVal = (kind,lv) => +(GEM_KINDS[kind].per*lv).toFixed(4);
for (const [kind,d] of Object.entries(GEM_KINDS)) for (let lv=1;lv<=10;lv++)
  ITEMS[gemKindId(kind,lv)] = { name:`${d.name} cấp ${lv}`, icon:d.icon, type:"mat", group:"cuonghoa", gemKind:kind, gemLv:lv, gemStat:d.stat,
    reqLv: lv===1?40:40+lv*12, shop: lv===1?60:undefined, price:3000*lv, stack:999,
    desc:`Khảm vào trang bị: ${EQ_ATTR_NAME[d.stat]} +${(gemKindVal(kind,lv)*100).toFixed(2).replace(/\.?0+$/,"")}%. ${lv<10?"Ghép 3 viên cùng loại cùng cấp thành cấp "+(lv+1)+" (Thần Binh Các).":"Cấp tối đa."}` };
ITEMS.thantinh = { name:"Thần Tinh", icon:"🌟", type:"mat", group:"dacbiet", reqLv:30, shop:350, price:80000, stack:999,
  desc:"Nguyên liệu tiến phẩm SS→SR (×2) · SR→SR+ (×5) · SR+→SSS (×12). Tách trang bị SR+ trở lên cũng ra Thần Tinh." };
ITEMS.ruong_sr = { name:"Rương Trang Bị SR", icon:"🎁", type:"chest", group:"ruong", reqLv:40, shop:800, price:200000, stack:99,
  desc:"Mở ra 1 trang bị phẩm SR cấp theo chưởng môn (dòng đặc biệt ngẫu nhiên, có cơ hội Hoàng Kim/Kim Phong) + 1 Thần Tinh. Bán ở Chợ và cửa hàng chiến công Tống Kim." };

/** tổng bonus trang bị đang mặc: bộ phái 2/4/6/8 + bộ ngũ hành 3/5 + dòng phụ + đá khảm (+ bộ đá cùng hệ).
    Trả {atk,hp,def,crit,dodge,lifesteal,spd} dạng tỉ lệ/cộng thẳng + lines mô tả cho UI. */
export function equipBonus(items, wearerSect = null) {
  const out = Object.fromEntries(EQ_ATTRS.map(k=>[k,0])), lines = [];
  const list = (items || []).filter(Boolean).map(ensureEquip);
  const add = (b, mul=1) => { for (const [k,v] of Object.entries(b||{})) if (k in out) out[k]+=v*mul; };
  const setCnt={}, heCnt={}, gemCnt={}, lineCnt={}, sub={}, gem={};
  for (const it of list) {
    const line=equipLine(it);
    if (line==="monphai" && it.set && EQ_SET[it.set]) setCnt[it.set]=(setCnt[it.set]||0)+1;
    else if (line!=="thuong") lineCnt[line]=(lineCnt[line]||0)+1;
    const he=equipHe(it); if (he) heCnt[he]=(heCnt[he]||0)+1;
    for (const l of it.subLines||[]) if (l.k in out) sub[l.k]=(sub[l.k]||0)+l.v;
    for (const g of it.gems||[]) { const d=g&&ITEMS[g]; if (!d) continue;
      if (d.gemHe) { gem[GEM_STAT[d.gemHe]]=(gem[GEM_STAT[d.gemHe]]||0)+gemVal(d.gemHe,d.gemLv); gemCnt[d.gemHe]=(gemCnt[d.gemHe]||0)+1; }
      else if (d.gemKind) gem[d.gemStat]=(gem[d.gemStat]||0)+gemKindVal(d.gemKind,d.gemLv); }
  }
  for (const [k,v] of Object.entries(sub)) out[k]+=Math.min(v, k==="spd"?40:["crit","dodge","lifesteal"].includes(k)?0.03:0.10);
  for (const [k,v] of Object.entries(gem)) out[k]+=Math.min(v, ["crit","dodge","armorPen","critResist"].includes(k)?0.04:0.12);
  for (const [id,n] of Object.entries(setCnt)) { const d=EQ_SET[id], got=[], half = wearerSect && wearerSect!==id ? 0.5 : 1;
    for (const m of [2,4,6,8]) if (n>=m) { add(d["b"+m],half); add(SECT_LINE_EXTRA[id]?.[m],half); got.push(m); }
    lines.push({kind:"monphai",id,name:"Môn Phái · "+d.name,color:d.color,n,got,next:[4,6,8].find(m=>n<m)||null,half:half<1,
      note: half<1?"sai phái: bonus giảm nửa":"đúng phái: bonus tối đa"}); }
  for (const [id,n] of Object.entries(lineCnt)) { const d=EQ_LINES[id], marks=Object.keys(d.bonuses).map(Number).sort((x,y)=>x-y), got=[];
    for (const m of marks) if (n>=m) { add(d.bonuses[m]); got.push(m); }
    lines.push({kind:"line",id,name:d.icon+" "+d.name,color:d.color,n,got,next:marks.find(m=>n<m)||null}); }
  for (const [he,n] of Object.entries(heCnt)) { const d=HE_SETS[he], got=[];
    for (const m of [3,5]) if (n>=m) { add(d["b"+m]); got.push(m); }
    if (n>=2) lines.push({kind:"he",id:he,name:"Bộ "+d.name,color:HE_COLOR[he],n,got,next:[3,5].find(m=>n<m)||null}); }
  for (const [he,n] of Object.entries(gemCnt)) if (n>=3) { const k=GEM_STAT[he];
    out[k]+=(k==="crit"||k==="dodge"?0.008:0.02)+(n>=5?(k==="crit"||k==="dodge"?0.012:0.03):0);
    lines.push({kind:"gem",id:he,name:`Đá ${he} ×${n}`,color:HE_COLOR[he],n,got:n>=5?[3,5]:[3],next:n>=5?null:5}); }
  for (const k of EQ_ATTRS) out[k]=Math.min(out[k], EQ_ATTR_CAP[k]); // trần tổng từng thuộc tính
  return { ...out, lines };
}
export const bonusTxt = (b) => Object.entries(b || {}).filter(([k, v]) => k !== "lines" && typeof v === "number" && Math.abs(v) > 0.00005)
  .map(([k, v]) => `${SUBLINE_NAME[k] || k} ${k === "spd" ? "+" + Math.round(v) : "+" + (v * 100).toFixed(1).replace(/\.0$/, "") + "%"}`).join(", ");
/* v2.1 sửa lỗi bảng đè nút (ảnh điện thoại thật): mỗi bộ 1 cụm ngắn, không liệt kê dài tràn bảng */
export const setProgressTxt = (bonus) => (bonus?.lines||[]).map(l =>
  `${l.name} ${l.n} món${l.got?.length?" ✔"+l.got.join("/"):""}${l.next?" · mốc kế "+l.next:""}${l.half?" · sai phái −50%":""}`).join(" · ");

/** 20 bí kíp mới (5 mỗi phẩm) có hiệu ứng đặc biệt thật trong trận đội.
    fx: {type, v} — v là giá trị gốc, nhân hệ số cấp bí kíp (0,5 + cấp/100, trần ×1,5 ở cấp 100+... cấp 200 ×2,5 nhưng từng loại có trần riêng khi áp). */
const _BK2 = (id, name, r, a, b, icon, desc, fx) => ({ id, name, r, st: [a, b], icon, desc, fx });
const BK_NEW = [
  _BK2("tuluyenquyet", "Tụ Luyện Quyết", 0, "atk", "spd", "🧘", "Vào trận đã tụ sẵn nội kình.", { type: "rageStart", v: 12 }),
  _BK2("thietsa", "Thiết Sa Chưởng", 0, "def", "hp", "🧱", "Da thịt như cát sắt, phản lại đòn đánh.", { type: "reflect", v: 0.04 }),
  _BK2("huonghuyet", "Hương Huyết Công", 0, "lifesteal", "crit", "🩸", "Bạo kích thì hút máu mạnh hơn.", { type: "critLifesteal", v: 0.06 }),
  _BK2("khiencan", "Kiên Cân Thuật", 0, "hp", "def", "🛡️", "Vào trận dựng khiên chân khí.", { type: "shieldStart", v: 0.05 }),
  _BK2("tucanh", "Túc Ảnh Bộ", 0, "spd", "dodge", "👣", "Thân pháp nhanh, nộ tích dần theo thời gian.", { type: "rageTick", v: 1.2 }),
  _BK2("nohoakinh", "Nộ Hỏa Kinh", 1, "atk", "crit", "🔥", "Càng đánh càng hăng, tuyệt kỹ cần ít nộ hơn.", { type: "ultCost", v: 8 }),
  _BK2("kimthan", "Kim Thân Bất Hoại", 1, "def", "hp", "🪙", "Thân như kim cương, phản đòn rõ rệt.", { type: "reflect", v: 0.07 }),
  _BK2("huyetma", "Huyết Ma Đại Pháp", 1, "lifesteal", "atk", "🦇", "Bạo kích hút máu của địch.", { type: "critLifesteal", v: 0.1 }),
  _BK2("chanKhi", "Chân Khí Hộ Thể", 1, "hp", "def", "🔵", "Khiên chân khí dày khi vào trận.", { type: "shieldStart", v: 0.09 }),
  _BK2("sinhsinh", "Sinh Sinh Quyết", 1, "hp", "lifesteal", "🌱", "Khí huyết tự sinh theo thời gian.", { type: "healTick", v: 0.006 }),
  _BK2("phongthan", "Phong Thần Quyết", 2, "spd", "atk", "🌪️", "Vào trận nộ khí đã đầy một phần.", { type: "rageStart", v: 28 }),
  _BK2("dauchuyen2", "Đấu Chuyển Tinh Di · Tàn", 2, "def", "dodge", "♻️", "Mượn lực đánh trả lực.", { type: "reflect", v: 0.11 }),
  _BK2("thanham", "Thanh Âm Tụ Khí", 2, "atk", "spd", "🎵", "Tiếng tiêu tụ khí, nộ tăng đều.", { type: "rageTick", v: 2.6 }),
  _BK2("huyetthan", "Huyết Thần Kinh", 2, "crit", "lifesteal", "🫀", "Bạo kích là hút máu.", { type: "critLifesteal", v: 0.16 }),
  _BK2("hoangkim", "Hoàng Kim Chiến Giáp", 2, "def", "hp", "👑", "Giáp vàng hộ thể đầu trận.", { type: "shieldStart", v: 0.14 }),
  _BK2("thienma", "Thiên Ma Giải Thể · Chân", 3, "atk", "crit", "😈", "Tuyệt kỹ cần ít nộ hơn hẳn.", { type: "ultCost", v: 18 }),
  _BK2("vothuong2", "Vô Thượng Kim Thân", 3, "hp", "def", "☸️", "Phản đòn mọi đòn đánh tới.", { type: "reflect", v: 0.16 }),
  _BK2("batdiet", "Bất Diệt Thần Công", 3, "hp", "lifesteal", "♾️", "Sinh lực tự hồi không ngừng.", { type: "healTick", v: 0.014 }),
  _BK2("khiendich", "Kiền Khôn Hộ Thể", 3, "def", "dodge", "🌀", "Khiên càn khôn đầu trận cực dày.", { type: "shieldStart", v: 0.2 }),
  _BK2("noithan", "Nộ Thần Quyết", 3, "atk", "spd", "⚡", "Vào trận nộ khí cuồn cuộn, tích nộ nhanh.", { type: "rageStart", v: 45 })
];
for (const b of BK_NEW) { BIKIP.push(b); BK[b.id] = b; } // tổng 60 bí kíp
export const BK_FX_NAME = { rageStart: "Nộ đầu trận", rageTick: "Hồi nộ theo thời gian", ultCost: "Giảm nộ cần tuyệt kỹ",
  reflect: "Phản đòn", critLifesteal: "Hút máu khi bạo kích", shieldStart: "Khiên đầu trận", healTick: "Hồi máu theo thời gian" };
export const bkFxVal = (b) => { const d = BK[b.id]; if (!d?.fx) return null;
  const cap = { rageStart: 60, rageTick: 5, ultCost: 30, reflect: 0.25, critLifesteal: 0.35, shieldStart: 0.3, healTick: 0.025 }[d.fx.type];
  return { type: d.fx.type, v: Math.min(cap, d.fx.v * (0.5 + (b.lv || 1) / 100)) }; };
export const bkFxTxt = (b) => { const f = bkFxVal(b); if (!f) return "";
  return `${BK_FX_NAME[f.type]} ${["reflect", "critLifesteal", "shieldStart", "healTick"].includes(f.type) ? (f.v * 100).toFixed(1).replace(/\.0$/, "") + "%" : "+" + Math.round(f.v * 10) / 10}`; };

/** tuyệt kỹ đệ tử: mốc tầng 100/200 chọn hướng A diện rộng / B đơn mục tiêu + khống chế */
export const ULT_PATH = {
  A: { name: "Hướng A · Diện rộng", desc: "Chiêu lan diện rộng hơn, uy lực mỗi mục tiêu giảm nhẹ" },
  B: { name: "Hướng B · Đơn + khống chế", desc: "Dồn một mục tiêu, uy lực tăng, kèm choáng" }
};
export function ultPathApply(skill, my) {
  const p = my?.ultPath || {}, out = { ...skill };
  const areaKind = { single: "row", stun: "row", drain: "row", row: "all", col: "all", poison: "all" };
  const singleKind = { row: "single", col: "single", all: "single", poison: "single" };
  for (const tier of [100, 200]) {
    if ((my?.sk || 1) < tier || !p[tier]) continue;
    if (p[tier] === "A") { out.kind = areaKind[out.kind] || out.kind; out.mult = +(out.mult * 0.88).toFixed(3); }
    else { out.kind = singleKind[out.kind] || (out.kind === "single" ? "stun" : out.kind); out.mult = +(out.mult * 1.22).toFixed(3); out.pathStun = (out.pathStun || 0) + 1; }
  }
  out.path = [100, 200].filter((t) => (my?.sk || 1) >= t && p[t]).map((t) => t + ":" + p[t]).join(" ");
  return out;
}

/* nhiệm vụ Kỳ Duyên + danh hiệu + thành tựu mốc skill/trang bị (đếm trọn đời s.cnt) */
KY_DUYEN.push(
  ["tayluyen", "Tẩy luyện thần binh", "Tẩy luyện dòng phụ {n} lần", [2, 5, 10, 20]],
  ["khamda", "Khảm đá ngũ hành", "Khảm đá vào trang bị {n} lần", [2, 4, 8, 15]],
  ["hopthanhbk", "Hợp thành bí kíp", "Hợp thành bí kíp {n} lần", [1, 2, 3, 5]],
  ["cuonghoa", "Cường hóa binh khí", "Cường hóa trang bị {n} lần", [3, 6, 12, 25]]);
TITLES.push(
  _tt("v17_skill50", "Kỹ Năng Hóa Cảnh", "chiendau", 3, "Một kỹ năng phái đạt cấp 50 (tiến hóa mốc đầu)", (s) => Math.max(0, ...(s.skills || [1])), 50),
  _tt("v17_skill200", "Thần Kỹ Vô Song", "chiendau", 6, "Một kỹ năng phái đạt cấp 200", (s) => Math.max(0, ...(s.skills || [1])), 200),
  _tt("v17_bk60", "Tàng Kinh Đại Sư", "suutam", 4, "Sở hữu 30 bí kíp võ học", (s) => (s.bk || []).length, 30),
  _tt("v17_set8", "Thần Binh Toàn Bộ", "suutam", 5, "Mặc đủ 8 món cùng bộ phái (chưởng môn)", (s) => { const c = {}; for (const it of Object.values(s.equip || {})) if (it?.set) c[it.set] = (c[it.set] || 0) + 1; return Math.max(0, ...Object.values(c)); }, 8),
  _tt("v17_tay100", "Luyện Khí Tông Sư", "suutam", 4, "Tẩy luyện dòng phụ 100 lần", (s) => s.cnt?.tayluyen || 0, 100),
  _tt("v17_gem5", "Ngũ Hành Đại Sư", "suutam", 4, "Khảm đá ngũ hành 50 lần", (s) => s.cnt?.khamda || 0, 50));
ACHIEVEMENTS.push(
  { id: "a_v17_skill100", name: "Kỹ năng cấp 100", desc: "Một kỹ năng phái đạt cấp 100", test: (s) => [Math.max(0, ...(s.skills || [1])), 100], reward: { items: [["tantrang2", 5], ["rbikip", 1]] } },
  { id: "a_v17_bkmerge", name: "Hợp thành bí kíp", desc: "Hợp thành bí kíp 10 lần", test: (s) => [s.cnt?.hopthanhbk || 0, 10], reward: { items: [["rbikip", 2]] } },
  { id: "a_v17_reroll", name: "Tẩy luyện 50 lần", desc: "Tẩy luyện dòng phụ 50 lần", test: (s) => [s.cnt?.tayluyen || 0, 50], reward: { items: [["da_tayluyen", 20]] } },
  { id: "a_v17_gem", name: "Khảm đá 30 lần", desc: "Khảm đá ngũ hành 30 lần", test: (s) => [s.cnt?.khamda || 0, 30], reward: { items: [["baohiem", 3]] } },
  { id: "a_v17_enh", name: "Cường hóa 100 lần", desc: "Cường hóa trang bị 100 lần", test: (s) => [s.cnt?.cuonghoa || 0, 100], reward: { gold: 500000, items: [["stone", 30]] } },
  { id: "a_v17_bk4", name: "Bốn ô bí kíp", desc: "Một đệ tử cấp 150 mở ô bí kíp thứ 4", test: (s) => [Math.max(0, ...Object.values(s.heroes || {}).map((h) => h.lv || 1)), 150], reward: { items: [["rbikip", 1], ["tantrang3", 2]] } });

/* ============ v1.7 INVENTORY: loại lọc túi nải + phẩm + chồng tối đa ============ */
/** mọi vật phẩm đều có trần chồng mỗi ô (món cũ thiếu stack → 999; Tàn Trang chồng 9999) */
for (const [id, d] of Object.entries(ITEMS)) if (!d.stack) d.stack = id.startsWith("tantrang") ? 9999 : 999;
/** loại lọc trong Túi nải/Kho phụ: trang bị xử lý riêng theo kind, còn lại theo itemKind() */
export const INV_KINDS = [["all", "Tất cả", "🎒"], ["equip", "Trang bị", "🗡️"], ["bikip", "Bí kíp", "📕"],
  ["dan", "Đan dược", "💊"], ["da", "Đá", "💎"], ["ruong", "Rương", "🧧"], ["nhiemvu", "Nhiệm vụ", "✉️"], ["khac", "Khác", "✨"]];
/** phân loại vật phẩm cho lọc túi: đá ngũ hành/đá tẩy luyện/phù bảo hiểm → Đá; Tàn Trang/Đột Phá Đan đúng nhóm */
export function itemKind(id) {
  const d = ITEMS[id] || {};
  if (d.type === "chest" || id === "rbikip" || id.startsWith("chiakhoa")) return "ruong";
  if (d.type === "book2" || id.startsWith("tantrang") || id === "bitich" || id === "book") return "bikip";
  if (d.gemHe || d.gemKind || d.stoneMul || id === "stone" || id === "da_tayluyen" || id === "baohiem") return "da";
  if (d.type === "quest") return "nhiemvu";
  if (id === "dotphadan" || id === "boiduong") return "dan";
  if (d.type === "use" && itemMeta(id).group !== "dacbiet") return "dan";
  return "khac";
}
/** phẩm B/A/S/SS (0..3) của vật phẩm nếu có (Tàn Trang theo rank), còn lại null.
    Trang bị: phẩm = QUALITY[q].rank, q=0 Thường không thuộc B/A/S/SS. */
export const itemRank = (id) => (ITEMS[id]?.rank !== undefined ? ITEMS[id].rank : null);
/** bỏ dấu tiếng Việt để tìm kiếm không dấu */
export const noDau = (t) => (t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();

/* ===== v1.8: Bang Chiến · Công Thành · Tống Kim — danh hiệu + thành tựu (đếm từ save thật s.war, mô phỏng local) ===== */
TITLES.push(
  _tt("v18_bang10", "Bang Chiến Tiên Phong", "xahoi", 2, "Thắng 10 trận Bang Chiến", (s) => s.war?.bang?.totalWins || 0, 10),
  _tt("v18_bang50", "Bang Chiến Danh Tướng", "xahoi", 4, "Thắng 50 trận Bang Chiến", (s) => s.war?.bang?.totalWins || 0, 50),
  _tt("v18_thanh1", "Chiếm Thành Đoạt Trại", "chiendau", 3, "Chiếm 1 thành trong Công Thành Chiến", (s) => s.war?.cong?.totalCaptured || 0, 1),
  _tt("v18_thanh5", "Ngũ Thành Chi Chủ", "chiendau", 5, "Chiếm thành 5 lần trong Công Thành Chiến", (s) => s.war?.cong?.totalCaptured || 0, 5),
  _tt("v18_thu10", "Thiết Bích Thủ Thành", "chiendau", 4, "Thủ thành thành công 10 lần", (s) => s.war?.cong?.totalDefended || 0, 10),
  _tt("v18_tk1000", "Tống Kim Dũng Sĩ", "chiendau", 2, "Tích lũy 1.000 chiến công Tống Kim", (s) => s.war?.tong?.totalMerit || 0, 1000),
  _tt("v18_tk6000", "Tống Kim Vạn Hộ", "chiendau", 4, "Tích lũy 6.000 chiến công Tống Kim (quân hàm Vạn Hộ)", (s) => s.war?.tong?.totalMerit || 0, 6000),
  _tt("v18_tk25000", "Nguyên Soái Tống Kim", "chiendau", 6, "Tích lũy 25.000 chiến công Tống Kim (quân hàm Nguyên Soái)", (s) => s.war?.tong?.totalMerit || 0, 25000),
  _tt("v18_boss5", "Trảm Nguyên Soái", "chiendau", 5, "Hạ Nguyên Soái địch trong Tống Kim 5 lần", (s) => s.war?.tong?.bossKills || 0, 5));
ACHIEVEMENTS.push(
  { id: "a_v18_bang1", name: "Bang Chiến trận đầu", desc: "Thắng 1 trận Bang Chiến", test: (s) => [s.war?.bang?.totalWins || 0, 1], reward: { gold: 100000, items: [["stone", 15]] } },
  { id: "a_v18_bang20", name: "Bang Chiến 20 thắng", desc: "Thắng 20 trận Bang Chiến", test: (s) => [s.war?.bang?.totalWins || 0, 20], reward: { ingot: 300, items: [["tantrang2", 6]] } },
  { id: "a_v18_thanh1", name: "Chiếm thành đầu tiên", desc: "Chiếm 1 thành trong Công Thành Chiến", test: (s) => [s.war?.cong?.totalCaptured || 0, 1], reward: { ingot: 200, items: [["ruongbaovat", 1]] } },
  { id: "a_v18_thu3", name: "Thủ thành 3 lần", desc: "Thủ thành thành công 3 lần", test: (s) => [s.war?.cong?.totalDefended || 0, 3], reward: { ingot: 300, items: [["tantrang2", 5]] } },
  { id: "a_v18_tk500", name: "Chiến công 500", desc: "Tích lũy 500 chiến công Tống Kim", test: (s) => [s.war?.tong?.totalMerit || 0, 500], reward: { gold: 200000, items: [["tantrang1", 5]] } },
  { id: "a_v18_tk10000", name: "Phó Tướng Tống Kim", desc: "Tích lũy 10.000 chiến công Tống Kim", test: (s) => [s.war?.tong?.totalMerit || 0, 10000], reward: { ingot: 800, items: [["dotphadan", 2], ["ruongbaovat", 2]] } },
  { id: "a_v18_boss1", name: "Hạ Nguyên Soái", desc: "Hạ Nguyên Soái địch trong Tống Kim 1 lần", test: (s) => [s.war?.tong?.bossKills || 0, 1], reward: { ingot: 400, items: [["tantrang3", 2]] } });

/* ===== v1.8 SKILL AOE ĐỆ TỬ (học bằng KNB) + SKILL BUFF + BUFF ĐẶC TRƯNG PHÁI =====
   AOE: ban đầu KHÓA, học bằng KNB theo phẩm (B rẻ → SS đắt), bậc cao mua thêm KNB.
   Học xong nâng 1→200 bằng bạc + Tàn Trang theo phẩm, đột phá 50/100/150.
   Buff đệ tử: ô riêng nâng 1→200, trần tổng buff mỗi chỉ số 35% (áp ở battle). */
export const AOE_LEARN_KNB = [50, 120, 300, 600, 1000, 1600, 2600]; // B/A/S/SS/SR/SR+/SSS
export const AOE_TIER2_KNB = [150, 360, 900, 1800, 3000, 4800, 7800]; // AOE bậc cao
export const AOE_NAMES = { thieulam: "La Hán Phục Ma Trận", thienvuong: "Phá Thiên Thương Vũ", duongmon: "Bạo Vũ Lê Hoa Tán",
  ngudoc: "Ngũ Độc Truy Hồn Tán", ngami: "Tam Nga Tề Tuyết Vũ", thuyyen: "Băng Vũ Liên Hoàn", caibang: "Giáng Long Quần Chưởng",
  thiennhan: "Liệt Hỏa Phần Thiên", vodang: "Thái Cực Kiếm Vũ", conlon: "Lôi Đình Vạn Quân", minhgiao: "Thánh Hỏa Phần Dã",
  doanthi: "Lục Mạch Tề Phát", magiao: "Hấp Tinh Đại Pháp Tán", tieudao: "Bắc Minh Khí Vũ" };
export const BUFF_NAMES = { thieulam: "Kim Chung Hộ Thể", thienvuong: "Thiên Vương Chiến Ý", duongmon: "Mê Ảnh Tật Phong",
  ngudoc: "Ngũ Độc Kỳ Kinh", ngami: "Mộng Điệp Hồi Xuân", thuyyen: "Băng Tâm Thanh Thần", caibang: "Túy Điệp Cuồng Vũ",
  thiennhan: "Thiên Ma Giải Thể", vodang: "Thái Cực Hộ Tâm", conlon: "Ngạo Tuyết Lăng Phong", minhgiao: "Thánh Hỏa Hộ Tâm",
  doanthi: "Kim Ngọc Mãn Đường", magiao: "Nhật Nguyệt Đồng Huy", tieudao: "Tiểu Vô Tướng Công" };
/** hình AOE theo vai trò: tank hàng, ctrl cột, dps/heal toàn sân (số mục tiêu theo cấp kỹ năng) */
export const aoeShape = (role) => role === "tank" ? "row" : role === "ctrl" ? "col" : "all";
export const aoeTargets = (lv, tier = 1) => Math.min(6, (lv >= 150 ? 6 : lv >= 100 ? 5 : lv >= 50 ? 4 : 3) + (tier >= 2 ? 1 : 0));
/** hệ số sát thương/mục tiêu: thấp hơn tuyệt kỹ đơn; 200 = 1,45 (x phẩm/bậc) + đợt hai 50% */
export const aoeMult = (lv, q = 0, tier = 1) => +(0.5 + Math.min(200, lv) * 0.00475).toFixed(3) * (1 + q * 0.08) * (tier >= 2 ? 1.3 : 1);
export const aoeEvo = (lv) => [50, 100, 150, 200].filter((m) => lv >= m)
  .map((m) => ({ 50: "4 mục tiêu + hiệu ứng hệ", 100: "5 mục tiêu, vùng rộng hơn", 150: "toàn bộ địch", 200: "đợt hai 50% sát thương" }[m]));
export function aoeInfo(h, my = {}) {
  const lv = my.aoeLv || 0, tier = my.aoeTier || 0, q = heroQ(h, my);
  return { name: AOE_NAMES[h.sect] || "Quần Công", he: SECT[h.sect]?.he, shape: aoeShape(h.role),
    learned: lv >= 1, lv, tier, targets: aoeTargets(Math.max(1, lv), tier),
    mult: aoeMult(Math.max(1, lv), q, tier), evo: aoeEvo(lv),
    learnKnb: AOE_LEARN_KNB[q], tier2Knb: AOE_TIER2_KNB[q] };
}
/** chi phí nâng AOE/Buff 1 cấp: bạc tăng theo cấp + Tàn Trang theo phẩm mỗi 10 cấp, đột phá 50/100/150 tốn thêm */
export function skillUpCostV18(lv, q = 0) { // lv = cấp hiện tại, nâng lên lv+1
  const next = lv + 1;
  const gold = Math.round((800 + lv * lv * 14) * (1 + q * 0.5));
  const pageN = [50, 100, 150].includes(next) ? 5 : next % 10 === 0 ? 2 : 0;
  return { gold, page: pageN ? { id: "tantrang" + Math.min(3, q), n: pageN } : null, breakthrough: [50, 100, 150].includes(next) };
}
/** buff đệ tử theo vai trò: hiệu ứng + phạm vi; giá trị theo cấp kỹ năng, trần tổng 35% */
export const BUFF_CAP = 0.35;
export function buffInfo(h, my = {}) {
  const lv = Math.max(1, my.buffLv || 1), v = +((0.06 + lv * 0.0009) * (1 + 0.06 * Math.max(0, heroQ(h, my) - 3))).toFixed(4); // Lv200 24%, SR/SR+/SSS +6/12/18%
  const byRole = {
    tank: { scope: "row", scopeName: "hàng trước", fx: { def: v, hp: v * 0.6 }, shield: 0.05 + lv * 0.0005, desc: `Thủ +${Math.round(v * 100)}%, khiên ${(5 + lv * 0.05).toFixed(0)}% máu cho hàng trước` },
    dps: { scope: "all", scopeName: "toàn đội", fx: { atk: v, crit: v * 0.35 }, desc: `Công +${Math.round(v * 100)}%, Bạo +${(v * 35).toFixed(1)}% toàn đội` },
    heal: { scope: "all", scopeName: "toàn đội", fx: { def: v * 0.5 }, healTick: 0.008 + lv * 0.00006, cleanse: true, desc: `Hồi ${(0.8 + lv * 0.006).toFixed(1)}%/giây + giải khống chế toàn đội` },
    ctrl: { scope: "back", scopeName: "hàng sau", fx: { atk: v * 0.7, dodge: v * 0.4 }, rage: 8 + Math.round(lv / 20), desc: `Công +${Math.round(v * 70)}%, Né +${(v * 40).toFixed(1)}%, +${8 + Math.round(lv / 20)} nộ hàng sau` }
  };
  return { name: BUFF_NAMES[h.sect] || "Hộ Thể Công", lv, val: v, dur: 8 + Math.floor(lv / 50) * 2, ...byRole[h.role] };
}
/** buff đặc trưng 14 phái của chưởng môn, nâng 1→200 (S.sectBuffLv), bấm tay + auto khi đội máu thấp */
export const SECT_BUFF2 = {
  thieulam: { name: "Kim Chung Tráo · Toàn Đội", kind: "shield", desc: "Khiên toàn đội theo cấp buff" },
  thienvuong: { name: "Thừa Long Chiến Ý", kind: "atk", desc: "Tăng Công toàn đội" },
  duongmon: { name: "Mê Ảnh Tật Phong", kind: "spd", desc: "Tăng Né + Bạo toàn đội" },
  ngudoc: { name: "Ngũ Độc Kỳ Kinh", kind: "poison", desc: "Đòn đội kèm độc, tăng Công" },
  ngami: { name: "Mộng Điệp Hồi Xuân", kind: "heal", desc: "Hồi máu + giải độc/khống chế toàn đội" },
  thuyyen: { name: "Băng Tâm Quyết", kind: "cleanse", desc: "Giải khống chế + hồi nộ toàn đội" },
  caibang: { name: "Túy Điệp Cuồng Vũ", kind: "rage", desc: "Tăng tốc/nộ toàn đội" },
  thiennhan: { name: "Thiên Ma Giải Thể", kind: "atk", desc: "Tăng Công mạnh, đổi máu lấy sức" },
  vodang: { name: "Thái Cực Thần Công", kind: "guard", desc: "Tăng Thủ + Công cân bằng" },
  conlon: { name: "Ngạo Tuyết Lăng Phong", kind: "guard", desc: "Tăng Thủ + Né toàn đội" },
  minhgiao: { name: "Thánh Hỏa Hộ Tâm", kind: "atk", desc: "Tăng Công + hút máu toàn đội" },
  doanthi: { name: "Kim Ngọc Mãn Đường", kind: "heal", desc: "Hồi máu + tăng Thủ toàn đội" },
  magiao: { name: "Nhật Nguyệt Đồng Huy", kind: "drain", desc: "Hút máu + tăng Công toàn đội" },
  tieudao: { name: "Tiểu Vô Tướng Công", kind: "guard", desc: "Tăng mọi chỉ số nhẹ toàn đội" }
};
export const sectBuffVal = (lv) => +(0.05 + Math.min(200, Math.max(1, lv)) * 0.001).toFixed(4); // Lv1 5,1% → Lv200 25%
TITLES.push(
  _tt("v18_aoe50", "Quần Công Sơ Thành", "chiendau", 2, "Một đệ tử nâng Skill AOE tới cấp 50", (s) => Math.max(0, ...Object.values(s.heroes || {}).map((h) => h.aoeLv || 0)), 50),
  _tt("v18_aoe200", "Quần Công Vô Song", "chiendau", 6, "Một đệ tử nâng Skill AOE tới cấp 200", (s) => Math.max(0, ...Object.values(s.heroes || {}).map((h) => h.aoeLv || 0)), 200),
  _tt("v18_buff100", "Hộ Thể Đại Sư", "chiendau", 3, "Một đệ tử nâng Skill Buff tới cấp 100", (s) => Math.max(0, ...Object.values(s.heroes || {}).map((h) => h.buffLv || 0)), 100),
  _tt("v18_buff200", "Bất Diệt Kim Thân", "chiendau", 6, "Một đệ tử nâng Skill Buff tới cấp 200", (s) => Math.max(0, ...Object.values(s.heroes || {}).map((h) => h.buffLv || 0)), 200),
  _tt("v18_sectbuff100", "Buff Phái Đại Thành", "chiendau", 4, "Buff đặc trưng phái đạt cấp 100", (s) => s.sectBuffLv || 0, 100));
ACHIEVEMENTS.push(
  { id: "a_v18_aoeLearn", name: "Học Skill AOE", desc: "Học Skill AOE cho 1 đệ tử bằng KNB", test: (s) => [Object.values(s.heroes || {}).filter((h) => (h.aoeLv || 0) >= 1).length, 1], reward: { items: [["tantrang1", 5]] } },
  { id: "a_v18_aoe100", name: "AOE cấp 100", desc: "Một đệ tử nâng Skill AOE tới cấp 100", test: (s) => [Math.max(0, ...Object.values(s.heroes || {}).map((h) => h.aoeLv || 0)), 100], reward: { ingot: 300, items: [["tantrang2", 6]] } },
  { id: "a_v18_buff100", name: "Buff cấp 100", desc: "Một đệ tử nâng Skill Buff tới cấp 100", test: (s) => [Math.max(0, ...Object.values(s.heroes || {}).map((h) => h.buffLv || 0)), 100], reward: { ingot: 300, items: [["tantrang2", 6]] } },
  { id: "a_v18_sectbuff50", name: "Buff phái cấp 50", desc: "Buff đặc trưng phái đạt cấp 50", test: (s) => [s.sectBuffLv || 0, 50], reward: { ingot: 200, items: [["ruongvang", 2]] } });

/* ===== v1.9: danh hiệu + thành tựu Thần thú mốc 50/100/150/200 và đủ 13 con (giữ nguyên mốc cũ) ===== */
TITLES.push(
  _tt("st_pet13", "Thập Tam Linh Thú Chủ", "suutam", 5, "Thu phục cả 13 thần thú", (s) => Object.keys(s.pets || {}).length, 13),
  _tt("st_petlv50", "Thần Thú Thức Tỉnh", "suutam", 3, "Một thần thú đạt cấp 50 (Thức Tỉnh I)", _tPetLv, 50),
  _tt("st_petlv100", "Thần Thú Đại Thành", "suutam", 4, "Một thần thú đạt cấp 100 (Thức Tỉnh II)", _tPetLv, 100),
  _tt("st_petlv150", "Thần Thú Hóa Cảnh", "suutam", 5, "Một thần thú đạt cấp 150 (Thức Tỉnh III)", _tPetLv, 150),
  _tt("st_petlv200", "Thần Thoại Linh Thú", "suutam", 6, "Một thần thú đạt cấp 200 (Thần Thoại)", _tPetLv, 200));
ACHIEVEMENTS.push(
  { id: "a_pet50", name: "Thần thú thức tỉnh", desc: "1 thần thú đạt cấp 50", test: (s) => [Math.max(0, ...Object.values(s.pets || {}).map((p) => p.lv || 0)), 50], reward: { items: [["linhqua60", 10]], gold: 100000 } },
  { id: "a_pet100", name: "Thần thú đại thành", desc: "1 thần thú đạt cấp 100", test: (s) => [Math.max(0, ...Object.values(s.pets || {}).map((p) => p.lv || 0)), 100], reward: { ingot: 300, items: [["linhqua100", 10]] } },
  { id: "a_pet200", name: "Thần thoại linh thú", desc: "1 thần thú đạt cấp 200", test: (s) => [Math.max(0, ...Object.values(s.pets || {}).map((p) => p.lv || 0)), 200], reward: { ingot: 1000, items: [["ruongbaovat", 3], ["linhqua200", 5]] } },
  { id: "a_pet13", name: "Thập tam linh thú", desc: "Thu phục cả 13 thần thú", test: (s) => [Object.keys(s.pets || {}).length, 13], reward: { ingot: 500, items: [["linhqua140", 10]] } });

/* ===== v2.0 danh hiệu + thành tựu trang bị SR/SR+/SSS + bộ đặc biệt (đếm từ save thật) ===== */
const _tEqLine = (line) => (s) => _tEqAll(s).filter(i => (i.line || (i.set ? "monphai" : "thuong")) === line).length;
const _tLineWorn = (line) => (s) => Math.max(0, ...[Object.values(s.equip || {}),
  ...Object.values(s.heroes || {}).map(h => Object.values(h.eq || {}))].map(items =>
  items.filter(i => i && (i.line || (i.set ? "monphai" : "thuong")) === line).length));
TITLES.push(
  _tt("v20_sr1","Thần Binh Sơ Hiện","suutam",4,"Sở hữu 1 trang bị phẩm SR trở lên",_tEqQ(5),1),
  _tt("v20_sr8","Thần Binh Mãn Thân","suutam",5,"Sở hữu 8 trang bị phẩm SR trở lên",_tEqQ(5),8),
  _tt("v20_srp1","Thần Vương Giáng Lâm","suutam",5,"Sở hữu 1 trang bị phẩm SR+ trở lên",_tEqQ(6),1),
  _tt("v20_sss1","Thần Thoại SSS","suutam",6,"Sở hữu 1 trang bị phẩm SSS",_tEqQ(7),1),
  _tt("v20_sss8","SSS Toàn Thân","suutam",6,"Sở hữu 8 trang bị phẩm SSS",_tEqQ(7),8),
  _tt("v20_hk8","Hoàng Kim Đế Vương","suutam",6,"Mặc đủ 8 món Hoàng Kim (một người)",_tLineWorn("hoangkim"),8),
  _tt("v20_mp8","Môn Phái Tông Sư","suutam",5,"Mặc đủ 8 món Môn Phái cùng bộ (một người)",_tSetWorn,8),
  _tt("v20_kp5","Kim Phong Tuyệt Tốc","suutam",5,"Mặc đủ 5 món Kim Phong (một người)",_tLineWorn("kimphong"),5),
  _tt("v20_ta4","Tinh Anh Chiến Giáp","suutam",4,"Sở hữu 4 trang bị dòng Tinh Anh",_tEqLine("tinanh"),4));
ACHIEVEMENTS.push(
  {id:"a_v20_sr1",name:"Trang bị SR đầu tiên",desc:"Sở hữu 1 trang bị SR trở lên",test:s=>[_tEqQ(5)(s),1],reward:{ingot:300,items:[["thantinh",2]]}},
  {id:"a_v20_srp1",name:"Trang bị SR+",desc:"Sở hữu 1 trang bị SR+ trở lên",test:s=>[_tEqQ(6)(s),1],reward:{ingot:600,items:[["thantinh",3],["ruong_sr",1]]}},
  {id:"a_v20_sss1",name:"Trang bị SSS",desc:"Sở hữu 1 trang bị SSS",test:s=>[_tEqQ(7)(s),1],reward:{ingot:1500,items:[["thantinh",5],["ruong_sr",2]]}},
  {id:"a_v20_hk8",name:"Đủ bộ Hoàng Kim",desc:"Một người mặc đủ 8 món Hoàng Kim",test:s=>[_tLineWorn("hoangkim")(s),8],reward:{ingot:1000,items:[["thantinh",5]]}},
  {id:"a_v20_mp8",name:"Đủ bộ Môn Phái",desc:"Một người mặc đủ 8 món Môn Phái cùng bộ",test:s=>[_tSetWorn(s),8],reward:{ingot:600,items:[["dotphadan",3]]}},
  {id:"a_v20_kp5",name:"Đủ bộ Kim Phong",desc:"Một người mặc đủ 5 món Kim Phong",test:s=>[_tLineWorn("kimphong")(s),5],reward:{ingot:500,items:[["thantinh",2]]}},
  {id:"a_v20_lines",name:"Sưu tầm dòng đặc biệt",desc:"Sở hữu trang bị của 6 dòng đặc biệt khác nhau",test:s=>[new Set(_tEqAll(s).map(i=>i.line||(i.set?"monphai":"thuong")).filter(l=>l!=="thuong")).size,6],reward:{ingot:800,items:[["ruong_sr",1]]}});


/* ===== v2.0 ĐỆ TỬ SR/SR+/SSS + DÒNG ĐỆ TỬ ĐẶC BIỆT =====
   Phẩm hiệu dụng lưu ở save.heroes[id].q khi thăng phẩm (đệ tử cũ không có = phẩm gốc, không nerf).
   Dòng đệ tử ở h.line (đệ tử cũ không có = "thuong"). Chân dung tái dùng por sẵn có, không ảnh mới. */
export const HERO_LINES = {
  thuong:   { name: "Thường",    icon: "⚪", color: "#b8a888", desc: "Đệ tử thường, không cộng hưởng dòng." },
  hoangkim: { name: "Hoàng Kim", icon: "👑", color: "#ffd23a", desc: "Hào quang vàng. Đội có 2 Hoàng Kim: toàn đội Công/Máu +4% (3 người +7%). Mặc trang bị Hoàng Kim: mỗi món Công/Máu +2% (trần +8%)." },
  kimphong: { name: "Kim Phong", icon: "💨", color: "#7ae8dc", desc: "Tốc/Bạo cao. Đội 2 Kim Phong: Kim Phong Tốc +6, Bạo +3%. Mặc bộ Kim Phong: mỗi món Tốc +4 (trần +12), Bạo +1,5% (trần +6%)." },
  monphai:  { name: "Môn Phái",  icon: "🏯", color: "#ff9a5a", desc: "Trấn phái. Đội 3 đệ tử cùng phái: đệ tử Môn Phái Công/Thủ +8%. Mặc trang bị Môn Phái đúng phái: mỗi món Công/Thủ +3% (trần +12%)." },
  tinanh:   { name: "Tinh Anh",  icon: "⭐", color: "#ffe97a", desc: "Chỉ số nền +15% cùng phẩm, mở thêm ô bí kíp thứ 5 ở cấp 180. Mặc trang bị Tinh Anh: mỗi món Công/Máu +1,5% (trần +6%)." },
  huyenthiet:{ name: "Huyền Thiết", icon: "🛡️", color: "#9ab8d8", desc: "Tank kháng. Mặc trang bị Huyền Thiết: mỗi món Thủ +3% (trần +12%), kháng khống chế +4% (trần +16%)." },
  bangtam:  { name: "Băng Tâm",  icon: "❄️", color: "#8ad8ff", desc: "Khống chế đóng băng. Mặc trang bị Băng Tâm: mỗi món đóng băng +2% (trần +8%), giảm hồi chiêu +2% (trần +8%)." },
  lietdiem: { name: "Liệt Diệm", icon: "🔥", color: "#ff7a3a", desc: "Sát thương hỏa thiêu đốt. Mặc trang bị Liệt Diệm: mỗi món thiêu đốt +2,5% (trần +10%), Công +2% (trần +8%)." },
  sinhmenh: { name: "Sinh Mệnh", icon: "🌿", color: "#7aff9a", desc: "Hồi máu. Mặc trang bị Sinh Mệnh: mỗi món hiệu quả hồi máu +4% (trần +16%), Máu +2% (trần +8%)." },
  thongthien:{ name: "Thông Thiên", icon: "🌌", color: "#19d3da", desc: "v2.1 Cộng hưởng trang bị Thông Thiên: mỗi món Công +2% (trần +8%), phá giáp +2% (trần +8%). Đội 2 người mặc bộ Thông Thiên 4+: toàn đội Công +4%." },
  coson:    { name: "Cố Sơn", icon: "⛰️", color: "#e8c87a", desc: "v2.1 Cộng hưởng trang bị Cố Sơn: mỗi món Thủ +2% (trần +8%), kháng khống chế +3% (trần +12%). Đội 2 người mặc bộ Cố Sơn 4+: toàn đội Thủ/Máu +4%." }
};
export const heroQ = (h, my) => Math.max(h.q, Math.min(6, my?.q || 0));
export const heroLine = (h, my) => (HERO_LINES[h.line] ? h.line : HERO_LINES[my?.line] ? my.line : "thuong");
/** thăng phẩm đệ tử SS→SR→SR+→SSS: cấp đệ tử + bạc + Thần Tinh (chung trang bị) + Tinh Hoa Đệ Tử.
    Thất bại: mất bạc + Thần Tinh; có bảo hiểm (Phù Bảo Hiểm ×1 hoặc KNB) giữ lại Tinh Hoa, không bảo hiểm mất cả Tinh Hoa. */
export const HERO_RANKUP = { // theo phẩm hiện tại
  3: { lv: 30, gold: 2000000, thantinh: 3, tinhhoa: 2, rate: 0.8, insureKnb: 100 },
  4: { lv: 45, gold: 5000000, thantinh: 6, tinhhoa: 5, rate: 0.65, insureKnb: 200 },
  5: { lv: 60, gold: 10000000, thantinh: 12, tinhhoa: 10, rate: 0.5, insureKnb: 400 }
};
Object.assign(ITEMS, {
  tinhhoa: { name: "Tinh Hoa Đệ Tử", icon: "🌟", type: "mat", desc: "Tinh hoa thăng phẩm đệ tử SS→SR→SR+→SSS (dùng ở trang Đệ tử). Thần Tinh dùng chung với tiến phẩm trang bị.",
    price: 50000, shop: 500, reqLv: 30, group: "dacbiet", stack: 999 },
  manh_sr: { name: "Hộp Mảnh Thần", icon: "🧩", type: "chest", desc: "Mở ra +10 mảnh của 1 đệ tử phẩm SR/SR+/SSS ngẫu nhiên. Đủ mảnh thì ghép đệ tử ở trang Đệ tử (SR 90 · SR+ 120 · SSS 160 mảnh).",
    price: 60000, shop: 600, reqLv: 40, group: "dacbiet", stack: 99 }
});
/* 28 đệ tử mới v2.0: 2 mỗi phái — 1 trấn phái Môn Phái + 1 dòng đặc biệt khác.
   Tên/tuyệt kỹ tự thiết kế. por tái dùng chân dung sẵn có. */
const HEROES_V20 = [
  // [id, tên, phái, q, vai, model, tint, tuyệt kỹ, kind, mult, melee, line, por]
  ["v20_tl_mp","Tịch Chiếu Thiền Sư","thieulam",5,"tank","hoathuong",[1.1,1.0,0.8],"Bất Động Minh Vương Ấn","guard",0,true,"monphai","huyentu"],
  ["v20_tl_hk","Kim Thân La Hán","thieulam",6,"tank","hoathuong",[1.25,1.1,0.7],"Hoàng Kim Chung Tráo","guard",0,true,"hoangkim","taodia"],
  ["v20_tv_mp","Thừa Long Nữ Tướng","thienvuong",4,"dps","kiemkhach",[1.15,0.95,0.8],"Long Nha Thương Vũ","col",2.6,true,"monphai","dietuyet"],
  ["v20_tv_kp","Tật Phong Thương Khách","thienvuong",5,"dps","hero",[1.0,1.05,0.85],"Kim Phong Truy Hồn Thương","single",3.6,true,"kimphong","khatcai"],
  ["v20_dm_mp","Thiên Cơ Đường Chủ","duongmon",5,"ctrl","kiemkhach",[0.8,1.1,0.8],"Vạn Cơ Liên Hoàn Nỏ","all",1.7,false,"monphai","detungami"],
  ["v20_dm_bt","Hàn Băng Ám Khí Sư","duongmon",4,"ctrl","kiemkhach",[0.85,1.0,1.15],"Băng Tâm Truy Hồn Châm","stun",2.2,false,"bangtam","hathiet"],
  ["v20_nd_mp","Vạn Cổ Thánh Nữ","ngudoc",4,"ctrl","kiemkhach",[0.75,0.9,1.2],"Thánh Cổ Phệ Thiên","poison",1.2,false,"monphai","lamphuong"],
  ["v20_nd_ta","Dược Vương Truyền Nhân","ngudoc",6,"heal","kiemkhach",[0.9,1.15,0.9],"Tinh Anh Hồi Thiên Tán","heal",2.0,false,"tinanh","lymacsau"],
  ["v20_nm_mp","Tĩnh Tâm Kiếm Ni","ngami",5,"dps","kiemkhach",[1.1,0.9,1.1],"Tĩnh Tâm Trảm Ma Kiếm","all",1.75,true,"monphai","dietuyet"],
  ["v20_nm_hk","Hoàng Kim Kiếm Hậu","ngami",4,"dps","kiemkhach",[1.2,1.0,0.85],"Kim Quang Phổ Chiếu Kiếm","row",2.5,true,"hoangkim","chichiNhuoc"],
  ["v20_ty_mp","Bích Hải Tiên Tử","thuyyen",4,"heal","kiemkhach",[0.95,1.1,1.2],"Bích Hải Triều Sinh Khúc","heal",1.9,false,"monphai","lythuthuy"],
  ["v20_ty_ht","Huyền Băng Hộ Pháp","thuyyen",5,"tank","kiemkhach",[0.9,1.0,1.25],"Huyền Thiết Băng Giáp","guard",0,true,"huyenthiet","lamphuong"],
  ["v20_cb_mp","Cửu Đại Trưởng Lão","caibang",5,"dps","vosu",[1.05,0.95,0.75],"Trấn Bang Liên Hoàn Chưởng","row",2.6,true,"monphai","hongthat"],
  ["v20_cb_hk","Hoàng Kim Bang Chủ","caibang",6,"dps","hero",[1.2,1.05,0.7],"Hoàng Kim Giáng Long Chưởng","row",2.9,true,"hoangkim","kieuphong"],
  ["v20_tn_mp","Thiên Nhẫn Thánh Sứ","thiennhan",4,"dps","hero",[1.2,0.8,0.7],"Thánh Hỏa Phần Thiên Chưởng","all",1.7,false,"monphai","quachtinh"],
  ["v20_tn_ld","Liệt Diệm Ma Quân","thiennhan",5,"dps","hero",[1.3,0.75,0.6],"Liệt Diệm Phần Sơn","all",1.85,false,"lietdiem","totinhha"],
  ["v20_vd_mp","Thái Cực Chân Nhân","vodang",5,"tank","vosu",[1.0,1.05,1.2],"Thái Cực Quy Nguyên Trận","guard",0,true,"monphai","lymacsau"],
  ["v20_vd_kp","Vô Ảnh Kiếm Khách","vodang",4,"dps","kiemkhach",[0.95,1.05,1.15],"Kim Phong Vô Ảnh Kiếm","single",3.8,true,"kimphong","docobai"],
  ["v20_cl_mp","Ngạo Tuyết Kiếm Tông","conlon",4,"dps","kiemkhach",[0.95,1.0,1.2],"Ngạo Tuyết Lăng Sương Kiếm","col",2.7,true,"monphai","hoangdung"],
  ["v20_cl_sm","Thanh Liên Y Tiên","conlon",6,"heal","kiemkhach",[1.0,1.15,1.1],"Sinh Mệnh Thanh Liên Quyết","heal",2.1,false,"sinhmenh","dongphuong"],
  ["v20_mg_mp","Quang Minh Thánh Nữ","minhgiao",5,"heal","kiemkhach",[1.15,0.95,0.85],"Thánh Hỏa Hồi Thiên Quyết","heal",2.0,false,"monphai","achau"],
  ["v20_mg_ta","Tinh Anh Pháp Vương","minhgiao",4,"tank","vosu",[1.15,0.9,0.75],"Tinh Anh Hộ Giáo Thần Công","guard",0,true,"tinanh","totinhha"],
  ["v20_dt_mp","Đại Lý Trấn Quốc Công","doanthi",4,"tank","hero",[1.1,1.05,0.9],"Trấn Quốc Nhất Dương Chỉ","col",2.6,false,"monphai","nhamnga"],
  ["v20_dt_bt","Băng Tâm Quận Chúa","doanthi",5,"ctrl","kiemkhach",[1.05,1.05,1.15],"Băng Tâm Lục Mạch Kiếm","stun",2.4,false,"bangtam","tieulongnu"],
  ["v20_mgiao_mp","Nhật Nguyệt Thánh Quân","magiao",5,"dps","hero",[0.75,0.65,0.7],"Nhật Nguyệt Đồng Huy Thần Công","drain",3.2,true,"monphai","nhamnga"],
  ["v20_mgiao_kp","Kim Phong Quỷ Ảnh","magiao",6,"dps","kiemkhach",[1.25,0.75,0.8],"Kim Phong Quỷ Ảnh Kiếm","all",1.95,true,"kimphong","dongphuong"],
  ["v20_td_mp","Tiêu Dao Tán Nhân","tieudao",4,"ctrl","kiemkhach",[0.9,1.05,1.15],"Tiêu Dao Ngự Phong Quyết","all",1.7,false,"monphai","lythuthuy"],
  ["v20_td_ht","Huyền Thiết Đạo Tôn","tieudao",5,"tank","hoathuong",[1.0,1.05,1.1],"Huyền Thiết Bắc Minh Giáp","guard",0,true,"huyenthiet","hutruc"]
];
for (const a of HEROES_V20) { const x = Hh(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8], a[9], a[10]);
  x.line = a[11]; x.por = a[12]; HEROES.push(x); HERO[x.id] = x; }
/* danh hiệu/thành tựu/nhiệm vụ đệ tử v2.0 — đếm từ save thật (phẩm hiệu dụng gồm thăng phẩm) */
const _tHeroQ = (q) => (s) => Object.entries(s.heroes || {}).filter(([id, m]) => HERO[id] && heroQ(HERO[id], m) >= q).length;
const _tHeroLine = (line) => (s) => Object.entries(s.heroes || {}).filter(([id, m]) => HERO[id] && heroLine(HERO[id], m) === line).length;
TITLES.push(
  _tt("v20_hsr1","Thần Đệ Tử Sơ Hiện","suutam",4,"Sở hữu 1 đệ tử phẩm SR trở lên",_tHeroQ(4),1),
  _tt("v20_hsrp1","Thần Vương Môn Hạ","suutam",5,"Sở hữu 1 đệ tử phẩm SR+ trở lên",_tHeroQ(5),1),
  _tt("v20_hsss1","Thần Thoại Đệ Tử","suutam",6,"Sở hữu 1 đệ tử phẩm SSS",_tHeroQ(6),1),
  _tt("v20_hsss3","Tam Thần Thoại","suutam",6,"Sở hữu 3 đệ tử phẩm SSS",_tHeroQ(6),3),
  _tt("v20_hhk3","Hoàng Kim Tam Kiệt","suutam",5,"Sở hữu 3 đệ tử dòng Hoàng Kim",_tHeroLine("hoangkim"),3),
  _tt("v20_hkp3","Kim Phong Tam Tuyệt","suutam",5,"Sở hữu 3 đệ tử dòng Kim Phong",_tHeroLine("kimphong"),3),
  _tt("v20_hmp7","Trấn Phái Thất Kiệt","suutam",5,"Sở hữu 7 đệ tử dòng Môn Phái",_tHeroLine("monphai"),7),
  _tt("v20_hmp14","Thập Tứ Trấn Phái","suutam",6,"Sở hữu đủ 14 đệ tử trấn phái Môn Phái",_tHeroLine("monphai"),14));
ACHIEVEMENTS.push(
  {id:"a_v20_hsr1",name:"Đệ tử SR đầu tiên",desc:"Sở hữu 1 đệ tử SR trở lên",test:s=>[_tHeroQ(4)(s),1],reward:{ingot:300,items:[["tinhhoa",2]]}},
  {id:"a_v20_hsrp1",name:"Đệ tử SR+",desc:"Sở hữu 1 đệ tử SR+ trở lên",test:s=>[_tHeroQ(5)(s),1],reward:{ingot:600,items:[["tinhhoa",3],["thantinh",2]]}},
  {id:"a_v20_hsss1",name:"Đệ tử SSS",desc:"Sở hữu 1 đệ tử SSS",test:s=>[_tHeroQ(6)(s),1],reward:{ingot:1500,items:[["tinhhoa",5],["thantinh",3]]}},
  {id:"a_v20_hhk",name:"Đệ tử Hoàng Kim",desc:"Sở hữu 1 đệ tử dòng Hoàng Kim",test:s=>[_tHeroLine("hoangkim")(s),1],reward:{ingot:400,items:[["thantinh",2]]}},
  {id:"a_v20_hmp14",name:"Đủ 14 trấn phái",desc:"Sở hữu đủ 14 đệ tử trấn phái Môn Phái",test:s=>[_tHeroLine("monphai")(s),14],reward:{ingot:2000,items:[["tinhhoa",10],["manh_sr",3]]}});


/* ===== v2.0 THỂ LỰC MỞ RỘNG + NHẬN THƯỞNG TỚI CẤP 200 =====
   Trần thể lực = 120 + (cấp-1)×480/199 (cấp 1: 120 → cấp 50: 238 → cấp 200: 600) + VIP×10.
   Hồi 1 điểm mỗi max(1, 4 − cấp/100 − VIP×0,1) phút (cấp 200 VIP15: 1 phút/điểm), tính cả offline.
   Thể lực nhận vượt trần vào dự trữ (tối đa 9.999), tiêu thể lực dùng dự trữ sau thể lực chính. */
export const staminaMaxAt = (lv = 1, vip = 0) => Math.round(120 + (Math.min(200, Math.max(1, lv)) - 1) * 480 / 199) + vip * 10;
export const staminaRegenMin = (lv = 1, vip = 0) => Math.max(1, 4 - Math.min(200, lv) / 100 - vip * 0.1);
export const STA_BUY = { amount: 60, prices: [10, 20, 30, 50, 80, 120, 180, 250] }; // mua +60/lượt, giá KNB tăng dần, 8 lượt/ngày (+1 mỗi 5 VIP)
export const STA_FREE_SLOTS = [ // nhận miễn phí theo giờ thật
  { name: "Sáng", from: 6, to: 10 }, { name: "Trưa", from: 11, to: 14 }, { name: "Tối", from: 17, to: 21 }];
export const staFreeAmount = (lv = 1) => 20 + Math.floor(Math.min(200, lv) / 10); // cấp 200: 40/lượt
Object.assign(ITEMS, {
  banhbao: { name: "Bánh Bao Linh Khí", icon: "🥟", type: "use", desc: "Hồi 30 thể lực (tràn vào dự trữ).", stamina: 30, price: 3000, shop: 15, reqLv: 40, group: "theluc", stack: 999 },
  ruouquy: { name: "Rượu Quý Trăm Năm", icon: "🍶", type: "use", desc: "Hồi 60 thể lực (tràn vào dự trữ).", stamina: 60, price: 6000, shop: 30, reqLv: 80, group: "theluc", stack: 999 },
  linhchi: { name: "Linh Chi Ngàn Năm", icon: "🍄", type: "use", desc: "Hồi 120 thể lực (tràn vào dự trữ).", stamina: 120, price: 12000, shop: 60, reqLv: 120, group: "theluc", stack: 999 },
  thantiendan: { name: "Thần Tiên Thể Lực Đan", icon: "💊", type: "use", desc: "Hồi 240 thể lực (tràn vào dự trữ).", stamina: 240, price: 24000, shop: 120, reqLv: 160, group: "theluc", stack: 999 }
});
/** thưởng mỗi cấp 2→200 (ngoài 42 mốc cũ LEVEL_REWARDS giữ nguyên trạng thái đã nhận):
    cấp thường bạc/KNB nhỏ tăng dần; mốc tròn 10 thưởng lớn KNB/rương SR/mảnh/Thần Tinh. */
export const LEVEL_REWARDS_V20 = Array.from({ length: 199 }, (_, i) => i + 2).map((lv) => {
  const round = lv % 10 === 0;
  const r = { gold: Math.round(800 * Math.pow(lv, 1.25) / 100) * 100, ingot: round ? 50 + lv : 5 + Math.floor(lv / 10),
    stamina: round ? 60 : 10, items: [["gaquay", 1 + Math.floor(lv / 50)]] };
  if (round) r.items.push(["thantinh", Math.max(1, Math.floor(lv / 50))], ["manh_sr", Math.max(1, Math.floor(lv / 40))]);
  if (lv % 20 === 0) r.items.push(["ruong_sr", 1]);
  if (lv >= 100 && lv % 10 === 0) r.items.push(["tinhhoa", Math.floor(lv / 50)]);
  return [lv, r];
});
/** điểm danh 30 ngày (lặp chu kỳ 30): KNB/bạc/Tàn Trang/đá/Thần Tinh/rương/mảnh SR */
export const SIGN30 = Array.from({ length: 30 }, (_, i) => { const d = i + 1;
  const r = { gold: 20000 + d * 3000, ingot: d % 5 === 0 ? 50 + d * 2 : 10, stamina: 30,
    items: [[["tantrang1", "stone", "gaquay", "linhdan"][i % 4], 3 + Math.floor(d / 5)]] };
  if (d % 7 === 0) r.items.push(["thantinh", 1]);
  if (d % 10 === 0) r.items.push(["manh_sr", 1], ["ruongbaovat", 1]);
  if (d === 30) r.items.push(["ruong_sr", 1], ["tinhhoa", 2]);
  return r; });
export const ACT_MILESTONES = [ // điểm năng động ngày (dq cộng điểm) → thưởng, nhân theo cấp ở state
  [20, { gold: 30000, items: [["gaquay", 2]] }], [40, { gold: 60000, ingot: 20, items: [["stone", 5]] }],
  [60, { gold: 100000, ingot: 30, items: [["tantrang2", 3]] }], [80, { gold: 150000, ingot: 50, items: [["thantinh", 1]] }],
  [100, { gold: 250000, ingot: 80, items: [["manh_sr", 1], ["ruongbaovat", 1]] }]];
export const GIFT_BOX_Q = [ // rương quà theo phẩm trang bị, mở theo cấp chưởng môn, nhận 1 lần/phẩm
  { q: 1, name: "Rương B", reqLv: 1 }, { q: 2, name: "Rương A", reqLv: 20 }, { q: 3, name: "Rương S", reqLv: 40 },
  { q: 4, name: "Rương SS", reqLv: 60 }, { q: 5, name: "Rương SR", reqLv: 80 }, { q: 6, name: "Rương SR+", reqLv: 100 },
  { q: 7, name: "Rương SSS", reqLv: 120 }];

/* ===== v2.1 DANH HIỆU MỚI: Hoa Sơn / Tần Lăng / Thương Hội / Thông Thiên·Cố Sơn (36 cái, 180→216) =====
   Điều kiện đọc trường save v21 thật; save cũ thiếu trường → 0, không lỗi. */
const _v21 = (s) => s.v21 || {};
const _hsBest = (s) => _v21(s).hoason?.best || 0, _hsWin = (s) => _v21(s).hoason?.wins || 0;
const _hsSkill = (s) => Object.values(_v21(s).hoason?.skill || {}).reduce((a, v) => a + (v || 0), 0);
const _tlZone = (s) => Object.keys(_v21(s).tanlang?.cleared || {}).filter((k) => _v21(s).tanlang.cleared[k]).length;
const _tlBoss = (s) => _v21(s).tanlang?.bossKills || 0, _tlChest = (s) => _v21(s).tanlang?.chests || 0, _tlRun = (s) => _v21(s).tanlang?.total || 0;
const _thTotal = (s) => _v21(s).thuonghoi?.total || 0, _thLv = (s) => _v21(s).thuonghoi?.lv || 0;
const _thProfit = (s) => _v21(s).thuonghoi?.profit || 0, _thRep = (s) => _v21(s).thuonghoi?.rep || 0;
const _eqLineN = (line) => (s) => _tEqAll(s).filter((i) => (i.line || "") === line).length;
const _eqLineWorn = (line) => (s) => Math.max(0, ...[Object.values(s.equip || {}),
  ...Object.values(s.heroes || {}).map((h) => Object.values(h.eq || {}))].map((items) => items.filter((i) => i?.line === line).length));
TITLES.push(
  _tt("v21_hs1","Hoa Sơn Sơ Đăng","hoason",1,"Qua tầng 1 Hoa Sơn Luận Kiếm",_hsBest,1),
  _tt("v21_hs5","Hoa Sơn Kiếm Khách","hoason",2,"Qua tầng 5 Hoa Sơn Luận Kiếm",_hsBest,5),
  _tt("v21_hs10","Bại Bắc Cái","hoason",3,"Qua tầng 10 — hạ Hồng Thất Công (Ngũ Tuyệt)",_hsBest,10),
  _tt("v21_hs15","Hoa Sơn Cao Thủ","hoason",3,"Qua tầng 15 Hoa Sơn Luận Kiếm",_hsBest,15),
  _tt("v21_hs20","Thắng Đông Tà","hoason",4,"Qua tầng 20 — hạ Hoàng Dược Sư (Ngũ Tuyệt)",_hsBest,20),
  _tt("v21_hs25","Đăng Phong Tạo Cực","hoason",5,"Qua tầng 25 Hoa Sơn Luận Kiếm",_hsBest,25),
  _tt("v21_hs30","Hoa Sơn Luận Kiếm Đệ Nhất","hoason",6,"Qua tầng 30 — hạ Vương Trùng Dương, đỉnh Hoa Sơn",_hsBest,30),
  _tt("v21_hswin20","Luận Kiếm Bách Chiến","hoason",3,"Thắng 20 trận Hoa Sơn Luận Kiếm",_hsWin,20),
  _tt("v21_hswin100","Kiếm Ý Thông Thần","hoason",5,"Thắng 100 trận Hoa Sơn Luận Kiếm",_hsWin,100),
  _tt("v21_hssk20","Kiếm Kỹ Tinh Thông","hoason",4,"Tổng cấp kỹ năng luận kiếm đạt 20",_hsSkill,20),
  _tt("v21_tl1","Thám Lăng Sơ Nhập","tanlang",1,"Qua 1 khu Tần Thủy Hoàng Lăng (bất kỳ độ khó)",_tlZone,1),
  _tt("v21_tl3","Đạo Mộ Cao Thủ","tanlang",2,"Qua 3 khu Tần Thủy Hoàng Lăng",_tlZone,3),
  _tt("v21_tl6","Thông Lăng Thám Bảo","tanlang",3,"Qua 6 khu Tần Thủy Hoàng Lăng",_tlZone,6),
  _tt("v21_tl12","Lăng Mộ Tông Sư","tanlang",4,"Qua 12 lượt khu Tần Lăng (khu × độ khó)",_tlZone,12),
  _tt("v21_tl18","Tần Lăng Toàn Thông","tanlang",6,"Qua đủ 18 lượt khu (6 khu × 3 độ khó) Tần Lăng",_tlZone,18),
  _tt("v21_tlboss1","Diện Kiến Thủy Hoàng","tanlang",4,"Hạ Tần Thủy Hoàng 1 lần",_tlBoss,1),
  _tt("v21_tlboss5","Trấn Áp Đế Lăng","tanlang",5,"Hạ Tần Thủy Hoàng 5 lần",_tlBoss,5),
  _tt("v21_tlboss20","Thủy Hoàng Khắc Tinh","tanlang",6,"Hạ Tần Thủy Hoàng 20 lần",_tlBoss,20),
  _tt("v21_tlchest10","Kho Báu Đế Lăng","tanlang",3,"Mở 10 rương kho báu trong Tần Lăng",_tlChest,10),
  _tt("v21_tlrun30","Lăng Hạ Thường Khách","tanlang",4,"Vào Tần Lăng 30 lượt",_tlRun,30),
  _tt("v21_th1","Thương Hội Tân Nhân","thuonghoi",1,"Giao thành công 1 đơn thương hội",_thTotal,1),
  _tt("v21_th10","Hành Thương Giang Hồ","thuonghoi",2,"Giao thành công 10 đơn thương hội",_thTotal,10),
  _tt("v21_th50","Thương Lộ Thông Đạt","thuonghoi",3,"Giao thành công 50 đơn thương hội",_thTotal,50),
  _tt("v21_th200","Thương Giới Cự Đầu","thuonghoi",5,"Giao thành công 200 đơn thương hội",_thTotal,200),
  _tt("v21_thlv5","Thương Hội Trưởng Lão","thuonghoi",3,"Cấp thương hội đạt 5",_thLv,5),
  _tt("v21_thlv10","Thiên Hạ Đệ Nhất Thương","thuonghoi",6,"Cấp thương hội đạt 10 (tối đa)",_thLv,10),
  _tt("v21_thprofit","Phú Giáp Nhất Phương","thuonghoi",4,"Tổng lãi thương hội đạt 5.000.000 bạc",_thProfit,5000000),
  _tt("v21_threp","Uy Tín Thương Giới","thuonghoi",4,"Uy tín thương hội đạt 500",_thRep,500),
  _tt("v21_tt2","Thông Thiên Sơ Hiện","trangbi",3,"Sở hữu 2 món trang bị Thông Thiên",_eqLineN("thongthien"),2),
  _tt("v21_tt4","Thông Thiên Nhất Kích","trangbi",4,"Một người mặc đủ 4 món Thông Thiên",_eqLineWorn("thongthien"),4),
  _tt("v21_tt8","Thông Thiên Triệt Địa","trangbi",6,"Một người mặc đủ 8 món Thông Thiên",_eqLineWorn("thongthien"),8),
  _tt("v21_cs2","Cố Sơn Sơ Hiện","trangbi",3,"Sở hữu 2 món trang bị Cố Sơn",_eqLineN("coson"),2),
  _tt("v21_cs4","Cố Sơn Bất Động","trangbi",4,"Một người mặc đủ 4 món Cố Sơn",_eqLineWorn("coson"),4),
  _tt("v21_cs8","Bất Động Như Sơn","trangbi",6,"Một người mặc đủ 8 món Cố Sơn",_eqLineWorn("coson"),8),
  _tt("v21_wear6","Lục Danh Tề Huy","xahoi",5,"Đeo cùng lúc 6 danh hiệu trên đầu",(s)=>(s.titles||[]).filter(Boolean).length,6),
  _tt("v21_all4","Tứ Hệ Song Toàn","chiendau",6,"Hoa Sơn tầng 20 + Tần Lăng hạ Thủy Hoàng + 50 đơn thương hội + mặc bộ Thông Thiên/Cố Sơn 4 món",
    (s)=>Math.min(_hsBest(s)>=20?1:0,1)+Math.min(_tlBoss(s),1)+Math.min(Math.floor(_thTotal(s)/50),1)+Math.min(Math.floor(Math.max(_eqLineWorn("thongthien")(s),_eqLineWorn("coson")(s))/4),1),4));
ACHIEVEMENTS.push(
  {id:"a_v21_hs10",name:"Hoa Sơn tầng 10",desc:"Qua tầng 10 Hoa Sơn Luận Kiếm (hạ Hồng Thất Công)",test:s=>[_hsBest(s),10],reward:{ingot:300,items:[["thantinh",2]]}},
  {id:"a_v21_hs30",name:"Đỉnh Hoa Sơn",desc:"Qua tầng 30 Hoa Sơn Luận Kiếm",test:s=>[_hsBest(s),30],reward:{ingot:1500,items:[["ruong_sr",1],["thantinh",5]]}},
  {id:"a_v21_tlboss",name:"Hạ Tần Thủy Hoàng",desc:"Hạ boss cuối Tần Thủy Hoàng Lăng 1 lần",test:s=>[_tlBoss(s),1],reward:{ingot:500,items:[["thantinh",3]]}},
  {id:"a_v21_tl18",name:"Toàn thông Tần Lăng",desc:"Qua đủ 18 lượt khu Tần Lăng (6 khu × 3 độ khó)",test:s=>[_tlZone(s),18],reward:{ingot:1200,items:[["ruong_sr",1]]}},
  {id:"a_v21_th10",name:"Thương hội 10 đơn",desc:"Giao thành công 10 đơn thương hội",test:s=>[_thTotal(s),10],reward:{gold:200000,ingot:100}},
  {id:"a_v21_thlv10",name:"Thương hội cấp 10",desc:"Cấp thương hội đạt 10",test:s=>[_thLv(s),10],reward:{ingot:1000,items:[["ruong_sr",1]]}},
  {id:"a_v21_tt4",name:"Bộ Thông Thiên 4",desc:"Một người mặc đủ 4 món Thông Thiên",test:s=>[_eqLineWorn("thongthien")(s),4],reward:{ingot:400,items:[["thantinh",2]]}},
  {id:"a_v21_cs4",name:"Bộ Cố Sơn 4",desc:"Một người mặc đủ 4 món Cố Sơn",test:s=>[_eqLineWorn("coson")(s),4],reward:{ingot:400,items:[["thantinh",2]]}},
  {id:"a_v21_wear6",name:"Đeo 6 danh hiệu",desc:"Đeo cùng lúc 6 danh hiệu trên đầu chưởng môn",test:s=>[(s.titles||[]).filter(Boolean).length,6],reward:{ingot:200,items:[["gaquay",5]]}});
Object.assign(ITEMS, {
  kiemy: { name: "Kiếm Ý", icon: "🗡️", type: "mat", desc: "Kiếm ý tích từ Hoa Sơn Luận Kiếm — nâng kỹ năng luận kiếm ở trang Hoa Sơn (mỗi cấp cộng chỉ số thật cho đệ tử).", price: 0, stack: 9999 }
});

/* ===== v2.1b DANH HIỆU MỚI: Kinh Mạch / Phong Vân / Viêm Đế / Mê Cung / Phong Lăng Độ / Cửu Châu / Trùng Sinh (+18, 216→234) ===== */
const _kmPts = (s) => Object.values(_v21(s).meridian?.pts || {}).filter(Boolean).length;
const _kmFull = (s) => { const pts = _v21(s).meridian?.pts || {};
  return ["nham:7", "doc:7", "xung:3", "dai:3", "duongkieu:3", "amkieu:3", "duongduy:3", "amduy:3", "thaiam:3", "thieuduong:3"]
    .filter((k) => pts[k]).length; };
const _ckLv = (s) => _v21(s).meridian?.chankinh || 0;
const _pvCup = (s) => _v21(s).pv?.cups || 0, _vdDmg = (s) => _v21(s).vd?.totalDmg || 0;
const _mcBest = (s) => _v21(s).mc?.best || 0, _pldBest = (s) => _v21(s).pld?.best || 0;
const _ccCap = (s) => _v21(s).cc?.captures || 0, _rbTotal = (s) => _v21(s).rebirth?.total || 0;
const _rbMax = (s) => Math.max(0, ...Object.values(s.heroes || {}).map((h) => h.rb || 0));
TITLES.push(
  _tt("v21b_km8","Nhâm Mạch Sơ Thông","kinhmach",2,"Mở 8 huyệt kinh mạch",_kmPts,8),
  _tt("v21b_km16","Nhâm Đốc Song Thông","kinhmach",3,"Thông cả Nhâm Mạch và Đốc Mạch (16 huyệt)",_kmPts,16),
  _tt("v21b_km32","Bát Mạch Sơ Thành","kinhmach",4,"Mở 32 huyệt kinh mạch",_kmPts,32),
  _tt("v21b_km48","Bát Mạch Toàn Thông","kinhmach",6,"Mở đủ 48 huyệt, thông cả 10 mạch",_kmPts,48),
  _tt("v21b_ck50","Chân Kinh Tiểu Thành","kinhmach",3,"Chân Kinh đạt cấp 50",_ckLv,50),
  _tt("v21b_ck200","Chân Kinh Đại Thành","kinhmach",6,"Chân Kinh đạt cấp 200",_ckLv,200),
  _tt("v21b_pv1","Phong Vân Kiếm Khách","chientruong",3,"Vô địch Phong Vân Luận Kiếm 1 lần",_pvCup,1),
  _tt("v21b_pv5","Phong Vân Đệ Nhất Kiếm","chientruong",5,"Vô địch Phong Vân Luận Kiếm 5 lần",_pvCup,5),
  _tt("v21b_vd1","Viêm Đế Khắc Tinh","chientruong",4,"Gây tổng 1.000.000 sát thương lên Viêm Đế",_vdDmg,1000000),
  _tt("v21b_vd2","Diệt Hỏa Anh Hùng","chientruong",6,"Gây tổng 10.000.000 sát thương lên Viêm Đế",_vdDmg,10000000),
  _tt("v21b_mc3","Thiên Trì Thám Hiểm","chientruong",3,"Qua tầng 3 Mê Cung Thiên Trì Mật Cảnh",_mcBest,3),
  _tt("v21b_mc10","Mật Cảnh Chi Vương","chientruong",5,"Qua tầng 10 Mê Cung Thiên Trì Mật Cảnh",_mcBest,10),
  _tt("v21b_pld5","Phong Lăng Độ Thủ Hộ","chientruong",4,"Qua đủ 5 đợt Phong Lăng Độ",_pldBest,5),
  _tt("v21b_cc1","Cửu Châu Chinh Phạt","chientruong",3,"Chiếm 1 châu ở Loạn Chiến Cửu Châu",_ccCap,1),
  _tt("v21b_cc9","Nhất Thống Cửu Châu","chientruong",6,"Chiếm đủ 9 châu (tích lũy lượt chiếm)",_ccCap,9),
  _tt("v21b_rb1","Trùng Sinh Sơ Hiện","kinhmach",5,"Trùng sinh 1 đệ tử cấp 200",_rbTotal,1),
  _tt("v21b_rb3","Tam Thế Trùng Sinh","kinhmach",6,"Một đệ tử trùng sinh 3 lần",_rbMax,3),
  _tt("v21b_rb10","Thập Thế Chí Tôn","kinhmach",6,"Một đệ tử trùng sinh đủ 10 lần",_rbMax,10));
ACHIEVEMENTS.push(
  {id:"a_v21b_km16",name:"Nhâm Đốc song thông",desc:"Mở 16 huyệt Nhâm + Đốc Mạch",test:s=>[_kmPts(s),16],reward:{ingot:300,items:[["linhdan",30]]}},
  {id:"a_v21b_km48",name:"Bát mạch toàn thông",desc:"Mở đủ 48 huyệt kinh mạch",test:s=>[_kmPts(s),48],reward:{ingot:1200,items:[["thantinh",5]]}},
  {id:"a_v21b_pv1",name:"Vô địch Phong Vân",desc:"Vô địch Phong Vân Luận Kiếm 1 lần",test:s=>[_pvCup(s),1],reward:{ingot:400,items:[["ruong_sr",1]]}},
  {id:"a_v21b_vd",name:"Sát thương Viêm Đế",desc:"Gây tổng 1.000.000 sát thương lên Viêm Đế",test:s=>[_vdDmg(s),1000000],reward:{ingot:500,items:[["thantinh",3]]}},
  {id:"a_v21b_mc5",name:"Mê cung tầng 5",desc:"Qua tầng 5 Mê Cung Thiên Trì",test:s=>[_mcBest(s),5],reward:{ingot:400,items:[["thantinh",2]]}},
  {id:"a_v21b_pld",name:"Giữ Phong Lăng Độ",desc:"Qua đủ 5 đợt Phong Lăng Độ",test:s=>[_pldBest(s),5],reward:{ingot:400,items:[["gaquay",5]]}},
  {id:"a_v21b_cc3",name:"Chiếm 3 châu",desc:"Chiếm 3 châu ở Loạn Chiến Cửu Châu",test:s=>[_ccCap(s),3],reward:{ingot:500,items:[["thantinh",2]]}},
  {id:"a_v21b_rb1",name:"Trùng sinh đầu tiên",desc:"Trùng sinh 1 đệ tử cấp 200",test:s=>[_rbTotal(s),1],reward:{ingot:800,items:[["thantinh",5],["tinhhoa",3]]}});

/* ===== v2.1.1 Thành chính mở rộng: danh hiệu + thành tựu đếm từ save.city.stats ===== */
const _cityStat = (k) => (s) => s.city?.stats?.[k] || 0;
TITLES.push(
  _tt("v211_city_talk", "Hòa Đồng Láng Giềng", "xahoi", 2, "Hỏi thăm NPC thành chính 30 lần", _cityStat("talk"), 30),
  _tt("v211_city_place", "Thông Thuộc Thành Chính", "xahoi", 3, "Ghé khu vực thành chính 60 lần", _cityStat("place"), 60),
  _tt("v211_city_event", "Hội Hè Không Vắng Mặt", "xahoi", 4, "Tham gia sự kiện thành chính 20 lần", _cityStat("event"), 20),
  _tt("v211_city_quest", "Trụ Cột Thành Chính", "xahoi", 5, "Hoàn thành nhiệm vụ thành chính 50 lần", _cityStat("quest"), 50));
ACHIEVEMENTS.push(
  { id: "a_v211_city1", name: "Dạo thành chính", desc: "Ghé khu vực thành chính 10 lần", test: (s) => [_cityStat("place")(s), 10], reward: { gold: 50000, items: [["gaquay", 3]] } },
  { id: "a_v211_city2", name: "Thân thiện xóm giềng", desc: "Hỏi thăm NPC thành chính 20 lần", test: (s) => [_cityStat("talk")(s), 20], reward: { ingot: 100, items: [["linhdan", 10]] } },
  { id: "a_v211_city3", name: "Người của thành chính", desc: "Hoàn thành nhiệm vụ thành chính 25 lần", test: (s) => [_cityStat("quest")(s), 25], reward: { ingot: 300, items: [["thantinh", 2]] } });
