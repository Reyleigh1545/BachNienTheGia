# Kế hoạch: ba giai đoạn gia tộc, giàu nghèo, thể diện

Lập ngày 10/12/2026 từ Tin 58 và Tin 59 (`y-kien-chu-du-an.md`). **Chưa làm.** Chủ dự án dặn: lưu lại trước, hiện tập trung sửa lỗi và chơi thử bản sẵn có; đây là đợt nâng cấp lớn, đổi cả gameplay, nên làm sau khi game ổn định. Khi làm thì **làm thành bản riêng ở admin để test trước**, bản thường không đổi cho tới khi chủ dự án duyệt.

Mọi con số dưới đây là đề xuất. Chỗ đánh dấu **[chốt]** chủ dự án phải chọn trước khi code. Con số khác vẫn đổi được khi đo.

---

## 0. Ý chung

- Tiền quyết định đời sống, địa vị quyết định chỗ đứng. Tiền không tự làm nên địa vị: phú thương giàu mà vẫn bị coi thường; quan, tước, danh và thứ vua ban mới là địa vị.
- Mỗi giai đoạn đổi **thứ người chơi phải lo**. Việc của giai đoạn trước không mất mà tự chạy, chỉ ghi nhật ký; hỏng to thì mới hiện hộp.
- Mục tiêu nhịp chơi: chơi hết việc ở tốc độ x1 mà không phải dừng. Số hộp mỗi năm (đo bằng bot, tính cả hộp engine và sự kiện): giai đoạn 1 khoảng 12, giai đoạn 2 khoảng 8, giai đoạn 3 khoảng 5.
- Giữ luật đã chốt. Chỗ nào kế hoạch chạm luật cũ thì ghi rõ ở mục 10.

---

## 1. Cách làm ở admin

- **Tệp mới, chỉ nạp ở `admin.html`** (giống cách `ui2` từng làm): `tools/make-admin.js` chèn thêm thẻ script.
  - `engine-gd.js`: gói ENGX. Gồm tính giai đoạn, tự giao việc vặt, lựa chọn theo túi tiền, đói kém, thể diện, khinh thương, đồ ngự ban.
  - `engine-gdt.js`: gói ENGX. Gồm trang Thanh thế, trang Đại sự.
  - `ev-gd1.js`, `ev-gd2.js`…: sự kiện mới (đói, giặc, dèm pha, khinh thương, họ hàng nhờ cậy, ngự ban).
- **Cờ:** `BN_ADMIN.gd` mặc định bật ở admin, tắt bằng `?gd=0` để so với bản cũ trên cùng save.
- **Engine chỉ thêm móc**, móc nào cũng kiểm `ENGX.fn.gdX` có hay không. Bản thường không nạp tệp nên chạy y như cũ. Các móc:
  - trong `tick` tháng: `gdMonth()`;
  - trong `tick` năm: `gdYear()`;
  - trong `pregPopup`, `birthPopup`, `sickPopup`: `gdOpts(kind, options)` trả về danh sách lựa chọn đã lọc;
  - trong `uqGiao` và `uqMuc`: `gdMuc(nhóm)` cho mức tự giao mặc định theo giai đoạn;
  - trong `cf()`: `gdFame(v, lý_do)` nhân danh vọng (khinh thương);
  - trong `hhExpense`: `gdAn(h, parts)` nhân phần ăn theo giá lương thực;
  - trong `PAGES`: hai trang mới, điều kiện mở do `engine-gdt.js` cấp.
- Trạng thái lưu ở `S.gd` (`{k, t, up, down, du, an, ngu:[], tieng:[]}`), kích thước dưới 2 KB.

---

## 2. Giai đoạn và mốc chuyển

Ký hiệu:
- `chi` = chi tiêu một tháng của nhà chính (`hhExpense(mainHH())`, tổng các phần);
- `thu` = thu nhập tháng của nhà chính;
- `dự trữ` = `S.money / chi` (tính bằng số tháng).

| Giai đoạn | Tên hiện cho người chơi | Người chơi lo |
|---|---|---|
| 1 | Lập nghiệp | miếng ăn, nghề, bệnh, có cho con đi học không |
| 2 | Dựng danh | danh tiếng, quan hệ, người làm quan, thể diện |
| 3 | Đại sự | giữ thế, chống hoạn nạn, mưu đại sự hoặc giữ vọng tộc |

**Lên giai đoạn** (xét mỗi tháng, mỗi lần chỉ lên một bậc, phải ở giai đoạn hiện tại ít nhất 12 tháng):
- **1 → 2:** đủ cả ba điều [chốt]:
  - gia thế từ Tiểu hộ khá giả (`tierNow() >= 2`);
  - dự trữ ≥ 24 tháng;
  - 12 tháng liền có `thu > chi` (đếm ở `S.gd.du`).
- **2 → 3:** một trong hai điều [chốt]:
  - giữ gia thế từ Thế gia (`tierNow() >= 5`) 24 tháng liền. Luật gia thế đã buộc Thế gia phải có quan từ Tam phẩm, Tướng quân hoặc tước từ Bá tước, nên không thêm điều kiện "chỗ dựa".
  - có người trong nhà đủ điều kiện mở một đường mưu đại sự (`usStatus` của Quyền thần, Võ quan hoặc Khởi nghĩa đúng).

**Tụt giai đoạn** [chốt: có cho tụt không]:
- **2 → 1:** dự trữ dưới 6 tháng suốt 12 tháng liền, hoặc gia thế rơi xuống Thường dân trở xuống.
- **3 → 2:** gia thế dưới Thế gia suốt 24 tháng liền, và không còn ai đủ điều kiện mưu đại sự. Đang mưu đại sự thì không tụt.

**Hộp báo:** lên hay tụt đều có hộp một lựa chọn "Đã hiểu". Hộp kể bằng lời cảnh nhà đổi khác, kèm ba dòng "từ nay":
- việc nào tự giao;
- trang nào mở;
- điều gì bị người ta để ý.

Dòng giai đoạn hiện ở đầu trang Gia tộc, ngay dưới tên họ.

---

## 3. Tự giao việc vặt theo giai đoạn

Dùng lại cơ chế Ủy quyền (`engine-uq.js`): hai nhóm `dt` (đời thường, con trẻ, nghề) và `benh` (bệnh, thai sản); bốn nguyên tắc Tiết kiệm, Giữ tiếng, Thận trọng, Dám liều.

| | Giai đoạn 1 | Giai đoạn 2 | Giai đoạn 3 |
|---|---|---|---|
| Nhóm `dt` | như người chơi đặt (mặc định hỏi) | mặc định **Giữ tiếng** | mặc định **Giữ tiếng** |
| Nhóm `benh` | như người chơi đặt | như người chơi đặt | mặc định theo **mức hợp** (mục 6) |
| Chọn trường cho trẻ 6, 10, 14 tuổi | hộp | tự chọn: trường tốt nhất hợp tiềm năng mà học phí ≤ 15% `thu` | tự chọn |
| Chọn nghề tuổi 16 | hộp | hộp | tự chọn theo tính, gia quy, nghề nhà đang thiếu |
| Nhắc lập gia quy mỗi năm | hộp | một dòng nhật ký | một dòng nhật ký |

Chi tiết:
- Khi vào giai đoạn 2 mà nhóm `dt` đang để "hỏi", hộp báo hỏi thêm một lần: "Giao việc vặt cho người nhà theo nguyên tắc nhà?" (Giữ tiếng / vẫn hỏi ta). Người chơi đổi lại được bất cứ lúc nào ở thẻ Ủy quyền.
- **Luật "luôn hỏi" giữ nguyên:** cốt truyện, kỳ ngộ, cưới, kế vị, chết, công đường, mưu đại sự, lựa chọn tốn từ 10% công quỹ.
- **Thêm vào luôn hỏi từ giai đoạn 2:** sự kiện dẫn tới mất danh vọng gia tộc từ 5. Có danh rồi thì danh là thứ phải tự quyết.
- **Thư nhà:** việc tự giao gom vào thư cuối năm, như hiện nay.

---

## 4. Lựa chọn theo túi tiền

**Nhà nghèo** = mức sống của hộ là Kham khổ hoặc Đạm bạc (`h.life <= 1`) **và** dự trữ dưới 3 tháng. Luật chỉ áp cho hộp của engine và danh sách sự kiện bệnh ghi rõ dưới đây. Sự kiện khác để đợt sau.

### 4.1 Bệnh (13 sự kiện `BN_BENH`, `ill_chua`, `tie_thay_tham`)
- Nhà nghèo **không thấy** lựa chọn trả tiền có giá lớn hơn 50% `chi`. Thay bằng **"Vay mượn mời thầy"**:
  - nợ = giá × 1,3, trả dần 12 tháng qua cơ chế nợ đang có;
  - nhà đang nợ quá 6 tháng `chi` thì không vay được.
- Luôn có **"Cắn răng chịu"** và **"Thuốc dân gian"**. Sự kiện nào thiếu thì thêm.
- **Thuốc dân gian hợp bệnh** (bảng ẩn, người chơi chỉ biết sau khi dùng; nhật ký ghi "thuốc lá không hợp bệnh này"):

| Hợp: tỉ lệ thành như hiện tại | Nửa hợp: ×0,6 | Không hợp: ×0,2 |
|---|---|---|
| tiêu chảy, cảm lạnh, sốt co giật nhẹ, vết thương nhiễm | kiết lỵ, ốm vặt, ốm ở nơi xa | ho lao, đậu mùa, chó dại, uốn ván, dịch |

- `sickPopup` (sức cạn): nhà nghèo không có "Nghỉ dưỡng, uống thuốc" mà có **"Nghỉ ở nhà, người nhà chăm"**:
  - mất thu nhập 6–12 tháng;
  - hồi sức bằng nửa mức có thuốc;
  - một người nhà khác tâm trạng −1 mỗi tháng.

### 4.2 Mang thai (`pregPopup`)
Hiện có ba mức: Như thường lệ, Bồi bổ 180 đồng/tháng, Mời thầy 540 đồng/tháng. Khi làm phải kiểm hiện mang thai có giảm thu nhập không.

**Nhà nghèo:**

| Lựa chọn | Thu nhập người mẹ | Rủi ro sinh khó | Khác |
|---|---|---|---|
| Vẫn đi làm như thường | 100% | +0,08 | sức −2 mỗi tháng ở 3 tháng cuối |
| Làm việc nhẹ, người nhà đỡ đần | 50% | +0,03 | một người nữ khác từ 14 tuổi ở nhà, tâm trạng −1 mỗi tháng; không có người như thế thì không hiện lựa chọn |
| Nghỉ hẳn ở nhà | 0% | −0,03 | |

**Nhà từ Đủ đầy:**
- giữ ba mức cũ;
- "Như thường lệ" đổi tên thành "Vẫn lo việc như thường", thu nhập 100%, rủi ro +0,04;
- bồi bổ và mời thầy thì thu nhập người mẹ 0% trong 3 tháng cuối.

### 4.3 Đỡ đẻ (`birthPopup`)
- Nhà nghèo chỉ thấy: "Tự đỡ ở nhà", "Bà mụ trong làng", "người nhà làm nghề mụ đỡ" (nếu có).
- "Bà đỡ có tiếng" và "Thầy thuốc giỏi" hiện khi dự trữ ≥ 3 tháng.

### 4.4 Trẻ nhà nghèo phụ việc
- Trẻ 8–15 tuổi ở nhà nghèo, chưa đi học: mặc định `school='viecnha'` (đã có trong `SCHOOL`: chi ăn ×0,6, sức +1, EQ +1).
- **Thêm tiền góp** cho mỗi trẻ phụ việc: 60 đồng/tháng từ 8 đến 11 tuổi, 120 đồng/tháng từ 12 đến 15 tuổi, nhân hệ số sinh hoạt theo nơi (làng 0,85, trấn 1, thành 1,35).
- Nhà từ Đủ đầy: mặc định đi học như hiện nay; không có tiền góp.

### 4.5 Dốc vốn cho con học
Khi chọn trường cho một đứa trẻ mà học phí (kể cả trọ) lớn hơn 20% `thu`, hiện hộp "Dốc vốn cho con học" với năm lựa chọn:

| Lựa chọn | Tác dụng |
|---|---|
| Cả nhà sống kham khổ hơn | mức sống hộ hạ một bậc trong 3 năm; cả nhà tâm trạng −3 một lần; đứa trẻ thêm ý chí |
| Bán đồ đạc | được một lần tiền bằng 12 tháng học phí; nhà mất đồ, mức sống giữ nguyên; chỉ một lần mỗi 10 năm |
| Vay họ hàng | nợ bằng 24 tháng học phí, lãi 20%, trả trong 5 năm |
| Cho con học trường rẻ hơn | |
| Thôi, ở nhà phụ việc | |

- Đứa trẻ được dốc vốn mà sau này đỗ hay làm quan thì hộp **Đổi đời** (4.6) mạnh hơn: thêm 10 danh vọng gia tộc.

### 4.6 Đổi đời
- **Khi nào:** lần đầu trong lịch sử họ có người đỗ (từ Tú tài) hoặc nhận một ghế quan, bất kể phẩm. Hộp một lần mỗi ván.
- **Tác dụng:**
  - danh vọng gia tộc +20;
  - làng, phường nể: quan hệ với lý trưởng hoặc người đứng đầu nơi ở +15;
  - mở chuỗi "họ hàng xa nhờ cậy" trong 20 năm, cứ 24–48 tháng một lần (sự kiện mới `gd_ho_nho`), người nhờ là NPC thật có họ.
- **Các lời nhờ của họ hàng:**

| Lời nhờ | Nhận | Từ chối |
|---|---|---|
| Cho ở nhờ | tốn 1 tháng `chi`, quan hệ +10 | danh vọng gia tộc −3, tiếng "quên gốc" |
| Xin việc | cần có quan hay cơ sở; được người làm rẻ nhưng kém | như trên |
| Xin tiền | giá theo thang thể diện `mm(10)` | như trên |

---

## 5. Đói kém, giá lương thực, chiến tranh với dân

### 5.1 Giá lương thực vào chi tiêu
Đã có giá lúa theo kho khu (`engine-tg.js`). Thêm:
- **Phần ăn trong chi sinh hoạt theo mức sống:** Kham khổ 70%, Đạm bạc 60%, Đủ đầy 45%, Sung túc 30%, Xa hoa 20%.
- **Công thức:** `sinh_mới = sinh × (1 − phần_ăn + phần_ăn × hệ_giá)`, trong đó `hệ_giá = giá lúa khu / giá thường`, chặn trong 0,7–3.
- Muối, rau, thịt đi theo cùng `hệ_giá` (không có giá riêng).
- **Hiện ra:** dòng tiền hiện "Cái ăn đắt gấp x lần" khi `hệ_giá ≥ 1,3`.

### 5.2 Nhà hết gạo
- **Khi nào:** công quỹ âm 2 tháng liền, và `hệ_giá ≥ 1,5` hoặc mức sống Kham khổ. Hộp một lần mỗi 24 tháng.
- **Lựa chọn:**

| Lựa chọn | Tác dụng |
|---|---|
| Bán đồ trong nhà | được 2 tháng `chi`; 25% nhà xuống một bậc nhà ở |
| Bán đất | nếu có đất; mỗi mẫu được 50% giá mẫu |
| Đi xin | đủ 1 tháng; danh vọng gia tộc −5; người đi xin tâm trạng −5 |
| Gửi một đứa trẻ 8–15 đi ở đợ | đứa trẻ rời nhà 3–5 năm (`away` kiểu ở đợ, đã có); gửi về 60 đồng/tháng; cả nhà tâm trạng −10 |
| Cầu cứu họ hàng hay người quen | qua cơ chế hảo cảm sẵn có; cần quan hệ từ 40 |

- **Không qua được** (công quỹ vẫn âm sau lựa chọn, hoặc hết cách):
  - mỗi tháng người từ 60 tuổi và trẻ tới 5 tuổi có 6% chết đói (nguyên nhân "chết đói");
  - người khác sức −4 mỗi tháng.
  - Dừng khi công quỹ dương hoặc `hệ_giá < 1,2`.
- **Nhà từ Tiểu hộ** không gặp hộp này. Thay vào đó gặp hộp cứu đói việc làng (đã có trong `GIU_CHI`).

### 5.3 Giặc tới
- **Khi nào:** khu nhà ở có đạo quân địch dã chiến hay vây thành (`world` quân trên bản đồ). Mỗi tháng 35% gặp hộp; mỗi đợt chiến sự tối đa 2 lần.
- **Ở thành có tường:** chỉ gặp khi thành đã bị hạ.
- **Nhà có quan từ Lục phẩm hay có tước ở kinh:** không gặp.
- **Thiệt hại khi giặc vào nhà** (chưa tính lựa chọn):
  - kho mất 50–90%;
  - tiền mặt mất 20–60%;
  - 30% nhà xuống một bậc nhà ở;
  - mỗi người 3% chết;
  - con gái 13–25 tuổi chưa chồng 15% bị bắt đi: thành người mất tích, có thể mở chuỗi chuộc người sau đó;
  - phụ nữ trong nhà có thể bị làm nhục: tâm trạng −30, ký ức `bi_giac_lam_nhuc`. **Lời kể viết kín, không tả cảnh.**
- **Lựa chọn:**

| Lựa chọn | Của | Người |
|---|---|---|
| Chạy lên núi trước | kho và nhà mất 70% | chết 1%, không ai bị bắt |
| Giấu người dưới hầm, bỏ của | kho mất 80% | bị bắt 5%, chết 1% |
| Cùng làng chống giữ | xúc xắc theo võ người ra mặt và số gia binh; thắng thì mất 10%, thua thì thiệt như trên | thua thì chết 8% |
| Nộp của xin tha | mất 40% tiền | 80% không ai bị gì |

- **Gia binh** (dự án đã có): mỗi 10 người giảm 10% thiệt về của, tối đa 60%.
- **Nhà giàu** mất cùng phần trăm nên mất nhiều của hơn.

### 5.4 Quân mình trưng thu
- **Khi nào:** đạo quân nhà nước đóng hay đi qua khu, và chủ tướng (NPC thật) có liêm dưới 40 hoặc lương của đạo quân dưới 1 tháng. 25% mỗi tháng, tối đa 2 lần một đợt.
- **Thiệt:** kho mất 20–40%, tiền mất 10–20%. 10% có thêm lính hà hiếp người trong nhà (viết kín).
- **Lựa chọn:**
  - nộp cho yên;
  - kêu lên quan: cần quan hệ từ 25 với quan địa phương thật hoặc người có phẩm; thành thì được trả một nửa, hỏng thì bị ghi thù;
  - giấu của: 50% thoát; lộ thì mất gấp đôi và bị đánh.
- **Miễn:** nhà có quan từ Lục phẩm, có tước, hoặc có người là quan võ trong chính đạo quân ấy.

---

## 6. Thể diện (từ giai đoạn 2)

**Mức sống hợp theo gia thế** [chốt]:

| Bần hộ | Thường dân | Tiểu hộ | Hương thân | Hào phú | Thế gia | Danh môn |
|---|---|---|---|---|---|---|
| không đòi | không đòi | Đạm bạc | Đủ đầy | Sung túc | Sung túc | Xa hoa |

**Xét cuối năm**, theo hộ nhà chính:
- dưới mức hợp một bậc: danh vọng gia tộc −3 × (bậc gia thế − 2);
- dưới hai bậc: gấp đôi.
- Ghi tiếng "keo kiệt" vào `S.fm`. Ba năm liền thì có sự kiện dèm pha `gd_dem_pha` với NPC đối thủ thật (họ khác quan hệ ≤ −30 hoặc người nhớ oán). Không có đối thủ thật thì chỉ ghi nhật ký.

**Việc riêng trong năm**, nhà từ Hương thân:

| Việc | Danh vọng gia tộc |
|---|---|
| người nhà bệnh nặng (sức dưới 30) mà chọn "Cắn răng chịu" hay thuốc dân gian | −2 |
| vợ người nhà mang thai mà "Vẫn đi làm như thường" | −2 |
| con trẻ phụ việc thay vì đi học | −1 |

- Cộng dồn tối đa −10 mỗi năm.
- 30% mỗi việc sinh lời ra tiếng vào trong thư nhà.

**Tiêu đúng mức hợp hay hơn một bậc:** mỗi năm danh vọng gia tộc +1. Không cộng thêm, để không biến tiêu tiền thành đường mua danh.

**Đã có, giữ nguyên:** "Tiêu nhiều lợi nhiều" ở cưới, tang, chăm thai.

---

## 7. Trọng nông khinh thương

Luật gia thế hiện có đã chặn nhà buôn lên Thế gia khi không có quan hay tước (`TIER_GATE[5]`). Phần này lo các bậc dưới và danh vọng.
- **Nhà buôn:** thu nhập từ cơ sở và buôn chuyến chiếm ≥ 60% tổng thu, và nhà không có quan, tước, học vị từ Cử nhân. Xét mỗi năm, lưu `S.gd.thuong`.
- **Danh vọng nhà buôn nhận** từ việc buôn bán (`cf` có lý do mở rộng cơ sở, buôn chuyến, thương hiệu) ×0,5. Danh từ quyên góp, cứu đói ×1,5: tiếng "nhà buôn biết làm phúc".
- **Đường lên Hương thân bằng "hai cơ sở"** (`tierIdx`) [chốt]:
  - (a) giữ nguyên;
  - (b) nhà buôn phải thêm danh vọng gia tộc từ 60 mới được tính.
- **Sự kiện coi thường** (4 sự kiện mới, chỉ nhà buôn, mỗi cái một lần 10 năm):
  - `gd_thuong_thong_gia`: nhà có học chê không gả con;
  - `gd_thuong_quan_lam_kho`: quan sở tại làm khó, đòi lễ;
  - `gd_thuong_con_bi_che`: con nhà buôn đi học bị bạn cùng trường chê;
  - `gd_thuong_mua_tieng`: dịp mua tiếng bằng việc nghĩa.
- **Đường thoát** (đã có, chỉ cần gợi ý ở trang Thanh thế): cho con đi học thi; mua chức cửa sau hay nạp tiền xin hàm; quyên góp; cưới vào nhà có học.

---

## 8. Đồ và người vua ban

**Lưu:** `S.gd.ngu = [{id, k, n, t, who, from}]`, hiện ở trang Thanh thế và ở hồ sơ người nhận.

| Loại `k` | Nguồn (chỗ thưởng đã có) | Giữ thì | Ghi chú |
|---|---|---|---|
| Biển ngạch | `vua_ban_bien`, khép E1–E5 họ Phạm, kết phụ | danh vọng gia tộc +2 mỗi năm | treo ở từ đường |
| Áo bào ngự ban | khảo công vượt khi từ Ngũ phẩm, xét công sau chiến sự | danh vọng người nhận +1 mỗi năm, tâm trạng +5 một lần | |
| Ngự bút (chữ vua) | đỗ đầu thi Đình, sớ được khen | danh vọng gia tộc +1 mỗi năm | |
| Kiếm ban | võ quan lập công lớn | lòng quân +5 khi người nhận cầm quân | |
| Ngự thiện | yến cung | một lần danh vọng gia tộc +5 | dùng ngay, không giữ |
| Đai ngọc | phong tước | danh vọng gia tộc +1 mỗi năm | |

- **Có khách tìm đến xem:** mỗi 3–5 năm một sự kiện nhỏ (quan hệ với họ khác +5).
- **Không bán hợp pháp được.** Có lựa chọn bán chợ đen: giá 100 lần đồ thường cùng loại; mỗi năm sau đó 40% lộ.
- **Lộ hoặc làm mất** (cháy, trộm, giặc): tội Đại bất kính trong Thập ác, khung từ cách chức tới lưu đày; đi qua Công đường như các tội khác. Làm mất do cháy hay giặc mà tự tâu thì giảm một bậc.
- **Người vua chọn** (phò mã, tú nữ, được ban hôn): một lần danh vọng gia tộc +30. Người ấy có dấu "người của vua": quan hệ với triều đình +10, và hỏng việc thì tội nặng thêm một bậc.

---

## 9. Trang mới

### 9.1 Trang Thanh thế
- **Mở:** từ giai đoạn 2. Không ẩn lại khi tụt; khi tụt thì hiện dòng "nhà đang sa sút".
- **Thẻ, theo thứ tự:**
  1. **Tiếng tăm:**
     - một câu theo danh vọng gia tộc, 8 mức (từ "chưa ai biết tới" tới "cả nước kính nể");
     - ba lời đồn mới nhất từ `S.fm` (tốt và xấu);
     - nếu là nhà buôn: "người ta vẫn gọi là nhà buôn".
  2. **Người ca ngợi, kẻ đối đầu:** tối đa năm NPC thật mỗi bên (quan hệ ≥ 40 và ≤ −30), bấm mở thẻ.
  3. **Thế gia và phe:** chuyển thẻ thế gia và phe từ trang Gia tộc sang (khối gập ở Gia tộc bỏ).
  4. **Môn khách, gia binh:** số người, phí tháng; chỉ xem, quản lý vẫn ở trang Đất phong.
  5. **Đồ ngự ban, gia bảo.**
  6. **Việc nên làm:** ba dòng gợi ý theo cái còn thiếu để lên bậc gia thế kế tiếp (đọc `TIER_GATE[k].txt` và các điều kiện Hương thân, Hào phú).
- **Trang Gia tộc bớt** các thẻ đã chuyển.

### 9.2 Trang Đại sự
- **Mở:** từ giai đoạn 3.
- **Thẻ:**
  1. **Mưu đại sự:** chuyển thẻ `usCard` từ trang Gia tộc (bốn thước đo, quân, người theo, nút từ bỏ).
  2. **Người có thể cầm đầu:** mỗi đường một dòng, gồm người đủ điều kiện hoặc còn thiếu gì (đọc `usStatus`, `US_NEED`). Không hiện con số tỉ lệ thắng.
  3. **Giữ nghiệp:** vua nghi kỵ bằng chữ, Đông xưởng, Thiết khoán, người trong nhà đang bị đàn hặc.
- Không mưu đại sự thì trang này là "Giữ nghiệp".

---

## 10. Chỗ chạm luật đã chốt (phải hỏi trước)

- Mục 4.1, 4.3: **ẩn** lựa chọn tốn tiền với nhà nghèo. Hiện luật là hiện đủ, chỉ khóa khi thiếu tiền.
- Mục 4.2: thêm thu nhập theo lựa chọn chăm thai. Luật "Tiêu nhiều lợi nhiều" giữ nguyên.
- Mục 3: tự chọn trường, chọn nghề ở giai đoạn sau. Hiện luôn có hộp.
- Mục 7: danh vọng buôn ×0,5, có thể thêm điều kiện cho đường "hai cơ sở" lên Hương thân.
- Mục 6: phạt danh vọng theo mức sống. Gia quy không cộng danh vọng, việc này khác gia quy nên không đụng.

---

## 11. Thứ tự làm (mỗi phần một nhánh, chỉ admin)

| Nhánh | Phần | Mục |
|---|---|---|
| 1 | khung giai đoạn, hộp báo, dòng giai đoạn, tự giao việc vặt | 2, 3 |
| 2 | lựa chọn theo túi tiền: bệnh, thai, đỡ đẻ, trẻ phụ việc, dốc vốn, đổi đời | 4 |
| 3 | giá lương thực vào chi tiêu, hết gạo, giặc tới, quân mình trưng thu | 5 |
| 4 | thể diện, khinh thương | 6, 7 |
| 5 | đồ ngự ban, trang Thanh thế | 8, 9.1 |
| 6 | trang Đại sự | 9.2 |

Sau mỗi nhánh: `tools/check-all.js`, rồi kịch bản `tools/kichban.js` theo hoàn cảnh ở mục 12. Chủ dự án chơi tay ở admin. Duyệt xong cả đợt mới đưa vào `index.html`.

## 12. Đo khi test

- **Nhà nghèo một người** (Bần hộ, làng) 30 năm: số hộp mỗi năm; số lần nhờ thuốc dân gian; tỉ lệ chết vì bệnh so với bản cũ; có thoát nghèo không, năm nào.
- **Vợ chồng nhiều con, nhà nghèo, gặp mất mùa:** số lần hết gạo, số người chết đói. Mục tiêu: có thể chết nhưng không quá 1 người mỗi 30 năm khi chơi bình thường.
- **Nhà buôn giàu** 60 năm: danh vọng gia tộc so với bản cũ, năm lên Hương thân, Hào phú.
- **Nhà quan lên Thế gia:** năm sang giai đoạn 2 và 3; số hộp mỗi năm mỗi giai đoạn (mục tiêu 12, 8, 5).
- **Khu có chiến sự** 10 năm: thiệt hại trung bình theo bậc nhà.
- **Kích thước save** lúc mở ván và sau 50 năm: `S.gd` dưới 2 KB.

## 13. Chỗ chủ dự án cần chốt

1. Mốc 1 → 2 (Tiểu hộ, dự trữ 24 tháng, 12 tháng thu lớn hơn chi) và 2 → 3 (Thế gia giữ 24 tháng hoặc có người đủ điều kiện mưu đại sự).
2. Có cho tụt giai đoạn không.
3. Bảng mức sống hợp theo gia thế (mục 6).
4. Ẩn hẳn hay chỉ khóa lựa chọn tốn tiền với nhà nghèo (mục 4).
5. Nhà buôn: danh ×0,5; đường "hai cơ sở" lên Hương thân giữ nguyên hay thêm điều kiện danh vọng 60.
6. Mức thiệt khi giặc tới (mục 5.3) có nặng quá không.
7. Thứ tự làm (mục 11).
