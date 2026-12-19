// v2.3: Hoạt động/công năng có ĐẶC ĐIỂM RIÊNG + CỐT TRUYỆN riêng (tự viết võ hiệp, không sao chép).
// Mỗi hoạt động: NPC kể mở đầu -> lựa chọn cơ chế riêng (giải đố/chọn tuyến/điều kiện đội hình/đấu giá ngược/
// bảo vệ NPC/sinh tồn theo đợt/truy đuổi/thời gian) -> diễn biến + kết, thưởng đặc trưng riêng, 1 lần/ngày/hoạt động.
import { load, save, grant } from "./state.js";
import { HERO, SECT } from "./data.js";
import { paper, rewardPopup, toast } from "./shell.js";

// type: quiz(đúng mới trọn) risk/route/protect/survive/time(chance%) team(need role|he|sect trong đội hình) bid(trả bạc, giá thấp lãi cao nhưng dễ trượt)
const A = (id, icon, name, href, req, trait, rewardTxt, npc, open, mid, end, choices) =>
  ({ id, icon, name, href, req, trait, rewardTxt, npc, open, mid, end, choices });
const C = (label, desc, type, opt, reward) => ({ label, desc, type, ...opt, reward });

export const ACTS = [
A("hoason","🗡️","Hoa Sơn Luận Kiếm","hoa-son.html",10,"Leo 30 tầng, mỗi tầng một kiếm khách trấn ải; càng lên cao kiếm ý càng sắc, thua là rơi tầng.","Kiếm Ý · trang bị Thông Thiên","Lão tiều phu giữ đường Hoa Sơn",
 "Ba mươi năm trước, một kiếm khách vô danh cắm kiếm lên đỉnh Hoa Sơn rồi biến mất, để lại lời hẹn: ai rút được kiếm, người đó là thiên hạ đệ nhất kiếm. Từ đó năm nào cũng có người leo lên, ít ai xuống được nguyên vẹn.",
 "Gió đỉnh núi cắt mặt như dao. Kiếm khách trấn ải không nói một lời, chỉ giơ kiếm lên ngang mày — đó là lễ chào của người sắp quyết đấu.",
 "Kiếm trên đỉnh vẫn chưa rút, nhưng kiếm ý của chưởng môn đã in một vệt mới lên đá. Lão tiều phu cười: \"Năm sau lại lên, núi vẫn chờ.\"",
 [C("Thách đấu thẳng mặt","Đấu kiếm công bằng, thắng trọn thưởng","risk",{chance:70},{gold:9000,items:[["kiemy",2]]}),
  C("Ngắm kiếm ý trên đá trước","Giải đố: kiếm ý khắc ngược, đọc đúng mới lĩnh ngộ","quiz",{q:"Kiếm ý trên đá khắc: \"Kiếm nhanh nhất là kiếm…\" — vế sau là gì?",opts:["…chưa rút khỏi vỏ","…chém đứt gió","…nặng ngàn cân"],correct:0},{gold:6000,items:[["book",2],["kiemy",1]]}),
  C("Mang đệ tử hệ Kim theo hộ kiếm","Đội hình có đệ tử hệ Kim (Thiếu Lâm/Thiên Vương) thì trọn thưởng","team",{he:"Kim"},{gold:7000,items:[["stone",6]]})]),
A("tanlang","🏺","Tần Thủy Hoàng Lăng","tan-lang.html",15,"6 khu lăng mộ, bẫy cơ quan chọn đường; chọn sai đường mất máu cả đội, chọn đúng mở kho báu.","Thông Thiên/Cố Sơn SR–SSS","Đạo mộ tặc già họ Mạc",
 "Lão Mạc đào mộ cả đời, chỉ một nơi lão không dám vào lần hai: lăng Tần Thủy Hoàng. \"Trong đó không có vàng,\" lão nói, \"chỉ có người chết canh vàng.\" Rồi lão dúi cho chưởng môn tấm bản đồ vẽ bằng máu gà.",
 "Hành lang tối om, hai bên là tượng binh mã đứng im. Một tượng bỗng quay đầu. Tiếng cơ quan nghiến ken két dưới chân…",
 "Cửa lăng khép lại sau lưng. Lão Mạc đếm chiến lợi phẩm, tay run run: \"Lần sau… lần sau lão đi theo thật.\"",
 [C("Đi đường chính giữa tượng binh","Nguy hiểm nhất, kho báu lớn nhất","risk",{chance:55},{gold:12000,items:[["ruongbaovat",1]]}),
  C("Giải cơ quan bát quái trên cửa","Giải đố: cửa mở khi chọn đúng quẻ","quiz",{q:"Trên cửa khắc bát quái, quẻ nào thuộc hành Hỏa?",opts:["Khảm","Ly","Chấn"],correct:1},{gold:8000,items:[["chiakhoa",2],["stone",5]]}),
  C("Đi đường hầm trộm mộ của lão Mạc","An toàn, thưởng vừa, không bẫy","risk",{chance:95},{gold:5000,items:[["chest",2]]})]),
A("thuonghoi","🧧","Nhiệm Vụ Thương Hội","thuong-hoi.html",10,"Giao thương chọn tuyến: giá mua/bán biến động theo ngày, tuyến xa lãi cao nhưng gặp cướp.","Bạc lãi thật · trang bị Cố Sơn","Bà chủ Thương Hội Liễu Tam Nương",
 "Liễu Tam Nương đặt cuốn sổ nợ dày cộp lên bàn: \"Giang hồ đánh nhau bằng kiếm, còn ta đánh nhau bằng giá gạo. Chưởng môn dám chở một chuyến hàng qua ba thành không?\"",
 "Xe hàng lăn bánh qua cầu đá, phía trước có khói bếp của một toán cướp đường đang chờ sẵn. Phu xe nhìn chưởng môn, chờ một câu quyết định.",
 "Sổ sách đóng lại, mực đỏ đóng dấu \"đã giao\". Liễu Tam Nương rót trà: \"Người biết buôn bán, đi đâu cũng không đói.\"",
 [C("Chở tuyến xa qua núi","Lãi gấp đôi, dễ gặp cướp","route",{chance:60},{gold:15000,items:[["gaquay",2]]}),
  C("Đấu giá ngược lô trà với thương nhân","Trả giá thấp lãi cao, thấp quá bị người khác cướp mất","bid",{cost:4000,chance:65},{gold:13000,items:[["ruouquy",1]]}),
  C("Chở tuyến ngắn ven sông","Lãi ít, chắc ăn","route",{chance:95},{gold:6000,items:[["banhbao",3]]})]),
A("kinhmach","🧘","Kinh Mạch · Chân Kinh","kinh-mach.html",10,"Đả thông 48 huyệt Nhâm/Đốc/Bát Mạch; chọn thứ tự huyệt sai thì khí nghịch, đúng thì nội lực tăng vọt.","Buff thật chưởng môn + đệ tử","Lão đạo sĩ mù ở miếu hoang",
 "Lão đạo sĩ mù sờ cổ tay chưởng môn, gật gù: \"Mạch của ngươi như sông mùa lũ, nước nhiều mà bờ yếu. Muốn mạnh, phải biết mở cửa xả đúng chỗ.\"",
 "Chân khí chạy dọc sống lưng, đến huyệt thứ ba thì tắc nghẽn, toàn thân nóng như lửa đốt. Lão đạo sĩ quát: \"Đừng ép! Dẫn nó đi vòng!\"",
 "Khí huyết lưu thông, mắt sáng tai thính. Lão đạo sĩ chống gậy bỏ đi, để lại một câu: \"Mạch thông thì người thông.\"",
 [C("Xung huyệt bằng nội lực mạnh","Nhanh, dễ tẩu hỏa","risk",{chance:60},{gold:4000,items:[["nguyenkhi",2]]}),
  C("Dẫn khí theo chu thiên chậm rãi","Chắc chắn, thưởng vừa","risk",{chance:95},{gold:3000,items:[["linhdan",4]]}),
  C("Hỏi lão đạo sĩ huyệt đạo","Giải đố huyệt vị","quiz",{q:"Huyệt Bách Hội nằm ở đâu trên cơ thể?",opts:["Đỉnh đầu","Lòng bàn chân","Sau gáy"],correct:0},{gold:3500,items:[["book",2]]})]),
A("phongvan","🌪️","Phong Vân Luận Kiếm","phong-van.html",25,"Bracket loại trực tiếp 8/16 kiếm khách, thua một trận là về; đọc đối thủ trước khi xếp đội hình.","Kiếm Ý · rương SR","Người ghi danh giải đấu, thư sinh họ Bạch",
 "Thư sinh họ Bạch ghi tên chưởng môn vào sổ, nhỏ giọng: \"Giải này năm ngoái có người thắng bằng cách… không rút kiếm trận nào. Chưởng môn đoán xem vì sao?\"",
 "Khán đài ồn như chợ vỡ. Đối thủ trận sau là một kiếm khách che mặt, kiếm của hắn không có vỏ — kiếm không vỏ là kiếm không định thu về.",
 "Cúp Phong Vân nặng hơn tưởng tượng. Thư sinh họ Bạch cười bí hiểm: \"Năm sau, người che mặt kia sẽ quay lại tìm chưởng môn.\"",
 [C("Đánh phủ đầu trận đầu","Thắng nhanh, hao sức","risk",{chance:65},{gold:10000,items:[["kiemy",2]]}),
  C("Giấu bài, để dành tuyệt kỹ trận cuối","Chậm mà chắc","risk",{chance:85},{gold:7000,items:[["bitich",1]]}),
  C("Mang đệ tử Tấn công ra trận","Đội hình có vai Tấn công thì trọn thưởng","team",{role:"dps"},{gold:8000,items:[["boiduong",5]]})]),
A("viemde","🔥","Viêm Đế","viem-de.html",30,"Boss lửa theo giờ, sát thương tích lũy theo mốc; kháng hỏa quyết định sống sót.","Mốc sát thương thưởng lớn · Băng Tâm","Thợ rèn già mất một cánh tay vì lửa",
 "Thợ rèn già chỉ vào cánh tay cụt: \"Viêm Đế không giết người bằng lửa. Nó giết bằng cách làm người ta tưởng mình chịu được lửa.\" Chuông báo động trên thành vừa vang lên.",
 "Mặt đất nứt ra, dung nham phun thành cột. Viêm Đế bước ra từ lửa, mỗi bước chân để lại dấu cháy đen trên đá.",
 "Lửa tắt, tro còn nóng. Thợ rèn già nhặt một mảnh vảy lửa, gật đầu: \"Đủ rèn một thanh kiếm tốt rồi.\"",
 [C("Đứng gần boss dồn sát thương","Mốc thưởng cao, dễ cháy","risk",{chance:55},{gold:14000,items:[["tinhhoa",2]]}),
  C("Mang đệ tử hệ Thủy hạ nhiệt","Đội hình có hệ Thủy (Nga Mi/Thúy Yên/Đoàn Thị) thì trọn thưởng","team",{he:"Thủy"},{gold:9000,items:[["linhchi",2]]}),
  C("Đánh cầm chừng chờ boss nguội","An toàn, mốc thấp","risk",{chance:90},{gold:6000,items:[["stone",8]]})]),
A("mecung","🌫️","Mê Cung Thiên Trì","me-cung.html",20,"Mê cung sương mù ô lưới: tự chọn đường, nhặt chìa khóa mở cửa ra, bẫy và kho báu lẫn lộn.","Kho báu tầng sâu · chìa khóa rương","Cô gái hái thuốc lạc trong sương",
 "Cô gái hái thuốc đứng ở cửa mê cung, giỏ thuốc còn nguyên: \"Muội vào ba lần, lần nào cũng ra đúng chỗ này. Trong sương có người gọi tên muội, giọng giống hệt mẹ muội.\"",
 "Sương đặc đến mức không thấy bàn tay. Tiếng gọi tên vang lên từ phía trái, còn dấu chân trên đất ướt lại dẫn về phía phải.",
 "Ra khỏi sương, trời đã tối. Cô gái hái thuốc đếm lại giỏ thuốc, ngỡ ngàng: \"Sao lại nhiều hơn lúc vào?\"",
 [C("Đi theo tiếng gọi","Có thể là bẫy, có thể là kho báu","route",{chance:50},{gold:11000,items:[["ruongvang",1]]}),
  C("Đi theo dấu chân ướt","Đường thật, thưởng vừa","route",{chance:85},{gold:6000,items:[["chiakhoa",3]]}),
  C("Đánh dấu đường bằng chỉ đỏ","Chậm, không lạc, thưởng chắc","risk",{chance:95},{gold:4000,items:[["linhqua",5]]})]),
A("phonglangdo","⛵","Phong Lăng Độ","phong-lang-do.html",25,"Thủy chiến bảo vệ thuyền qua 5 đợt địch; thuyền chìm là thua dù giết hết địch.","Thưởng thủy chiến · Linh Chi","Lão thuyền trưởng một mắt",
 "Lão thuyền trưởng nhổ nước bọt xuống sông: \"Qua Phong Lăng Độ, hoặc nộp tiền, hoặc nộp mạng. Hôm nay lão chở chưởng môn, xem thủy tặc chọn cái nào.\"",
 "Mũi tên lửa bay như mưa sao. Thuyền trưởng hét: \"Giữ lái! Ai nhảy xuống nước là chết trước!\" Đợt địch thứ ba đang áp sát mạn trái.",
 "Thuyền cập bến, thân thuyền đầy vết tên mà vẫn nổi. Lão thuyền trưởng cười khà: \"Thuyền này chưa chìm được đâu, nó nợ lão ba mạng rồi.\"",
 [C("Đứng mũi thuyền chặn địch","Bảo vệ thuyền, thưởng cao","protect",{chance:60},{gold:11000,items:[["linhchi",2]]}),
  C("Mang đệ tử Phòng thủ giữ mạn thuyền","Đội hình có vai Phòng thủ thì trọn thưởng","team",{role:"tank"},{gold:8000,items:[["stone",7]]}),
  C("Tăng tốc vượt qua vòng vây","Nhanh, thuyền dễ thủng","risk",{chance:70},{gold:7000,items:[["gaquay",2]]})]),
A("cuuchau","🏯","Loạn Chiến Cửu Châu","cuu-chau.html",30,"Chiếm 9 châu giữ thuế mỗi ngày; châu giàu bị đánh nhiều, châu nghèo yên ổn.","Thuế châu · chiến công mùa","Quan ghi chép triều đình họ Tống",
 "Quan họ Tống mở bản đồ Cửu Châu, chín châu chín màu: \"Triều đình không giữ nổi nữa. Ai giữ được châu nào, thuế châu đó là của người đó. Chưởng môn chọn châu nào trước?\"",
 "Cờ của bang địch đã cắm trên cổng châu. Dân trong châu đóng cửa im lặng, chờ xem chủ mới là ai.",
 "Thuế châu đầu tiên nộp về, sổ sách rõ ràng từng đồng. Quan họ Tống đóng dấu: \"Từ nay châu này có chủ.\"",
 [C("Đánh châu giàu nhất","Thuế cao, địch mạnh","risk",{chance:55},{gold:16000,items:[["ruongvang",1]]}),
  C("Chiếm châu nghèo yên ổn trước","Thuế ít, giữ chắc","risk",{chance:90},{gold:7000,items:[["chest",3]]}),
  C("Liên minh với bang lân cận","Chia thuế, ít đánh nhau","risk",{chance:80},{gold:9000,items:[["bitich",1]]})]),
A("bangchien","⚔️","Bang Chiến","bang-hoi.html#bangchien",15,"Mùa tuần ghép bang địch theo lực chiến; trận của bạn quyết định điểm cả bang.","Điểm bang · rương bang","Bang chủ tiền nhiệm để lại di thư",
 "Di thư của bang chủ tiền nhiệm chỉ có một dòng: \"Bang này không sợ thua, chỉ sợ không ai dám đứng trận đầu.\" Cả bang đang nhìn chưởng môn.",
 "Trống trận vang lên. Bang địch xếp hàng ngang, cờ bay rợp trời. Trận đầu tiên, không ai muốn là người ngã xuống trước.",
 "Cờ bang vẫn bay trên cổng. Anh em trong bang nâng chén, không ai nhắc đến người đã ngã ở trận đầu nữa — vì họ đã đứng dậy.",
 [C("Đứng trận đầu tiên","Khí thế cả bang tăng","risk",{chance:65},{gold:9000,items:[["boiduong",6]]}),
  C("Để anh em đánh trước, mình chốt hạ","Chắc ăn, ít vinh quang","risk",{chance:85},{gold:6000,items:[["linhdan",5]]}),
  C("Mang đệ tử Hỗ trợ giữ đội hình","Đội hình có vai Hỗ trợ thì trọn thưởng","team",{role:"heal"},{gold:7500,items:[["hp1",5]]})]),
A("congthanh","🏰","Công Thành Chiến","cong-thanh.html",30,"Phá cổng → chiếm tháp/kho → hạ soái kỳ, ba giai đoạn nối tiếp, giữ thành nhận thuế.","Thuế thành mỗi ngày","Tướng giữ thành đầu hàng năm xưa",
 "Lão tướng từng giữ thành này ba mươi năm, nay ngồi bán trà trước cổng: \"Thành này phá cổng thì dễ, giữ lòng dân mới khó. Chưởng môn công thành vì thuế, hay vì danh?\"",
 "Cổng thành cháy, tháp canh đổi cờ, soái kỳ trên lầu cao vẫn phấp phới. Chỉ còn một lá cờ nữa là thành đổi chủ.",
 "Thuế thành đầu tiên thu về, lão tướng bán trà được miễn thuế quán. Lão cười: \"Chủ mới cũng biết điều đấy.\"",
 [C("Phá cổng chính diện","Nhanh, thương vong cao","risk",{chance:60},{gold:15000,items:[["stone",10]]}),
  C("Chiếm kho lương trước, vây thành","Chậm, chắc thắng","risk",{chance:85},{gold:9000,items:[["gaquay",3]]}),
  C("Thương lượng với tướng giữ thành","Giải đố: nói đúng điều hắn muốn","quiz",{q:"Tướng giữ thành già nhất sợ điều gì nhất?",opts:["Mất danh tiết","Mất tiền","Mất thành"],correct:0},{gold:10000,items:[["ruouquy",2]]})]),
A("tongkim","🚩","Đại Chiến Tống Kim","tong-kim.html",20,"Chính vs Tà tranh 5 cứ điểm, Nguyên Soái xuất hiện giữa trận; quân hàm lên theo chiến công.","Chiến công · quân hàm Nguyên Soái","Lính trinh sát trẻ tuổi họ Dương",
 "Lính trinh sát họ Dương chạy về, áo đầy máu không phải của mình: \"Quân Kim đã qua sông! Năm cứ điểm, mất ba là thua cả trận. Chưởng môn giữ cứ điểm nào?\"",
 "Khói lửa che mặt trời. Tiếng tù và của Nguyên Soái vang lên giữa trận — ai hạ được hắn, trận này đổi chiều.",
 "Cờ Tống lại bay trên năm cứ điểm. Lính họ Dương ghi chiến công vào sổ, tay vẫn run: \"Tên chưởng môn ở trang đầu.\"",
 [C("Giữ cứ điểm giữa, nơi địch mạnh nhất","Chiến công cao nhất","protect",{chance:55},{gold:13000,items:[["tinhhoa",2]]}),
  C("Truy đuổi Nguyên Soái địch","Mạo hiểm, thưởng lớn","risk",{chance:50},{gold:16000,items:[["ruongbaovat",1]]}),
  C("Giữ cứ điểm hậu phương","Ít chiến công, chắc chắn","protect",{chance:92},{gold:6000,items:[["linhdan",6]]})]),
A("loidai","⚔️","Luận Kiếm · Lôi Đài","loi-dai.html",10,"Đấu đội hình tranh hạng; thắng người hạng cao hơn được nhiều điểm, thua mất điểm.","Điểm xếp hạng · mảnh đệ tử","Người giữ lôi đài, cựu vô địch",
 "Cựu vô địch giữ lôi đài đã mười năm, không ai biết tên thật. Hắn chỉ nói một câu với người mới: \"Lên đài thì đừng nhìn khán giả, nhìn chân đối thủ.\"",
 "Đối thủ ra đòn giả hai lần, lần thứ ba mới là thật. Khán giả nín thở. Chân hắn vừa nhích…",
 "Tên chưởng môn được khắc lên bảng gỗ lôi đài. Cựu vô địch gật đầu, lần đầu tiên trong mười năm.",
 [C("Thách đấu người hạng cao hơn","Điểm nhiều, dễ thua","risk",{chance:55},{gold:8000,shards:5}),
  C("Đấu chắc với người cùng hạng","Điểm vừa, ổn định","risk",{chance:80},{gold:5000,shards:3}),
  C("Mang đệ tử Khống chế khóa đối thủ","Đội hình có vai Khống chế thì trọn thưởng","team",{role:"ctrl"},{gold:6500,items:[["boiduong",4]]})]),
A("phoban","🏔️","Hắc Mộc Nhai · Boss Thế Giới","pho-ban.html",15,"Boss Hắc Phong Lão Quái, thưởng theo sát thương tích lũy, càng đánh lâu càng nguy hiểm.","Thưởng theo sát thương · rương bảo vật","Người sống sót duy nhất của đoàn trước",
 "Người sống sót kể, giọng khản đặc: \"Hắc Phong Lão Quái không đuổi theo ai. Hắn đứng yên, và người ta tự đi vào chỗ chết vì muốn giết hắn.\"",
 "Gió trên Hắc Mộc Nhai thổi ngược. Lão Quái mở mắt, cả sườn núi im bặt. Sát thương của mọi người đang cộng dồn trên người hắn.",
 "Lão Quái ngã xuống, gió lại thổi xuôi. Người sống sót khóc: \"Đoàn của ta… cuối cùng cũng có người trả thù.\"",
 [C("Dồn sát thương không né","Mốc thưởng cao, dễ ngã","risk",{chance:55},{gold:12000,items:[["ruongbaovat",1]]}),
  C("Đánh cầm chừng giữ mạng","Mốc vừa, chắc chắn","risk",{chance:88},{gold:6500,items:[["linhchi",1]]}),
  C("Mang đệ tử hệ Hỏa đốt boss","Đội hình có hệ Hỏa (Cái Bang/Thiên Nhẫn/Minh Giáo) thì trọn thưởng","team",{he:"Hỏa"},{gold:8500,items:[["tinhhoa",1]]})]),
A("thap","🗼","Đoạt Đỉnh Công Phá · Tháp","thap-cong-pha.html",15,"Leo tháp từng tầng, mỗi tầng một luật riêng: cấm hồi máu, giới hạn lượt, quái kháng hệ.","Thưởng tầng tháp · đá cường hóa","Người gác tháp không có bóng",
 "Người gác tháp đứng dưới nắng mà không có bóng. Hắn nói: \"Tháp này mỗi tầng một luật. Lên được bao nhiêu là do ngươi, xuống được hay không… cũng do ngươi.\"",
 "Cửa tầng này khắc luật mới bằng chữ đỏ. Quái trong tầng đã chờ sẵn, chúng biết luật rõ hơn chưởng môn.",
 "Chuông tháp vang một tiếng cho tầng vừa qua. Người gác tháp vẫn không có bóng, nhưng hắn đang cười.",
 [C("Leo nhanh bỏ qua kho báu tầng","Lên tầng cao, ít thưởng phụ","time",{chance:65},{gold:9000,items:[["stone",8]]}),
  C("Quét sạch từng tầng","Chậm, thưởng đầy đủ","risk",{chance:88},{gold:7000,items:[["chest",3]]}),
  C("Đọc luật tầng rồi mới vào","Giải đố luật tháp","quiz",{q:"Tầng cấm hồi máu, cách sống sót tốt nhất là?",opts:["Đánh nhanh kết thúc sớm","Đứng yên chờ","Bỏ chạy"],correct:0},{gold:7500,items:[["book",2]]})]),
A("vantieu","🛒","Vận Tiêu","van-tieu.html",10,"Hộ tống xe tiêu 3 tuyến, cướp đường chặn đánh; giữ hàng nguyên vẹn thưởng cao hơn.","Bạc lớn · gà quay cho anh em","Tổng tiêu đầu râu bạc",
 "Tổng tiêu đầu vuốt râu: \"Tiêu cục ta ba đời không mất hàng. Chuyến này hàng quý, đường xấu, cướp đông. Chưởng môn dám đi cùng không?\"",
 "Xe tiêu vừa vào hẻm núi, đá lăn xuống chặn đường sau. Cướp đường đứng trên vách đá, cười: \"Để hàng lại, người đi.\"",
 "Xe tiêu vào thành, niêm phong còn nguyên. Tổng tiêu đầu mở rượu: \"Ba đời không mất hàng, đời thứ tư cũng vậy.\"",
 [C("Đi tuyến núi ngắn","Nhanh, nhiều cướp","route",{chance:60},{gold:12000,items:[["gaquay",2]]}),
  C("Đi tuyến vòng ven sông","Xa, ít cướp","route",{chance:88},{gold:7000,items:[["banhbao",4]]}),
  C("Thuê thêm tiêu sư hộ tống","Trả bạc thuê người, chắc ăn","bid",{cost:3000,chance:92},{gold:10000,items:[["ruouquy",1]]})]),
A("dietma","👹","Diệt Ma","hoat-dong.html",5,"Truy đuổi ma đầu qua 3 ải đã qua; ma chạy nhanh, đuổi kịp trong thời gian mới trọn thưởng.","Bạc · Linh Đan","Đạo sĩ trừ ma họ Trương",
 "Đạo sĩ họ Trương dán lá bùa lên trán, nói nhanh: \"Ma đầu chạy qua ba ải, mỗi ải nó để lại một cái bóng. Đuổi theo bóng thật, đừng đuổi bóng giả.\"",
 "Ba cái bóng ma chạy ba hướng. Một bóng không có tiếng bước chân. Đạo sĩ hét: \"Cái không tiếng là thật!\"",
 "Bùa cháy thành tro xanh. Đạo sĩ họ Trương thu kiếm: \"Ma hết, nhưng người sinh ra ma thì chưa.\"",
 [C("Đuổi theo bóng không tiếng","Đúng ma thật, thưởng trọn","risk",{chance:75},{gold:8000,items:[["linhdan",5]]}),
  C("Chia đội đuổi cả ba bóng","Chắc bắt được, thưởng chia nhỏ","risk",{chance:92},{gold:5000,items:[["linhdan",3]]}),
  C("Bày trận chờ ma quay lại","Ma có thể không quay lại","time",{chance:55},{gold:10000,items:[["bitich",1]]})]),
A("kiemmo","🗡️","Cấm Địa · Kiếm Mộ","hoat-dong.html",5,"Bái tế kiếm mộ 3 ngày, mỗi ngày một lựa chọn; đủ 3 ngày bảo vật xuất thế.","Bảo vật kiếm mộ · bí kíp","Người giữ mộ kiếm, bà lão mù",
 "Bà lão giữ mộ kiếm sờ từng bia mộ như sờ mặt người quen: \"Kiếm chôn ở đây đều là kiếm của người chết trận. Bái đủ ba ngày, kiếm sẽ chọn người.\"",
 "Gió thổi qua rừng kiếm cắm trên mộ, tiếng ngân như chuông. Một thanh kiếm rung nhẹ khi chưởng môn đi qua.",
 "Ngày thứ ba, đất mộ nứt ra, bảo vật xuất thế. Bà lão mù cười: \"Nó chọn ngươi rồi. Đừng để nó phải về đây lần nữa.\"",
 [C("Bái tế thành tâm","Chậm, chắc duyên","risk",{chance:90},{gold:5000,items:[["kiemy",1]]}),
  C("Nghe tiếng kiếm ngân tìm bảo vật","Giải đố: kiếm ngân mấy tiếng?","quiz",{q:"Kiếm mộ ngân lên khi gặp người có duyên. Tiếng ngân giống gì nhất?",opts:["Tiếng chuông chùa","Tiếng trống trận","Tiếng sáo"],correct:0},{gold:6000,items:[["book",2]]}),
  C("Đào thử một mộ kiếm vô danh","Mạo hiểm, có thể phạm cấm","risk",{chance:45},{gold:12000,items:[["ruongbaovat",1]]})]),
A("kyduyen","🍀","Kỳ Duyên","nhiem-vu.html",5,"Việc kỳ duyên ngẫu nhiên mỗi ngày: giúp người, nhặt bảo vật, gặp cao nhân — lựa chọn đổi thưởng.","Thưởng kỳ duyên theo hạng","Ông lão bán tranh bên đường",
 "Ông lão bán tranh không bán tranh, chỉ tặng: \"Bức này vẽ chưởng môn ngày mai. Muốn xem không? Xem rồi thì không đổi được nữa đâu.\"",
 "Trong tranh, chưởng môn đang đứng trước một ngã ba. Ngoài đời, ngã ba thật vừa hiện ra trước mặt, giống hệt trong tranh.",
 "Ông lão thu tranh lại, bức tranh đã khác: người trong tranh đang cười. \"Kỳ duyên là vậy,\" lão nói, \"chọn rồi mới biết đúng sai.\"",
 [C("Xem bức tranh ngày mai","Biết trước, mất bất ngờ","risk",{chance:80},{gold:6000,items:[["nguyenkhi",1]]}),
  C("Không xem, tự đi đường mình","Bất ngờ, thưởng ngẫu nhiên cao","risk",{chance:60},{gold:9000,items:[["chest",2]]}),
  C("Mua hết tranh của ông lão","Trả bạc, nhận duyên lành","bid",{cost:2500,chance:90},{gold:8000,items:[["linhqua",6]]})]),
A("baisu","🙏","Bái Sư · Thăm Cao Thủ","nhiem-vu.html",5,"Thăm bái cao thủ tích thân mật; mỗi cao thủ một tính nết, tặng đúng quà mới được chỉ dạy.","Chỉ dạy võ học · mảnh đệ tử","Cao thủ ẩn cư trên núi",
 "Cao thủ ẩn cư không nhận đệ tử, chỉ nhận trà ngon và câu hỏi hay. \"Hỏi ta một câu,\" ông nói, \"hỏi hay thì ta dạy một chiêu.\"",
 "Ấm trà sôi, cao thủ nhìn chưởng môn qua làn khói: \"Câu hỏi của ngươi, nghĩ kỹ chưa?\"",
 "Một chiêu được truyền, không sách vở nào ghi. Cao thủ tiễn khách: \"Lần sau mang trà khác.\"",
 [C("Hỏi về kiếm pháp","Được chỉ dạy tấn công","risk",{chance:80},{gold:4000,shards:4}),
  C("Hỏi về nội công","Được chỉ dạy bền bỉ","risk",{chance:80},{gold:4000,items:[["nguyenkhi",2]]}),
  C("Tặng rượu quý thay câu hỏi","Trả bạc mua rượu, thân mật tăng","bid",{cost:2000,chance:92},{gold:5000,items:[["boiduong",5]]})]),
A("sukien","🎉","Sự Kiện · Lễ Hội","su-kien.html",5,"Sự kiện theo ngày lễ: đoán đèn, đấu giá ngược vật phẩm lễ, sinh tồn theo đợt pháo hoa.","Quà lễ hội riêng theo ngày","Cô chủ tiệm đèn lồng",
 "Cô chủ tiệm đèn lồng treo chiếc đèn lớn nhất phố: \"Đèn này không bán, chỉ tặng người đoán đúng câu đố viết trên đèn. Cả phố đoán ba ngày chưa ai đúng.\"",
 "Pháo hoa nổ trên trời, câu đố trên đèn hiện ra giữa ánh sáng. Đám đông xôn xao, mọi người đều nhìn chưởng môn.",
 "Đèn lồng được thắp sáng, cả phố vỗ tay. Cô chủ tiệm cười: \"Năm sau đèn sẽ khó hơn.\"",
 [C("Đoán câu đố trên đèn","Giải đố lễ hội","quiz",{q:"\"Có miệng không nói, có tai không nghe, là cái gì?\" (đồ dùng trong bếp)",opts:["Cái nồi","Cái ấm","Cái chảo"],correct:1},{gold:7000,items:[["gaquay",2]]}),
  C("Đấu giá ngược chiếc đèn phụ","Trả giá thấp dễ trượt","bid",{cost:3000,chance:60},{gold:10000,items:[["ruongvang",1]]}),
  C("Tham gia sinh tồn pháo hoa","Đứng vững qua các đợt pháo","survive",{chance:70},{gold:8000,items:[["banhbao",5]]})]),
A("online","🌐","Online Người Thật","online.html",1,"Thành chính 32 người thật/phòng, chat/PK/chợ/bang người thật; cốt truyện do người chơi viết tiếp.","Chợ/PK/bang người thật","Người chơi thật đầu tiên bạn gặp",
 "Thành chính đông người thật: có người rao bán, người thách đấu, người đứng ngắm trời. Giang hồ này không còn là của riêng chưởng môn nữa.",
 "Một người chơi thật chạy ngang, dừng lại chào một câu rồi biến mất vào đám đông. Mỗi người ở đây đều có câu chuyện riêng.",
 "Đêm xuống, thành chính vẫn sáng đèn vì còn người thật chưa ngủ. Mai quay lại, giang hồ vẫn tiếp diễn.",
 [C("Chào hỏi người chơi thật","Kết bạn, mở đầu duyên giang hồ","risk",{chance:90},{gold:3000,items:[["banhbao",2]]}),
  C("Ra chợ người thật xem giá","Học giá thị trường thật","risk",{chance:85},{gold:4000,items:[["chest",1]]}),
  C("Thách đấu PK người thật","Thắng thua đều có bài học","risk",{chance:55},{gold:9000,items:[["linhdan",4]]})]),
];

export const ACT = Object.fromEntries(ACTS.map((a) => [a.id, a]));
const dayKey = () => new Date().toISOString().slice(0, 10);
export function actStoryState(S = load()) {
  S.actStory ||= { day: "", done: {}, total: 0 };
  if (S.actStory.day !== dayKey()) { S.actStory.day = dayKey(); S.actStory.done = {}; }
  return S.actStory;
}
const esc = (t) => String(t).replace(/</g, "&lt;");
function teamHas(S, need) {
  const ids = (S.team || []).filter((x) => x && x !== "leader" && HERO[x]);
  if (need.role) return ids.some((id) => HERO[id].role === need.role);
  if (need.he) return ids.some((id) => SECT[HERO[id].sect]?.he === need.he);
  if (need.sect) return ids.some((id) => HERO[id].sect === need.sect);
  return true;
}
const TYPE_TXT = { quiz:"🧩 Giải đố", risk:"⚔️ Mạo hiểm", route:"🛤️ Chọn tuyến", protect:"🛡️ Bảo vệ", survive:"🌊 Sinh tồn theo đợt", time:"⏱️ Đua thời gian", team:"👥 Điều kiện đội hình", bid:"🔨 Đấu giá ngược" };


// hộp chọn xếp dọc toàn chiều ngang (nút dài không đè chữ như hàng nút ngang của paper)
function pick(title, html, options) {
  return new Promise((res) => {
    const m = document.createElement("div"); m.className = "mvmodal";
    m.innerHTML = `<div class="paper" style="max-height:88vh;overflow-y:auto"><div class="ptitle">${title}</div>${html}
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px">${options.map((o, i) =>
        `<button class="btn ${o.cls || ""}" data-i="${i}" style="width:100%;height:auto;min-height:44px;padding:10px 12px;font-size:13.5px;line-height:1.35;white-space:normal;display:block;text-align:center">${o.label}</button>`).join("")}</div></div>`;
    m.querySelectorAll("button[data-i]").forEach((b) => b.onclick = () => { m.remove(); res(options[+b.dataset.i].value); });
    (document.querySelector("#app") || document.body).appendChild(m);
  });
}

export async function openActStory(id) {
  const a = ACT[id]; if (!a) return;
  const S = load(), st = actStoryState(S), doneToday = st.done[id] !== undefined;
  const head = `<div style="text-align:left;line-height:1.55;font-size:13.5px">
    <div style="color:#8a5a1a;font-weight:700">${a.icon} ${esc(a.name)} · cấp ${a.req}+</div>
    <div><b>Đặc điểm:</b> ${esc(a.trait)}</div>
    <div><b>Thưởng riêng:</b> ${esc(a.rewardTxt)}</div>
    <div style="margin-top:8px;color:#5a3a10"><b>${esc(a.npc)} kể:</b></div>
    <p style="margin:4px 0">${esc(a.open)}</p>
    ${doneToday ? `<div style="color:#2a7a3a;font-weight:700">Hôm nay đã nhận thưởng cốt truyện này rồi — mai quay lại, hoặc vào chơi hoạt động ngay.</div>` : `<div style="font-weight:700;margin-top:6px">Chưởng môn chọn cách nào?</div>`}
  </div>`;
  if (doneToday) {
    const v = await paper(head + `<p style="text-align:left;line-height:1.55;font-size:13.5px">${esc(a.mid)}</p><p style="text-align:left;line-height:1.55;font-size:13.5px">${esc(a.end)}</p>`,
      [["Vào chơi ngay","gold","go"],["Đóng","red","close"]], "📖 Cốt truyện · " + a.name);
    if (v === "go") location.href = a.href;
    return;
  }
  const v = await pick("📖 Cốt truyện · " + a.name, head,
    [...a.choices.map((c, i) => ({ label: `${TYPE_TXT[c.type] || ""} · <b>${esc(c.label)}</b><br><span style="font-weight:400;font-size:12px">${esc(c.desc)}${c.chance ? ` (thành công ~${c.chance}%)` : ""}${c.cost ? ` (trả ${c.cost.toLocaleString("vi-VN")} bạc)` : ""}</span>`, cls: i === 0 ? "gold" : "", value: String(i) })),
     { label: "Để sau", cls: "red", value: "close" }]);
  if (v === "close") return;
  let c = a.choices[+v];
  if (c.type === "quiz") {
    const qv = await pick("🧩 Giải đố · " + a.name,
      `<div style="text-align:left;line-height:1.55;font-size:14px"><b>${esc(a.npc)} hỏi:</b><p>${esc(c.q)}</p></div>`,
      c.opts.map((o, i) => ({ label: esc(o), cls: i === 0 ? "gold" : "", value: String(i) })));
    const ok = +qv === c.correct;
    return finish(a, c, ok, ok ? "Đáp đúng! " : "Đáp chưa đúng… ");
  }
  if (c.type === "team") {
    const ok = teamHas(S, c);
    return finish(a, c, ok, ok ? "Đội hình đủ điều kiện! " : "Đội hình chưa đủ điều kiện (vào Đội hình xếp lại rồi thử ngày mai, hôm nay vẫn nhận thưởng một phần). ");
  }
  if (c.type === "bid") {
    if ((S.char.gold || 0) < c.cost) { toast(`Không đủ ${c.cost.toLocaleString("vi-VN")} bạc để đấu giá`); return; }
    S.char.gold -= c.cost; save();
  }
  const ok = Math.random() * 100 < (c.chance ?? 80);
  return finish(a, c, ok, ok ? "Thành công! " : "Chưa trọn vẹn… ");
}
async function finish(a, c, ok, prefix) {
  const S = load(), st = actStoryState(S);
  st.done[a.id] = c.label; st.total = (st.total || 0) + 1; save();
  const lvMul = 1 + Math.min(200, S.char.lv || 1) / 25;
  const r = JSON.parse(JSON.stringify(c.reward || {}));
  if (r.gold) r.gold = Math.round(r.gold * lvMul * (ok ? 1 : 0.4));
  if (!ok && r.items) r.items = r.items.slice(0, 1).map(([id, n]) => [id, Math.max(1, Math.ceil(n / 2))]);
  if (!ok) delete r.shards;
  const g = grant(r); save();
  await paper(`<div style="text-align:left;line-height:1.55;font-size:13.5px"><p>${esc(a.mid)}</p><p><b>${esc(prefix)}</b>${esc(a.end)}</p></div>`,
    [["Nhận thưởng","gold","ok"]], "📖 " + a.name + " · Kết");
  await rewardPopup(g.lines, "Thưởng cốt truyện · " + a.name, ok ? "Lựa chọn của chưởng môn đã thành công" : "Chưa trọn vẹn — nhận một phần thưởng, mai thử cách khác");
  const v = await paper(`<div class="center" style="line-height:1.55">Vào chơi <b>${esc(a.name)}</b> ngay để tiếp nối cốt truyện?</div>`,
    [["Vào chơi ngay","gold","go"],["Để sau","red","close"]], a.icon + " " + a.name);
  if (v === "go") location.href = a.href;
}
