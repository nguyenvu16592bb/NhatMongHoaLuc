// Dữ liệu tĩnh của Mộng Võ Lâm (prototype). Mọi trang đều import file này.
export const GAME = { name: "Mộng Võ Lâm", publisher: "SohaGame (prototype)", version: "1.1.0" };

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
  { slot: 3, kind: "ult", mult: 3.6, cd: 25, mp: 55, range: 8, radius: 3.5, unlock: 10, anim: "AttackComboVer2", animSpeed: 2.4, hitAt: 0.9, desc: "Tuyệt kỹ: vận công rồi bộc phát, sát thương cực lớn." }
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

export function skillInfo(sectId, slot, lv = 1) {
  const k = SKILL_KIT[slot], s = SECT[sectId];
  return { ...k, name: s.skills[slot], lv, mult: k.mult ? +(k.mult * (1 + 0.12 * (lv - 1))).toFixed(2) : 0, buff: SECT_BUFF[sectId] };
}
export const skillUpCost = (lv) => ({ gold: 300 * lv * lv, book: lv >= 5 ? Math.ceil(lv / 5) : 0 });
export const SKILL_MAX = 20;

/* ---------------------------------------------------------------- KINH NGHIỆM */
export const MAX_LV = 60;
export const expNeed = (lv) => Math.round(80 * Math.pow(lv, 1.75) + 40);

/* ---------------------------------------------------------------- VẬT PHẨM */
export const QUALITY = [
  { id: 0, name: "Thường", color: "#d8d8d8", mul: 1 },
  { id: 1, name: "Tinh", color: "#5ab0ff", mul: 1.35 },
  { id: 2, name: "Hiếm", color: "#c06bff", mul: 1.8 },
  { id: 3, name: "Truyền thuyết", color: "#ffa23a", mul: 2.4 },
  { id: 4, name: "Hoàng kim", color: "#ff4d4d", mul: 3.2 }
];
export const SLOTS = [
  { id: "vukhi", name: "Vũ khí", icon: "🗡️", main: "atk" }, { id: "mu", name: "Mũ", icon: "🎩", main: "hp" },
  { id: "ao", name: "Áo", icon: "🥋", main: "def" }, { id: "dai", name: "Đai lưng", icon: "🎗️", main: "hp" },
  { id: "baotay", name: "Bao tay", icon: "🧤", main: "atk" }, { id: "giay", name: "Giày", icon: "👢", main: "def" },
  { id: "daychuyen", name: "Dây chuyền", icon: "📿", main: "crit" }, { id: "nhan", name: "Nhẫn", icon: "💍", main: "atk" }
];
export const SLOT = Object.fromEntries(SLOTS.map((s) => [s.id, s]));
export const EQ_NAMES = {
  vukhi: ["Thiết", "Huyền Thiết", "Long Tuyền", "Ỷ Thiên", "Đồ Long"], mu: ["Bố Cân", "Tử Kim Quan", "Phượng Sí Quan", "Thiên Cơ Quan", "Hoàng Long Quan"],
  ao: ["Bố Y", "Nhuyễn Giáp", "Kim Ti Giáp", "Long Lân Giáp", "Thiên Tàm Bảo Y"], dai: ["Bố Đai", "Ngọc Đai", "Bích Ngọc Đai", "Long Văn Đai", "Hoàng Kim Đai"],
  baotay: ["Bố Thủ", "Hộ Uyển", "Thiết Thủ", "Kim Cương Thủ", "Thiên Tàm Thủ"], giay: ["Bố Hài", "Khinh Hài", "Truy Phong Ngoa", "Đạp Tuyết Ngoa", "Lăng Ba Ngoa"],
  daychuyen: ["Mộc Liên", "Ngọc Liên", "Hổ Phách Liên", "Long Châu Liên", "Xá Lợi Liên"], nhan: ["Đồng Giới", "Ngân Giới", "Bích Ngọc Giới", "Huyết Ngọc Giới", "Càn Khôn Giới"]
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
export function makeEquip(slot, lv, q = null) {
  if (!slot) slot = SLOTS[Math.floor(Math.random() * SLOTS.length)].id;
  if (q === null) { const r = Math.random(); q = r < 0.5 ? 0 : r < 0.8 ? 1 : r < 0.95 ? 2 : r < 0.993 ? 3 : 4; }
  const Q = QUALITY[q], tier = Math.min(4, Math.floor(lv / 12)), base = SLOT[slot].main;
  const v = (k) => ({ atk: 6, hp: 55, def: 4, crit: 0.012 }[k] * (1 + lv * 0.35) * Q.mul);
  const stats = { [base]: base === "crit" ? +v(base).toFixed(3) : Math.round(v(base)) };
  const subs = ["atk", "hp", "def", "crit"].filter((k) => k !== base);
  for (let i = 0; i < q; i++) { const k = subs[Math.floor(Math.random() * subs.length)]; const x = v(k) * 0.35; stats[k] = (stats[k] || 0) + (k === "crit" ? +x.toFixed(3) : Math.round(x)); }
  if (stats.crit) stats.crit = +stats.crit.toFixed(3);
  const it = { uid: uid(), kind: "equip", slot, lv, q, plus: 0, name: EQ_NAMES[slot][tier] + " " + SLOT[slot].name.replace("Vũ khí", "Đao"), stats };
  if (q >= 2) it.set = EQ_SETS[Math.floor(Math.random() * EQ_SETS.length)].id;
  return it;
}
export const enhanceCost = (plus) => ({ gold: 200 * (plus + 1) * (plus + 1), stone: 1 + Math.floor(plus / 2), rate: Math.max(0.25, 1 - plus * 0.07) });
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
  { id: 3, name: "SS", label: "Đỏ", color: "#ff4d4d", mul: 2.1, shards: 60 }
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
export const heroUpCost = (lv) => Math.round(60 * lv * lv + 200);
export const starCost = (star, q) => HQ[q].shards * star;
export const STAMINA_MAX = 30, STAMINA_REGEN_MIN = 6;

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
  for (let i = 0; i < n; i++) { const key = i === 0 || !s.boss ? s.foe : (FOES[s.foe].minions?.[i - 1] || ["phiTac", "hacy", "kiemKhach"][i % 3]); foes.push({ key, ...FOES[key], slot: slots[i], lv: s.lv, boss: s.boss && i === 0, skill: FOES[key].skill }); }
  return { ch: Math.min(4, 1 + Math.floor(li / 1.5)), li, si, id: `${L.id}-${si}`, name: s.name, loc: L.name, lv: s.lv, boss: s.boss, foes, foeKey: s.foe, cost: 1,
    reward: { exp: 18 + s.lv * 6 + (s.boss ? 40 : 0), gold: 60 + s.lv * 18 + (s.boss ? 120 : 0) }, scene: L.scene };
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
/** danh hiệu (đeo 1 cái, hiện trên đầu ở thành chính như "Kỳ Tài Xuất Chúng") */
export const TITLES = [
  { id: "tanthu", name: "Sơ Nhập Giang Hồ", color: "#9ad0ff", need: "Tạo môn phái", test: (s) => !!s.char, buff: { atk: 0.01 } },
  { id: "kytai", name: "Kỳ Tài Xuất Chúng", color: "#ffd66a", need: "Chưởng môn đạt cấp 10", test: (s) => s.char.lv >= 10, buff: { atk: 0.03, hp: 0.03 } },
  { id: "hanhhiep", name: "Hành Hiệp Trượng Nghĩa", color: "#7ff0a0", need: "Vượt qua Vụ Trúc Cốc", test: (s) => s.trip.li >= 2, buff: { hp: 0.05 } },
  { id: "luankiem", name: "Luận Kiếm Danh Gia", color: "#ff9a5a", need: "1.200 điểm luận kiếm", test: (s) => s.arena.pts >= 1200, buff: { atk: 0.05 } },
  { id: "dietma", name: "Diệt Ma Anh Hùng", color: "#ff5a5a", need: "Gây 50.000 sát thương lên boss Hắc Mộc Nhai", test: (s) => (s.dungeon.best || 0) >= 50000, buff: { atk: 0.04, hp: 0.04 } },
  { id: "phuhao", name: "Phú Giáp Thiên Hạ", color: "#ffe14a", need: "Sở hữu 1.000.000 bạc", test: (s) => s.char.gold >= 1e6, buff: { def: 0.05 } },
  { id: "minhchu", name: "Mộng Minh Chủ", color: "#ff4dff", need: "Tích lũy tiêu 5.000 KNB", test: (s) => (s.vipSpent || 0) >= 5000, buff: { atk: 0.08, hp: 0.08 } }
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
export const PET_BUFF = { bachhac: { hp: 0.04 }, hoaho: { atk: 0.04 }, huyenquy: { def: 0.06 }, loiung: { atk: 0.03, crit: 0.03 }, kylan: { atk: 0.06, hp: 0.06 }, thanhlong: { atk: 0.05, crit: 0.03 }, chutuoc: { atk: 0.06 } };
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
export const EQ_SETS = [
  { id: "thieulam", name: "Thiếu Lâm La Hán", color: "#ffb21a", b2: { hp: 0.06 }, b4: { def: 0.1, hp: 0.06 } },
  { id: "ngami", name: "Nga Mi Ỷ Thiên", color: "#ff6ad0", b2: { crit: 0.03 }, b4: { atk: 0.08, crit: 0.03 } },
  { id: "caibang", name: "Cái Bang Hàng Long", color: "#3ad84a", b2: { atk: 0.06 }, b4: { atk: 0.08, hp: 0.05 } },
  { id: "magiao", name: "Ma Giáo Huyết Sát", color: "#ff4a3a", b2: { atk: 0.08 }, b4: { crit: 0.05, atk: 0.06 } },
  { id: "ngudoc", name: "Ngũ Độc Bách Cổ", color: "#2ae8b0", b2: { def: 0.06 }, b4: { hp: 0.1, def: 0.05 } },
  { id: "tieudao", name: "Tiêu Dao Bắc Minh", color: "#c46cff", b2: { hp: 0.08 }, b4: { atk: 0.06, def: 0.06 } }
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
