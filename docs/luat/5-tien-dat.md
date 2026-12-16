# Mục 5. Luật: tiền, đất, kinh doanh

Chuyển nguyên văn từ CLAUDE.md ngày 16/12/2026 (bản d.1.5.139). Mỗi luật một dòng; chi tiết (con số phụ, tên hàm, lý do) tìm tên luật trong `docs/luu-tru/CLAUDE-day-du-2026-12-09.md`. Thêm hay sửa luật của hệ thống này thì sửa ở đây, cùng commit với mã.

- **Tiền sự kiện (d.1.5.110, Tin 57):** `tiền = cỡ × 60 đồng × hệ số`; cỡ 10/30/100/300. Chỉ **việc thể diện và của cải nhà** (tiệc, lễ nhà làm, mang lễ dự dịp lớn, quyên góp và cứu đói việc làng, thiệt hại cháy lũ, thuế phạt theo của, gia nghiệp, góp vốn làm ăn lớn) nhân thang CHI 1·2·4·10·30·100·300 (danh sách `GIU_CHI` ở `ev-d15110a.js` hoặc cờ `the:1`). **Mọi khoản khác một giá cho mọi nhà**, hệ số 1,5 (`FLAT_SK`): đồ chợ, dịch vụ, phí quan, tiền công, tiền thưởng, tiền người khác trả cho mình. Hộp engine (tang, bệnh, thọ, cưới) như cũ. Đo bằng `tools/giatien.js` và `tools/giatien-loc.js`.
- **Tiền trừ thẳng vẫn hiện dòng** (d.1.5.116, Tin 72): engine so công quỹ trước và sau mỗi lựa chọn (`tienAn`, `FXMN` trong `engine.js`); phần đổi không qua `fx` thì tự thêm dòng Công quỹ. **Từ d.1.5.128 không còn chỗ trừ thẳng trong sự kiện** (chủ dự án chọn đổi hết): `fx(c,{quy:±v})` đổi công quỹ nhà chính đúng số, không nhân thưởng kỳ ngộ hay thang bậc (khác `money` lấy theo quỹ của người gặp); 139 chỗ cũ trừ tại chỗ rồi ghi dòng bằng `quyDa` để giữ thứ tự với hàm đọc tiền ở giữa (hôn lễ, cướp, công đường). `tools/check-all.js` bước 7 chặn `S().money-=` mới trong `ev-*.js`; test `tools/test-quy.js`.
- **Lễ với quan, với hoàng tộc** (d.1.5.142, Tin 87): giá theo thân phận người nhận, ít nhất 20 bạc (quan huyện 20 đến 50, thượng quan 30 đến 100, đại thần 60 đến 200, hoàng tộc 80 đến 200); bảng `BN_LE` ở `ev-d15142a.js` là giá sàn, nhà từ Thế gia vẫn theo thể diện nếu cao hơn. Sự kiện mới có lễ với quan thì thêm vào bảng và phải còn một cách không tốn tiền. Lại nhỏ không thuộc bảng.
- **Việc quan:** mỗi khoản lấy số lớn hơn giữa mức theo bậc và bổng người ấy × số tháng theo cỡ (đến 20: 0,5; đến 60: 2; đến 200: 6; trên: 12).
- **Kỳ ngộ:** sàn tiền `mm(4)`, danh vọng 4, danh vọng gia tộc 2; khoản nhận ×3; trí, võ, mị, EQ, thông thạo ×1,5 (làm ở `fx`, áp mọi kỳ ngộ).
- **Cùng tác dụng cùng giá:** chăm thai, chữa bệnh, thầy dạy, mua đề, đột phá không nhân bậc (`mmF`, cờ `phang`); việc rảnh, thói quen không đắt theo mức sống.
- **Gia nhân bắt buộc:** Tứ hợp viện 4, Phủ đệ 12, Trang viên 30 người, 450 đồng/người/tháng.
- **Hết tiền:** mỗi người 30% bỏ một thói tốt tốn tiền; tật xấu không bỏ. Công quỹ âm thì người có tiền riêng góp đỡ. Việc thiện trích khoảng 10% thu nhập tháng.
- **Quỹ chung:** người từ 18 ở nhà chính đi làm góp 30/50/80% (tâm trạng −1/−3/−6); người ở chi góp quỹ chi ít nhất nửa. Chi mới lập có mức sống theo người lập.
- **Quỹ nào trả việc nào:** dự án, nuôi quân, việc cả họ dùng quỹ nhà chính; tiền một người qua `fx` theo quỹ của người ấy.
- **Nợ khi người vay mất:** nợ gia tộc sang gia chủ; nợ riêng sang người thừa kế riêng; người ở chi không ai trả nổi thì hộp `no_chi_cau_cuu` cho gia chủ.
- **Đất:** nhà thường không có ruộng; chi họ không có ruộng riêng; đất phong và ruộng phong về nhà chính. Trang **Đất phong** chỉ khi có đất: đất phong theo tước (40% đã khai), đất mua chỉ khi có quan hay tước (60% giá mẫu cũ); chia cơ sở, ruộng tá điền, đất hoang; khai hoang 40% giá, 12 tháng; tô 30/20/10%.
- **Tá điền** ở nhà chính đi làm thuê, công khoảng 450 đồng/tháng.
- **Cho hoặc lấy đất** qua `G.landDelta`, `G.landLose`; nhà không quan không tước thì đất cho đổi thành tiền (nửa giá mẫu); sự kiện chào mua đất chỉ cho nhà có quan hay tước.
- **Thua đất:** từ Hương thân có từ 3 mẫu thì có thể bị đòi đất, lấn bờ; nhượng hay thua kiện để dấu `oan_dat` với NPC thật, đời sau kẻ ấy có thể trở lại.
- **Dự án gia nghiệp** ở trang Đất phong: cần mẫu đất trống theo cỡ (nghĩa trang 3, nghĩa thục 4, tàng thư 3, chùa 2, kho thóc 1+1, thuyền 1+0,5, gia binh 2+0,1, môn khách 1+0,15, học bổng 1+0,1); có số lượng, phí, giải tán, sổ lãi lỗ; gia binh vượt sức thì triều đình nghi.
- **Kinh doanh:** mở cơ sở cần đúng nghề, thông thạo 50, quản trị 35; quản lý chỉ cần quản trị 50; lãi chủ giỏi bậc cao khoảng 150–250 bạc/tháng; dời nhà trả 10% (chạy nạn 25%); hai người cùng nghề thì nghề ấy kém hấp dẫn cho người thứ ba.
- **Môn khách mách nước** mỗi năm tối đa một lần, vốn và lãi theo số môn khách.
- **Thuế nhà** (`G.tax.base`) nhân thuế suất nước đang ở chia 10% (0,6–2,2 lần).
