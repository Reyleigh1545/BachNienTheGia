# Mục 6b. Luật: NPC, người quen, làng, trấn, thành

Chuyển nguyên văn từ CLAUDE.md ngày 16/12/2026 (bản d.1.5.139). Mỗi luật một dòng; chi tiết (con số phụ, tên hàm, lý do) tìm tên luật trong `docs/luu-tru/CLAUDE-day-du-2026-12-09.md`. Thêm hay sửa luật của hệ thống này thì sửa ở đây, cùng commit với mã.

**NPC và người quen**
- NPC tạo qua `G.tie.ensure` có nơi ở thật (`n.loc`), chỉ tìm tới nhà khi cùng nơi (trừ người hay đi lại); quan địa phương trong lời kể là người đang ngồi ghế thật (`G.localOfficer`).
- NPC bậc từ 3 có 55% thuộc một danh gia gần đó (đổi họ); NPC lấy từ sổ có tên sẵn phải truyền `noHouse:1`.
- NPC có đời sống theo tuổi: dưới 12 sống với người nuôi, 12–17 học, đủ 18 mới có nghề và nhận việc người lớn; việc hẹn cho NPC chưa đủ 18 tự lùi; NPC có gia đình, con là NPC thật, con kế thừa ơn oán; NPC làm quan nhỏ ngồi ghế trống thật ở tỉnh.
- NPC có người tài vượt 100 (3% mặc định, cao hơn theo bậc, vai); NPC có suy nghĩ, mục tiêu ẩn, quá khứ (`engine-npc.js`).
- Quý nhân, anh em kết nghĩa chỉ ra tay khi nhà gặp khó thật hoặc họ mang ơn, và bản thân họ đang ổn.
- Người quen chỉ xin giúp khi quan hệ từ 40, quen 12 tháng và đang sa sút thật; giúp theo loại khó và nghề nhà, trả ơn đúng loại sau 2–6 năm. Thường dân trở xuống không bị họ khác cầu cạnh. Tranh chấp với họ khác chỉ giao cho người nhà làm buôn.
- **Hảo cảm có tác dụng:** người quen, họ khác từ 40 (từ 70 gấp đôi), đang ổn, cùng nơi, giúp ngay trong việc đang làm (buôn, cơ sở, khoa cử, thăng quan, công đường, bệnh, mai mối, túng thiếu, tranh chấp); kẻ từ −30 cản; mỗi lần giúp quan hệ −3, 12 tháng mới nhờ lại.
- **Đối thủ** (d.1.5.134, chủ dự án chọn 15/12): người quen chỉ thành đối thủ khi oán tích đủ 30 (`G.tie.oan`) hay sự kiện đặt thẳng; tăng giảm quan hệ không tự biến ai thành đối thủ.
- Dòng "Quan hệ với …" tự thêm khi đổi quan hệ họ khác mà sự kiện chưa ghi.
- Việc dài truyền lại khi người giữ mất (con lớn → cháu → vợ chồng → con nhỏ khi đủ 18); **mọi việc hẹn từ 13 tháng trở lên đều tính là việc dài** (dấu `dai` lúc hẹn, d.1.5.102), hẹn ngắn hơn thì mất theo người; kỳ vật hiện bậc x/9, hụt thì cộng tâm huyết. Việc hẹn kiểm lại `job` khi tới hạn, và **kiểm lại điều kiện `c` của sự kiện** (d.1.5.116, Tin 70: chuyện tình hẹn bước sau vẫn ra cho người đã cưới); không còn đúng thì bỏ. Việc chuyển sang người khác thì lời kể bước sau không coi người nhận là người đã làm bước trước (Vũ Minh Khải nhớ đúng người cứu mình, d.1.5.116). Xưng hô tự chỉnh theo giới, tuổi NPC. Tình địch cùng giới người chơi.
- Chống lặp: kỳ ngộ và sự kiện mở chuỗi mỗi nhà một lần; chủ đề cùng việc cách 30 tháng trên cùng người (`events-theme.js`); `FIXCD` cho việc cố định hay lặp; NPC quá 90 lưu trữ dần.

**Làng, trấn, thành và nơi chốn**
- Sự kiện mới đọc nơi ở (`S.loc.t`, `G.noiO()`): không nhắc thứ nơi đó không có, mỗi nơi có khó khăn, đối tượng hay lựa chọn riêng; ở trấn, thành tự đổi "lý trưởng, dân làng…" thành cách gọi phường.
- Hệ số làng · trấn · thành: sinh hoạt 0,85 · 1 · 1,35; dựng nhà 0,8 · 1 · 1,4; nghề nông 1,15 · 0,8 · 0,5; thợ 0,85 · 1,1 · 1,2; buôn nhỏ 0,75 · 1,1 · 1,35; y, dạy 0,9 · 1 · 1,2.
- Trường theo nơi ở (bảng `TRUONG_NOI`); nhà ở nơi thấp gửi con lên trọ học (150 hoặc 300 đồng/tháng).
- **Nhãn nghề đúng nghĩa (d.1.5.109, Tin 56):** `tieuphu` là Tiều phu (đốn củi, săn), không phải tiểu thương; `tieu` là Tiêu sư (áp tải), không tự buôn; Tiểu nhị không ra khơi, không làm ruộng. Sự kiện không khóa nghề thì lời kể không được mặc định nghề (bán nông sản, khách quen của nhà): rẽ lời theo nghề nhà hoặc thêm điều kiện. Rà nhãn phải đọc lời kể, không chỉ đọc nhãn.
- Chuyện đời thường chỉ có ở quê (rắn cắn bờ ruộng, được mùa, nắng hạn, trâu lồng, chăn trâu, thổ phỉ qua làng…) thêm vào danh sách `khongThanh`; danh sách lựa chọn ngẫu nhiên có ruộng, trâu thì bọc `window.BN_QUE([...])` để bỏ khi ở thành (d.1.5.112).
- Sự kiện đúng địa hình (`BN_DIA`): biển, cát, tuyết, núi rừng, sông, vương phủ chỉ ở nơi có; chuyện ruộng, việc làng không ra khi ở thành.
- **Sự kiện cũ theo làng, trấn, thành** (d.1.5.119, Tin 42 mục 3): đo bằng `tools/do-lang-thanh.js` (gọi lời kể và lựa chọn mọi sự kiện ngẫu nhiên ở ba nơi). Chuyện không thể có ở thành thì thêm `khongThanh`; còn lại đổi lời bằng cụm trong `DOI` của `ev-d1547c.js` (khóa dài xét trước); chuyện quân doanh, nha môn, quê cũ của người khác nhắc làng là đúng. Còn ở thành 5 sự kiện cố ý, ở trấn 15 sự kiện ruộng đồng ven trấn.
- **Ở thành** (d.1.5.116, Tin 72): Lời thách thức không thi cày, gánh nặng; người làm quan chỉ bị thách đối câu đối. Lũ lụt, châu chấu, đại hạn ở thành nói phố phường, ruộng ngoại thành, không thóc giống.
- Chín chuyện hay gặp có cách xử riêng theo nơi; ở làng xóm giềng góp đỡ khi khó (5 năm một lần); ở thành dễ bị rủ vào sòng.
- **Chuyện từng thành** theo khuôn Thiên Kinh: ba mạch bốn bước có người thật, chuyện ẩn mở bằng manh mối từ hai mạch, chạm vào hệ thống thật; chỉ xảy ra khi nhà ở thành đó.
