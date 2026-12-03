# Lỗi giang hồ: tổng hợp từ save "Trình nam 57" và đọc mã (3/12)

Nguồn: `Test result/bach-nien-the-gia_ho-Trình_nam-57.json` (ván 57 năm, một người duy nhất, Trình Kim Tuyên, chết tuổi 74, kết L3 tuyệt tự) và mã `ev-v670j.js`, `ev-v670q.js`, `ev-v6710a.js`, `ev-v6710f.js`, `ev-quan.js`, `engine.js`, `engine-x.js`.
Chưa sửa gì. Chờ chủ dự án góp thêm rồi mới làm (mục 0.13).

Ký hiệu: **[M]** đã xác minh ở mã, **[S]** thấy trong save, **[?]** nghi vấn, cần đo hoặc hỏi.

## Đường đi của người trong save

| Năm ván | Việc |
|---|---|
| 1 đến 17 | Làm tiểu nhị (`tieu`), thi võ cử gần như mỗi năm từ năm 4 đến năm 17 (15 lần, đọc trong nhật ký popup, không thấy đỗ) |
| 17 | Vào Thanh Sơn kiếm phái (`gh_nhap_mon`), tuổi 35 |
| 28 | Hộ pháp |
| 34 | Đại hiệp |
| 37 | Trưởng lão |
| 38 | **Võ lâm minh chủ** (`gh_dai_hoi`), tuổi 56 |
| 38 đến 57 | Vẫn làm Trưởng lão Thanh Sơn, vẫn bị chưởng môn sai việc, vẫn lên lôi đài, thiếu tiền 11 lần; chết ở 74 |
| Cuối | Võ 150, danh vọng 1.630, quỹ nhà 63.839 đồng, tiền túi riêng 0, không vợ con |

## A. Thăng tiến và chức vụ vô lý

1. **Minh chủ không cần đủ điều kiện bậc.** [M] Luật d9.8: Võ lâm minh chủ cần võ 200 và danh vọng 2.000. `gh_dai_hoi` gọi thẳng `lvUp(c,3)`, chỉ đòi bậc Đại hiệp, từ 28 tuổi, thắng xúc xắc 38%. [S] Người trong save là minh chủ với võ 150, danh vọng 1.630, đúng cái luật cấm. - Cái này cũng không phải bug quá lớn, để dạt được ngưỡng võ 200 là vô cùng khó vậy nên việc có thể tạo ra một con đường khác để thành minh chủ võ lâm là điều hoàn toàn có thể chấp nhận được, nhưng vì hiện tại giang hồ không hề có NPC thật nên không có ai cùng tranh giành, không có tranh đấu, không tồn tại người kém hơn hay giỏi hơn vì vậy mà tỉ lệ thắng khá cao
2. **Đại hội "đứng cuối cùng trên đài" không có đối thủ thật.** [M] Chín chưởng môn của hạt giống thế giới không dự, không so võ, không bị so sức phái. Thắng thua chỉ là một lần gieo xúc xắc theo võ và trí của mình. - Đại hội này nên là một sự kiện thực tế hơn, có NPC tham dự, các chưởng môn làm giám khảo, vì có 9 đại môn phái nhưng lại không tồn tại thực tế trên bản đồ, cũng chỉ có qua lời kể vậy nên không có tranh đấu thực, không có qua lại, không có quan hệ giữa các môn phái. Khi gia nhập môn phái thì nhân vật lại vẫn được xem là sống ở nơi cũ, điều này cũng xảy ra khi đi giang hồ, mang cái mác giang hồ nhưng thực tế thì thân xác lại vẫn ở quê, chẳng di chuyển đi đâu, vì vậy mà mới gặp phải các sự kiện ở nơi ở, lại còn có cả sự kiện cấm vệ quân trong khi bản thân chưa hề đặt chân đến Thiên Kinh.
3. **Ngôi minh chủ vĩnh viễn.** [M] `S.gh.lord` đặt một lần, không có hạn, không ai lật, không mất khi từ chối việc. `gh_minh_chu_viec` nói "sẽ quyết định ngôi minh chủ còn bao lâu nữa" nhưng không có cơ chế mất ngôi. Chọn "từ chối" chỉ trừ 8 danh vọng. [S] 19 năm làm minh chủ không lần nào bị thách. - Làm minh chủ cũng chỉ có cái danh, vẫn phải đi làm nhiệm vụ này kia, chẳng có chút phong thái nào của minh chủ, tiền thì chẳng có, có lúc còn nợ nần.
4. **Người đã là minh chủ vẫn làm Trưởng lão một phái và nhận lệnh chưởng môn.** [S] Sau năm 38 vẫn ra `tp_xuong_nui` ("Chưởng môn cử xuống núi", tuổi 64), `tp_phan_do`, `tp_mon_quy`, `tp_nhiem_vu`, `gh_bon_phan`. [M] Chức trong phái (`ghc`) chỉ có `hophap` và `truonglao`, không có chưởng môn, không có chức minh chủ, và minh chủ không bị gỡ chức phái. - Trước khi làm minh chủ, nhân vật đã từng là đệ tử rồi chưởng lão của phái, rõ ràng nói là có bổng lộc nhưng thực tế lại không hề hiện tiền lên trên thẻ ở gia phả, tiền cũng không thấy có, bị âm rất lâu phải đi làm những việc vặt vãnh rồi trộm cướp để kiếm tiền, mà bản thân nhân vật có võ 150 từ sớm, danh tiếng cao, danh hiệu có nhưng dù làm gì đi nữa thì cũng chỉ kiếm được khoảng 1 bạc, không đúng cũng không đáng với võ lực và thân phận. Nhiệm vụ môn phái thì tồn tại như cho có, không biết đấy là nhiệm vụ gì, không biết sẽ kiếm được bao nhiêu, được thưởng gì tất cả chỉ là một sự ngẫu nhiên có sắp đặt. Nói chung, hệ thống môn phái giang hồ quá sơ sài, không có một chút chiều sâu nào, chỉ có sự lặp lại và lặp lại liên tục.
5. **Minh chủ vẫn lên đại hội mười năm để "so tài".** [S] `gh_hoi_dinh_ky` ra ở năm 41, 49, 58 (sau khi đã là minh chủ). [M] Sự kiện không kiểm bậc. Tương tự `jh_dau_vo` ("lôi đài tỉ võ ... mời làm khách khanh"), `jh_luan_kiem`, `jh_hac_dao` ra tới tuổi 74 với người danh vọng 1.600.
6. **"Tăng bậc trong phái" là lời suông.** [M] `tp_tranh_chuc` chỉ làm `gh = max(rk, 3)`, nên người đã từ bậc 3 trở lên không đổi gì mà lời kết vẫn nói "Được nhận vị trí, tăng bậc". [S] Ra 3 lần, cùng một lời, kể cả khi đã là Trưởng lão. Lời hỏi "vị trí đệ tử đứng đầu một đường đang trống" cũng vô nghĩa với người đã là Trưởng lão. Lựa chọn "chạy chọt trưởng lão" cho nhảy thẳng bậc 3 rồi mở đường lên đại hội minh chủ bằng tiền.
7. **Không có ghế thật.** [M] "Trưởng lão qua đời, ghế bỏ trống", "thua một Hộ pháp khác", "hai huynh đệ ngang tài" đều không có người thật nào ở sau. Không có danh sách trưởng lão, hộ pháp của phái.
8. **Chưởng môn không già, không chết, không đổi.** [S] Chín chưởng môn có tuổi trong khoảng 45 đến 69 sau 57 năm ván, không ai quá 70, không ai đổi tên. [M] `S.wr.sects[].age` đặt một lần lúc tạo ván. Chưởng môn không được đưa vào sổ NPC để sống, chết, truyền ngôi.
9. **Sư phụ nguy kịch ba lần, cứu ba lần, cùng một kết.** [S] `gh_su_phu_bien` ở năm 32, 46, 63, mỗi lần "nhớ ơn đệ tử này nhất" và tốn 2 bạc 400 đồng. Không có tên sư phụ, không có thẻ, không bao giờ chết.
10. **Rank bậc phái nhảy bất kể thứ tự.** [M] Bậc `gh` (1 đến 4) bị gán trực tiếp ở nhiều chỗ (`gh_ti_vo` đặt 2, `gh_bi_kip` đặt 3, `tp_tranh_chuc` đặt 3, `gh_dai_hoi` đặt 4); không có hàm thăng bậc chung, nên điều kiện từng chỗ lệch nhau. Chức `ghc` và bậc `gh` là hai trục riêng, có thể mâu thuẫn (Hộ pháp mà bậc `gh` thấp hơn).

## B. Đường đi vào phái

11. **Chỉ vào được 3 trong 9 phái.** [M] `gh_nhap_mon` luôn lấy phái đầu tiên của mỗi nhóm (`ch[0]`, `tr[0]`, `ta[0]`). Sáu phái còn lại không bao giờ nhận môn sinh. Không có lựa chọn "chọn phái nào".
12. **Nhập môn hụt thì mất đường vào phái.** [M] `gh_nhap_mon` là `once:1`; thua xúc xắc "chưởng môn thử tay ba hiệp rồi lắc đầu" thì sự kiện đã tiêu, không có cửa vào lại. [?] cần xác minh `once` có ghi cả khi không chọn.
13. **Tà phái nhận không thử thách, chính phái thử một lần.** [M] Vào tà phái không có xúc xắc, chỉ trừ danh vọng 6; không có cách đối đầu, phản bội, đổi phái.
14. **Không có đường rời phái hay đổi phái.** [M] Chỉ có `ghs='none'` ở lần nhập môn. Chức `ghc` bỏ được ở `gh_bon_phan`, phái thì không.

## C. Tiền và nhà

15. **Quỹ nhà 63.839 đồng mà người duy nhất cứ "hết tiền" 11 lần.** [S] `jh_het_tien` ra 11 lần trong 40 năm giang hồ. [M] Chi giang hồ 240 đồng mỗi tháng (`LIFE[1][1]*1.5`) trừ vào túi riêng; thu chỉ có bổng chức (Hộ pháp `mm(1.5)`, Trưởng lão `mm(4)`), **minh chủ không có bổng**, nghề Hiệp khách `inc:0`. [?] cần đo bổng Trưởng lão so với 240 ở từng bậc nhà. - Đi giang hồ rồi thì còn liên quan gì đến bậc nhà nữa, lúc này phải xem sự lớn mạnh của môn phái mà mình gia nhập. Hơn nữa cần tạo ra một hệ thống môn phái có chiều sâu, có các chức vụ, có tiền, có ngân khố, có kho, có đệ tử, có đủ tất cả mọi thứ mà một môn phái võ lâm thực sự nên có. Tham khảo các tiểu thuyết võ hiệp của Kim Dung mà làm
16. **Người là gia chủ, nhà chỉ có mình, mà "viết thư về nhà xin tiền".** [M] Lựa chọn lấy tối đa `m(10)` từ quỹ, không lấy được nhiều hơn dù quỹ lớn. Không có đường tự rút tiền quỹ cho người đi xa.
17. **"Cướp của nhà giàu bất nhân" trội hơn mọi đường kiếm tiền.** [M] Thắng: túi riêng `m(10..25)`, danh vọng +5 đến +10. Thua: danh vọng −20, sức khỏe −15, "bị quan binh truy nã" nhưng **không có trạng thái truy nã, không có án**. Làm bảo tiêu chỉ `m(4..10)`. Minh chủ danh vọng 1.600 vẫn được chọn cướp. [S] Chọn cướp 6 lần, bảo tiêu 5 lần.
18. **"Về nhà" ở `jh_het_tien` hủy bậc nhưng giữ ngôi.** [M] Đặt `job='none'`, `lv=0`, nhưng `flags.gh` và `S.gh.lord` giữ nguyên. Người ấy vẫn là minh chủ trong sổ, mất bậc nghề, `gh_minh_chu_viec` bị khóa vì đòi nghề hiệp. Ngôi minh chủ không ai nhận được nữa.
19. **Giang hồ chỉ trừ tiền túi riêng, thu nhập không theo thành tích.** [M] Thắng lôi đài, luận kiếm, đại hội đều cộng danh vọng là chính; tiền thưởng là con số nhỏ cố định.

## D. Sự kiện không gắn người, lặp, sai cấp

20. **Toàn bộ chuỗi giang hồ không có người cụ thể** (luật 0.16). [M] Chưởng môn, sư phụ, trưởng lão, huynh đệ, kẻ thách đấu, kẻ phản đồ, bên tranh kiện của minh chủ đều vô danh, không thẻ. Sáu việc `jh_*` cũ (`jh_cuu_nguoi`, `jh_dau_vo`, `jh_luan_kiem`, `jh_hac_dao`, `jh_tieu_dao`, `jh_bi_kip`) cũng vô danh.
21. **Lặp quá dày, cùng lời.** [S] Đếm trong nhật ký popup: `jh_het_tien` 11, `jh_cuu_nguoi` 4, `tp_nhiem_vu` 4, `gh_hoi_dinh_ky` 4, `hk_diet_cuop` 4, và 3 lần mỗi cái cho `jh_dau_vo`, `jh_tieu_dao`, `tp_xuong_nui`, `gh_moi_ket_giao`, `tp_mon_quy`, `gh_bon_phan`, `tp_khai_son`, `hk_luan_kiem`, `jh_hac_dao`, `gh_thach_dau`, `tp_phan_do`, `tp_tranh_chuc`, `jh_luan_kiem`. Lời kết giống hệt mỗi lần (nhìn nhật ký: "Đánh tan bọn gia đinh. Tiếng hiệp nghĩa lan xa" ra ở năm 35, 46, 56).
22. **Sự kiện "một lần" không phải một lần.** [S] `tp_tranh_chuc` ("vị trí đang trống") 3 lần; `gh_phong_chuc` và `gh_len_truong_lao` `once:1` đúng.
23. **Tên "Phạm môn quy" dễ nhầm với họ Phạm.** [M] Tiêu đề `tp_mon_quy` là "Phạm môn quy" (phạm luật), trùng chữ với họ Phạm của chuỗi ân oán. Chủ dự án từng chê họ Phạm hiện ở chỗ không liên quan. - Không sao, cái này không phải vấn đề
24. **Sự kiện không kiểm bậc và tuổi.** [M] `jh_*`, `gh_hoi_dinh_ky`, `gh_thach_dau` không có cổng bậc phái hay tuổi trên; người 74 tuổi vẫn "lên đài", "một mình lên núi" (`hk_diet_cuop`). Sự kiện của minh chủ (`gh_minh_chu_viec`) hiếm: 2 lần trong 19 năm làm minh chủ.
25. **Kết quả chỉ là cộng danh vọng.** [M] Nhiều lựa chọn giang hồ chỉ đổi danh vọng và tâm trạng; thắng thua không làm đổi sức phái, thế lực, quan hệ ai (trừ `pow` ở vài sự kiện `tp_*`). Luật 0.20: nhiều "kết quả" là lời kể.

## E. Đường kết thúc giang hồ không đi tới được

26. **T10 "Võ lâm chí tôn" bị chặn bởi luật đất.** [M] Chặng 3 đòi minh chủ **cùng** (dự án môn khách từ 5 người hoặc cơ sở võ quán). Dự án gia nghiệp cần đất trống, mà luật mục 5 nhà không có quan hay tước thì không giữ được đất; võ quán cần quản trị 35 và nghề đúng. Người giang hồ thuần túy không có đường. [S] `wp.T10.s = 2` suốt 19 năm làm minh chủ, không bao giờ lên chặng 3. - cái này nên thay đổi, tao nhớ có một lựa chọn tự khai tông lập phái, đây chính là 1 trong 2 tiền đề để mở ra con đường Võ lâm chí tôn, từ việc khai phái, thu nạp đệ tử, truyền dạy võ học để mở rộng thế lực, nhờ đó mà từng bước thâu tóm quyền lực, trở thành 1 bậc kiêu hùng, cái này cũng có thể trở thành con đường để làm võ lâm minh chủ. Tao nghĩ rằng trên giang hồ vốn nên có sẵn một võ lâm minh chủ, nhưng nên nhớ võ lâm chỉ tồn tại với các môn phái chính đạo, vì vậy cần tăng số môn phái chính đạo lên ít nhất là 6. Sau khi minh chủ qua đời hoặc từ chức hoặc quy ẩn thì các môn phái giang hồ sẽ cử các chưởng môn đi để tham gia cuộc họp bầu một vị minh chủ mới trong số các chưởng môn đó, lúc này người được chọn đồng thời là minh chủ võ lâm và cũng là chưởng môn của một phái. Người chơi có thể làm chưởng môn của một phái rồi tham gia cuộc họp này, tiến cử người khác hoặc tự tiến cử bản thân, hoặc khi võ lực đạt 200, tự mình đi thách đấu minh chủ hiện tại để giành vị trí. Rồi khi đã trở thành minh chủ võ lâm rồi thì thu nạp lòng người, nâng cao thế lực, kiếm tiền nuôi người, cố gắng lớn mạnh để lật đổ triều đình, tự làm Hoàng Đế.
27. **Không có chuyện gia đình cho người đi giang hồ.** [S] Một người suốt đời, không vợ không con, ván kết tuyệt tự. [?] cần xác minh người ở trạng thái `away` có được mối mai, tình duyên hay không (bot không bấm Mối). - Đúng ra người đi giang hồ vẫn có thể có vợ, có con, nhưng hầu như đều là nhân duyên, gặp được người có duyên với mình, tâm đầu ý hợp mà cùng nhau du sơn ngoạn thủy, cái này cũng rất sâu rộng nên phải tìm hiểu kĩ, tham khảo từ tiểu thuyết truyện chữ.
28. **Người đi giang hồ lâu năm không có chỗ ở.** [?] Không thấy việc ở trọ, chỗ dừng chân, nhà trong phái. Chi phí sinh hoạt tính chung 240 đồng. - Đúng ra người lang bạt giang hồ khi ở bên ngoài thì ngủ trên cỏ dưới gốc cây, khi đến nơi có nhà trọ thì thuê phòng, không có thì xin ngủ nhờ nhà dân, khi đã có môn phái thì sống trên núi cùng môn phái, theo cấp bậc mà chất lượng chỗ ở sẽ tốt hơn. Nói chung là vẫn cần sâu hơn.

## F. Ghi nhận ngoài giang hồ (thấy khi đọc save)

29. [S] Thi võ cử gần như mỗi năm từ năm 4 đến năm 17 (15 lần), không đỗ, không rút tên, không đổi hướng. - Thi võ cử quá khó, võ lực vô cùng cao, điểm thi võ rất cao rồi mà vẫn không đỗ, đúng ra thì điểm thi văn kia tồn tại là để xét xem có thể nhận vị trí nào từ binh lính thường cho tới cao nhất là bách hộ chứ không phải là một yêu cầu để đỗ, có ai tuyển binh sĩ mà lại đuổi người có võ lực vô cùng cao chưa.
30. [S] `thu_lam_thu` ra lúc 26 tuổi và 37 tuổi cho một người làm tiểu nhị; Tri huyện đặt thuế phụ lên người chưa có nhà riêng. Cần xem lại điều kiện.

## G. Việc kiểm kê chưa làm

- Bot chạy 20 ván giang hồ để đo: tỉ lệ thành minh chủ, tuổi, tần suất từng sự kiện.
- Chưa chơi tay phần nào của giang hồ.
- Chưa kiểm hồ sơ hiện bậc `gh`, `ghc`, "Đường giang hồ" khớp trạng thái thật.
- Chưa đối chiếu với Sử sách: T10 đã có ai đạt chưa.

- Về giang hồ vẫn còn cần phải nghiên cứu sâu rộng hơn nữa, làm đa dạng hơn nữa.
- Bên cạnh đó là vấn đề về quan trường, đầu tiên tao muốn bỏ nút thăng tiến do người chơi tự bấm để xin xét vào vị trí khác đi, từ giờ việc thăng tiến sẽ là quyết định của bên trên, khi người chơi lập đủ công trạng thì cấp trên trực tiếp - người mà quyết định việc thăng tiến của nhân vật có đồng ý bổ nhiệm nhân vật đó vào một vị trí nào đó hay không. Hiện tại các chức quan tồn tại chỉ để làm đa dạng số ghế quan, cho người chơi nhiều cơ hội thăng tiến và tạo độ khó khi phải di chuyển giữa các nơi chứ các chức quan hiện tại chẳng làm việc thực tế với chức vụ của mình gì cả. Điều tao muốn là làm quan gì thì phải làm những việc đúng với chức vụ của mình, làm tốt việc của mình, lập được công lao thì được cấp trên khen thưởng, vượt chỉ tiêu thì được thăng tiến. Giống như đi làm công chức ở thời hiện đại vậy, lập công thì sẽ có phòng ban cụ thể xét chỉ tiêu rồi sẽ có những con người cụ thể xét xem người đó có nên được thăng chức và nếu có thì nên thăng chức gì. Và việc thăng quan tiến chức thì nên ưu tiên là ở trong cùng một khu vực, bị điều đi xa xôi thì chỉ nên xuất hiện khi bản thân nhân vật bị làm khó dễ hoặc có dụng ý của cấp trên muốn thử năng lực của mình. Nói chung, hệ thống quan lại cũng cần phải làm sâu hơn.
- Bên cạnh hệ thống quan văn đã nói ở trên, cũng cần xem xét lại hệ thống quan võ, hiện tại quan võ đang bị quá sơ sài với các chức vụ rất là sơ sài, cần xem lại hệ thống quan võ thời phong kiến phương Đông để chỉnh sửa cho hợp lí.
- Và hiện tại vẫn còn tình trạng lỗi chuyển nhà, khi trong gia tộc có 2 người làm quan, trong đó có gia chủ, lúc đầu nếu cả 2 cùng làm quan ở một nơi thì không sao ( chỉ có vấn đề là khi làm quan lại không sống trong thành mà lại ở ngoài làng) nhưng khi gia chủ thăng chức hoặc giáng chức phải đi tới nơi khác thì người còn lại kia cũng đi theo luôn dù chức vụ ở nơi khác.
- Thực sự phải nói rằng game hiện tại vẫn còn nhiều vấn đề, nhiều bug từ trong code mà chính bản thân mày lại cũng không nhận ra, rõ ràng tao đã test bằng đủ kiểu, bày cho mày nhiều cách rồi nhưng mày vẫn test bằng máy một cách rất thủ công và thô sơ, mày có trang admin ở đó tại sao không nâng cấp trang admin lên để bản thân có nhiều quyền định đoạt game hơn, tìm được nhiều vấn đề hơn, test game được sâu sắc hơn. Hãy suy nghĩ và làm việc như một con người thực sự, khi đó, mày sẽ làm việc hiệu quả hơn nhiều.