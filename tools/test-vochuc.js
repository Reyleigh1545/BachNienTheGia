// TEST CHỨC DANH QUAN VÕ (d.1.5.89): node tools/run.js "file:///D:/BachNienTheGia/git-repo/admin.html" tools/test-vochuc.js
(async()=>{const G=BNTG,ad=G._adm,out=[],sl=ms=>new Promise(r=>setTimeout(r,ms));ad.closeModal();await sl(80);const S=()=>G.S();
const h=S().people.find(p=>p.id===S().head);h.job='quan_ngu';h.away={type:'army',p:S().loc.p};
for(const [lv,m] of [[0,0],[0,15],[1,30],[2,60],[2,100],[3,130],[3,200],[3,250],[4,300],[4,450],[5,550],[5,700],[5,820],[6,900],[6,1300],[7,1500],[7,2300],[7,3100]]){h.lv=lv;h.merit=m;out.push(`cấp ${lv} công ${m}: ${G.kc.chucVo(h)}`)}
h.lv=3;h.merit=125;h.flags.voChuc=null;G._adm.qtNam&&0;ad.openSheet(h.id);await sl(30);const t=document.body.textContent||'';out.push('hồ sơ: '+(t.match(/Thí bách hộ[^·]{0,40}/)||['KHÔNG THẤY'])[0]);ad.closeModal();
for(let m=0;m<24;m++){h.merit+=5;h.suc=90;ad.advance();let g=0;while(S().queue.length||ad.modalOpen()){if(g++>30)break;if(!ad.modalOpen())ad.nextPopup();const b=document.querySelector('#modal .choices button, #modal button[data-ok]');if(b)b.click();else ad.closeModal();await sl(1)}}
out.push('hạng '+G.kc.hang(h)+' đầu cấp '+G.kc.dauCap(h)+' · '+G.kc.quanVo(h)+' · lòng quân '+h.flags.qtam);out.push('nhật ký: '+S().log.filter(x=>/được thăng/.test(x.m)).slice(0,4).map(x=>x.m).join(' | '));return out.join('\n')})()
