/* Bách Niên Thế Gia · 7.0.0-d.1.5.110 · TIỀN SỰ KIỆN: THỂ DIỆN THEO BẬC, CÒN LẠI MỘT GIÁ
   (chủ dự án 10/12, Tin 57: "một số sự kiện có tiền thì mức tiền đang bị cao hoặc thấp một cách vô lí, không phù hợp với hoàn cảnh";
    chọn qua hộp: đổi mặc định ở engine, một giá hệ số 1,5, việc người lớn nâng tuổi lên 16).
   (1) Chỉ sự kiện trong GIU_CHI (việc theo thể diện, của cải nhà: tiệc, lễ, mang lễ dự dịp lớn, quyên góp và cứu đói việc làng,
       thuế theo của, gia nghiệp, góp vốn làm ăn lớn) còn thang CHI. Mọi sự kiện khác ms = 0: engine tính một giá (60 × 1,5 mỗi đơn vị),
       gồm đồ chợ, dịch vụ, phí quan, tiền công, tiền thưởng, tiền người khác tạ. Sự kiện mới muốn theo bậc thì thêm id vào đây hoặc ghi the:1.
   (2) Sự kiện việc người lớn mà trẻ từng tự chi công quỹ: tuổi tối thiểu 16.
   Đo bằng tools/giatien.js + tools/giatien-loc.js. */
(function(){
const GIU_CHI=new Set((
/* tiệc, lễ nhà mình làm */
'mung_tho dh_54 v63_k_thoi_noi su_tro_do_dat dn_xong cd_34 noi_gio tet_nguyen_dan chuan_bi_tet gc_tu_duong tl_tang_bac pm_g1 tl_thong_gia_chê chu_te_dinh tnh_chon_chu_te v61_gop_xay_tu_duong dh_17 '+
'quan_huyen_tham v62_ghen_ti v64_thanh_tra_ve c631_khach_quy_ghe v62_tiet_phu v64_thuong_quan_xa_hoa thanh_minh c631_van_bia_tong_tu dt3_o_kinh '+
/* mang lễ dự dịp lớn, lễ với người có thế */
'yen_tiec_huyen vil_b_tiec dh_09 dh_50 lo_16 dn_29 pm_b14 pm_r1 pm_r2 pm_r4 pm_r5 pm_n1 pm_m4 pm_l1 pm_l2 pm_h1 pm_h2 hv_quoc_cong_que tl_thong_gia_hau gj_29 '+
'h_ng_duyet q_tiec_dong_lieu v62_q_quyen_quy_moi c631_quyen_quy_moi h_ng_nguaquy dh_29 h_xx_hoinghi vil_r ganh_ti '+
/* quyên góp, cứu đói, việc làng */
'quyen_gop_dinh c631_cau_ben_lang vil_l_dan vil_bd_chan wl_dan_xin lo_12 lo_25 tg_39 dn_14 pm_m1 pm_m2 h_ng_hich h_du_phatthuoc tai_cuu_doi c631_phat_gao_cuu_doi '+
'n_kho_cuu_doi tl_ty_nan lo_24 tg_27 lu_lut lw_34 lw_71 qh_mo_truong dn_16 dn_17 hv_vuong_xin_luong c631_hop_phu_lao dn_27 '+
'nang_han c16_cau_mua cau_1 vqn_nam_voi tt_dan_bien tn_chua_xuong_cap tg_doi_kem ti_thuong_hieu w63_ti_nan lut_canh_bao d631_nguoi_tai_tro_truong h_ki_haitac w63_giac_tran '+
/* thiệt hại của cải nhà (cháy, lũ), họ khác xin vay */
'chay_nha hh_hoa_hoan c631_chay_nha_lang vil_p_dot pm_k2 w63_dis_lu w63_ho_xin_vay w631_ho_gop_dinh br_dong_gop '+
/* thuế, phạt theo của nhà */
'tg_03 wl_thue_nang rv_to_cao lw_25 lw_35 lw_37 pm_k1 '+
/* gia nghiệp, người làm, chia của trong nhà */
'qh_tro_gioi dn_nghia_thuc_tro dn_01 dn_02 dn_10 dn_11 dn_12 dn_15 dn_19 dn_20 dn_21 dn_26 dh_11 dh_12 dh_13 dh_15 lw_40 rv_cai_nguoi rv_thon_tinh hh_xay_them hd_y_dinh '+
/* góp vốn, làm ăn theo của */
'dh_08 mk_mach_nuoc wl_phu_ho n633_chu_hun pm_t1 pm_t2 pm_t3 pm_t7 lw_29 tdt_mo_tuyen ho_ket_be '+
'cv_ba_nha cv_tranh_thu cv_tu_do cv_thoa_hiep cv_hau_qua cv_gia_vien cv_cong_hien cv_lien_minh_thao cv_tranh_mo cv_boc_lot cv_nha_lon_suy'
).split(/\s+/).filter(Boolean));
const TUOI16=['lu_lut','nang_han','mua_gat','trom_cuoi_nam','chua_co','u_uat','het_u_uat','thanh_minh','tui_bac','sach_hiem','tet_nguyen_dan'];
window.BN_GIU_CHI=GIU_CHI;
window.EVPATCH=window.EVPATCH||[];
window.EVPATCH.push(function(E){
  for(const e of E){
    if(!e||!e.id||e.phang)continue;
    e.ms=(GIU_CHI.has(e.id)||e.the)&&!e.ky?1:0;
    if(TUOI16.includes(e.id)&&e.age&&e.age[0]<16)e.age=[16,e.age[1]];
  }
});
})();
