/* Bách Niên Thế Gia · 7.0.0-d.1.5.68 · GIÁ CHUNG VÀ TÊN HỘP ĐÚNG NƠI
   (chủ dự án 28/11: "cùng một nơi cùng một người cùng 1 tác dụng mà chỉ vì nhà giàu hơn lại tốn nhiều tiền hơn thì không đúng"; "nhà ở trong thành vẫn gặp chuyện ngoài thành").
   (1) Chuyện chữa bệnh và thầy dạy tính một giá cho mọi nhà (cờ phang, đọc ở hàm mm của engine).
   (2) Tên hộp cũng đổi cách gọi theo nơi ở như lời kể (trước chỉ đổi lời kể và lựa chọn); thêm vài cụm còn sót; cảnh chỉ có ở quê thì không ra trong thành. */
(function(){
window.EVPATCH=window.EVPATCH||[];
window.EVPATCH.push(function(E){
  const PHANG=new Set(['ill_chua','tie_thay_tham'].concat(window.BN_BENH||[]));
  const D=window.BN_DIA;
  if(D&&D.list){['v63_k_ran_can_tre','v6_choi_ga'].forEach(id=>{D.list[id]=Object.assign({},D.list[id],{khongThanh:1})});D.list.v63_k_lac_rung=Object.assign({},D.list.v63_k_lac_rung,{can:'nui'})}
  for(const e of E){
    if(PHANG.has(e.id))e.phang=1;
    if(D&&D.list&&D.list[e.id]&&!e.__g1568){const c0=e.c;e.c=function(c,d){if(!D.ok(e.id,c))return false;return typeof c0==='function'?c0.call(this,c,d):true}}
    if(D&&D.doi&&!e.__g1568&&typeof e.t==='string'){let t0=e.t;Object.defineProperty(e,'t',{configurable:true,enumerable:true,get(){return D.doi(t0)},set(v){t0=v}})}
    e.__g1568=1;
  }
});
})();
