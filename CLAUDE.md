# Bách Niên Thế Gia · CLAUDE.md

**Đọc hết file này trước khi làm bất cứ việc gì, rồi đọc tệp luật trong `docs/luat/` của mọi hệ thống sắp đụng tới.** File này cùng `docs/luat/` là nguồn sự thật về luật đã chốt. Mâu thuẫn với lời chủ dự án trong phiên → theo chủ dự án rồi sửa đúng tệp trong cùng commit.

**Luật game theo hệ thống** (`docs/luat/`, chuyển nguyên văn từ mục 3 đến 8 cũ ngày 16/12/2026; chữ "mục 3", "mục 6"… ở chỗ khác trỏ tới các tệp này). Mỗi luật một dòng; cần chi tiết (con số phụ, tên hàm, lý do) thì tìm tên luật trong `docs/luu-tru/CLAUDE-day-du-2026-12-09.md`.
- `3-gia-toc.md`: khởi đầu, chỉ số, tuổi, bệnh, hôn nhân, sinh con, gia quy, chi họ, nghề, học tập.
- `4-quan-truong.md`: khoa cử, ghế quan, khảo công, đề bạt, phe, Đại Minh luật, bổng, quan võ, đời lính, tước.
- `5-tien-dat.md`: tiền sự kiện, quỹ, nợ, đất, gia nghiệp, kinh doanh, thuế nhà.
- `6a-trieu-dinh.md` (triều đình, hoàng tộc, họ Phạm) · `6b-npc-noi-chon.md` (NPC, người quen, làng, trấn, thành) · `6c-the-gioi.md` (bản đồ, nước, chiến tranh, hòa ước, liên minh, tù binh, gián điệp, thủy chiến, cát cứ, quân, đoàn người, thế lực, kinh tế thế giới) · `6d-giang-ho.md` · `6e-cot-truyen.md` (cốt truyện, điều nhịp, chống lặp, lên ngôi, kết, gia bảo).
- `7-giao-dien.md`: hộp sự kiện, hồ sơ, gia phả, ảnh đại diện, thư tay, ủy quyền, giữ trạng thái trang, tự lưu, dừng thời gian, câu kể cho mỗi kết quả.
- `8-boi-canh.md`: bối cảnh, xưng hô, câu chữ. **Đọc trước khi viết lời kể,** cùng luật câu kể ở `7-giao-dien.md`.

**Tài liệu khác** (tách ngày 9/12/2026, Tin 45):
- `docs/CAU-TRUC.md`: bảng tệp, gói, công cụ. Thêm tệp thì ghi ở đó.
- `docs/VIEC-DANG-LAM.md`: việc đang làm, việc mở, kế hoạch, bảng **đã chơi tay hay chưa**, lịch sử nhánh.
- `y-kien-chu-du-an.md`: nguyên văn mọi lời chủ dự án kèm kết quả kiểm.
- `docs/KE-HOACH-BA-GIAI-DOAN.md`: kế hoạch chi tiết ba giai đoạn gia tộc, giàu nghèo, thể diện (Tin 58, 59). **Chưa làm, hoãn tới khi game ổn định**; khi làm thì chỉ ở admin trước.

**Phiên bản:** `v7.0.0-d.1.5.140` (nhãn `.verlbl` trong `index.html`). Khi nâng chỉ đổi phần sau `d.`; `7.x.x` chỉ đổi khi chủ dự án bảo. Nhánh nào đã push, đã gộp `main` thì ghi ở `docs/VIEC-DANG-LAM.md` mục Lịch sử nhánh, không ghi ở đây.

**Kiểm tự động:** mỗi PR vào `main` chạy `node tools/check-all.js --nhanh` (`.github/workflows/check-all.yml`). Bản đầy đủ (kqthat, troi cần Chrome) vẫn chạy tay trước commit theo quy tắc 9.

---

## 0. Quy tắc làm việc (bắt buộc)

1. Chủ dự án gọi Claude là "mày", Claude xưng "tao". Trả lời tiếng Việt, ngắn, thẳng vào việc.
2. Ưu tiên gameplay trước, cân bằng sau. Ngoại lệ sửa ngay: treo game, kẹt hộp, sai dữ liệu tích lũy, lỗi trong phần sắp làm.
3. Mỗi tin chủ dự án: **chép nguyên văn vào `y-kien-chu-du-an.md` trước** (kể cả ý họ viết ở file khác), đọc kỹ, không bỏ ý nhỏ. Hiểu không chắc thì hỏi.
4. Báo lỗi hay đưa ý: kiểm, ghi kết quả kiểm vào `y-kien-chu-du-an.md`, rồi dừng; chỉ làm khi chủ dự án bảo "làm" (đè ngoại lệ ở quy tắc 2).
5. Làm xong một ý: thành luật một dòng ở tệp đúng hệ thống trong `docs/luat/` (hệ thống mới thì thêm tệp và thêm dòng vào danh sách đầu file này); việc dở ghi `docs/VIEC-DANG-LAM.md`.
6. Không tự đổi luật đã chốt, không "cải tiến" con số hay cơ chế ngoài phạm vi; thấy vấn đề thì nêu và hỏi. Không làm lại thứ ở mục 9.
7. **Một chủ đề, một nhánh, một lần gộp** (Tin 45). Nhánh tên theo số bản. Không push, không merge khi chưa được bảo. **Nhánh chưa chơi tay thì không gộp `main`.**
8. Việc chủ dự án phải chọn thì hỏi bằng **hộp chọn** (AskUserQuestion), mỗi câu tự đủ ý, cách đề nghị đứng đầu; không rải trong tin dài.
9. **Trước mỗi commit chạy `node tools/check-all.js`** (node --check, id trùng, cờ chỉ đặt không đọc, evlint, kqthat và troi cho sự kiện mới); có lỗi mới thì không commit.
10. Test mặc định: `node --check` và một lần khởi động; đợt lớn thêm test riêng qua `tools/run.js` (xóa `prof*` sau khi chạy). Luôn nói rõ đã test gì và **chưa chơi tay** phần nào.
11. Test sâu bằng admin (`admin.js`, tab Dựng và Soi) chứ không bằng thao tác thô; đợt lớn chạy `tools/kichban.js` theo hoàn cảnh (một người từng đường văn, võ, giang hồ; vợ chồng ít, nhiều con; gia tộc một đường tới nhiều nghề).
12. Chủ dự án nhắc ảnh, save, test thì mở file mới nhất trong `Test result/` trước khi trả lời (`tools/evreport.js` lập báo cáo từ save). Soi save phải tự tìm lỗi trước, theo bài học 13.
13. Sửa `index.html` thì chạy `node tools/make-admin.js`. Viết sự kiện mới thì chạy `node tools/addmeta.js` (tiền tố mới thêm vào `BASE`), `tools/evlint.js` (không thêm R27, R28 thật) và `tools/kqthat.js` (không thêm `GIA`, `QH`, `SUONG`, `CHENHTIEN`).
14. Không viết file báo cáo mới. Cuối phiên cập nhật file này, tệp luật đã đổi trong `docs/luat/` và `docs/VIEC-DANG-LAM.md`, tóm tắt vào commit message.
15. Không giữ tương thích save cũ cho tới khi chủ dự án bảo.
16. **Lựa chọn không có đáp án hiển nhiên** (Tin 49): mỗi lựa chọn tốn một loại tài nguyên khác nhau (tiền, danh vọng, người, quan hệ, sức khỏe, thời gian); `tools/troi.js` bắt lựa chọn trội, sự kiện mới có lựa chọn trội bị chặn. Lựa chọn không kèm dòng chú thích; chỉ ghi giá khi trả tiền ngay. Bản thường không hiện phần trăm tỉ lệ thành. Hiện đủ mọi dòng cộng trừ kể cả ±1.
17. Không đặt lời giải thích trong ngoặc đơn ở bất cứ chữ nào người chơi thấy.
18. Mọi sự kiện gắn người cụ thể có thật (người nhà hay NPC có thẻ); lời kể nhắc ai thì điều kiện phải kiểm người ấy tồn tại; không có thì sự kiện không ra.
19. Mọi chuyện hợp luật gia thế: tiền qua `mm` (chỉ việc thể diện mới theo bậc, `docs/luat/5-tien-dat.md`), việc giao du cao khóa `tier`, việc cứu nghèo chỉ cho nhà nghèo.
20. Cốt truyện xảy ra một lần mỗi ván (đánh dấu `opener` hay `S.cotDa`); việc lẻ lặp theo hồi chiêu không phải cốt truyện.
21. Kết quả sự kiện phải xảy ra thật: tiền, quan hệ, đất, hệ số nói ra đều đổi đúng trong trạng thái; không lời suông, không hệ quả giấu.
22. Mỗi lỗi hay ý chủ dự án chỉ ra: rút luật áp cho cả kho và các chỗ cùng loại, không chỉ sửa chỗ bị chỉ; tự quét hồi quy trước khi báo xong.
23. Script có tiếng Việt hay regex thì tạo bằng công cụ Write; sửa CLAUDE.md bằng script có mốc kiểm duy nhất.
24. Khóa Cloudflare `CF_ACCOUNT_ID`, `CF_API_TOKEN` chỉ đọc từ biến môi trường, không in, không commit. Không commit `avatars/`, `node_modules`, `map/xem-thu-*`, `map/city/*`, `Mockup giao dien/`.

---

## 1. Game là gì

Game trình duyệt, JavaScript thuần, không build. Mô phỏng một gia tộc qua nhiều đời dưới triều **Đại Nguyễn** hư cấu (lễ chế, luật kiểu Minh, Nguyễn; Đại Minh luật). Mỗi lượt một tháng; việc xảy ra hiện thành hộp sự kiện có lựa chọn.
- Người chơi điều khiển: gia chủ, người nhà chính ở nhà, chi chủ, người đi lính, người đi giang hồ và vợ con theo họ. Người khác tự quyết theo tính cách, ghi nhật ký, gộp "thư nhà"; hậu quả lớn mới hiện hộp.
- Thang gia thế 7 bậc: Bần hộ, Thường dân, Tiểu hộ khá giả, Hương thân, Hào phú, Thế gia, Danh môn vọng tộc.
- Mục tiêu: đưa gia tộc đi lên qua nhiều đời; đời đầu khó; lên ngôi là hết game (có hậu sử).

## 2. Cấu trúc mã (tóm tắt; đủ ở `docs/CAU-TRUC.md`)

- Thứ tự nạp trong `index.html`: `data*.js` (kèm `world-ap.js` ngay sau `data-world.js`) → `ev-*.js` → `data-av.js`, `ava-anh.js`, `ev-cotran.js` → `events-meta.js`, `events-mem.js`, `events-theme.js`, `events-lv.js` → `engine-x.js`, `engine-x*.js` và các gói ENGX (`engine-*.js`, `save-ser.js`, rồi `world-*.js`) → `ui2.js` → `engine.js`. Tệp sự kiện mới phải có thẻ `<script>`; bảng đủ ở `docs/CAU-TRUC.md`.
- Sự kiện: `window.EVF.push({id,t,k,x,o:[{l,f|r:[spec,khó],y,n}], job,age,c,w,cd,pcd,fixed,arc…})`. Vá sự kiện cũ bằng `window.EVPATCH` (chạy trước `wrapEvMoney`, nên kiểm bằng cách gọi thử).
- Gói ENGX: `window.ENGX.push(X=>…)`; `X.S` ván hiện tại, `X.EC` bản chụp tên của engine (gồm `G`), `X.fn` hàm cho admin. Mỗi việc thế giới một file `world-*.js`.
- Admin: `admin.html` = `index.html` + `admin.js`, dựng bằng `tools/make-admin.js`; API `BNTG._adm`, công cụ `G._adm.tool`.
- Công cụ chính: `tools/check-all.js` (trước commit), `run.js` (Chrome headless; từ d.1.5.126 mỗi lần chạy một hồ sơ `prof-<pid>` và cổng riêng, chờ trang nạp thật, tự xóa hồ sơ khi xong), `kqthat.js`, `evlint.js`, `kichban.js`, `addmeta.js`, `make-admin.js`, `evreport.js`, các `test-*.js`.

---

## 9. Đã bỏ, đừng làm lại

- Lễ lạt, quan lại sách nhiễu (thuế làm lại riêng thành `G.tax`).
- Tiền sự kiện theo phần trăm quỹ; hệ số cơ sở cùng loại tranh khách; ràng buộc trí vào rèn võ.
- Ẩn dòng ±1 và cắt kết quả còn 6 mục.
- Hộp đột phá mốc 100, 120, 140; hộp thông thạo; chiếu cầu hiền chung chung; chiến công mặc định theo cấp.
- Hộp "Một trang sử", "Khép lại" của 6.6.0.
- Trục xuất, dâng sớ, cầu tình sau mưu phản thất bại; `usPenalty`; khóa cướp ngôi chung cho ba đường.
- "Nhắm ghế", thăng ngang hay xuống ghế thấp; nút Thăng tiến và hộp Đường thăng tiến.
- Thứ thất, thiếp, đa thê. Mốc vượt sức khỏe, sức khỏe trên 100. Tác dụng lên gia tộc của danh hiệu chỉ số.
- Trang tra cứu luật; trang "Họ khác"; dự án trên trang Cơ ngơi.
- Ruộng riêng chi họ, ruộng nhà thường, trang Ruộng vườn, dự án Khai hoang, từ đường lớn, nghĩa điền, cầu đê đường làng.
- Danh sách tên cấm và tự đổi tên người nhà.
- Ảnh `AVA2` (`avatar2.js`); bộ `AVA3` đã bị thay bằng ảnh vẽ sẵn (tệp `avatar3.js` còn trong repo, chỉ `avatar-gallery.html` dùng, game không nạp).
- Chuỗi ân oán `vil_*` cũ. Tương thích save cũ (tạm).
- Giao diện ui2 làm mặc định (bỏ 25/11, giữ quyết định 9/12).

## 10. Bài học (gộp từ 120 bài cũ; bản đầy đủ ở lưu trữ)

1. **Không đổi ngoài phạm vi.** Gỡ hay đổi chức năng, giao diện cũ thì so với bản cũ (`git show main:…`); "chỉ đổi phần X" là chỉ đổi X; muốn đổi thêm thì hỏi.
2. **Thêm giá trị, kiểu, thực thể mới vào sổ chung thì rà mọi nơi đọc nó** (kiểu `away`, NPC trong sổ, cơ chế đại trà phải chừa người của cốt truyện, thao tác người đứng đầu không kéo theo mọi thành viên).
3. **Một id, một bản.** Viết lại sự kiện cùng id phải xóa bản cũ; tiền tố id mới phải tìm xem đã dùng; `tools/check-all.js` chặn id trùng mới.
4. **Mọi con số hứa với người chơi phải đo trên số thật.** Thua có hậu quả khớp lời kể; cấp tiền cho việc thì việc có chi phí; đưa số vào công thức sẵn có thì đo trước sau.
5. **Người trong hộp phải có thật lúc này:** có chỗ đứng trong thế giới, hiện thẻ trước khi chọn, đúng giới tuổi; lời kể khẳng định trạng thái thì điều kiện kiểm đúng trạng thái ấy; quá khứ kể lại phải đọc quá khứ thật.
6. **Việc hẹn đi qua một cửa kiểm** và được kiểm lại lúc thực hiện (người chết, đổi ghế, đổi nghề, tuổi NPC); lịch theo năm ván phải chịu chuỗi mở muộn; chuyện gắn sự việc khóa theo lịch sự việc.
7. **Sửa ở chỗ trung tâm và liệt kê mọi đường dẫn tới cùng cảnh;** luật giá áp cho mọi khoản cùng loại; bị nhắc lần hai thì đặt luật vào chỗ ép buộc (công cụ, engine), không chỉ sửa sự kiện bị báo.
8. **Hàm điều kiện, hàm lấy người không được tạo dữ liệu hay sửa trạng thái;** NPC tạo đường tắt phải đủ trường; dùng lại đối tượng phải xóa trường phụ cũ.
9. **Bẫy JavaScript:** `a||x` làm mất số 0 (tuổi 0, hệ số 0); regex chữ hoa tiếng Việt không dùng `A-ZÀ-Ỵ`; quét tên dùng ranh giới từ Unicode; hàm hàng loạt bọc `try` và kiểm kiểu; bộ lắng nghe toàn trang tự kiểm cờ.
10. **Script sửa file phải kiểm đủ mốc rồi mới ghi,** không nuốt tiêu đề liền kề, dừng đúng dòng đóng mảng, đếm lại đủ số sửa; sửa tệp dữ liệu xong nạp thử bằng node.
11. **"0 lỗi" chỉ có nghĩa khi công cụ thật sự chơi.** Đọc kỹ đầu ra, nhất là chữ người chơi thấy; bot ngẫu nhiên không thay test theo hoàn cảnh; test dùng cờ ép (`_force`) là bỏ qua đúng chỗ hay hỏng, phải đi đúng đường người chơi gặp (d.1.5.136); sự kiện đã vá phải gọi thử; nhật ký mới nhất ở đầu mảng; mô phỏng dài đo nhiều thế giới, in bảng cân đối; số tăng vọt là dấu kẹt; không tự bịa kết luận.
12. **Số trong `r:[{…},n]`** không có `_g` là ĐỘ KHÓ, có `_g` là tỉ lệ gốc: điểm tích lũy, quan hệ tốt phải TRỪ vào độ khó (d.1.5.137: 12 chỗ cộng nhầm, kỳ vật càng hỏng càng khó; `check-all` mục 8 chặn). Số hiện ra lệch nhau giữa hai nơi thì tìm cả chỗ vẽ, không chỉ chỗ tính.
13. **Soi save tự làm đủ trước khi báo:** đọc hết save và ảnh, đối chiếu luật, soi ranh giới và trạng thái đặc biệt; nhật ký không phải thứ người chơi đã thấy; trước khi nói "chưa có cơ chế" tìm trong luật và mã.
14. **Giao diện phải thử thật:** khung điện thoại cho mọi hộp, hai chế độ sáng tối, đo nội dung dài nhất trong khung `overflow:hidden`, chụp màn hình mới tin; thẻ không mang mô tả dài; chip rỗng phải được bảo vệ; chức năng bị ẩn có điều kiện phải cho thấy nó tồn tại.
15. **Ảnh vẽ:** lời nhắc chỉ tả thứ cần có, tả kiểu cắt, tránh chữ đa nghĩa; ảnh tham khảo chỉ là ví dụ; soi lại cả khuôn khi có đợt vẽ mới; ảnh phải khớp nghề kể cả khi thiếu ảnh.
16. **Làm việc với chủ dự án:** hiểu đúng con số ("mỗi ghế" là từng loại); ghi phần chưa xong thật thà; danh sách chờ duyệt phải đối chiếu lời đã trả lời; kỳ ngộ có mất mát và lựa chọn thật; "nhờ người nhà" là người khác, có giá, có rủi ro; lựa chọn nói chuyện không dễ hơn đánh với người giỏi võ.
17. **Người thật mà nhiều thì tính chỗ lưu:** sổ mới tăng theo thế giới phải đo `JSON.stringify` lúc mở ván và sau 15 năm; chỉ lưu chi tiết người nổi bật.
18. **Cờ đặt ra phải có chỗ đọc** (d.1.5.101): lời kể hứa hậu quả thì làm hậu quả thật; cờ chỉ ghi chép thì thêm vào `GHI_CHEP` của `tools/check-all.js` kèm lý do.
