/* Bách Niên Thế Gia · d.1.5.94 · BẢN ĐỒ THẾ GIỚI TRONG GAME (chủ dự án 5/12, CLAUDE.md mục 10 ý 43, Tin 23: "tất cả phải riêng, có chức năng cụ thể, code riêng").
   Một việc duy nhất: hiện bản đồ mực (map/world.webp, 3600 × 2025 dặm) và các ký hiệu lên trên, cho phóng, kéo, bấm.
   - Lăn chuột phóng to thu nhỏ quanh con trỏ, kéo để dời, nút + − và về nhà. Phóng càng to càng hiện thêm: kinh, thành → ải, núi → trấn, bến → làng, mỏ.
   - Ký hiệu theo cỡ: kinh vòng đôi có chấm, thành vòng tròn to nhỏ theo dân, trấn ô vuông, làng chấm nhà; ải hình cổng, bến mỏ neo, mỏ cuốc chim;
     thế lực đã biết (sổ BN_BIET): cướp hai đao chéo, môn phái lá cờ, hội giáo ngọn lửa, bộ tộc lều; nhà mình dấu đỏ, người nhà ở xa chấm đỏ, đang đi đường thì dấu trên lộ trình.
   - Biên giới nước theo nước đang giữ khu (đổi khi chiến tranh), biên khu nét chấm mờ khi phóng to; đường đi nét đứt; lộ trình từ nhà tới khu đang chọn nét đỏ.
   - Bấm ký hiệu nào cũng hiện ô thông tin có đuôi mũi tên chỉ đúng chỗ, chỉ ghi điều nhà đã biết (world-tin.js) với số liệu từ world-so.js; thành, trấn, làng có nút xem sơ đồ (world-thanh.js).
   Không tự vẽ số liệu, không tự quyết điều đã biết: chỉ ghép các module trên.
   Engine gọi: BN_WMAP.html(khu đang chọn) trong trang Thế giới, BN_WMAP.bind(app, chọnKhu) sau khi vẽ trang. Trạng thái phóng giữ qua các lần vẽ lại. */
(function(){
const WD=()=>window.D.WORLD;const P=()=>window.D.PROV;
let X=null;const S=()=>X&&X.S;let OPT={};
const V={s:0,x:0,y:0,ok:false};let SEL=null;let BORD=null,NATKEY='',NATPATH='';
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const f1=v=>Math.round(v*10)/10;
const tenN=n=>(window.D.NAT[n]||{}).n||n;
const tenP=p=>(P()[p]||{}).n||p;

/* ---------- biên giới: dựng một lần từ lưới chủ đất 5 dặm, mỗi cặp khu một chuỗi nét ---------- */
function dungBien(){if(BORD)return BORD;const W=WD();const cx=W.cx,cy=W.cy,c=W.cell;const id=new Int16Array(cx*cy);const idx={};W.ids.forEach((p,i)=>idx[p]=i);
  for(let j=0;j<cy;j++)for(let i=0;i<cx;i++){const o=W.ownerAt((i+0.5)*c,(j+0.5)*c);id[j*cx+i]=o!=null&&idx[o]!=null?idx[o]:-1}
  const seg={};const add=(a,b,x1,y1,x2,y2)=>{if(a<0||b<0||a===b)return;const k=a<b?a+'|'+b:b+'|'+a;(seg[k]=seg[k]||[]).push([x1,y1,x2,y2])};
  for(let j=0;j<cy-1;j++)for(let i=0;i<cx-1;i++){const a=id[j*cx+i],b=id[j*cx+i+1],d=id[(j+1)*cx+i+1],e=id[(j+1)*cx+i];if(a===b&&b===d&&d===e)continue;const mx=(i+1)*c,my=(j+1)*c;
    if(a!==b)add(a,b,mx,my-c/2,mx,my);if(b!==d)add(b,d,mx+c/2,my,mx,my);if(e!==d)add(e,d,mx,my+c/2,mx,my);if(a!==e)add(a,e,mx-c/2,my,mx,my)}
  const out={};for(const k in seg){const L=seg[k];const key=(x,y)=>x+','+y;const at={};L.forEach((s,i)=>{(at[key(s[0],s[1])]=at[key(s[0],s[1])]||[]).push(i);(at[key(s[2],s[3])]=at[key(s[2],s[3])]||[]).push(i)});
    const used=new Uint8Array(L.length);const lines=[];
    for(let i=0;i<L.length;i++){if(used[i])continue;used[i]=1;let line=[[L[i][0],L[i][1]],[L[i][2],L[i][3]]];
      for(const dau of [1,0]){let go=true;while(go){go=false;const p=dau?line[line.length-1]:line[0];for(const q of at[key(p[0],p[1])]||[]){if(used[q])continue;used[q]=1;const s=L[q];const nx=s[0]===p[0]&&s[1]===p[1]?[s[2],s[3]]:[s[0],s[1]];if(dau)line.push(nx);else line.unshift(nx);go=true;break}}}
      lines.push(muot(rdp(line,3.6),2))}
    const [a,b]=k.split('|').map(Number);out[k]={a:W.ids[a],b:W.ids[b],d:lines.map(l=>'M'+l.map(p=>f1(p[0])+' '+f1(p[1])).join('L')).join('')}}
  return BORD=out}
/* làm mượt nét biên lưới 5 dặm (Chaikin), giữ hai đầu để các đoạn vẫn nối nhau */
function muot(L,n){for(let k=0;k<n;k++){if(L.length<3)return L;const o=[L[0]];for(let i=0;i<L.length-1;i++){const [ax,ay]=L[i],[bx,by]=L[i+1];if(i>0)o.push([ax*0.75+bx*0.25,ay*0.75+by*0.25]);if(i<L.length-2)o.push([ax*0.25+bx*0.75,ay*0.25+by*0.75])}o.push(L[L.length-1]);L=o}return L}
function rdp(L,eps){if(L.length<3)return L;const [ax,ay]=L[0],[bx,by]=L[L.length-1];let mi=0,md=0;const dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy)||1;
  for(let i=1;i<L.length-1;i++){const d=Math.abs(dy*L[i][0]-dx*L[i][1]+bx*ay-by*ax)/len;if(d>md){md=d;mi=i}}
  if(md<=eps)return [L[0],L[L.length-1]];return rdp(L.slice(0,mi+1),eps).slice(0,-1).concat(rdp(L.slice(mi),eps))}
function bienNuoc(){const B=dungBien();const key=WD().ids.map(p=>P()[p]?P()[p].nat:'').join(',');if(key===NATKEY)return NATPATH;NATKEY=key;
  NATPATH=Object.values(B).filter(o=>P()[o.a]&&P()[o.b]&&P()[o.a].nat!==P()[o.b].nat).map(o=>o.d).join('');return NATPATH}
function bienKhu(){return Object.values(dungBien()).map(o=>o.d).join('')}
/* lãnh thổ từng nước: gom ô lưới 5 dặm thành dải ngang, dải trùng hàng trên thì nối dài xuống; dựng lại khi có khu đổi chủ */
let LANHKEY='',LANH='';
function lanhTho(){const W=WD();const key=W.ids.map(p=>P()[p]?P()[p].nat:'').join(',');if(key===LANHKEY)return LANH;LANHKEY=key;
  const cx=W.cx,cy=W.cy,c=W.cell;const nat=[];for(let j=0;j<cy;j++){const row=[];let i=0;while(i<cx){const o=W.ownerAt((i+0.5)*c,(j+0.5)*c);const n=o&&P()[o]?P()[o].nat:null;let k=i+1;
      while(k<cx){const o2=W.ownerAt((k+0.5)*c,(j+0.5)*c);const n2=o2&&P()[o2]?P()[o2].nat:null;if(n2!==n)break;k++}if(n)row.push([i,k,n]);i=k}nat.push(row)}
  const mo={};const out={};for(let j=0;j<=cy;j++){const row=nat[j]||[];const con={};row.forEach(([a,b,n])=>{const k=a+'|'+b+'|'+n;if(mo[k]){mo[k].h++;con[k]=mo[k]}else con[k]={a,b,n,y:j,h:1}});
    for(const k in mo)if(!con[k]){const z=mo[k];(out[z.n]=out[z.n]||[]).push(`M${z.a*c} ${z.y*c}h${(z.b-z.a)*c}v${z.h*c}h-${(z.b-z.a)*c}Z`)}
    for(const k in mo)delete mo[k];Object.assign(mo,con)}
  LANH=Object.keys(out).map(n=>`<path d="${out[n].join('')}" class="lanh" style="fill:${(window.D.NAT[n]||{}).col||'#888'}"/>`).join('');return LANH}

/* ---------- vị trí ---------- */
const stNha=()=>{const s=S();return s&&s.loc&&WD().stFor?WD().stFor(s.loc.p,s.loc.t,s.loc.v):null};
const khuXY=p=>{const A=P()[p];return A&&A.wx!=null?[A.wx,A.wy]:[WD().khu[p][0],WD().khu[p][1]]};
const thanhXY=p=>{const t=WD().thanhOf(p);return t?[t.x,t.y]:khuXY(p)};
/* thế lực không có tọa độ: đặt ở núi trong khu (môn phái), hay quanh trung tâm khu theo băm */
/* chỗ đóng của thế lực, chọn một lần theo loại rồi ghi vào chính thế lực (f.wx, f.wy, f.wst; lưu trong ván):
   sơn tặc vào núi rừng, cướp biển ra bờ biển, cướp sa mạc vào cát, thổ phỉ ở đồng hay đầm xa thành, bang hội trong thành hay cảng,
   hội giáo ở trấn hay làng, môn phái ở núi trong khu, danh gia ở thành, bộ tộc ở đồng cỏ; đổi khu thì chọn lại */
function tlXY(f){if(f.wx!=null&&f.wp===f.p)return [f.wx,f.wy];const W=WD();const h=W.hash(String(f.id||f.n));const loai=f.loai||'';const L=W.stOf[f.p]||[];const son=(W.poiOf[f.p]||[]).filter(q=>q.k==='son');
  const tim=(ok,tries)=>{const [cx,cy]=khuXY(f.p);for(let k=0;k<(tries||160);k++){const a=((h*(k+7))%3600)/3600*Math.PI*2,rr=12+((h>>(k%13))+k*37)%120;const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr*0.8;if(W.ownerAt(x,y)!==f.p)continue;const b=W.bioAt?W.bioAt(x,y):'';if(ok(b,x,y))return [x,y]}return null};
  const xaThanh=(x,y)=>L.every(s=>s.t<2||Math.hypot(s.x-x,s.y-y)>40);let xy=null,wst=null;
  if(['chinh','ta','trung','vophai','danhmon'].includes(loai)&&son.length){const q=son[h%son.length];xy=[q.x+((h>>3)%24)-12,q.y+10+((h>>8)%14)]}
  else if(loai==='sontac')xy=tim(b=>/^(da|tuyet|caonguyen|rung|rungram|rungtaiga|doi|doithao)$/.test(b))||(son.length?[son[h%son.length].x+14,son[h%son.length].y+16]:null);
  else if(loai==='haitac')xy=tim((b,x,y)=>b!=='bien'&&['-8,0','8,0','0,-8','0,8'].some(d=>{const [dx,dy]=d.split(',').map(Number);return W.bioAt(x+dx,y+dy)==='bien'}));
  else if(loai==='macphi')xy=tim(b=>/^(samac|bansamac|cat)$/.test(b));
  else if(loai==='thophi')xy=tim((b,x,y)=>/^(dongbang|thao|dam|doi|doithao|thunglung)$/.test(b)&&xaThanh(x,y));
  else if(loai==='botoc')xy=tim(b=>/^(thao|caonguyen|doithao)$/.test(b));
  if(!xy){const want=loai==='banghoi'||loai==='danhgia'?L.filter(s=>s.t>=2):loai==='hoigiao'?L.filter(s=>s.t<=1):[];if(want.length){const s=want[h%want.length];xy=[s.x+12,s.y-10];wst=s.id}}
  if(!xy)xy=tim(()=>true)||[khuXY(f.p)[0]+20,khuXY(f.p)[1]+20];
  f.wx=Math.round(xy[0]);f.wy=Math.round(xy[1]);f.wp=f.p;if(wst)f.wst=wst;return [f.wx,f.wy]}
/* nơi ở cụ thể của một người nhà ở xa: ghế quan (huyện thì trấn, cao hơn thì thành), doanh trại ở thành, giang hồ ở chỗ đóng của phái */
function noiNguoi(c,p){const W=WD();const L=W.stOf[p]||[];const th=W.thanhOf(p);const D=window.D;
  if(c.seat&&D.seatWhere){const w=D.seatWhere(c.seat);if(w&&w.p===p){const huyen=/huyen|huyện|ai|ải|cang|cảng/i.test(String(w.unit||c.seat));if(huyen){const tr=L.filter(s=>s.t===1);if(tr.length)return tr[W.hash(String(c.seat))%tr.length]}return th}}
  if(c.job==='quan_ngu'&&window.BN_WQ){const tr=window.BN_WQ.trai().find(z=>z.p===p);if(tr)return {x:tr.x,y:tr.y,n:tr.ten,id:'tr_'+p}}
  if(c.flags&&c.flags.ghCP&&window.BN_TL){const fz=window.BN_TL.song().find(z=>z.p===p&&(z.id===c.flags.ghCP||z.id===(c.flags.ghCP||{}).id));if(fz){const [x,y]=tlXY(fz);return {x,y,n:fz.n,id:null}}}
  return th}
function lotrinh(){const s=S();if(!s||!s.journey)return null;const j=s.journey;const di=j.di||[j.from,j.to];const fr=Math.max(0,Math.min(1,1-j.left/Math.max(1,j.total)));const seg=fr*(di.length-1);const i=Math.min(di.length-2,Math.floor(seg));if(i<0)return khuXY(di[0]);
  const pts=WD().road(di[i],di[i+1]);const u=seg-i;const k=Math.min(pts.length-1,Math.round(u*(pts.length-1)));return pts[k]}
const nguoiNha=()=>X?X.alive().filter(c=>X.inClan(c)&&!c.dead):[];

/* ---------- ký hiệu (vẽ ở tọa độ dặm, cỡ giữ nguyên trên màn nhờ lớp .k co theo phóng) ---------- */
const SYM={
  kinh:`<circle r="8.5" class="sy-n"/><circle r="5" class="sy-n"/><circle r="2" class="sy-f"/>`,
  thanh:r=>`<circle r="${r}" class="sy-n"/><circle r="${f1(r*0.38)}" class="sy-f"/>`,
  tran:`<rect x="-3.6" y="-3.6" width="7.2" height="7.2" class="sy-n"/>`,
  lang:`<path d="M-3 1.5v-3l3 -2.4l3 2.4v3Z" class="sy-n"/>`,
  ai:`<path d="M-7 4v-8h14v8M-4 4v-5a4 4 0 0 1 8 0v5M-8.5 -4h17" class="sy-l"/>`,
  ben:`<path d="M0 -6v11M-4 -3h8M-5 2q5 5 10 0" class="sy-l"/><circle cy="-7" r="1.6" class="sy-l"/>`,
  mo:`<path d="M-5 5l9 -9M-6 -2q4 -5 10 -4q-1 4 -4 6" class="sy-l"/>`,
  son:`<path d="M-7 3l7 -9l7 9" class="sy-l"/>`,
  cuop:`<path d="M-6 -6l12 12M6 -6l-12 12M-6 -2l4 -4M6 -2l-4 -4" class="sy-r"/>`,
  vo:`<path d="M-4 7v-15M-4 -8h10l-3 3.5l3 3.5h-10" class="sy-v"/>`,
  giao:`<path d="M0 6q-6 -3 -3 -9q1 3 3 3q-1 -5 3 -9q-1 5 3 8q2 4 -6 7Z" class="sy-r"/>`,
  quy:`<path d="M-7 5l7 -11l7 11ZM-2 5v-4h4v4" class="sy-v"/>`,
  nha:`<path d="M0 0l-6 -12a7 7 0 1 1 12 0Z" class="sy-red"/><circle cy="-15" r="2.6" class="sy-paper"/>`,
  nguoi:`<circle r="4" class="sy-red"/>`,
  chi:`<path d="M-6 4v-6l6 -5l6 5v6Z" class="sy-red"/><rect x="-1.6" y="0" width="3.2" height="4" class="sy-paper"/>`,
  trai:`<path d="M-8 5l8 -12l8 12Z" class="sy-n" style="fill:NATCOL;fill-opacity:.55"/><path d="M-2.5 5l2.5 -5l2.5 5" class="sy-l"/><path d="M0 -7v-5l5 1.5l-5 1.5" class="sy-l"/>`,
  dao:`<path d="M-9 6h18l-3 -5h-12Z" class="sy-n" style="fill:NATCOL"/><path d="M-3 1v-14M-3 -13l9 2.5l-9 2.5" class="sy-war"/>`,
  lo_buon:`<rect x="-6" y="-5" width="10" height="6" class="sy-n"/><circle cx="-3" cy="3" r="2" class="sy-l"/><circle cx="3" cy="3" r="2" class="sy-l"/>`,
  lo_quan:`<path d="M-5 4v-7h10v7M-7 -3h14M-8 4h16" class="sy-l"/>`,
  lo_su:`<path d="M-3 6v-14l9 3l-9 3" class="sy-l"/>`,
  lo_cuop:`<path d="M-4 -4l8 8M4 -4l-8 8" class="sy-r"/>`,
  lo_phai:`<path d="M0 -7v12M-3 3h6" class="sy-v"/>`,
  lo_tao:`<path d="M-7 1h14l-3 4h-8ZM0 1v-8l5 6h-5" class="sy-l"/>`,
  tran2:`<path d="M-8 -8l16 16M8 -8l-16 16M-8 -4l4 -4M8 -4l-4 -4" class="sy-war"/>`,
  di:`<path d="M0 0l-5 -10h10Z" class="sy-red"/><circle cy="-13" r="3" class="sy-red"/>`};
const g=(x,y,cls,data,inner,lab,labCls,off)=>`<g class="${cls}" transform="translate(${f1(x)},${f1(y)})"${data?` data-wm="${esc(data)}" tabindex="0" role="button" aria-label="${esc(lab||'')}"`:''}><g class="k">${off?`<g transform="translate(${off[0]},${off[1]})">`:''}${inner}${lab?`<text y="${labCls==='lt'?-13:16}" class="${labCls||'lb'}">${esc(lab)}</text>`:''}${data?'<circle r="13" class="hit"/>':''}${off?'</g>':''}</g></g>`;

/* ải cách một thành mang tên cửa ải (… quan, … ải) dưới 45 dặm thì gộp vào thành ấy */
function aiTrong(q){return (WD().stOf[q.p]||[]).find(s=>s.t>=2&&/( quan| ải)$/i.test(s.n)&&Math.hypot(s.x-q.x,s.y-q.y)<45)}
function lopSvg(selP){const W=WD();const L=[];const s=S();
  /* chữ vùng to, vẽ theo dặm (co theo bản đồ) */
  (W.regions||[]).forEach(([n,x,y])=>L.push(`<text x="${x}" y="${y}" class="vung">${esc(n)}</text>`));
  /* tên núi, hồ, sông lớn (phóng vừa) */
  (W.ranges||[]).forEach(r=>{if(!r[0])return;L.push(g(r[1],r[2],'l2 nm','',`<text class="lnui">${esc(r[0])}</text>`))});
  (W.lakes||[]).forEach(l=>L.push(g(l[1],l[2]+l[3]*0.2,'l3 nm','',`<text class="lnuoc">${esc(l[0])}</text>`)));
  (W.riv||[]).forEach(r=>{if(r[2]||!r[3])return;const pts=String(r[3]).split(' ');if(pts.length<6)return;const [x,y]=pts[Math.floor(pts.length*0.45)].split(',').map(Number);L.push(g(x,y-8,'l3 nm','',`<text class="lnuoc">${esc(r[0])}</text>`))});
  L.push(`<g class="lanhtho">${lanhTho()}</g>`);
  /* biên khu, biên nước, đường */
  L.push(`<path d="${bienKhu()}" class="bkhu l2"/>`);L.push(`<path d="${bienNuoc()}" class="bnuoc"/>`);
  L.push(`<path d="${W.roads.map(r=>'M'+String(r[4]).split(' ').join('L')).join('')}" class="duong l1"/>`);
  /* khu đang chọn: viền đậm */
  L.push(`<path d="" class="khuchon"/>`); /* d.1.5.108: viền khu đang chọn điền ở bind (khuChon), chuỗi bản đồ không đổi theo khu */
  /* thiên tai đang có hay sắp tới */
  if(OPT.dis)try{OPT.dis().forEach(d=>d.provs.forEach(p=>{const [x,y]=khuXY(p);L.push(`<circle cx="${f1(x)}" cy="${f1(y)}" r="${32+d.sev*10}" class="thientai${d.sap?' sap':''}"/>`);L.push(g(x,y-30-d.sev*10,'l0 tai','khu:'+p,'',d.n+(d.sap?' (sắp tới)':''),'ltai'))}))}catch(e){}
  /* căng thẳng biên giới, tiền tuyến, khu đang bị chiếm */
  if(s&&s.w){const B=dungBien();const cap=(a,b)=>B[a<b?a+'|'+b:b+'|'+a]||B[b<a?b+'|'+a:a+'|'+b]||Object.values(B).find(o=>(o.a===a&&o.b===b)||(o.a===b&&o.b===a));
    (window.D.BORDER||[]).forEach((b,i)=>{const ph=(s.w.ph||[])[i]||0;if(!ph)return;const tt=window.BN_CT?window.BN_CT.tienTuyen(i):[b[4],b[5]];if(!tt)return;const o=cap(tt[0],tt[1]);if(o)L.push(`<path d="${o.d}" class="cangthang ph${ph}"/>`)});
    const fr=OPT.front?OPT.front():{};for(const p in fr){const [x,y]=khuXY(p);L.push(g(x,y,'l0 tran','khu:'+p,SYM.tran2,'Tiền tuyến','ltai'))}
    (s.w.wars||[]).forEach(w=>{for(const p in (w.chiem||{})){const o=WD().thanhOf(p);const [x,y]=o?[o.x,o.y]:khuXY(p);const nat=window.D.NAT[w.chiem[p]];L.push(`<circle cx="${f1(x)}" cy="${f1(y)}" r="26" class="bichiem"/>`);L.push(g(x,y+26,'l0 tai','khu:'+p,'','Bị '+(nat?nat.n:'giặc')+' chiếm','ltai'))}})}
  /* doanh trại và đạo quân: trại luôn hiện (biết có trại), quân số theo mức biết binh; đạo quân hiện khi là quân nước mình hay đang ở khu nhà biết tin binh */
  if(window.BN_WQ&&s){try{const T=BT();const NHA=s.loc?P()[s.loc.p].nat:null;
    window.BN_WQ.trai().forEach(tr=>L.push(g(tr.x,tr.y,'l2 trai','tr:'+tr.p,SYM.trai.replace('NATCOL',(window.D.NAT[tr.nat]||{}).col||'#555'),tr.ten,'ls')));
    window.BN_WQ.dao().forEach(a=>{const b=T&&a.p?T.biet(a.p):{binh:0};if(a.nat!==NHA&&!(b.binh>=1)&&!(s.loc&&a.p===s.loc.p))return;
      if(a.pha==='di'&&a.con.length>1)L.push(`<path d="M${a.con.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}" class="hanhquan"/>`);
      if(a.pha==='vay'){const st=WD().stById[a.st];if(st){L.push(`<circle cx="${f1(st.x)}" cy="${f1(st.y)}" r="20" class="vaythanh"/>`);L.push(g(st.x,st.y+20,'l0 tai','dq:'+a.id,'','Đang bị vây','ltai'))}}
      L.push(g(a.x,a.y,'l0 dq','dq:'+a.id,SYM.dao.replace('NATCOL',(window.D.NAT[a.nat]||{}).col||'#555'),'Quân '+tenN(a.nat),'lt'))})}catch(e){console.error(e)}}
  /* d.1.5.97 (Tin 39, đợt 3): đoàn người có lộ trình ở khu nhà và khu kề; tào vận nước mình khi nhà có quan */
  if(window.BN_WLO&&s){try{window.BN_WLO.ds().forEach(o=>{if(o.con.length>1&&o.loai==='tao')L.push(`<path d="M${o.con.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}" class="hanhquan lo"/>`);L.push(g(o.x,o.y,'l1 lo','lo:'+o.id,SYM['lo_'+(o.loai==='pchien'?'phai':o.loai)]||SYM.nguoi,o.n,'lt'))})}catch(e){console.error(e)}}
  /* lộ trình tới khu đang chọn */
  L.push(`<path d="" class="lotrinh"/>`); /* d.1.5.108: lộ trình tới khu đang chọn điền ở bind (khuChon) */
  if(s&&s.journey){const j=s.journey;const di=j.di||[];let d='';for(let i=1;i<di.length;i++)d+='M'+W.road(di[i-1],di[i]).map(p=>f1(p[0])+' '+f1(p[1])).join('L');L.push(`<path d="${d}" class="lotrinh di"/>`)}
  /* điểm đặc biệt (vẽ trước nơi ở để thành nằm trên ải cùng chỗ, d.1.5.95) */
  for(const q of W.poi){const sy=SYM[q.k];if(!sy)continue;const lv=q.k==='ai'?'l1':q.k==='ben'?'l3':q.k==='mo'?'l4':'l2';if(q.k==='son')continue;if(q.k==='ai'&&aiTrong(q))continue; /* d.1.5.97 (Tin 39): Ngọc Môn quan và Côn Nam quan vẽ chồng nhau */const sat=(W.stOf[q.p]||[]).concat(...(q.r||[]).map(p=>W.stOf[p]||[])).find(s=>s.t>=2&&Math.hypot(s.x-q.x,s.y-q.y)<85);const off=sat?[q.x>=sat.x?22:-22,-16]:null;L.push(g(q.x,q.y,lv+' poi','poi:'+q.id,sy,q.n,'ls',off))}
  /* làng, trấn, thành, kinh: ký hiệu nhỏ trước, to sau */
  const st=W.st.slice().sort((a,b)=>a.t-b.t);const hId=(stNha()||{}).id;
  for(const o of st){const lab=o.id===hId&&!(s&&s.journey)?'':o.n;
    if(o.t===0)L.push(g(o.x,o.y,'l4 st','st:'+o.id,SYM.lang,lab,'ls'));
    else if(o.t===1)L.push(g(o.x,o.y,'l3 st','st:'+o.id,SYM.tran,lab,'ls'));
    else if(o.t===2){const r=o.s>0.08?6.5:o.s>0.05?5.5:4.6;L.push(g(o.x,o.y,'l1 st','st:'+o.id,SYM.thanh(r),lab,'lb'))}
    else L.push(g(o.x,o.y,'l0 st kinh','st:'+o.id,SYM.kinh,lab,'lk'))}
  /* thế lực đã biết */
  if(window.BN_TL&&window.BN_BIET){try{const LO=window.BN_TL.LOAI;window.BN_TL.song().filter(f=>window.BN_BIET.coTl(f)).forEach(f=>{const nh=(LO[f.loai]||{}).nh;const sy=nh==='cuop'?SYM.cuop:nh==='vo'?SYM.vo:nh==='giao'?SYM.giao:SYM.quy;const [x,y]=tlXY(f);
      L.push(g(x,y,'l2 tl tl-'+(f.loai==='ta'?'ta':nh),'tl:'+f.id,sy,f.n,'ls',f.wst?[18,-14]:null))})}catch(e){}}
  /* người nhà */
  if(s){const h=stNha();const nhaXY=h?[h.x,h.y]:s.loc?khuXY(s.loc.p):null;
    if(s.journey){const p=lotrinh();if(p)L.push(g(p[0],p[1],'l0 nha','nha:di',SYM.di,'Cả nhà đang đi đường','lt'))}
    else if(nhaXY)L.push(g(nhaXY[0],nhaXY[1],'l0 nha','nha:',SYM.nha,'Nhà mình'+(h?' · '+h.n:''),'lt',[20,-14])); /* d.1.5.97 (Tin 39): dấu nhà lệch lên phải, không che thành, trấn, làng nhà ở */
    const xa={};nguoiNha().forEach(c=>{let p=null;try{p=X.EC.whereP(c)}catch(e){}if(!p||(s.loc&&p===s.loc.p&&!c.seat&&!(c.job==='quan_ngu'&&c.away)))return;if(c.hh&&X.EC.mainHH&&c.hh!==X.EC.mainHH()&&!c.seat)return;const o=noiNguoi(c,p);if(!o)return;if(h&&o.id===h.id)return;const k=p+'|'+(o.id||Math.round(o.x)+','+Math.round(o.y));(xa[k]=xa[k]||{p,o,L:[]}).L.push(c)});
    for(const k in xa){const {p,o,L:LL}=xa[k];const n=LL.length;L.push(g(o.x,o.y,'l1 nha','ng:'+k,SYM.nguoi+`<text x="0" y="3" class="so">${n}</text>`,n===1?X.nameOf(LL[0]):n+' người nhà','lt',[15,-13]))}
    if(OPT.chi)try{OPT.chi().forEach(cc=>{const o=WD().thanhOf(cc.p)||{x:khuXY(cc.p)[0],y:khuXY(cc.p)[1]};L.push(g(o.x,o.y,'l1 nha','chi:'+cc.id,SYM.chi,cc.n,'lt',[-15,-13]))})}catch(e){}}
  return L.join('')}

/* ---------- ô thông tin ---------- */
const BT=()=>window.BN_WTIN,BS=()=>window.BN_WSO;
const dong=(k,v)=>`<div class="wm-r"><span>${esc(k)}</span><b>${v}</b></div>`;
function so(v,muc){const T=BT();if(muc<=0||v==null)return '<i>không rõ</i>';if(muc===1)return esc(T.uoc(v));return esc(T.lamTron(Math.round(v),muc).toLocaleString('vi-VN'))}
const chu=(v,muc,L)=>muc<=0||v==null?'<i>không rõ</i>':esc(BT().muc(v,L));
function infoNoi(id){const st=WD().stById[id];if(!st)return '';const T=BT(),B=BS();const b=T?T.biet(st.p):{dan:1,kho:0,binh:0,why:[]};const bt=T?T.banTin(st.p):{o:null,tre:0};
  if(B&&B.dauQuan&&st.t>=1&&(b.dan>=2||b.kho>=2))try{B.dauQuan(st,1)}catch(e){}
  const n=B?B.noi(id,bt.o||undefined):null;const loai=st.t>=3?'Kinh thành':st.t===2?'Thành':st.t===1?'Trấn':'Làng';
  let h=`<h4>${esc(st.n)}</h4><div class="wm-sub">${loai} · ${esc(tenP(st.p))} · ${esc(tenN(P()[st.p]&&P()[st.p].nat))}</div>`;
  {const ai=(WD().poi||[]).filter(q=>q.k==='ai'&&aiTrong(q)===st);ai.forEach(q=>{h+=dong('Cửa ải',esc(q.n)+(q.r?' · nối '+q.r.map(tenP).map(esc).join(' và '):''))})}
  if(n){h+=dong('Dân',so(n.dan,b.dan));h+=dong('Mức sống',b.dan>=1?esc(n.msTxt):'<i>không rõ</i>');
    if(b.dan>=2){const dq=st.t>=1&&B.dauQuan?B.dauQuan(st):null;if(dq)h+=dong(dq.chuc,dq.n?esc(dq.n)+(dq.nha?' <em>(người nhà)</em>':''):'<i>đang trống</i>');else if(st.t===0)h+=dong(n.dau.chuc,esc(n.dau.n)+(b.dan>=3?` <small>${n.dau.tuoi} tuổi</small>`:''))}
    if(st.t>=2){h+=dong('Kho lương',b.kho>=2?so(n.kho,b.kho)+' thạch':chu(n.kho/Math.max(1,n.dan)*60,b.kho,['đầy','khá','vừa','vơi','cạn']));
      h+=dong('Ngân khố thành',b.kho>=2?so(n.nganKho,b.kho)+' bạc':'<i>không rõ</i>');
      h+=dong('Quân giữ thành',so(n.binh,b.binh));h+=dong('Sĩ khí',b.binh>=1?esc(n.siTxt):'<i>không rõ</i>');
      h+=dong('Tường thành',b.binh>=2?n.tuong+'/100':chu(n.tuong,b.binh,['kiên cố','vững','tạm','hư hại','đổ nát']));
      h+=dong('Cổng thành',b.binh>=2?n.cong+'/100':chu(n.cong,b.binh,['kiên cố','vững','tạm','hư hại','đổ nát']));
      h+=dong('Dân vọng',b.dan>=2||b.kho>=1?esc(n.dvTxt):'<i>không rõ</i>');
      const Q=n.quan.filter(q=>!q.trong&&q.local).slice(0,4);if(b.kho>=2&&Q.length)h+=`<div class="wm-q"><span>Quan lại</span>${Q.map(q=>`<div>${esc(q.chuc)}: ${esc(q.n)}${q.nha?' <em>(người nhà)</em>':''}${b.kho>=3?` · ${q.liem>=70?'thanh liêm':q.liem>=45?'tạm được':'tham'}`:''}</div>`).join('')}</div>`;
      else if(b.kho<2)h+=dong('Quan lại','<i>chỉ biết qua lời đồn</i>')}
    else if(st.t===1)h+=dong('Lính tuần',so(n.binh,b.binh))}
  if(bt.tre>0&&b.dan<3)h+=`<div class="wm-tre">Tin này từ khoảng ${bt.tre} tháng trước.</div>`;
  const s0=S();const laNha=s0&&!s0.journey&&(stNha()||{}).id===st.id;
  h+=`<div class="wm-btn"><button data-wmgo="so:${esc(id)}">Xem sơ đồ</button></div>`+(OPT.doi&&!laNha?`<div class="wm-btn"><button data-wmgo="doi:${esc(id)}">Dời nhà tới đây</button></div>`:laNha?'<div class="wm-tre">Nhà mình ở đây.</div>':'');return h}
function infoKhu(p){const A=P()[p];if(!A)return '';const T=BT(),B=BS();const b=T?T.biet(p):{dan:1};const k=B?B.khu(p):null;const L=(WD().stOf[p]||[]);
  let h=`<h4>${esc(A.n)}</h4><div class="wm-sub">Khu · ${esc(tenN(A.nat))}</div>`;
  if(k)h+=dong('Dân cả khu',so(k.dan,b.dan));h+=dong('Nơi ở',`${L.filter(s=>s.t>=2).length} thành, ${L.filter(s=>s.t===1).length} trấn, ${L.filter(s=>s.t===0).length} làng`);
  return h}
function infoTrai(p){const tr=window.BN_WQ&&window.BN_WQ.trai().find(z=>z.p===p);if(!tr)return '';const T=BT();const b=T?T.biet(p):{binh:0};
  let h=`<h4>${esc(tr.ten)}</h4><div class="wm-sub">${tr.kinh?'Cấm quân':'Doanh trại biên'} · ${esc(tenN(tr.nat))} · ${esc(tenP(p))}</div>`;
  h+=dong('Quân trong trại',so(tr.quan,b.binh));h+=dong('Địa thế',esc(tr.dia));
  const ra=window.BN_WQ.dao().filter(a=>a.tu===p&&a.nat===tr.nat);if(ra.length&&b.binh>=1)h+=dong('Đang xuất trận',ra.length+' đạo quân');
  return h}
function infoDao(id){const a=window.BN_WQ&&window.BN_WQ.dao().find(z=>z.id===id);if(!a)return '';const T=BT();const b=T&&a.p?T.biet(a.p):{binh:0};const s=S();const ta=s&&s.loc&&P()[s.loc.p].nat===a.nat;const bb=Math.max(b.binh,ta?2:0);
  let h=`<h4>Đạo quân ${esc(tenN(a.nat))}</h4><div class="wm-sub">${a.pha==='vay'?'Đang vây '+esc((WD().stById[a.st]||{}).n||tenP(a.muc))+(bb>=1?', đã '+a.vay+' tháng':''):'Đang hành quân qua vùng '+esc(a.dia)+' nhắm '+esc(tenP(a.muc))}</div>`;
  if(a.cu>0)h+=`<div class="wm-tre">Tin này từ khoảng ${a.cu} tháng trước.</div>`;
  if(bb>=1)h+=dong('Chủ tướng',esc(a.tuong));if(a.nha&&a.nha.length)h+=dong('Người nhà theo quân',a.nha.map(id=>{const c=X.P(id);return c?esc(X.nameOf(c)):''}).filter(Boolean).join(', '));if(a.loai==='xung')h+=dong('Việc','quấy phá biên giới rồi rút');h+=dong('Quân số',so(a.quan,bb));if(bb>=2)h+=dong('Xuất từ',esc(tenP(a.tu)))+dong('Lương mang theo',a.luong+' tháng');
  if(a.pha==='vay'&&bb>=2){const n=window.BN_WSO&&window.BN_WSO.noi(a.st);if(n)h+=dong('Thành bị vây',`cổng ${n.cong}/100 · tường ${n.tuong}/100`)}
  return h+`<div class="wm-btn"><button data-wmgo="khu:${esc(a.muc)}">Xem khu đích</button></div>`}
function infoLo(id){const o=window.BN_WLO&&window.BN_WLO.ds().find(z=>z.id===id);if(!o)return '';const x=o.o;let h=`<h4>${esc(o.n)}</h4><div class="wm-sub">Từ ${esc(tenP(o.tu))} đi ${esc(tenP(o.muc))}</div>`;
  if(x.loai==='buon')h+=dong('Hàng',esc(x.hang))+dong('Số xe',x.xe);if(x.loai==='quan'){const T=window.D.OFFICES[x.key.split('|')[0]];h+=dong('Đi nhậm',esc(T?T.n:''))}if(x.loai==='su')h+=dong('Sứ nước',esc(tenN(x.nuoc)));
  if(x.loai==='cuop'||x.loai==='phai'||x.loai==='pchien'){const f=window.BN_TL&&window.BN_TL.lay(x.fz);if(f)h+=dong('Thuộc',esc(f.n));h+=dong('Số người',x.ng)}if((x.loai==='phai'||x.loai==='pchien')&&x.viec)h+=dong('Việc',esc(x.viec));
  if(x.loai==='tao')h+=dong('Lương chở',x.thoc.toLocaleString('vi-VN')+' thạch')+(x.mat?dong('Đã bị cướp',x.mat.toLocaleString('vi-VN')+' thạch'):'');
  if(x.np&&X.EC.G&&X.EC.G.np){const n=X.EC.G.np.get(x.np);if(n)h+=dong('Người cầm đầu',esc(n.n))}return h+`<div class="wm-btn"><button data-wmgo="khu:${esc(o.muc)}">Xem nơi đến</button></div>`}
function infoPoi(id){const q=WD().poi.find(z=>z.id===id);if(!q)return '';const KIND={ai:'Cửa ải',ben:'Bến đò',mo:'Mỏ',son:'Núi'};
  let h=`<h4>${esc(q.n)}</h4><div class="wm-sub">${KIND[q.k]||''} · ${esc(tenP(q.p))}</div>`;
  if(q.k==='ai'&&q.r)h+=dong('Nối',q.r.map(tenP).map(esc).join(' và '));if(q.k==='ben')h+=dong('Qua sông',q.cau?'có cầu':'đò ngang');
  if(q.k==='mo')h+=dong('Loại',{sat:'sắt',dong:'đồng',muoi:'muối',vang:'vàng',bac:'bạc',ngoc:'ngọc',than:'than'}[q.m]||esc(q.m||'không rõ'));return h}
function infoTl(id){if(!window.BN_TL)return '';const f=window.BN_TL.song().find(z=>z.id===id);if(!f)return '';const LO=window.BN_TL.LOAI[f.loai]||{};const qua=f.rel||(window.BN_BIET&&window.BN_BIET.coTl(f)&&f.rel!=null);
  let h=`<h4>${esc(f.n)}</h4><div class="wm-sub">${esc(LO.n||'')} · ${esc(tenP(f.p))}</div>`;h+=dong('Thế',f.pow>=70?'rất mạnh':f.pow>=50?'mạnh':f.pow>=30?'vừa':'yếu');
  const dau=f.ng&&f.ng[0]||f.chu||null;if(dau&&dau.n)h+=dong('Đứng đầu',esc(dau.n));if(f.rel)h+=dong('Với nhà mình',f.rel>=60?'thân':f.rel>=30?'giao hảo':f.rel<=-30?'thù':f.rel<0?'không ưa':'xa lạ');
  return h}
function infoNha(){const s=S();if(!s)return '';const h0=stNha();let h=`<h4>Nhà mình</h4>`;
  if(s.journey){h+=`<div class="wm-sub">Đang đi tới ${esc(tenP(s.journey.to))}, còn khoảng ${s.journey.left} tháng</div>`}
  else h+=`<div class="wm-sub">${h0?esc(h0.n)+' · ':''}${esc(tenP(s.loc.p))}</div>`;
  const o=nguoiNha().filter(c=>{try{return X.EC.whereP(c)===s.loc.p}catch(e){return false}});h+=dong('Người ở nhà',o.length+' người');
  if(h0&&!s.journey)h+=`<div class="wm-nha">${infoNoi(h0.id)}</div>`;return h}
function ngList(key){const [p,o]=key.split('|');return nguoiNha().filter(c=>{let q=null;try{q=X.EC.whereP(c)}catch(e){}if(q!==p)return false;if(c.hh&&X.EC.mainHH&&c.hh!==X.EC.mainHH()&&!c.seat)return false;const n=noiNguoi(c,p);return n&&((n.id||Math.round(n.x)+','+Math.round(n.y))===o)})}
function infoChi(id){const s=S();const hh=s&&s.hh[id];if(!hh)return '';const L=nguoiNha().filter(c=>c.hh===id);
  return `<h4>${esc(hh.name||'Chi họ')}</h4><div class="wm-sub">Chi họ ở ${esc(tenP(hh.p))}</div>`+dong('Người trong chi',L.length+' người')+(hh.money!=null?dong('Quỹ chi',Math.round(hh.money).toLocaleString('vi-VN')+' đồng'):'')}
function infoNguoi(key){const p=key.split('|')[0];const L=ngList(key);const o=noiNguoi(L[0]||{},p)||{};
  return `<h4>Người nhà ở ${esc(o.n||tenP(p))}</h4>`+L.map(c=>`<div class="wm-r"><span>${esc(X.nameOf(c))}</span><b>${esc(c.job&&window.D.JOBS&&window.D.JOBS[c.job]?window.D.JOBS[c.job].n:'')}</b></div>`).join('')}
function info(sel){const [k,id]=[sel.k,sel.id];try{if(k==='st')return infoNoi(id);if(k==='khu')return infoKhu(id);if(k==='poi')return infoPoi(id);if(k==='tl')return infoTl(id);if(k==='nha')return infoNha();if(k==='ng')return infoNguoi(id);if(k==='chi')return infoChi(id);if(k==='tr')return infoTrai(id);if(k==='dq')return infoDao(id);if(k==='lo')return infoLo(id)}catch(e){console.error(e)}return ''}

/* ---------- khung, phóng, kéo ----------
   d.1.5.95 (Tin 34, 35): bảng thông tin là cột dài bên trái bản đồ (chỗ đang chọn ở trên, thông tin khu, thế lực, vương triều ở dưới), không còn ô nổi bị cắt;
   chỗ đang chọn có vòng đỏ nhấp nháy trên bản đồ; thu nhỏ được tới khi thấy cả bản đồ (vừa khung, đặt giữa); chú giải gập lại được; nhãn chồng nhau thì ẩn nhãn kém quan trọng. */
let CUR=null;
/* d.1.5.108 (Tin 54: bản đồ giật trên điện thoại): giữ nút DOM bản đồ giữa các lần vẽ lại trang; chuỗi khác thì dựng mới */
const GIU={s:null,node:null};
function loTrinh(selP){const s=S();const W=WD();let d='';if(s&&s.loc&&selP&&selP!==s.loc.p&&window.D.route){const r=window.D.route(s.loc.p,selP,OPT.thang?OPT.thang():null);if(r&&r.di)for(let i=1;i<r.di.length;i++)d+='M'+W.road(r.di[i-1],r.di[i]).map(p=>f1(p[0])+' '+f1(p[1])).join('L')}return d}
function khuChon(vp,selP){const el=vp.querySelector('.khuchon');if(el)el.setAttribute('d',selP?Object.values(dungBien()).filter(o=>o.a===selP||o.b===selP).map(o=>o.d).join(''):'');
  const lt=vp.querySelector('.lotrinh');if(lt){let d='';try{d=loTrinh(selP)}catch(e){}lt.setAttribute('d',d)}}
function html(selP,side){const W=WD();if(!W)return '';CUR=selP;
  const inn=`<div class="wm-in" style="width:${W.W}px;height:${W.H}px"><img class="wm-img" src="map/world.webp" width="${W.W}" height="${W.H}" alt="" draggable="false"><div class="wm-hi"></div><svg class="wm-svg" viewBox="0 0 ${W.W} ${W.H}" width="${W.W}" height="${W.H}">${lopSvg(selP)}<g class="wm-mark" style="display:none"><g class="k"><circle r="15" class="mk1"/><circle r="15" class="mk2"/></g></g></svg></div>`;
  const giu=inn===GIU.s&&GIU.node;if(!giu){GIU.s=inn;GIU.node=null}
  return `<div class="wmbox"><aside class="wm-side" id="wmside"><div class="wm-selc">${selHtml()}</div><div class="wm-khu">${side||''}</div></aside>
   <div class="wm" id="wmap">${giu?'<div class="wm-in" data-giu="1"></div>':inn}
   <div class="wm-ctl"><button data-wmz="1" title="Phóng to">+</button><button data-wmz="-1" title="Thu nhỏ">−</button><button data-wmz="2" title="Xem cả bản đồ">⤢</button><button data-wmz="0" title="Về nhà">⌂</button></div>
   <details class="wm-leg"><summary>Chú giải</summary><div class="wm-legc"><span><i class="lg kinh"></i>Kinh</span><span><i class="lg thanh"></i>Thành</span><span><i class="lg tran"></i>Trấn</span><span><i class="lg lang"></i>Làng</span><span><i class="lg nha"></i>Nhà mình</span><span><i class="lg ng"></i>Người nhà</span><span><i class="lg chi"></i>Chi họ</span><span><b class="lgs">⨯</b>Cướp</span><span><b class="lgs v">⚑</b>Môn phái</span><span><i class="lg bn"></i>Biên giới</span><span><b class="lgs">▲</b>Doanh trại</span><span><b class="lgs">⚑</b>Đạo quân</span><span><i class="lg ct"></i>Căng thẳng, chiến sự</span><span><i class="lg tt"></i>Thiên tai</span><span><i class="lg mk"></i>Chỗ đang xem</span><span class="mo">Lăn chuột hay chụm hai ngón để phóng, kéo để dời</span></div></details></div></div>`}
function selHtml(){const c=SEL?info(SEL):'';if(c)return `<div class="wm-cur"><button class="wm-tipx" aria-label="Bỏ chọn" title="Bỏ chọn">×</button>${c}</div>`;
  return `<div class="wm-goi">Bấm một nơi trên bản đồ để xem. Bấm đất trống để xem cả khu.</div>`}
/* d.1.5.108: lúc đang kéo, phóng chỉ dịch lớp bản đồ (nhe); nét, cỡ dấu, nhãn chồng, ô ảnh tính lại khi buông tay (apdung) */
function nhe(root){const vp=root.querySelector('#wmap');if(!vp)return;const inn=vp.querySelector('.wm-in');if(inn)inn.style.transform=`translate(${f1(V.x)}px,${f1(V.y)}px) scale(${V.s})`}
function apdung(root){const vp=root.querySelector('#wmap');if(!vp)return;const inn=vp.querySelector('.wm-in');
  inn.style.transform=`translate(${f1(V.x)}px,${f1(V.y)}px) scale(${V.s})`;inn.style.willChange='';vp.style.setProperty('--s',V.s);
  const z=V.s<0.32?0:V.s<0.6?1:V.s<1.05?2:V.s<1.7?3:4;const cl='wm z'+z;if(vp.className!==cl)vp.className=cl;oCao(vp);danhDau(vp);nhanTrung(vp)}
/* ô ảnh gấp đôi điểm ảnh (map/hi/<cột>_<hàng>.webp, 450 dặm mỗi ô), chỉ tải ô đang nhìn khi phóng từ 0,7; tải rồi giữ */
const TILE=450;function oCao(vp){if(V.s<0.7)return;const W=WD();const r=vp.getBoundingClientRect();const box=vp.querySelector('.wm-hi');if(!box)return;
  const x0=Math.max(0,Math.floor(-V.x/V.s/TILE)),x1=Math.min(Math.ceil(W.W/TILE)-1,Math.floor((r.width-V.x)/V.s/TILE)),y0=Math.max(0,Math.floor(-V.y/V.s/TILE)),y1=Math.min(Math.ceil(W.H/TILE)-1,Math.floor((r.height-V.y)/V.s/TILE));
  for(let i=x0;i<=x1;i++)for(let j=y0;j<=y1;j++){const k=i+'_'+j;if(box.querySelector('[data-o="'+k+'"]'))continue;const im=new Image();im.dataset.o=k;im.alt='';im.draggable=false;im.className='wm-o';im.style.left=i*TILE+'px';im.style.top=j*TILE+'px';im.style.width=Math.min(TILE,W.W-i*TILE)+'px';im.style.height=Math.min(TILE,W.H-j*TILE)+'px';im.onload=()=>im.classList.add('ok');im.onerror=()=>im.remove();im.src='map/hi/'+k+'.webp';box.appendChild(im)}}
/* thu nhỏ nhất là vừa khung (thấy cả bản đồ); bản đồ nhỏ hơn khung thì đặt giữa */
const vua=(r,W)=>Math.min(r.width/W.W,r.height/W.H);
function gioi(vp){const W=WD();const r=vp.getBoundingClientRect();if(!r.width||!r.height)return;V.s=Math.max(vua(r,W),Math.min(3,V.s));
  const bw=W.W*V.s,bh=W.H*V.s;V.x=bw<=r.width?(r.width-bw)/2:Math.min(0,Math.max(r.width-bw,V.x));V.y=bh<=r.height?(r.height-bh)/2:Math.min(0,Math.max(r.height-bh,V.y))}
function veNha(vp,s){const st=S();const W=WD();const r=vp.getBoundingClientRect();let c=[W.W/2,W.H/2];if(st&&st.loc){const h=stNha();c=h?[h.x,h.y]:khuXY(st.loc.p)}
  V.s=s||Math.max(r.width/W.W,r.height/W.H)*1.6;V.x=r.width/2-c[0]*V.s;V.y=r.height/2-c[1]*V.s;gioi(vp)}
function phong(vp,k,mx,my){const r=vp.getBoundingClientRect();if(mx==null){mx=r.width/2;my=r.height/2}const ns=Math.max(0.05,Math.min(3,V.s*k));const wx=(mx-V.x)/V.s,wy=(my-V.y)/V.s;V.s=ns;V.x=mx-wx*V.s;V.y=my-wy*V.s;gioi(vp)}
/* vị trí của chỗ đang chọn, theo tọa độ dặm */
function selXY(sel){const W=WD();if(sel.k==='st'){const o=W.stById[sel.id];return o&&[o.x,o.y]}if(sel.k==='poi'){const q=W.poi.find(z=>z.id===sel.id);return q&&[q.x,q.y]}
  if(sel.k==='tl'&&window.BN_TL){const f=window.BN_TL.song().find(z=>z.id===sel.id);return f&&tlXY(f)}if(sel.k==='khu')return sel.xy||khuXY(sel.id);if(sel.k==='ng'){const L=ngList(sel.id);const o=L[0]&&noiNguoi(L[0],sel.id.split('|')[0]);return o?[o.x,o.y]:thanhXY(sel.id.split('|')[0])}
  if(sel.k==='tr'){const tr=window.BN_WQ&&window.BN_WQ.trai().find(z=>z.p===sel.id);return tr&&[tr.x,tr.y]}
  if(sel.k==='dq'){const a=window.BN_WQ&&window.BN_WQ.dao().find(z=>z.id===sel.id);return a&&[a.x,a.y]}
  if(sel.k==='lo'){const o=window.BN_WLO&&window.BN_WLO.ds().find(z=>z.id===sel.id);return o&&[o.x,o.y]}
  if(sel.k==='chi'){const s=S();const hh=s&&s.hh[sel.id];if(!hh)return null;const o=WD().thanhOf(hh.p);return o?[o.x,o.y]:khuXY(hh.p)}
  if(sel.k==='nha'){const s=S();if(s&&s.journey)return lotrinh();const h=stNha();return h?[h.x,h.y-2]:s&&s.loc&&khuXY(s.loc.p)}return null}
/* khu của chỗ đang chọn: cột trái luôn nói về khu ấy */
function selKhu(sel){const W=WD();const s=S();try{if(sel.k==='st')return (W.stById[sel.id]||{}).p;if(sel.k==='khu'||sel.k==='tr')return sel.id;if(sel.k==='poi')return (W.poi.find(z=>z.id===sel.id)||{}).p;
  if(sel.k==='tl'&&window.BN_TL)return (window.BN_TL.song().find(z=>z.id===sel.id)||{}).p;if(sel.k==='dq'&&window.BN_WQ){const a=window.BN_WQ.dao().find(z=>z.id===sel.id);return a&&(a.p||a.muc)}if(sel.k==='lo'&&window.BN_WLO){const o=window.BN_WLO.ds().find(z=>z.id===sel.id);return o&&(o.p||o.muc)}
  if(sel.k==='chi')return s&&s.hh[sel.id]&&s.hh[sel.id].p;if(sel.k==='ng')return sel.id.split('|')[0];if(sel.k==='nha')return s&&!s.journey&&s.loc&&s.loc.p}catch(e){}return null}
function danhDau(vp){const m=vp.querySelector('.wm-mark');if(!m)return;const xy=SEL&&selXY(SEL);if(!xy){m.style.display='none';return}
  m.style.display='';m.setAttribute('transform',`translate(${f1(xy[0])},${f1(xy[1])})`);m.classList.toggle('khu',SEL.k==='khu')}
/* nhãn chồng nhau: giữ nhãn quan trọng (nhà mình, kinh, thành, quân), ẩn nhãn kém hơn; tính bằng tọa độ, không đọc DOM từng lần */
const UU=[['nha',0],['kinh',1],['dq',2],['tai',2],['tran',2],['st l1',3],['trai',4],['tl',5],['lo',5],['poi l1',5],['st l3',6],['poi',7],['nm',8],['st l4',9]];
let NHAN=null;
function dsNhan(vp){if(NHAN&&NHAN.el===vp.querySelector('.wm-svg'))return NHAN.L;const L=[];
  vp.querySelectorAll('.wm-svg > g').forEach(gg=>{const t=gg.querySelector('text');if(!t)return;const m=/translate\(([-\d.]+),([-\d.]+)\)/.exec(gg.getAttribute('transform')||'');if(!m)return;
    const cls=gg.getAttribute('class')||'';let uu=8;for(const [k,v] of UU){if(k.split(' ').every(w=>cls.split(' ').includes(w))){uu=v;break}}
    const fs=parseFloat(getComputedStyle(t).fontSize)||11;const w=(t.textContent||'').length*fs*0.52+4;const ty=+(t.getAttribute('y')||0);const inn=gg.querySelector('.k > g[transform]');let ox=0,oy=0;if(inn){const q=/translate\(([-\d.]+),([-\d.]+)\)/.exec(inn.getAttribute('transform'));if(q){ox=+q[1];oy=+q[2]}}
    const cc=cls.split(' ');const lc=cc.find(w=>/^l[0-4]$/.test(w));const lv=lc?+lc[1]:0;L.push({gg,t,x:+m[1],y:+m[2],ox,oy:oy+ty,w,h:fs+2,uu,lv,trai:cc.includes('trai'),st:cc.includes('st'),nha:cc.includes('nha'),kinh:cc.includes('kinh')})});
  L.sort((a,b)=>a.uu-b.uu);NHAN={vp,el:vp.querySelector('.wm-svg'),L};return L}
function nhanTrung(vp){const L=dsNhan(vp);const r=vp.getBoundingClientRect();const giu=[];
  const zc=vp.className.split(' ').find(w=>/^z[0-4]$/.test(w));const z=zc?+zc[1]:4;for(const o of L){if(o.lv>z||(z===0&&(o.trai||o.nha||(o.st&&!o.kinh)))){continue}
    const cx=o.x*V.s+V.x+o.ox,cy=o.y*V.s+V.y+o.oy;if(cx<-200||cy<-50||cx>r.width+200||cy>r.height+50){o.t.classList.remove('an');continue}
    const b=[cx-o.w/2,cy-o.h+2,cx+o.w/2,cy+2];const dung=giu.some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1]);o.t.classList.toggle('an',dung);if(!dung)giu.push(b)}}
/* chọn một chỗ: ghi vào cột trái, đánh dấu trên bản đồ; khu khác khu đang xem thì đổi cả cột trái sang khu ấy */
function chon(root,sel,chonKhu){SEL=sel;const p=sel?selKhu(sel):null;if(p&&p!==CUR&&chonKhu){chonKhu(p);return}
  const side=root.querySelector('#wmside');if(side){side.querySelector('.wm-selc').innerHTML=selHtml();side.scrollTop=0}const vp=root.querySelector('#wmap');if(vp)danhDau(vp)}

function bind(root,chonKhu,opt){OPT=opt||OPT;const vp=root.querySelector('#wmap');if(!vp)return;
  {const ph=vp.querySelector('.wm-in[data-giu]');if(ph&&GIU.node)ph.replaceWith(GIU.node);else GIU.node=vp.querySelector('.wm-in')}
  khuChon(vp,CUR);
  if(!V.ok){veNha(vp);V.ok=true}else gioi(vp);apdung(root);
  let raf=0,ngung=0;const inn=vp.querySelector('.wm-in');
  const xong=()=>{clearTimeout(ngung);ngung=0;apdung(root)};
  const ve=()=>{if(inn&&!inn.style.willChange)inn.style.willChange='transform';clearTimeout(ngung);ngung=setTimeout(xong,140);if(raf)return;raf=requestAnimationFrame(()=>{raf=0;nhe(root)})};
  vp.addEventListener('wheel',e=>{e.preventDefault();const r=vp.getBoundingClientRect();phong(vp,Math.pow(1.0015,-e.deltaY),e.clientX-r.left,e.clientY-r.top);ve()},{passive:false});
  let dr=null,moved=0;const tro=new Map();let chum=null;
  vp.addEventListener('pointerdown',e=>{if(e.target.closest('.wm-ctl,.wm-leg'))return;tro.set(e.pointerId,[e.clientX,e.clientY]);try{vp.setPointerCapture(e.pointerId)}catch(_){}
    if(tro.size===2){const [a,b]=[...tro.values()];chum={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,s:V.s};dr=null;moved=99;return}
    dr={x:e.clientX,y:e.clientY,vx:V.x,vy:V.y};moved=0});
  const bo=e=>{tro.delete(e.pointerId);if(tro.size<2)chum=null};vp.addEventListener('pointercancel',e=>{bo(e);dr=null});
  vp.addEventListener('pointermove',e=>{if(tro.has(e.pointerId))tro.set(e.pointerId,[e.clientX,e.clientY]);
    if(chum&&tro.size===2){const [a,b]=[...tro.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1])||1;const r=vp.getBoundingClientRect();phong(vp,(chum.s*d/chum.d)/V.s,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top);ve();return}
    if(!dr)return;const dx=e.clientX-dr.x,dy=e.clientY-dr.y;moved=Math.max(moved,Math.abs(dx)+Math.abs(dy));if(moved<4)return;V.x=dr.vx+dx;V.y=dr.vy+dy;gioi(vp);ve()});
  vp.addEventListener('pointerup',e=>{bo(e);const d=dr;dr=null;if(ngung&&!tro.size)xong();if(!d||moved>=4)return;
    const el=document.elementFromPoint(e.clientX,e.clientY);const hit=el&&el.closest('[data-wm]');const r=vp.getBoundingClientRect();
    if(hit){const [k,...rest]=hit.dataset.wm.split(':');chon(root,{k,id:rest.join(':')},chonKhu);return}
    const wx=(e.clientX-r.left-V.x)/V.s,wy=(e.clientY-r.top-V.y)/V.s;const p=WD().ownerAt(wx,wy);if(p&&P()[p])chon(root,{k:'khu',id:p,xy:[wx,wy]},chonKhu)});
  vp.querySelectorAll('[data-wm]').forEach(el=>{if(el._kd)return;el._kd=1;el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();const [k,...rest]=el.dataset.wm.split(':');chon(root,{k,id:rest.join(':')},chonKhu)}})});
  const side=root.querySelector('#wmside');
  if(side)side.addEventListener('click',e=>{if(e.target.closest('.wm-tipx')){SEL=null;chon(root,null,null);return}const b=e.target.closest('[data-wmgo]');if(!b)return;const [k,...rest]=b.dataset.wmgo.split(':');const id=rest.join(':');
    if(k==='so'&&window.BN_WTHANH&&window.BN_WTHANH.mo)window.BN_WTHANH.mo(id);else if(k==='khu'&&chonKhu)chon(root,{k:'khu',id},chonKhu);else if(k==='doi'&&OPT.doi){const st=WD().stById[id];if(st)OPT.doi(st.p,id)}});
  vp.querySelectorAll('[data-wmz]').forEach(b=>b.onclick=()=>{const z=+b.dataset.wmz;if(z===0)veNha(vp,Math.max(V.s,0.9));else if(z===2){V.s=0;gioi(vp)}else phong(vp,z>0?1.5:1/1.5);apdung(root)});
  if(!bind._rs){bind._rs=1;window.addEventListener('resize',()=>{const r2=document.getElementById('wmap');if(r2){gioi(r2);apdung(document)}})}}

window.BN_WMAP={html,bind,info,dungBien,get view(){return V},get sel(){return SEL},chon(sel){SEL=sel}};
window.ENGX=window.ENGX||[];window.ENGX.push(x=>{X=x;x.fn.wmapInfo=info});
})();
