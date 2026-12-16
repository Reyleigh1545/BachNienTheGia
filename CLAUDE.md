# Bách Niên Thế Gia · CLAUDE.md

**Đọc hết file này trước khi làm bất cứ việc gì.** Đây là nguồn sự thật về luật đã chốt. Mâu thuẫn với lời chủ dự án trong phiên → theo chủ dự án rồi sửa file này trong cùng commit.

**Tài liệu đi kèm** (tách ngày 9/12/2026, Tin 45):
- `docs/CAU-TRUC.md`: bảng tệp, gói, công cụ (mục 2 cũ). Thêm tệp thì ghi ở đó.
- `docs/VIEC-DANG-LAM.md`: việc đang làm, việc mở, kế hoạch, bảng **đã chơi tay hay chưa**, lịch sử nhánh.
- `y-kien-chu-du-an.md`: nguyên văn mọi lời chủ dự án kèm kết quả kiểm (mục 10 cũ chuyển hết vào cuối file này).
- `docs/KE-HOACH-BA-GIAI-DOAN.md`: kế hoạch chi tiết ba giai đoạn gia tộc, giàu nghèo, thể diện (Tin 58, 59). **Chưa làm, hoãn tới khi game ổn định**; khi làm thì chỉ ở admin trước.
- `docs/luu-tru/CLAUDE-day-du-2026-12-09.md`: bản đầy đủ trước khi rút gọn. **Mỗi luật dưới đây chỉ một dòng; cần chi tiết (con số phụ, tên hàm, lý do) thì tìm tên luật trong bản lưu trữ.**

**Phiên bản:** `v7.0.0-d.1.5.137` (nhãn `.verlbl` trong `index.html`). Khi nâng chỉ đổi phần sau `d.`; `7.x.x` chỉ đổi khi chủ dự án bảo. Nhánh hiện tại: `v7.0.0-d.1.5.137` (sửa lỗi tìm từ bản đánh giá họ Lý và save họ Nam Cung, Tin 82, chưa push), tách từ `.136` (hộp ngẫu nhiên không mất khi tải lại, tên trên bản đồ không bị che, Tin 81, chưa push), tách từ `.135` (ba khuôn ảnh đại diện mới, Tin 80), tách từ `.134` (bỏ luật làm thân thành đối thủ, Tin 79), tách từ `.133` (lưu lúc hộp đang mở không mất hộp, đo lại điều nhịp, Tin 77), tách từ `.132` (thủy chiến và vùng cát cứ, chủ dự án chọn 15/12), tách từ `.131` (tù binh và gián điệp, chủ dự án chọn 15/12), tách từ `.130` (liên minh thật, chủ dự án chọn 15/12), tách từ `.129` (mỏi mệt chiến tranh, chủ dự án chọn 15/12), tách từ `.128` (139 chỗ trừ tiền thẳng đổi sang `fx`, Tin 76, 77), tách từ `.127` (mạch sự kiện trong `events-meta.js`, Tin 76, 77), tách từ `.126` (`tools/run.js` chờ trang nạp thật, Tin 76, 77), tách từ `.125` (phái đã tan không nhận người, Tin 76, 77), tách từ `.124` (bộ máy điều nhịp, Tin 75), tách từ `.123` (hòa ước nhiều điều khoản, Tin 75), tách từ `.122` (bản đồ vẽ bằng canvas, Tin 75), tách từ `.121` (chiến tranh phái cách C, Tin 43 và 74), tách từ `.120` (mộ dân khai hoang), tách từ `.119` (sự kiện cũ nhắc làng khi ở thành), tách từ `.118` (ơn oán việc ghế có hộp riêng), tách từ `.117` (thế gia chen ghế người cáo lão), tách từ `.116` (10 lỗi từ save họ Đồng năm 30, Tin 70; nút Xong, Tin 71; 5 lỗi từ ảnh, Tin 72), tách từ `.115` (việc quan có cách giải khác nhau, Tin 69); các nhánh `.114` tới `.131` đã push 15/12 (Tin 78), `.132` tới `.135` đã push 15/12 (Tin 80). Trước đó `v7.0.0-d.1.5.114` (vẽ tiếp ảnh đại diện, Tin 65, 66), đã push 14/12. Trước đó `v7.0.0-d.1.5.113` (rút gọn lời kể quan trường, Tin 63), tách từ `.112` (18 lỗi từ save họ Quách năm 33, Tin 61 và 62); cả hai đã push (12/12). Nhánh đã push gần nhất: `v7.0.0-d.1.5.135`. `main` mới gộp tới `v6.7.10-d9.7`.

---

## 0. Quy tắc làm việc (bắt buộc)

1. Chủ dự án gọi Claude là "mày", Claude xưng "tao". Trả lời tiếng Việt, ngắn, thẳng vào việc.
2. Ưu tiên gameplay trước, cân bằng sau. Ngoại lệ sửa ngay: treo game, kẹt hộp, sai dữ liệu tích lũy, lỗi trong phần sắp làm.
3. Mỗi tin chủ dự án: **chép nguyên văn vào `y-kien-chu-du-an.md` trước** (kể cả ý họ viết ở file khác), đọc kỹ, không bỏ ý nhỏ. Hiểu không chắc thì hỏi.
4. Báo lỗi hay đưa ý: kiểm, ghi kết quả kiểm vào `y-kien-chu-du-an.md`, rồi dừng; chỉ làm khi chủ dự án bảo "làm" (đè ngoại lệ ở quy tắc 2).
5. Làm xong một ý: thành luật một dòng ở mục 3 đến 8; việc dở ghi `docs/VIEC-DANG-LAM.md`.
6. Không tự đổi luật đã chốt, không "cải tiến" con số hay cơ chế ngoài phạm vi; thấy vấn đề thì nêu và hỏi. Không làm lại thứ ở mục 9.
7. **Một chủ đề, một nhánh, một lần gộp** (Tin 45). Nhánh tên theo số bản. Không push, không merge khi chưa được bảo. **Nhánh chưa chơi tay thì không gộp `main`.**
8. Việc chủ dự án phải chọn thì hỏi bằng **hộp chọn** (AskUserQuestion), mỗi câu tự đủ ý, cách đề nghị đứng đầu; không rải trong tin dài.
9. **Trước mỗi commit chạy `node tools/check-all.js`** (node --check, id trùng, cờ chỉ đặt không đọc, evlint, kqthat và troi cho sự kiện mới); có lỗi mới thì không commit.
10. Test mặc định: `node --check` và một lần khởi động; đợt lớn thêm test riêng qua `tools/run.js` (xóa `prof*` sau khi chạy). Luôn nói rõ đã test gì và **chưa chơi tay** phần nào.
11. Test sâu bằng admin (`admin.js`, tab Dựng và Soi) chứ không bằng thao tác thô; đợt lớn chạy `tools/kichban.js` theo hoàn cảnh (một người từng đường văn, võ, giang hồ; vợ chồng ít, nhiều con; gia tộc một đường tới nhiều nghề).
12. Chủ dự án nhắc ảnh, save, test thì mở file mới nhất trong `Test result/` trước khi trả lời (`tools/evreport.js` lập báo cáo từ save). Soi save phải tự tìm lỗi trước, theo bài học 12.
13. Sửa `index.html` thì chạy `node tools/make-admin.js`. Viết sự kiện mới thì chạy `node tools/addmeta.js` (tiền tố mới thêm vào `BASE`), `tools/evlint.js` (không thêm R27, R28 thật) và `tools/kqthat.js` (không thêm `GIA`, `QH`, `SUONG`, `CHENHTIEN`).
14. Không viết file báo cáo mới. Cuối phiên cập nhật file này và `docs/VIEC-DANG-LAM.md`, tóm tắt vào commit message.
15. Không giữ tương thích save cũ cho tới khi chủ dự án bảo.
16. **Lựa chọn không có đáp án hiển nhiên** (Tin 49): mỗi lựa chọn tốn một loại tài nguyên khác nhau (tiền, danh vọng, người, quan hệ, sức khỏe, thời gian); `tools/troi.js` bắt lựa chọn trội, sự kiện mới có lựa chọn trội bị chặn. Lựa chọn không kèm dòng chú thích; chỉ ghi giá khi trả tiền ngay. Bản thường không hiện phần trăm tỉ lệ thành. Hiện đủ mọi dòng cộng trừ kể cả ±1.
17. Không đặt lời giải thích trong ngoặc đơn ở bất cứ chữ nào người chơi thấy.
18. Mọi sự kiện gắn người cụ thể có thật (người nhà hay NPC có thẻ); lời kể nhắc ai thì điều kiện phải kiểm người ấy tồn tại; không có thì sự kiện không ra.
19. Mọi chuyện hợp luật gia thế: tiền qua `mm` (chỉ việc thể diện mới theo bậc, mục 5), việc giao du cao khóa `tier`, việc cứu nghèo chỉ cho nhà nghèo.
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

- Thứ tự nạp trong `index.html`: `data*.js` → `ev-*.js` → `events-meta.js`, `events-mem.js`, `events-lv.js` → `engine-x*.js` và các gói ENGX (`engine-*.js`, `world-*.js`) → `engine.js`. Tệp sự kiện mới phải có thẻ `<script>`.
- Sự kiện: `window.EVF.push({id,t,k,x,o:[{l,f|r:[spec,khó],y,n}], job,age,c,w,cd,pcd,fixed,arc…})`. Vá sự kiện cũ bằng `window.EVPATCH` (chạy trước `wrapEvMoney`, nên kiểm bằng cách gọi thử).
- Gói ENGX: `window.ENGX.push(X=>…)`; `X.S` ván hiện tại, `X.EC` bản chụp tên của engine (gồm `G`), `X.fn` hàm cho admin. Mỗi việc thế giới một file `world-*.js`.
- Admin: `admin.html` = `index.html` + `admin.js`, dựng bằng `tools/make-admin.js`; API `BNTG._adm`, công cụ `G._adm.tool`.
- Công cụ chính: `tools/check-all.js` (trước commit), `run.js` (Chrome headless; từ d.1.5.126 mỗi lần chạy một hồ sơ `prof-<pid>` và cổng riêng, chờ trang nạp thật, tự xóa hồ sơ khi xong), `kqthat.js`, `evlint.js`, `kichban.js`, `addmeta.js`, `make-admin.js`, `evreport.js`, các `test-*.js`.

---

## 3. Luật: gia tộc, người, chỉ số

- **Khởi đầu:** chỉ chọn họ, tên, giới; xuất thân, nghề, nơi ngẫu nhiên; hai chỉ số cao nhất trong trí, võ, mị, EQ ít nhất 60; có thể mang thói tốt rẻ (55%), tật nhẹ (20%), đặc tính tốt (40%). Họ Nguyễn là hoàng tộc, người chơi không chọn được.
- **Việc lớn** (nút ở trang người, 10 việc `BIGS`): từ 30 tuổi, thông thạo nghề 100 (bế quan 80) cùng chỉ số liên quan, giá khoảng gấp 5, thành hạ 12 điểm, thất bại đau, chờ 3 năm sau mỗi việc, cùng việc chờ 10 năm. Không còn hộp thông thạo.
- **Rèn theo tiềm năng:** hệ số `potSpeed` (xuất chúng 1; cao 0,82; khá 0,66; trung bình 0,52; thấp 0,42; kém 0,34) nhân cho trí, võ, mị, EQ ở mọi đường rèn.
- **Sau 100:** hệ số 0,6 (100–119), 0,48 (120–149), 0,41 (từ 150). Chỉ số tăng tự do tới 150; vượt 150 chỉ bằng **Thiên cơ** (mở tới 200, 1,2%/tháng nhân duyên, mở cả cho người đi xa). Chạm 100, 120, 140 thì 40/30/25% tự nhận một danh hiệu hợp người, không hộp.
- **Bệnh theo nhà ở và mức sống:** hệ số nhà (Lều tranh 1,4 … Trang viên 0,62) nhân mức sống (Kham khổ 1,45 … Xa hoa 0,68), giới hạn 0,4–2; làng 1,2, trấn 1, thành 0,9.
- **Tuổi thọ:** từ tuổi suy ẩn (32–42) trần sức khỏe giảm theo nghề, võ (võ 160 chậm khoảng nửa), nhà và mức sống, danh hiệu; trung bình 60 thường dân, 70 hương thân tới hào phú, 80–90 từ thế gia; mỗi ván có người tới 90, hiếm người quá 100 (Trường thọ).
- **Tăng chỉ số theo nghề và việc rảnh** (bảng `JOBMETA.g`, `FOCUS` trong `data.js`): nghề nào cũng tăng ít nhất một chỉ số thấy được (Nội trợ EQ, Chăn nuôi và Nông võ); Rèn thân thể hồi sức 1,6 mỗi tháng, hơn Nghỉ ngơi 1,2 nhưng không thêm tâm trạng. Tốc độ giữ nguyên: nghề khoảng +0,1 đến +0,4 mỗi năm, việc rảnh chuyên (Đọc sách, Luyện võ) khoảng +3 mỗi năm.
- **Nghỉ hưu:** không ép; hộp nghỉ hưu hiện một lần khi sức khỏe dưới 10; nút Nghỉ hưu ở trang Việc và tiền.
- **Sức khỏe:** tối đa cố định 100, không rèn; danh hiệu sức khỏe bẩm sinh 8 mức (ít bệnh, già chậm 5–35%).
- **Mị lực** giảm từ 38 tuổi (0,6/năm; từ 50 là 1,2; từ 60 là 1,8). Võ không cần trí để rèn.
- **Danh hiệu chỉ số** chỉ tác dụng lên người mang; mô tả ghi tác dụng, ngắn.
- **Danh hiệu Thần:** không ai sinh ra đã có; 9 danh hiệu, mỗi cái hai bước khảo nghiệm; mất khi người giữ chết. Thiên mệnh lúc sinh 1/2.000. Giám Chính cần trí 200.
- **Sinh con:** gia quy số con là tuyệt đối, kể cả qua sự kiện; giãn cách sinh dài; tiềm năng con theo cha mẹ lúc mang thai (62–92% gen).
- **Nhãn quan hệ:** vợ chồng gia chủ là "Chủ mẫu" ("Phu quân gia chủ"); người cưới vào từ đời hai là "Con dâu", "Con rể"; "Người được mai mối" chỉ cho người chưa vào gia phả.
- **Hôn nhân:** một vợ một chồng, không thiếp; tái hôn giữ người cũ trên gia phả; hộp Hôn lễ ba mức, mức nào cũng để dấu; họ khác chỉ ngỏ thông gia khi nhà mình ngang hoặc cao và đã thân.
- **Lính về phép** chỉ cưới khi đã định hôn hoặc có người trong lòng; cưới nhân phép mở danh sách ba ứng viên như hộp Mối (miễn tiền bà mối, vẫn trả sính lễ, có "Chưa ưng ai").
- **Hộp mai mối:** mỗi lần một người, tối đa ba người mỗi lần trả công, chỉ mối cưới được; không mối thì không mất công. Không liệt kê chỉ số, bấm thẻ xem. Lựa chọn: làm quen (một lần, tốn tiền, thành 15–85%, thành thì người chơi quyết cưới), cưới luôn (tình cảm ×0,7, tối đa 42), bỏ tìm mối khác.
- **Tình duyên:** tách khỏi hôn nhân, nhiều bước, mở cho người 18–25 có tài có đức; người ấy có tên và thẻ "Người thương" ở mọi bước; cưới đúng người đã gặp.
- **Người nhà chữa bệnh:** người chữa là người khác, nghề y, từ 16 tuổi, ở nhà, khỏe; nêu tên, hiện thẻ, có xúc xắc, kém danh y. Thầy thuốc tự chữa bệnh mức 1–2, kém 10 điểm. Chữa hỏng thì bệnh kéo dài 3–5 tháng.
- **Con em đánh người:** nêu đúng đứa trẻ, cha mẹ nó xử (`lw_02b`); đụng con cháu thế gia thật cùng khu thì gia chủ ra mặt (`lw_02c`).
- **Tang lễ:** ba mức; giá chung mọi bậc (`mmF`, hằng `FLAT_CHI`=3; tang 540/5.400/18.000, hôn lễ 540/3.600/10.800); mức "xứng" theo danh vọng người mất hoặc gia thế; không đủ tiền mức xứng thì danh vọng giảm tối đa 12, không tiếng xấu. Tang người ở chi trừ quỹ chi.
- **Tiêu nhiều lợi nhiều:** cưới, tang, chăm thai trên mức hợp thì mỗi bậc thêm lợi (danh vọng gia tộc, tình cảm, ổn định; chăm thai giảm rủi ro sinh khó); dưới mức hợp vẫn bị trừ.
- **Di chúc:** thuế thừa kế 30% nhà chính, 10% chi; phần hiến về quỹ đúng hộ.
- **Gia quy:** mỗi luật cấm một nhóm phạt cố định; vi phạm không phải lúc nào cũng lộ; tha nhiều thì uy giảm; xử tử tại gia có giá; gia quy tăng tốc cho trẻ phải có giá; gia quy không cộng danh vọng; luật rượu, cờ bạc chỉ khớp hành vi.
- **Gia chủ và chi họ:** tách họ gốc, hộ, chi; bổ nhiệm và người ra mặt chỉ lấy người nhà chính; chi rỗng thì tiền về quỹ, nhà bán 50%; vợ về ở với chồng; tự lập `dl` từ 80 thì muốn ra ở riêng ×3, từ 70 ×1,6, ≤40 ×0,5.
- **Phái người làm** (nhà từ Tiểu hộ): chỉ việc xã giao nhẹ (thăm nhà xa, viếng họ khác, thắp nhang người làm mất); lợi khoảng 1/5 người nhà; không cho dự tiệc, duyệt binh, việc nặng.
- **Người nhà làm quan không bị kéo theo** khi gia chủ dời: ở lại giữ chức cùng vợ con nhỏ; chỉ chạy nạn mới đi cả nhà. Gia chủ giữ ghế tại chỗ thì ở quan xá đúng cấp (huyện, ải, cảng ở trấn; phủ trở lên ở thành).
- **Trao hay kế vị gia chủ** cho người giữ chức ở khu khác: hộp chọn dời cả nhà tới nơi làm quan hoặc từ quan.
- **Khen thưởng** chỉ khi được danh hiệu, đỗ khoa cử, hay quan được thăng; quan ở xa thì gia chủ nghe tin rồi gửi tiền.
- **Danh hiệu cho người ở xa:** giang hồ, lính, quan ở xa đều được xét; lính và quan được gọi thẳng, không cảnh ở quê.
- **Con nuôi:** thẻ trước và sau khi nhận giống nhau (chỉ số, tư chất, mặt); con dâu nhận thì mang họ chồng; mọi đường nhận đi qua `kidOffer`, `kidTake`, `kidVe`.
- **Trục xuất:** người bị trục xuất và con cháu biến khỏi gia phả.
- **Nghề đời sau:** Thợ săn, Lái đò chỉ mở từ đời thứ ba (khóa `gen`). **Thợ rèn** là nghề khởi đầu (sức 50, 5 bậc, mở Lò rèn từ Thợ rèn cả, 4 sự kiện `rn_*`).
- **Thông thạo đúng nghề:** người theo nghề dùng `c.m`; chưa theo có vốn `c.pre[nghề]`; bỏ nghề giữ `c.mexp`; sự kiện gắn nghề mà người gặp không theo thì cất vào `pre`. Sự kiện học nghề chỉ cho người đang theo nghề hoặc trẻ 12–16 chưa đi làm. Giấu tài chỉ cho trẻ 4–18 có tài thật.
- **Việc người lớn không giao cho trẻ:** sự kiện có lựa chọn chi công quỹ cho việc nhà (cứu lũ, tích gạo, cúng dường, Tết, xây mộ…) chỉ ra từ 16 tuổi; việc của trẻ do cha mẹ trả (bệnh, mời thầy) giữ nguyên. Trẻ ốm mời thầy thường bằng giá thầy lang người lớn.
- **Người lớn mới gặp việc người lớn** (d.1.5.112): kỳ ngộ gia tộc (`u:'clan'`) chỉ cho người từ 16 tuổi; chào mua đất (`lw_31`, `lw_36`) chỉ hỏi gia chủ. "Chị em dâu" là vợ của hai anh em, chỉ nhắc mẹ chồng khi bà còn sống.
- **Lời kết quả đúng người** (d.1.5.112): sự kiện của trẻ dưới 16 mà lựa chọn không có lời kể riêng thì câu mở đầu đứng tên cha hay mẹ đang ở nhà, không thì gia chủ (`withLead`); dòng cộng trừ của người thứ hai có tên người ấy đứng trước (`FXLEAD`, thẻ `fxwho`); đặc tính mất rồi được lại trong cùng tháng thì không ghi hai dòng ngược nhau. Nhật ký sự kiện một lựa chọn không ghi khi kết quả rỗng.
- **Mệnh phụ không làm nghề thuê** (d.1.5.112, chủ dự án 12/12): được phong thì thôi nghề làm thuê (`MP_THUE`: bà đỡ, gia nhân, tiểu nhị, khuân vác, hàng rong, đầu bếp, tiều phu, ngư phủ, lái đò, chăn nuôi, nông, nghệ nhân, thợ săn, thợ, nha dịch, tiêu sư), chuyển nội trợ, và không chọn lại các nghề ấy; nghề y, dạy học, dệt thêu vẫn giữ.
- **Con nhà quyền quý không làm thuê** (d.1.5.116, Tin 70, chủ dự án chọn 14/12): người nhà chính của nhà có quan, ngự y, quan võ từ Bách hộ hay có tước không đi phu, đốn củi, chài lưới, làm thuê lúc rảnh (`nhaQuyen` trong `viecCam`), kể cả khi đã có nghề và hết tiền đọc sách; hết tiền thì chuyển việc rảnh khác.
- **Việc rảnh hợp thân phận** (d.1.5.112): quan, ngự y, quan võ từ Bách hộ, người có học vị từ Cử nhân không đi phu, đốn củi, chài lưới, làm thuê lúc rảnh (`FOCUS_THUE`, `hocViQuan`); người có học vị và người chưa có nghề dưới 25 tuổi ở nhà chính được công quỹ trả tiền đọc sách, luyện võ; nhà chính ở thành không chài lưới, đốn củi lúc rảnh.
- **Học tập:** trẻ tự vào trường hợp tiềm năng; học phí ×1,6; con lính học trong doanh, 14 tuổi chọn tiếp; nữ muốn thi khi trí trên 100 và tham vọng cao, giả nam có nguy cơ bị bắt.

## 4. Luật: quan trường, khoa cử, tước, quân ngũ

- **Khoa cử:** mỗi vòng tối đa 100 điểm; thi Đình 5 vòng; chức theo điểm (Trạng nguyên tối đa Lục phẩm); có Rút tên (nghỉ hai năm) và Ứng thí võ cử.
- **Chuyện gắn kỳ thi** (bán đề, mang tài liệu, thi thay) chỉ ngay trước vòng một đúng kỳ (khoảng 28%, cách 6 năm); sự kiện thi mới khóa theo lịch `G.thiGan`.
- **Võ cử:** đỗ hay trượt chỉ xét hai vòng võ (mỗi vòng từ 50, trung bình trong chỉ tiêu; đầu bảng hạng ba trở lên, trung bình từ 86); điểm binh thư chỉ định cấp vào quân (dưới 40 Binh sĩ … từ 70 Bách hộ).
- **Ghế quan:** mỗi ghế một nơi, nhậm chức là ở nơi đó; hồi tị, chống trùng người nhà cùng nha môn; ngự y ngồi ghế Thái y viện.
- **Không còn nút Thăng tiến** (bỏ hộp Đường thăng tiến, xin xét, hặc, lo lót chen ghế). Mỗi năm tháng 3 có **kỳ khảo công**: điểm việc theo loại ghế so chỉ tiêu (Chủ bộ 44 … Thượng thư khoảng 90): vượt, đạt, không đạt.
- **Cấp trên trực tiếp là người thật** cao hơn trọn một phẩm; Khảo công ty bộ Lại duyệt văn, Chức phương ty bộ Binh bổ võ; từ Ngũ phẩm phải vua phê.
- **Đề bạt:** vượt hai lần ở ghế đang ngồi (một lần khi đang bị thử) và đủ thời gian ở bậc (`10 + 2b` tháng), thông thạo, trí thì lên đúng một bậc, ưu tiên cùng tỉnh. Vượt thì thưởng một tháng bổng, +5 công, danh vọng.
- **Điều xa** chỉ khi cấp trên ghét (quan hệ ≤ −25 hay oán) hoặc cố ý thử người giỏi; hộp nhận lệnh, cáo bệnh, từ quan. Không đạt ba năm liền thì giáng một bậc.
- **Hộp "Việc của chức"** chỉ hiện khi mới nhận ghế hoặc ba năm từ lần chọn trước: chọn **việc trọng tâm** riêng theo loại ghế (d.1.5.115, Tin 69; bảng `TRONG` ở `engine-qt.js`), mỗi loại 4 hướng (coi dân: đê điều, khuyến nông, trật tự, xử kiện; thuế: thu đủ, khoan dân, rà sổ, nới thuế chợ; án, học, giám sát, giấy tờ tương tự). Mỗi hướng có điểm khảo công nền cộng độ hợp một chỉ số, tác dụng mỗi năm lên khu thật (lòng dân, trật tự, thủy lợi, độ thịnh), quan hệ cấp trên, sức, tâm, danh vọng, và kéo các việc ghế hợp hướng ra nhiều hơn (khoảng một nửa). Hướng nhận lễ chỉ hiện khi liêm dưới 40. Bỏ thang tận tâm, đúng phận, buông, biếu.
- **Mười hai việc mỗi loại ghế** (coi dân, thuế, án, học, giám sát, giấy tờ; Thái y; võ): 70%/năm gặp một việc chưa gặp gần đây, 3–7 tháng sau khảo công; việc làng chỉ ghế địa phương, việc bộ chỉ ghế ở kinh; việc hẹn bỏ khi đã đổi ghế. Ghế văn có dòng "Công khảo năm nay".
- **Việc ghế có cách giải khác nhau** (d.1.5.115, Tin 69): mỗi việc 3–4 cách giải hợp riêng việc ấy, dựa vào tài khác nhau (tra xét, uy và luật, lời lẽ dàn xếp, bỏ tiền, nhờ người) và được mất khác loại (công khảo, lòng dân, trật tự, thủy lợi, quan hệ NPC hay cấp trên, tiền, sức, danh vọng); nhận lễ hay lờ đi chỉ ở việc có người đem lễ tới, không việc nào cũng có. Tiền việc quan trả từ túi riêng, thiếu thì công quỹ (`chi`, `coChi` trong `BN_QVH`). Viết việc quan mới theo cách ấy.
- **Quan ở xa** cũng gặp việc ghế, engine tự quyết theo tính cách. Việc ghế đổi quan hệ từ 10 thì ghi ơn hoặc oán vào NPC kèm sổ việc (`G.qtvNho`, `n.qtv`: tên việc, ghế, người xử, cách xử, năm).
- **Ơn oán việc ghế có hộp riêng** (d.1.5.118, Tin 43 chọn "Viết hộp riêng"): NPC tới lúc báo ơn hay báo thù mà có sổ việc ghế trong 40 năm thì ra `np_qtv_on` (nói giúp người xét công, giữ kín chuyện nha môn, lễ tạ, từ chối) hay `np_qtv_oan` (đối chứng sổ sách, đền bù, nhờ cấp trên ém, mặc kệ) thay `np_bao_an`, `np_bao_thu`; lời kể nhắc đúng năm, ghế, tên việc, cách đã xử; hộp tìm đúng người đã xử nếu còn, mỗi việc một lần.
- **Thế gia tranh suất đề bạt:** ghế đích đang trống hay ghế người cũ cáo lão, nhường lại (d.1.5.117, Tin 43 chọn "chen cả hai") có thể có ứng viên danh gia (khoảng 30%); thắng ghế người cũ thì người cũ rời ghế trước, người của thế gia ngồi vào; thân từ 40 thì nhường; thắng 10–80% theo tài; thua thì mình mất một lần vượt.
- **Thuế phụ tri huyện** (`thu_lam_thu`) không ra khi nhà có quan, quan võ từ Bách hộ, ngự y hoặc tước; chỉ ra khi Tri huyện thật ở tỉnh có liêm dưới 50, và NPC chính là người ấy.
- **Sự kiện cũ cho quan văn "thăng"** tính thành một lần vượt chỉ tiêu; giáng do sự kiện giữ. Lời kể không được nói đã ngồi ghế khi ghế không đổi (`qg_c` sửa ở d.1.5.116).
- **Nhận ghế mới thì hỏi việc trọng tâm ngay** (d.1.5.116): `nhan` xếp hộp Việc của chức khi người chơi điều khiển nhận ghế, không chờ kỳ khảo công năm sau.
- **Kết quả khoa cử, võ cử** (dòng Yết bảng) vào nhật ký. Chỉ số quan ẩn số (thánh ân, sai phạm, nguy cơ bị tra, trung thành với phe) ghi chữ tăng hay giảm.
- **Quan trường đấu đá:** mỗi năm tối đa sáu ghế NPC đổi chủ (`officeChurn`); người nhà làm quan khoảng 20%/năm bị đổ lỗi, tranh công, ép theo phe với người giữ ghế thật cùng tỉnh, để lại ơn oán. Dưới Thất phẩm không bị ép vào phe; thông thạo từ 70 có cách xử riêng.
- **Sự kiện quan trường theo phẩm, ghế, nơi:** đọc `BN_GHE.CONG` (77 sự kiện cũ) hoặc tự kiểm ghế; sự kiện quan mới phải vào bảng.
- **Phe và tội:** bốn phe, ẩn tới khi nhà có quan; thang hậu quả từ thăng tới tru di cửu tộc (hết game, chỉ mưu phản hoặc bỏ qua nhiều cảnh báo); tru di tam tộc thì chi xa sống sót chơi tiếp.
- **Đại Minh luật:** 42 tội bảy thiên, hộp Công đường (nhận, thầy cãi, chuộc, lo lót, nhờ người, kháng án); thập ác không chuộc; lệ độc đinh; tái phạm 30 năm nặng thêm. Không có trang tra luật.
- **Mua chức cửa sau:** chỉ người đã thi trượt, có người dắt mối và một quan tham thật cùng tỉnh (liêm dưới 45); phát giác thì tội Mua quan bán tước, khung xử tử.
- **Đút lót chức:** giá theo phẩm (Cửu 500 bạc, mỗi phẩm gấp đôi), tự mua tới Lục phẩm; từ Ngũ phẩm cần người từ Tam phẩm chống lưng.
- **Mời làm quan:** văn trí trên 100 và có danh hiệu trí; võ võ trên 100 và có danh hiệu võ; chỉ vào ghế trống, không quá Ngũ phẩm.
- **Bổng cố định theo phẩm:** chánh Cửu tới chánh Nhất 2,8 · 3,3 · 4,5 · 6 · 8 · 12 · 20 · 32 · 52 bạc/tháng, tòng 90%; ghế, thông thạo, tước, thưởng không đổi bổng; chỉ lộc ngoài khác. Thưởng "thu nhập +x%" cho quan, lính đổi thành tiền một lần bằng x% của 12 tháng bổng.
- **Sắc phong mệnh phụ:** vợ quan văn hay quan võ từ Bách hộ được phong theo phẩm chồng (Nhụ nhân … Nhất phẩm phu nhân), cách ba năm, có thể nhường cho mẹ chồng.
- **Quan thạo việc:** thông thạo từ 70 mở cách xử riêng ở tám việc quan.
- **Họ Phạm có người thật ngồi ghế** từ đầu ván (`phamSeats`); chưa mở chuyện thì Kiên dừng ở Thượng thư. Người giữ ghế từ Tứ phẩm hay ở tỉnh nhà là NPC thật từ khi tạo ghế. Trang Quan trường chỉ hiện khi nhà có quan.
- **Thu nhập quan trên thẻ** (Tin 68, chủ dự án chọn giữ nguyên 14/12): ô "Thu nhập" bằng bổng theo phẩm cộng lộc ngoài (bổng × (100 − liêm)/100 × 2 × hệ số ghế), nên quan cửu phẩm ghế béo (thuế, diêm, thị bạc) có thể hiện cao hơn quan bát phẩm ghế học. Bổng thuần vẫn tăng theo phẩm. Không tách số, không hạ lộc ngoài.
- **Lời kể quan trường ngắn** (d.1.5.113, Tin 63): hộp "Việc của chức" hai câu (chức và việc; chỉ tiêu, năm rồi, giữ ba năm), kết quả một câu; hộp Đề bạt một, hai câu; mỗi năm chỉ một dòng nhật ký "Khảo công: tên, cách làm, đạt hay không (điểm/chỉ tiêu)…", bỏ dòng "năm nay vẫn tận tâm…"; lời kể việc riêng của ghế (`qtv_*`) 1–2 câu, khoảng 100 chữ. Viết việc quan mới theo cỡ ấy.
- **Miễn bắt lính** (d.1.5.112): nhà có quan văn, ngự y, quan võ từ Bách hộ hay có tước, và người có học vị từ Cử nhân không bị bắt lính (`linhMien`); quân hộ đời đời vẫn theo luật riêng. Quan không mua hàng thương đoàn về buôn lại; sự kiện góp vốn buôn (`dh_08`, `hg_n_thuonglai`) vẫn ra cho quan nhưng lời kể và lựa chọn là góp vốn qua người quen đứng tên (chủ dự án 12/12).
- **Quan võ:** chiến công bắt đầu từ 0, không mặc định theo cấp; Đại tướng quân cần 1.500; phần vượt 1.500 đổi 5 chiến công = 1 công trạng. Từ Thiên hộ vợ con mới theo vào trại. Lên cấp do thượng quan thật xét; ghế do Binh bộ bổ.
- **Chức danh quan võ kiểu Minh** trong 8 cấp (Tiểu kỳ, Tổng kỳ, Thí/Chánh bách hộ … Đô đốc), đổi theo chiến công, không đổi bổng; mỗi chức quản số quân thật, thêm danh vọng; chức đứng đầu cấp được ưu tiên xét và thêm lòng quân; góp thế lực đường Võ quan.
- **Đời lính:** chỗ ở theo cấp; hai đồng đội và một thượng quan là người thật; tâm trạng theo đời lính chứ không theo nhà; hồi sức thêm; chỉ gặp việc quân, chiến sự, thư, bệnh, danh hiệu; chuyện ở quê chuyển cho người lớn ở nhà.
- **Hôn sự lính** chỉ do người lớn trong họ lo, có hộp, được từ chối; mối nơi đóng quân mỗi năm một lần.
- **Đời lính đợt 3, 4:** lòng quân (chiến công ×0,8–1,2), thương tật (giấu thì tái phát), công cao bị nghi (người dâng sớ là NPC thật), con đồng đội cũ, đời võ tướng ở kinh.
- **Xét công sau chiến sự** (cả xung đột): đủ mốc tước thì phong ngay; tiền, thăng, đất, nhà ở kinh, chỉ hôn chỉ bị cản khi có người thật đứng ra cản (nêu tên); gác lại hay bị đoạt có cách đối phó.
- **Hết chiến tranh:** xét công trước rồi hộp ở lại quân, về ở hẳn nhà được ban, hay giải ngũ; nhà ở kinh là ngôi nhà riêng; giao binh quyền thì nhận hàm nhàn.
- **Đi nhậm chức** giữ hạng nơi ở, tốn phí dọc đường theo phẩm; triều đình cấp một tháng bổng × (số tháng đường + 1).
- **Tước:** theo tổng công trạng, đủ mốc thì phong; kế tập hạ một bậc theo thứ tự: con trai ruột lớn → cháu đích tôn → con trai kế → cháu trai qua con gái → con gái từ 18 → con nuôi trai; tước bậc 1 không truyền.
- **Tước cho nữ nhân:** chồng không ở rể thì về chồng; ở rể hoặc chưa chồng thì về cha; không còn cha, chưa chồng hay góa thì nàng giữ; người nhận đã có tước thì đổi thành công trạng hoặc thưởng cho nàng.

## 5. Luật: tiền, đất, kinh doanh

- **Tiền sự kiện (d.1.5.110, Tin 57):** `tiền = cỡ × 60 đồng × hệ số`; cỡ 10/30/100/300. Chỉ **việc thể diện và của cải nhà** (tiệc, lễ nhà làm, mang lễ dự dịp lớn, quyên góp và cứu đói việc làng, thiệt hại cháy lũ, thuế phạt theo của, gia nghiệp, góp vốn làm ăn lớn) nhân thang CHI 1·2·4·10·30·100·300 (danh sách `GIU_CHI` ở `ev-d15110a.js` hoặc cờ `the:1`). **Mọi khoản khác một giá cho mọi nhà**, hệ số 1,5 (`FLAT_SK`): đồ chợ, dịch vụ, phí quan, tiền công, tiền thưởng, tiền người khác trả cho mình. Hộp engine (tang, bệnh, thọ, cưới) như cũ. Đo bằng `tools/giatien.js` và `tools/giatien-loc.js`.
- **Tiền trừ thẳng vẫn hiện dòng** (d.1.5.116, Tin 72): engine so công quỹ trước và sau mỗi lựa chọn (`tienAn`, `FXMN` trong `engine.js`); phần đổi không qua `fx` thì tự thêm dòng Công quỹ. **Từ d.1.5.128 không còn chỗ trừ thẳng trong sự kiện** (chủ dự án chọn đổi hết): `fx(c,{quy:±v})` đổi công quỹ nhà chính đúng số, không nhân thưởng kỳ ngộ hay thang bậc (khác `money` lấy theo quỹ của người gặp); 139 chỗ cũ trừ tại chỗ rồi ghi dòng bằng `quyDa` để giữ thứ tự với hàm đọc tiền ở giữa (hôn lễ, cướp, công đường). `tools/check-all.js` bước 7 chặn `S().money-=` mới trong `ev-*.js`; test `tools/test-quy.js`.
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

## 6. Luật: triều đình, thế giới, giang hồ, cốt truyện, kết thúc

**Triều đình và hoàng tộc**
- Vua đầu: minh quân, niên hiệu Trường Thịnh, 25–35 năm; vua hai lên sau tranh giành; từ vua ba ngẫu nhiên. Hoàng tộc là người thật (`S.dyn.fam`), sinh, già, mất theo năm.
- Hoàng đế trong sự kiện là chính vua (`G.emperorNpc()`, ref `emp:`), không phải NPC thường.
- Tranh ngôi chỉ giữa hoàng tử, thân vương từ 16 tuổi, tham vọng 60, tài hoặc mưu 55, tối đa bốn người; mỗi phe quan phò một người.
- Gặp hoàng tộc chỉ ở dịp hợp lý (yến cung từ Ngũ phẩm ở kinh, đại lễ từ Tứ phẩm). Cốt truyện Phò mã (hai đường: tự chủ động `pc_*` và triều đình chọn `pc_c0`), Tú nữ, Vương phi.
- **Triều đình sống thật:** tai mắt vua theo khu (kinh gắt nhất); phe quan là người giữ ghế thật, đấu đá mỗi năm; quyền quý thân từ 25 đỡ, ghét từ −25 chặn; quan tham che ổ cướp; tiến cử chỉ giảm sức ép, không vượt luật bậc.
- **Đông xưởng** (`S.dx.pow`) theo độ nghi kỵ vua; **quân hộ đời đời** (cứ 20–25 năm một người nhà thật nhập ngũ); **Thiết khoán** thoát tru di một lần, vua mới có thể thu hồi.
- **Quốc công Phạm Nhật Vượng** có hồ sơ và sự kiện riêng.

**Ân oán họ Phạm** (`ARC.pm`)
- Mở khi nhà có quan văn từ Ngũ phẩm, từ năm 8; hai chương, bảy đường, kết E1–E8, báo thù đời sau; tiến độ ẩn hoàn toàn.
- Kiên lúc mở chuyện không quá 48 tuổi; vào nội các sớm nhất 10 năm sau, Thái sư 8 năm nữa; Kiên vào nội các mà chưa khép thì nhà bị chặn Nhất phẩm văn; khép E1–E5 thì mỗi quan nhà thêm một bậc.
- Câu nối họ Phạm chỉ gắn vào sự kiện khớp chủ đề, cách 12 tháng, kèm một dòng tác dụng nhìn thấy. Có thư Thái phi sau E1, E2, E5 và chiếu rửa oan sau E8.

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

**Bản đồ, nước, chiến tranh**
- Bản đồ 62 khu, chín nước (Đại Nguyễn ở giữa, tám tiểu quốc xưng vương, tên đổi theo thế giới); một khối đất liền, chỉ chiếm khu giáp ranh, mỗi nước còn liền một khối, kinh đô không mất, mỗi nước ít nhất ba khu.
- Tiểu quốc đủ chín phẩm, ít ghế theo số khu; người ở nước nào làm quan nước đó; lời kể đổi đúng mức vương (`BN_LOI`); 96 chuyện chỉ của Đại Nguyễn không xảy ra ở tiểu quốc; mỗi nước hai chuyện riêng `vqn_*`; vương triều tiểu quốc là người thật.
- **Việc chiến sự ngẫu nhiên** (`w63_thue_luong`, `w63_giac_tran`, `w63_chay_loan`, `w63_ti_nan`) có hồi chiêu ở `FIXCD`; nhà có quan, ngự y, quan võ từ Bách hộ hay có tước không gặp hộp lính huyện về xóm thu thuế binh (vẫn chịu thuế binh theo quý) (d.1.5.116).
- Chiến tranh có nguyên nhân (thiên tai biên, mùa thu kỵ binh, triều rối, thù cũ, lý do kinh tế); vừa hòa thì 5 năm không đánh lại; căng thẳng nổ thành xung đột biên giới (biên giới giữ) hoặc tuyên chiến (phải có đất đổi chủ, mỗi bên tối đa hai khu); nước thừa đất yếu đi, nước mất đất mạnh thêm.
- **Hòa ước nhiều điều khoản** (d.1.5.123, Tin 75, `world-hoauoc.js`, `ev-d15123a.js`): hết chiến tranh thì ngoài cắt đất còn ký hòa ước theo thế thắng (bên nhận đất luôn là bên thắng): ngang ngửa chỉ đền tạ lỗi; hơn thì bồi thường bạc theo thuế năm bên thua, trả ngay tới 40%, còn lại góp ba năm, kèm nộp lương; hơn rõ thêm cống hằng năm 8% thuế trong 6 năm; đè bẹp 12% trong 10 năm, con tin 5–10 năm, hay gả công chúa. Bạc, lương chuyển thật giữa hai quốc khố (khố âm thì thuế tự tăng). Đại Nguyễn thua thì con tin, công chúa là người thật trong hoàng tộc; thắng thì nhận công chúa nước kia làm phi. Khố bên thua âm sâu thì chỉ nộp nửa, phần thiếu thành nợ; nợ quá 30% thuế năm thì bên kia nổi giận (căng thẳng tăng, thành nguyên cớ chiến tranh, giữ con tin lâu có thể giết); đang giữ con tin hay có hòa thân thì ngại đánh; đánh lại thì hòa ước bỏ. Quan văn từ Ngũ phẩm ở kinh có thể đi sứ (`hu_su_than`: đòi cứng, mềm mỏng, lót tay hay nhận lễ; đổi thật tiền còn phải nộp và phần cống); nước nhà thua, khố âm thì nhà từ Hương thân bị xin góp bạc (`hu_quyen_gop`, bạc vào quốc khố). Test `tools/test-hoauoc.js`.
- **Mỏi mệt chiến tranh** (d.1.5.129, chủ dự án chọn 15/12, `world-moi.js`, `ev-d15129a.js`): mỗi nước có độ mỏi 0–100; đang đánh +1 mỗi tháng, khố âm +0,5, vỡ nợ +0,5, mỗi khu đang bị chiếm +0,35; hết đánh −1,5. Từ 30 (k = (mỏi − 30)/70): mỗi tháng lòng dân −0,3k, trật tự −0,2k mọi khu, quân đào ngũ 0,5k phần trăm; mỗi năm thất thu 10k phần trăm thuế, người nhà đi lính tâm trạng −5k; nguyên cớ chiến tranh nhẹ đi (`w_cause`). Từ 75 mỗi tháng 5–17 phần trăm buộc giảng hòa; bên mỏi là bên thua: chỉ bên ấy cắt đất (`w.moiThua` ở `ketCuc`), hòa ước tính như cạn lương. Tin khi mỏi vượt 40 và 70. Người nhà: `mm_dan_oan` (gia chủ, mỏi từ 40: phát gạo, khuyên dân, làm đơn xin bãi binh, đóng cửa; lòng dân, trật tự khu đổi thật), `mm_dao_ngu` (lính bậc thấp, mỏi từ 50, đồng đội thật rủ trốn: trốn về thì rời quân ngũ hay bị bắt đánh trượng, ở lại, báo thượng quan), `mm_trieu_nghi` (quan văn từ Ngũ phẩm ở kinh, mỏi từ 55: chủ hòa thành thì 6 tháng thêm 20 phần trăm mỗi tháng giảng hòa, chủ chiến bớt mỏi 6, im lặng). Đo 30 năm ba ván: mỏi lên 36–77 tùy cuộc chiến. Test `tools/test-moi.js`.
- **Liên minh thật** (d.1.5.130, chủ dự án chọn 15/12, `world-lienminh.js`, `ev-d15130a.js`): minh ước phòng thủ hai nước, hạn 10 năm, mỗi nước tối đa hai đồng minh, mỗi năm tối đa một minh ước mới; ký khi chung một mối đe dọa rõ (cùng giáp nước đang căng thẳng từ 50, vừa đánh trong 10 năm, hay mạnh hơn hẳn) và hai nước không vừa đánh nhau. Bị đánh thì đồng minh được gọi một lần: giữ tín thì đem quân giúp (cộng sức tới 14 trong `BN_CT.suc`, tốn bạc, quân, thêm mỏi), gửi lương nửa vời (uy tín −5), hay bỏ mặc (minh ước tan, uy tín −25, cấm kết lại 15 năm, bên bị bỏ có nguyên cớ chiến tranh); đang có chiến sự khác thì miễn. Đồng minh bên thắng uy tín +10, gia hạn. Răn đe nhẹ: đồng minh giáp biên nước kia thì nguyên cớ −0,2; hai nước đồng minh −1. Bảng Thế giới có mục Minh ước, dòng chiến tranh ghi nước nào đem quân giúp. Nước nhà: quan văn từ Ngũ phẩm ở kinh đi sứ kết minh (`lm_su_ket`: thuyết, nhún gánh lương, lót tay, xin thôi) và được hỏi khi đồng minh xin viện binh (`lm_vien_binh`: xuất quân, gửi lương, hoãn binh là bội ước thật). Đo 5 ván 50 năm mỗi chế độ, mỗi chế độ một trang: tắt 11 cuộc chiến, bật 13; ký 3–16 minh ước, đồng minh giúp 0–3 lần. Tắt bằng `S.lmTat`. Test `tools/test-lienminh.js`.
- **Tù binh** (d.1.5.131, chủ dự án chọn 15/12, `world-tubinh.js`): mỗi tháng chiến tranh mỗi bên bắt khoảng 0,04 phần trăm quân bên kia (`w.tb`, trừ thật vào quân); hết chiến tranh đổi ngang số, phần dư bên thắng giữ thì bên thua chuộc 3 lạng mỗi người từ quốc khố (tối đa ba phần mười khố), phần dư bên thua giữ thì trả hết; tù về thành quân lại; dòng chiến tranh ghi số tù mỗi bên giữ. Người nhà đi lính: lúc chiến sự 40 phần trăm lần tử trận thành bị bắt sống (`c.flags.tuBinh`, `away` vẫn là `army`): không bổng, không lập công, không xét thăng, không về phép, không mối, không hồi sức doanh trại, tâm nền −18, sức −1 mỗi tháng, chết trong ngục 0,25 phần trăm mỗi tháng; chỉ gặp chuyện trong ngục (`e.tb`, lọc ở `pickEvent` và `G.dt.chan`). Hộp: `tbb_giam` (trốn, nhẫn, kết thân lính canh là NPC thật, khai tin quân), `tbb_chieu_du` (quan coi ngục NPC thật chiêu dụ: giả nhận, cự tuyệt, nhận thật), `tbb_chuoc` cho gia chủ (trả đủ, mặc cả, dâng đơn xin vào danh sách đổi tù, người nhà võ từ 90 lẻn sang cứu). Hết chiến tranh được đổi về; nước nhà thua thì 35 phần trăm bị giữ lại 1–4 năm chờ chuộc, trừ người đã có đơn. Ra tù nghỉ trận 6 tháng; đã khai tin quân thì 30 phần trăm thành án Thông địch nhẹ hai bậc. Tắt bằng `S.tbTat`.
- **Gián điệp** (d.1.5.131, `world-giandiep.js`): cặp nước giáp biên đang thù (căng thẳng từ 40, đang đánh hay vừa đánh trong 10 năm) nuôi mạng tai mắt hai chiều `S.w.gd` 0–100, lớn 0,4 mỗi tháng (đang đánh 0,8, khố âm ba phần mười), hết thù tàn 0,3; bị bắt theo mức/4000 mỗi tháng (mạng −20 đến −35, căng thẳng +5, có tin). Mạng hơn bên kia cộng sức trong chiến tranh tới 5 (`BN_CT.suc`). Người nhà: `gdi_bat_gian` (quan có ghế ở khu biên giáp nước thù hay nha dịch ở đó, mạng địch từ 30; kẻ bị nghi là NPC thật, 70 phần trăm đúng là gián điệp: bắt ngay, bám theo lần ra cả ổ, cho tin giả lọt tới, nhận tiền lờ đi khi liêm dưới 40), `gdi_moi_chao` (hàng rong, chủ cơ sở, tiêu sư, lái đò, tiểu nhị, thư lại ở khu biên, mạng địch từ 20: nhận, báo quan, giả nhận dụ cả đường dây, đuổi đi), `gdi_hai_mang` (tù binh đã giả nhận làm nội gián: kể thượng quan, giữ im, làm thật, đưa tin giả). Người làm gián điệp thật nhận bạc mỗi tháng, mỗi năm 12 phần trăm bị lộ thành án Thông địch (Công đường); người giữ im lời hứa với giặc mỗi năm 5 phần trăm bị tố. NPC nước ngoài không thuộc danh gia trong nước (`noHouse`). Tắt bằng `S.gdTat`. Test `tools/test-tubinh.js`.
- **Thủy chiến** (d.1.5.132, chủ dự án chọn 15/12, `world-thuy.js`): nước có khu ven biển nuôi thuyền chiến thật (`S.kt.n[n].thuyen`), đóng 800 lạng mỗi chiếc từ quốc khố, khố âm thì hư 8 phần trăm mỗi năm. Hai nước đánh nhau mà cùng có biển thì cứ 5–10 tháng một trận, báo trước một tháng: theo số thuyền, tài người cầm quân thật (ghế thủy sư trước, rồi ghế võ ở khu ven biển), bên giữ bờ lợi 15 phần trăm, cộng phần người nhà góp. Thua mất 20–35 phần trăm thuyền, mỗi thuyền chìm mất 60 quân; thắng thì làm chủ mặt biển 4–9 tháng: cộng 4 sức trong `BN_CT.suc`, bên kia mất tiền buôn biển, cảng kém thịnh; bên đánh thắng cướp kho lương khu ấy. Không chiếm đất qua biển. Hộp: `thc_tran` (lính ở khu ven biển hay ghế thủy sư: thuyền đầu, thuyền lửa, tải lương, giữ giữa; ghế thủy sư thêm chờ nước ròng), `thc_phong_toa` (nhà buôn ở khu ven biển bị chặn), `thc_cuop_bo` (nhà ở khu bị cướp bờ). Tắt bằng `S.thuyTat`.
- **Vùng cát cứ** (d.1.5.132, chủ dự án chọn "Vùng cát cứ" 15/12, `world-lykhai.js`): vẫn chín nước. Khu không phải kinh đô mà lòng dân dưới 35, trật tự dưới 38, đất mới đổi chủ hay đang đói, cộng nước đang rối, thì mỗi năm 2–22 phần trăm (hai mươi năm đầu một nửa) người giữ ghế cao nhất ở đó (người thật, không phải người nhà) đứng lên cát cứ; mỗi nước tối đa một, thiên hạ tối đa hai. Thuế khu ấy không về quốc khố, một phần quân theo thủ lĩnh, nước mẹ bớt 4 sức, nhà ở đó chịu thuế nặng hơn một phần tư. Triều đình cứ 4–7 tháng đánh một trận (hao quân, bạc, dân thật); thế về 0 thì thủ lĩnh bị chém; vua nhân đức hay thua hai trận thì cho tự trị 15–25 năm (nộp nửa thuế); từ ba năm mà thế từ 85 thì theo nước giáp ranh (`doiChu`, căng thẳng +30). Hộp: `lk_nha` (góp lương, báo tin triều đình, khuyên xin tự trị, đứng ngoài), `lk_quan` (theo, giả theo mở cổng, giữ ấn), `lk_trieu_nghi` (dẹp, tự trị, phát chẩn từ quốc khố thật, nói nước đôi). Đã chọn phe thì chịu kết cục: theo mà bị dẹp thì ra Công đường (quan là Mưu phản nhẹ một bậc, dân là Chứa chấp tội phạm), theo triều đình mà dẹp được thì có công. Đo 5 ván 50 năm: 0–7 vùng mỗi ván. Tắt bằng `S.lkTat`. Test cả hai: `tools/test-thuylk.js`.
- Đất đổi chủ: ghế quan theo nước mới; quê bị cắt thì nhà chọn ra hàng, ở lại làm dân, hay bỏ chạy.
- Dời nhà theo đường: cả nhà 600 dặm/tháng, biển 900, địa hình khó chậm 25%, đông bắc chậm thêm; đang đi thì không làm ra tiền, khoảng 38%/tháng gặp trở ngại; sang nước khác phải từ chức và xin giấy thông hành.
- **Bản đồ vẽ mực** ở trang Thế giới (cột trái luôn bảng màu giấy sáng, kể cả máy để chế độ tối). **Vẽ bằng một canvas cỡ khung nhìn** (d.1.5.122, Tin 75 "mượt như những trang khác"; không còn lớp SVG): ảnh nền, ô ảnh cao, lãnh thổ, nét, vòng vẽ vào canvas đệm rộng hơn khung, lúc kéo, phóng chỉ dời ảnh đệm, buông tay mới vẽ lại; nét dài chia ô 300 dặm, chỉ vẽ ô đang thấy; dấu và nhãn vẽ mỗi khung, chỉ phần trong khung; bấm, rê chuột tìm dấu bằng tọa độ; bàn phím: mũi tên dời, cộng trừ phóng, 0 về nhà, Enter chọn dấu gần giữa khung. Đo không GPU: kéo 16 ms mỗi khung, không khung nào quá 33 ms (SVG cũ 19 ms, chậm nhất 134 ms). Công cụ đo và thử `tools/do-ban-do.js`; test đọc dấu qua `BN_WMAP.dbg`. phóng, kéo, thu nhỏ thấy cả bản đồ; cột thông tin bên trái (chỗ chọn rồi khu, thế lực, vương triều); vòng đỏ chỗ đang chọn; ký hiệu điểm bấm 26 điểm ảnh; nhãn chồng thì ẩn nhãn kém quan trọng; mọi nhãn vẽ sau mọi dấu, vướng dấu nơi khác thì lật lên trên dấu của mình, viền giấy dày để đọc được trên núi (d.1.5.136).
- **Chỉ hiện điều đã biết:** mức biết 0–3 cho dân, kho, binh theo thân phận và nơi người nhà đang ở; tin trễ theo đường (dân 450 dặm/tháng, quan văn 1.500, quan võ 1.200); giá, thế lực, vương triều tiểu quốc cũng chỉ hiện khi đã biết.
- Số liệu làng, trấn, thành sinh từ kinh tế khu; thành có quân, kho, ngân khố, tường, cổng, sĩ khí, quan; người đứng đầu theo hạng nơi (làng trưởng làng, trấn Tri huyện, thành quan văn địa phương cao nhất) là NPC thật.
- Kinh đô giàu nhất nhờ tào vận (đoàn thuyền xe thật, có thể bị cướp hay cắt đường), Thái thương và kho bạc triều đình.
- **Quân trên bản đồ:** doanh trại ở khu kinh và khu biên; chiến dịch là đạo quân thật đi trên đường, có chủ tướng là người giữ ghế võ cao nhất, dã chiến, vây thành, hao lương và người thật; chủ tướng NPC thắng thì lên võ, thua có thể chết hay bị thương. Người nhà quan võ theo đạo quân chọn vai (tiên phong, lo lương, hậu quân, theo hàng; chủ tướng chọn cách hành quân). Bản đồ hiện đạo quân theo tin đã tới tay.
- **Đoàn người có lộ trình** (`world-lo.js`): thương đoàn, quan đi nhậm, sứ đoàn, toán cướp, đệ tử phái, tào vận; đi vào khu nhà thì gặp hộp, mỗi đoàn một lần, cả nhà cách 6 tháng; thương đoàn một người gặp lại cách ít nhất 5 năm (`FIXCD` `wlo_buon`, Tin 72); toán cướp có thể bị chặn theo trật tự khu.
- **Thế lực trên bản đồ** (sơn tặc, cướp biển, bang hội, hội giáo, môn phái…): đóng ở khu đúng địa hình, có người đứng đầu và ba người dưới là người thật; quan hệ với nhà −100 đến 100 (từ 30 không bị gây sự, từ 60 che chở); tự tìm tới nhà cách 18 tháng; phe võ tìm so tài chỉ với người theo đường võ (quân ngũ, hiệp khách, tiêu sư, nha dịch, thợ săn, hay đang luyện võ), không với quan văn, 8 năm một lần (d.1.5.112). Gia nhập sơn trại, hội giáo, danh môn chỉ khi thế lực có ở khu và quan hệ từ 30.

**Kinh tế thế giới** (`engine-tg.js`)
- Mỗi khu có dân, đất có hạn, mùa màng, kho, của cải, trật tự, lòng dân; đói sinh lưu dân, cướp, dịch (lây khu kề); mỗi nước có quốc khố, kho lương, quân, thuế theo tính vua; chiến tranh tốn bạc lương, cạn thì bãi binh; ổ cướp lớn lên từ trật tự kém và lưu dân.
- Nhà người chơi chịu giá lúa theo kho khu, thu nhập theo độ thịnh, thuế theo nước; gặp hộp góp tay khi khu đói, dịch, thủy lợi kém, giặc đói. Người chơi chỉ thấy lời tả, không bảng số.
- Quan địa phương giỏi tăng trật tự, thủy lợi; tham làm ngược lại.
- **Mộ dân khai hoang** (d.1.5.120, cách B, `world-mo.js`): mỗi năm khu có quan địa phương tài trung bình từ 68, quốc khố dư, trật tự từ 40 và còn đất hoang thì ruộng khu tăng 0,8–2%, quốc khố trả 3 bạc mỗi mẫu, lưu dân trong khu có chỗ làm ăn; đo 15 năm: 10/62 khu, ruộng tăng trung bình 2,2%. Người nhà làm quan ghế địa phương có khu còn đất hoang gặp `mdk_mo_dan` (cách 4 năm): mở kho khu mộ lưu dân (lòng dân, trật tự, công khảo, rủi ro lưu dân làm loạn), dâng sớ xin bạc, bỏ tiền riêng, để yên; 8–14 tháng sau `mdk_ket` cộng ruộng thật vào khu.

**Giang hồ**
- Ai võ từ 80 cũng đi giang hồ được (Lãng khách); danh xưng thay bậc: Hiệp sĩ (võ 120, danh 175), Đại hiệp (võ 150, danh 600), Võ lâm minh chủ chỉ khi giữ ngôi.
- Số phái theo hạt giống (6–9 chính, 2–4 tà, 2–4 trung lập), mỗi phái ở một khu thật. Chỉ nghề Hiệp khách gặp sự kiện nhập phái; nhập phái thì rèn võ nhanh hơn.
- Minh chủ NPC có từ đầu, chưởng môn chính phái bầu khi minh chủ mất hay già; võ 200 thì 5 năm một lần thách đấu minh chủ. Minh chủ và chưởng môn không làm việc vặt.
- Lên chức trong phái 4 năm một lần xét (Hộ pháp, Trưởng lão, tranh chưởng môn). Đại hội anh hùng: đứng đầu thì nổi danh, không thành minh chủ, thưởng theo phái (chính danh vọng, tà bạc mà mất danh, trung sức phái và võ).
- Tiền bằng bạc thật: bổng theo chức nhân sức phái, tự kiếm theo võ và tiếng; chỗ ở trên núi của phái hay nhà trọ, ngủ nhờ, ngoài trời; nơi ở thật `c.away.p`.
- **Giang hồ phần 2:** nhiệm vụ phái rõ việc, nơi, thưởng; Tàng kinh các đổi công phái lấy võ học; khai tông lập phái (võ 150, danh 1.000, 1.000 bạc), xây sơn môn 5 cấp, chiêu mộ, phân đà; minh chủ mở đường Khởi nghĩa; nhân duyên giang hồ; con của người giang hồ có hộp lúc sinh và khoảng tám tuổi.
- **Chiến tranh phái cách C** (d.1.5.121, `world-phaichien.js`, `ev-d15121a.js`): chỉ nổ ra vì kinh tế (hai phái cùng thu phí một khu, phái cạn kho lấn phái giàu ở gần, tà phái ép dân làm khu sa sút thì chính phái gần đó ra tay, minh chủ hiệu triệu đánh tà phái), giang hồ yên 5 năm mới xét lại; engine-x không còn khai chiến ngẫu nhiên. Đang chiến thì mỗi phái xuất đoàn đệ tử thật (`pchien` của `world-lo.js`) đi trên bản đồ; hai đoàn khác phe cùng khu, khu kề hay chung tuyến thì đụng trận, tới nơi thì đánh người giữ khu; người chết thật trong sổ đệ tử (`BN_WPHAI.tuTran`), thắng cộng điểm chiến. Kết thúc: thắng lấy khu tranh vào vùng thu phí (`sc.ter`, thu nửa phần; khu gốc bị chiếm thì chủ cũ thu nửa) và nửa kho bên thua; thua mất 20–40% đệ tử, dưới 30 người hay sức từ 12 trở xuống thì tan (`sc.tan`, 10 năm chỉ còn tàn dư, thu phí 20%, người nhà mất phái). Minh chủ người nhà có `pcm_xu` (xử tranh chấp trước khi khai chiến), `pcm_hop` (triệu tập võ lâm, giữ yên 2–3 năm), `pcm_le` (thu lễ, tiền lấy thật từ kho phái), `pcm_ta` (đánh tà phái); minh chủ NPC tự hòa giải, thu lễ, hiệu triệu. Người nhà trong phái gặp `phc_tran`; đoàn qua khu nhà thì `wlo_pchien`. Bỏ `gh_minh_chu_viec` cũ. **Phái đã tan không nhận người** (d.1.5.125): nhập môn (`gh_nhap_mon`), chuyển phái (`gh_chien_ket`), chiêu đồ (`gj_*` qua `sectFor`, chọn cố định theo người và tháng để lời kể và lựa chọn cùng một phái), lệnh bài nhập môn đều bỏ phái đang trong 10 năm tàn dư (`phaiSong`). Đo 20 năm: 1–2 cuộc chiến, khoảng 6 trận đụng và 10–38 lần đánh tới nơi mỗi cuộc.
- **Đệ tử môn phái là người thật** (`world-phai.js`): sổ đệ tử có bậc ngoại môn, nội môn, chân truyền; luyện, lên bậc, về quê, xuất sư, chết già, phản môn hiếm, tử trận khi phái đánh nhau; trưởng lão mới lấy từ chân truyền giỏi nhất; gặp nhà thì thành NPC thật; bốn hộp `wph_*`. **Sổ chỉ lưu chi tiết người nổi bật** (mọi chân truyền, tối đa 40 nội môn mỗi phái, người đã gặp nhà, mầm tốt ngoại môn), còn lại là số đếm theo bậc.

**Cốt truyện, kết thúc**
- Tối đa ba đại cốt truyện cùng lúc, ngã rẽ vĩnh viễn, tiến độ ẩn; sự kiện thường góp phần bằng câu nối khớp chủ đề. Sổ `S.led`, ký ức `c.mm`, `S.fm`, nhật ký popup `S.evl`.
- **Bộ máy điều nhịp** (d.1.5.124, Tin 75 "không quá cố định theo một mạch duy nhất", `engine-nhip.js`): đo số hộp và việc nặng (người nhà mất, chiến sự ở nước nhà, thiên tai ở khu nhà) 6 tháng gần nhất so với mức hợp cỡ nhà; yên thì xác suất gặp chuyện đời thường tăng tới 1,8 lần và sự kiện mở chuyện được ưu tiên, yên liền 6 tháng thì lần rút sau chỉ lấy sự kiện mở chuyện; dồn dập thì giảm còn 0,45–1 lần, kỳ ngộ 0,7. Mỗi lần rút đời thường chọn mạch trước (gia đạo, đời sống, kinh tế, xã hội, quan trường, quân ngũ, giang hồ, thời thế, cốt truyện, học hành, theo `meta.d`): mạch lâu chưa có được ưu tiên tới gấp đôi, mạch chiếm quá 35% trong 24 lần gần nhất bị bớt, cỡ mạch lấy mũ 0,6; kỳ ngộ không chia mạch. Tắt bằng `S.nhipTat`. Sự kiện ngẫu nhiên mới phải có mạch trong `events-meta.js` (`tools/addmeta.js`, tiền tố mới vào `BASE`); thiếu thì bị tính là đời sống (d.1.5.127: đo 1.298 sự kiện ngẫu nhiên, vá 18 cái thiếu và 2 cái sai mạch). Đo: đo lại 15/12, ván 30 năm, mỗi lượt một trang mới, 12 lượt mỗi chế độ, tắt rồi bật: hộp mỗi năm 5,6 và 7,1, chuỗi tháng trống dài nhất 13 và 9, độ đa dạng mạch 2,48 và 2,59 bit, mạch nhiều nhất 29% và 28%, tháng dồn từ 4 hộp 1,8 và 2,9; tức là chỉ chắc phần bớt tháng trống, không bớt tháng dồn (`tools/test-nhip.js`).
- Chống lặp chung: sự kiện ngẫu nhiên tối thiểu 36 tháng trong nhà, 120 tháng trên cùng người; sự kiện chỉ một lựa chọn trơn thì ghi thẳng nhật ký.
- **Ba đường lên ngôi** (Quyền thần, Võ quan, Khởi nghĩa): người cầm đầu cần chỉ số hợp đường trên 140, không thì không thắng; đủ địa vị thì 12–24 tháng sau tự kích hoạt; bốn thước đo thế lực, danh nghĩa, tài lực, lộ; nuôi quân 30 bạc/đội/tháng; vỡ nợ 12 tháng thì tan; bỏ hay mất người cầm đầu khóa đường đó 10 năm; cả gia tộc đồng lòng góp sức (`clanSupport`).
- Mưu phản thất bại là tru di; hộp chỉ còn "đưa một người cùng vợ con trốn đi" hoặc "phó mặc cho trời". Tru di quét cả người cưới vào và ở rể; chi xa không liên lụy giữ tiền.
- Lên ngôi: đặt quốc hiệu, niên hiệu, hậu sử tối đa 320 năm, hết game.
- **Kết phụ T4–T11** có 3 chặng, lời đồn mỗi năm chỉ việc cần làm; đủ chặng 3 và giữ đủ năm thì hộp "Thành tựu": đi tiếp nhận thưởng hoặc khép lại. Sử sách ghi 17 kết, mở 6 xuất thân; mọi kết ngoài lên ngôi dùng Hậu sử chung.
- **Gia bảo:** mỗi kết cho một món; mang theo khi tạo ván (1 ô + một ô mỗi 6 kết, tối đa 3); chỉ cộng 7 chỉ số chính cho mọi người trong gia tộc; nút "Gia bảo" ở mép trái Gia phả.
- Chuyện `cv_*` (ý từ tiểu thuyết, không chép nguyên văn) và gia bảo nằm ở file riêng, bỏ được bằng cách xóa file và thẻ script.

## 7. Giao diện

- **Giao diện cũ (ui1) là mặc định**; chủ dự án không muốn màu xanh và kiểu hộp ui2. Chỉ thẻ Gia phả giữ kiểu thẻ ui2 (`body.gp2`); ui2 chỉ khi thêm `?ui=new`.
- Hộp sự kiện một cột; dải tiêu đề trên cùng (tên xuống dòng căn giữa, dòng "loại · tháng năm"); băng thẻ người liên quan một hàng, bấm xem thông tin sơ bộ; không bày chỉ số người khác thành chữ.
- Kết quả hiện thanh chỉ số kèm số và đủ mọi dòng cộng trừ.
- Hồ sơ chia trang (Tổng quan, Tính cách và kỹ năng, Tâm tư, Việc và tiền, Gia đình, Việc nhà; trang rỗng ẩn); danh vọng cá nhân ở đầu.
- Gia phả là thẻ chân dung (nam xanh, nữ hồng, người mất xám). Đất phong là ô từng mẫu.
- **Ảnh vẽ thêm (d.1.5.114, Tin 65):** khuôn nu_15 (tóc điểm bạc, chỉ cho người từ 42 tuổi, `NU_GIA42` trong `ava-anh.js`); vẽ lại nam_15 nhà nho (khăn vải, không mũ vuông), nam_15 quan già, nu_14 nữ quan; thân phận hiếm cho nam_13–15, nu_13–15. Nữ quan đội mũ gọn **không cánh** (vẽ cánh thì model ra cánh chẻ, cánh chim). Tin 66 thêm ba khuôn đủ bộ: nam_16 (râu quai nón, da rám nắng), nu_16 (tóc tết, tàn nhang, khoảng 28 tuổi), nu_17 (bà cụ tóc bạc trắng, chỉ cho người từ 50 tuổi, `NU_GIA50`). **d.1.5.135 (Tin 80)** thêm ba khuôn đủ bộ kèm thân phận hiếm: nam_17 (ông béo hói tóc bạc, chỉ từ 48 tuổi, `NAM_GIA48`), nam_18 (chàng trai trẻ buộc dải đỏ), nu_18 (tết tóc cài hoa, chỉ dưới 40 tuổi, `NU_TRE40`); bù thân phận hiếm cho nam_16, nu_16, nu_17 và nhà sư nam_13. Mũ quan vẽ bằng ảnh mẫu thứ hai (`avatars/klein_test/muquan.js`) thì ra cánh thẳng, cả nữ quan. Tổng 29 khuôn, 829 ảnh.
- **Ảnh đại diện vẽ sẵn** (`ava-anh.js`, `av/<khuôn>/<kiểu>.webp`): một người giữ một khuôn cả đời; kiểu theo tuổi, tâm trạng, trang phục theo nghề và thân phận; nghề y luôn mặc đồ thầy thuốc; phụ nữ từ 28 không mặt trẻ con, dưới 48 không mặt bà cụ; `nam_13` chỉ từ 38 tuổi. Chỉ vẽ thêm khi chủ dự án bảo.
- Thư tay: tin lớn hiện ngay, quan trọng gom 5 năm, thường gom 15 năm, vặt chỉ nhật ký.
- **Ủy quyền theo chính sách** (thẻ "Ủy quyền" trang Gia tộc, `engine-uq.js`): hai nhóm việc (đời thường, con trẻ, nghề; bệnh, thai sản), mỗi nhóm chọn hỏi gia chủ, người gặp tự quyết theo tính, hay theo nguyên tắc nhà (Tiết kiệm, Giữ tiếng, Thận trọng, Dám liều). Việc đã giao chỉ ghi nhật ký; hậu quả lớn vẫn hiện hộp Tin nhà; hộp kết quả sinh vẫn hiện. Luôn hỏi: cốt truyện, kỳ ngộ, cưới, kế vị, chết, công đường, mưu đại sự, lựa chọn được chọn tốn từ 10% công quỹ. Nhóm đời thường chỉ gồm sự kiện ngẫu nhiên, người ở nhà, không gắn nghề quan, lính, giang hồ, y.
- Sử sách có nút xuất và nhập (gộp gia bảo, kết đã đạt).
- **Nút quay lại trong hộp menu** (d.1.5.116, Tin 71): đóng hộp đang mở trước rồi mới mở lại menu, vì `gameMenu` không mở khi còn hộp (trước đây nút Xong của Xuất bản lưu và nút Thôi của Bỏ gia tộc bấm không ăn).
- Màn mở game và icon ấn đỏ 百年世家; icon gia tộc theo chữ Hán của họ (`data-han.js`).
- **Tháng trôi không làm mất việc đang dở** (d.1.5.111, Tin 58): trang vẽ lại giữ khối gập đang mở (`<details>`, như "Thêm điều mới" gia quy) và vị trí cuộn khung con, theo từng trang, cả khi đổi trang rồi quay lại (`uiSave`, `uiLoad` trong `render`). Hộp và hồ sơ đang mở thì đồng hồ tự dừng. Chức năng mới trên trang phải giữ trạng thái mở bằng biến hoặc `<details>`, không bằng DOM tạm.
- **Lưu lúc hộp đang mở** (d.1.5.133): chuyển tab hay tắt màn hình thì game tự lưu; hộp sự kiện, tang, kế vị, sinh, cưới đang chờ chọn được trả về đầu hàng chờ trong bản lưu (`HOPMO`, `HOPGIU` ở `engine.js`), đã chọn rồi thì không ra lại. Hộp trả về mang dấu `hien`: hiện lại thì không xét lại hồi chiêu, điều kiện và không ghi sổ lần hai (d.1.5.136, Tin 81: hộp ngẫu nhiên đã ghi hồi chiêu ở lần hiện đầu nên bị chính nó chặn). Cửa xét mới trong nhánh `ev` của `showPopup` phải dùng `ep`, không dùng thẳng `d._force`. Thử bằng tải lại trang thật: `tools/test-tailai.js`. Loại hộp mới mà lúc hiện chưa đổi gì thì thêm vào `HOPGIU`. Ván mất gia chủ không ai kế thì tháng sau hiện hộp chọn gia chủ; cả nhà đã mất thì khép ván. Test `tools/test-luuhop.js`.
- **Tự lưu** (d.1.5.137, Tin 82): đầu năm, khi chuyển tab, và khoảng 20 giây giờ thật một lần khi đồng hồ chạy.
- **Đi đường** (d.1.5.137): một chuyến dời nhà không gặp lại cùng một trở ngại. **Tên ghế** không ghi số thứ tự. **Ở Thiên Kinh** lời kể đổi "quan huyện" thành "quan phủ" (`doiKinh` trong `ev-d1547c.js`). Nhãn vai `an_nhan` là người mang ơn nhà mình, không phải ân nhân của nhà.
- Dòng phiên bản mờ góc phải dưới (`.verlbl`), bản admin thêm `· admin`.
- Cơ ngơi, Gia tộc không tràn: thẻ triều đình, thời thế, hoàng tộc, cướp ngôi gom vào khối gập. Hộp chọn trường hiện tiềm lực trẻ bằng chữ.

## 8. Bối cảnh, câu chữ

- Triều hư cấu Đại Nguyễn, khai quốc Nguyễn Thành Trung; danh gia gọi "Hoàng Gia, Đào Gia…", mỗi vùng có danh gia riêng.
- Cho phép vật phẩm phương Tây và cây trồng mới.
- Giữ xưng hô đúng vai vế; không viết cứng "ông", "bà" khi chưa biết giới tuổi.
- Lời kể không nhắc người không có thật; chuỗi nhiều bước không tạo người mới thay người cũ.
- Tư tưởng vận hành thế giới học từ tiểu thuyết Cổ Chân Nhân (tám nguyên tắc ở bản lưu trữ), không chép truyện.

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
- Ảnh `AVA2` (`avatar2.js`); `avatar3.js` chưa nối, đã bị thay bằng ảnh vẽ sẵn.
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
16. **Người thật mà nhiều thì tính chỗ lưu:** sổ mới tăng theo thế giới phải đo `JSON.stringify` lúc mở ván và sau 15 năm; chỉ lưu chi tiết người nổi bật.
17. **Cờ đặt ra phải có chỗ đọc** (d.1.5.101): lời kể hứa hậu quả thì làm hậu quả thật; cờ chỉ ghi chép thì thêm vào `GHI_CHEP` của `tools/check-all.js` kèm lý do.
