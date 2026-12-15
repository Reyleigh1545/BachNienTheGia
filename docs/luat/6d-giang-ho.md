# Mục 6d. Luật: giang hồ

Chuyển nguyên văn từ CLAUDE.md ngày 15/12/2026 (bản d.1.5.114). Mỗi luật một dòng; chi tiết (con số phụ, tên hàm, lý do) tìm tên luật trong `docs/luu-tru/CLAUDE-day-du-2026-12-09.md`. Thêm hay sửa luật của hệ thống này thì sửa ở đây, cùng commit với mã.

**Giang hồ**
- Ai võ từ 80 cũng đi giang hồ được (Lãng khách); danh xưng thay bậc: Hiệp sĩ (võ 120, danh 175), Đại hiệp (võ 150, danh 600), Võ lâm minh chủ chỉ khi giữ ngôi.
- Số phái theo hạt giống (6–9 chính, 2–4 tà, 2–4 trung lập), mỗi phái ở một khu thật. Chỉ nghề Hiệp khách gặp sự kiện nhập phái; nhập phái thì rèn võ nhanh hơn.
- Minh chủ NPC có từ đầu, chưởng môn chính phái bầu khi minh chủ mất hay già; võ 200 thì 5 năm một lần thách đấu minh chủ. Minh chủ và chưởng môn không làm việc vặt.
- Lên chức trong phái 4 năm một lần xét (Hộ pháp, Trưởng lão, tranh chưởng môn). Đại hội anh hùng: đứng đầu thì nổi danh, không thành minh chủ, thưởng theo phái (chính danh vọng, tà bạc mà mất danh, trung sức phái và võ).
- Tiền bằng bạc thật: bổng theo chức nhân sức phái, tự kiếm theo võ và tiếng; chỗ ở trên núi của phái hay nhà trọ, ngủ nhờ, ngoài trời; nơi ở thật `c.away.p`.
- **Giang hồ phần 2:** nhiệm vụ phái rõ việc, nơi, thưởng; Tàng kinh các đổi công phái lấy võ học; khai tông lập phái (võ 150, danh 1.000, 1.000 bạc), xây sơn môn 5 cấp, chiêu mộ, phân đà; minh chủ mở đường Khởi nghĩa; nhân duyên giang hồ; con của người giang hồ có hộp lúc sinh và khoảng tám tuổi.
- **Đệ tử môn phái là người thật** (`world-phai.js`): sổ đệ tử có bậc ngoại môn, nội môn, chân truyền; luyện, lên bậc, về quê, xuất sư, chết già, phản môn hiếm, tử trận khi phái đánh nhau; trưởng lão mới lấy từ chân truyền giỏi nhất; gặp nhà thì thành NPC thật; bốn hộp `wph_*`. **Sổ chỉ lưu chi tiết người nổi bật** (mọi chân truyền, tối đa 40 nội môn mỗi phái, người đã gặp nhà, mầm tốt ngoại môn), còn lại là số đếm theo bậc.
