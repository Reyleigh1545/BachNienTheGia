// Test lỗi dời nhà khi hai người trong nhà cùng làm quan (chủ dự án 3/12). node tools/run.js "file:///.../admin.html" tools/test-doinha.js
(()=>{const G=BNTG,ad=G._adm,T=ad.tool,S=G.S();const out=[];const ok=(c,m)=>out.push((c?'OK   ':'LOI  ')+m);
ad.closeModal();
const H=G.P(S.head);H.born=S.t-40*12;
let X=G.alive().find(p=>p.id!==H.id&&G.inClan(p)&&G.age(p)>=16&&p.hh===H.hh);
if(!X){G.mkSpouse(H,false);X=G.alive().find(p=>p.id!==H.id&&G.inClan(p)&&p.hh===H.hh&&G.age(p)>=16)}
if(!X)return 'khong dung duoc nguoi thu hai';
X.born=S.t-35*12;
const L=T.seats();const p1=S.loc.p;
const huyen=L.filter(x=>!x.mil&&(x.vac||x.moi)&&x.p===p1&&x.r>=7&&x.r<=8);
const seatsP1=L.filter(x=>!x.mil&&(x.vac||x.moi)&&x.p===p1);
const p2=Object.keys(window.D.PROV).find(p=>p!==p1&&window.D.PROV[p].nat===window.D.PROV[p1].nat&&L.some(x=>!x.mil&&(x.vac||x.moi)&&x.p===p));
const seatsP2=L.filter(x=>!x.mil&&(x.vac||x.moi)&&x.p===p2);
out.push('p1='+p1+' p2='+p2+' ghe p1='+seatsP1.length+' ghe p2='+seatsP2.length);
if(seatsP1.length<2||!seatsP2.length)return out.join('\n');
let r=T.seatForce(H,seatsP1[0].k);ok(!r,'dat gia chu vao ghe P1: '+(r||'ok'));
r=T.seatForce(X,seatsP1[1].k);ok(!r,'dat nguoi thu hai vao ghe P1: '+(r||'ok'));
// quan xa: nhà phải lên trấn hoặc thành
S.loc.t=0;S.loc.tCu=undefined;T.quanXa();ok((S.loc.t||0)>=1,'quan xa: nha o '+['lang','tran','thanh'][S.loc.t]+' sau khi giu ghe '+T.seatName(H.seat));
// gia chủ nhận ghế ở P2 rồi dời
T.seatForce(H,seatsP2[0].k);
ad.t2.doMove(p2,S.loc.t||0,false,true);
ok(S.loc.p===p2,'nha da doi toi P2');
ok(G.alive().includes(X),'X con song');
ok(X.hh===H.hh,'X van cung ho');
const wp=T.whereP(X);ok(wp===p1,'X o lai P1 (whereP='+wp+')');
ok(!!X.pst&&X.pst.p===p1,'X co pst o P1');
ok(X.seat===seatsP1[1].k,'X van giu ghe');
const kids=G.alive().filter(p=>p.away&&p.away.type==='follow'&&p.away.of===X.id).length;
out.push('nguoi theo X: '+kids);
// quan xa khi gia chủ ở P2
S.loc.tCu=undefined;T.quanXa();
ok((S.loc.t||0)>=1,'sau khi dời, nha o '+['lang','tran','thanh'][S.loc.t||0]+' (ghế P2)');
// thôi chức: trở lại cũ
T.leave(H);G.setJob&&0;T.quanXa();
out.push('sau khi thoi chuc: nha o '+['lang','tran','thanh'][S.loc.t||0]+' tCu='+S.loc.tCu);
return out.join('\n')})()
