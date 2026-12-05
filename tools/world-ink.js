/* d.1.5.94 · Vẽ bản đồ thế giới kiểu MỰC NÂU TRÊN GIẤY DA CŨ, theo bản mẫu chủ dự án đưa ngày 5/12
   (map/Gemini_Generated_Image_9jg5ic9jg5ic9jg5.png): giấy ố rách mép, một màu mực, biển cùng màu giấy chỉ có nét sóng,
   bờ biển nét đậm có vòng gợn, núi vẽ tay có sườn bóng gạch nét, núi cao nhất loang mực đen, cồn cát và cọ ốc đảo, búi cỏ thảo nguyên.
   Gọi từ world-gen.js. Ghi map/world.webp (1 px = 1 dặm, có kênh trong suốt ở mép rách) và map/world-s.webp (0,4).
   Ảnh nền KHÔNG có chữ và ký hiệu: game tự vẽ chữ, thành, đường lên trên theo mức phóng. Ảnh xem thử (đối số 2) có thêm chữ để duyệt. */
module.exports=async function(C){
const {W,H,CELL,CX,CY,FW,FH,land,ce,cbio,BIO,creg,RIVERS,LAKES,ST,POI,KB,roads,OLDK,fbm,vn,clamp,sharp,OUTIMG,path,lg}=C;
let sd=11;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
const FN=FW*FH,f1=n=>(Math.round(n*10)/10).toString();
const sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
/* khoảng cách tới đất (cho biển, hồ) */
function dist(src){const d=new Float32Array(FN).fill(1e9);for(let k=0;k<FN;k++)if(src(k))d[k]=0;const S2=1.4142;
  for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const k=y*FW+x;let v=d[k];if(x>0)v=Math.min(v,d[k-1]+1);if(y>0){v=Math.min(v,d[k-FW]+1);if(x>0)v=Math.min(v,d[k-FW-1]+S2);if(x<FW-1)v=Math.min(v,d[k-FW+1]+S2)}d[k]=v}
  for(let y=FH-1;y>=0;y--)for(let x=FW-1;x>=0;x--){const k=y*FW+x;let v=d[k];if(x<FW-1)v=Math.min(v,d[k+1]+1);if(y<FH-1){v=Math.min(v,d[k+FW]+1);if(x<FW-1)v=Math.min(v,d[k+FW+1]+S2);if(x>0)v=Math.min(v,d[k+FW-1]+S2)}d[k]=v}return d}
const dW=dist(k=>land[k]===1);
lg('ink dist');
/* độ cao nội suy song tuyến từ lưới 5 dặm; sinh cảnh theo ô */
const eAt=(x,y)=>{const fx=clamp(x/CELL-0.5,0,CX-1.001),fy=clamp(y/CELL-0.5,0,CY-1.001);const i=Math.floor(fx),j=Math.floor(fy),a=fx-i,b=fy-j;const k=j*CX+i;
  return ce[k]*(1-a)*(1-b)+ce[k+1]*a*(1-b)+ce[k+CX]*(1-a)*b+ce[k+CX+1]*a*b};
const bAt=(x,y)=>{const i=clamp(Math.floor(x/CELL),0,CX-1),j=clamp(Math.floor(y/CELL),0,CY-1);return BIO[cbio[j*CX+i]]};
const isLand=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y);return xi>=0&&yi>=0&&xi<FW&&yi<FH&&land[yi*FW+xi]===1};
/* mép rách: khoảng cách vào trong mép để giấy còn */
const tside=(along,side)=>{let t=12+fbm(along/90,side*13.7,61,4)*30+Math.pow(fbm(along/22,side*7.1,62,3),3)*26;const notch=fbm(along/300,side*3.3,63,2);if(notch>0.66)t+=(notch-0.66)*260;return t};
const tear=(x,y)=>Math.min(x-tside(y,1),FW-1-x-tside(y,2),y-tside(x,3),FH-1-y-tside(x,4));
/* ---- 1. GIẤY ---- */
const img=Buffer.alloc(FN*4);
const INK=[42,28,18];
for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const k=y*FW+x;const o=k*4;
  const tt=tear(x,y);if(tt<0){img[o+3]=0;continue}
  /* màu giấy: nền, vết ố lớn, sợi giấy */
  const big=fbm(x/520,y/520,71,4),mid=fbm(x/130,y/130,72,4),fine=vn(x/1.3,y/1.3,73)-0.5,fib=fbm(x/9,y/60,74,2)-0.5;
  let r=232,g=214,b=170;const st=sm(0.55,0.82,big)*0.5+sm(0.62,0.86,mid)*0.3;r-=st*34;g-=st*50;b-=st*66;
  r+=fine*7+fib*6;g+=fine*7+fib*6;b+=fine*6+fib*5;
  /* cháy mép */
  const bw=50+fbm(x/200,y/200,64,3)*110;const burn=Math.pow(1-sm(0,bw,tt),1.6);const edge=tt<3?1:0;r=r*(1-burn*0.55)-edge*60;g=g*(1-burn*0.62)-edge*60;b=b*(1-burn*0.7)-edge*50;
  const L=land[k];
  if(L!==1){const d=dW[k];const lake=L===2;
    /* bóng xám sát bờ, nét bờ, vòng gợn */
    const sh=lake?0:(1-sm(1.5,9,d))*0.22*(0.6+fbm(x/40,y/40,77,2));
    let a=sh;r=r*(1-a)+70*a;g=g*(1-a)+62*a;b=b*(1-a)+55*a;
    const rings=lake?[[4.2,0.45]]:[[7.5,0.5],[13.5,0.32],[21,0.16]];
    for(const [rr,al] of rings){const q=Math.abs(d-rr-(fbm(x/60,y/60,78+rr,2)-0.5)*2.2);if(q<0.9){const aa=(0.9-q)/0.9*al;r=r*(1-aa)+INK[0]*aa;g=g*(1-aa)+INK[1]*aa;b=b*(1-aa)+INK[2]*aa}}
    const cw=lake?1.6:2.6;if(d<cw+1){const aa=clamp((cw+1-d)/1.2,0,1)*0.95;r=r*(1-aa)+INK[0]*aa;g=g*(1-aa)+INK[1]*aa;b=b*(1-aa)+INK[2]*aa}}
  img[o]=clamp(r,0,255);img[o+1]=clamp(g,0,255);img[o+2]=clamp(b,0,255);img[o+3]=tt<1.2?Math.round(255*tt/1.2):255}
lg('ink paper');
/* ---- 2. NÉT VẼ ---- */
const ink='#2a1c12',ink2='#3d2b1d',paper='#e2cc9c';
const flat=[],gl=[];/* flat: vẽ trước (sóng, cỏ, sông); gl: [y, svg] vẽ theo thứ tự từ trên xuống */
/* lưới băm để rải không chồng */
function Grid(c){const m=new Map();return{c,near(x,y,r){const out=[];const i0=Math.floor((x-r)/c),i1=Math.floor((x+r)/c),j0=Math.floor((y-r)/c),j1=Math.floor((y+r)/c);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const L=m.get(i+','+j);if(L)out.push(...L)}return out},add(o){const key=Math.floor(o.x/c)+','+Math.floor(o.y/c);if(!m.has(key))m.set(key,[]);m.get(key).push(o)}}}
const jit=(a)=>(rnd()-0.5)*a;
const P=(a)=>a.map(p=>f1(p[0])+' '+f1(p[1])).join(' L');
/* núi: sườn trái sáng, đường sống, sườn phải gạch nét; núi rất cao thì sườn bóng đặc mực */
function mountain(x,y,w,h,dark){const L=x-w/2,R=x+w/2,px=x+jit(w*0.2),py=y-h;const N=7;
  const lf=[],rt=[];for(let i=0;i<=N;i++){const s=i/N;let xx=L+(px-L)*s,yy=y-h*Math.pow(s,1.3);if(i>0&&i<N){xx+=jit(w*0.035);yy+=jit(h*0.05)}lf.push([xx,yy])}
  const sh=rnd()<0.5?0.4+rnd()*0.25:-1;
  for(let i=0;i<=N;i++){const s=i/N;let xx=px+(R-px)*s,yy=y-h*Math.pow(1-s,1.15);if(sh>0){const q=Math.exp(-Math.pow((s-sh)/0.12,2));yy-=q*h*0.1}if(i>0&&i<N){xx+=jit(w*0.03);yy+=jit(h*0.04)}rt.push([xx,yy])}
  const rg=[[px,py]];for(let k=1;k<=4;k++){const s=k/4;rg.push([px+w*0.11*s+jit(w*0.035),py+h*0.86*s])}
  const lerp=(A,s)=>{const seg=(A.length-1)*Math.min(0.999,s),i=Math.floor(seg),u=seg-i;return [A[i][0]+(A[i+1][0]-A[i][0])*u,A[i][1]+(A[i+1][1]-A[i][1])*u]};
  let s=`<path d="M${P(lf)} L${P(rt.slice(1))} Z" fill="${paper}" fill-opacity="0.93"/>`;
  const shadeP=`M${P(rg)} L${P([[rt[N][0]-w*0.02,y],...rt.slice().reverse()])} Z`;
  s+=`<path d="${shadeP}" fill="${dark?'#1d140c':'#9c8058'}" fill-opacity="${dark?0.88:0.22}"/>`;
  const n=Math.max(4,Math.round(h/(dark?5.5:3.1)));let hd='';
  for(let i=1;i<n;i++){const q=i/n;const a=lerp(rg,q),b=lerp(rt,Math.min(1,q*1.02+0.05));const fr=dark?0.9:0.38+rnd()*0.5;const ex=a[0]+(b[0]-a[0])*fr,ey=a[1]+(b[1]-a[1])*fr;const cx=(a[0]+ex)/2,cy=(a[1]+ey)/2+h*0.03;hd+=`M${f1(a[0]+0.6)} ${f1(a[1]+0.5)} Q${f1(cx)} ${f1(cy)} ${f1(ex)} ${f1(ey)}`}
  s+=`<path d="${hd}" stroke="${dark?'#d8c29a':ink2}" stroke-width="${dark?0.6:0.8}" stroke-opacity="${dark?0.42:0.85}" fill="none" stroke-linecap="round"/>`;
  let lh='';const nl=1+Math.floor(h/14);for(let i=0;i<nl;i++){const a=lerp(lf,0.35+0.55*rnd());lh+=`M${f1(a[0]+3)} ${f1(a[1]+2)} q${f1(w*0.04)} ${f1(h*0.05)} ${f1(w*0.07)} ${f1(h*0.14)}`}
  s+=`<path d="${lh}" stroke="${ink2}" stroke-width="0.7" stroke-opacity="0.55" fill="none"/>`;
  s+=`<path d="M${P(lf)} L${P(rt.slice(1))}" stroke="${ink}" stroke-width="${f1(1.05+w/80)}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  s+=`<path d="M${P(rg)}" stroke="${ink}" stroke-width="${f1(0.8+w/160)}" fill="none" stroke-opacity="0.9" stroke-linecap="round"/>`;
  s+=`<path d="M${f1(L-w*0.12)} ${f1(y+0.5)} h${f1(w*0.1)} M${f1(R+w*0.02)} ${f1(y+0.5)} h${f1(w*0.08)}" stroke="${ink2}" stroke-width="0.7" stroke-opacity="0.6"/>`;
  gl.push([y,s])}
function mound(x,y,w){const h=w*(0.32+rnd()*0.12);let s=`<path d="M${f1(x-w/2)} ${f1(y)} Q${f1(x-w*0.1)} ${f1(y-h*1.5)} ${f1(x+w/2)} ${f1(y)}" fill="${paper}" fill-opacity="0.85" stroke="${ink2}" stroke-width="1.1"/>`;
  for(let i=0;i<3;i++){const t=0.15+i*0.18;s+=`<path d="M${f1(x+w*t)} ${f1(y-h*(0.75-t))} l${f1(w*0.06)} ${f1(h*0.5)}" stroke="${ink2}" stroke-width="0.7" fill="none"/>`}gl.push([y,s])}
function dune(x,y,w){const h=w*(0.13+rnd()*0.07);const n=2;let d=`M${f1(x-w/2)} ${f1(y)}`;let dots='';const seg=w/n;
  for(let i=0;i<n;i++){const x0=x-w/2+i*seg;const hh=h*(0.7+rnd()*0.6);d+=` Q${f1(x0+seg*0.35)} ${f1(y-hh*1.9)} ${f1(x0+seg*0.6)} ${f1(y-hh)} T${f1(x0+seg)} ${f1(y+jit(h*0.3))}`;
    for(let q=0;q<7;q++){const u=0.55+rnd()*0.4;dots+=`<circle cx="${f1(x0+seg*u)}" cy="${f1(y-hh*(1.1-u)*1.4+rnd()*hh*0.9)}" r="0.65" fill="#5a4430" fill-opacity="0.8"/>`}}
  flat.push(`<path d="${d}" stroke="#4a3522" stroke-width="1.3" fill="none" stroke-linecap="round"/>`+dots)}
function mesa(x,y,w){const h=w*0.28;let s=`<path d="M${f1(x-w/2)} ${f1(y)} L${f1(x-w*0.38)} ${f1(y-h)} L${f1(x+w*0.36)} ${f1(y-h)} L${f1(x+w/2)} ${f1(y)}" fill="${paper}" fill-opacity="0.8" stroke="${ink2}" stroke-width="1.1"/>`;
  let hh='';for(let i=0;i<7;i++){const t=-0.36+i*0.11;hh+=`M${f1(x+w*t)} ${f1(y-h+1.5)} l${f1(jit(1.5))} ${f1(h*(0.5+rnd()*0.45))}`}s+=`<path d="${hh}" stroke="${ink2}" stroke-width="0.7" fill="none"/>`;gl.push([y,s])}
function palm(x,y,s){const tx=x+s*0.25,ty=y-s*1.5;let g=`<path d="M${f1(x)} ${f1(y)} Q${f1(x+s*0.05)} ${f1(y-s*0.8)} ${f1(tx)} ${f1(ty)}" stroke="${ink}" stroke-width="1.3" fill="none"/>`;
  for(let i=0;i<6;i++){const a=-Math.PI*0.95+i*Math.PI*0.38+jit(0.2);const ex=tx+Math.cos(a)*s*0.85,ey=ty+Math.sin(a)*s*0.45+s*0.35;g+=`<path d="M${f1(tx)} ${f1(ty)} Q${f1(tx+Math.cos(a)*s*0.5)} ${f1(ty+Math.sin(a)*s*0.5-s*0.2)} ${f1(ex)} ${f1(ey)}" stroke="#2f3a1e" stroke-width="1.6" fill="none" stroke-linecap="round"/>`}
  gl.push([y,g])}
function crown(x,y,r){let d=`M${f1(x-r)} ${f1(y)}`;const k=5;for(let i=0;i<k;i++){const a0=Math.PI+i*Math.PI/k,a1=Math.PI+(i+1)*Math.PI/k;const ex=x+Math.cos(a1)*r,ey=y+Math.sin(a1)*r*0.9;d+=` A${f1(r*0.42)} ${f1(r*0.42)} 0 0 1 ${f1(ex)} ${f1(ey)}`}
  d+=` Q${f1(x)} ${f1(y+r*0.55)} ${f1(x-r)} ${f1(y)} Z`;
  return `<path d="${d}" fill="${paper}" fill-opacity="0.95" stroke="${ink2}" stroke-width="0.85"/><path d="M${f1(x+r*0.15)} ${f1(y-r*0.55)} q${f1(r*0.5)} ${f1(r*0.25)} ${f1(r*0.62)} ${f1(r*0.75)} M${f1(x-r*0.1)} ${f1(y-r*0.15)} q${f1(r*0.4)} ${f1(r*0.2)} ${f1(r*0.55)} ${f1(r*0.5)}" stroke="${ink2}" stroke-width="0.55" fill="none"/><path d="M${f1(x)} ${f1(y+r*0.35)} v${f1(r*0.45)}" stroke="${ink2}" stroke-width="0.8"/>`}
function pine(x,y,s){return `<path d="M${f1(x)} ${f1(y-s*2)} L${f1(x-s*0.38)} ${f1(y-s*1.15)} L${f1(x-s*0.18)} ${f1(y-s*1.18)} L${f1(x-s*0.58)} ${f1(y-s*0.3)} L${f1(x+s*0.58)} ${f1(y-s*0.3)} L${f1(x+s*0.18)} ${f1(y-s*1.18)} L${f1(x+s*0.38)} ${f1(y-s*1.15)} Z" fill="${paper}" fill-opacity="0.95" stroke="${ink2}" stroke-width="0.8"/><path d="M${f1(x+s*0.05)} ${f1(y-s*1.7)} L${f1(x+s*0.42)} ${f1(y-s*0.35)}" stroke="${ink2}" stroke-width="0.55"/><path d="M${f1(x)} ${f1(y-s*0.3)} v${f1(s*0.4)}" stroke="${ink2}" stroke-width="0.8"/>`}
function clump(x,y,n,s,kim){const L=[];for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*s*2.4;const xx=x+Math.cos(a)*r,yy=y+Math.sin(a)*r*0.6;if(isLand(xx,yy))L.push([xx,yy])}
  L.sort((a,b)=>a[1]-b[1]);for(const [xx,yy] of L)gl.push([yy,kim?pine(xx,yy,s*(0.85+rnd()*0.3)):crown(xx,yy,s*(0.55+rnd()*0.25))])}
function tuft(x,y){flat.push(`<path d="M${f1(x-5)} ${f1(y)} q0.8 -5 -1.6 -9 M${f1(x-1.5)} ${f1(y)} q-0.3 -6 -0.6 -11 M${f1(x+1.5)} ${f1(y)} q0.4 -6 1.2 -11 M${f1(x+5)} ${f1(y)} q-0.8 -5 2.2 -9" stroke="#3e3320" stroke-width="1.05" fill="none" stroke-linecap="round"/>`)}
function reed(x,y){flat.push(`<path d="M${f1(x-7)} ${f1(y)} h14 M${f1(x-4)} ${f1(y+3.5)} h9 M${f1(x-1)} ${f1(y)} l-1 -6 M${f1(x+2)} ${f1(y)} l1.2 -7 M${f1(x+4.5)} ${f1(y)} l2 -5" stroke="#3a3426" stroke-width="0.8" fill="none"/>`)}
function wave(x,y,s){let d='';const n=2+(rnd()<0.5?1:0);for(let i=0;i<n;i++){const ox=x+i*s*0.35+jit(s*0.2),oy=y+i*s*0.32;d+=`M${f1(ox-s)} ${f1(oy)} q${f1(s*0.5)} ${f1(-s*0.42)} ${f1(s)} 0 q${f1(s*0.5)} ${f1(s*0.42)} ${f1(s)} 0 `}
  flat.push(`<path d="${d}" stroke="${ink2}" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-opacity="0.85"/>`)}
/* 2a. núi: đặt từ cao xuống thấp, không quá dày */
{const G=Grid(60);const cand=[];
 for(let j=0;j<CY;j++)for(let i=0;i<CX;i++){const k=j*CX+i;const e=ce[k];if(e<0.6)continue;const x=(i+0.5)*CELL+jit(CELL),y=(j+0.5)*CELL+jit(CELL);if(!isLand(x,y))continue;cand.push([e+jit(0.04),x,y,e])}
 cand.sort((a,b)=>b[0]-a[0]);
 for(const [,x,y,e] of cand){const t=sm(0.6,0.95,e);const w=30+t*86+jit(12);const ok=G.near(x,y,90).every(o=>Math.hypot(o.x-x,(o.y-y)*1.6)>(o.w+w)*0.3);if(!ok)continue;
  const h=w*(0.36+t*0.3+jit(0.08));if(!isLand(x-w/2,y)||!isLand(x+w/2,y))continue;G.add({x,y,w});
  {mountain(x,y,w,h,e>0.9);if(w>48&&rnd()<0.55){const s=0.5+rnd()*0.2,sx=x+(rnd()<0.5?-1:1)*w*0.36,sy=y+w*0.07;if(isLand(sx-w*s/2,sy)&&isLand(sx+w*s/2,sy))mountain(sx,sy,w*s,h*s*0.9,e>0.92)}}}
 lg('ink núi',gl.length)}
/* 2b. đồi */
{const G=Grid(40);for(let i=0;i<9000;i++){const x=rnd()*FW,y=rnd()*FH;if(!isLand(x,y))continue;const e=eAt(x,y);const b=bAt(x,y);if(e<0.42||e>=0.6||b==='samac'||b==='bansamac')continue;const w=16+rnd()*12;if(G.near(x,y,50).some(o=>Math.hypot(o.x-x,o.y-y)<46))continue;if(rnd()<0.55){G.add({x,y});mound(x,y,w)}}}
/* 2c. sinh cảnh */
{const G=Grid(30);const tries=150000;for(let i=0;i<tries;i++){const x=rnd()*FW,y=rnd()*FH;if(!isLand(x,y))continue;const b=bAt(x,y),e=eAt(x,y);if(e>=0.6)continue;
  let sp,fn;
  if(b==='samac'){sp=80;fn=()=>dune(x,y,60+rnd()*60)}
  else if(b==='bansamac'){sp=70;fn=()=>{if(rnd()<0.35)dune(x,y,30+rnd()*20);else for(let q=0;q<4;q++)flat.push(`<circle cx="${f1(x+jit(14))}" cy="${f1(y+jit(10))}" r="0.8" fill="#5a4430"/>`)}}
  else if(b==='da'||(creg[Math.floor(y/CELL)*CX+Math.floor(x/CELL)]===1&&e>0.42)){sp=70;fn=()=>mesa(x,y,34+rnd()*26)}
  else if(b==='thao'||b==='doithao'||b==='caonguyen'){sp=b==='caonguyen'?48:44;fn=()=>tuft(x,y)}
  else if(b==='rungtaiga'){sp=52;fn=()=>clump(x,y,4+Math.floor(rnd()*5),7.5,1)}
  else if(b==='rungram'){sp=56;fn=()=>clump(x,y,5+Math.floor(rnd()*5),13)}
  else if(b==='rung'){sp=70;fn=()=>clump(x,y,3+Math.floor(rnd()*4),12)}
  else if(b==='dam'){sp=30;fn=()=>reed(x,y)}
  else if(b==='ocdao'){sp=26;fn=()=>palm(x,y,9+rnd()*4)}
  else continue;
  if(G.near(x,y,sp).some(o=>Math.hypot(o.x-x,o.y-y)<sp))continue;G.add({x,y});fn()}}
/* 2c2. đồng bằng, thung lũng, đồi, đảo: ruộng ô quanh làng trấn thành, lùm cây thưa, bờ ruộng nét mảnh (chủ dự án 5/12, Tin 28) */
/* mảng ruộng liền ô: lưới cols x rows xoay nhẹ, bờ chung, nửa số ô có luống */
const PG=Grid(30);
function patch(cx,cy,cols,rows,cw,ch){const ang=jit(0.9);const ca=Math.cos(ang),sa=Math.sin(ang);const P=(u,v)=>[cx+u*ca-v*sa,cy+u*sa+v*ca];
  const W2=cols*cw,H2=rows*ch;const pts=[P(-W2/2,-H2/2),P(W2/2,-H2/2),P(W2/2,H2/2),P(-W2/2,H2/2)];
  if(!pts.every(([x,y])=>isLand(x,y)&&eAt(x,y)<0.6&&!['samac','bansamac','tuyet','da','dam'].includes(bAt(x,y))))return false;
  const r0=Math.hypot(W2,H2)/2;if(PG.near(cx,cy,r0+40).some(o=>Math.hypot(o.x-cx,o.y-cy)<o.r+r0))return false;PG.add({x:cx,y:cy,r:r0});
  const off=[];for(let i=0;i<=cols;i++)off.push(jit(cw*0.25));let d='';
  for(let i=0;i<=cols;i++){const u=-W2/2+i*cw+(i>0&&i<cols?off[i]:0);const A=P(u,-H2/2),B=P(u,H2/2);d+=`M${f1(A[0])} ${f1(A[1])}L${f1(B[0])} ${f1(B[1])}`}
  for(let j=0;j<=rows;j++){const v=-H2/2+j*ch;const A=P(-W2/2,v),B=P(W2/2,v);d+=`M${f1(A[0])} ${f1(A[1])}L${f1(B[0])} ${f1(B[1])}`}
  let h='';for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){if(rnd()<0.5)continue;const u0=-W2/2+i*cw+(i>0?off[i]:0)+1,u1=-W2/2+(i+1)*cw+(i+1<cols?off[i+1]:0)-1;const n=2+Math.floor(rnd()*2);
    for(let k=1;k<=n;k++){const v=-H2/2+j*ch+ch*k/(n+1);const A=P(u0,v),B=P(u1,v);h+=`M${f1(A[0])} ${f1(A[1])}L${f1(B[0])} ${f1(B[1])}`}}
  flat.push(`<path d="${d}" stroke="${ink2}" stroke-width="0.5" stroke-opacity="0.55" fill="none" stroke-linecap="round"/><path d="${h}" stroke="${ink2}" stroke-width="0.32" stroke-opacity="0.38" fill="none"/>`);return true}
function plots(x,y,rr,n){for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,q=rr*(0.35+rnd()*0.65);patch(x+Math.cos(a)*q,y+Math.sin(a)*q*0.75,2+Math.floor(rnd()*3),1+Math.floor(rnd()*3),6+rnd()*4,4.5+rnd()*3)}}
for(const s of ST){const b=bAt(s.x,s.y);if(b==='samac'||b==='bansamac'||b==='tuyet')continue;const rr=s.t>=3?60:s.t===2?44:s.t===1?28:18,n=s.t>=3?14:s.t===2?9:s.t===1?5:3;plots(s.x,s.y,rr,n)}
{const G=Grid(40);for(let i=0;i<90000;i++){const x=rnd()*FW,y=rnd()*FH;if(!isLand(x,y))continue;const b=bAt(x,y),e=eAt(x,y);if(e>=0.6)continue;
  if(!(b==='dongbang'||b==='thunglung'||b==='doi'||b==='dao'||b==='cat'))continue;const sp=b==='doi'?60:75;
  if(G.near(x,y,sp).some(o=>Math.hypot(o.x-x,o.y-y)<sp))continue;G.add({x,y});const q=rnd();
  if(b==='cat'){if(q<0.5)for(let k=0;k<5;k++)flat.push(`<circle cx="${f1(x+jit(16))}" cy="${f1(y+jit(8))}" r="0.6" fill="#5a4430"/>`)}
  else if(q<0.42)clump(x,y,2+Math.floor(rnd()*3),6.5);else if(q<0.7)plots(x,y,10,1);else if(q<0.9)tuft(x,y)}}
/* cọ quanh ốc đảo */
for(const l of LAKES){if(!l.oc)continue;const n=5+Math.floor(rnd()*4);for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,r=l.R+6+rnd()*20;const x=l.x+Math.cos(a)*r,y=l.y+Math.sin(a)*r*0.7+8;if(isLand(x,y))palm(x,y,10+rnd()*5)}}
/* 2d. sóng biển */
{const G=Grid(80);for(let i=0;i<40000;i++){const x=rnd()*FW,y=rnd()*FH;const k=Math.floor(y)*FW+Math.floor(x);if(land[k]!==0||dW[k]<26||tear(x,y)<40)continue;if(G.near(x,y,140).some(o=>Math.hypot(o.x-x,(o.y-y)*1.5)<140))continue;if(rnd()<0.6){G.add({x,y});wave(x,y,15+rnd()*9)}}}
/* 2e. sông: nét mực thon dần ra cửa */
for(const r of RIVERS){const p=r.P;for(let s=0;s<p.length-1;s++){const t=(s+0.5)/(p.length-1);const w=Math.max(r.kho?1:1.5,r.w*(0.3+0.7*t)*(r.kho?0.45:0.85));
  flat.push(`<line x1="${f1(p[s][0])}" y1="${f1(p[s][1])}" x2="${f1(p[s+1][0])}" y2="${f1(p[s+1][1])}" stroke="${r.kho?'#6a5236':'#2f2116'}" stroke-width="${f1(w)}" stroke-linecap="round"${r.kho?' stroke-dasharray="5 4"':''}/>`)}}
gl.sort((a,b)=>a[0]-b[0]);
const SC=C.SC||2;const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W*SC}" height="${H*SC}" viewBox="0 0 ${W} ${H}">${flat.join('')}${gl.map(g=>g[1]).join('')}</svg>`;
lg('ink svg',(svg.length/1e6).toFixed(1)+'MB',gl.length+' nét lớn',flat.length+' nét phẳng');
const lay=await sharp(Buffer.from(svg)).png().toBuffer();
/* nét vẽ không tràn ra ngoài mép rách */
const nen=await sharp(img,{raw:{width:FW,height:FH,channels:4}}).resize(FW*SC,FH*SC,{kernel:'cubic'}).png().toBuffer();
const hi=await sharp(nen,{limitInputPixels:false}).composite([{input:lay,blend:'atop'}]).png().toBuffer();
/* ô độ phân giải cao: map/hi/<cột>_<hàng>.webp, mỗi ô TILE dặm vuông, SC điểm ảnh mỗi dặm */
const TILE=C.TILE||450;const fsx=require('fs');const dHi=path.join(OUTIMG,'hi');fsx.mkdirSync(dHi,{recursive:true});for(const q of fsx.readdirSync(dHi))fsx.unlinkSync(path.join(dHi,q));
for(let ty=0;ty*TILE<H;ty++)for(let tx=0;tx*TILE<W;tx++){const left=tx*TILE*SC,top=ty*TILE*SC,w=Math.min(TILE*SC,W*SC-left),h=Math.min(TILE*SC,H*SC-top);
  await sharp(hi,{limitInputPixels:false}).extract({left,top,width:w,height:h}).webp({quality:82,alphaQuality:85}).toFile(path.join(dHi,tx+'_'+ty+'.webp'))}
lg('ink ô cao',Math.ceil(W/TILE)+'x'+Math.ceil(H/TILE));
const full=await sharp(hi,{limitInputPixels:false}).resize(FW,FH).png().toBuffer();
await sharp(full).webp({quality:86,alphaQuality:90}).toFile(path.join(OUTIMG,'world.webp'));
await sharp(full).resize(Math.round(W*0.4)).webp({quality:84}).toFile(path.join(OUTIMG,'world-s.webp'));
lg('ink images');
if(C.preview){/* xem thử: chữ, thành, ải, đường, biên giới theo kiểu bản mẫu */
  const F='Candara, Georgia, serif';
  let ov=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">`;
  KB.forEach(([a,b,p])=>{if(OLDK[a].nat!==OLDK[b].nat)ov+=`<polyline points="${C.flat(p)}" fill="none" stroke="${ink}" stroke-width="3.4" stroke-dasharray="16 10" stroke-linecap="round" stroke-opacity="0.85"/>`});
  roads.filter(Boolean).forEach(r=>{ov+=`<polyline points="${C.flat(r[4])}" fill="none" stroke="#7a4e2c" stroke-width="${r[3]?1.6:1.5}" stroke-opacity="0.8" stroke-dasharray="${r[3]?'2 7':'7 4'}" stroke-linecap="round"/>`});
  C.regLab.forEach(([n,x,y])=>{ov+=`<text x="${x}" y="${y}" font-size="74" font-family="${F}" font-weight="bold" text-anchor="middle" fill="#20140c" stroke="#e6d2a6" stroke-width="9" stroke-opacity="0.6" paint-order="stroke">${n}</text>`});
  const gate=(x,y)=>`<g transform="translate(${x},${y})" stroke="${ink}" fill="none" stroke-width="3.2" stroke-linecap="round"><path d="M-17 -15 Q0 -21 17 -15" stroke-width="4.5"/><path d="M-13 -9 H13"/><path d="M-10 -15 V12 M10 -15 V12"/><path d="M-15 12 H-5 M5 12 H15" stroke-width="2.4"/></g>`;
  ST.forEach(s=>{if(s.t<2)return;const kn=s.t===3;const nm=OLDK[s.p]?OLDK[s.p].n:s.n;const ai=/quan$/i.test(nm);
    if(ai)ov+=gate(s.x,s.y);
    else if(kn)ov+=`<circle cx="${s.x}" cy="${s.y}" r="14" fill="#e6d2a6" stroke="${ink}" stroke-width="3.4"/><circle cx="${s.x}" cy="${s.y}" r="6.5" fill="${ink}"/>`;
    else ov+=`<circle cx="${s.x}" cy="${s.y}" r="9.5" fill="#e6d2a6" stroke="${ink}" stroke-width="3.2"/>`;
    const fs=kn?40:ai?31:29;const ly=s.y+(ai?44:kn?50:38);
    ov+=`<text x="${s.x}" y="${ly}" font-size="${fs}" font-family="${F}" ${kn?'font-weight="bold" ':''}text-anchor="middle" fill="#1d120a" stroke="#e8d6ac" stroke-width="7" stroke-opacity="0.75" paint-order="stroke">${s.n}</text>`});
  ov+='</svg>';const ovc=await sharp(Buffer.from(ov)).composite([{input:full,blend:'dest-in'}]).png().toBuffer();const pv=await sharp(full).composite([{input:ovc}]).flatten({background:'#ffffff'}).png().toBuffer();
  await sharp(pv).resize(1800).png().toFile(C.preview);await sharp(pv).webp({quality:88}).toFile(C.preview.replace('.png','-full.webp'));
  await sharp(pv).extract({left:1250,top:700,width:1300,height:800}).png().toFile(C.preview.replace('.png','-zoom.png'));
  await sharp(pv).extract({left:500,top:1150,width:1300,height:800}).png().toFile(C.preview.replace('.png','-zoom2.png'));lg('preview')}
};
