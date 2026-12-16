/* Bách Niên Thế Gia · 7.0.0-d.1.5.47 · SỰ KIỆN ĐÚNG NƠI (chủ dự án 27/11: "đang ở thành phố nào thuộc khu vực nào thì chỉ có thể xảy ra ở khu vực đó, không xảy ra các sự kiện sai thành phố"; "sống ở nông thôn hay thị trấn hay thành thị phải khác nhau").
   Ba việc: (1) CHẶN sự kiện cần địa hình mà nơi ấy không có (biển, sa mạc, tuyết, núi rừng, sông nước), sự kiện ở kinh đô, sự kiện ruộng đất và việc làng khi nhà ở trong thành;
   (2) ĐỔI CÁCH GỌI theo nơi ở cho mọi sự kiện: ở trấn, ở thành thì "lý trưởng, cả xóm, đầu làng" đổi theo nơi; (3) chuyện chỉ nhắc nơi xa (tin từ kinh, thư biên ải) giữ nguyên. */
(function(){
const NH={bien:['hai_khau','bach_sa','van_dao','diem_dien','hai_minh_ao','cam_thanh'],
 samac:['ngoc_mon','sa_thanh','thanh_tuyen','lien_sa'],
 tuyet:['nhan_mon','thiet_son','ma_truong','tuyet_linh'],
 nui:['nhan_mon','thiet_son','tuyet_linh','son_ha','lam_son','duoc_coc','ngoc_mon','lien_sa','hoai_thuy'],
 kinh:['thien_kinh']};
const DIA={};
const them=(ids,o)=>ids.split(' ').forEach(id=>{DIA[id]=Object.assign({},DIA[id],o)});
them('d631_ngoc_trai d631_thuyen_nuoc_ngoai_mac_can d631_thuyen_truong_nhan_con tg_29 n633_ngu_thuyenhoa',{can:'bien'});
them('d631_bao_cat_thuong_doan',{can:'samac'});
them('d631_thuong_gia_lac_tuyet',{can:'tuyet'});
them('v61_cui_ho tp631_gap_ho cv_thu_trieu d631_hang_duoc_lieu n633_tp_tran kn_41 tp631_go_lim ts_ho_lon',{can:'nui'});
them('vv_mi_yen_tiec ct_mi2',{can:'kinh'});
them('lu_lut lut_canh_bao lut_b lut_c c631_tam_song v61_ca_tranh dn_13 dn_17 cau_1 nong631_khai_hoang',{khongSaMac:1});
/* ruộng đất, việc làng: không có trong thành */
them('c631_tien_cu_huong_truong nong631_ruong_cong nong631_khai_hoang t_n_khai_hoang t_n_ly_truong t_n_hoi_lang t_n_trau_de t_n_hu_vang ch_trau_de nong_cuong_hao v61_ta_dien_tron c16_cau_mua n633_nong_gieng n633_nong_sau f633_gieng kn_gieng_nuoc_ngot tp631_go_lim dh_66 lw_21',{khongThanh:1});
/* d.1.5.112 (save họ Quách năm 33: trâu lồng, thổ phỉ qua làng xảy ra ở Thiên Kinh): thêm chuyện đời thường chỉ có ở quê */
them('ran_can mua_gat nang_han ts_ho_lon v63_k_ran_can_tre v63_k_trau_long lo_09 kn_cu_ao_cho_muon',{khongThanh:1});
/* d.1.5.119 (Tin 42 mục 3, Tin 74: sự kiện cũ nhắc làng khi nhà ở thành): đo bằng tools/do-lang-thanh.js còn 35 sự kiện. Chuyện không thể có ở thành (gặt lúa, đàn trâu, tranh nước ruộng, săn hổ, chợ phiên quê, rủ lên kinh làm thuê) thì không ra ở thành;
   chuyện quân doanh, nha môn nhắc làng là đúng nên giữ; còn lại đổi lời theo nơi ở bằng các cụm dưới đây (áp cho lời kể, lựa chọn và kết quả). */
them('nong_mua_thu lw_18 ho_phan_xu t_n_cuu_nguoi n633_chan_ngua tp_ho_du n633_tp_bay ts_doi_san t_g_lam_thue_kinh c631_cho_phien nong_khoai_tay',{khongThanh:1});
/* d.1.5.141 (Tin 82: nhà Hào phú ở Thiên Kinh mà chủ mẫu nuôi lợn bán Tết, tiểu thư đi giúp việc lấy công): việc chân tay của nhà nhỏ không ra ở nhà từ bậc Hào phú; đi rừng kiếm củi không ra ở thành */
them('v63_k_lac_rung t_c_thao_duoc noi631_nuoi_lon',{khongThanh:1});
them('noi631_nuoi_lon noi_det_vai v6_giup_hang_xom tre_nghich_lua v63_k_lac_rung t_c_thao_duoc ret_dam',{khongGiau:1});
window.BN_QUE=a=>{try{const S=window.BNTG&&window.BNTG.S&&window.BNTG.S();if(S&&S.loc&&S.loc.t===2){const b=a.filter(x=>!/trâu|ruộng|ra đồng|cấy|tấm lưới/.test(x));return b.length?b:a}}catch(e){}return a};
const G0=()=>window.BNTG;
/* d.1.5.49: nhóm địa hình lấy từ bản đồ */
if(window.D&&window.D.hasDH){const lay=l=>Object.keys(window.D.PROV).filter(p=>window.D.hasDH(p,l));NH.bien=lay(['bien']);NH.samac=lay(['samac']);NH.tuyet=lay(['tuyet']);NH.nui=lay(['nui','rung'])}
function ok(id,c){const d=DIA[id];if(!d)return true;const G=G0();if(!G||!c)return true;if(d.khongGiau&&G.tierIdx()>=4)return false;let p=null;try{p=G.placeOf(c)}catch(e){}if(!p)return true;
  if(d.can&&!NH[d.can].includes(p))return false;if(d.khongSaMac&&NH.samac.includes(p))return false;if(d.khongThanh){const L=G.S().loc;if(L&&L.t===2)return false}return true}
window.BN_DIA={list:DIA,ok,nhom:NH};
const DOI={
 tran:{'cuối xóm':'cuối phố','ghé xóm':'ghé phố','các xóm':'các phố','khắp xóm':'khắp phố','lý trưởng':'trấn trưởng','cả làng':'cả trấn','dân làng':'dân trấn','người làng':'người trong trấn','trong làng':'trong trấn','đầu làng':'đầu phố','đầu xóm':'đầu phố','cả xóm':'cả dãy phố','trong xóm':'trong phố','xóm bên':'phố bên','làng bên':'phố bên','đường làng':'đường trấn','chợ làng':'chợ trấn','chùa làng':'chùa trong trấn','họa sĩ làng':'họa sĩ phố huyện','xuống làng':'xuống phố','thầy đồ làng':'thầy đồ trong trấn','đình làng':'đình trấn','hội làng':'hội đền ở trấn','giếng làng':'giếng phố','trường làng':'trường tư trong trấn','sân đình':'sân đền','làng bầu':'trấn bầu','làng chọn':'trấn chọn'},
 thanh:{'cuối xóm':'cuối ngõ','ghé xóm':'ghé phường','các xóm':'các phường','khắp xóm':'khắp phường','lý trưởng':'phường trưởng','cả làng':'cả phường','dân làng':'dân phường','người làng':'người trong phường','trong làng':'trong phường','đầu làng':'đầu phường','đầu xóm':'đầu ngõ','cả xóm':'cả ngõ','trong xóm':'trong ngõ','xóm bên':'ngõ bên','làng bên':'phường bên','đường làng':'đường phố','chợ làng':'chợ phường','chùa làng':'chùa trong phường','họa sĩ làng':'họa sĩ trong phường','xuống làng':'xuống phường','thầy đồ làng':'thầy đồ trong phường','đình làng':'đình phường','hội làng':'hội đền trong thành','giếng làng':'giếng phường','trường làng':'trường tư trong phường','sân đình':'sân đền','làng bầu':'phường bầu','làng chọn':'phường chọn'}};
/* d.1.5.119: thêm cụm làng còn sót; khóa dài xét trước để "họ hàng làng xóm" không bị cắt dở */
for(const [k,v] of Object.entries({"làng mở hội":"trấn mở hội","làng tổ chức":"trấn tổ chức","cuối làng":"cuối phố","khắp làng":"khắp trấn","cảnh chợ quê":"cảnh phố chợ","võ sư làng":"võ sư trong trấn","của làng":"của trấn","làng xóm":"phố xá","ở làng":"ở trấn","cùng làng":"cùng cả phố","trưởng làng":"trấn trưởng","qua làng":"qua trấn","gần xóm":"gần dãy phố","việc làng":"việc trấn","làng này":"trấn này","giao cho làng":"giao cho trấn","làng xã":"phố xá","quanh làng":"quanh trấn","lệ làng":"lệ trấn","người làng":"người trong trấn","báo làng":"báo cả trấn","các làng quanh":"các trấn quanh"}))if(!DOI.tran[k])DOI.tran[k]=v;
for(const [k,v] of Object.entries({"làng mở hội":"phường mở hội","làng tổ chức":"phường tổ chức","cuối làng":"cuối phố","khắp làng":"khắp phường","cảnh chợ quê":"cảnh phố chợ","võ sư làng":"võ sư trong phường","của làng":"của phường","làng xóm":"phố phường","ở làng":"ở phường","cùng làng":"cùng cả phường","trưởng làng":"phường trưởng","qua làng":"qua phường","gần xóm":"gần ngõ","việc làng":"việc phường","làng này":"phường này","giao cho làng":"giao cho phường","làng xã":"phố phường","quanh làng":"quanh phường","lệ làng":"lệ phường","người làng":"người trong phường","báo làng":"báo cả phường","các làng quanh":"các phường quanh"}))if(!DOI.thanh[k])DOI.thanh[k]=v;
for(const [k,v] of Object.entries({"hội làng":"hội trấn","cho làng":"cho trấn","các làng":"các trấn","mấy làng":"mấy trấn","hai làng":"hai trấn","giếng làng":"giếng chung trong trấn","bìa làng":"cuối trấn","tình làng nghĩa xóm":"tình phố nghĩa phường","thợ rèn làng":"thợ rèn trong trấn","thầy lang làng":"thầy lang trong trấn"}))if(!DOI.tran[k])DOI.tran[k]=v;
for(const [k,v] of Object.entries({"hội làng":"hội phường","cho làng":"cho phường","các làng":"các phường","mấy làng":"mấy phường","hai làng":"hai phường","giếng làng":"giếng chung trong phường","bìa làng":"cuối phường","tình làng nghĩa xóm":"tình phố nghĩa phường","thợ rèn làng":"thợ rèn trong phường","thầy lang làng":"thầy lang trong phường"}))if(!DOI.thanh[k])DOI.thanh[k]=v;
for(const [k,v] of Object.entries({"làng cho phép":"trấn cho phép","làng chia lại":"trấn chia lại","được làng nể":"được cả trấn nể","về làng rủ":"về trấn rủ","góc làng":"góc trấn"}))if(!DOI.tran[k])DOI.tran[k]=v;
for(const [k,v] of Object.entries({"làng cho phép":"phường cho phép","làng chia lại":"phường chia lại","được làng nể":"được cả phường nể","về làng rủ":"về phường rủ","góc làng":"góc phường"}))if(!DOI.thanh[k])DOI.thanh[k]=v;
const RE=new RegExp('(?<![\\p{L}])('+Object.keys(DOI.tran).sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}])','giu');
/* d.1.5.137 (Tin 82: nhà ở Thiên Kinh mà "quan huyện gọi lên", "hội văn trong huyện"): kinh thành do phủ coi */
const KINH={'quan huyện':'quan phủ','huyện đường':'phủ đường','trong huyện':'trong phủ','cả huyện':'cả phủ','lên huyện':'lên phủ'};const REK=/(?<![\p{L}])(quan huyện|huyện đường|trong huyện|cả huyện|lên huyện)(?![\p{L}])/giu;
const doiKinh=(t,L)=>L&&L.t===2&&window.D.PROV[L.p]&&window.D.PROV[L.p].k==='kinh'?t.replace(REK,m=>{const r=KINH[m.toLowerCase()];return m[0]!==m[0].toLowerCase()?r[0].toUpperCase()+r.slice(1):r}):t;
function doi(t){if(typeof t!=='string'||!t)return t;const G=G0();const L=G&&G.S()&&G.S().loc;t=doiKinh(t,L);const M=L&&L.t===1?DOI.tran:L&&L.t===2?DOI.thanh:null;if(!M)return t;
  return t.replace(RE,m=>{const r=M[m.toLowerCase()];if(!r)return m;return m[0]===m[0].toUpperCase()&&m[0]!==m[0].toLowerCase()?r[0].toUpperCase()+r.slice(1):r})}
window.BN_DIA.doi=doi;
window.EVPATCH=window.EVPATCH||[];
window.EVPATCH.push(function(E){
for(const e of E){if(e.__g1547c)continue;e.__g1547c=1;
 if(DIA[e.id]){const c0=e.c;e.c=function(c,d){if(!ok(e.id,c))return false;return typeof c0==='function'?c0.call(this,c,d):true}}
 const x0=e.x;if(x0!=null)e.x=typeof x0==='function'?function(c,d){return doi(x0.call(this,c,d))}:function(){return doi(x0)};
 const o0=e.o;if(o0!=null){const wrap=arr=>(arr||[]).map(o=>{if(!o||typeof o!=='object')return o;const q=Object.assign({},o);if(typeof q.l==='string')q.l=doi(q.l);['f','y','n','yy','nn'].forEach(k=>{if(typeof q[k]==='function'){const f=q[k];q[k]=function(){return doi(f.apply(this,arguments))}}});return q});
   e.o=typeof o0==='function'?function(c,d){return wrap(o0.call(this,c,d))}:function(){return wrap(o0)}}}
});
})();
