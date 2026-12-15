# Mục 7. Luật: giao diện

Chuyển nguyên văn từ CLAUDE.md ngày 15/12/2026 (bản d.1.5.114). Mỗi luật một dòng; chi tiết (con số phụ, tên hàm, lý do) tìm tên luật trong `docs/luu-tru/CLAUDE-day-du-2026-12-09.md`. Thêm hay sửa luật của hệ thống này thì sửa ở đây, cùng commit với mã.

- **Giao diện cũ (ui1) là mặc định**; chủ dự án không muốn màu xanh và kiểu hộp ui2. Chỉ thẻ Gia phả giữ kiểu thẻ ui2 (`body.gp2`); ui2 chỉ khi thêm `?ui=new`.
- Hộp sự kiện một cột; dải tiêu đề trên cùng (tên xuống dòng căn giữa, dòng "loại · tháng năm"); băng thẻ người liên quan một hàng, bấm xem thông tin sơ bộ; không bày chỉ số người khác thành chữ.
- Kết quả hiện thanh chỉ số kèm số và đủ mọi dòng cộng trừ.
- Hồ sơ chia trang (Tổng quan, Tính cách và kỹ năng, Tâm tư, Việc và tiền, Gia đình, Việc nhà; trang rỗng ẩn); danh vọng cá nhân ở đầu.
- Gia phả là thẻ chân dung (nam xanh, nữ hồng, người mất xám). Đất phong là ô từng mẫu.
- **Ảnh vẽ thêm (d.1.5.114, Tin 65):** khuôn nu_15 (tóc điểm bạc, chỉ cho người từ 42 tuổi, `NU_GIA42` trong `ava-anh.js`); vẽ lại nam_15 nhà nho (khăn vải, không mũ vuông), nam_15 quan già, nu_14 nữ quan; thân phận hiếm cho nam_13–15, nu_13–15. Nữ quan đội mũ gọn **không cánh** (vẽ cánh thì model ra cánh chẻ, cánh chim). nam_13 chưa có ảnh nhà sư: vẽ ba lần ra mặt trẻ hoặc bị dịch vụ chặn; người ngoài làm sư lấy khuôn khác. Tin 66 thêm ba khuôn đủ bộ: nam_16 (râu quai nón, da rám nắng), nu_16 (tóc tết, tàn nhang, khoảng 28 tuổi), nu_17 (bà cụ tóc bạc trắng, chỉ cho người từ 50 tuổi, `NU_GIA50`). nam_17 (ông béo hói) mới có mặt gốc, chưa vẽ bộ; ba khuôn mới chưa có thân phận hiếm. Tổng 26 khuôn, 727 ảnh.
- **Ảnh đại diện vẽ sẵn** (`ava-anh.js`, `av/<khuôn>/<kiểu>.webp`): một người giữ một khuôn cả đời; kiểu theo tuổi, tâm trạng, trang phục theo nghề và thân phận; nghề y luôn mặc đồ thầy thuốc; phụ nữ từ 28 không mặt trẻ con, dưới 48 không mặt bà cụ; `nam_13` chỉ từ 38 tuổi. Chỉ vẽ thêm khi chủ dự án bảo.
- Thư tay: tin lớn hiện ngay, quan trọng gom 5 năm, thường gom 15 năm, vặt chỉ nhật ký.
- **Ủy quyền theo chính sách** (thẻ "Ủy quyền" trang Gia tộc, `engine-uq.js`): hai nhóm việc (đời thường, con trẻ, nghề; bệnh, thai sản), mỗi nhóm chọn hỏi gia chủ, người gặp tự quyết theo tính, hay theo nguyên tắc nhà (Tiết kiệm, Giữ tiếng, Thận trọng, Dám liều). Việc đã giao chỉ ghi nhật ký; hậu quả lớn vẫn hiện hộp Tin nhà; hộp kết quả sinh vẫn hiện. Luôn hỏi: cốt truyện, kỳ ngộ, cưới, kế vị, chết, công đường, mưu đại sự, lựa chọn được chọn tốn từ 10% công quỹ. Nhóm đời thường chỉ gồm sự kiện ngẫu nhiên, người ở nhà, không gắn nghề quan, lính, giang hồ, y.
- Sử sách có nút xuất và nhập (gộp gia bảo, kết đã đạt).
- Màn mở game và icon ấn đỏ 百年世家; icon gia tộc theo chữ Hán của họ (`data-han.js`).
- **Tháng trôi không làm mất việc đang dở** (d.1.5.111, Tin 58): trang vẽ lại giữ khối gập đang mở (`<details>`, như "Thêm điều mới" gia quy) và vị trí cuộn khung con, theo từng trang, cả khi đổi trang rồi quay lại (`uiSave`, `uiLoad` trong `render`). Hộp và hồ sơ đang mở thì đồng hồ tự dừng. Chức năng mới trên trang phải giữ trạng thái mở bằng biến hoặc `<details>`, không bằng DOM tạm.
- Dòng phiên bản mờ góc phải dưới (`.verlbl`), bản admin thêm `· admin`.
- Cơ ngơi, Gia tộc không tràn: thẻ triều đình, thời thế, hoàng tộc, cướp ngôi gom vào khối gập. Hộp chọn trường hiện tiềm lực trẻ bằng chữ.
