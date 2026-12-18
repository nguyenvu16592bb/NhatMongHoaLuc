// Mộng Võ Lâm v1.3 — dữ liệu liên chiêu (combo), phản ứng trạng thái, ngũ hành.
// Slot chiêu của mỗi phái: 0 đánh đơn · 1 diện rộng · 2 buff · 3 tuyệt kỹ ·
// 4 khống chế (lv20) · 5 hồi máu (lv50) · 6 hộ vệ (lv100) · 7 hợp kích (lv150) · 8 tối thượng (lv200).
// Mỗi phái 6 chuỗi: 3 chuỗi 2 chiêu (slot 0–3, mở sớm), 2 chuỗi 3 chiêu (dùng slot 4–6),
// 1 chuỗi tối thượng 4–5 chiêu (dùng slot 7 hoặc 8). Chuỗi dài không kết thúc bằng
// nguyên một chuỗi ngắn hơn cùng phái, tránh kích hoạt kép khó hiểu.

/** Cấp mở khóa theo slot chiêu 0–8. */
export const SLOT_UNLOCK = [1, 3, 6, 10, 20, 50, 100, 150, 200];

/** Mốc combo tích lũy: n = số đòn liên tục, bonus = cộng thêm sát thương (trần 0.35). */
export const COMBO_TIERS = [
  { n: 10, title: "Tiểu Liên Kích", bonus: 0.05 },
  { n: 25, title: "Liên Hoàn Bất Tuyệt", bonus: 0.10 },
  { n: 50, title: "Kinh Hồng Liên Trảm", bonus: 0.15 },
  { n: 100, title: "Bách Liên Trảm", bonus: 0.22 },
  { n: 150, title: "Thiên Quân Liên Phá", bonus: 0.28 },
  { n: 200, title: "Võ Lâm Chí Tôn", bonus: 0.35 },
];

const C = (name, seq, desc, fx) => ({ name, seq, desc, fx });

/** Chuỗi liên chiêu theo phái. fx: "dmg" | "debuff" | "buff" | "heal" | "rage". */
export const CHAINS = {
  thieulam: [
    C("La Hán Phá Trận", [0, 1], "Côn pháp quét ngang, chiêu diện rộng +25% sát thương.", "dmg"),
    C("Kim Chung Hộ Thể", [2, 0], "Vận Kim Chung Tráo rồi phản đòn, nhận khiên và +công.", "buff"),
    C("Phật Quang Phổ Chiếu", [1, 3], "Tuyệt kỹ bùng nổ Phật quang, sát thương lớn lên mọi địch.", "dmg"),
    C("Vi Đà Định Thân", [0, 3, 4], "Định thân mục tiêu, khống chế kéo dài thêm 1 giây.", "debuff"),
    C("Dịch Cân Tẩy Tủy", [2, 1, 5], "Hồi máu toàn đội và thanh tẩy một trạng thái xấu.", "heal"),
    C("Như Lai Thần Chưởng Giáng Thế", [2, 0, 1, 3, 8], "Chưởng Phật giáng trần, tối thượng +60% sát thương, đẩy lùi địch.", "dmg"),
  ],
  thienvuong: [
    C("Phá Quân Thương", [0, 3], "Thương đâm xuyên giáp, tuyệt kỹ +30% sát thương.", "dmg"),
    C("Thiết Kỵ Xung Phong", [2, 1], "Tăng tốc xung phong, đòn diện rộng gây chảy máu.", "buff"),
    C("Hoành Tảo Thiên Quân", [3, 1], "Quét thương ngang quân trận, sát thương diện rộng tăng mạnh.", "dmg"),
    C("Kim Giáp Trấn Quan", [1, 0, 6], "Dựng khiên hộ vệ đồng đội thấp máu nhất.", "buff"),
    C("Lôi Thương Khóa Hồn", [2, 3, 4], "Thương mang lôi điện khóa chặt mục tiêu, gây choáng.", "debuff"),
    C("Thiên Vương Giáng Trần", [0, 2, 4, 7], "Hợp kích thương trận, mục tiêu bị khống chế nhận thêm sát thương.", "dmg"),
  ],
  duongmon: [
    C("Mạn Thiên Tán Hoa", [1, 0], "Ám khí rải khắp trời rồi tập trung một điểm, +chí mạng.", "dmg"),
    C("Bạo Vũ Lê Hoa", [2, 3], "Mưa châm độc trút xuống, địch trúng độc nặng.", "debuff"),
    C("Tụ Lý Càn Khôn", [0, 2], "Giấu ám khí trong tay áo, tăng né tránh và tốc đánh.", "buff"),
    C("Hồi Phong Phất Liễu", [3, 1, 5], "Thu ám khí hồi sức, hồi máu theo số địch trúng đòn.", "heal"),
    C("Thiên La Địa Võng", [0, 4, 6], "Bẫy lưới khống chế địch, đồng đội trong lưới được hộ vệ.", "debuff"),
    C("Đường Môn Tuyệt Mệnh Thiếp", [2, 1, 3, 7], "Thiếp đoạt mệnh hợp kích, địch trúng độc nhận sát thương bùng nổ.", "dmg"),
  ],
  ngudoc: [
    C("Độc Chưởng Xuyên Tâm", [1, 2], "Độc vụ lan tỏa, bản thân tăng kháng độc và công độc.", "debuff"),
    C("Kim Tàm Cổ Độc", [3, 0], "Cổ trùng cắn xuyên, mục tiêu trúng độc cộng dồn.", "debuff"),
    C("Bích Huyết Độc Vụ", [0, 3], "Sương độc xanh phủ trận, tuyệt kỹ +35% sát thương độc.", "debuff"),
    C("Ngũ Tiên Hộ Giáo", [2, 0, 4], "Năm độc vật quấn thân, địch đến gần bị làm chậm.", "buff"),
    C("Vạn Cổ Phệ Tâm", [1, 3, 6], "Vạn cổ gặm nhấm địch, lá chắn cổ trùng hộ vệ bản thân.", "dmg"),
    C("Cổ Vương Giáng Thế", [0, 1, 5, 8], "Cổ vương thức tỉnh, độc bùng nổ và hút máu về chủ nhân.", "heal"),
  ],
  ngami: [
    C("Nga Mi Kiếm Vũ", [2, 1], "Kiếm vũ như hoa rơi, đòn diện rộng +chí mạng.", "buff"),
    C("Phật Quang Kiếm Ảnh", [0, 1], "Kiếm ảnh chồng chéo, sát thương tăng theo mỗi địch trúng.", "dmg"),
    C("Từ Hàng Phổ Độ", [3, 2], "Tuyệt kỹ rồi vận công từ bi, hồi nộ cho đồng đội.", "heal"),
    C("Diệt Tuyệt Kiếm Trận", [0, 3, 5], "Kiếm trận diệt tuyệt, đồng đội trong trận được hồi máu.", "heal"),
    C("Băng Tâm Ngọc Cốt", [4, 1, 6], "Đóng băng địch rồi hộ vệ đồng đội bằng kiếm khí lạnh.", "buff"),
    C("Kim Đỉnh Phật Quang", [2, 0, 4, 3, 8], "Phật quang trên đỉnh Nga Mi, tối thượng xuyên kháng, gây mù.", "dmg"),
  ],
  thuyyen: [
    C("Yên Vũ Giang Nam", [3, 1], "Mưa khói Giang Nam, địch giảm chính xác và tốc đánh.", "debuff"),
    C("Thủy Tụ Lưu Vân", [1, 0], "Tay áo nước cuốn mây, đòn đơn +30% sát thương.", "dmg"),
    C("Băng Hồ Thu Nguyệt", [2, 0], "Nguyệt quang kết băng trên kiếm, đòn đánh gây đóng băng nhẹ.", "buff"),
    C("Lạc Hoa Hữu Ý", [0, 2, 6], "Hoa rơi hộ thân, khiên nước bảo vệ đồng đội.", "buff"),
    C("Hàn Băng Phong Ấn", [3, 4, 5], "Phong ấn địch trong băng, hơi lạnh hồi máu toàn đội.", "debuff"),
    C("Vũ Tạ Hoa Phi", [0, 1, 2, 7], "Múa ô giữa mưa hoa hợp kích, địch đóng băng vỡ vụn.", "dmg"),
  ],
  caibang: [
    C("Đả Cẩu Bổng Pháp", [0, 2], "Bổng pháp đánh chó, tăng tốc đánh và né tránh.", "dmg"),
    C("Hàng Long Thập Bát Chưởng", [1, 3], "Chưởng rồng giáng thế, tuyệt kỹ sát thương cực lớn.", "dmg"),
    C("Túy Quyền Loạn Vũ", [2, 3], "Say rượu múa quyền, nộ tăng nhanh, đòn khó đoán.", "rage"),
    C("Khất Cái Hồi Xuân", [4, 0, 5], "Khống chế địch rồi chia rượu hồi máu đồng đội.", "heal"),
    C("Thiên Hạ Vô Cẩu", [1, 2, 4], "Bổng ảnh khắp thiên hạ, địch bị trói chân không thoát.", "debuff"),
    C("Long Chiến Vu Dã", [3, 0, 6, 8], "Rồng chiến nơi hoang dã, tối thượng +nộ và hộ vệ toàn đội.", "rage"),
  ],
  thiennhan: [
    C("Liệt Diệm Đao Pháp", [0, 1], "Đao lửa chém vòng, địch trúng thiêu đốt.", "dmg"),
    C("Nhẫn Hỏa Tiềm Hành", [2, 0], "Ẩn mình trong lửa, đòn kế tiếp chắc chắn chí mạng.", "buff"),
    C("Thiên Hỏa Liệu Nguyên", [1, 3], "Lửa trời cháy đồng, tuyệt kỹ diện rộng thiêu đốt nặng.", "dmg"),
    C("Phong Hỏa Liên Thành", [0, 3, 4], "Khói lửa báo hiệu, địch bị khóa trong vòng lửa.", "debuff"),
    C("Dục Hỏa Trùng Sinh", [2, 1, 5], "Tắm lửa tái sinh, hồi máu lớn và xóa trạng thái xấu.", "heal"),
    C("Hỏa Thần Giáng Thế", [2, 0, 1, 3, 8], "Hỏa thần nhập thể, tối thượng thiêu rụi mọi địch đang cháy.", "dmg"),
  ],
  vodang: [
    C("Thái Cực Kiếm Ý", [0, 3], "Kiếm ý thái cực, tuyệt kỹ lấy nhu thắng cương +sát thương.", "dmg"),
    C("Lưỡng Nghi Hóa Sinh", [2, 1], "Âm dương chuyển hóa, đòn diện rộng hồi nộ.", "buff"),
    C("Tứ Tượng Luân Chuyển", [3, 1], "Tứ tượng xoay vòng, địch giảm công và thủ.", "debuff"),
    C("Chân Võ Hộ Thể", [1, 0, 6], "Chân Võ giáng hộ, khiên thái cực bảo vệ đồng đội.", "buff"),
    C("Thái Cực Định Thân", [2, 3, 4], "Vòng thái cực khóa địch, khống chế không thể giải.", "debuff"),
    C("Chân Võ Thất Tiệt Trận", [0, 2, 4, 7], "Trận pháp bảy người hợp kích, địch trong trận bị phong ấn chiêu.", "dmg"),
  ],
  conlon: [
    C("Côn Lôn Tuyết Kiếm", [1, 0], "Kiếm tuyết núi Côn Lôn, đòn đơn gây đóng băng.", "dmg"),
    C("Lôi Đình Vạn Quân", [2, 3], "Sấm sét vạn quân, tuyệt kỹ giật lan sang địch kề bên.", "dmg"),
    C("Vân Long Tam Hiện", [0, 2], "Thân pháp rồng mây, tăng né tránh ba lượt.", "buff"),
    C("Côn Lôn Hồi Xuân Quyết", [3, 1, 5], "Quyết hồi xuân nơi tuyết sơn, hồi máu toàn đội.", "heal"),
    C("Hàn Sơn Phong Tỏa", [0, 4, 6], "Phong tỏa địch trong núi lạnh, đồng đội được hộ vệ.", "debuff"),
    C("Côn Lôn Tam Thánh Kiếm", [2, 1, 3, 7], "Ba thánh kiếm hợp kích, sấm tuyết cùng giáng xuống.", "dmg"),
  ],
  minhgiao: [
    C("Thánh Hỏa Lệnh Pháp", [1, 2], "Thánh hỏa lệnh ra, toàn đội tăng công lửa.", "buff"),
    C("Càn Khôn Đại Na Di", [3, 0], "Chuyển dời kình lực, phản lại sát thương của địch.", "debuff"),
    C("Liệt Diệm Phần Thiên", [0, 3], "Lửa cháy thấu trời, tuyệt kỹ thiêu đốt toàn trận.", "dmg"),
    C("Minh Tôn Hộ Giáo", [2, 0, 4], "Minh Tôn che chở, địch tấn công bị làm chậm.", "buff"),
    C("Thánh Hỏa Phần Tâm", [1, 3, 6], "Thánh hỏa đốt tâm địch, khiên lửa hộ vệ đồng đội.", "dmg"),
    C("Quang Minh Đỉnh Quyết Chiến", [0, 1, 5, 8], "Quyết chiến đỉnh Quang Minh, tối thượng bùng nộ toàn đội.", "rage"),
  ],
  doanthi: [
    C("Nhất Dương Chỉ Kình", [2, 1], "Chỉ kình dương cương, đòn diện rộng xuyên giáp.", "dmg"),
    C("Lục Mạch Kiếm Khí", [0, 1], "Kiếm khí vô hình, sát thương tăng theo khoảng cách.", "dmg"),
    C("Đoàn Thị Hồi Xuân", [3, 2], "Tuyệt kỹ rồi vận Nhất Dương Chỉ trị thương đồng đội.", "heal"),
    C("Lục Mạch Tề Phát", [0, 3, 5], "Sáu mạch cùng phát, kiếm khí hồi máu cho bản thân.", "heal"),
    C("Khô Vinh Thiền Công", [4, 1, 6], "Thiền công khô vinh, khống chế địch và hộ vệ đồng đội.", "buff"),
    C("Lục Mạch Thần Kiếm Vô Song", [2, 0, 4, 3, 8], "Thần kiếm vô song, tối thượng sáu luồng kiếm khí xuyên trận.", "dmg"),
  ],
  magiao: [
    C("Huyết Ma Đao Pháp", [3, 1], "Đao huyết ma chém loạn, địch chảy máu nặng.", "dmg"),
    C("Ma Ảnh Tùy Hình", [1, 0], "Bóng ma bám theo, địch giảm né tránh và thủ.", "debuff"),
    C("Hấp Tinh Đại Pháp", [2, 0], "Hút nội lực địch, nộ và máu tăng theo sát thương.", "rage"),
    C("Ma Tâm Hộ Thể", [0, 2, 6], "Ma tâm hộ thân, khiên máu bảo vệ đồng đội.", "buff"),
    C("Vạn Ma Phệ Hồn", [3, 4, 5], "Vạn ma cắn nuốt linh hồn địch, hút máu hồi phục.", "heal"),
    C("Ma Vương Giáng Thế", [0, 1, 2, 7], "Ma vương giáng thế hợp kích, địch chảy máu bị kết liễu.", "dmg"),
  ],
  tieudao: [
    C("Lăng Ba Vi Bộ", [0, 2], "Bộ pháp lướt sóng, tăng né tránh và tốc đánh.", "buff"),
    C("Bắc Minh Thần Công", [1, 3], "Hút nội lực khắp trận, nộ đầy tức thì.", "rage"),
    C("Tiểu Vô Tướng Công", [2, 3], "Mô phỏng tuyệt kỹ địch, sát thương tăng mạnh.", "buff"),
    C("Tiêu Dao Hồi Mộng", [4, 0, 5], "Khống chế địch trong mộng, đồng đội hồi máu.", "heal"),
    C("Sinh Tử Phù Ấn", [1, 2, 4], "Phù sinh tử nhập thể, địch đau đớn giảm mọi chỉ số.", "debuff"),
    C("Tiêu Dao Ngự Phong Quyết", [3, 0, 6, 8], "Ngự gió tiêu dao, tối thượng xuyên trận không thể né.", "dmg"),
  ],
};

/**
 * Phản ứng trạng thái: mục tiêu đang có trạng thái `need`, trúng đòn hệ `by`
 * thì kích hoạt phản ứng, sát thương nhân `mult`.
 */
export const REACTIONS = [
  { id: "bung-doc", name: "Bùng Độc", need: "poison", by: "fire", desc: "Lửa đốt độc trong máu, độc bùng nổ gây sát thương lớn và xóa độc.", mult: 1.6 },
  { id: "pha-bang", name: "Phá Băng", need: "freeze", by: "physical", desc: "Đòn vật lý đập vỡ băng, sát thương cực lớn lên mục tiêu đóng băng.", mult: 1.8 },
  { id: "thieu-dot-bung-no", name: "Thiêu Đốt Bùng Nổ", need: "burn", by: "fire", desc: "Lửa chồng lửa, thiêu đốt bùng nổ lan sang địch kề bên.", mult: 1.5 },
  { id: "ket-lieu-choang", name: "Kết Liễu Choáng", need: "stun", by: "physical", desc: "Mục tiêu choáng không đỡ được, đòn đánh chắc chắn chí mạng.", mult: 1.7 },
  { id: "huyet-am", name: "Huyết Ẩm", need: "bleed", by: "drain", desc: "Hút máu từ vết thương đang chảy, hồi máu gấp đôi lượng hút.", mult: 1.4 },
  { id: "dien-giat-uot", name: "Điện Giật Ướt", need: "freeze", by: "lightning", desc: "Băng tan thành nước dẫn điện, sét giật lan và phá băng.", mult: 1.6 },
  { id: "doc-bang-ket-tinh", name: "Độc Băng Kết Tinh", need: "poison", by: "ice", desc: "Độc kết tinh trong băng, thời gian độc kéo dài gấp đôi.", mult: 1.3 },
  { id: "soc-nhiet", name: "Sốc Nhiệt", need: "burn", by: "ice", desc: "Nóng lạnh va chạm, hơi nước bùng nổ làm choáng mục tiêu.", mult: 1.5 },
  { id: "thieu-vet-thuong", name: "Thiêu Vết Thương", need: "bleed", by: "fire", desc: "Lửa đốt vết thương hở, sát thương tăng và kéo dài chảy máu.", mult: 1.4 },
  { id: "loi-dinh-te-liet", name: "Lôi Đình Tê Liệt", need: "stun", by: "lightning", desc: "Sét đánh mục tiêu đang choáng, tê liệt kéo dài thêm.", mult: 1.5 },
  { id: "doc-huyet-hoi-sinh", name: "Độc Huyết Hồi Sinh", need: "poison", by: "drain", desc: "Hút máu độc của địch, chuyển hóa thành máu và nộ cho bản thân.", mult: 1.3 },
  { id: "tan-bang-boc-hoi", name: "Tan Băng Bốc Hơi", need: "freeze", by: "fire", desc: "Băng tan bốc hơi che mắt, mục tiêu giảm chính xác nặng.", mult: 1.4 },
  { id: "xe-rach-vet-thuong", name: "Xé Rách Vết Thương", need: "bleed", by: "physical", desc: "Đòn vật lý xé toạc vết thương, chảy máu cộng thêm một tầng.", mult: 1.5 },
  { id: "doc-hoa-cong-tam", name: "Độc Hỏa Công Tâm", need: "burn", by: "poison", desc: "Độc theo lửa công tâm, mục tiêu vừa cháy vừa trúng độc nặng.", mult: 1.6 },
];

/** Ngũ hành và hệ đòn tấn công của từng phái. */
export const ELEMENT = {
  thieulam: { he: "Kim", atk: "physical" },
  thienvuong: { he: "Kim", atk: "lightning" },
  duongmon: { he: "Mộc", atk: "poison" },
  ngudoc: { he: "Mộc", atk: "poison" },
  ngami: { he: "Thủy", atk: "ice" },
  thuyyen: { he: "Thủy", atk: "ice" },
  caibang: { he: "Hỏa", atk: "fire" },
  thiennhan: { he: "Hỏa", atk: "fire" },
  vodang: { he: "Thổ", atk: "lightning" },
  conlon: { he: "Thổ", atk: "lightning" },
  minhgiao: { he: "Hỏa", atk: "fire" },
  doanthi: { he: "Thủy", atk: "drain" },
  magiao: { he: "Hỏa", atk: "drain" },
  tieudao: { he: "Thủy", atk: "ice" },
};

/** Tương sinh: SINH[a] = hành được a sinh ra (hỗ trợ). */
export const SINH = { Kim: "Thủy", Thủy: "Mộc", Mộc: "Hỏa", Hỏa: "Thổ", Thổ: "Kim" };
/** Tương khắc: KHAC[a] = hành bị a khắc chế. */
export const KHAC = { Kim: "Mộc", Mộc: "Thổ", Thổ: "Thủy", Thủy: "Hỏa", Hỏa: "Kim" };

/** Combo phối hợp vai trò trong đội hình. */
export const ROLE_COMBOS = [
  { name: "Thiết Bích Xung Phong", desc: "Tank mở giao tranh hút địch, DPS theo sau tung diện rộng vào đám đông đã gom." },
  { name: "Hồi Xuân Cứu Nguy", desc: "Healer giữ chiêu hồi máu, khi đồng đội dưới 30% máu mới tung để kích hoạt cứu nguy tăng hồi phục." },
  { name: "Khóa Chặt Kết Liễu", desc: "Khống chế khóa mục tiêu chủ lực địch, DPS dồn tuyệt kỹ kết liễu trong thời gian bị khóa." },
  { name: "Hộ Vệ Tuyệt Kỹ", desc: "Hộ vệ dựng khiên cho DPS đúng lúc DPS tung tuyệt kỹ, tránh bị ngắt chiêu." },
  { name: "Buff Trước Bão Táp", desc: "Hỗ trợ buff công trước, DPS tung chuỗi liên chiêu ngay sau để nhân sát thương." },
  { name: "Tank Hiến Máu", desc: "Tank thấp máu dụ địch dồn đòn, healer hồi máu ngược và DPS phản công khi địch hết chiêu." },
  { name: "Song Khống Liên Hoàn", desc: "Hai khống chế nối tiếp nhau khóa địch liên tục, DPS và tank thay nhau gây sát thương." },
  { name: "Hợp Kích Toàn Đội", desc: "Cả đội tích nộ đồng loạt, tung hợp kích cùng lượt để kích hoạt sát thương bùng nổ." },
];

/** Cấp nhân vật tối thiểu để dùng trọn một chuỗi (theo slot cao nhất trong chuỗi). */
export function chainUnlockLv(chain) {
  const seq = Array.isArray(chain) ? chain : chain?.seq;
  if (!seq?.length) return 1;
  return Math.max(...seq.map((s) => SLOT_UNLOCK[s] ?? 1));
}

/**
 * Tìm chuỗi dài nhất của phái khớp với hậu tố của seqArr (dãy slot vừa tung).
 * Trả về object chuỗi hoặc null nếu không khớp.
 */
export function matchChain(sect, seqArr) {
  const chains = CHAINS[sect];
  if (!chains || !Array.isArray(seqArr) || !seqArr.length) return null;
  let best = null;
  for (const chain of chains) {
    const { seq } = chain;
    if (seq.length > seqArr.length) continue;
    const off = seqArr.length - seq.length;
    if (seq.every((s, i) => seqArr[off + i] === s) && (!best || seq.length > best.seq.length)) best = chain;
  }
  return best;
}

/**
 * Gợi ý slot tiếp theo nên tung: với mỗi chuỗi, lấy phần đầu dài nhất của chuỗi
 * khớp với hậu tố của seqArr (chưa trọn chuỗi), gợi ý slot kế tiếp của chuỗi đó.
 * seqArr rỗng thì gợi ý các slot mở đầu. Trả mảng slot không trùng.
 */
export function nextHints(sect, seqArr) {
  const chains = CHAINS[sect];
  if (!chains || !Array.isArray(seqArr)) return [];
  const hints = [];
  for (const chain of chains) {
    const { seq } = chain;
    let k = 0;
    for (let len = Math.min(seq.length - 1, seqArr.length); len >= 1; len--) {
      const off = seqArr.length - len;
      if (seq.slice(0, len).every((s, i) => seqArr[off + i] === s)) { k = len; break; }
    }
    if (k === 0 && seqArr.length) continue;
    const next = seq[k];
    if (!hints.includes(next)) hints.push(next);
  }
  return hints;
}

/** Mốc combo cao nhất đạt được với n đòn liên tục, hoặc null nếu chưa tới mốc đầu. */
export function tierOf(n) {
  let best = null;
  for (const tier of COMBO_TIERS) if (n >= tier.n) best = tier;
  return best;
}
