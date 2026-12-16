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
let LANHKEY='',LANH='',LANHD=[];
function lanhTho(){const W=WD();const key=W.ids.map(p=>P()[p]?P()[p].nat:'').join(',');if(key===LANHKEY)return LANH;LANHKEY=key;
  const cx=W.cx,cy=W.cy,c=W.cell;const nat=[];for(let j=0;j<cy;j++){const row=[];let i=0;while(i<cx){const o=W.ownerAt((i+0.5)*c,(j+0.5)*c);const n=o&&P()[o]?P()[o].nat:null;let k=i+1;
      while(k<cx){const o2=W.ownerAt((k+0.5)*c,(j+0.5)*c);const n2=o2&&P()[o2]?P()[o2].nat:null;if(n2!==n)break;k++}if(n)row.push([i,k,n]);i=k}nat.push(row)}
  const mo={};const out={};for(let j=0;j<=cy;j++){const row=nat[j]||[];const con={};row.forEach(([a,b,n])=>{const k=a+'|'+b+'|'+n;if(mo[k]){mo[k].h++;con[k]=mo[k]}else con[k]={a,b,n,y:j,h:1}});
    for(const k in mo)if(!con[k]){const z=mo[k];(out[z.n]=out[z.n]||[]).push(`M${z.a*c} ${z.y*c}h${(z.b-z.a)*c}v${z.h*c}h-${(z.b-z.a)*c}Z`)}
    for(const k in mo)delete mo[k];Object.assign(mo,con)}
  LANHD=Object.keys(out).map(n=>[n,out[n].join('')]);LANH=Object.keys(out).map(n=>`<path d="${out[n].join('')}" class="lanh" style="fill:${(window.D.NAT[n]||{}).col||'#888'}"/>`).join('');return LANH}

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

/* ---------- ký hiệu (d.1.5.122, Tin 75: bản đồ vẽ bằng canvas cho mượt) ----------
   Ký hiệu vẫn viết bằng chuỗi SVG nhỏ như cũ, đổi một lần thành lệnh vẽ canvas (Path2D) rồi giữ trong OPS; cỡ giữ nguyên trên màn hình ở mọi mức phóng. */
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
/* kiểu nét theo lớp (trước ở world.css) */
const KS={'sy-n':{f:'#f4ebd6',s:'#2f251b',w:1.5},'sy-f':{f:'#2f251b'},'sy-l':{s:'#2f251b',w:1.6,cap:'round',join:'round'},'sy-r':{f:'#f4ebd6',s:'#8f2614',w:1.7,cap:'round'},
  'sy-v':{f:'#f4ebd6',s:'#2e3a5c',w:1.6,join:'round'},'sy-red':{f:'#a3311d',s:'#5e1a0e',w:1},'sy-paper':{f:'#f7f0de'},'sy-war':{s:'#8f2614',w:2.4,cap:'round'}};
const FONT="'Palatino Linotype','Book Antiqua',Palatino,serif";
const KC={lb:{f:'600 12.5px '+FONT,c:'#2b2118',w:3,fs:12.5},lk:{f:'700 15px '+FONT,c:'#2b2118',w:3,fs:15},ls:{f:'10.5px '+FONT,c:'#2b2118',w:3,fs:10.5},lt:{f:'700 11.5px '+FONT,c:'#8f2614',w:3,fs:11.5},
  lnui:{f:'italic 12px '+FONT,c:'#5b4c3b',w:2.5,fs:12},lnuoc:{f:'italic 11px '+FONT,c:'#3f5160',w:2.5,fs:11},ltai:{f:'italic 700 11px '+FONT,c:'#8f2614',w:3,fs:11}};
const OPS=new Map();
function ops(svg){if(!svg)return [];let o=OPS.get(svg);if(o)return o;o=[];const re=/<(circle|rect|path|text)\b([^>]*?)\/?>(?:([^<]*)<\/text>)?/g;let m;
  while((m=re.exec(svg))){const tag=m[1],a=m[2];const at=k=>{const q=new RegExp('(?:^|\\s)'+k+'="([^"]*)"').exec(a);return q?q[1]:null};const cls=at('class')||'';const sty=at('style')||'';
    if(tag==='text'){o.push({t:m[3]||'',x:+(at('x')||0),y:+(at('y')||0),cls});continue}
    let p;if(tag==='circle'){p=new Path2D();p.arc(+(at('cx')||0),+(at('cy')||0),+at('r'),0,Math.PI*2)}else if(tag==='rect'){p=new Path2D();p.rect(+at('x'),+at('y'),+at('width'),+at('height'))}else p=new Path2D(at('d'));
    const st=Object.assign({},KS[cls]||{});const fm=/fill:([^;]+)/.exec(sty);if(fm)st.f=fm[1].trim();const fo=/fill-opacity:([^;]+)/.exec(sty);if(fo)st.fo=+fo[1];o.push({p,cls,st})}
  OPS.set(svg,o);return o}

/* ải cách một thành mang tên cửa ải (… quan, … ải) dưới 45 dặm thì gộp vào thành ấy */
function aiTrong(q){return (WD().stOf[q.p]||[]).find(s=>s.t>=2&&/( quan| ải)$/i.test(s.n)&&Math.hypot(s.x-q.x,s.y-q.y)<45)}
/* ---------- cảnh: dựng một lần mỗi lần trang vẽ lại (tháng trôi, chọn khu), không đụng DOM ----------
   SC.m: dấu (tọa độ dặm, tầng lv 0–4, lớp, khóa bấm, lệnh vẽ, nhãn); SC.ln: nét theo dặm (nét giữ cỡ trên màn); SC.ci: vòng theo dặm; SC.vung: chữ vùng to. */
let SC={m:[],ln:[],ci:[],vung:[]};
/* nét dài (biên, đường) chia theo ô 300 dặm, mỗi ô một Path2D kèm khung bao: chỉ vẽ ô trong vùng thấy (nét đứt của cả bản đồ tính một lần rất chậm khi phóng to) */
const MANH=new Map();function manh(d){if(!d)return null;let o=MANH.get(d);if(o)return o;const O={};d.split(/(?=M)/).forEach(sp=>{const n=sp.match(/-?\d+(?:\.\d+)?/g);if(!n||n.length<4)return;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i+1<n.length;i+=2){const x=+n[i],y=+n[i+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  const k=Math.floor(n[0]/300)+','+Math.floor(n[1]/300);const g=O[k]||(O[k]={d:'',b:[1e9,1e9,-1e9,-1e9]});g.d+=sp;g.b=[Math.min(g.b[0],x0),Math.min(g.b[1],y0),Math.max(g.b[2],x1),Math.max(g.b[3],y1)]});
  o=Object.values(O).map(g=>({p:new Path2D(g.d),b:g.b}));if(MANH.size>60)MANH.clear();MANH.set(d,o);return o}
const PD=new Map();const pd=d=>{if(!d)return null;let p=PD.get(d);if(!p){p=new Path2D(d);if(PD.size>400)PD.clear();PD.set(d,p)}return p};
const UU=[['nha',0],['kinh',1],['dq',2],['tai',2],['tran',2],['st l1',3],['trai',4],['tl',5],['lo',5],['poi l1',5],['st l3',6],['poi',7],['nm',8],['st l4',9]];
function mk(x,y,cls,data,sym,lab,lc,off){const cc=cls.split(' ');const lv=(cc.find(w=>/^l[0-4]$/.test(w))||'l0')[1]|0;let uu=8;for(const [k,v] of UU)if(k.split(' ').every(w=>cc.includes(w))){uu=v;break}
  const k=KC[lc||'lb']||KC.lb;const fs=k.fs;SC.m.push({x,y,cls,cc,lv,key:data||'',ops:ops(sym),lab:lab||'',lc:lc||'lb',ox:off?off[0]:0,oy:off?off[1]:0,uu,w:(lab||'').length*fs*0.52+4,h:fs+2,an:false,
    st:cc.includes('st'),kinh:cc.includes('kinh'),nha:cc.includes('nha'),trai:cc.includes('trai'),ta:cc.includes('tl-ta')})}
function dungCanh(selP){const W=WD();const s=S();SC={m:[],ln:[],ci:[],vung:[]};
  (W.regions||[]).forEach(([n,x,y])=>SC.vung.push({n,x,y}));
  (W.ranges||[]).forEach(r=>{if(r[0])mk(r[1],r[2],'l2 nm','','',r[0],'lnui')});
  (W.lakes||[]).forEach(l=>mk(l[1],l[2]+l[3]*0.2,'l3 nm','','',l[0],'lnuoc'));
  (W.riv||[]).forEach(r=>{if(r[2]||!r[3])return;const pts=String(r[3]).split(' ');if(pts.length<6)return;const [x,y]=pts[Math.floor(pts.length*0.45)].split(',').map(Number);mk(x,y-8,'l3 nm','','',r[0],'lnuoc')});
  SC.lanh=lanhAnh();
  SC.ln.push({m:manh(bienKhu()),c:'#6b5a45',w:1,d:[1.5,4],a:0.6,z:2},{m:manh(bienNuoc()),c:'#4a3320',w:2.4,d:[10,5],a:0.85,j:'round'},
    {m:manh(W.roads.map(r=>'M'+String(r[4]).split(' ').join('L')).join('')),c:'#7a4e2c',w:1.2,d:[6,4],a:0.75,z:1});
  SC.khuchon=null;SC.lotrinh=null;
  if(OPT.dis)try{OPT.dis().forEach(d=>d.provs.forEach(p=>{const [x,y]=khuXY(p);SC.ci.push({k:'thientai',x,y,r:32+d.sev*10,f:'#6f5a3a',fo:d.sap?0.05:0.12,c:'#5e3d1c',w:1.6,d:[3,3]});mk(x,y-30-d.sev*10,'l0 tai','khu:'+p,'',d.n+(d.sap?' (sắp tới)':''),'ltai')}))}catch(e){}
  if(s&&s.w){const B=dungBien();const cap=(a,b)=>B[a<b?a+'|'+b:b+'|'+a]||B[b<a?b+'|'+a:a+'|'+b]||Object.values(B).find(o=>(o.a===a&&o.b===b)||(o.a===b&&o.b===a));
    const PH={1:{w:3,a:0.55,d:[6,6]},2:{w:4.5,a:0.75,d:[10,4]},3:{w:6,a:0.9,d:null}};
    (window.D.BORDER||[]).forEach((b,i)=>{const ph=(s.w.ph||[])[i]||0;if(!ph)return;const tt=window.BN_CT?window.BN_CT.tienTuyen(i):[b[4],b[5]];if(!tt)return;const o=cap(tt[0],tt[1]);if(o){const k=PH[ph]||PH[3];SC.ln.push({k:'cangthang',p:pd(o.d),c:'#a3311d',w:k.w,d:k.d,a:k.a,cap:'round',j:'round'})}});
    const fr=OPT.front?OPT.front():{};for(const p in fr){const [x,y]=khuXY(p);mk(x,y,'l0 tran','khu:'+p,SYM.tran2,'Tiền tuyến','ltai')}
    (s.w.wars||[]).forEach(w=>{for(const p in (w.chiem||{})){const o=WD().thanhOf(p);const [x,y]=o?[o.x,o.y]:khuXY(p);const nat=window.D.NAT[w.chiem[p]];SC.ci.push({k:'bichiem',x,y,r:26,c:'#8f2614',w:3,d:[4,4]});mk(x,y+26,'l0 tai','khu:'+p,'','Bị '+(nat?nat.n:'giặc')+' chiếm','ltai')}})}
  if(window.BN_WQ&&s){try{const T=BT();const NHA=s.loc?P()[s.loc.p].nat:null;
    window.BN_WQ.trai().forEach(tr=>mk(tr.x,tr.y,'l2 trai','tr:'+tr.p,SYM.trai.replace('NATCOL',(window.D.NAT[tr.nat]||{}).col||'#555'),tr.ten,'ls'));
    window.BN_WQ.dao().forEach(a=>{const b=T&&a.p?T.biet(a.p):{binh:0};if(a.nat!==NHA&&!(b.binh>=1)&&!(s.loc&&a.p===s.loc.p))return;
      if(a.pha==='di'&&a.con.length>1)SC.ln.push({k:'hanhquan',p:new Path2D('M'+a.con.map(p=>f1(p[0])+' '+f1(p[1])).join('L')),c:'#8f2614',w:2.2,d:[7,4],a:0.85,cap:'round'});
      if(a.pha==='vay'){const st=WD().stById[a.st];if(st){SC.ci.push({k:'vaythanh',x:st.x,y:st.y,r:20,c:'#8f2614',w:3,d:[2,3]});mk(st.x,st.y+20,'l0 tai','dq:'+a.id,'','Đang bị vây','ltai')}}
      mk(a.x,a.y,'l0 dq','dq:'+a.id,SYM.dao.replace('NATCOL',(window.D.NAT[a.nat]||{}).col||'#555'),'Quân '+tenN(a.nat),'lt')})}catch(e){console.error(e)}}
  if(window.BN_WLO&&s){try{window.BN_WLO.ds().forEach(o=>{if(o.con.length>1&&o.loai==='tao')SC.ln.push({k:'hanhquan lo',p:new Path2D('M'+o.con.map(p=>f1(p[0])+' '+f1(p[1])).join('L')),c:'#3a5f8a',w:2.2,d:[7,4],a:0.6,cap:'round'});mk(o.x,o.y,'l1 lo','lo:'+o.id,SYM['lo_'+(o.loai==='pchien'?'phai':o.loai)]||SYM.nguoi,o.n,'lt')})}catch(e){console.error(e)}}
  if(s&&s.journey){const j=s.journey;const di=j.di||[];let d='';for(let i=1;i<di.length;i++)d+='M'+W.road(di[i-1],di[i]).map(p=>f1(p[0])+' '+f1(p[1])).join('L');if(d)SC.ln.push({k:'lotrinh',m:manh(d),c:'#a3311d',w:3,d:[2,6],a:0.85,cap:'round',j:'round',sau:1})}
  for(const q of W.poi){const sy=SYM[q.k];if(!sy)continue;const lv=q.k==='ai'?'l1':q.k==='ben'?'l3':q.k==='mo'?'l4':'l2';if(q.k==='son')continue;if(q.k==='ai'&&aiTrong(q))continue;const sat=(W.stOf[q.p]||[]).concat(...(q.r||[]).map(p=>W.stOf[p]||[])).find(s=>s.t>=2&&Math.hypot(s.x-q.x,s.y-q.y)<85);const off=sat?[q.x>=sat.x?22:-22,-16]:null;mk(q.x,q.y,lv+' poi','poi:'+q.id,sy,q.n,'ls',off)}
  const st=W.st.slice().sort((a,b)=>a.t-b.t);const hId=(stNha()||{}).id;
  for(const o of st){const lab=o.id===hId&&!(s&&s.journey)?'':o.n;
    if(o.t===0)mk(o.x,o.y,'l4 st','st:'+o.id,SYM.lang,lab,'ls');
    else if(o.t===1)mk(o.x,o.y,'l3 st','st:'+o.id,SYM.tran,lab,'ls');
    else if(o.t===2){const r=o.s>0.08?6.5:o.s>0.05?5.5:4.6;mk(o.x,o.y,'l1 st','st:'+o.id,SYM.thanh(r),lab,'lb')}
    else mk(o.x,o.y,'l0 st kinh','st:'+o.id,SYM.kinh,lab,'lk')}
  if(window.BN_TL&&window.BN_BIET){try{const LO=window.BN_TL.LOAI;window.BN_TL.song().filter(f=>window.BN_BIET.coTl(f)).forEach(f=>{const nh=(LO[f.loai]||{}).nh;const sy=nh==='cuop'?SYM.cuop:nh==='vo'?SYM.vo:nh==='giao'?SYM.giao:SYM.quy;const [x,y]=tlXY(f);
      mk(x,y,'l2 tl tl-'+(f.loai==='ta'?'ta':nh),'tl:'+f.id,sy,f.n,'ls',f.wst?[18,-14]:null)})}catch(e){}}
  if(s){const h=stNha();const nhaXY=h?[h.x,h.y]:s.loc?khuXY(s.loc.p):null;
    if(s.journey){const p=lotrinh();if(p)mk(p[0],p[1],'l0 nha','nha:di',SYM.di,'Cả nhà đang đi đường','lt')}
    else if(nhaXY)mk(nhaXY[0],nhaXY[1],'l0 nha','nha:',SYM.nha,'Nhà mình'+(h?' · '+h.n:''),'lt',[20,-14]);
    const xa={};nguoiNha().forEach(c=>{let p=null;try{p=X.EC.whereP(c)}catch(e){}if(!p||(s.loc&&p===s.loc.p&&!c.seat&&!(c.job==='quan_ngu'&&c.away)))return;if(c.hh&&X.EC.mainHH&&c.hh!==X.EC.mainHH()&&!c.seat)return;const o=noiNguoi(c,p);if(!o)return;if(h&&o.id===h.id)return;const k=p+'|'+(o.id||Math.round(o.x)+','+Math.round(o.y));(xa[k]=xa[k]||{p,o,L:[]}).L.push(c)});
    for(const k in xa){const {o,L:LL}=xa[k];const n=LL.length;mk(o.x,o.y,'l1 nha','ng:'+k,SYM.nguoi+`<text x="0" y="3" class="so">${n}</text>`,n===1?X.nameOf(LL[0]):n+' người nhà','lt',[15,-13])}
    if(OPT.chi)try{OPT.chi().forEach(cc=>{const o=WD().thanhOf(cc.p)||{x:khuXY(cc.p)[0],y:khuXY(cc.p)[1]};mk(o.x,o.y,'l1 nha','chi:'+cc.id,SYM.chi,cc.n,'lt',[-15,-13])})}catch(e){}}
  SC.m.forEach((m,i)=>m.i=i);NHAN=null;NEN.ban=true;return SC}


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
/* d.1.5.122 (Tin 75: "bản đồ vẫn khá lag … mượt như những trang khác"): bỏ lớp SVG 3.600 phần tử. Cả bản đồ vẽ lên một canvas cỡ khung nhìn:
   ảnh nền (ảnh nhỏ khi thu nhỏ, ô ảnh cao khi phóng từ 0,7), lãnh thổ (vẽ sẵn một lần vào canvas phụ, hòa màu nhân), nét, vòng, dấu và nhãn; mỗi khung chỉ vẽ phần đang thấy.
   Bấm, rê chuột tìm dấu bằng tọa độ (bán kính 13 điểm ảnh); bàn phím: mũi tên dời, + − phóng, 0 về nhà, Enter chọn dấu gần giữa khung. Vòng đỏ chỗ đang chọn là thẻ div nổi. */
function loTrinh(selP){const s=S();const W=WD();let d='';if(s&&s.loc&&selP&&selP!==s.loc.p&&window.D.route){const r=window.D.route(s.loc.p,selP,OPT.thang?OPT.thang():null);if(r&&r.di)for(let i=1;i<r.di.length;i++)d+='M'+W.road(r.di[i-1],r.di[i]).map(p=>f1(p[0])+' '+f1(p[1])).join('L')}return d}
function khuChon(vp,selP){SC.khuchon=selP?manh(Object.values(dungBien()).filter(o=>o.a===selP||o.b===selP).map(o=>o.d).join('')):null;let d='';try{d=loTrinh(selP)}catch(e){}SC.lotrinh=d?manh(d):null;NEN.ban=true}
/* lãnh thổ: vẽ sẵn ở nửa độ phân giải, dựng lại khi có khu đổi chủ */
let LANHC=null,LANHCK='';
function lanhAnh(){lanhTho();if(LANHC&&LANHCK===LANHKEY)return LANHC;const W=WD();const k=0.5;const c=document.createElement('canvas');c.width=Math.ceil(W.W*k);c.height=Math.ceil(W.H*k);const x=c.getContext('2d');x.scale(k,k);x.globalAlpha=0.16;
  LANHD.forEach(([n,d])=>{x.fillStyle=(window.D.NAT[n]||{}).col||'#888';x.fill(new Path2D(d))});LANHC=c;LANHCK=LANHKEY;return c}
/* ảnh nền: ảnh lớn, ảnh nhỏ khi thu nhỏ; ô ảnh cao (map/hi/<cột>_<hàng>.webp, 450 dặm mỗi ô) tải khi phóng từ 0,7, tải rồi giữ */
const ANH={};const anh=src=>{let i=ANH[src];if(!i){i=ANH[src]=new Image();i.decoding='async';i.src=src;const xong=()=>{i._ok=1;NEN.ban=true;if(!DANG)veLai()};(i.decode?i.decode():new Promise((ok,ko)=>{i.onload=ok;i.onerror=ko})).then(xong,()=>{i._loi=1})}return i};
const TILE=450;
let VP=null,RAF=0;
function veLai(){if(RAF)return;RAF=requestAnimationFrame(()=>{RAF=0;if(VP&&VP.isConnected)ve(VP)})}
function zOf(){return V.s<0.32?0:V.s<0.6?1:V.s<1.05?2:V.s<1.7?3:4}
const thay=(m,z)=>m.lv<=z&&!(z===0&&m.trai);
/* độ cao nhãn so với dấu: mặc định dưới dấu (nhà mình ở trên), nhanTrung lật sang phía kia khi vướng dấu khác */
const tyOf=m=>m.ty!=null?m.ty:m.lc==='lt'?-19:16;
const nhanThay=(m,z)=>!!m.lab&&!m.an&&!(z===0&&((m.st&&!m.kinh)||m.nha));
/* lớp nền (ảnh, ô ảnh cao, chữ vùng, lãnh thổ, nét, vòng) vẽ vào canvas đệm rộng hơn khung 0,75 khung mỗi bên; lúc kéo, phóng chỉ dời, co giãn ảnh đệm,
   buông tay (apdung) hay ô ảnh vừa tải, cảnh đổi mới vẽ lại đệm. Dấu và nhãn vẽ thẳng mỗi khung (ít, đã lọc theo khung). */
const NEN={c:null,s:0,wx:0,wy:0,ww:0,wh:0,dpr:1,ban:true};let DANG=false;
function veNen(w,h,dpr){const W=WD();const s=V.s,z=zOf();const mw=w*0.75/s,mh=h*0.75/s;const wx0=-V.x/s-mw,wy0=-V.y/s-mh,ww=w/s+2*mw,wh=h/s+2*mh;
  const c=NEN.c||(NEN.c=document.createElement('canvas'));const cw=Math.ceil(ww*s*dpr),ch=Math.ceil(wh*s*dpr);if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}
  const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#d9ccad';x.fillRect(0,0,cw,ch);
  x.setTransform(dpr*s,0,0,dpr*s,-wx0*s*dpr,-wy0*s*dpr);x.imageSmoothingEnabled=true;x.imageSmoothingQuality=s<0.5?'medium':'low';
  const nho=anh('map/world-s.webp'),lon=anh('map/world.webp');const bg=(s*W.W<1500&&nho._ok)||!lon._ok?nho:lon;if(bg._ok)x.drawImage(bg,0,0,W.W,W.H);
  if(s>=0.7){const x0=Math.max(0,Math.floor(wx0/TILE)),x1=Math.min(Math.ceil(W.W/TILE)-1,Math.floor((wx0+ww)/TILE)),y0=Math.max(0,Math.floor(wy0/TILE)),y1=Math.min(Math.ceil(W.H/TILE)-1,Math.floor((wy0+wh)/TILE));
    for(let i=x0;i<=x1;i++)for(let j=y0;j<=y1;j++){const im=anh('map/hi/'+i+'_'+j+'.webp');if(im._ok)x.drawImage(im,i*TILE,j*TILE,Math.min(TILE,W.W-i*TILE),Math.min(TILE,W.H-j*TILE))}}
  if(z<3&&SC.vung.length){x.save();x.font='700 72px '+FONT;x.textAlign='center';x.fillStyle='#3b2f22';x.globalAlpha=0.5;try{x.letterSpacing='8px'}catch(e){}SC.vung.forEach(v=>x.fillText(v.n,v.x,v.y));x.restore()}
  if(SC.lanh){x.globalCompositeOperation='multiply';x.drawImage(SC.lanh,0,0,W.W,W.H);x.globalCompositeOperation='source-over'}
  const bx0=wx0-20,by0=wy0-20,bx1=wx0+ww+20,by1=wy0+wh+20;
  const net=(L)=>{x.globalAlpha=L.a==null?1:L.a;x.strokeStyle=L.c;x.lineWidth=L.w/s;x.setLineDash(L.d?L.d.map(v=>v/s):[]);x.lineCap=L.cap||'butt';x.lineJoin=L.j||'miter';
    if(L.m){for(const q of L.m)if(q.b[0]<bx1&&q.b[2]>bx0&&q.b[1]<by1&&q.b[3]>by0)x.stroke(q.p)}else if(L.p)x.stroke(L.p)};
  SC.ln.forEach(L=>{if((L.p||L.m)&&!L.sau&&(L.z==null||z>=L.z))net(L)});
  if(SC.khuchon)net({m:SC.khuchon,c:'#8f2614',w:3,a:0.7,j:'round'});
  SC.ci.forEach(c=>{const p=new Path2D();p.arc(c.x,c.y,c.r,0,Math.PI*2);if(c.f){x.globalAlpha=c.fo||0.12;x.fillStyle=c.f;x.fill(p)}net({p,c:c.c,w:c.w,d:c.d,a:1})});
  if(SC.lotrinh)net({m:SC.lotrinh,c:'#a3311d',w:3,a:0.85,cap:'round',j:'round'});
  SC.ln.forEach(L=>{if((L.p||L.m)&&L.sau)net(L)});
  Object.assign(NEN,{s,wx:wx0,wy:wy0,ww,wh,dpr,ban:false,z})}
function ve(vp){const cv=vp.querySelector('.wm-cv');if(!cv)return;const w=vp.clientWidth,h=vp.clientHeight;if(!w||!h)return;const dpr=Math.min(2,window.devicePixelRatio||1);
  if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);cv.style.width=w+'px';cv.style.height=h+'px';NEN.ban=true}
  const s=V.s,z=zOf();const vx0=-V.x/s,vy0=-V.y/s,vx1=vx0+w/s,vy1=vy0+h/s;
  const phu=NEN.c&&vx0>=NEN.wx&&vy0>=NEN.wy&&vx1<=NEN.wx+NEN.ww&&vy1<=NEN.wy+NEN.wh;
  if(!phu||NEN.dpr!==dpr||(!DANG&&(NEN.ban||NEN.s!==s||NEN.z!==z)))veNen(w,h,dpr);
  const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';
  const k=s/NEN.s;if(k!==1){x.fillStyle='#d9ccad';x.fillRect(0,0,cv.width,cv.height)}x.imageSmoothingEnabled=k!==1;
  x.drawImage(NEN.c,Math.round((NEN.wx*s+V.x)*dpr),Math.round((NEN.wy*s+V.y)*dpr),NEN.c.width*k,NEN.c.height*k);
  x.setLineDash([]);x.textAlign='center';x.textBaseline='alphabetic';
  /* dấu và nhãn, theo thứ tự dựng (dấu sau đè dấu trước) */
  const pad=80;const nhan=[];
  for(const m of SC.m){if(!thay(m,z))continue;const cx=m.x*s+V.x+m.ox,cy=m.y*s+V.y+m.oy;if(cx<-pad||cy<-pad||cx>w+pad||cy>h+pad)continue;
    x.setTransform(dpr,0,0,dpr,dpr*cx,dpr*cy);const hov=HOV===m;
    for(const o of m.ops){if(o.t!=null){x.font='700 6.5px sans-serif';x.fillStyle='#fff';x.fillText(o.t,o.x,o.y);continue}const st=o.st;
      let f=st.f,c=st.s;if(hov&&o.cls==='sy-n'){f='#fff3c9';c='#8f2614'}if(m.ta&&o.cls==='sy-v')c='#6b1f3a';
      if(f&&f!=='none'){x.globalAlpha=st.fo==null?1:st.fo;x.fillStyle=f;x.fill(o.p);x.globalAlpha=1}
      if(c){x.strokeStyle=c;x.lineWidth=st.w||1;x.lineCap=st.cap||'butt';x.lineJoin=st.join||'miter';x.stroke(o.p)}}
    if(nhanThay(m,z))nhan.push([m,cx,cy])}
  /* d.1.5.136 (Tin 81: "vài tên địa danh bị hình núi che"): vẽ hết dấu rồi mới vẽ nhãn, dấu nơi khác không đè lên tên; viền giấy dày hơn để đọc được trên núi đen */
  x.lineJoin='round';x.strokeStyle='#efe4c8';
  for(const [m,cx,cy] of nhan){x.setTransform(dpr,0,0,dpr,dpr*cx,dpr*cy);const kc=KC[m.lc]||KC.lb;x.font=(z===1&&m.st&&m.lv===1)?'600 11px '+FONT:kc.f;const ty=tyOf(m);x.lineWidth=kc.w+1.8;x.globalAlpha=0.9;x.strokeText(m.lab,0,ty);x.globalAlpha=1;x.fillStyle=kc.c;x.fillText(m.lab,0,ty)}
  x.setTransform(1,0,0,1,0,0);danhDau(vp)}

function html(selP,side){const W=WD();if(!W)return '';CUR=selP;
  return `<div class="wmbox"><aside class="wm-side" id="wmside"><div class="wm-selc">${selHtml()}</div><div class="wm-khu">${side||''}</div></aside>
   <div class="wm" id="wmap" tabindex="0" role="application" aria-label="Bản đồ thế giới. Mũi tên để dời, cộng trừ để phóng, Enter để chọn chỗ gần giữa khung."><canvas class="wm-cv"></canvas><div class="wm-mk" style="display:none"><i class="mk1"></i><i class="mk2"></i></div>
   <div class="wm-ctl"><button data-wmz="1" title="Phóng to">+</button><button data-wmz="-1" title="Thu nhỏ">−</button><button data-wmz="2" title="Xem cả bản đồ">⤢</button><button data-wmz="0" title="Về nhà">⌂</button></div>
   <details class="wm-leg"><summary>Chú giải</summary><div class="wm-legc"><span><i class="lg kinh"></i>Kinh</span><span><i class="lg thanh"></i>Thành</span><span><i class="lg tran"></i>Trấn</span><span><i class="lg lang"></i>Làng</span><span><i class="lg nha"></i>Nhà mình</span><span><i class="lg ng"></i>Người nhà</span><span><i class="lg chi"></i>Chi họ</span><span><b class="lgs">⨯</b>Cướp</span><span><b class="lgs v">⚑</b>Môn phái</span><span><i class="lg bn"></i>Biên giới</span><span><b class="lgs">▲</b>Doanh trại</span><span><b class="lgs">⚑</b>Đạo quân</span><span><i class="lg ct"></i>Căng thẳng, chiến sự</span><span><i class="lg tt"></i>Thiên tai</span><span><i class="lg mk"></i>Chỗ đang xem</span><span class="mo">Lăn chuột hay chụm hai ngón để phóng, kéo để dời</span></div></details></div></div>`}
function selHtml(){const c=SEL?info(SEL):'';if(c)return `<div class="wm-cur"><button class="wm-tipx" aria-label="Bỏ chọn" title="Bỏ chọn">×</button>${c}</div>`;
  return `<div class="wm-goi">Bấm một nơi trên bản đồ để xem. Bấm đất trống để xem cả khu.</div>`}
/* kéo, phóng: mỗi khung vẽ lại canvas (nhe); nhãn chồng tính lại khi buông tay (apdung) */
function nhe(root){const vp=root.querySelector('#wmap');if(!vp)return;VP=vp;ve(vp)}
function apdung(root){const vp=root.querySelector('#wmap');if(!vp)return;VP=vp;DANG=false;vp.style.setProperty('--s',V.s);const cl='wm z'+zOf();if(vp.className!==cl)vp.className=cl;nhanTrung(vp);ve(vp)}
/* vòng đỏ chỗ đang chọn: thẻ div nổi trên canvas, dời theo khung */
function danhDau(vp){const m=vp.querySelector('.wm-mk');if(!m)return;const xy=SEL&&selXY(SEL);if(!xy){m.style.display='none';return}
  const cx=xy[0]*V.s+V.x,cy=xy[1]*V.s+V.y;m.style.display='';m.style.transform=`translate(${f1(cx)}px,${f1(cy)}px)`;m.classList.toggle('khu',SEL.k==='khu')}
/* nhãn chồng nhau: giữ nhãn quan trọng (nhà mình, kinh, thành, quân), ẩn nhãn kém hơn; tính bằng tọa độ trong bộ nhớ */
let NHAN=null;
function nhanTrung(vp){const L=NHAN||(NHAN=SC.m.filter(m=>m.lab).sort((a,b)=>a.uu-b.uu));const w=vp.clientWidth,h=vp.clientHeight;const giu=[];const z=zOf();
  const dau=SC.m.filter(m=>m.ops.length&&thay(m,z)).map(m=>{const cx=m.x*V.s+V.x+m.ox,cy=m.y*V.s+V.y+m.oy;return [cx-6,cy-7,cx+6,cy+5,m]}).filter(q=>q[2]>-200&&q[0]<w+200&&q[3]>-50&&q[1]<h+50);
  for(const o of L){if(!thay(o,z)||(z===0&&((o.st&&!o.kinh)||o.nha))){o.an=false;continue}
    const md=o.lc==='lt'?-19:16;o.ty=md;const cx=o.x*V.s+V.x+o.ox,cy=o.y*V.s+V.y+o.oy;if(cx<-200||cy<-50||cx>w+200||cy>h+50){o.an=false;continue}
    const hop=ty=>[cx-o.w/2,cy+ty-o.h+2,cx+o.w/2,cy+ty+2];const cham=(b,q)=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1];
    const trong=ty=>!giu.some(q=>cham(hop(ty),q));const vuong=ty=>dau.some(q=>q[4]!==o&&cham(hop(ty),q));
    const L2=o.ops.length?[md,md===16?-11:18]:[md];let ty=L2.find(t=>trong(t)&&!vuong(t));if(ty==null)ty=L2.find(trong);
    o.an=ty==null;if(ty!=null){o.ty=ty;giu.push(hop(ty))}}}
/* dấu dưới con trỏ (tọa độ trong khung), dấu vẽ sau thắng */
let HOV=null;
function trung(sx,sy){const z=zOf();for(let i=SC.m.length-1;i>=0;i--){const m=SC.m[i];if(!m.key||!thay(m,z))continue;const cx=m.x*V.s+V.x+m.ox,cy=m.y*V.s+V.y+m.oy;if(Math.abs(cx-sx)<=13&&Math.abs(cy-sy)<=13&&Math.hypot(cx-sx,cy-sy)<=13)return m}return null}
function ganGiua(vp){const w=vp.clientWidth/2,h=vp.clientHeight/2;const z=zOf();let best=null,bd=41;for(const m of SC.m){if(!m.key||!thay(m,z))continue;const d=Math.hypot(m.x*V.s+V.x+m.ox-w,m.y*V.s+V.y+m.oy-h);if(d<bd){bd=d;best=m}}return best}
function bind(root,chonKhu,opt){OPT=opt||OPT;const vp=root.querySelector('#wmap');if(!vp)return;VP=vp;
  dungCanh(CUR);khuChon(vp,CUR);
  if(!V.ok){veNha(vp);V.ok=true}else gioi(vp);apdung(root);
  let ngung=0;const xong=()=>{clearTimeout(ngung);ngung=0;apdung(root)};
  const di=()=>{DANG=true;clearTimeout(ngung);ngung=setTimeout(xong,140);if(RAF)return;RAF=requestAnimationFrame(()=>{RAF=0;nhe(root)})};
  vp.addEventListener('wheel',e=>{e.preventDefault();const r=vp.getBoundingClientRect();phong(vp,Math.pow(1.0015,-e.deltaY),e.clientX-r.left,e.clientY-r.top);di()},{passive:false});
  let dr=null,moved=0;const tro=new Map();let chum=null;
  vp.addEventListener('pointerdown',e=>{if(e.target.closest('.wm-ctl,.wm-leg'))return;tro.set(e.pointerId,[e.clientX,e.clientY]);try{vp.setPointerCapture(e.pointerId)}catch(_){}
    if(tro.size===2){const [a,b]=[...tro.values()];chum={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,s:V.s};dr=null;moved=99;return}
    dr={x:e.clientX,y:e.clientY,vx:V.x,vy:V.y};moved=0});
  const bo=e=>{tro.delete(e.pointerId);if(tro.size<2)chum=null};vp.addEventListener('pointercancel',e=>{bo(e);dr=null});
  vp.addEventListener('pointermove',e=>{if(tro.has(e.pointerId))tro.set(e.pointerId,[e.clientX,e.clientY]);
    if(chum&&tro.size===2){const [a,b]=[...tro.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1])||1;const r=vp.getBoundingClientRect();phong(vp,(chum.s*d/chum.d)/V.s,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top);di();return}
    if(!dr){if(e.pointerType==='mouse'&&!e.target.closest('.wm-ctl,.wm-leg')){const r=vp.getBoundingClientRect();const m=trung(e.clientX-r.left,e.clientY-r.top);if(m!==HOV){HOV=m;vp.style.cursor=m?'pointer':'';veLai()}}return}
    const dx=e.clientX-dr.x,dy=e.clientY-dr.y;moved=Math.max(moved,Math.abs(dx)+Math.abs(dy));if(moved<4)return;V.x=dr.vx+dx;V.y=dr.vy+dy;gioi(vp);di()});
  vp.addEventListener('pointerleave',()=>{if(HOV){HOV=null;vp.style.cursor='';veLai()}});
  vp.addEventListener('pointerup',e=>{bo(e);const d=dr;dr=null;if(ngung&&!tro.size)xong();if(!d||moved>=4)return;if(e.target.closest('.wm-ctl,.wm-leg'))return;
    const r=vp.getBoundingClientRect();const sx=e.clientX-r.left,sy=e.clientY-r.top;const m=trung(sx,sy);
    if(m){const [k,...rest]=m.key.split(':');chon(root,{k,id:rest.join(':')},chonKhu);return}
    const wx=(sx-V.x)/V.s,wy=(sy-V.y)/V.s;const p=WD().ownerAt(wx,wy);if(p&&P()[p])chon(root,{k:'khu',id:p,xy:[wx,wy]},chonKhu)});
  vp.addEventListener('keydown',e=>{if(e.target!==vp)return;const k=e.key;let xu=true;
    if(k==='ArrowLeft')V.x+=60;else if(k==='ArrowRight')V.x-=60;else if(k==='ArrowUp')V.y+=60;else if(k==='ArrowDown')V.y-=60;else if(k==='+'||k==='=')phong(vp,1.25);else if(k==='-'||k==='_')phong(vp,0.8);else if(k==='0')veNha(vp,Math.max(V.s,0.9));
    else if(k==='Enter'||k===' '){const m=ganGiua(vp);if(m){e.preventDefault();const [kk,...rest]=m.key.split(':');chon(root,{k:kk,id:rest.join(':')},chonKhu)}return}else xu=false;
    if(xu){e.preventDefault();gioi(vp);apdung(root)}});
  const side=root.querySelector('#wmside');
  if(side)side.addEventListener('click',e=>{if(e.target.closest('.wm-tipx')){SEL=null;chon(root,null,null);return}const b=e.target.closest('[data-wmgo]');if(!b)return;const [k,...rest]=b.dataset.wmgo.split(':');const id=rest.join(':');
    if(k==='so'&&window.BN_WTHANH&&window.BN_WTHANH.mo)window.BN_WTHANH.mo(id);else if(k==='khu'&&chonKhu)chon(root,{k:'khu',id},chonKhu);else if(k==='doi'&&OPT.doi){const st=WD().stById[id];if(st)OPT.doi(st.p,id)}});
  vp.querySelectorAll('[data-wmz]').forEach(b=>b.onclick=()=>{const z=+b.dataset.wmz;if(z===0)veNha(vp,Math.max(V.s,0.9));else if(z===2){V.s=0;gioi(vp)}else phong(vp,z>0?1.5:1/1.5);apdung(root)});
  if(!bind._rs){bind._rs=1;window.addEventListener('resize',()=>{const r2=document.getElementById('wmap');if(r2){gioi(r2);apdung(document)}})}}
/* cho công cụ đo và test: cảnh đang vẽ, dấu dưới một điểm, dấu đang hiện */
const dbg={oCao:()=>{const k=Object.keys(ANH).filter(q=>/\/hi\//.test(q));return [k.filter(q=>ANH[q]._ok).length,k.length]},soNuoc:()=>LANHD.length,canh:()=>SC,trung,thay:m=>thay(m,zOf()),nhanThay:m=>nhanThay(m,zOf()),z:zOf,ve:()=>VP&&ve(VP)};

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
/* chọn một chỗ: ghi vào cột trái, đánh dấu trên bản đồ; khu khác khu đang xem thì đổi cả cột trái sang khu ấy */
function chon(root,sel,chonKhu){SEL=sel;const p=sel?selKhu(sel):null;if(p&&p!==CUR&&chonKhu){chonKhu(p);return}
  const side=root.querySelector('#wmside');if(side){side.querySelector('.wm-selc').innerHTML=selHtml();side.scrollTop=0}const vp=root.querySelector('#wmap');if(vp)danhDau(vp)}

window.BN_WMAP={html,bind,info,dungBien,dbg,get view(){return V},get sel(){return SEL},chon(sel){SEL=sel}};
window.ENGX=window.ENGX||[];window.ENGX.push(x=>{X=x;x.fn.wmapInfo=info});
})();
