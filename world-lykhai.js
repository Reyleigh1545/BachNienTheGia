/* Bách Niên Thế Gia · d.1.5.132 · LY KHAI: VÙNG CÁT CỨ (chủ dự án chọn qua hộp 15/12 "Vùng cát cứ": thiên hạ vẫn chín nước, mỗi nước ít nhất ba khu).
   Mỗi năm xét từng khu không phải kinh đô: lòng dân dưới 35, trật tự dưới 38, đất mới đổi chủ, đang đói; cộng thế nước (đang đánh, mỏi mệt, tranh ngôi, khố âm).
     Đủ oán thì người giữ ghế cao nhất ở khu ấy (người thật, không phải người nhà) đứng lên cát cứ. Mỗi nước tối đa một vùng, cả thiên hạ tối đa hai; hai mươi năm đầu hiếm hơn.
   Đang cát cứ (pha 'cu'): khu vẫn mang tên nước mẹ trên bản đồ nhưng thuế, lương không về quốc khố (phan(p)=0, engine-tg.js đọc), một phần quân trấn giữ theo thủ lĩnh (trừ khỏi quân nước mẹ),
     nước mẹ bớt 4 sức trong chiến tranh; nhà ở khu ấy chịu thuế nặng hơn một phần tư.
     Cứ 4–7 tháng nước mẹ xuất quân dẹp một lần nếu không bận đánh nước khác và còn bạc: thắng thua theo quân, tường thành, tài uy thủ lĩnh, lệnh triều đình; hao quân, tốn bạc, hại dân thật. Thế (the) về 0 thì dẹp xong, thủ lĩnh bị chém.
     Không dẹp được thì thế tăng dần. Vua nhân đức hay đã thua hai trận thì cho tự trị. Từ ba năm mà thế từ 85 thì theo nước láng giềng giáp ranh (BN_CT.doiChu, biên giới đổi thật, hai nước căng thẳng thêm 30); không theo được thì triều đình phải cho tự trị.
   Tự trị (pha 'tri'): nộp nửa thuế, giữ quân riêng, lòng dân +10, trật tự +8; hết hạn 15–25 năm hay thủ lĩnh chết thì về lại triều đình.
   Người nhà (ev-d15132a.js): lk_nha (nhà ở khu cát cứ), lk_quan (làm quan ở khu ấy), lk_trieu_nghi (quan văn từ Ngũ phẩm ở kinh).
   Ghi: S.w.lk [{id, p, n, np, ten, t, the, quan, pha, next, thuaN, lenh, mod, den, nha}], S.w.lkCu {khu: tháng hết yên}. Tắt bằng S.lkTat. Con số là ước lượng, chưa chơi tay. */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
const S=()=>X.S;const D=()=>window.D;const P=()=>window.D.PROV;const {R,chance,log,alive,inClan,head,nameOf}=X;const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const G=()=>X.EC.G;const tenN=n=>(D().NAT[n]||{}).n||n;const tenP=p=>(P()[p]||{}).n||p;
const N=n=>{const s=S();return s&&s.kt&&s.kt.n&&s.kt.n[n]||null};const K=p=>{const s=S();return s&&s.kt&&s.kt.k&&s.kt.k[p]||null};
const ds=()=>S()&&S().w&&S().w.lk||[];const cua=p=>ds().find(z=>z.p===p)||null;const tim=id=>ds().find(z=>z.id===id)||null;
const nhaP=()=>{const s=S();return s.loc&&s.loc.p};const nhaNat=()=>{const p=nhaP();return p&&P()[p]?P()[p].nat:null};
const news=(m,rel)=>{try{X.EC.w_news(m,rel)}catch(e){log(m,'hi')}};const lq=z=>z.n===nhaNat()||z.p===nhaP();
const kinh=p=>P()[p].k==='kinh'||(window.BN_CT&&window.BN_CT.KINH.has(p));
const giap=p=>window.BN_CT?window.BN_CT.giap(p):[];const khu=n=>Object.keys(P()).filter(p=>P()[p].nat===n);
const dangDanh=n=>(S().w.wars||[]).some(w=>w.a===n||w.b===n);
function vua(n){const s=S();if(n==='trieu'){const d=s.dyn;const k=d&&d.k||{};return {duc:k.duc==null?55:k.duc,tai:k.tai==null?55:k.tai,uy:k.uy==null?55:k.uy,tranh:!!(d&&d.cr)}}const v=s.vq&&s.vq[n];const k=v&&v.vua||{};return {duc:k.duc==null?55:k.duc,tai:k.tai==null?55:k.tai,uy:k.uy==null?55:k.uy,tranh:!!(v&&v.tranh)}}
/* ---------- đọc ---------- */
const phan=p=>{const z=cua(p);return !z||S().lkTat?1:z.pha==='tri'?0.5:0}; /* phần thuế còn về quốc khố */
const suc=n=>S().lkTat?0:ds().reduce((a,z)=>a+(z.n===n?(z.pha==='tri'?-1:-4):0),0);
const thueNha=()=>{const z=cua(nhaP());return z&&z.pha==='cu'?1.25:1};
const thuLinh=z=>{const n=z&&z.np&&G().np&&G().np.get(z.np);return n||null};
const song=z=>{const n=thuLinh(z);return !!n&&n.dead==null&&n.ok!==0};
function diem(p){const x=K(p);if(!x||kinh(p))return 0;const n=P()[p].nat;const o=N(n);if(!o)return 0;
  let d=Math.max(0,35-x.long)/10+Math.max(0,38-x.trat)/10+(P()[p].natGoc!==n?0.8:0)+(x.doi>0.1?0.7:0);if(d<0.8)return 0; /* dân không oán thì nước yếu cũng không ly khai */
  const v=vua(n);d+=(dangDanh(n)?0.4:0)+(window.BN_MOI&&window.BN_MOI.moi(n)>=50?0.4:0)+(v.tranh?0.8:0)+(o.bac<0?0.4:0)-(v.uy-50)/60;return d}
/* ---------- nổi lên ---------- */
function timNguoi(p,n){let best=null;const O=D().OFFICES;for(const tid in O){const T=O[tid];let L=[];try{L=D().seatKeys(tid,n)||[]}catch(e){}
    for(const k of L){const w=D().seatWhere(k);if(!w||w.p!==p||(!w.local&&!T.mil))continue;const st=X.EC.offState(k);if(!st||st.vac||st.holder)continue;const v=(T.mil?(T.ar||0)*1.1:(T.r||0));if(!best||v>best.v)best={v,k,st,T}}}
  if(best)try{const np=X.EC.holderNp(best.st);if(np)return {np,chuc:best.T.n}}catch(e){}
  if(!head())return null;try{const np=G().tie.ensure(head(),{key:'lk:'+p+':'+S().t,vai:'quen',nghe:'thổ hào ở '+tenP(p),g:'nam',age:R(35,55),tier:4,main:'vo',noHouse:1,rel:0,why:'người đứng đầu một vùng'});if(np){np.loc=p;return {np,chuc:'thổ hào'}}}catch(e){console.error(e)}return null}
function noi(p,ly){const s=S();const n=P()[p].nat;const o=N(n),x=K(p);if(!o||!x||kinh(p)||cua(p))return null;const ng=timNguoi(p,n);if(!ng)return null;
  let tr=0;try{tr=Math.round(G().kt.tranSo(p)||0)}catch(e){}const theo=Math.min(Math.round(tr*0.6),Math.round(o.quan*0.12));o.quan-=theo;const quan=theo+Math.round(x.dan*0.004);
  const w=s.w;w.lk=w.lk||[];w.lkN=(w.lkN||0)+1;const z={id:w.lkN,p,n,np:ng.np.id,ten:ng.np.n,chuc:ng.chuc,t:s.t,the:R(50,65),quan,pha:'cu',next:s.t+R(3,6),thuaN:0,lenh:null,mod:0,den:0};w.lk.push(z);
  const why=ly||(x.doi>0.1?'dân đói mà triều đình không cứu':P()[p].natGoc!==n?'đất mới đổi chủ, dân không phục':x.long<x.trat?'dân oán thuế nặng':'loạn lạc mà quân triều đình không lo nổi');z.why=why;
  news(`${z.ten}, ${z.chuc}, chiếm ${tenP(p)} cát cứ, không nộp thuế cho ${tenN(n)} nữa; gốc việc là ${why}.`,lq(z));hen(z);return z}
function hen(z){const s=S();if(!X.EVMAP)return;
  if(z.p===nhaP()&&!s.journey&&head()&&!head().away&&X.EVMAP.lk_nha)X.enqueue('ev',head().id,{ev:'lk_nha',data:{id:z.id,npc:z.np}});
  const q=alive().find(c=>{if(!inClan(c)||c.job!=='quan'||!c.seat)return false;try{const w=X.EC.seatWh(c.seat);return !!w&&w.p===z.p}catch(e){return false}});if(q&&X.EVMAP.lk_quan)X.enqueue('ev',q.id,{ev:'lk_quan',data:{id:z.id,npc:z.np}});
  if(X.EVMAP.lk_trieu_nghi){const k=alive().filter(c=>{if(!inClan(c)||c.job!=='quan'||!c.seat||(c.lv||0)<4)return false;try{const w=X.EC.seatWh(c.seat);return !!w&&P()[w.p].nat===z.n&&P()[w.p].k==='kinh'}catch(e){return false}}).sort((a,b)=>(b.lv||0)-(a.lv||0))[0];if(k)X.enqueue('ev',k.id,{ev:'lk_trieu_nghi',data:{id:z.id,npc:z.np}})}}
function nam(){const s=S();if(!s||!s.w||!s.kt||s.lkTat)return;const w=s.w;if(ds().length>=2)return;const L=[];
  for(const p in P()){if(cua(p)||((w.lkCu||{})[p]||0)>s.t)continue;const n=P()[p].nat;if(ds().some(z=>z.n===n))continue;if((w.wars||[]).some(q=>(q.front||[]).includes(p)||(q.chiem||{})[p]))continue;const d=diem(p);if(d>=1.2)L.push({p,d})}
  L.sort((a,b)=>b.d-a.d);for(const z of L.slice(0,3))if(chance(cl(0.06*(z.d-0.7),0.02,0.22)*(s.t<240?0.5:1))){noi(z.p);break}}
/* ---------- mỗi tháng ---------- */
function xong(z,yen){const w=S().w;w.lk=ds().filter(q=>q!==z);w.lkCu=w.lkCu||{};w.lkCu[z.p]=S().t+(yen||180)}
function traQuan(z){const o=N(z.n);if(o)o.quan+=Math.max(0,Math.round(z.quan));z.quan=0}
function chet(z,ly){const n=thuLinh(z);if(!n)return;n.past=n.past||[];n.past.push({t:S().t,x:ly});try{G().npc.die(n)}catch(e){n.dead=S().t;n.ok=0}}
function dep(z){const s=S();const o=N(z.n),x=K(z.p);if(!o||!x)return null;const v=vua(z.n);const nl=thuLinh(z);const st=nl&&nl.st||{};
  const F0=Math.round(Math.min(o.quan*0.3,z.quan*2.2));const F=F0*(0.7+v.tai/200)*(z.lenh==='dep'?1.2:1);const B=z.quan*(1+x.thanh/130)*(0.75+((st.vo||60)+(st.tri||60))/480)*(1+z.mod);z.mod=z.mod*0.5;
  o.bac-=Math.round(F0*1.2);o.luong-=Math.round(F0*0.6);const ok=Math.random()*(F+B)<F;
  o.quan=Math.max(0,o.quan-Math.round(F0*(ok?0.05:0.12)));z.quan=Math.round(z.quan*(ok?0.65:0.92));x.dan=Math.round(x.dan*0.985);x.kho=Math.round(x.kho*0.88);x.thanh=cl(x.thanh-R(4,10),5,100);x.trat=cl(x.trat-5,0,100);
  if(ok)z.the-=R(28,48);else{z.the+=R(4,10);z.thuaN++}
  if(z.the<=0){traQuan(z);x.long=cl(x.long+8,0,100);x.trat=cl(x.trat+12,0,100);news(`Quân ${tenN(z.n)} hạ được ${tenP(z.p)}, ${z.ten} bị chém trước chợ, vùng cát cứ tan.`,lq(z));ketNha(z,'dep');chet(z,'Cát cứ '+tenP(z.p)+' rồi bị chém');xong(z,240);return 'dep'}
  news(ok?`Quân ${tenN(z.n)} thắng một trận ở ${tenP(z.p)}, vây ép ${z.ten}.`:`${z.ten} đánh lui quân ${tenN(z.n)} ở ${tenP(z.p)}.`,lq(z));return ok?'thang':'thua'}
function tuTri(z){const x=K(z.p);z.pha='tri';z.den=S().t+R(180,300);if(x){x.long=cl(x.long+10,0,100);x.trat=cl(x.trat+8,0,100)}news(`${tenN(z.n)} cho ${tenP(z.p)} tự trị dưới tay ${z.ten}, nộp nửa thuế, giữ quân riêng.`,lq(z));ketNha(z,'tri');return 'tri'}
function theo(z){const L=[...new Set(giap(z.p).map(q=>P()[q].nat).filter(n=>n!==z.n&&!(N(n)&&N(n).bac<0)))].sort((a,b)=>(N(b)?N(b).quan:0)-(N(a)?N(a).quan:0));
  for(const n of L){if(!window.BN_CT.doiChu(z.p,n))continue;const o=N(n);if(o)o.quan+=Math.round(z.quan);const i=D().BORDER.findIndex(b=>(b[0]===z.n&&b[1]===n)||(b[1]===z.n&&b[0]===n));if(i>=0&&S().w.ten)S().w.ten[i]=Math.min(95,(S().w.ten[i]||0)+30);
    news(`${z.ten} dâng ${tenP(z.p)} cho ${tenN(n)}. ${tenN(z.n)} coi đó là cướp đất.`,true);ketNha(z,'theo');xong(z,240);return n}return null}
/* người nhà đã đứng về phía nào thì chịu theo kết cục */
function ketNha(z,kq){for(const c of alive()){if(!inClan(c)||!c.flags||!c.flags.lkTheo||c.flags.lkTheo.id!==z.id)continue;const f=c.flags.lkTheo;delete c.flags.lkTheo;
    if(f.phe==='theo'){if(kq==='dep'){log(`${nameOf(c)} bị truy tội theo ${z.ten} cát cứ.`,'hi');try{G().law.case(c,f.quan?'muu_phan':'chua_chap',{ev:65,mi:f.quan?1:0})}catch(e){console.error(e)}}
      else{let r='';try{r=X.fx(c,{fame:8,tam:4})}catch(e){}log(`${z.ten} nhớ công ${nameOf(c)} đứng về phía mình từ đầu.`+String(r).replace(/<[^>]+>/g,' ').replace(/\s+/g,' '),'gd')}}
    else if(f.phe==='trieu'){let r='';try{r=X.fx(c,kq==='dep'?(c.job==='quan'?{fame:8,fav:6}:{fame:10}):{tam:-4})}catch(e){}log((kq==='dep'?`Triều đình ghi công ${nameOf(c)} lúc ${tenP(z.p)} bị cát cứ.`:`${tenP(z.p)} không về lại triều đình như cũ, công ${nameOf(c)} không ai nhắc.`)+String(r).replace(/<[^>]+>/g,' ').replace(/\s+/g,' '),kq==='dep'?'gd':'hi')}}}
function tien(z){const s=S();if(!P()[z.p]||P()[z.p].nat!==z.n){ketNha(z,'theo');xong(z,120);return 'mat'} /* khu đã đổi chủ vì chiến tranh */
  if(!song(z)){traQuan(z);news(`${z.ten} qua đời, ${tenP(z.p)} trở về với ${tenN(z.n)}.`,lq(z));ketNha(z,'tri');xong(z,180);return 'het'}
  if(z.pha==='tri'){if(s.t>=z.den){traQuan(z);news(`Hết hạn tự trị, ${tenP(z.p)} về lại dưới quyền ${tenN(z.n)}.`,lq(z));xong(z,180);return 'het'}return null}
  if(s.t<z.next)return null;z.next=s.t+R(4,7);const o=N(z.n);const v=vua(z.n);
  if(z.lenh==='an'&&chance(0.6))return tuTri(z);
  if(s.t-z.t>=36&&z.the>=85){const n=theo(z);if(n)return 'theo';return tuTri(z)}
  if(z.lenh!=='dep'&&(v.duc>=65?chance(0.3):z.thuaN>=2&&chance(0.35)))return tuTri(z);
  if(dangDanh(z.n)||!o||o.bac<0||o.quan<z.quan*1.2){z.the=Math.min(100,z.the+R(4,9));const x=K(z.p);if(x)z.quan=Math.min(Math.round(x.dan*0.02),Math.round(z.quan*1.05));return 'cho'} /* thuế giữ lại nuôi thêm quân */
  return dep(z)}
function thang(){const s=S();if(!s||!s.w||!s.kt||s.lkTat)return;for(const z of ds().slice())try{tien(z)}catch(e){console.error(e)}}
function bang(){const L=ds();if(!L.length)return '';const esc=X.EC.esc||(t=>t);return `<p class="kvline" style="margin-top:8px"><b>Vùng cát cứ</b></p><ul class="plain">${L.map(z=>`<li>${esc(tenP(z.p))} của ${esc(tenN(z.n))} · ${esc(z.ten)} ${z.pha==='tri'?'được cho tự trị':'cát cứ'} ${S().t-z.t<12?'chưa đầy một năm':'đã '+Math.floor((S().t-z.t)/12)+' năm'}${z.p===nhaP()?' · <span class="down">nơi nhà mình ở</span>':''}</li>`).join('')}</ul>`}
X.yearly.push(()=>{try{nam()}catch(e){console.error(e)}});
X.fn.lkThang=thang;X.fn.lkNam=nam;
window.BN_LK={thang,nam,noi,tien,dep,tuTri,theo,diem,phan,suc,thueNha,cua,tim,ds,thuLinh,bang,tenN,tenP,nhaNat,get X(){return X}};
});
