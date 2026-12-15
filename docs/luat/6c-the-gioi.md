# Mục 6c. Luật: bản đồ, nước, chiến tranh, kinh tế thế giới

Chuyển nguyên văn từ CLAUDE.md ngày 15/12/2026 (bản d.1.5.114). Mỗi luật một dòng; chi tiết (con số phụ, tên hàm, lý do) tìm tên luật trong `docs/luu-tru/CLAUDE-day-du-2026-12-09.md`. Thêm hay sửa luật của hệ thống này thì sửa ở đây, cùng commit với mã.

**Bản đồ, nước, chiến tranh**
- Bản đồ 62 khu, chín nước (Đại Nguyễn ở giữa, tám tiểu quốc xưng vương, tên đổi theo thế giới); một khối đất liền, chỉ chiếm khu giáp ranh, mỗi nước còn liền một khối, kinh đô không mất, mỗi nước ít nhất ba khu.
- Tiểu quốc đủ chín phẩm, ít ghế theo số khu; người ở nước nào làm quan nước đó; lời kể đổi đúng mức vương (`BN_LOI`); 96 chuyện chỉ của Đại Nguyễn không xảy ra ở tiểu quốc; mỗi nước hai chuyện riêng `vqn_*`; vương triều tiểu quốc là người thật.
- Chiến tranh có nguyên nhân (thiên tai biên, mùa thu kỵ binh, triều rối, thù cũ, lý do kinh tế); vừa hòa thì 5 năm không đánh lại; căng thẳng nổ thành xung đột biên giới (biên giới giữ) hoặc tuyên chiến (phải có đất đổi chủ, mỗi bên tối đa hai khu); nước thừa đất yếu đi, nước mất đất mạnh thêm.
- Đất đổi chủ: ghế quan theo nước mới; quê bị cắt thì nhà chọn ra hàng, ở lại làm dân, hay bỏ chạy.
- Dời nhà theo đường: cả nhà 600 dặm/tháng, biển 900, địa hình khó chậm 25%, đông bắc chậm thêm; đang đi thì không làm ra tiền, khoảng 38%/tháng gặp trở ngại; sang nước khác phải từ chức và xin giấy thông hành.
- **Bản đồ vẽ mực** ở trang Thế giới (cột trái luôn bảng màu giấy sáng, kể cả máy để chế độ tối; lúc kéo, phóng chỉ dịch lớp ảnh, nét, nhãn, ô ảnh tính lại khi buông tay; nút DOM bản đồ giữ lại giữa các lần vẽ trang, viền khu và lộ trình điền riêng): phóng, kéo, thu nhỏ thấy cả bản đồ; cột thông tin bên trái (chỗ chọn rồi khu, thế lực, vương triều); vòng đỏ chỗ đang chọn; ký hiệu điểm bấm 26 điểm ảnh; nhãn chồng thì ẩn nhãn kém quan trọng.
- **Chỉ hiện điều đã biết:** mức biết 0–3 cho dân, kho, binh theo thân phận và nơi người nhà đang ở; tin trễ theo đường (dân 450 dặm/tháng, quan văn 1.500, quan võ 1.200); giá, thế lực, vương triều tiểu quốc cũng chỉ hiện khi đã biết.
- Số liệu làng, trấn, thành sinh từ kinh tế khu; thành có quân, kho, ngân khố, tường, cổng, sĩ khí, quan; người đứng đầu theo hạng nơi (làng trưởng làng, trấn Tri huyện, thành quan văn địa phương cao nhất) là NPC thật.
- Kinh đô giàu nhất nhờ tào vận (đoàn thuyền xe thật, có thể bị cướp hay cắt đường), Thái thương và kho bạc triều đình.
- **Quân trên bản đồ:** doanh trại ở khu kinh và khu biên; chiến dịch là đạo quân thật đi trên đường, có chủ tướng là người giữ ghế võ cao nhất, dã chiến, vây thành, hao lương và người thật; chủ tướng NPC thắng thì lên võ, thua có thể chết hay bị thương. Người nhà quan võ theo đạo quân chọn vai (tiên phong, lo lương, hậu quân, theo hàng; chủ tướng chọn cách hành quân). Bản đồ hiện đạo quân theo tin đã tới tay.
- **Đoàn người có lộ trình** (`world-lo.js`): thương đoàn, quan đi nhậm, sứ đoàn, toán cướp, đệ tử phái, tào vận; đi vào khu nhà thì gặp hộp, mỗi đoàn một lần, cả nhà cách 6 tháng; toán cướp có thể bị chặn theo trật tự khu.
- **Thế lực trên bản đồ** (sơn tặc, cướp biển, bang hội, hội giáo, môn phái…): đóng ở khu đúng địa hình, có người đứng đầu và ba người dưới là người thật; quan hệ với nhà −100 đến 100 (từ 30 không bị gây sự, từ 60 che chở); tự tìm tới nhà cách 18 tháng; phe võ tìm so tài chỉ với người theo đường võ (quân ngũ, hiệp khách, tiêu sư, nha dịch, thợ săn, hay đang luyện võ), không với quan văn, 8 năm một lần (d.1.5.112). Gia nhập sơn trại, hội giáo, danh môn chỉ khi thế lực có ở khu và quan hệ từ 30.

**Kinh tế thế giới** (`engine-tg.js`)
- Mỗi khu có dân, đất có hạn, mùa màng, kho, của cải, trật tự, lòng dân; đói sinh lưu dân, cướp, dịch (lây khu kề); mỗi nước có quốc khố, kho lương, quân, thuế theo tính vua; chiến tranh tốn bạc lương, cạn thì bãi binh; ổ cướp lớn lên từ trật tự kém và lưu dân.
- Nhà người chơi chịu giá lúa theo kho khu, thu nhập theo độ thịnh, thuế theo nước; gặp hộp góp tay khi khu đói, dịch, thủy lợi kém, giặc đói. Người chơi chỉ thấy lời tả, không bảng số.
- Quan địa phương giỏi tăng trật tự, thủy lợi; tham làm ngược lại.
