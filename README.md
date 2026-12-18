# Mộng Võ Lâm — prototype (Galacean, nhiều trang .html)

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
