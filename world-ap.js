/* Bách Niên Thế Gia · d.1.5.94 · ÁP THẾ GIỚI MỚI vào dữ liệu game (chủ dự án 5/12, CLAUDE.md mục 10 ý 43).
   Nạp ngay sau data-world.js (sau data-map48.js, trước mọi ev-*.js):
   - tọa độ khu theo bản đồ mới (PROV.wx, wy là dặm; PROV.x, y giữ khung 900 rộng cho chỗ cũ còn đọc),
   - diện tích khu (dt) theo đất thật, đường đi (D.ROADS, D.ADJ) theo địa hình mới,
   - hàm tra cứu: chủ đất, sinh cảnh tại một điểm, nơi ở (thành, trấn, làng) từng khu, điểm đặc biệt, giáp ranh cho chiến sự. */
(function(){
const D=window.D,WD=D.WORLD,P=D.PROV;if(!WD)return;
const SC=900/WD.W;
/* giải mã RLE */
function unrle(s,w,dec){const rows=s.split('|');const out=new Int16Array(w*rows.length);rows.forEach((r,j)=>{let i=0,k=0;while(k<r.length){const ch=r[k++];let n='';while(k<r.length&&r.charCodeAt(k)>=48&&r.charCodeAt(k)<=57)n+=r[k++];const v=dec(ch);for(let c=0;c<(n?+n:1);c++)out[j*w+(i++)]=v}});return out}
let OWN=null,BIO=null;
const own=()=>OWN||(OWN=unrle(WD.own,WD.cx,ch=>{if(ch==='~')return -1;const c=ch.charCodeAt(0);return c>=192?c-192+52:c>=97?c-97+26:c-65}));
const bio=()=>BIO||(BIO=unrle(WD.bio,WD.bw,ch=>ch.charCodeAt(0)-97));
WD.ownerAt=(x,y)=>{const i=Math.floor(x/WD.cell),j=Math.floor(y/WD.cell);if(i<0||j<0||i>=WD.cx||j>=WD.cy)return null;const v=own()[j*WD.cx+i];return v<0?null:WD.ids[v]};
WD.bioAt=(x,y)=>{const c=WD.cell*2,i=Math.floor(x/c),j=Math.floor(y/c);if(i<0||j<0||i>=WD.bw||j>=WD.bh)return 'bien';return WD.bioN[bio()[j*WD.bw+i]]};
WD.BIOTEN={bien:'biển',ho:'hồ',song:'sông lớn',tuyet:'núi tuyết',da:'núi đá',samac:'sa mạc',bansamac:'bán hoang mạc',ocdao:'ốc đảo',thao:'thảo nguyên',doithao:'đồi cỏ',rungtaiga:'rừng lá kim',dongbang:'đồng bằng',doi:'đồi',rung:'rừng',dam:'đầm lầy',rungram:'rừng rậm',thunglung:'thung lũng',caonguyen:'cao nguyên',dao:'đảo',cat:'bãi cát'};
/* khu: tọa độ, diện tích */
for(const p of WD.ids){const k=WD.khu[p],A=P[p];if(!A)continue;A.wx=k[0];A.wy=k[1];A.ox=A.x;A.oy=A.y;A.x=Math.round(k[0]*SC);A.y=Math.round(k[1]*SC);A.dt0=A.dt;A.dt=k[2];A.dien=k[3];A.vung=k[4]}
/* đường */
const pts=s=>s.split(' ').map(q=>q.split(',').map(Number));
D.ROADS=WD.roads.map(r=>[r[0],r[1],r[2],r[3]]);WD.roadPts={};WD.roads.forEach(r=>{WD.roadPts[r[0]+'|'+r[1]]=r[4]});
WD.road=(a,b)=>{const s=WD.roadPts[a+'|'+b];if(s)return pts(s);const t=WD.roadPts[b+'|'+a];return t?pts(t).reverse():[[P[a].wx,P[a].wy],[P[b].wx,P[b].wy]]};
D.ADJ={};D.ROADS.forEach(([a,b,d,s])=>{(D.ADJ[a]=D.ADJ[a]||[]).push([b,d,s]);(D.ADJ[b]=D.ADJ[b]||[]).push([a,d,s])});
WD.pts=pts;
/* nơi ở */
WD.stById={};WD.stOf={};WD.st.forEach(s=>{WD.stById[s.id]=s;(WD.stOf[s.p]=WD.stOf[s.p]||[]).push(s)});
WD.poiOf={};WD.poi.forEach(q=>{(WD.poiOf[q.p]=WD.poiOf[q.p]||[]).push(q)});
WD.thanhOf=p=>(WD.stOf[p]||[]).find(s=>s.t>=2);
const hs=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
WD.hash=hs;
/* nơi ở hợp loại t (0 làng, 1 trấn, 2 thành) ở khu p; tên v trùng thì lấy đúng nơi ấy */
WD.stFor=(p,t,v)=>{const L=WD.stOf[p]||[];const want=t>=2?L.filter(s=>s.t>=2):L.filter(s=>s.t===t);const C=want.length?want:L;if(!C.length)return null;return C.find(s=>s.n===v)||C[hs(String(v||p))%C.length]};
/* giáp ranh cho chiến sự (thay lưới vòng tròn cũ của ev-d1554a.js): chung biên trên đất, hoặc nối nhau bằng đường biển ngắn */
WD.dat=function(){const ke={};Object.keys(P).forEach(p=>ke[p]=[]);WD.giap.forEach(([a,b])=>{if(ke[a]&&ke[b]&&!ke[a].includes(b)){ke[a].push(b);ke[b].push(a)}});
  const O=5,COT=180,HANG=140,la=[],chu=[];for(let j=0;j<HANG;j++){la[j]=[];chu[j]=[];for(let i=0;i<COT;i++){const x=(i*O+O/2)/SC,y=(j*O+O/2)/SC;const o=WD.ownerAt(x,y);la[j][i]=!!o;chu[j][i]=o||WD.ids[0]}}
  return {la,chu,ke}};
})();
