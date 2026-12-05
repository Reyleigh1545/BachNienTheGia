/* Bách Niên Thế Gia · d.1.5.94 · DỰNG THẾ GIỚI MỚI từ tools/world-geo.js.
   node tools/world-gen.js            → data-world.js + map/world.webp, map/world-s.webp (ảnh địa hình), scratch preview
   Lưới mịn 1 dặm (bờ biển, độ cao chi tiết) để vẽ ảnh; lưới thô 5 dặm cho logic (lãnh thổ, đường, nơi ở). */
const fs=require('fs'),path=require('path');
const sharp=require(path.join(__dirname,'..','node_modules','sharp'));
const GEO=require('./world-geo.js');
const ROOT=path.join(__dirname,'..');
const {W,H,CELL}=GEO;const CX=W/CELL,CY=Math.ceil(H/CELL);
const OUTIMG=path.join(ROOT,'map');if(!fs.existsSync(OUTIMG))fs.mkdirSync(OUTIMG);
const t0=Date.now();const lg=(...a)=>console.log(((Date.now()-t0)/1000).toFixed(1)+'s',...a);
/* ---------- noise ---------- */
function hs(i,j,s){let h=Math.imul(i,374761393)^Math.imul(j,668265263)^Math.imul(s,982451653);h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return (h>>>0)/4294967296}
function vn(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=hs(xi,yi,s),b=hs(xi+1,yi,s),c=hs(xi,yi+1,s),d=hs(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function fbm(x,y,s,o){let t=0,a=0.5,f=1,n=0;for(let i=0;i<(o||5);i++){t+=a*vn(x*f,y*f,s+i*31);n+=a;a*=0.5;f*=2.03}return t/n}
function ridged(x,y,s,o){let t=0,a=0.5,f=1,n=0;for(let i=0;i<(o||4);i++){const r=1-Math.abs(vn(x*f,y*f,s+i*41)*2-1);t+=a*r*r;n+=a;a*=0.5;f*=2.1}return t/n}
let seed=94;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
/* ---------- hình học ---------- */
const U=p=>[p[0]*W,p[1]*H];
function pip(x,y,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function dseg(px,py,ax,ay,bx,by){const vx=bx-ax,vy=by-ay;let t=((px-ax)*vx+(py-ay)*vy)/((vx*vx+vy*vy)||1);t=clamp(t,0,1);const dx=ax+t*vx-px,dy=ay+t*vy-py;return [Math.sqrt(dx*dx+dy*dy),t]}
/* uốn đường gấp khúc cho tự nhiên: chia nhỏ rồi lệch theo noise */
function meander(pts,step,amp,s){const out=[];for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1];const L=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.round(L/step));const nx=-(by-ay)/L,ny=(bx-ax)/L;for(let k=0;k<n;k++){const t=k/n;const x=ax+(bx-ax)*t,y=ay+(by-ay)*t;const o=(fbm(x/90,y/90,s,3)-0.5)*2*amp*(i===0&&k===0?0:1);out.push([x+nx*o,y+ny*o])}}out.push(pts[pts.length-1]);return out}
const MAIN=GEO.MAIN.map(U);
const ISL=GEO.ISL.map(o=>({...o,x:o.u*W,y:o.v*H,A:o.a*W,B:o.b*H}));
const RANGES=GEO.RANGES.map((r,i)=>({...r,P:meander(r.pts.map(U),60,40,300+i),Wd:r.w*W*0.62}));
const HILLS=GEO.HILLS.map(h=>({x:h[0]*W,y:h[1]*H,r:h[2]*W,h:h[3]}));
const LAKES=GEO.LAKES.map(l=>({...l,x:l.u*W,y:l.v*H,R:l.r*W}));
const RIVERS=GEO.RIVERS.map((r,i)=>({...r,P:meander(r.pts.map(U),18,14,500+i)}));
/* ranh vùng: đường sống Côn Lôn theo v */
const KL=GEO.RANGES.find(r=>r.n==='Côn Lôn Đại Mạch').pts;
function ridgeU(v){if(v<=KL[0][1])return KL[0][0];for(let i=0;i<KL.length-1;i++){const a=KL[i],b=KL[i+1];if(v>=a[1]&&v<=b[1]){const t=(v-a[1])/(b[1]-a[1]);return a[0]+(b[0]-a[0])*t}}return KL[KL.length-1][0]}
/* ---------- 1. mặt nạ đất ở lưới mịn 1 dặm ---------- */
const FW=W,FH=H,FN=FW*FH;
const land=new Uint8Array(FN); /* 0 biển, 1 đất, 2 hồ */
const islandOf=new Int8Array(FN).fill(-1);
for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){
  const dx=(fbm(x/140,y/140,11,5)-0.5)*90+(fbm(x/48,y/48,15,3)-0.5)*44+(fbm(x/16,y/16,12,3)-0.5)*20,dy=(fbm(x/140,y/140,13,5)-0.5)*90+(fbm(x/48,y/48,16,3)-0.5)*44+(fbm(x/16,y/16,14,3)-0.5)*20;
  let px=clamp(x+dx,0.5,W-0.5),py=clamp(y+dy,0.5,H-0.5);if(x<8)px=x+0.5;if(y<8&&x<0.7*W)py=y+0.5;
  let L=pip(px,py,MAIN)?1:0;
  if(!L)for(let k=0;k<ISL.length;k++){const o=ISL[k];const qx=x+dx*0.8-o.x,qy=y+dy*0.8-o.y;if(Math.abs(qx)>o.A*1.6+40||Math.abs(qy)>o.B*1.6+40)continue;const c=Math.cos(o.r),s=Math.sin(o.r);const rx=(qx*c+qy*s)/o.A,ry=(-qx*s+qy*c)/o.B;const ang=Math.atan2(ry,rx);const th=1+o.g*(fbm(Math.cos(ang)*2+k*7,Math.sin(ang)*2,70+k,4)-0.5)*1.6+o.g*(fbm(Math.cos(ang)*6+k*3,Math.sin(ang)*6,170+k,3)-0.5)*1.1;if(rx*rx+ry*ry<th*th){L=1;islandOf[y*FW+x]=k;break}}
  if(L)for(const l of LAKES){const qx=x-l.x,qy=y-l.y;if(Math.abs(qx)>l.R*1.6||Math.abs(qy)>l.R*1.6)continue;const ang=Math.atan2(qy,qx);const rr=l.R*(1+0.35*(fbm(Math.cos(ang)*1.5+l.x,Math.sin(ang)*1.5,90,3)-0.5)*2);if(qx*qx+qy*qy<rr*rr){L=2;break}}
  land[y*FW+x]=L}
lg('mask');
/* ---------- 2. trường thô 5 dặm: độ cao gốc, độ ẩm, vùng ---------- */
const CN=CX*CY;
const ce=new Float32Array(CN),cm=new Float32Array(CN),creg=new Uint8Array(CN),criv=new Float32Array(CN).fill(1e9),crivW=new Float32Array(CN);
const REGN=['trung','tay','bac','nam','dong','cao'];/* cao = cao nguyên tây nam (thuộc Thiên Nam) */
for(let j=0;j<CY;j++)for(let i=0;i<CX;i++){const x=(i+0.5)*CELL,y=(j+0.5)*CELL,u=x/W,v=y/H;const k=j*CX+i;
  const fx=Math.min(FW-1,Math.floor(x)),fy=Math.min(FH-1,Math.floor(y));const isl=islandOf[fy*FW+fx];
  const wu=u+(fbm(u*7,v*7,18,4)-0.5)*0.07,wv=v+(fbm(u*7+5,v*7,19,4)-0.5)*0.07;const nz=(fbm(u*9,v*9,21,4)-0.5)*0.05;const ru=ridgeU(wv)+(fbm(v*12,1,22,3)-0.5)*0.02;
  const RB=GEO.RB;let rg;if(isl>=0||(wu>RB.dongU&&wv>RB.dongV0&&wv<RB.dongV1))rg=4;else if(u<ru)rg=1;else if(wv>RB.caoV&&wu<RB.caoU+(fbm(v*9,3,29,3)-0.5)*0.03)rg=5;else if(wv<RB.bac)rg=2;else if(wv>RB.nam)rg=3;else rg=0;
  creg[k]=rg;
  let e;switch(rg){case 1:e=0.3+0.08*fbm(u*6,v*6,23,4);break;case 5:e=0.5+0.12*fbm(u*7,v*7,24,4);break;case 2:e=0.2+0.14*fbm(u*7,v*7,25,4)+0.08*clamp((0.62-u)/0.3,0,1);break;
    case 3:e=0.28+0.22*ridged(u*10,v*10,26,4);break;case 4:e=0.08+0.12*fbm(u*12,v*12,27,4);break;default:e=0.04+0.3*clamp((0.665-u)/0.33,0,1)+0.08*fbm(u*8,v*8,28,4)}
  ce[k]=e;}
lg("base");
{for(let r=0;r<26;r++){const t2=new Float32Array(ce);for(let j=1;j<CY-1;j++)for(let i=1;i<CX-1;i++){const k=j*CX+i;ce[k]=(t2[k]*2+t2[k-1]+t2[k+1]+t2[k-CX]+t2[k+CX])/6}}}
for(let j=0;j<CY;j++)for(let i=0;i<CX;i++){const x=(i+0.5)*CELL,y=(j+0.5)*CELL,u=x/W,v=y/H;const k=j*CX+i;const rg=creg[k];let e=ce[k];let rmax=0,rsum=0;
  for(const r of RANGES){let dm=1e9;for(let s=0;s<r.P.length-1;s++){const a=r.P[s],b=r.P[s+1];if(Math.abs(x-a[0])>r.Wd*3+200&&Math.abs(x-b[0])>r.Wd*3+200)continue;const [d]=dseg(x,y,a[0],a[1],b[0],b[1]);if(d<dm)dm=d}if(dm<r.Wd*3){const q=dm/r.Wd;const c=r.h*0.92*Math.exp(-q*q*1.3)*(0.5+0.55*ridged(u*14,v*14,29,4));rsum+=c;if(c>rmax)rmax=c}}e+=rmax+0.25*(rsum-rmax);
  for(const h of HILLS){const d=Math.hypot(x-h.x,y-h.y);if(d<h.r*2.5){const q=d/h.r;e+=h.h*0.6*Math.exp(-q*q)*(0.6+0.6*fbm(u*18,v*18,30,3))}}
  for(const r of RIVERS){for(let s=0;s<r.P.length-1;s++){const a=r.P[s],b=r.P[s+1];if(Math.abs(x-a[0])>80&&Math.abs(x-b[0])>80)continue;const [d,t]=dseg(x,y,a[0],a[1],b[0],b[1]);if(d<criv[k]){criv[k]=d;crivW[k]=r.w*(0.35+0.65*((s+t)/(r.P.length-1)))*(r.kho?0.7:1)}}}
  if(criv[k]<70)e*=1-0.45*Math.exp(-((criv[k]/38)**2));
  ce[k]=clamp(e,0,1.15);
  let m=[0.66,0.1,0.34,0.85,0.8,0.32][rg]+(fbm(u*8,v*8,31,4)-0.5)*0.22;if(criv[k]<60)m+=0.35*Math.exp(-((criv[k]/30)**2));cm[k]=clamp(m,0,1)}
lg('coarse');
/* biển ở lưới thô, khoảng cách tới bờ (dặm) */
const csea=new Uint8Array(CN),clake=new Uint8Array(CN);
for(let j=0;j<CY;j++)for(let i=0;i<CX;i++){let s=0,l=0,n=0;for(let b=0;b<CELL;b+=2)for(let a=0;a<CELL;a+=2){const fx=i*CELL+a,fy=j*CELL+b;if(fy>=FH)continue;const L=land[fy*FW+fx];n++;if(L===0)s++;else if(L===2)l++}const k=j*CX+i;if(s*2>n)csea[k]=1;else if(l*2>n)clake[k]=1}
function distT(src){/* khoảng cách (ô) tới ô src=1, chamfer */const d=new Float32Array(CN).fill(1e9);for(let k=0;k<CN;k++)if(src[k])d[k]=0;const S2=1.4142;
  for(let j=0;j<CY;j++)for(let i=0;i<CX;i++){const k=j*CX+i;let v=d[k];if(i>0)v=Math.min(v,d[k-1]+1);if(j>0){v=Math.min(v,d[k-CX]+1);if(i>0)v=Math.min(v,d[k-CX-1]+S2);if(i<CX-1)v=Math.min(v,d[k-CX+1]+S2)}d[k]=v}
  for(let j=CY-1;j>=0;j--)for(let i=CX-1;i>=0;i--){const k=j*CX+i;let v=d[k];if(i<CX-1)v=Math.min(v,d[k+1]+1);if(j<CY-1){v=Math.min(v,d[k+CX]+1);if(i<CX-1)v=Math.min(v,d[k+CX+1]+S2);if(i>0)v=Math.min(v,d[k+CX-1]+S2)}d[k]=v}
  for(let k=0;k<CN;k++)d[k]*=CELL;return d}
const dSea=distT(csea);const notSea=new Uint8Array(CN);for(let k=0;k<CN;k++)notSea[k]=csea[k]?0:1;const dLand=distT(notSea);
/* đồng bằng ven biển: thấp dần ra biển; Thiên Nam có dải đồng bằng hẹp giáp biển */
for(let k=0;k<CN;k++){if(csea[k])continue;const d=dSea[k];const span=creg[k]===3?45:creg[k]===0?90:60;if(d<span)ce[k]*=0.35+0.65*Math.pow(d/span,0.8);if(d<40&&creg[k]!==1)cm[k]=Math.min(1,cm[k]+0.12)}
lg('dist');
/* ---------- 3. sinh cảnh từng ô thô ---------- */
const BIO=['bien','ho','song','tuyet','da','samac','bansamac','ocdao','thao','rungtaiga','dongbang','doi','rung','dam','rungram','thunglung','caonguyen','dao','cat','doithao'];
const BI={};BIO.forEach((b,i)=>BI[b]=i);
const cbio=new Uint8Array(CN);
const isMarsh=(x,y)=>[['thanh_trach',0.44,0.605,0.045],['vu_trach',0.415,0.91,0.04],['trieu_trach',0.69,0.71,0.03],['delta',0.655,0.535,0.02]].some(z=>Math.hypot(x/W-z[1],(y/H-z[2])*0.56)<z[3]*(0.8+0.5*fbm(x/60,y/60,33,3)));
for(let j=0;j<CY;j++)for(let i=0;i<CX;i++){const k=j*CX+i;const x=(i+0.5)*CELL,y=(j+0.5)*CELL,u=x/W,v=y/H;const e=ce[k],m=cm[k],rg=creg[k];let b;
  if(csea[k])b='bien';else if(clake[k])b='ho';else if(criv[k]<crivW[k]*0.5+1.5&&crivW[k]>=4.5)b='song';
  else if((e>1.06&&rg!==3)||(e>0.86&&(rg===5||v+(fbm(u*9,v*9,17,3)-0.5)*0.06<0.1)))b='tuyet';else if(e>0.7)b=rg===3&&e<0.8?'rung':'da';
  else switch(rg){
    case 1:{const near=LAKES.filter(l=>l.oc).some(l=>Math.hypot(x-l.x,y-l.y)<l.R+28)||(criv[k]<14);if(near)b='ocdao';else{const f=fbm(u*10,v*10,34,4)+0.12*clamp((u-ridgeU(v)+0.08)/0.05,0,1)+0.1*clamp((0.2-v)/0.06,0,1)+0.08*clamp((e-0.38)/0.08,0,1);b=f>0.62?'bansamac':'samac'}break}
    case 2:{const f=fbm(u*9,v*9,35,4)+clamp((u-0.6)*4,0,0.3)+0.3*Math.exp(-((Math.hypot(u-0.33,(v-0.175)*0.56)/0.05)**2));b=f>0.72?'rungtaiga':e>0.44?'doithao':'thao';break}
    case 3:{if(isMarsh(x,y))b='dam';else if(e<0.2&&(dSea[k]<45||criv[k]<30))b='dongbang';else if(e<0.32&&criv[k]<40)b='thunglung';else b='rungram';break}
    case 4:{if(dSea[k]<6)b='cat';else if(e>0.32||fbm(u*14,v*14,36,3)>0.6)b='rungram';else b='dao';break}
    case 5:{b=e>0.55?'caonguyen':fbm(u*10,v*10,37,3)>0.55?'rung':'caonguyen';break}
    default:{if(isMarsh(x,y))b='dam';else if(e>0.38)b=fbm(u*12,v*12,38,3)>0.5?'rung':'doi';else if(e>0.26)b=fbm(u*12,v*12,39,3)>0.58?'rung':'doi';else b=fbm(u*16,v*16,40,3)>0.73?'rung':'dongbang'}}
  cbio[k]=BI[b]}
lg('biome');
/* ---------- 4. lãnh thổ khu: Dijkstra nhiều nguồn, núi đắt, biển rất đắt ---------- */
const KIDS=Object.keys(GEO.KHU);const kidx={};KIDS.forEach((p,i)=>kidx[p]=i);
const seedCell={};
for(const p of KIDS){let [u,v]=GEO.KHU[p];let i=Math.floor(u*W/CELL),j=Math.floor(v*H/CELL);let k=j*CX+i;if(csea[k]||clake[k]){let best=null,bd=1e9;for(let b=-12;b<=12;b++)for(let a=-12;a<=12;a++){const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=CX||jj>=CY)continue;const kk=jj*CX+ii;if(csea[kk]||clake[kk])continue;const d=a*a+b*b;if(d<bd){bd=d;best=kk}}console.log('! dời hạt',p,'ra đất',Math.sqrt(bd)*CELL,'dặm');k=best}seedCell[p]=k}
function heap(){let C=new Float64Array(1<<16),K=new Int32Array(1<<16),n=0;const grow=()=>{const c2=new Float64Array(C.length*2),k2=new Int32Array(K.length*2);c2.set(C);k2.set(K);C=c2;K=k2};return{push(k,c){if(n>=C.length)grow();let i=n++;while(i>0){const p=(i-1)>>1;if(C[p]<=c)break;C[i]=C[p];K[i]=K[p];i=p}C[i]=c;K[i]=k},pop(){const c0=C[0],k0=K[0];n--;if(n>0){const c=C[n],k=K[n];let i=0;for(;;){let m=-1,mc=c;const L=2*i+1,R=L+1;if(L<n&&C[L]<mc){m=L;mc=C[L]}if(R<n&&C[R]<mc){m=R;mc=C[R]}if(m<0)break;C[i]=C[m];K[i]=K[m];i=m}C[i]=c;K[i]=k}return [c0,k0]},get n(){return n}}}
const stepCost=k=>{if(csea[k])return 9;if(clake[k])return 4;const e=ce[k];return 1+9*Math.max(0,e-0.42)+(cbio[k]===BI.song?1.2:0)+(cbio[k]===BI.dam?0.6:0)};
const own=new Int16Array(CN).fill(-1);{const dist=new Float64Array(CN).fill(1e9);const h=heap();for(const p of KIDS){const k=seedCell[p];dist[k]=0;own[k]=kidx[p];h.push(k,0)}
  /* khu lớn ở vùng thưa (sa mạc, thảo nguyên) lan rộng hơn: nhân chi phí */
  const ksc=KIDS.map(p=>{const r=creg[seedCell[p]];return r===1?0.7:r===2?0.8:r===5?0.85:1});
  while(h.n){const [c,k]=h.pop();if(c>dist[k])continue;const i=k%CX,j=(k/CX)|0;for(const [a,b,f] of [[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]]){const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=CX||jj>=CY)continue;const kk=jj*CX+ii;const nc=c+stepCost(kk)*f*ksc[own[k]];if(nc<dist[kk]){dist[kk]=nc;own[kk]=own[k];h.push(kk,nc)}}}}
/* đất mới mang chủ; biển không chủ */
const cown=new Int16Array(CN);for(let k=0;k<CN;k++)cown[k]=csea[k]?-1:own[k];
/* diện tích khu (đất + hồ), đơn vị dặm vuông */
const area=KIDS.map(()=>0);for(let k=0;k<CN;k++)if(cown[k]>=0)area[cown[k]]+=CELL*CELL;
lg('territory');
/* giáp ranh: chung cạnh ô đất từ 3 ô (15 dặm biên) */
const pairN={};for(let j=0;j<CY;j++)for(let i=0;i<CX;i++){const k=j*CX+i;const a=cown[k];if(a<0)continue;for(const kk of [i+1<CX?k+1:-1,j+1<CY?k+CX:-1]){if(kk<0)continue;const b=cown[kk];if(b<0||b===a)continue;const key=a<b?a+'|'+b:b+'|'+a;pairN[key]=(pairN[key]||0)+1}}
const giap=Object.entries(pairN).filter(([,n])=>n>=3).map(([k])=>k.split('|').map(x=>KIDS[+x]));
/* ---------- 5. đường bộ, đường biển: A* trên lưới thô ---------- */
const OLD=require('./world-oldroads.json');
const roadUse=new Uint8Array(CN);
function astar(s,g,sea){const dist=new Float64Array(CN).fill(1e9),prev=new Int32Array(CN).fill(-1);const h=heap();dist[s]=0;const gi=g%CX,gj=(g/CX)|0;h.push(s,0);
  const cost=k=>{if(sea){if(csea[k])return 1;if(clake[k])return 50;return 4+6*Math.max(0,ce[k]-0.3)}if(csea[k])return 1e9;if(clake[k])return 25;const b=cbio[k];let c=1+14*Math.max(0,ce[k]-0.38)**1.3+(b===BI.song?3:0)+(b===BI.dam?2.2:0)+(b===BI.rungram?0.8:0)+(b===BI.samac?0.4:0)+(b===BI.tuyet?6:0);if(roadUse[k])c*=0.55;return c};
  while(h.n){const [c,k]=h.pop();if(k===g)break;const i=k%CX,j=(k/CX)|0;const dk=dist[k];if(c>dk+Math.hypot(i-gi,j-gj)*0.55+1e-3)continue;for(const [a,b,f] of [[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]]){const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=CX||jj>=CY)continue;const kk=jj*CX+ii;const nc=dk+cost(kk)*f;if(nc<dist[kk]){dist[kk]=nc;prev[kk]=k;h.push(kk,nc+Math.hypot(ii-gi,jj-gj)*0.55)}}}
  if(prev[g]<0&&g!==s)return null;const out=[];let k=g;while(k>=0){out.push(k);if(k===s)break;k=prev[k]}return out.reverse()}
function dp(pts,eps){if(pts.length<3)return pts;let md=0,mi=0;const a=pts[0],b=pts[pts.length-1];for(let i=1;i<pts.length-1;i++){const [d]=dseg(pts[i][0],pts[i][1],a[0],a[1],b[0],b[1]);if(d>md){md=d;mi=i}}if(md<eps)return [a,b];return dp(pts.slice(0,mi+1),eps).slice(0,-1).concat(dp(pts.slice(mi),eps))}
function chaikin(p,n){for(let r=0;r<n;r++){const q=[p[0]];for(let i=0;i<p.length-1;i++){const [ax,ay]=p[i],[bx,by]=p[i+1];q.push([ax*0.75+bx*0.25,ay*0.75+by*0.25],[ax*0.25+bx*0.75,ay*0.25+by*0.75])}q.push(p[p.length-1]);p=q}return p}
const plen=p=>{let s=0;for(let i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s};
const cxy=k=>[(k%CX+0.5)*CELL,(((k/CX)|0)+0.5)*CELL];
/* mạng đường mới: mọi cặp khu giáp đất có hạt cách nhau dưới 760 dặm, cộng đường biển cũ; giữ số dặm cũ để so */
const seedD=(a,b)=>Math.hypot(GEO.KHU[a][0]*W-GEO.KHU[b][0]*W,GEO.KHU[a][1]*H-GEO.KHU[b][1]*H);
const RL=[];const seen=new Set();const kk2=(a,b)=>a<b?a+"|"+b:b+"|"+a;
for(const [a,b] of giap){if(seedD(a,b)>760)continue;seen.add(kk2(a,b));const o=OLD.find(z=>kk2(z[0],z[1])===kk2(a,b));RL.push([a,b,o?o[2]:0,0])}
for(const [x,y] of (GEO.SEAL||[])){if(seen.has(kk2(x,y)))continue;seen.add(kk2(x,y));RL.push([x,y,0,1])}
for(const o of OLD){if(!o[3])continue;if(seen.has(kk2(o[0],o[1])))continue;seen.add(kk2(o[0],o[1]));RL.push(o)}
const roads=[];const ord=RL.map((r,i)=>[r,i]).sort((A,B)=>{const d=r=>Math.hypot(GEO.KHU[r[0]][0]*W-GEO.KHU[r[1]][0]*W,GEO.KHU[r[0]][1]*H-GEO.KHU[r[1]][1]*H);return d(A[0])-d(B[0])});
for(const [r,i] of ord){const [a,b,dam,sea]=r;const P=astar(seedCell[a],seedCell[b],!!sea);if(!P){console.log('! không có đường',a,b);continue}if(!sea)P.forEach(k=>roadUse[k]=1);let pts=dp(P.map(cxy),sea?9:4);pts=chaikin(pts,2);const L=plen(pts);roads[i]=[a,b,Math.round(L*1.08),sea?1:0,pts,dam,P]}
lg('roads');
/* đường biển nối khu như giáp ranh (eo biển) để chiến sự còn đi được */
const giapSet=new Set(giap.map(([a,b])=>a<b?a+'|'+b:b+'|'+a));
roads.forEach(r=>{if(r&&r[3]){const k=r[0]<r[1]?r[0]+'|'+r[1]:r[1]+'|'+r[0];if(!giapSet.has(k)){giapSet.add(k);giap.push([r[0],r[1],'b'])}}});
/* ---------- 6. biên khu dạng đường mượt ---------- */
function borderLines(){const seg={};const add=(a,b,x1,y1,x2,y2)=>{const key=a<b?a+'|'+b:b+'|'+a;(seg[key]=seg[key]||[]).push([x1,y1,x2,y2])};
  for(let j=0;j<CY;j++)for(let i=0;i<CX;i++){const k=j*CX+i;const a=cown[k];if(a<0)continue;if(i+1<CX){const b=cown[k+1];if(b>=0&&b!==a)add(a,b,(i+1)*CELL,j*CELL,(i+1)*CELL,(j+1)*CELL)}if(j+1<CY){const b=cown[k+CX];if(b>=0&&b!==a)add(a,b,i*CELL,(j+1)*CELL,(i+1)*CELL,(j+1)*CELL)}}
  const out=[];for(const key in seg){const S=seg[key];const adj={};const pk=(x,y)=>x+','+y;S.forEach((s,i)=>{(adj[pk(s[0],s[1])]=adj[pk(s[0],s[1])]||[]).push(i);(adj[pk(s[2],s[3])]=adj[pk(s[2],s[3])]||[]).push(i)});const used=new Uint8Array(S.length);
    const walk=st=>{const line=[];let [x,y]=[S[st][0],S[st][1]];/* lùi về đầu chuỗi */let cur=st;used[cur]=1;let fw=[[S[st][0],S[st][1]],[S[st][2],S[st][3]]];
      for(const dir of [1,0]){let [px,py]=dir?[S[st][2],S[st][3]]:[S[st][0],S[st][1]];for(;;){const nx=(adj[pk(px,py)]||[]).find(i=>!used[i]);if(nx==null)break;used[nx]=1;const s=S[nx];const q=(s[0]===px&&s[1]===py)?[s[2],s[3]]:[s[0],s[1]];if(dir)fw.push(q);else fw.unshift(q);[px,py]=q}}return fw};
    for(let i=0;i<S.length;i++)if(!used[i]){let p=walk(i);if(p.length<2)continue;p=chaikin(dp(p,2.5),2);const [a,b]=key.split('|').map(x=>KIDS[+x]);out.push([a,b,p])}}
  return out}
const KB=borderLines();lg('borders',KB.length);
/* ---------- 7. nơi ở: thành, trấn, làng ---------- */
const OLDK=require('./world-oldkhu.json');/* id → {n,nat,k,dh,dt} */
const SY={chung:'An Bình Phú Thịnh Hưng Long Phúc Lạc Khánh Đức Hòa Thái Ninh Tân Vĩnh Định Thuận Gia Quảng Xuân Hà Văn Nghĩa Minh Đông Tây Nam Bắc Trung Thượng Hạ Kim Ngọc Bảo Thanh Trường Đại Tiểu'.split(' '),
 tay:'Sa Mạc Tuyền Hồ Lục Kim Hỏa Phong Trì Đà Nguyệt Lạc Thạch Ốc Dương Nhạn Cát Hoàng'.split(' '),bac:'Mã Thảo Lang Bạch Ưng Hàn Tuyết Nguyên Kỵ Lĩnh Phong Hắc Cương Sóc Hồ'.split(' '),
 trung:'Giang Hà Điền Thủy Châu Hoa Tô Lương Mỹ Sơn Đình Phố Kiều Tang Mai Liễu'.split(' '),nam:'Lâm Sơn Khê Cốc Động Chướng Trúc Quế Đằng Mộc Lĩnh Tùng Lan Vân'.split(' '),dong:'Hải Đảo Loan Châu Tân Ba Trầm Hương Lam Ngư Bích Sa'.split(' ')};
SY.cao=SY.nam.concat(['Tuyết','Thảo','Lĩnh']);
const usedN=new Set(Object.values(OLDK).map(o=>o.n));
function tenMoi(rg){for(let t=0;t<400;t++){const A=rnd()<0.55?SY[rg]:SY.chung,B=rnd()<0.6?SY[rg]:SY.chung;const n=A[Math.floor(rnd()*A.length)]+' '+B[Math.floor(rnd()*B.length)].toLowerCase();const a=n.split(' ');if(a[0].toLowerCase()===a[1])continue;if(!usedN.has(n)){usedN.add(n);return n}}return 'Vô danh '+usedN.size}
const HAB={dongbang:1,song:0.9,thunglung:0.8,doi:0.55,dao:0.7,cat:0.5,thao:0.4,ocdao:1,rung:0.3,rungram:0.25,rungtaiga:0.25,dam:0.2,caonguyen:0.3,doithao:0.35,bansamac:0.1,samac:0.02,da:0.05,tuyet:0,ho:0,bien:0};
const RGKEY=['trung','tay','bac','nam','dong','cao'];
const ST=[];const byKhu={};KIDS.forEach(p=>byKhu[p]=[]);
const tooClose=(x,y,d)=>ST.some(s=>Math.hypot(s.x-x,s.y-y)<d);
const onRoad=k=>roadUse[k]===1;
for(const p of KIDS){const ki=kidx[p];const O=OLDK[p];const sk=seedCell[p];const [sx,sy]=cxy(sk);const rg=RGKEY[creg[sk]];
  const kinh=O.k==='kinh';const thanh={id:'t_'+p,n:O.n,t:kinh?3:2,p,x:Math.round(sx),y:Math.round(sy),s:kinh?0.15:O.k==='phu'||O.k==='cang'?0.08:0.055,rg};ST.push(thanh);byKhu[p].push(thanh);
  /* ứng viên trong khu */
  const cand=[];for(let k=0;k<CN;k++){if(cown[k]!==ki)continue;const b=BIO[cbio[k]];let h=HAB[b]||0;if(h<=0.01)continue;if(criv[k]<20)h+=0.35;if(dSea[k]<15&&b!=='cat')h+=0.25;if(onRoad(k))h+=0.5;h*=0.7+0.6*rnd();cand.push([h,k])}
  cand.sort((a,b)=>b[0]-a[0]);const habA=cand.reduce((a,c)=>a+c[0],0)*CELL*CELL;
  const nTran=clamp(Math.round(habA/16000),1,4),nLang=clamp(Math.round(habA/6000),4,12);
  let tr=0;for(const [h,k] of cand){if(tr>=nTran)break;if(!onRoad(k)&&criv[k]>12&&dSea[k]>10&&rnd()<0.7)continue;const [x,y]=cxy(k);if(tooClose(x,y,48))continue;const s={id:'r_'+p+'_'+tr,n:tenMoi(rg),t:1,p,x:Math.round(x+(rnd()-0.5)*3),y:Math.round(y+(rnd()-0.5)*3),s:+(0.012+rnd()*0.012).toFixed(4),rg};ST.push(s);byKhu[p].push(s);tr++}
  let la=0;for(const [h,k] of cand){if(la>=nLang)break;const [x,y]=cxy(k);if(tooClose(x,y,20))continue;const s={id:'l_'+p+'_'+la,n:tenMoi(rg),t:0,p,x:Math.round(x+(rnd()-0.5)*4),y:Math.round(y+(rnd()-0.5)*4),s:+(0.0025+rnd()*0.003).toFixed(4),rg};ST.push(s);byKhu[p].push(s);la++}}
/* cảng, bến, ven sông */
for(const s of ST){const k=Math.floor(s.y/CELL)*CX+Math.floor(s.x/CELL);s.bien=dSea[k]<=12?1:0;s.song=criv[k]<16?1:0;s.e=+ce[k].toFixed(2);s.b=BIO[cbio[k]]}
lg('settlements',ST.length,ST.filter(s=>s.t===1).length+' trấn',ST.filter(s=>s.t===0).length+' làng');
/* ---------- 8. điểm đặc biệt: ải, bến đò, danh sơn, mỏ, doanh trại, chỗ hiểm ---------- */
const POI=[];const pid=()=>'q'+POI.length;
roads.forEach(r=>{if(!r||r[3])return;const P=r[6];let best=-1,be=0.5;P.forEach(k=>{if(ce[k]>be){be=ce[k];best=k}});if(best>=0){const [x,y]=cxy(best);if(!POI.some(q=>q.k==='ai'&&Math.hypot(q.x-x,q.y-y)<60)){const rn=RANGES.map(R=>{let dm=1e9;for(let s=0;s<R.P.length-1;s++){const [d]=dseg(x,y,R.P[s][0],R.P[s][1],R.P[s+1][0],R.P[s+1][1]);if(d<dm)dm=d}return [dm,R.n]}).sort((a,b)=>a[0]-b[0])[0];POI.push({id:pid(),k:'ai',n:(rn[0]<160?rn[1].split(' ')[0]+' ':'')+tenMoi('chung').split(' ')[0]+' quan',p:KIDS[cown[best]],x:Math.round(x),y:Math.round(y),r:[r[0],r[1]]})}}
  let last=-99;P.forEach((k,ix)=>{if(cbio[k]===BI.song&&ix-last>6){last=ix;const [x,y]=cxy(k);if(!POI.some(q=>q.k==='ben'&&Math.hypot(q.x-x,q.y-y)<40))POI.push({id:pid(),k:'ben',n:'Bến '+tenMoi('trung').split(' ')[0],p:KIDS[cown[k]]||r[0],x:Math.round(x),y:Math.round(y),r:[r[0],r[1]],cau:crivW[k]<6?1:0})}})});
RANGES.forEach(R=>{let best=-1,be=0;for(let k=0;k<CN;k++){if(cown[k]<0)continue;const [x,y]=cxy(k);let dm=1e9;for(let s=0;s<R.P.length-1;s++){const [d]=dseg(x,y,R.P[s][0],R.P[s][1],R.P[s+1][0],R.P[s+1][1]);if(d<dm)dm=d}if(dm<R.Wd*0.6&&ce[k]>be){be=ce[k];best=k}}if(best>=0){const [x,y]=cxy(best);POI.push({id:pid(),k:'son',n:R.n,p:KIDS[cown[best]],x:Math.round(x),y:Math.round(y),h:+be.toFixed(2)})}});
/* mỏ theo địa hình */
const MO=[['sat','Mỏ sắt',k=>ce[k]>0.45&&ce[k]<0.65&&creg[k]!==4,7],['dong','Mỏ đồng',k=>ce[k]>0.4&&ce[k]<0.6&&(creg[k]===3||creg[k]===5),4],['muoi','Ruộng muối',k=>!csea[k]&&dSea[k]<8&&creg[k]!==2,6],['muoi','Hồ muối',k=>creg[k]===1&&cbio[k]===BI.samac&&rnd()<0.02,3],['vang','Mỏ vàng',k=>creg[k]===1&&ce[k]>0.4,3],['ngoc','Mỏ ngọc',k=>(creg[k]===1||creg[k]===5)&&ce[k]>0.5&&ce[k]<0.75,2],['ngua','Bãi ngựa',k=>cbio[k]===BI.thao,6],['go','Rừng gỗ quý',k=>cbio[k]===BI.rungram||cbio[k]===BI.rungtaiga,5],['tram','Rừng trầm',k=>creg[k]===4&&cbio[k]===BI.rungram,2]];
for(const [loai,ten,ok,n] of MO){let c=0,tries=0;while(c<n&&tries<60000){tries++;const k=Math.floor(rnd()*CN);if(cown[k]<0||!ok(k))continue;const [x,y]=cxy(k);if(POI.some(q=>Math.hypot(q.x-x,q.y-y)<70))continue;POI.push({id:pid(),k:'mo',m:loai,n:ten+' '+tenMoi(RGKEY[creg[k]]).split(' ')[0],p:KIDS[cown[k]],x:Math.round(x),y:Math.round(y)});c++}}
/* chỗ hiểm cho sào huyệt, chỗ núi cho môn phái: mỗi khu 3 */
const HIDE={};KIDS.forEach((p,ki)=>{const L=[];for(let k=0;k<CN;k++){if(cown[k]!==ki)continue;const b=BIO[cbio[k]];let sc=0;if(b==='doithao'||b==='da'||b==='rung'||b==='rungram'||b==='doi'||b==='rungtaiga'||b==='dam'||b==='bansamac'||b==='caonguyen')sc=ce[k]+rnd()*0.3;if(sc>0)L.push([sc,k])}L.sort((a,b)=>b[0]-a[0]);const out=[];for(const [,k] of L){const [x,y]=cxy(k);if(out.some(o=>Math.hypot(o[0]-x,o[1]-y)<35))continue;if(ST.some(s=>s.p===p&&Math.hypot(s.x-x,s.y-y)<18))continue;out.push([Math.round(x),Math.round(y),BIO[cbio[k]]]);if(out.length>=4)break}if(!out.length){const s=byKhu[p][0];out.push([s.x+20,s.y-14,'doi'])}HIDE[p]=out});
lg('poi',POI.length);
/* ---------- 9. dt mới theo diện tích, giữ tổng như cũ ---------- */
const oldSum=KIDS.reduce((a,p)=>a+OLDK[p].dt,0),newSum=area.reduce((a,b)=>a+b,0);
/* dt = trung bình nhân của dt cũ và diện tích mới quy về cùng tổng: đất thật quyết định, không đảo lộn cân bằng cũ */const DT={};KIDS.forEach((p,i)=>DT[p]=Math.max(5,Math.round(Math.sqrt(OLDK[p].dt*area[i]/newSum*oldSum))));
/* ---------- 10. ghi data-world.js ---------- */
const R1=a=>Math.round(a);
const flat=p=>p.map(q=>R1(q[0])+','+R1(q[1])).join(' ');
function rle(arr,w,h,map){const rows=[];for(let j=0;j<h;j++){let s='',cur=null,n=0;for(let i=0;i<w;i++){const v=map(arr[j*w+i]);if(v===cur)n++;else{if(cur!==null)s+=cur+(n>1?n:'');cur=v;n=1}}s+=cur+(n>1?n:'');rows.push(s)}return rows.join('|')}
const ownCh=v=>v<0?'~':String.fromCharCode(v<26?65+v:v<52?97+v-26:192+v-52);
/* sinh cảnh lưới 10 dặm (gộp 2×2 lấy ô trên trái) */
const BW=Math.floor(CX/2),BH=Math.floor(CY/2);const b10=new Uint8Array(BW*BH);for(let j=0;j<BH;j++)for(let i=0;i<BW;i++)b10[j*BW+i]=cbio[(j*2)*CX+i*2];
const riverOut=RIVERS.map(r=>[r.n,r.w,r.kho?1:0,flat(dp(r.P,2))]);
const rangeOut=RANGES.map(r=>{const p=r.P,m=p[Math.floor(p.length/2)],a=p[Math.max(0,Math.floor(p.length/2)-2)],b=p[Math.min(p.length-1,Math.floor(p.length/2)+2)];return [r.n,R1(m[0]),R1(m[1]),+Math.atan2(b[1]-a[1],b[0]-a[0]).toFixed(2)]});
const lakeOut=LAKES.map(l=>[l.n,R1(l.x),R1(l.y),R1(l.R),l.oc?1:0]);
const regLab=GEO.REGLAB.map(([n,u,v])=>[n,R1(u*W),R1(v*H)]);const _rl0=[['Tây Mạc',0.13,0.36],['Bắc Nguyên',0.47,0.16],['Trung Châu',0.5,0.4],['Thiên Nam',0.47,0.8],['Đông Hải',0.86,0.6]].map(([n,u,v])=>[n,R1(u*W),R1(v*H)]);
const khuOut={};KIDS.forEach((p,i)=>{const [x,y]=cxy(seedCell[p]);khuOut[p]=[R1(x),R1(y),DT[p],R1(area[i]),RGKEY[creg[seedCell[p]]]]});
const js=`/* Bách Niên Thế Gia · d.1.5.94 · THẾ GIỚI MỚI (sinh bởi tools/world-gen.js từ tools/world-geo.js; ĐỪNG SỬA TAY).
   Đơn vị: dặm. Thế giới ${W}×${H} dặm. own: chủ đất từng ô ${CELL} dặm (RLE, ~ = biển); bio: sinh cảnh ô ${CELL*2} dặm.
   khu: [x,y,dt,diện tích dặm vuông,vùng]; st: nơi ở {id,n,t(0 làng,1 trấn,2 thành,3 kinh),p,x,y,s(phần dân khu),bien,song,e,b}; poi: ải, bến, danh sơn, mỏ. */
(function(){const D=window.D;D.WORLD=${JSON.stringify({W,H,cell:CELL,cx:CX,cy:CY,ids:KIDS,bioN:BIO,bw:BW,bh:BH,
  khu:khuOut,giap,kb:KB.map(([a,b,p])=>[a,b,flat(p)]),roads:roads.filter(Boolean).map(r=>[r[0],r[1],r[2],r[3],flat(r[4])]),riv:riverOut,ranges:rangeOut,lakes:lakeOut,regions:regLab,
  st:ST.map(s=>{const o={...s};delete o.rg;return o}),poi:POI,hide:HIDE,own:rle(cown,CX,CY,ownCh),bio:rle(b10,BW,BH,v=>String.fromCharCode(97+v))})};})();
`;
fs.writeFileSync(path.join(ROOT,'data-world.js'),js);lg('data-world.js',(js.length/1024).toFixed(0)+'KB');
/* so khoảng cách đường cũ mới */
{const rs=roads.filter(Boolean);const ratio=rs.filter(r=>r[5]>0).map(r=>r[2]/r[5]);ratio.sort((a,b)=>a-b);console.log('tỉ lệ dặm mới/cũ: trung vị',ratio[ratio.length>>1].toFixed(2),'min',ratio[0].toFixed(2),'max',ratio[ratio.length-1].toFixed(2));
 console.log('giáp ranh',giap.length,'(cũ dựa trên vòng tròn)');console.log('dt mới (cũ→mới):',KIDS.map(p=>p+' '+OLDK[p].dt+'→'+DT[p]).join(', '))}
/* ---------- 11. VẼ MỰC TRÊN GIẤY (chủ dự án 5/12: "bản đồ vẽ mực như ngày xưa") 1 px = 1 dặm ---------- */
const INK=require('./world-ink.js');
INK({W,H,CELL,CX,CY,FW,FH,land,ce,cbio,BIO,BI,criv,crivW,csea,clake,creg,RIVERS,LAKES,RANGES,ST,POI,KB,roads,OLDK,fbm,vn,hs,rnd,clamp,sharp,OUTIMG,path,preview:process.argv[2],lg,flat,regLab,rangeOut,lakeOut});
