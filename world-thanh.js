/* Bách Niên Thế Gia · d.1.5.94 · SƠ ĐỒ THÀNH, TRẤN, LÀNG VẼ MỰC (chủ dự án 5/12, CLAUDE.md mục 10 ý 43, Tin 23, Tin 24).
   Một việc duy nhất: vẽ sơ đồ một nơi ở bằng mã, kiểu mực trên giấy như ảnh mẫu map/Gemini_Generated_Image_a53p9ra53p9ra53p (1).png.
   Luật (Tin 24): tường thành vuông vức (chữ nhật, ụ góc, cổng giữa mỗi mặt có ung thành); mỗi thành khác nhau theo địa thế
   (sông men tường hay chảy qua, biển có bến ngoài cửa, núi tựa lưng, sa mạc tường đất không hào có ốc đảo, đồng bằng ruộng quanh);
   chỉ kinh thành có hoàng cung; thành thường có nha môn, lầu trống ở ngã tư, văn miếu, miếu thành hoàng, chợ, doanh trại, kho lương;
   cỡ thành theo dân thật. Trấn không tường, phố dọc đường, chợ, đình; làng mở, nhà rải theo đường, tre rải rác, không bị bao kín.
   Thành trì tham khảo: Trường An (lưới phường, cung phía bắc), Bắc Kinh (tử cấm thành, trục chính nam bắc), Bình Diêu và Tây An (tường vuông, ung thành, ụ góc, lầu trống giữa thành).
   Hàm thuần (chạy được trong node để xem mẫu): BN_WTHANH.svg(nơi, {dan, dau:[{k,n,ten}]}) trả chuỗi SVG; BN_WTHANH.diaThe(nơi) trả hướng biển, sông, núi.
   Phần trong game (ENGX): BN_WTHANH.mo(id) mở hộp sơ đồ có dấu nhà mình, cơ sở, nơi làm (dauNha(id)). */
(function(){
const W=1400,H=900;
const INK='#33291f',INK2='#5b4c3b',WASH='#8d7d68',PAPER='#f1e8d4',PAPER2='#e6d9bd',RED='#a3311d';
const f1=v=>Math.round(v*10)/10;
function rng(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
const hs=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* ---------- địa thế quanh nơi ở, đọc từ bản đồ thế giới ---------- */
function diaThe(st){const WD=window.D.WORLD;const out={bien:null,song:null,nui:null,samac:false,rung:false,dam:false,tuyet:false,ho:null};
  const bio=(x,y)=>WD.bioAt?WD.bioAt(x,y):'dongbang';
  const huong=[['dong',1,0],['tay',-1,0],['nam',0,1],['bac',0,-1]];
  const dem={};huong.forEach(([h,dx,dy])=>{let b=0,n=0,cao=0;for(let r=8;r<=48;r+=8)for(let k=-2;k<=2;k++){const x=st.x+dx*r-dy*k*6,y=st.y+dy*r+dx*k*6;const v=bio(x,y);n++;if(v==='bien')b++;if(v==='tuyet'||v==='da')cao++}dem[h]={b:b/n,cao:cao/n}});
  const hb=huong.map(z=>z[0]).sort((a,b)=>dem[b].b-dem[a].b)[0];if(dem[hb].b>0.18)out.bien=hb;
  const hn=huong.map(z=>z[0]).sort((a,b)=>dem[b].cao-dem[a].cao)[0];if(dem[hn].cao>0.25||(st.e>0.55))out.nui=dem[hn].cao>0.1?hn:(out.bien==='bac'?'nam':'bac');
  /* sông gần nhất: hướng chảy */
  let best=null;(WD.riv||[]).forEach(r=>{if(r[2])return;const pts=String(r[3]).split(' ').map(q=>q.split(',').map(Number));for(let i=1;i<pts.length;i++){const [ax,ay]=pts[i-1],[bx,by]=pts[i];const vx=bx-ax,vy=by-ay;const L=vx*vx+vy*vy||1;let t=((st.x-ax)*vx+(st.y-ay)*vy)/L;t=Math.max(0,Math.min(1,t));const dx=ax+vx*t-st.x,dy=ay+vy*t-st.y;const d=Math.sqrt(dx*dx+dy*dy);if(!best||d<best.d)best={d,n:r[0],ngang:Math.abs(vx)>=Math.abs(vy),ben:Math.abs(vx)>=Math.abs(vy)?(dy>0?'nam':'bac'):(dx>0?'dong':'tay')}}});
  if(best&&best.d<26)out.song=best;
  (WD.lakes||[]).forEach(l=>{const d=Math.hypot(l[1]-st.x,l[2]-st.y);if(d<l[3]+30&&(!out.ho||d<out.ho.d))out.ho={d,n:l[0],oc:!!l[4],huong:Math.abs(l[1]-st.x)>Math.abs(l[2]-st.y)?(l[1]>st.x?'dong':'tay'):(l[2]>st.y?'nam':'bac')}});
  const b=st.b;out.samac=['samac','bansamac','ocdao'].includes(b);out.rung=['rung','rungram','rungtaiga'].includes(b);out.dam=b==='dam';out.tuyet=b==='tuyet';out.dao=b==='dao';out.thao=['thao','doithao','caonguyen'].includes(b);
  if(out.dao&&!out.bien)out.bien='nam';
  return out}

/* ---------- bộ nét ---------- */
function Pen(){const L={};const add=(k,s)=>{(L[k]=L[k]||[]).push(s)};return {add,L}}
function rectD(x,y,w,h){return `M${f1(x)} ${f1(y)}h${f1(w)}v${f1(h)}h${f1(-w)}Z`}

/* nhà tứ hợp viện: dãy nhà quây sân, mái gạch nét */
function court(pen,x,y,w,h,R,dat){const b=Math.max(3,Math.min(w,h)*(0.2+R()*0.08));
  pen.add('nha',rectD(x,y,w,h));pen.add('san',rectD(x+b,y+b,w-2*b,h-2*b));
  const st=dat?3.4:2.4;let d='';
  for(let xx=x+st;xx<x+w-0.5;xx+=st){d+=`M${f1(xx)} ${f1(y+0.6)}v${f1(b-1.2)}M${f1(xx)} ${f1(y+h-b+0.6)}v${f1(b-1.2)}`}
  for(let yy=y+b+st;yy<y+h-b-0.5;yy+=st){d+=`M${f1(x+0.6)} ${f1(yy)}h${f1(b-1.2)}M${f1(x+w-b+0.6)} ${f1(yy)}h${f1(b-1.2)}`}
  pen.add(dat?'cham':'ngoi',d);
  if(R()<0.35&&w>22)pen.add('nha',rectD(x+w*0.3,y+b+1,w*0.4,Math.max(3,b*0.8)))}
/* dãy nhà ống, sạp chợ */
function strip(pen,x,y,w,h,step,R){pen.add('nha',rectD(x,y,w,h));let d='';const ngang=w>=h;
  if(ngang){for(let xx=x+step;xx<x+w-1;xx+=step*(0.7+R()*0.6))d+=`M${f1(xx)} ${f1(y)}v${f1(h)}`;for(let xx=x+1.5;xx<x+w;xx+=2.2)d+=`M${f1(xx)} ${f1(y+1)}l1.2 ${f1(h-2)}`}
  else{for(let yy=y+step;yy<y+h-1;yy+=step*(0.7+R()*0.6))d+=`M${f1(x)} ${f1(yy)}h${f1(w)}`;for(let yy=y+1.5;yy<y+h;yy+=2.2)d+=`M${f1(x+1)} ${f1(yy)}l${f1(w-2)} 1.2`}
  pen.add('ngoi',d)}
/* điện có mái: hình chữ nhật hai lớp viền, gạch mái */
function hall(pen,x,y,w,h){pen.add('dien',rectD(x,y,w,h));pen.add('nha',rectD(x+w*0.12,y+h*0.18,w*0.76,h*0.64));let d=`M${f1(x)} ${f1(y)}L${f1(x+w*0.12)} ${f1(y+h*0.18)}M${f1(x+w)} ${f1(y)}L${f1(x+w*0.88)} ${f1(y+h*0.18)}M${f1(x)} ${f1(y+h)}L${f1(x+w*0.12)} ${f1(y+h*0.82)}M${f1(x+w)} ${f1(y+h)}L${f1(x+w*0.88)} ${f1(y+h*0.82)}`;
  for(let xx=x+w*0.14;xx<x+w*0.86;xx+=2.6)d+=`M${f1(xx)} ${f1(y+h*0.2)}v${f1(h*0.6)}`;pen.add('ngoi',d)}
/* cây: cụm vòng nét */
function tree(pen,x,y,r,R){let d='';const k=5+Math.floor(R()*3);for(let i=0;i<k;i++){const a0=i/k*Math.PI*2,a1=(i+1)/k*Math.PI*2;const rr=r*(0.85+R()*0.3);d+=(i?'':`M${f1(x+Math.cos(a0)*r)} ${f1(y+Math.sin(a0)*r)}`)+`Q${f1(x+Math.cos((a0+a1)/2)*rr*1.35)} ${f1(y+Math.sin((a0+a1)/2)*rr*1.35)} ${f1(x+Math.cos(a1)*r)} ${f1(y+Math.sin(a1)*r)}`}pen.add('cay',d+'Z')}
function palm(pen,x,y,s){let d=`M${f1(x)} ${f1(y)}q${f1(s*0.15)} ${f1(-s*0.6)} 0 ${f1(-s)}`;for(const a of [-2.6,-2,-1.2,-0.5,0.2])d+=`M${f1(x)} ${f1(y-s)}q${f1(Math.cos(a)*s*0.5)} ${f1(Math.sin(a)*s*0.5-s*0.15)} ${f1(Math.cos(a)*s*0.8)} ${f1(Math.sin(a)*s*0.6+s*0.1)}`;pen.add('net',d)}
function bamboo(pen,x,y,R){let d='';for(let i=0;i<6;i++){const xx=x+(R()-0.5)*8;d+=`M${f1(xx)} ${f1(y)}q${f1((R()-0.5)*6)} -8 ${f1((R()-0.5)*10)} ${f1(-12-R()*6)}`}pen.add('net',d)}
function field(pen,x,y,w,h,R,kieu){pen.add('ruong',rectD(x,y,w,h));let d='';if(kieu==='lua'){const n=Math.max(1,Math.round(w/(14+R()*8)));for(let i=1;i<n;i++)d+=`M${f1(x+w*i/n)} ${f1(y)}v${f1(h)}`;const m=Math.max(1,Math.round(h/(12+R()*8)));for(let j=1;j<m;j++)d+=`M${f1(x)} ${f1(y+h*j/m)}h${f1(w)}`;pen.add('bo',d);let t='';for(let k=0;k<w*h/180;k++){const xx=x+2+R()*(w-4),yy=y+2+R()*(h-4);t+=`M${f1(xx)} ${f1(yy)}v-2.2m1.4 2.2v-2.6`}pen.add('co',t)}
  else{for(let yy=y+3;yy<y+h;yy+=3.2)d+=`M${f1(x+1)} ${f1(yy)}h${f1(w-2)}`;pen.add('bo',d)}}
function hills(pen,x0,y0,w,h,R,tuyet){/* dãy đồi núi vẽ tay */const n=Math.max(4,Math.round(w*h/3400));const L=[];for(let i=0;i<n;i++)L.push([x0+R()*w,y0+20+R()*h,30+R()*44]);L.sort((a,b)=>a[1]-b[1]);
  for(const [x,y,s] of L){const hh=s*(0.6+R()*0.3);pen.add('nui',`M${f1(x-s)} ${f1(y)}Q${f1(x-s*0.4)} ${f1(y-hh*0.7)} ${f1(x)} ${f1(y-hh)}Q${f1(x+s*0.45)} ${f1(y-hh*0.6)} ${f1(x+s)} ${f1(y)}`);let d='';for(let k=1;k<9;k++){const t=k/9;d+=`M${f1(x+s*0.04*k)} ${f1(y-hh+hh*t)}l${f1(s*0.5*(1-t*0.3))} ${f1(hh*0.1)}`}pen.add(tuyet?'net':'gach',d);pen.add('net',`M${f1(x)} ${f1(y-hh)}q${f1(s*0.1)} ${f1(hh*0.5)} ${f1(s*0.05)} ${f1(hh)}`)}}
function dune(pen,x,y,w,R){const h=w*(0.22+R()*0.1);pen.add('nui',`M${f1(x-w/2)} ${f1(y)}Q${f1(x-w*0.1)} ${f1(y-h*1.4)} ${f1(x+w*0.12)} ${f1(y-h)}Q${f1(x+w*0.3)} ${f1(y-h*0.7)} ${f1(x+w/2)} ${f1(y)}Q${f1(x+w*0.1)} ${f1(y-h*0.3)} ${f1(x-w/2)} ${f1(y)}Z`);let d='';for(let k=1;k<6;k++){const u=k/6;d+=`M${f1(x+w*0.12+w*0.38*u)} ${f1(y-h+h*u*0.9)}l${f1(-w*0.12)} ${f1(h*0.25)}`}pen.add('gach',d)}
function waves(pen,x,y,w,h,R){let d='';for(let k=0;k<w*h/1400;k++){const xx=x+R()*w,yy=y+R()*h;d+=`M${f1(xx)} ${f1(yy)}q3 -3 6 0t6 0`}pen.add('song',d)}
function boat(pen,x,y,s,R){pen.add('nha',`M${f1(x-s)} ${f1(y)}q${f1(s)} ${f1(s*0.45)} ${f1(2*s)} 0l${f1(-s*0.3)} ${f1(-s*0.28)}h${f1(-s*1.4)}Z`);if(R()<0.6)pen.add('net',`M${f1(x)} ${f1(y-s*0.28)}v${f1(-s*0.9)}l${f1(s*0.6)} ${f1(s*0.6)}`)}
function text(L,x,y,s,t,o){L.push(`<text x="${f1(x)}" y="${f1(y)}" font-size="${s}" text-anchor="${(o&&o.a)||'middle'}" font-family="'Palatino Linotype','Book Antiqua',Palatino,serif" fill="${(o&&o.c)||INK}" ${o&&o.b?'font-weight="700"':''} ${o&&o.i?'font-style="italic"':''} paint-order="stroke" stroke="${PAPER}" stroke-width="${o&&o.nos?0:3}">${esc(t)}</text>`)}

/* ---------- nền giấy, khung, tiêu đề ---------- */
function nen(R){return `<rect width="${W}" height="${H}" fill="${PAPER}"/>`+Array.from({length:9},()=>`<ellipse cx="${f1(R()*W)}" cy="${f1(R()*H)}" rx="${f1(60+R()*160)}" ry="${f1(40+R()*110)}" fill="#c9b48c" opacity="${f1(0.05+R()*0.07)}"/>`).join('')+
  `<rect x="14" y="14" width="${W-28}" height="${H-28}" fill="none" stroke="${INK2}" stroke-width="2"/><rect x="20" y="20" width="${W-40}" height="${H-40}" fill="none" stroke="${INK2}" stroke-width="0.7"/>`}
function la(L,x,y){/* la bàn nhỏ */L.push(`<g transform="translate(${x},${y})" stroke="${INK2}" fill="none" stroke-width="1"><circle r="20"/><path d="M0 -26L5 0L0 26L-5 0Z" fill="${PAPER2}"/><path d="M0 -26L5 0L-5 0Z" fill="${INK2}"/><path d="M-26 0H26"/></g>`);text(L,x,y-30,13,'Bắc',{c:INK2})}

/* ---------- xuất bộ nét thành SVG ---------- */
function ve(pen){const S={
  ruong:`fill="#ebe1c8" stroke="${INK2}" stroke-width="0.6"`,bo:`fill="none" stroke="${INK2}" stroke-width="0.45" opacity="0.8"`,co:`fill="none" stroke="#6d7a4a" stroke-width="0.5" opacity="0.7"`,
  nuoc:`fill="#cfc6b0" stroke="${INK}" stroke-width="1.4"`,song:`fill="none" stroke="${INK2}" stroke-width="0.6" opacity="0.75"`,bien:`fill="#d6ccb4" stroke="${INK}" stroke-width="1.6"`,
  duong:`fill="none" stroke="#9a8a70" stroke-width="5" stroke-linecap="round" opacity="0.55"`,loi:`fill="none" stroke="${INK2}" stroke-width="0.8" stroke-dasharray="4 3"`,
  nui:`fill="${PAPER2}" stroke="${INK}" stroke-width="1.3"`,gach:`fill="none" stroke="${INK2}" stroke-width="0.7"`,
  gon:`fill="none" stroke="#6f6656" stroke-width="0.8"`,hao:`fill="#bdb6a3" fill-rule="evenodd" stroke="${INK}" stroke-width="1.2"`,dat:`fill="#ddcfaf" stroke="${INK2}" stroke-width="0.8"`,
  tuong:`fill="#d9ccb0" fill-rule="evenodd" stroke="${INK}" stroke-width="1.6"`,tuong2:`fill="none" stroke="${INK}" stroke-width="0.8"`,rang:`fill="none" stroke="${INK}" stroke-width="0.9"`,
  khuon:`fill="#ede3cc" stroke="${INK}" stroke-width="1.3"`,nha:`fill="${PAPER2}" stroke="${INK}" stroke-width="0.9"`,san:`fill="${PAPER}" stroke="${INK2}" stroke-width="0.6"`,
  dien:`fill="#d7c9aa" stroke="${INK}" stroke-width="1.2"`,ngoi:`fill="none" stroke="${INK2}" stroke-width="0.45" opacity="0.9"`,cham:`fill="none" stroke="${INK2}" stroke-width="0.9" stroke-dasharray="0.6 2.2" stroke-linecap="round"`,
  cay:`fill="#e2d7b8" stroke="${INK2}" stroke-width="0.8"`,net:`fill="none" stroke="${INK}" stroke-width="0.9" stroke-linecap="round"`,cau:`fill="${PAPER2}" stroke="${INK}" stroke-width="1"`};
  const ORDER=['ruong','bo','co','bien','nuoc','song','duong','loi','nui','gach','hao','gon','dat','khuon','san','nha','dien','ngoi','cham','cay','net','cau','tuong','tuong2','rang'];
  return ORDER.filter(k=>pen.L[k]).map(k=>`<path d="${pen.L[k].join('')}" ${S[k]}/>`).join('')}

/* ---------- vùng ngoài: biển, sông, núi, ruộng, cát ---------- */
function ngoai(pen,L,dt,box,R,st){/* box: khung tường {x,y,w,h}; tô ngoài theo địa thế */
  const side={bac:[30,30,W-60,box.y-70],nam:[30,box.y+box.h+70,W-60,H-box.y-box.h-100],tay:[30,30,box.x-70,H-60],dong:[box.x+box.w+70,30,W-box.x-box.w-100,H-60]};
  const lay=h=>{const s=side[h];return s&&s[2]>20&&s[3]>20?s:null};
  if(dt.bien){const s=lay(dt.bien)||side[dt.bien];/* biển chiếm phần ngoài một phía, bờ gồ ghề */
    let d='';const ngang=dt.bien==='bac'||dt.bien==='nam';
    if(ngang){const y0=dt.bien==='nam'?box.y+box.h+90:box.y-90;const ye=dt.bien==='nam'?H-20:20;d=`M20 ${ye}V${f1(y0)}`;for(let x=20;x<=W-20;x+=40)d+=`L${f1(x)} ${f1(y0+(R()-0.5)*26)}`;d+=`L${W-20} ${ye}Z`}
    else{const x0=dt.bien==='dong'?box.x+box.w+90:box.x-90;const xe=dt.bien==='dong'?W-20:20;d=`M${xe} 20H${f1(x0)}`;for(let y=20;y<=H-20;y+=40)d+=`L${f1(x0+(R()-0.5)*26)} ${f1(y)}`;d+=`L${xe} ${H-20}Z`}
    pen.add('bien',d);const wv=ngang?[40,dt.bien==='nam'?box.y+box.h+120:30,W-80,dt.bien==='nam'?H-box.y-box.h-150:box.y-130]:[dt.bien==='dong'?box.x+box.w+120:30,40,dt.bien==='dong'?W-box.x-box.w-150:box.x-130,H-80];
    if(wv[2]>0&&wv[3]>0)waves(pen,...wv,R);
    for(let i=0;i<7;i++){const t=0.2+i*0.1;const bx=ngang?W*t:(dt.bien==='dong'?box.x+box.w+120+R()*60:box.x-120-R()*60),by=ngang?(dt.bien==='nam'?box.y+box.h+130+R()*60:box.y-130-R()*60):H*t;boat(pen,bx,by,7+R()*4,R)}
    text(L,ngang?W*0.82:(dt.bien==='dong'?W-90:90),ngang?(dt.bien==='nam'?H-40:50):H*0.5,16,'Biển',{i:1,c:INK2})}
  if(dt.song){const ben=dt.song.ben===dt.bien?(dt.song.ngang?'bac':'tay'):dt.song.ben;const ngang=ben==='bac'||ben==='nam';const off=dt.cang&&!dt.bien?118:60;
    let a=[];if(ngang){const y0=ben==='nam'?box.y+box.h+off:box.y-off;for(let x=20;x<=W-20;x+=30)a.push([x,y0+Math.sin(x/90+R())*14])}else{const x0=ben==='dong'?box.x+box.w+off:box.x-off;for(let y=20;y<=H-20;y+=30)a.push([x0+Math.sin(y/80+R())*14,y])}
    const w=dt.cang&&!dt.bien?46+R()*12:14+R()*6;dt._songW=w;const top=a.map(([x,y])=>ngang?[x,y-w/2]:[x-w/2,y]),bot=a.map(([x,y])=>ngang?[x,y+w/2]:[x+w/2,y]).reverse();
    pen.add('nuoc','M'+top.concat(bot).map(p=>f1(p[0])+' '+f1(p[1])).join('L')+'Z');let d='';a.forEach(([x,y],i)=>{if(i%2)d+=ngang?`M${f1(x-6)} ${f1(y)}h12`:`M${f1(x)} ${f1(y-6)}v12`});pen.add('song',d);
    text(L,ngang?W*0.18:a[3][0]+(ben==='dong'?26:-26),ngang?a[3][1]-14:H*0.22,14,dt.song.n,{i:1,c:INK2});dt._songBen=ben;dt._songPts=a;dt._songNgang=ngang}
  if(dt.nui){const h=dt.nui===dt.bien?(dt.bien==='bac'?'nam':'bac'):dt.nui;const s=lay(h);if(s)hills(pen,s[0],s[1]+(h==='bac'?16:0),s[2],Math.max(30,s[3]-10),R,dt.tuyet);dt._nuiBen=h}
  /* ruộng, cát, rừng ở phần còn lại */
  const cho=(x,y)=>{if(x>box.x-60&&x<box.x+box.w+60&&y>box.y-60&&y<box.y+box.h+60)return false;if(dt.bien){if(dt.bien==='nam'&&y>box.y+box.h+80)return false;if(dt.bien==='bac'&&y<box.y-80)return false;if(dt.bien==='dong'&&x>box.x+box.w+80)return false;if(dt.bien==='tay'&&x<box.x-80)return false}
    if(dt._nuiBen){if(dt._nuiBen==='bac'&&y<box.y-60)return false;if(dt._nuiBen==='nam'&&y>box.y+box.h+60)return false;if(dt._nuiBen==='dong'&&x>box.x+box.w+60)return false;if(dt._nuiBen==='tay'&&x<box.x-60)return false}return true};
  const gan=(x,y,r)=>(dt._songPts||[]).some(([a,b])=>Math.hypot(a-x,b-y)<r+((dt._songW||16)-16)/2)||(dt._raPts||[]).some(([a,b])=>Math.hypot(a-x,b-y)<r*0.6);
  const ok=(x,y,w,h)=>cho(x,y)&&cho(x+w,y)&&cho(x,y+h)&&cho(x+w,y+h)&&!gan(x+w/2,y+h/2,Math.max(w,h)*0.75+14)&&x>26&&y>26&&x+w<W-26&&y+h<H-26;
  /* ô đất ngoài thành xếp theo lưới, hơi lệch cho tự nhiên: ruộng (đồng bằng, đầm), bãi cỏ (thảo nguyên), rừng có khoảnh trống, cát */
  const TW=dt.samac?90:74,TH=dt.samac?70:52;
  for(let ty=30;ty<H-40;ty+=TH)for(let tx=30+((ty/TH)%2)*TW*0.35;tx<W-40;tx+=TW){const x=tx+R()*6,y=ty+R()*5,w=TW-6-R()*14,h=TH-6-R()*10;if(!ok(x,y,w,h))continue;const q=R();
    if(dt.samac){if(q<0.6)dune(pen,x+w*0.5,y+h*0.6,w*(0.5+R()*0.4),R);else if(q<0.75)pen.add('cham',`M${f1(x+6)} ${f1(y+h*0.5)}h${f1(w*0.5)}M${f1(x+w*0.3)} ${f1(y+h*0.7)}h${f1(w*0.4)}`)}
    else if(dt.rung||dt.tuyet){if(q<0.75)for(let k=0;k<5;k++)tree(pen,x+R()*w,y+R()*h,5+R()*4,R);else field(pen,x+4,y+4,w-8,h-8,R,'nuong')}
    else if(dt.thao){if(q<0.8){let d='';for(let k=0;k<5;k++){const a=x+R()*w,b=y+R()*h;d+=`M${f1(a)} ${f1(b)}l-2 -6M${f1(a+2)} ${f1(b)}v-7M${f1(a+4)} ${f1(b)}l2 -6`}pen.add('co',d)}else{pen.add('nha',`M${f1(x+w/2-7)} ${f1(y+h/2)}a7 6 0 0 1 14 0Z`)}}
    else if(st.e>0.6){if(q<0.35){let d='';for(let k=0;k<5;k++)d+=`M${f1(x)} ${f1(y+k*h/5)}q${f1(w/2)} ${f1(-6+R()*4)} ${f1(w)} 0`;pen.add('bo',d)}else if(q<0.7)for(let k=0;k<3;k++)tree(pen,x+R()*w,y+R()*h,3+R()*3,R)}
    else{if(q<0.18){}else if(q<0.74)field(pen,x,y,w*(0.6+R()*0.4),h*(0.6+R()*0.4),R,'lua');else if(q<0.88){for(let k=0;k<3+Math.floor(R()*4);k++){const a=x+R()*(w-12),b=y+R()*(h-9);court(pen,a,b,11,8,R)}for(let k=0;k<3;k++)tree(pen,x+R()*w,y+R()*h,4,R)}else for(let k=0;k<4;k++)tree(pen,x+R()*w,y+R()*h,4+R()*3,R)}}
  if(dt.samac){/* ốc đảo */const ox=box.x-70<120?box.x+box.w+90:box.x-90,oy=box.y+box.h*0.7;if(cho(ox,oy)||true){pen.add('nuoc',`M${f1(ox-40)} ${f1(oy)}q10 -26 40 -24t40 20q-8 22 -40 22t-40 -18Z`);for(let i=0;i<8;i++)palm(pen,ox-50+R()*100,oy-24+R()*50,14+R()*6);text(L,ox,oy+48,13,'Ốc đảo',{i:1,c:INK2})}}}

/* ---------- BẾN CẢNG của thành cảng: kè đá, cầu tàu, thuyền lớn đậu, dãy kho, Thị bạc ty (sở thuế cảng) ---------- */
function benCangVe(pen,L,dt,box,m,R,ben,ax,kinh){if(!ben)return;const ng=ben==='nam'||ben==='bac';const dir=ben==='nam'||ben==='dong'?1:-1;
  const wall=ben==='nam'?box.y+box.h+m+6:ben==='bac'?box.y-m-6:ben==='dong'?box.x+box.w+m+6:box.x-m-6;
  let bank;if(dt.bien)bank=ben==='nam'?box.y+box.h+80:ben==='bac'?box.y-80:ben==='dong'?box.x+box.w+80:box.x-80;
  else{const P0=dt._songPts||[];const k=ng?1:0;const c=P0.reduce((a,p)=>a+p[k],0)/Math.max(1,P0.length);bank=c-dir*(dt._songW||16)/2}
  const sau=Math.abs(bank-wall);if(sau<30)return;
  const P=(u,v)=>ng?[u,wall+dir*v]:[wall+dir*v,u];
  const hop=(u,v,lu,lv)=>{const [x1,y1]=P(u,v),[x2,y2]=P(u+lu,v+lv);return rectD(Math.min(x1,x2),Math.min(y1,y2),Math.abs(x2-x1),Math.abs(y2-y1))};
  const c0=(ng?box.x:box.y)-(kinh?160:120),c1=(ng?box.x+box.w:box.y+box.h)+(kinh?160:120);const u0=Math.max(40,c0),u1=Math.min((ng?W:H)-40,c1);
  /* kè đá dọc bờ */
  pen.add('gach',hop(u0,sau-7,u1-u0,7));
  /* dãy kho hàng, chừa đường ra cổng; Thị bạc ty cạnh đường */
  const kd=Math.min(28,sau*0.42);for(let u=u0+4;u<u1-30;u+=36){if(Math.abs(u+15-ax)<34)continue;pen.add('dien',hop(u,8,30,kd));pen.add('net',hop(u+4,8+kd*0.5,22,0.01))}
  pen.add('khuon',hop(ax+16,6,44,kd+4));const [hx,hy]=P(ax+20,8);hall(pen,ng?hx:hx-(dir<0?kd:0),ng?hy-(dir<0?kd:0):hy,ng?36:kd,ng?kd:36);
  const tb=P(ax+38,kd+20);text(L,tb[0],tb[1],11,'Thị bạc ty',{c:INK2});
  const kh=P(u0+60,kd+20);text(L,kh[0],kh[1],11,'Kho hàng',{c:INK2});
  /* cầu tàu nhô ra nước, thuyền lớn đậu bên */
  for(let u=u0+20;u<u1-20;u+=48){if(Math.abs(u-ax)<26)continue;pen.add('cau',hop(u,sau-7,7,dt.bien?44:Math.min(36,(dt._songW||40)*0.6)));if(R()<0.8){const b=P(u+20,sau+14+R()*14);boat(pen,b[0],b[1],14+R()*5,R)}}
  /* thuyền buồm ngoài xa, ngược sông hay ngoài khơi */
  for(let i=0;i<(dt.bien?6:5);i++){const u=u0+R()*(u1-u0);const b=P(u,sau+(dt.bien?60+R()*70:(dt._songW||40)*(0.55+R()*0.3)));boat(pen,b[0],b[1],15+R()*6,R)}
  const lb=P(u0+(u1-u0)*0.4,sau+(dt.bien?40:(dt._songW||40)*0.45));text(L,lb[0],lb[1],14,dt.bien?'Bến cảng':'Bến cảng sông',{b:1,i:1,c:INK2})}

/* ---------- THÀNH (t2) và KINH (t3) ---------- */
function veThanh(st,o){const R=rng(hs(st.id));const pen=Pen();const L=[];const dt=diaThe(st);const kinh=st.t>=3;
  const dan=o.dan||(kinh?250000:40000);
  let nB=Math.round(dan/(kinh?2600:1500));nB=Math.max(kinh?64:12,Math.min(kinh?150:56,nB));
  const ty=1.2+R()*0.7;const nx=Math.max(4,Math.round(Math.sqrt(nB*ty))),ny=Math.max(3,Math.round(nB/nx));
  const g=kinh?7:8,G2=kinh?16:13;let maxW=kinh?1040:960,maxH=kinh?610:560;
  /* có biển hay thành cảng bên sông: chừa dải nước và bến ở phía ấy */
  const nuocBen=dt.bien||(/Khẩu|Cảng/.test(st.n)&&dt.song?(dt.song.ngang?dt.song.ben:dt.song.ben):null);const chua=dt.bien?150:110;
  if(nuocBen==='nam'||nuocBen==='bac')maxH-=chua;else if(nuocBen)maxW-=chua;
  let s=Math.min((maxW-(nx-1)*g-G2)/nx,(maxH-(ny-1)*g-G2)/ny,kinh?60:74);
  const iw=nx*s+(nx-1)*g+G2,ih=ny*s+(ny-1)*g+G2;const x0=(W-iw)/2+(nuocBen==='dong'?-chua/2:nuocBen==='tay'?chua/2:0),y0=(H-ih)/2+14+(nuocBen==='nam'?-chua/2:nuocBen==='bac'?chua/2:0);
  const cx=Math.floor(nx/2),cy=Math.floor(ny/2);
  const CX=i=>x0+i*s+i*g+(i>=cx?G2-g:0),RY=j=>y0+j*s+j*g+(j>=cy?G2-g:0);
  const box={x:x0-14,y:y0-14,w:iw+28,h:ih+28};
  /* núi tựa lưng: mặt ấy không mở cổng */
  const nuiBen=dt.nui?(dt.nui===dt.bien?(dt.bien==='bac'?'nam':'bac'):dt.nui):null;
  const cong={bac:nuiBen!=='bac'&&dt.bien!=='bac',nam:nuiBen!=='nam',dong:nuiBen!=='dong',tay:nuiBen!=='tay'};
  /* thành cảng (tên có Khẩu, Cảng; chủ dự án 5/12 Tin 26: "thiết kế cho nó phù hợp với địa hình"): bến cảng ở phía nước, biển hay sông lớn */
  dt.cang=/Khẩu|Cảng/.test(st.n)&&!!(dt.bien||dt.song);const benCang=dt.cang?(dt.bien||(dt.song.ben===dt.bien?(dt.song.ngang?'bac':'tay'):dt.song.ben)):null;if(benCang&&benCang!==nuiBen)cong[benCang]=true;if(kinh)cong.bac=true;if(!cong.nam&&!cong.bac)cong.nam=true;
  const axX=CX(cx)-G2/2,axY=RY(cy)-G2/2;
  /* đường ra từ cổng: có điểm gãy, ghi lại để ruộng chừa đường */
  const ra={nam:[axX,box.y+box.h,axX,H-20],bac:[axX,box.y,axX,20],dong:[box.x+box.w,axY,W-20,axY],tay:[box.x,axY,20,axY]};if(dt.bien&&ra[dt.bien]){const q=ra[dt.bien];if(dt.bien==='nam')q[3]=box.y+box.h+86;else if(dt.bien==='bac')q[3]=box.y-86;else if(dt.bien==='dong')q[2]=box.x+box.w+86;else q[2]=box.x-86}const raPts=[],raD=[];
  for(const h in ra)if(cong[h]){const [a,b,c,d]=ra[h];const mx=(a+c)/2+(h==='nam'||h==='bac'?(R()-0.5)*50:0),my=(b+d)/2+(h==='dong'||h==='tay'?(R()-0.5)*40:0);raD.push(`M${f1(a)} ${f1(b)}L${f1(mx)} ${f1(my)}L${f1(c)} ${f1(d)}`);
    for(let t=0;t<=1;t+=0.04){raPts.push([a+(mx-a)*t,b+(my-b)*t],[mx+(c-mx)*t,my+(d-my)*t])}}
  dt._raPts=raPts;
  ngoai(pen,L,dt,box,R,st);
  raD.forEach(d=>pen.add('duong',d));
  /* hào (sa mạc: rãnh khô), gợn nước */
  const m=kinh?30:24;
  if(!dt.samac){pen.add('hao',rectD(box.x-m,box.y-m,box.w+2*m,box.h+2*m)+rectD(box.x-6,box.y-6,box.w+12,box.h+12));let d='';for(let x=box.x;x<box.x+box.w;x+=22)d+=`M${f1(x)} ${f1(box.y-m/2-3)}h8M${f1(x+11)} ${f1(box.y+box.h+m/2+3)}h8`;for(let y=box.y;y<box.y+box.h;y+=22)d+=`M${f1(box.x-m/2-3)} ${f1(y)}v8M${f1(box.x+box.w+m/2+3)} ${f1(y+11)}v8`;pen.add('gon',d)}
  else pen.add('loi',rectD(box.x-m,box.y-m,box.w+2*m,box.h+2*m));
  /* xóm ngoại ô dọc đường ra cổng */
  for(const h in ra)if(cong[h]&&h!==benCang){const [a,b]=ra[h];for(let k=0;k<(kinh?9:5);k++){const t=m+16+k*15;for(const sd of [-1,1]){if(R()<0.2)continue;const ww=11,hh=8;
      const x=h==='nam'||h==='bac'?a+sd*(12+R()*6)-(sd<0?ww:0):h==='dong'?b*0+box.x+box.w+t:box.x-t-ww,y=h==='nam'?box.y+box.h+t:h==='bac'?box.y-t-hh:axY+sd*(12+R()*6)-(sd<0?hh:0);
      if(dt.samac)pen.add('dat',rectD(x,y,ww,hh));else court(pen,x,y,ww,hh,R)}}}
  /* sông chảy xuyên thành (thành lớn có sông gần, kinh có kênh); không trùng đại lộ */
  /* khối đặc biệt */
  const loai={};const dat=(i,j,k)=>{if(i>=0&&j>=0&&i<nx&&j<ny&&!loai[i+','+j])loai[i+','+j]=k};
  let cung=null;
  const ve2=(i,j)=>[[i,j],[i+1,j]];
  if(kinh){/* cung giữa phía bắc (kiểu Trường An) hay giữa thành (kiểu Bắc Kinh) */const giua=R()<0.4;const cw=Math.max(2,Math.round(nx*(0.28+R()*0.1)/2)),ch=Math.max(2,Math.round(ny*(0.36+R()*0.12)));const j0=giua?Math.max(0,cy-Math.ceil(ch/2)-1):0;
    cung={i0:cx-cw,i1:cx+cw-1,j0,j1:j0+ch-1};for(let i=cung.i0;i<=cung.i1;i++)for(let j=cung.j0;j<=cung.j1;j++)loai[i+','+j]='cung';
    for(let j=cung.j1+1;j<Math.min(ny,cung.j1+3);j++){dat(cx-1,j,'bo');dat(cx,j,'bo')}
    dat(cung.i0-1,cung.j0+1,'mieu');dat(cung.i1+1,cung.j0+1,'xatac');dat(R()<0.5?nx-2:1,Math.min(ny-1,cung.j1+2),'qtg')}
  else{const tr=R()<0.5?-1:0;dat(cx-1+tr,cy-1,'nhamon');dat(cx+tr,cy-1,'nhamon2')}
  /* doanh trại, kho lương ở hai góc khác nhau; chợ gần hai cổng đông tây hoặc nam */
  const goc=[[0,0],[nx-1,0],[0,ny-1],[nx-1,ny-1]];const gD=Math.floor(R()*4),gK=(gD+1+Math.floor(R()*3))%4;
  const [dx0,dy0]=goc[gD];dat(dx0,dy0,'doanh');dat(dx0+(dx0?-1:1),dy0,'doanh2');if(kinh)dat(dx0,dy0+(dy0?-1:1),'doanh2');
  const [kx0,ky0]=goc[gK];dat(kx0,ky0,'kho');if(kinh||R()<0.5)dat(kx0,ky0+(ky0?-1:1),'kho');
  if(R()<0.6){dat(nx-1,cy,'cho');dat(0,cy,'cho');if(nx>=8){dat(nx-1,cy-1,'cho');dat(0,cy-1,'cho')}}else{dat(cx-1,ny-1,'cho');dat(cx,ny-1,'cho');if(nx>=8)dat(cx-2,ny-1,'cho')}
  const tim=(k)=>{for(let q=0;q<40;q++){const i=1+Math.floor(R()*(nx-2)),j=1+Math.floor(R()*(ny-2));if(!loai[i+','+j]){loai[i+','+j]=k;return}}};
  tim('vanmieu');tim('thanhhoang');tim('chua');if(nx*ny>30)tim('chua');
  if(kinh){tim('cho');tim('vuongphu');tim('vuongphu');tim('vuongphu')}
  let kenh=null;if((dt.song&&nx>=6&&R()<0.75)||kinh){const cam=j=>j===cy-1||(cung&&j>=cung.j0-1&&j<=cung.j1);const L=[];for(let j=0;j<ny-1;j++)if(!cam(j))L.push(j);if(L.length){const j=L[Math.floor(R()*L.length)];kenh={j,y:RY(j)+s+g/2}}}
  /* vẽ ô */
  const tam={};const giau=(i,j)=>Math.hypot(i-cx+0.5,j-cy+0.5)/Math.hypot(nx/2,ny/2);
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const x=CX(i),y=RY(j),k=loai[i+','+j];if(k==='cung')continue;
    if(kenh&&j===kenh.j&&false)continue;
    tam[k||'o']=tam[k||'o']||[];tam[k||'o'].push([x+s/2,y+s/2,i,j]);
    if(k==='nhamon'||k==='nhamon2'||k==='vanmieu'||k==='thanhhoang'||k==='chua'||k==='mieu'||k==='xatac'||k==='qtg'||k==='vuongphu'||k==='bo'){
      pen.add('khuon',rectD(x+1,y+1,s-2,s-2));if(k==='vanmieu'){pen.add('nuoc',`M${f1(x+s*0.3)} ${f1(y+s*0.86)}a${f1(s*0.2)} ${f1(s*0.12)} 0 0 1 ${f1(s*0.4)} 0Z`)}
      hall(pen,x+s*0.25,y+s*0.18,s*0.5,s*0.24);if(k!=='bo')hall(pen,x+s*0.3,y+s*0.5,s*0.4,s*0.18);pen.add('nha',rectD(x+s*0.08,y+s*0.3,s*0.1,s*0.4)+rectD(x+s*0.82,y+s*0.3,s*0.1,s*0.4));
      if(k==='thanhhoang'||k==='chua'||k==='xatac')for(let q=0;q<4;q++)tree(pen,x+s*(0.15+R()*0.7),y+s*(0.75+R()*0.15),3+R()*2,R);continue}
    if(k==='doanh'||k==='doanh2'){pen.add('khuon',rectD(x+1,y+1,s-2,s-2));for(let q=0;q<4;q++)strip(pen,x+4,y+5+q*(s*0.13),s*0.5,s*0.08,6,R);pen.add('loi',rectD(x+s*0.6,y+s*0.08,s*0.34,s*0.84));continue}
    if(k==='kho'){pen.add('khuon',rectD(x+1,y+1,s-2,s-2));const n=3;for(let a=0;a<n;a++)for(let b=0;b<n;b++){const w=(s-14)/n;pen.add('dien',rectD(x+5+a*(w+2),y+5+b*(w+2),w-2,w-2))}continue}
    if(k==='cho'){for(let q=0;q<5;q++)strip(pen,x+2,y+3+q*(s-6)/5,s-4,(s-6)/5-3,5,R);continue}
    /* nhà ở: gần giữa thì dinh thự lớn, sát tường thì nhà nhỏ dày */
    const gv=giau(i,j);const nd=gv<0.35?1:gv<0.6?2:3;const w=(s-2)/nd;for(let a=0;a<nd;a++)for(let b=0;b<nd;b++){if(R()<0.07&&nd>1)continue;court(pen,x+1+a*w+0.8,y+1+b*w+0.8,w-1.6,w-1.6,R,dt.samac)}}
  /* kênh xuyên thành */
  if(kenh){const y=kenh.y;let xa=box.x-m,xb=box.x+box.w+m;if(dt._songPts&&!dt._songNgang){if(dt._songBen==='tay')xa=dt._songPts[0][0];else xb=dt._songPts[0][0]}pen.add('nuoc',`M${f1(xa)} ${f1(y-4)}H${f1(xb)}V${f1(y+4)}H${f1(xa)}Z`);pen.add('dien',rectD(box.x-9,y-7,6,14)+rectD(box.x+box.w+3,y-7,6,14));for(let i=0;i<=nx;i++){const xx=i<nx?CX(i)-g/2:CX(nx-1)+s+g/2;pen.add('cau',rectD(xx-3,y-6,6,12))}pen.add('cau',rectD(axX-G2/2+1,y-7,G2-2,14))}
  if(dt._songPts){for(const h in ra)if(cong[h]){const ng=dt._songNgang;if(ng&&(h==='nam'||h==='bac')&&h===dt._songBen){const p=dt._songPts.reduce((a,b)=>Math.abs(b[0]-axX)<Math.abs(a[0]-axX)?b:a);pen.add('cau',rectD(axX-7,p[1]-16,14,32))}else if(!ng&&(h==='dong'||h==='tay')&&h===dt._songBen){const p=dt._songPts.reduce((a,b)=>Math.abs(b[1]-axY)<Math.abs(a[1]-axY)?b:a);pen.add('cau',rectD(p[0]-16,axY-7,32,14))}}}
  if(dt.cang)benCangVe(pen,L,dt,box,m,R,benCang,benCang==='nam'||benCang==='bac'?axX:axY,kinh);
  /* cầu qua hào ở mỗi cổng */
  if(!dt.samac)for(const h in cong)if(cong[h]){if(h==='nam')pen.add('cau',rectD(axX-8,box.y+box.h+6,16,m));else if(h==='bac')pen.add('cau',rectD(axX-8,box.y-6-m,16,m));else if(h==='dong')pen.add('cau',rectD(box.x+box.w+6,axY-8,m,16));else pen.add('cau',rectD(box.x-6-m,axY-8,m,16))}
  /* hoàng cung */
  if(cung){const x=CX(cung.i0)-4,y=RY(cung.j0)-4,x2=CX(cung.i1)+s+4,y2=RY(cung.j1)+s+4;const w=x2-x,h=y2-y;
    pen.add('hao',rectD(x-8,y-8,w+16,h+16)+rectD(x-1,y-1,w+2,h+2));pen.add('tuong',rectD(x,y,w,h)+rectD(x+5,y+5,w-10,h-10));pen.add('tuong2',rectD(x+2.5,y+2.5,w-5,h-5));
    for(const [a,b] of [[x,y],[x2,y],[x,y2],[x2,y2]])pen.add('dien',rectD(a-6,b-6,12,12));
    const mx=x+w/2;pen.add('dien',rectD(mx-16,y2-8,32,14));
    /* ba điện trên trục */
    const hw=Math.min(w*0.38,120);[0.18,0.38,0.56].forEach((t,q)=>{const hh=h*(q===0?0.12:0.09);pen.add('khuon',rectD(mx-hw*0.7,y+h*t-hh*0.6,hw*1.4,hh*2.2));hall(pen,mx-hw/2,y+h*t,hw,hh)});
    pen.add('loi',`M${f1(mx)} ${f1(y2)}V${f1(y+h*0.12)}`);
    /* cung thất hai bên, ngự uyển phía bắc */
    for(const sd of [-1,1])for(let q=0;q<3;q++){const cw=w*0.16;court(pen,mx+sd*(hw*0.75+8)+(sd<0?-cw:0),y+h*(0.18+q*0.2),cw,h*0.14,R)}
    for(let q=0;q<14;q++)tree(pen,x+12+R()*(w-24),y+h*0.82+R()*h*0.12,3+R()*2.5,R);pen.add('nuoc',`M${f1(mx+w*0.18)} ${f1(y+h*0.88)}q12 -10 26 0t-26 10Z`);
    text(L,mx,y+h*0.46,15,o.cung||'Hoàng cung',{b:1});
    /* ngự đạo */
    pen.add('duong',`M${f1(mx)} ${f1(y2+10)}V${f1(box.y+box.h)}`)}
  /* tường thành vuông, ụ góc, cổng có ung thành */
  pen.add('tuong',rectD(box.x-6,box.y-6,box.w+12,box.h+12)+rectD(box.x+2,box.y+2,box.w-4,box.h-4));
  pen.add('tuong2',rectD(box.x-2,box.y-2,box.w+4,box.h+4));
  let rg='';for(let x=box.x;x<box.x+box.w;x+=7)rg+=`M${f1(x)} ${f1(box.y-6)}v-3M${f1(x)} ${f1(box.y+box.h+6)}v3`;for(let y=box.y;y<box.y+box.h;y+=7)rg+=`M${f1(box.x-6)} ${f1(y)}h-3M${f1(box.x+box.w+6)} ${f1(y)}h3`;pen.add('rang',rg);
  for(const [a,b] of [[box.x,box.y],[box.x+box.w,box.y],[box.x,box.y+box.h],[box.x+box.w,box.y+box.h]]){if(kinh||R()<0.5)pen.add('tuong',`M${f1(a+12)} ${f1(b)}a12 12 0 1 1 -0.1 0Z`);else pen.add('tuong',rectD(a-11,b-11,22,22))}
  /* ụ giữa tường */
  for(let t=0.25;t<1;t+=0.25){pen.add('tuong',rectD(box.x+box.w*t-5,box.y-11,10,8)+rectD(box.x+box.w*t-5,box.y+box.h+3,10,8)+rectD(box.x-11,box.y+box.h*t-5,8,10)+rectD(box.x+box.w+3,box.y+box.h*t-5,8,10))}
  const TEN={nam:kinh?'Chính Dương môn':'Cửa Nam',bac:kinh?'Huyền Vũ môn':'Cửa Bắc',dong:kinh?'Triều Dương môn':'Cửa Đông',tay:kinh?'Phụ Thành môn':'Cửa Tây'};
  const gate=(h)=>{const ug=kinh?30:24;let gx,gy,ux,uy,uw,uh;
    if(h==='nam'){gx=axX;gy=box.y+box.h;ux=gx-ug;uy=gy+6;uw=ug*2;uh=ug}else if(h==='bac'){gx=axX;gy=box.y;ux=gx-ug;uy=gy-6-ug;uw=ug*2;uh=ug}else if(h==='dong'){gx=box.x+box.w;gy=axY;ux=gx+6;uy=gy-ug;uw=ug;uh=ug*2}else{gx=box.x;gy=axY;ux=gx-6-ug;uy=gy-ug;uw=ug;uh=ug*2}
    pen.add('tuong',rectD(ux,uy,uw,uh));pen.add('san',rectD(ux+5,uy+5,uw-10,uh-10));pen.add('dien',rectD(gx-12,gy-8,24,16));
    text(L,h==='dong'?ux+uw+8:h==='tay'?ux-8:gx,h==='nam'?uy+uh+16:h==='bac'?uy-8:gy+4,12,TEN[h],{a:h==='dong'?'start':h==='tay'?'end':'middle',c:INK2})};
  for(const h in cong)if(cong[h])gate(h);
  /* lầu trống ở ngã tư (thành thường) */
  if(!kinh){pen.add('dien',rectD(axX-10,axY-10,20,20));text(L,axX,axY-14,11,'Lầu trống',{c:INK2})}
  /* nhãn khối */
  const NHAN={nhamon:kinh?null:'Nha môn',vanmieu:'Văn miếu',thanhhoang:'Miếu Thành hoàng',doanh:'Doanh trại',kho:'Kho lương',chua:'Chùa',mieu:'Thái miếu',xatac:'Xã tắc đàn',qtg:'Quốc tử giám',bo:'Lục bộ'};
  const ghi={};for(const k in NHAN){const t=tam[k];if(!t||!NHAN[k]||ghi[k])continue;ghi[k]=1;text(L,t[0][0],t[0][1]+s*0.5-4,11,NHAN[k],{c:INK})}
  if(tam.cho){const c0=tam.cho[0],c1=tam.cho[tam.cho.length-1];text(L,c0[0],c0[1]+3,12,c0[2]<cx?'Tây thị':'Đông thị',{b:1});if(c1!==c0&&c1[2]!==c0[2])text(L,c1[0],c1[1]+3,12,c1[2]<cx?'Tây thị':'Đông thị',{b:1})}
  if(tam.vuongphu)text(L,tam.vuongphu[0][0],tam.vuongphu[0][1]+s*0.5-4,11,'Vương phủ',{});
  if(kenh)text(L,box.x+box.w*0.62,kenh.y-8,11,'Kênh',{i:1,c:INK2});
  return {pen,L,R,tam,s,box,dt,kinh,pick:(k,sd)=>{const t=tam[k]||tam.o;if(!t||!t.length)return [W/2,H/2];return t[hs(sd||'x')%t.length]}}}

/* ---------- TRẤN (t1): không tường thành, phố dọc đường, chợ, đình ---------- */
function veTran(st,o){const R=rng(hs(st.id));const pen=Pen();const L=[];const dt=diaThe(st);const dan=o.dan||8000;
  const box={x:W*0.32,y:H*0.36,w:W*0.36,h:H*0.28};ngoai(pen,L,dt,box,R,st);
  const yM=H*0.5+(R()-0.5)*40;const pts=[];for(let x=40;x<=W-40;x+=40)pts.push([x,yM+Math.sin(x/170+R()*0.4)*22]);
  pen.add('duong','M'+pts.map(p=>f1(p[0])+' '+f1(p[1])).join('L'));
  const xc=W*0.5+(R()-0.5)*60;pen.add('duong',`M${f1(xc)} ${f1(yM)}Q${f1(xc+30)} ${f1(yM-140)} ${f1(xc-10)} 60M${f1(xc)} ${f1(yM)}Q${f1(xc-40)} ${f1(yM+140)} ${f1(xc+20)} ${H-60}`);
  const n=Math.max(10,Math.min(46,Math.round(dan/350)));const yAt=x=>{const i=Math.max(0,Math.min(pts.length-2,Math.floor((x-40)/40)));const t=(x-pts[i][0])/40;return pts[i][1]*(1-t)+pts[i+1][1]*t};
  const tam={o:[],cho:[],dinh:[],den:[],don:[]};
  /* dãy nhà ống hai bên phố chính */
  let x=xc-n*7;for(let k=0;k<n;k++){const w=10+R()*6;if(Math.abs(x+w/2-xc)<26){x+=52;continue}const y=yAt(x);for(const sd of [-1,1]){const h=16+R()*10;strip(pen,x,sd<0?y-10-h:y+10,w,h,5,R);tam.o.push([x+w/2,sd<0?y-10-h/2:y+10+h/2])}x+=w+1.5}
  /* chợ ở ngã ba */
  pen.add('khuon',rectD(xc-24,yM-62,48,46));for(let q=0;q<4;q++)strip(pen,xc-20,yM-58+q*10,40,6,5,R);tam.cho.push([xc,yM-40]);text(L,xc,yM-68,12,'Chợ',{});
  /* đình, đền, đồn */
  const dx=xc+n*4+40,dy=yM+60;pen.add('khuon',rectD(dx-26,dy-20,52,40));hall(pen,dx-16,dy-10,32,16);tree(pen,dx+36,dy-14,9,R);tam.dinh.push([dx,dy]);text(L,dx,dy+34,12,'Đình',{});
  const tx=xc-n*4-50,ty=yM+70;pen.add('khuon',rectD(tx-22,ty-18,44,36));hall(pen,tx-13,ty-9,26,14);for(let q=0;q<3;q++)tree(pen,tx-30+R()*60,ty+24+R()*8,4,R);tam.den.push([tx,ty]);text(L,tx,ty+44,12,'Chùa',{});
  const ox=xc+40,oy=yM-90;pen.add('khuon',rectD(ox-16,oy-14,32,28));strip(pen,ox-12,oy-8,24,6,6,R);pen.add('net',`M${f1(ox+10)} ${f1(oy-14)}v-18l10 4l-10 4`);tam.don.push([ox,oy]);text(L,ox,oy-36,11,'Đồn tuần',{c:INK2});
  /* nhà ở rải phía sau phố, thưa dần ra ngoài */
  for(let k=0;k<n*1.6;k++){const xx=xc+(R()-0.5)*n*20,sd=R()<0.5?-1:1,yy=yAt(Math.max(40,Math.min(W-40,xx)))+sd*(44+R()*R()*130);if(Math.hypot(xx-dx,yy-dy)<40||Math.hypot(xx-tx,yy-ty)<40||Math.hypot(xx-xc,yy-yM+40)<40)continue;court(pen,xx,yy,14+R()*8,12+R()*6,R,dt.samac);tam.o.push([xx+8,yy+7])}
  if(dt.song&&dt._songBen){/* bến */const by=dt._songBen==='nam'?box.y+box.h+48:box.y-48;for(let q=0;q<3;q++)pen.add('cau',rectD(xc-60+q*40,by-4,8,22));text(L,xc,by+40,12,'Bến',{c:INK2})}
  return {pen,L,R,tam,s:20,box,dt,pick:(k,sd)=>{const t=tam[k]&&tam[k].length?tam[k]:tam.o;return t[hs(sd||'x')%t.length]}}}

/* ---------- LÀNG (t0): mở, nhà theo đường, tre rải rác ---------- */
function veLang(st,o){const R=rng(hs(st.id));const pen=Pen();const L=[];const dt=diaThe(st);const dan=o.dan||600;
  const box={x:W*0.4,y:H*0.42,w:W*0.2,h:H*0.16};ngoai(pen,L,dt,box,R,st);
  const cx=W*0.5+(R()-0.5)*80,cy=H*0.5+(R()-0.5)*50;
  /* đường làng: vài nhánh cong từ đình ra */
  const nh=3+Math.floor(R()*3);const nhanh=[];for(let k=0;k<nh;k++){const a=k/nh*Math.PI*2+R()*0.6;const len=200+R()*220;const p=[[cx,cy]];for(let t=1;t<=6;t++){const r=len*t/6;p.push([cx+Math.cos(a+Math.sin(t)*0.25)*r*1.4,cy+Math.sin(a+Math.sin(t)*0.25)*r*0.8])}nhanh.push(p);pen.add('duong','M'+p.map(q=>f1(q[0])+' '+f1(q[1])).join('L'))}
  const tam={o:[],dinh:[[cx,cy]],ruong:[],cho:[]};
  /* đình và cây đa, ao, giếng */
  pen.add('khuon',rectD(cx-22,cy-16,44,32));hall(pen,cx-14,cy-8,28,14);tree(pen,cx+34,cy-10,13,R);text(L,cx,cy+30,12,dt.samac?'Nhà hội':'Đình làng',{});
  if(!dt.samac){pen.add('nuoc',`M${f1(cx-70)} ${f1(cy+30)}q20 -22 50 -8t10 30q-26 18 -50 6t-10 -28Z`);text(L,cx-46,cy+76,11,'Ao',{c:INK2})}
  else{pen.add('nuoc',`M${f1(cx-70)} ${f1(cy+26)}q20 -20 46 -6t8 26q-24 16 -46 6t-8 -26Z`);for(let q=0;q<6;q++)palm(pen,cx-90+R()*80,cy+10+R()*50,12+R()*5)}
  /* nhà: theo cụm dọc đường, mỗi nhà một mảnh vườn */
  const n=Math.max(18,Math.min(110,Math.round(dan/6)));
  for(let k=0;k<n;k++){const p=nhanh[k%nh];const t=1+Math.floor(R()*(p.length-2));const a=p[t],b=p[t+1];const u=R();const x=a[0]+(b[0]-a[0])*u+(R()-0.5)*44,y=a[1]+(b[1]-a[1])*u+(R()-0.5)*34;
    if(Math.hypot(x-cx,y-cy)<46)continue;const w=9+R()*6,h=7+R()*4;
    if(dt.samac){pen.add('dat',rectD(x,y,w,h));pen.add('cham',`M${f1(x+1)} ${f1(y+h/2)}h${f1(w-2)}`)}
    else{pen.add('nha',rectD(x,y,w,h));let d='';for(let xx=x+1.6;xx<x+w;xx+=2)d+=`M${f1(xx)} ${f1(y+0.5)}v${f1(h-1)}`;pen.add('ngoi',d);pen.add('loi',rectD(x-5,y-5,w+10,h+12))}
    tam.o.push([x+w/2,y+h/2]);
    if(!dt.samac&&R()<0.35)bamboo(pen,x+w+8+R()*6,y+h+4,R);if(R()<0.25)tree(pen,x-6,y-4,4,R)}
  /* chùa đầu làng, giếng */
  const cp=nhanh[0][4];pen.add('khuon',rectD(cp[0]-18,cp[1]-14,36,28));hall(pen,cp[0]-11,cp[1]-7,22,12);text(L,cp[0],cp[1]+26,11,dt.samac?'Miếu':'Chùa',{});
  pen.add('net',`M${f1(cx+50)} ${f1(cy+40)}a5 5 0 1 0 0.1 0`);
  return {pen,L,R,tam,s:12,box,dt,pick:(k,sd)=>{const t=tam[k]&&tam[k].length?tam[k]:tam.o;return t[hs(sd||'x')%t.length]}}}

/* ---------- dấu nhà mình, cơ sở, nơi làm ---------- */
function dau(V,L,list){(list||[]).forEach((d,i)=>{const map={nha:'o',co:'cho',lam:d.noi||'o'};let [x,y]=V.pick(map[d.k]||'o',d.id||d.ten||String(i));x+=((i%3)-1)*6;
  L.push(`<g transform="translate(${f1(x)},${f1(y)})"><path d="M0 0l-7 -15a8 8 0 1 1 14 0Z" fill="${RED}" stroke="#5e1a0e" stroke-width="1"/><circle cy="-19" r="3.2" fill="${PAPER}"/></g>`);
  text(L,x,y-28,12,d.ten,{c:RED,b:1})})}

/* ---------- ráp lại ---------- */
function svg(st,o){o=o||{};if(!o.cung)o.cung=st.p==='thien_kinh'?'Hoàng cung':'Vương cung';const V=st.t>=2?veThanh(st,o):st.t===1?veTran(st,o):veLang(st,o);
  const L=[];L.push(nen(V.R));L.push(ve(V.pen));L.push(...V.L);
  la(L,W-70,90);
  const loai=st.t>=3?'Kinh thành':st.t===2?'Thành':st.t===1?'Trấn':'Làng';
  L.push(`<g><rect x="34" y="34" width="${Math.max(220,st.n.length*16+120)}" height="62" fill="${PAPER}" stroke="${INK}" stroke-width="1.4"/><rect x="38" y="38" width="${Math.max(220,st.n.length*16+120)-8}" height="54" fill="none" stroke="${INK2}" stroke-width="0.6"/></g>`);
  text(L,52,66,22,(st.t===0?'Làng ':st.t===1&&!/Trấn/.test(st.n)?'Trấn ':'')+st.n,{a:'start',b:1,nos:1});text(L,52,86,13,loai+(o.danTxt?' · dân '+o.danTxt:''),{a:'start',c:INK2,nos:1});
  dau(V,L,o.dau);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${L.join('')}</svg>`}

window.BN_WTHANH={svg,diaThe,W,H};

/* ---------- phần trong game ---------- */
window.ENGX=window.ENGX||[];
window.ENGX.push(X=>{
  const S=()=>X.S;const WD=()=>window.D.WORLD;
  /* nơi ở của nhà, cơ sở, nơi làm của người nhà, ở nơi id */
  function dauNha(id){const s=S();const st=WD().stById[id];if(!st||!s)return [];const out=[];
    const home=s.loc&&WD().stFor?WD().stFor(s.loc.p,s.loc.t,s.loc.v):null;
    if(home&&home.id===id)out.push({k:'nha',ten:'Nhà mình',id:'nha'});
    const hhP=h=>{const H0=s.hh&&s.hh[h];return H0&&H0.far&&H0.p?H0.p:s.loc.p};
    (s.biz||[]).forEach(b=>{const p=hhP(b.own);const stB=p===s.loc.p?home:WD().thanhOf(p);if(stB&&stB.id===id){const B=window.D.BIZ&&window.D.BIZ[b.type];out.push({k:'co',ten:B?(B.n||B.lv&&B.lv[b.lv]&&B.lv[b.lv][0])||'Cơ sở':'Cơ sở',id:b.id})}});
    X.alive().filter(c=>X.inClan(c)&&!c.dead).forEach(c=>{const p=X.EC.whereP(c);if(!p||p!==st.p)return;if(!(st.t>=2||(home&&home.id===id)))return;
      /* quan có ghế: ghế huyện, ải, cảng ở một trấn của khu, ghế cao hơn ở thành chính (cùng cách tính với bản đồ thế giới) */
      if(c.job==='quan'&&c.seat&&window.D.seatWhere){const w=window.D.seatWhere(c.seat);if(!w||w.p!==st.p)return;const W=WD();const huyen=/huyen|huyện|ai|ải|cang|cảng/i.test(String(w.unit||c.seat));
        const tr=(W.stOf[st.p]||[]).filter(s=>s.t===1);const dung=huyen&&tr.length?tr[W.hash(String(c.seat))%tr.length]:W.thanhOf(st.p);if(!dung||dung.id!==id)return;
        out.push({k:'lam',noi:st.t>=3?'bo':'nhamon',ten:X.nameOf(c),id:c.id});return}
      if(c.job==='quan_ngu'&&c.away&&(WD().thanhOf(st.p)||{}).id!==id)return;
      const noi=c.job==='quan'?(st.t>=3?'bo':'nhamon'):c.job==='quan_ngu'?'doanh':['buon','tieunhi','hangrong','chu'].includes(c.job)?'cho':c.job==='y'?'cho':c.job==='day'||c.job==='thaydo'?'vanmieu':null;
      if(noi)out.push({k:'lam',noi,ten:X.nameOf(c),id:c.id})});
    return out}
  function mo(id){const st=WD().stById[id];if(!st)return;let n=null;try{n=window.BN_WSO&&window.BN_WSO.noi(id)}catch(e){}
    const b=window.BN_WTIN?window.BN_WTIN.biet(st.p):{dan:1};const danTxt=n?(b.dan>=2?window.BN_WTIN.lamTron(n.dan,b.dan).toLocaleString('vi-VN'):window.BN_WTIN.uoc(n.dan)):'';
    const html=svg(st,{dan:n?n.dan:0,danTxt,dau:dauNha(id)});
    let m=document.getElementById('wthanh');if(m)m.remove();m=document.createElement('div');m.id='wthanh';m.className='wthanh';
    m.innerHTML=`<div class="wthanh-in"><button class="wthanh-x" aria-label="Đóng">×</button><div class="wthanh-svg">${html}</div><p class="wthanh-ghi">Dấu đỏ: nhà mình, cơ sở làm ăn, nơi người nhà làm việc. Lăn chuột để phóng to.</p></div>`;
    document.body.appendChild(m);const close=()=>{m.remove();document.removeEventListener('keydown',kd)};const kd=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',kd);
    m.querySelector('.wthanh-x').onclick=close;m.onclick=e=>{if(e.target===m)close()};
    const box=m.querySelector('.wthanh-svg'),sv=box.querySelector('svg');let z=1,tx=0,ty=0;const ap=()=>{sv.style.transform=`translate(${tx}px,${ty}px) scale(${z})`};sv.style.transformOrigin='0 0';
    box.addEventListener('wheel',e=>{e.preventDefault();const r=box.getBoundingClientRect();const mx=e.clientX-r.left,my=e.clientY-r.top;const nz=Math.max(1,Math.min(5,z*(e.deltaY<0?1.2:1/1.2)));tx=mx-(mx-tx)*nz/z;ty=my-(my-ty)*nz/z;z=nz;if(z===1){tx=0;ty=0}ap()},{passive:false});
    let dr=null;box.addEventListener('pointerdown',e=>{dr=[e.clientX-tx,e.clientY-ty];box.setPointerCapture(e.pointerId)});box.addEventListener('pointermove',e=>{if(!dr||z===1)return;tx=e.clientX-dr[0];ty=e.clientY-dr[1];ap()});box.addEventListener('pointerup',()=>dr=null)}
  window.BN_WTHANH.mo=mo;window.BN_WTHANH.dauNha=dauNha;X.fn.wthanhMo=mo;
});
})();
