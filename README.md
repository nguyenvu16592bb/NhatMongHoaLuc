# Nhất Mộng Hoa Lục — prototype (Galacean, nhiều trang .html)

> **Bản 1.5.1 (sửa lỗi vận tiêu kẹt loading ~50%):** hộp thoại cướp tiêu bị màn tải che nút (z-index 80 < 90) nên chờ bấm vô hạn — nay hộp thoại luôn trên màn tải, vận tiêu ẩn màn tải + dừng đồng hồ tiến trình khi gặp cướp, thêm watchdog chống kẹt.

> **Bản 1.5 (thiết kế lại đệ tử + boss hành tẩu yếu đi):** 200 đệ tử mỗi người một bộ chỉ số riêng (máu/nội lực/công/thủ/tốc/bạo/né/hút máu/kháng) sinh từ array chỉ số theo hạng B<A<S<SS (SS vượt trội, khoảng random cao), vai trò và phái, seed cố định theo id. Tăng trưởng tăng tốc sau Lv40 theo hạng — Lv200 SS trung bình máu ~175K/công ~18K (B ~35K/~3,7K), damage tuyệt kỹ hàng chục/trăm nghìn, số bay gọn dạng 128K/1,2M. Chiêu mộ roll biến thể Thường 70% (×1)/Tốt 22% (×1,12)/Cực phẩm 8% (×1,28), hiện ở chiêu mộ/đệ tử/đội hình/đồ giám kèm bảng chỉ số, so sánh chuẩn hạng và dự kiến Lv200; save cũ giữ cấp/sao, biến thể quy đổi có lợi. Quái/boss/PvP/PvE cân theo thang mới. Boss hành tẩu (cuối địa danh) giảm rõ rệt máu/công/thủ/tốc/kỹ năng + cuồng nộ/gọi thủ hạ/Chấn Địa dịu hơn — đội khởi đầu Lv6 qua boss Cửu Lí Nhai; boss phụ bản/Ác Mộng giữ khó để farm thưởng.

> **Bản 1.5 (PvP/PvE local):** Luận Kiếm mở rộng trong `loi-dai.html` + `js/pvp.js` — xếp hạng 5 đối thủ mô phỏng theo cấp/lực chiến (đội hình 14 phái, đủ vai trò, AI nối liên chiêu + SE), thể thức 3v3/6v6, cấm phái áp cả hai đội, xem đội hình đối thủ, điểm Elo, bậc hạng Đồng→Bạc→Vàng→Bạch Kim→Kim Cương→Tông Sư→Chí Tôn, mùa giải local 28 ngày + thưởng mùa/reset mềm, bracket 8/16/32 người, thách đấu chưởng môn 14 phái cấp 30→200, lịch sử 30 trận + chuỗi thắng. **Thật offline:** mã chia sẻ đội hình `MVL15.…` (checksum, xuất/nhập đấu đội bạn bè đúng cấp/sao/tầng chiêu trong mã) và 2 người cùng máy tự chọn đội đấu nhau. Đối thủ xếp hạng/bracket/cao thủ là **mô phỏng local, không phải online thật**. PvE: phụ bản 10 boss cấp 20–200 thêm độ khó Thường/Khó (boss ×1,45, thưởng ×1,8)/Ác Mộng (×2,1, thưởng ×3, trang bị phẩm cao), Quét theo từng độ khó, boss tuần xoay vòng theo tuần + mốc sát thương 25/60/100%, thử thách ngày (tối đa 3 đệ tử/cấm phái/đồng môn/không thần thú, kiểm luật thật), tháp leo vô tận thưởng mốc mỗi 5 tầng. Thêm 14 danh hiệu + 6 thành tựu PvP/PvE, save cũ tương thích (`S.pvp`/`S.pve` tự bổ sung).

> **Bản 1.5 (SE kỹ năng):** hệ hiệu ứng âm thanh kỹ năng WebAudio tự tổng hợp trong `js/audio.js` — **126 chiêu riêng** (14 phái × 9 slot, mỗi phái một chất âm: Thiếu Lâm chuông trầm, Thiên Vương thương/trống, Đường Môn ám khí, Ngũ Độc độc xì, Nga Mi kiếm thanh, Thúy Yên băng, Cái Bang chưởng gió, Thiên Nhẫn lửa, Võ Đang kiếm khí, Côn Lôn lôi, Minh Giáo thánh hỏa, Đoàn Thị chỉ pháp, Ma Giáo tà khí, Tiêu Dao tiêu/cầm; mỗi slot một loại chiêu đơn/AOE/buff/tuyệt kỹ/khống chế/hồi máu/hộ vệ/hợp kích/tối thượng), 3 lớp vận chiêu→tung→trúng đích, cao độ sáng dần theo cấp kỹ năng. Liên chiêu mở/nối bước tăng cao độ/bùng theo độ dài + bùng tối thượng riêng phái, mốc combo x10/25/50/100/150/200 mỗi mốc một âm, hợp kích duyên/ngũ hành sinh/khắc/vai trò phân biệt, 14 phản ứng trạng thái mỗi cái một âm, tuyệt kỹ đệ tử theo phẩm B/A/S/SS, chiêu thần thú, thú cưỡi xung phong, boss báo trước liên chiêu/Chấn Địa + cuồng nộ, quái trúng/bạo/né/hút máu/hồi máu/chết, nâng kỹ năng/mở rương theo bậc/thăm bái. Nối thật vào trận (`bhud.js`/`battle.js`) và thế giới mở. Limiter ưu tiên tuyệt kỹ/tối thượng > liên chiêu > chiêu thường > đánh thường, compressor chống clipping, cài đặt chế độ âm thanh Đầy đủ/Nhẹ/Tắt + âm lượng SE kỹ năng riêng trong Cài đặt. Tổng 231 SE theo bảng đếm `SE_CATALOG`.

> Tên game đổi từ **Mộng Võ Lâm** thành **Nhất Mộng Hoa Lục** ở bản 1.4 (chỉ đổi tên hiển thị; repo/file/khóa save giữ nguyên, save cũ không mất). Các mục lịch sử bản cũ bên dưới giữ tên cũ khi nhắc video/game gốc.

> **Bản 1.4 (danh hiệu):** mở rộng danh hiệu từ 7 lên **119 danh hiệu** trong `js/data.js` (`TITLES`), 5 nhóm — Cấp độ 31 (Sơ Nhập Giang Hồ + chuỗi cấp mỗi 5 cấp tới 100, mỗi 10 cấp tới 200, cấp 200 Võ Lâm Chí Tôn), Hành tẩu 17 (địa danh mốc, boss cấp 50/100/150/200, sao ải 50→414, qua đủ 138 ải), Chiến đấu 29 (combo x25→x200, liên chiêu/hợp kích, phụ bản 1→10, tháp tầng 10→50, luận kiếm điểm/thắng/bracket vô địch, sát thương boss, hạ quái thế giới mở), Sưu tầm 26 (đệ tử 10→200, SS 1→35, thần thú/thú cưỡi, trang bị Truyền thuyết/Hoàng kim/bộ phái/cường hóa +10, bạc/KNB/VIP), Xã hội 16 (bang hội/cống hiến/kỹ năng bang, vận tiêu 1→100 chuyến, chat, điểm danh 7 ngày, thành tựu 5→30). Mỗi danh hiệu có bậc I–VI màu Lam/Lục/Tím/Cam/Đỏ/Kim, điều kiện + tiến độ hiện tại/mục tiêu lấy từ trường save thật (thiếu trường ở save cũ tính 0, không lỗi); 7 danh hiệu cũ giữ nguyên id/tên/màu/buff nên save 1.3 đang đeo không mất. Buff khi đeo áp cho đệ tử như cũ, tổng trần ~12% (chuỗi cấp trần 15% ở cấp 200); **cộng dồn sưu tầm**: mỗi danh hiệu đã mở +0,1% Công/Sinh lực cho đệ tử, trần +5% (áp trong `heroStats`, hiện rõ ở trang Danh hiệu). `danh-hieu.html` làm lại: lọc 5 nhóm + tìm kiếm (gõ không dấu), đếm đã mở/tổng từng nhóm, thanh tiến độ x/y + %, Đeo/Gỡ, nút đeo bậc cao nhất, chưa đạt mờ vẫn đọc được, toast + nhãn MỚI khi mở danh hiệu mới so với lần xem trước (`localStorage mvl_titles_seen_v1`, lần đầu chỉ ghi mốc). Hiện thật: thành chính tên + 「danh hiệu」 trên đầu, bậc IV+ thêm hào quang chữ + vòng sáng dưới chân (mức Thấp tắt cả hai), người chơi giả trong thành/xếp hạng hiện danh hiệu theo cấp, chat hiện danh hiệu người gửi (mô phỏng), thế giới mở hiện trên đầu + HUD tên, trong trận hiện ở thanh tên đội + log khai chiến.  **Thăng cấp + VIP tới 200:** 42 mốc thưởng lên cấp (6 mốc cũ 4/7/10/12/15/20 giữ nguyên + mỗi 5 cấp 25→200) trong `LEVEL_REWARDS` — bạc/KNB tăng dần, thể lực, mảnh đệ tử, gà quay/linh đan/đá/bí kíp/rương; nhận thật 1 lần (`save.lvGot`, save cũ giữ mốc đã nhận, cấp cao nhận bù + nút Nhận tất cả), trang Thăng cấp hiện cấp hiện tại/mốc kế tiếp, tự cuộn tới mốc gần nhất, badge đỏ menu Sự kiện khi có mốc chờ nhận. VIP theo cấp VIP1 cấp 4 → VIP15 cấp 200 (vẫn lên VIP1–5 bằng tích lũy tiêu KNB, lấy bậc cao hơn), đặc quyền áp thật: thể lực tối đa 30→60, túi nải 60→90 ô, giảm giá chợ 1%/bậc trần 15%, lượt phụ bản 3→6/mỗi phụ bản/ngày (VIP5/10/15), vận tiêu 3→5 chuyến/ngày (VIP6/12), Giải Luận Kiếm 2→4 lượt/ngày (VIP8/14), +Công/Sinh lực chưởng môn trần +15% ở VIP15; hiện đặc quyền bậc hiện tại/kế tiếp ở Thăng cấp + tab Đặc quyền VIP Mộng Minh Chủ (15 bậc). Tổng thưởng 42 mốc ước tính ~21,1 triệu bạc + 4.876 KNB + 2.376 mảnh + 360 thể lực rải suốt quá trình lên cấp 200.
> **Vật phẩm tới 200:** 60 vật phẩm mới theo bậc cấp 20/40/.../200 (giữ nguyên id/giá cũ) — mỗi bậc rương + chìa khóa (Rương Tử Kim → Thần Thoại, mở trang bị phẩm Hiếm/Truyền thuyết/Hoàng kim theo bậc, cấp theo chưởng môn, mảnh đệ tử S/SS), đan EXP chưởng môn + đan EXP đệ tử (hiệu quả % cấp hiện tại, không lỗi thời), bậc 20/60/100/140/200 thêm món thể lực, Linh Quả thần thú (300→8.000 EXP/quả, cho ăn dùng quả bậc cao trước), đá cường hóa (1 viên = 3→25 Huyền Tinh, cường hóa tự quy đổi); đặc biệt: Thẻ Đổi Tên, Chiến Cổ Lệnh (+10% Công đệ tử 30 phút), Vé Quét Phụ Bản (hồi 1 lượt mọi phụ bản), Hộp Mảnh Thần Tướng (20 mảnh SS). Chợ lọc 6 nhóm Rương/Đan dược/Thể lực/Thần thú/Cường hóa/Đặc biệt, hiện cấp mở bán + khóa khi chưa đủ cấp, giảm giá VIP áp vào giá mua thật, mua số lượng có xác nhận, thiếu KNB báo rõ cần/có; Đổi bạc/Nạp giữ nguyên (nạp mô phỏng ghi rõ). Túi nải lọc nhóm, xếp bậc cao trước, dùng 10/tất cả, hiện sức chứa theo VIP. Rơi đồ theo cấp: boss hành tẩu 35% rơi rương bậc tương ứng, ải thường/auto rơi đan bậc, phụ bản boss hạ 50% rương bậc + 30% chìa khóa bậc.
> **Chiêu mộ tới 200:** bể chiêu mộ theo cấp chưởng môn 11 bậc (cấp 1: B50/A38/S10/SS2% → cấp 20 S15/SS3% → cấp 100 S34/SS12% → cấp 200 A15/S50/SS35%, không khóa người mới, 3 thẻ thu nhận miễn phí cũ giữ nguyên) hiện rõ tỉ lệ + bể kế tiếp; bảo hiểm chắc chắn S trở lên sau 10 lần, SS sau 50 lần (đếm ngược thật, giữ qua ngày/save cũ); quay x1/x10/x50 (x50 mở cấp 60 hoặc VIP6) trả bằng KNB (30/270/1.200)/bạc (30k/270k/1,2tr)/Vé Chiêu Mộ (vật phẩm mới, 25 KNB ở Chợ), giảm giá VIP áp thật; sự kiện tuần mô phỏng local: phái luân phiên tăng trọng số ×3, lịch hiện trong trang; đệ tử trùng chuyển mảnh nâng sao, đệ tử mới cấp khởi đầu = 75% cấp chưởng môn (cấp 200 → đệ tử cấp 150); hoạt ảnh lật thẻ theo phẩm (mức Thấp/bỏ qua hoạt ảnh tắt), x1 giữ màn ra mắt 3D; 5 thành tựu chiêu mộ mới (10/50/100/500 lần + đủ 200 đệ tử, thưởng vé/KNB/rương). Lối vào rõ ràng: tab Chợ › **Chiêu mộ** (đổi tên từ Đệ tử), nút 🎴 đỏ ở cột phải thành chính, chấm đỏ ở menu Chợ/tab Chiêu mộ khi có lượt miễn phí hoặc vé — từ thành chính 1 chạm vào bảng chiêu mộ.
> **Cân bằng 1–200 (mô phỏng đội chuẩn chưởng môn + 5 đệ tử, trang bị theo cấp):** trước đây địch cấp cao chết quá nhanh (boss cấp 200 ~1,8s mô phỏng, ải thường 0,5s) vì trang bị người chơi tăng nhanh hơn quái, và EXP ải cố định 10% cấp khiến cuối game 10 ải/cấp. v1.4: quái/boss từ cấp 40 tăng máu/thủ/công dần (boss 200: máu/thủ ×2,28, công thêm ×3,24 → TTK mô phỏng ~7,2s, ải thường ~2,2s; cấp ≤40 giữ nguyên, save cũ không bị nerf), EXP ải hành tẩu 10%→20% cấp theo cấp ải (cấp 200 còn 5 ải/cấp), EXP phụ bản 12%→20%, thể lực hồi 4 phút/điểm (trước 6), phí cường hóa theo cấp trang bị và giá chiêu mộ bằng bạc theo cấp chưởng môn (cấp 200 ×3) để bạc cuối game (~95k/ải) có chỗ tiêu. Bảng mốc (EXP cần · ải/cấp sau · bạc/ải): cấp 10: 4.539 · 9,5 · 540 — cấp 50: 75.252 · 8 · 6.960 — cấp 100: 253.022 · 6,7 · 25.110 — cấp 150: 514.379 · 5,7 · 54.510 — cấp 200: 850.967 · 5 · 95.160.
> **Âm thanh BGM/SE tới 200 (WebAudio tổng hợp, không file nhạc):** 14 bản BGM theo ngữ cảnh — màn hình đầu, thành chính, 5 vùng địa danh theo cấp (1–25 rừng trúc/tuyết sơn/đào hoa sáo trong · 26–50 Hắc Mộc Nhai/Hoa Sơn dây dồn · 51–100 Thiếu Thất/Võ Đang/Nga Mi chuông chùa · 101–150 Cổ Mộ/Tương Dương trầm hùng · 151–200 Quang Minh Đỉnh/Kiếm Trủng kiếm khí + trống), trận thường, trận boss (trống dồn + chuông trầm, tự chuyển khi boss xuất hiện), phụ bản, tháp, lôi đài, chiêu mộ, cửa hàng; giai điệu ngũ cung đàn tranh/sáo/chuông/trống biến tấu theo vùng. SE riêng: bấm nút, mở trang, mở thẻ chiêu mộ theo phẩm B/A/S/SS, liên chiêu mốc (cao độ tăng theo combo), hợp kích, phản ứng trạng thái, đánh trúng/bạo kích/bị đánh/né/hồi máu, boss xuất hiện/cuồng nộ, lên cấp nhận mốc, mở danh hiệu, nhận thưởng, mua đồ, lỗi/thiếu tiền, thắng/thua; giới hạn 8 tiếng đồng thời (mức Thấp 4 + ít lớp nhạc). Cài đặt: bật/tắt BGM/SE riêng + 2 thanh âm lượng áp ngay không tải lại, nút 🔊 tắt nhanh trên thanh trên, chuyển tab tự tạm dừng, chạm đầu tiên mới khởi tạo AudioContext.
**Thăm bái tới 200:** tab Sự kiện › Thăm bái làm lại thành hệ thăm bái thật — 14 chưởng môn môn phái mở dần cấp 1→70 + 10 cao thủ ẩn thế mốc 20/40/…/200 (Hoàng Thường → Hoa Lục Tiên Ông cấp 200), mỗi vị thoại + quà riêng theo cấp mở (bạc/EXP 2% cấp/KNB, vật phẩm xoay vòng linh đan/bí kíp/Linh Quả/vé chiêu mộ), độ thân mật 5 bậc Sơ giao→Tâm giao (0/5/15/30/60 lần) nhân quà ×1→×2 + quà mốc rương/chìa theo bậc khi lên bậc thân mật; lượt thăm/ngày = 3 + cấp/40 + VIP/3 (cấp 200 VIP15: 13 lượt), mỗi vị 1 lần/ngày, nút Thăm nhanh tất cả, chuỗi ngày liên tục thưởng mốc 3/7/14/30 ngày, ngày lễ (Tết/Trung Thu…) quà ×2 mô phỏng local ghi rõ; điểm danh tân thủ 7 ngày cũ giữ nguyên ở cuối tab, save cũ giữ lượt/thân mật (`save.visit`), NPC đại diện 14 phái trong thành nối thẳng tab Thăm bái, nhiệm vụ ngày + 5 danh hiệu + 5 thành tựu thăm bái. Chỉ sửa text/code, không thêm model/ảnh; save 1.3 đọc được, giữ nguyên tiến trình.
>
> **Bản 1.3 (liên chiêu + combo):** 84 chuỗi liên chiêu môn phái (14 phái × 6: 3×2 chiêu, 2×3 chiêu, 1 tối thượng 4–5 chiêu, tên riêng từng phái trong `js/combo.js`), thanh chiêu bấm tay trong trận đội (hành tẩu/phụ bản/tháp/lôi đài) với ô sáng vàng gợi ý chiêu tiếp theo, auto tự nối chuỗi yếu hơn bấm tay 20%. Bộ đếm liên kích mốc x10/x25/x50/x100/x150/x200 (danh hiệu + thưởng sát thương trần +35%), thanh thời gian combo, hết giờ giảm một nửa dần, tổng sát thương chuỗi + kỷ lục lưu save (`mvl_combo_v1` gộp vào save chính), tổng kết trận hiện liên kích. Hợp kích: duyên phận (47 duyên) + ngũ hành tương sinh/tương khắc giữa tuyệt kỹ nối nhau 4 giây + combo vai trò (Giữ Chân Bùng Nổ/Khóa Chặt Kết Liễu/Cứu Nguy Hồi Xuân) + thần thú nối combo x10 + thú cưỡi xung phong mở chuỗi x5. Phản ứng trạng thái 10+ loại (bùng độc/phá băng/thiêu đốt/kết liễu choáng/hút máu...), trần sát thương chuỗi/phản ứng lên boss chống one-shot. Boss cấp ≥60 tung liên chiêu báo trước, combo x20 phá được. Cẩm nang liên chiêu trong `bi-kip.html` (lọc 14 phái, điều kiện mở, kỷ lục), 8 thành tựu combo mới. Thế giới mở đếm liên kích + nối chuỗi chiêu. Save 1.2 đọc được, giữ nguyên tiến trình.
>
> **Bản 1.2 (mở 8 phái mới):** mở chơi được thật Thiên Vương, Đường Môn, Thúy Yên, Thiên Nhẫn, Võ Đang, Côn Lôn, Minh Giáo, Đoàn Thị (dữ liệu kỹ năng/VFX đã có sẵn trong code) — tổng **14 phái** (Chính 9: Thiếu Lâm/Nga Mi/Cái Bang/Thiên Vương/Đường Môn/Thúy Yên/Võ Đang/Côn Lôn/Đoàn Thị; Tà 5: Ma Giáo/Ngũ Độc/Tiêu Dao/Thiên Nhẫn/Minh Giáo), **200 đệ tử** (mỗi phái 14–15 đệ tử đủ phẩm B/A/S/SS + 4 vai trò, Ngũ Độc bổ sung Âu Dương Khắc/Hà Hồng Dược/Trình Linh Tố; đồ giám lọc theo phái/phẩm/tên + hiện dần 60/lần). Mỗi phái mới có chưởng môn khởi đầu + màn ra mắt 3D, tặng 2 đệ tử bổn môn, 4 kỹ năng + buff/debuff + VFX riêng, bộ trang bị phái (tổng 14 bộ), duyên phận mới; đệ tử mới vào chiêu mộ/đội hình/đồ giám/bồi dưỡng/tháp/top môn phái/luận kiếm. Chân dung đệ tử mới tái dùng ảnh sẵn có + ngoại hình 3D suy theo id (không thêm file binary, không nặng game). Save 1.1 đọc được, giữ nguyên tiến trình. **Hành tẩu tới cấp 200:** thêm 16 địa danh sau Đào Hoa Đảo (Hắc Mộc Nhai, Hoa Sơn, Thiếu Thất Sơn, Võ Đang Sơn, Nga Mi Sơn, Cổ Mộ, Tuyệt Tình Cốc, Tương Dương, Nhạn Môn Quan, Đại Lý, Tây Hạ, Thiên Sơn, Quang Minh Đỉnh, Côn Lôn Sơn, Mông Cổ Thảo Nguyên, Kiếm Trủng), tổng 23 địa danh/138 ải, yêu cầu cấp mở tăng dần 43→190, boss cuối Độc Cô Cầu Bại cấp 200; MAX_LV 200, thưởng ải theo expNeed (boss ~16% cấp), giá nâng đệ tử cong nhẹ hơn, auto hành tẩu quét 6 ải cấp cao nhất đã 3 sao, bản đồ lọc theo dải cấp 1–50/51–100/101–150/151–200, thành tựu mốc cấp 50/100/150/200. **36 NPC thành chính:** 14 đại diện 14 phái + 22 NPC chức năng (nhiệm vụ/tạp hóa/trân bảo/rèn/chiêu mộ/đội hình/thần thú/thú cưỡi/tháp/phó bản/lôi đài/bang hội/vận tiêu/thành tựu/sự kiện/chat/xếp hạng/đồ giám/bí kíp/thư/cài đặt…), mỗi NPC tên + danh hiệu + thoại riêng, chạm tự đi tới và mở đúng trang, nút danh sách NPC tìm theo tên, quà NPC 1 lần/ngày; hiệu năng: mức Thấp hiện 12 NPC cốt lõi + 3 người chơi giả, Vừa 24+6, Cao đủ 36+10, NPC đứng yên model chung. **Quái thường cấp 200:** tổng 92 loại kẻ địch hành tẩu (48 quái thường mới theo vùng cấp cao, đủ vai tank/dps/heal/ctrl + kỹ năng độc/băng/lửa/choáng…), quái tinh anh xuất hiện ~25% ải thường cấp ≥40 (mạnh hơn quái thường, yếu hơn boss, thưởng EXP/bạc ×1,5, cố định theo ngày), thủ hạ boss lấy quái cùng địa danh; thế giới mở thêm 8 loại quái/8 khu cấp 25–195 (mở theo cấp người chơi, mức Thấp ít quái hơn), tháp đối thủ trần cấp 200, top môn phái giả lập cấp tới ~190, đồ giám Quái & Boss đủ 92 loại. **Phụ bản boss cấp 200:** chuỗi 10 phụ bản (Hắc Mộc Nhai 20, Băng Phong Động 40, Hỏa Diệm Sơn 60, Độc Chiểu Cổ Đầm 80, Lôi Đình Tuyệt Bích 100, Quang Minh Thánh Điện 120, Thiên Ma Cổ Mộ 140, Thần Long Bí Cảnh 160, Thảo Nguyên Ma Trại 180, Kiếm Trủng Tuyệt Địa 200 — boss Độc Cô Kiếm Ma), mỗi boss thoại/kỹ năng/debuff/thủ hạ riêng + cơ chế cuồng nộ/gọi thủ hạ/Chấn Địa báo trước, thưởng bạc/EXP/trang bị phẩm theo cấp/Linh Quả, 3 lượt/ngày/phụ bản, đã qua được Quét, gợi ý lực chiến hiện rõ, save cũ giữ kỷ lục/lượt Hắc Mộc Nhai, thành tựu qua 3/10 phụ bản. **Kỹ năng môn phái 9 chiêu/phái (14 phái):** ngoài 4 chiêu cũ, thêm slot 5 khống chế (cấp 20), slot 6 hồi máu/giải khống chế/hồi nội lực (50), slot 7 hộ vệ khiên+buff (100), slot 8 hợp kích diện rộng (150), slot 9 tuyệt kỹ tối thượng (200) — tên chiêu riêng từng phái, VFX theo phái, tự tung xoay vòng trong trận đội (hành tẩu/phụ bản/tháp/lôi đài) và bấm tay ở thế giới mở (hàng nút chiêu thứ hai); nâng cấp kỹ năng tới cấp 50 bằng bạc + Bí Tịch ở trang Bí kíp (hiện đủ 9 chiêu + điều kiện mở), hệ số tăng 12%/cấp kỹ năng, tiến hóa tên Chân (cấp 10)/Tuyệt (cấp 20), save cũ tự đệm đủ 9 ô kỹ năng.
>
> **Bản 1.1 (chống giật/lag + mở rộng):** `js/perf.js` – chất lượng đồ họa Tự động/Thấp/Vừa/Cao (độ phân giải, bóng đổ, hạt VFX, số người chơi giả, nhịp HUD/chat) + tự đo FPS tụt/nâng mức ngay trong trận; máy yếu (Mali/PowerVR/Adreno thấp, RAM ≤3GB) mặc định Thấp. `sw.js` cache model/ảnh: chuyển trang/quay lại không tải lại hàng chục MB; trận chỉ tải model thật sự dùng. Màn hình tải có % + bước + ETA + nút Hủy. Nội dung mới: 2 địa danh Tuyết Sơn + Đào Hoa Đảo (12 ải, boss Âu Dương Phong/Hoàng Dược Sư), thần thú Thanh Long + Chu Tước (tổng 7), thú cưỡi Ngọc Kỳ Lân + Hỏa Diệm Câu (tổng 7), bộ trang bị 6 phái (bonus 2/4 món áp chỉ số thật), `thanh-tuu.html` 14 thành tựu nhận thưởng, `van-tieu.html` vận tiêu hộ tống 3 tuyến, Giải Luận Kiếm bracket 8 người trong `loi-dai.html`. Người mới có 2 đệ tử, tháp công phá tầng đầu cân bằng lại, thưởng hành tẩu tăng. Save bản 1.0 đọc được, giữ nguyên tiến trình.
> Giới hạn: vẫn offline một mình; người chơi khác/chat/xếp hạng/bracket là giả lập local (ghi rõ trong game); chưa đo FPS trên điện thoại thật, số đo là headless.

> **Bản 1.0 (theo video livestream):** `than-thu.html` + `js/pets.js` – 5 thần thú dựng bằng khối có động tác (vỗ cánh, vẫy đuôi, nhún; Kỳ Lân dùng model ngựa có clip), cho ăn Linh Quả lên cấp 30, cộng chỉ số cả đội, đứng sân tự tung kỹ năng mỗi 8 giây (hồi máu / cầu lửa / khiên / sét choáng / chấn động), theo chưởng môn trong thành. Số sát thương xếp chồng, bạo kích to, hồi máu, "Né"; chỉ số Né và Hút máu mới. Bảng thông tin nhân vật khi chạm trong trận. `thap-cong-pha.html` – Đoạt Đỉnh Công Phá: leo tầng, lắp 3 võ công/đệ tử (16 võ công), trận hình 6 ô, đấu trong hang đá (`buildCave`).
> Giới hạn: thần thú là mô hình khối đơn giản; bảng xếp hạng tầng là giả lập.
>
> **Bản 0.9 (combo, động tác, quái, boss):** `js/anim.js` (giật lùi, ngã, nhảy chém, bay, xoay, mừng thắng, phình to khi cuồng nộ); trận đánh có Liên Kích (chuỗi 3 hit + bộ đếm, +1%/5 hit tới +20%), Hợp Kích theo duyên phận, boss AI (Chấn Địa báo trước, cuồng nộ, gọi thủ hạ) + thanh máu boss + màn giới thiệu boss. Dùng lại các model đã rig ở phần trước của dự án: `monster1.glb` (Ma Ngưu, 5 combo), `naraka.glb` (Đao Vương, 5 combo), `ngua.glb` (Ma Mã, 5 combo), `hoathuong2.glb` (hòa thượng có đòn đánh). Đồ giám thêm tab Quái & Boss.
> Giới hạn: quái mới phong cách tả thực, khác nét chibi của đệ tử; động tác thêm là chuyển động thủ tục chồng lên clip có sẵn, không phải clip mới.
>
> **Bản 0.8:** `js/looks.js` – ngoại hình riêng cho 35 đệ tử (tóc dài + trâm cho nữ, nón lá, kim quan, khăn, băng đô, râu) gắn vào xương đầu của 5 model, áp dụng ở mọi nơi có nhân vật 3D; chụp lại toàn bộ chân dung. Bản đồ hành tẩu có hoạt cảnh chưởng môn đi tới địa danh mới theo vệt mực. Công cụ xem nhanh: `tools/looks.html?p=0..3`.
> Giới hạn: phụ kiện là khối hình đơn giản, không có vật lý tóc/vải.
>
> **Bản 0.7:** thêm 16 đệ tử (tổng 43) và 10 duyên phận; `do-giam.html` – Đồ giám 3 tab (Đệ tử / Trang bị / Võ công) có thưởng mốc thu thập; Bang Hội có nền sân điện vẽ bằng canvas; `js/audio.js` – nhạc nền ngũ cung (đàn tranh, sáo), trống trận khi đánh, âm thanh bấm nút / trúng đòn / tuyệt kỹ / thắng thua / nhận thưởng, tất cả tự tổng hợp bằng WebAudio (tắt trong Cài đặt); Phục Hổ Lâu dùng ảnh nền chụp từ thành chính 3D.
> Giới hạn thêm: chân dung đệ tử mới vẫn chụp từ 5 model sẵn có nên nhiều người giống nhau (khác màu áo); nhạc là nhạc tự sinh, không phải nhạc gốc của game.
>
> **Bản 0.6:** `thu-cuoi.html` – 5 thú cưỡi (Xích Thố, Bạch Long Câu, Ô Truy, Hoàng Phiêu Mã, Hãn Huyết Bảo Mã) dựng 3D bằng khối cơ bản, chân chạy theo bước, cưỡi đi trong thành chính (tăng tốc, cộng chỉ số đệ tử); vài người chơi giả cũng cưỡi ngựa. `trang-chu.html` – trang chủ kiểu web "Mộng Minh Chủ" nền vàng, xoay vòng đệ tử 3D. Tạo môn phái có màn ra mắt chưởng môn 3D trên nền tinh vân + nút "Chọn". Auto Hành Tẩu có bảng tổng kết như video và nút "Auto tiếp". Tên tuyệt kỹ đổi màu theo môn phái. Vào thành có băng rôn danh hiệu. Menu phụ cuộn ngang được.
> Giới hạn thêm: ngựa là mô hình khối đơn giản (không có model ngựa gốc), người cưỡi dùng tư thế đứng (chưa có động tác ngồi).
>
> **Bản 0.5 (thêm theo video "Mộng Minh Chủ"):** `mong-minh-chu.html` (tích nạp, tiêu phí, gói KNB, thẻ tuần/tháng, hạng nạp, đặc quyền VIP — nạp chỉ giả lập), `chat.html` (Thế giới / Liên server / Môn phái / Bang hội / Hệ thống), `top-mon-phai.html` (thăm bái nhận quà) + `thong-tin-mp.html` (xem đội hình 3D môn phái khác), `de-tu.html` (tiểu sử, tuyệt kỹ, duyên phận, bồi dưỡng 20 bậc, đổi đệ tử), `danh-hieu.html` (7 danh hiệu, hiện trên đầu nhân vật ở thành chính, cộng chỉ số), Bí Tịch Phong Vân trong Túi nải (chọn 1 bí kíp), `nhiem-vu.html` làm lại (chính tuyến theo tiến trình, hằng ngày + rương năng động). `ky-nang.html` chuyển sang Bí kíp.
>
> **Bản 0.4 (theo 2 video "Trải nghiệm lối chơi Mộng Võ Lâm" và "Mộng Minh Chủ"):** giao diện khung điện thoại dọc, thanh trên (avatar, cấp, thể lực, KNB, bạc), thanh 6 nút dưới (H.Thành, M.Phái, H.Động, S.Kiện, Chợ, B.Hội) + dải nút phụ xanh, chữ chạy thông báo, cô gái hướng dẫn có mũi tên. Vào game: đăng nhập → truyện tranh mở đầu (`mo-dau.html`) → chọn Chính/Tà phái → chọn môn phái (chưởng môn là đệ tử đầu tiên) → đặt tên môn phái. Thành chính 2.5D có người chơi giả đi lại, NPC tên hồng, chat. Hành tẩu (`gameplay.html`): bản đồ thủy mặc, 5 địa danh × 6 ải, trận trong rừng trúc, boss thoại, màn "Đại Thắng", Kỳ Ngộ, Auto hành tẩu. Trang mới: `doi-hinh`, `chien-thuat`, `bi-kip`, `chieu-mo` (Phục Hổ Lâu 3 thẻ), `tui-do`, `cua-hang`, `su-kien` (Thể lực/Thăm bái/Thăng cấp/Nhận thưởng/Thần tài), `hoat-dong`, `thu`, `cai-dat`, `xep-hang`; `loi-dai`, `pho-ban` (boss Hắc Mộc Nhai 60 giây), `bang-hoi` làm lại theo khung mới. 42 chân dung render từ model 3D.
>
> **Giới hạn 0.4:** không phải tài nguyên gốc của game (model, ảnh, UI đều tự làm); chưa có model nữ riêng (đệ tử nữ dùng model kiếm khách); nạp tiền chỉ là giả lập, không có máy chủ, người chơi khác/chat là giả; mới thử trên Chrome headless (420×760); `nhiem-vu.html`, `ky-nang.html`, `the-gioi.html` vẫn giao diện cũ.
>
> **Bản 0.3 (theo video "Trải nghiệm Mộng Võ Lâm"):** trận đánh **thời gian thực tự động** thay cho đánh theo lượt; camera nhìn chéo từ trên xuống, đội ta ở dưới, địch ở trên; sân đất vàng trước dãy lầu gỗ đỏ có bàn phủ khăn xanh; vòng sáng dưới chân, thanh máu mảnh; tuyệt kỹ làm tối màn hình, tên chiêu chữ tím; hiệu ứng mưa kiếm, tia sáng, pháp trận vàng, xoáy tím đầu lâu, cột sáng; thanh dưới gồm KHÍ THẾ + tên đội + tổng máu hai bên, huy hiệu ÁP CHẾ, nút X1 tròn. Ưu tiên màn hình dọc như video.
>
> **Bản 0.2: gameplay đổi sang kiểu Mộng Võ Lâm gốc** — nhập vai **thẻ tướng 3D đánh theo lượt**: chưởng môn thu nhận đệ tử Kim Dung, xếp đội hình 6 ô, vượt phụ bản theo chương. Thế giới mở 3D của bản 0.1 vẫn giữ ở `the-gioi.html`.

Prototype MMORPG võ hiệp 2.5D, chia theo phase. Mỗi hệ thống là một trang `.html` riêng. Các trang dùng chung dữ liệu (`js/data.js`), bản lưu (`js/state.js`, localStorage) và lõi 3D (`js/world.js`).

## Chạy
- Trình duyệt không chạy ES module qua `file://`, nên cần một server nhỏ.
- Cách chạy: `node server.js` (hoặc `start-windows.bat` / `start-mac-linux.sh`), rồi mở **http://localhost:8095**.
- Thứ tự trang: `index.html` (lộ trình) → `dang-nhap.html` → `tao-nhan-vat.html` → `gameplay.html`.
- Không cần internet: engine Galacean 1.6.14 có sẵn trong `libs/`.

## Các trang theo phase
| Phase | Trang | Nội dung |
|---|---|---|
| 0 | `dang-nhap.html` | Đăng nhập giả lập (không lưu mật khẩu), chơi nhanh, chọn 4 máy chủ, xoá dữ liệu |
| 0 | `tao-nhan-vat.html` | 6 đại môn phái (Thiếu Lâm, Nga Mi, Cái Bang, Ma Giáo, Ngũ Độc, Tiêu Dao), xem trước 3D; nhận 2 đệ tử bổn môn |
| **1** | **`gameplay.html`** | **Phụ bản thẻ tướng đánh theo lượt** (chi tiết bên dưới) |
| 1 | `doi-hinh.html` | Xếp đội hình 6 ô (2 hàng × 3 cột), 23 đệ tử 4 phẩm B/A/S/SS, nâng cấp, thăng sao bằng mảnh, 9 duyên phận (+15% công/sinh lực) |
| 1 | `chieu-mo.html` | Chiêu mộ thường (bạc) / cao cấp (nguyên bảo), ×10 bảo hiểm 1 đệ tử S, trùng → mảnh |
| 1 | `the-gioi.html` | Thế giới mở 3D Thất Hiệp Trấn (gameplay hành động của bản 0.1) |
| 2 | `tui-do.html` | 8 ô trang bị, túi 60 ô, 5 phẩm chất, so sánh lực chiến, mặc đồ tốt nhất, cường hóa +15 theo tỉ lệ, mở rương, bán |
| 2 | `ky-nang.html` | Nâng kỹ năng tới Lv20 (bạc + bí kíp), xem trước chiêu bằng 3D |
| 2 | `nhiem-vu.html` | 8 nhiệm vụ chính tuyến, 5 nhiệm vụ hằng ngày (làm mới mỗi ngày) |
| 3 | `pho-ban.html` | Boss thế giới theo lượt: 10 hiệp, thưởng theo sát thương, 3 lượt/ngày |
| 3 | `loi-dai.html` | Luận kiếm: đội hình đấu đội hình cao thủ (máy), điểm xếp hạng |
| 3 | `cua-hang.html` | Tạp hoá (bạc), Trân Bảo Các (nguyên bảo), VIP 1–5. Nạp chỉ là nút thử |
| 4 | `bang-hoi.html` | Xin vào hoặc lập bang, góp bạc, bang kỹ (+% chỉ số), boss bang, danh sách thành viên |
| 4 | `xep-hang.html` | Xếp hạng lực chiến, cấp, lôi đài, theo phái (người chơi ảo + bạn) |
| 4 | `su-kien.html` | Điểm danh 7 ngày, quà online, giftcode `MONGVOLAM` `TANTHU2026` `SOHAGAME`, hộp thư |

### Phase 1 — gameplay.html (bản 0.2, kiểu Mộng Võ Lâm)
- **Bản đồ phụ bản:** 4 chương × 8 ải (ải 8 là Boss):
  - Thất Hiệp Trấn → Hắc Phong Trại → Quang Minh Đỉnh → Hoa Sơn Luận Kiếm.
  - Ải mở dần; mỗi ải tốn thể lực (⚡, hồi 1 điểm / 3 phút).
  - Hiện lực chiến địch so với đội bạn.
- **Trận 3D theo lượt:**
  - Đội bạn và đội địch xếp 2 hàng × 3 cột; mỗi hiệp ai tốc độ cao ra tay trước.
  - Cận chiến lao tới chém rồi quay về; tầm xa bắn chiêu tại chỗ. Mục tiêu ưu tiên là hàng trước, cùng cột.
- **Nộ & tuyệt kỹ:**
  - Đánh thường +25 nộ, bị đánh +12 nộ.
  - Đủ 100 nộ thì tung tuyệt kỹ, kèm tên chiêu lớn giữa màn hình và hiệu ứng theo môn phái.
  - Loại chiêu: đơn mục tiêu, hàng trước, cột, toàn bộ, hồi máu cả đội, tăng công, tăng thủ, choáng, trúng độc, hút máu.
- **Điều khiển trận:** bật/tắt Tự động; tắt thì chạm chân dung sáng vàng để ra tuyệt kỹ ở lượt kế. Tốc độ x1/x2/x3, nút Bỏ qua.
- **Kết quả:**
  - 3 sao nếu không ai trọng thương; thua hoàn 80% thể lực.
  - Thưởng: kinh nghiệm (chưởng môn + đệ tử), bạc, trang bị, đá, mảnh đệ tử. Lần đầu qua ải thêm nguyên bảo; Boss chương thêm đệ tử mới hoặc mảnh.
  - Ải 3 sao quét được ×1 / ×5.

### Thế giới mở — the-gioi.html (bản 0.1, vẫn giữ)
- **Bản đồ:** làng 3D 134×98 m (bản dựng từ ảnh trước đó). Lưới đi được 0,5 m sinh từ chính mesh, tránh nhà, tường, cây và sông, đi được trên cầu. Có độ cao địa hình.
- **Di chuyển:**
  - Cần điều khiển ảo, hoặc WASD / phím mũi tên.
  - Chạm đất để tự tìm đường (A* 8 hướng + làm mượt đường).
  - Chạm minimap để tự đi tới điểm đó.
- **Camera 2.5D:** bám theo nhân vật. Cây che nhân vật tự mờ đi.
- **Chiến đấu:**
  - Đánh thường cận chiến hoặc tầm xa theo phái.
  - 4 kỹ năng mỗi phái: đánh đơn, diện rộng, buff, tuyệt kỹ. Mỗi kỹ năng có hồi chiêu, tốn nội lực, mở theo cấp.
  - Bạo kích, phòng thủ.
  - Buff theo phái: tăng công, tăng thủ, vô địch, phản đòn, hồi máu…
  - Debuff: trúng độc, thiêu đốt, choáng, làm chậm.
  - Số sát thương bay lên, thanh máu trên đầu.
- **Quái:** 4 vùng (Sơn Yêu, Hắc Y Nhân, Huyết Ma Đồ, boss Sơn Yêu Đại Vương).
  - AI tuần tra, phát hiện, đuổi, đánh. Bị kéo quá xa thì quay về và hồi máu.
  - Quái tân thủ bị động (chỉ đánh trả khi bị đánh).
  - Boss có đòn nổ diện rộng.
  - Quái hồi sinh sau một thời gian.
- **Phần thưởng:** kinh nghiệm (giảm khi chênh cấp), bạc, đồ rơi bay về người. Thăng cấp có hiệu ứng, chỉ số tăng, mở kỹ năng mới.
- **Nhiệm vụ:** chính tuyến 8 bước. Bấm khung nhiệm vụ là tự tìm đường tới NPC hoặc vùng quái, tới nơi thì tự bật đánh.
- **NPC:** 3 NPC có hội thoại và nút sang cửa hàng, phó bản, lôi đài.
- **Tiện ích:**
  - Tự đánh + tự uống thuốc, Hồi Thành Phù.
  - Trọng thương: hồi sinh tại chỗ (nguyên bảo) hoặc về làng.
  - Bật/tắt bóng đổ.
  - Lưu tự động mỗi 3 giây.
- **Phím tắt:**
  - Space/J: đánh thường; 1–4: kỹ năng.
  - Q/E: uống thuốc máu/nội lực; R: bật/tắt tự đánh.
  - Lăn chuột: phóng to/thu nhỏ.

## Tài nguyên dùng lại từ các phần trước
- `assets/map/LangVoLam3D.glb`: làng 3D. Đã dựng lại, chia cây thành ô 10 m để làm mờ được. Script: `tools/gen_map_game.py`.
- `assets/map/navgrid.json`: lưới đi được + độ cao. Sinh bằng `tools/navgrid.py` + `tools/glbread.py`.
- `assets/char/hero.glb`: nhân vật đao bản v5 đã sửa (8 động tác). Dùng làm nhân vật cho mọi phái và đối thủ lôi đài.
- `assets/char/quai.glb`: yêu quái có 14 động tác, nhuộm màu theo loại quái.
- `assets/char/hoathuong.glb`, `vosu.glb`, `kiemkhach.glb`: NPC.
- `js/vfx/`: bộ VFX 12 phái. Đã vá để hiệu ứng mặt đất bám theo độ cao địa hình.

## Cấu trúc code
```
js/data.js    phái, kỹ năng, vật phẩm, quái, vùng, NPC, nhiệm vụ, cửa hàng, sự kiện
js/state.js   lưu/đọc localStorage, công thức chỉ số + lực chiến, túi đồ, nhiệm vụ, thưởng
js/world.js   Galacean: NavGrid (A*), Actor, AI quái, chiến đấu, kỹ năng + VFX, camera, input, HUD nổi
js/hud.js     HUD chiến đấu dùng cho phó bản/lôi đài
js/ui.js      thanh trên, toast, modal, ô vật phẩm cho các trang 2D
css/ui.css, css/hud.css
tools/shot.py chạy thử trang trong Chrome headless + chụp ảnh (dùng ?dt=0.25 để tăng tốc thời gian game khi test)
```

## Giới hạn (nói thật)
- **Không đọc được trang ChatGPT bạn gửi.** Link chia sẻ chỉ trả về tiêu đề "PLAN + PROTOTYPE PROMPT – MỘNG VÕ LÂM SOHAGAME (2.5D MMORPG võ hiệp, Prototype → Production)". Nội dung bên trong cần đăng nhập hoặc trình duyệt, và Claude in Chrome không kết nối. Vì vậy danh sách hệ thống ở đây do tôi tự thiết kế theo thể loại. Nếu bạn dán nội dung kế hoạch vào, tôi sẽ chỉnh cho khớp.
- **Chơi một mình, offline.** Bang hội, xếp hạng và người chơi khác là dữ liệu giả. Chưa có server, đồng bộ hay chống gian lận (đó là Phase 5).
- **So với video (bản 0.3):** chỉ làm theo phần trận đánh có trong video (86 giây, 360p). Màn bản đồ phụ bản, đội hình, chiêu mộ không có trong video nên vẫn là thiết kế của tôi. Nhân vật và hiệu ứng không phải tài nguyên gốc của game, chỉ làm cho giống về bố cục, màu sắc, nhịp độ.
- **Thiếu model:** chỉ có 5 model (nhân vật đao, kiếm khách, 2 hòa thượng, yêu quái). Đệ tử nữ như Hoàng Dung, Chu Chỉ Nhược đang dùng model kiếm khách nam nhuộm màu. Chiêu của đệ tử là hiệu ứng 12 phái có sẵn, chưa có hoạt ảnh riêng cho từng chiêu.
- **Phụ bản, luận kiếm, boss:** đánh trên sàn đấu dựng bằng code, đổi màu theo chương, chưa phải bản đồ riêng.
- **Đã kiểm thử:** bằng Chrome headless (đồ họa phần mềm, khoảng 4–10 khung hình/giây). Đã kiểm tra:
  - di chuyển, tìm đường, đánh quái, nhiệm vụ 1→3;
  - nhận thưởng, rơi đồ, thăng cấp;
  - phó bản, lôi đài thắng;
  - các trang 2D, tạo nhân vật từ đầu;
  - không có lỗi console.
- **Chưa kiểm thử:** chưa chạy trên điện thoại thật nên chưa đo FPS; cảm giác chạm trên màn hình cảm ứng chưa thử.
- **Hiệu năng mobile:** bản đồ khoảng 200 nghìn tam giác + bóng đổ. Máy yếu nên tắt bóng (nút "Bóng").
- **Điều khiển:** nên chơi màn hình ngang. Dọc vẫn chơi được nhưng chật.
- **Combo dao động:** các combo của nhân vật có chuyển động gốc (lao tới, xoay) nên đôi khi trông lệch khỏi vị trí thật một chút rồi về lại.
- **Script dựng lại bản đồ:** `tools/gen_map_game.py` đang trỏ đường dẫn texture tới thư mục làm việc của tôi. Muốn dựng lại thì sửa biến `ROOT`.
