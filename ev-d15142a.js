/* Bách Niên Thế Gia · 7.0.0-d.1.5.142 · GIÁ LỄ VỚI QUAN, VỚI HOÀNG TỘC
   (chủ dự án 16/12, Tin 87: "sửa lại giá tiền một số việc như lấy lòng quan, thân vương, đi dự lễ của quan, thân vương đi, cái đó ít cũng phải tốn vài chục đến vài trăm bạc").
   Giá theo THÂN PHẬN NGƯỜI NHẬN, không theo túi tiền nhà mình. Đơn vị: bạc.
     quan huyện, đồng liêu, học quan: lễ vừa 20, lễ hậu 30 đến 50
     quan phủ, quan tỉnh, thượng quan, ngự sử: lễ vừa 30 đến 40, lễ hậu 60 đến 100
     đại thần, quan trấn thủ, thế gia: lễ vừa 60 đến 80, lễ hậu 100 đến 200
     quốc công, thân vương, hoàng tử, công chúa, hoàng hậu: 80 đến 200
   BN_LE[id sự kiện] = {số v trong m(v) của sự kiện ấy: giá sàn}. mm() ở engine.js lấy số lớn hơn giữa giá này và giá cũ, nên tiệc của nhà từ Thế gia vẫn theo thể diện nhà.
   Lại nhỏ (thư lại, nha dịch, lý trưởng, lính) không thuộc bảng này. Sự kiện mới có lễ với quan hay hoàng tộc thì thêm id vào đây. Kiểm: tools/test-tin87.js */
window.BN_LE={
/* quan huyện, đồng liêu, học quan */
quan_huyen_tham:{25:30},dh_67:{15:20,5:8,25:30},d631_su_gia_tuyen_duong:{5:20},tr_thanh_tra:{15:30},q_tiec_dong_lieu:{8:50,2:20},sm_d:{8:20},vv_eq_hoa_giai:{10:20},gj_03:{5:20},dp_dat_bi_doi:{40:20},dt3_o_kinh:{20:40},qtv_y12:{6:40},
/* quan phủ, quan tỉnh, thượng quan, ngự sử */
yen_tiec_huyen:{40:60},v64_thanh_tra_ve:{10:60},v64_thuong_quan_xa_hoa:{10:60},dh_29:{20:40,60:100},tq_yen_thuong_quan:{12:80,4:30},tq_chen_ep:{14:60},tq_thuong_quan_mung_tho:{15:100,8:50,4:30},c8_b:{60:50},n633_quan_xa:{8:60},lw_64:{60:100},rv_che_gieu:{100:150},
pm_r1:{6:40,4:30},pm_r2:{9:60,6:40},pm_k9:{8:60},pm_k10:{25:60},pm_m7:{30:60},pm_v5:{30:40},
/* đại thần, quan trấn thủ, thế gia, người của triều đình */
kn_quan_lai_qua_nha:{3:20},cs_khai_truong:{8:40,2:20},c631_khach_quy_ghe:{8:50},c631_quyen_quy_moi:{10:80,4:30},v62_q_quyen_quy_moi:{20:60,3:30},qt2_thiep_moi:{30:80,20:60},dn_29:{30:80},dn_22:{60:80},h_ng_duyet:{5:50,6:60,7:70,8:80,9:90},h_vu_tienco:{6:60,7:70,8:80,9:90,10:100},h_vu_cauthan:{25:80},h_xx_hoinghi:{40:200,15:80},
qh_chuoc_so:{120:150},cd_12:{60:100},dx_theo_doi:{50:60},dx_bi_to:{80:100},dt4_cong_cao:{80:200},ng_vao_cung:{60:40,80:60},pm_r3:{7:60},pm_r4:{25:100},pm_r5:{30:60},hv_noi_phu_thu_mua:{12:60,18:75},
/* quốc công, thân vương, hoàng tử, công chúa, hoàng hậu */
hv_quoc_cong_que:{10:120},tki_pho_tiec_tuoc:{18:200,5:60},pm_b14:{12:120,5:50},hv_tuan_du:{8:150},hv_vuong_xin_luong:{30:200,12:80},hv_hoang_tu_san:{10:120},hv_hoang_tu_c:{15:150},hv_cong_chua_chua:{12:80},pc_2:{30:200},pc_5:{320:300},
};
/* người quen làm quan từ bậc khá trở lên thì lễ cưới, lễ mừng của họ cũng theo thân phận ấy (np_thanh_dat, np_cuoi_hoi) */
window.BN_LE_QUEN=n=>!!n&&(n.tier||0)>=4&&(n.job==='quan'||(n.vai||[]).some(v=>['quan','thuong_quan','phe_chu','quyen_the','quy_nhan'].includes(v)));
