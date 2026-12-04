/* Bách Niên Thế Gia · 7.0.0-d.1.5.87 · GIANG HỒ PHẦN 2, SỰ KIỆN (logic ở engine-gh2.js).
   gh_nv: nhiệm vụ phái rõ việc, rõ nơi, rõ thưởng (bạc rút từ kho phái, công phái); hậu quả vào thế giới thật.
   lp_khai_son, lp_thu_thach, lp_nhan_tai: môn phái người chơi tự lập.
   ghd_gap, ghd_dong_hanh, ghd_thanh_than: nhân duyên giang hồ (người kia là người thật có thẻ, cưới thì theo cùng hành tẩu).
   ghc_tro, ghc_nho, ghc_co: chuyện theo chỗ ở (nhà trọ, ngủ nhờ nhà dân, ngủ ngoài trời). */
window.EVF.push(G=>{
const {R,fx,esc,chance,pick}=G;const S=()=>G.S();const N=c=>esc(c.given);const H=()=>G.gh;
const B=v=>Math.round(v*1000);const cl=(v,a,b)=>Math.max(a,Math.min(b,v));const pN=p=>(window.D.PROV[p]||{}).n||'nơi xa';
const KX=p=>S().kt&&S().kt.k?S().kt.k[p]:null;const TL=()=>window.BN_TL;
const tra=(t,v)=>`<span class="fx"><span class="${v>0?'up':'down'}">${t} ${v>0?'+':''}${v}</span></span>`;
const bacTxt=v=>`${v} bạc`;
const sects=()=>(S().wr&&S().wr.sects)||[];const scBy=id=>sects().find(x=>x.id===id)||null;
const GJ=o=>Object.assign({tags:{},k:'Môn phái',job:['hiep'],fixed:1},o);
/* thưởng nhiệm vụ: bạc từ kho phái vào túi riêng, công phái */
const thuong=(c,d,ty)=>{const sc=H().sectOf(c);const bac=Math.round(d.bac*ty);if(sc&&bac>0){sc.kho=(sc.kho||0)-B(bac);c.purse=(c.purse||0)+B(bac)}const v=H().cpAdd(c,Math.round(d.cp*ty));
  return (bac>0?tra('Túi riêng (bạc, từ kho phái)',bac):'')+tra('Công phái',v)};
const NV={phi:(c,d,sc)=>{const f=TL()&&TL().lay(d.f);return `dẹp ${f?esc(f.n):'một ổ cướp'} ở ${esc(pN(d.p))}, cầm đầu là ${f?esc(f.chu.n):'kẻ chưa rõ tên'}. Chúng cướp đường, thu tiền làng quanh núi`},
  tieu:(c,d)=>`hộ tống một đoàn thương nhân từ núi tới ${esc(pN(d.p))}; đoàn trả phái tiền tiêu`,
  ep:(c,d)=>`xuống các làng quanh núi ở ${esc(pN(d.p))} thu "lệ bảo hộ" của những nhà còn nợ phái`,
  ket:(c,d)=>{const f=TL()&&TL().lay(d.f);return `đến gặp ${f?esc(f.n):'một ổ cướp'} ở ${esc(pN(d.p))}, ép chúng chia phần cho phái`},
  tham:(c,d)=>{const x=scBy(d.sc2);return `dò thám ${x?esc(x.n):'phái đối địch'} ở ${esc(pN(d.p))}: người, kho, chỗ hiểm`}};
return [
GJ({id:'gh_nv',t:'Nhiệm vụ của phái',
 x:(c,d)=>{const sc=H().sectOf(c);if(!sc||!NV[d.k])return 'Phái không giao việc gì.';
  return `Trưởng lão ${esc(sc.n)} giao cho ${N(c)} một việc: ${NV[d.k](c,d,sc)}. Việc ${H().nguyTxt(d.nguy)}. Xong việc phái trả ${bacTxt(d.bac)} từ kho phái và ghi ${d.cp} công phái; bỏ dở thì chỉ được ít công, còn mang thương.`},
 o:(c,d)=>{const sc=H().sectOf(c);if(!sc||!NV[d.k])return [{l:'Thôi',f:()=>''}];const kho=N=>Math.round(N);
  return [{l:'Nhận việc',r:[{vo:0.8,tri:0.2,eq:0.1},kho(55+d.nguy*0.75)],
    y:cc=>{let r='';const x=KX(d.p);
      if(d.k==='phi'){const f=TL()&&TL().lay(d.f);if(f){const v=R(8,16);f.pow=cl(f.pow-v,0,100);r+=tra('Sức của '+f.n,-v)}if(x){x.trat=cl(x.trat+1,0,100);r+=tra('Trật tự '+pN(d.p),1)}r='Ổ cướp tan tác, dân quanh núi mang gà, mang gạo lên tạ phái.'+r}
      else if(d.k==='tieu'){sc.kho=(sc.kho||0)+B(d.bac);r='Đoàn hàng tới nơi đủ người đủ của, tiền tiêu vào kho phái.'+tra('Kho phái (bạc)',d.bac)}
      else if(d.k==='ep'){if(x){x.thinh=cl(x.thinh-1,0,100);r+=tra('Độ giàu '+pN(d.p),-1)}sc.kho=(sc.kho||0)+B(d.bac);r='Không nhà nào dám chậm nộp.'+tra('Kho phái (bạc)',d.bac)+r}
      else if(d.k==='ket'){const f=TL()&&TL().lay(d.f);if(f){f.rel=cl((f.rel||0)+10,-100,100);r+=tra('Quan hệ với '+f.n,10)}sc.kho=(sc.kho||0)+B(d.bac);r='Bọn chúng chịu nộp phần.'+tra('Kho phái (bạc)',d.bac)+r}
      else if(d.k==='tham'){const x2=scBy(d.sc2);if(x2){x2.pow=cl((x2.pow||50)-1,5,100);r+=tra('Sức '+x2.n,-1)}sc.pow=cl((sc.pow||50)+1,5,100);r='Mang về được sơ đồ núi và sổ người của họ.'+tra('Sức '+sc.n,1)+r}
      return r+thuong(cc,d,1)+fx(cc,{fame:R(3,8),tam:3})},
    n:cc=>'Việc không thành, về núi mang thương.'+thuong(cc,{bac:0,cp:d.cp},0.15)+fx(cc,{suc:-R(5,12),fame:-2,tam:-4})},
   {l:'Xin việc khác nhẹ hơn',f:cc=>'Trưởng lão cho đi đưa thư sang phái bạn. Công ít, không ai nhắc.'+thuong(cc,{bac:1,cp:4},1)},
   {l:'Từ chối',f:cc=>{cc.flags.ghDue=(cc.flags.ghDue||0)+1;return 'Trưởng lão ghi tên vào sổ, mặt không vui.'+fx(cc,{fame:-2,tam:-1})}}]}}),
/* ---------- môn phái tự lập ---------- */
GJ({id:'lp_khai_son',t:'Lễ khai sơn',
 x:c=>{const sc=H().phaiMinh(c);return sc?`${esc(sc.n)} dựng xong mấy gian nhà đầu tiên ở ${esc(pN(sc.p))}. Theo lệ võ lâm, lập phái phải làm lễ khai sơn, báo cho các phái trong vùng biết có môn hộ mới. Làm lớn thì tốn kém nhưng các phái nể; làm nhỏ thì yên ổn mà ít người biết.`:'Lễ đã xong.'},
 o:c=>{const sc=H().phaiMinh(c);if(!sc)return [{l:'Thôi',f:()=>''}];const gan=sects().filter(z=>z.id!==sc.id&&(z.p===sc.p||(window.D.ADJ[sc.p]||[]).some(a=>a[0]===z.p)));return [
  {l:'Mở đại lễ, mời các phái trong vùng (200 bạc)',c:()=>(c.purse||0)>=B(200),f:cc=>{cc.purse-=B(200);gan.forEach(z=>z.rel=cl((z.rel||0)+6,-100,100));sc.pow=cl((sc.pow||0)+4,0,100);sc.ds=(sc.ds||0)+8;return `Khách các phái tới chúc mừng. Mấy thanh niên quanh vùng xin vào phái.`+tra('Túi riêng (bạc)',-200)+tra('Sức '+sc.n,4)+tra('Đệ tử',8)+fx(cc,{fame:R(20,35),tam:6})}},
  {l:'Làm lễ nhỏ trong phái',f:cc=>{sc.pow=cl((sc.pow||0)+1,0,100);return 'Thắp hương tổ sư, nhận lạy của mấy người theo từ đầu.'+tra('Sức '+sc.n,1)+fx(cc,{fame:5,tam:3})}},
  {l:'Không làm lễ',f:cc=>{gan.forEach(z=>z.rel=cl((z.rel||0)-4,-100,100));return 'Các phái trong vùng bảo phái mới không biết lễ.'+fx(cc,{fame:-3})}}]}}),
GJ({id:'lp_thu_thach',t:'Phái lâu đời gửi người thử',
 x:(c,d)=>{const sc=H().phaiMinh(c),x=scBy(d.sc2);if(!sc||!x)return 'Chuyện đã qua.';const f=H().fzOf(x);const ng=f&&f.duoi[0];d.ng=ng?ng.n:'';if(ng&&TL().the)TL().the(d,f,ng);
  return `${esc(x.n)} đóng ở vùng này từ lâu, thấy ${esc(sc.n)} mới lập mà đã thu phí bảo hộ mấy làng, liền cử ${ng?esc(ng.n)+', '+H().voTxt(ng.st.vo)+',':'một trưởng lão'} tới "thỉnh giáo" chưởng môn. Thua thì phái mới mất mặt, làng quanh núi sẽ quay về nộp phí cho họ.`},
 o:(c,d)=>{const sc=H().phaiMinh(c),x=scBy(d.sc2);if(!sc||!x)return [{l:'Thôi',f:()=>''}];const f=H().fzOf(x);const ng=f&&f.duoi.find(z=>z.n===d.ng);const vo=ng?ng.st.vo:(x.pow||50)+60;return [
  {l:'Nhận lời, so tài',r:[{_p:1},Math.round(cl(50+(c.vo-vo)*1.2,8,92))],y:cc=>{sc.pow=cl((sc.pow||0)+6,0,100);x.pow=cl((x.pow||50)-3,5,100);x.rel=cl((x.rel||0)-5,-100,100);return `Hơn ba mươi chiêu, người kia lùi lại chắp tay. Tiếng ${esc(sc.n)} vang khắp vùng.`+tra('Sức '+sc.n,6)+tra('Sức '+x.n,-3)+fx(cc,{fame:R(25,40),tam:8})},
    n:cc=>{sc.pow=cl((sc.pow||0)-6,0,100);sc.ds=Math.max(15,Math.round((sc.ds||0)*0.85));return 'Thua một chưởng. Mấy đệ tử mới bỏ về.'+tra('Sức '+sc.n,-6)+fx(cc,{fame:-15,suc:-R(8,15),tam:-8})}},
  {l:'Nhún nhường, gửi lễ (100 bạc)',c:()=>(c.purse||0)>=B(100),f:cc=>{cc.purse-=B(100);x.rel=cl((x.rel||0)+10,-100,100);return `${esc(x.n)} nhận lễ, để phái mới yên, nhưng giang hồ bảo chưởng môn mới non gan.`+tra('Túi riêng (bạc)',-100)+tra('Quan hệ với '+x.n,10)+fx(cc,{fame:-6})}},
  {l:'Mời kết làm phái anh em',r:[{eq:0.7,mi:0.4},70],y:cc=>{x.rel=cl((x.rel||0)+18,-100,100);return 'Hai phái uống rượu thề, hẹn có giặc thì cùng giữ vùng.'+tra('Quan hệ với '+x.n,18)+fx(cc,{fame:8,tam:4})},n:cc=>{x.rel=cl((x.rel||0)-6,-100,100);return 'Người kia cười nhạt, bảo phái mới chưa đủ tư cách.'+tra('Quan hệ với '+x.n,-6)+fx(cc,{fame:-4})}}]}}),
GJ({id:'lp_nhan_tai',t:'Người tài xin bái sư',
 x:(c,d)=>{const sc=H().phaiMinh(c);if(!sc)return 'Người ấy đã đi.';const n=G.tie.ensure(c,{key:'lp_tai_'+sc.id+'_'+S().t,vai:['de_tu'],nghe:'người trẻ xin bái sư',age:R(17,24),main:'vo',tier:1,rel:R(20,35),why:'xin bái sư'});n.st=n.st||{};d.npc=n.id;
  return `Một người trẻ, ${esc(n.n)}, quỳ trước cổng ${esc(sc.n)} ba ngày xin bái chưởng môn làm thầy. Căn cốt tốt hiếm thấy; nhận làm đệ tử chân truyền thì phái có người kế nghiệp, nhưng chưởng môn phải bỏ nhiều công sức dạy.`},
 o:(c,d)=>{const sc=H().phaiMinh(c);const n=d.npc&&G.tie.get(d.npc);if(!sc||!n)return [{l:'Thôi',f:()=>''}];const f=H().fzOf(sc);return [
  {l:'Nhận làm đệ tử chân truyền',f:cc=>{if(f){f.duoi.push({n:n.n,g:n.g||'nam',age:n.age||20,bac:1,st:{vo:R(80,105),tri:R(50,80),mi:R(40,70),eq:R(45,75),suc:R(70,95)}});}sc.pow=cl((sc.pow||0)+2,0,100);G.tie.rel(n,20,'nhận làm đệ tử');return `${esc(n.n)} dập đầu lạy thầy. Từ nay phái có người nối nghiệp.`+tra('Sức '+sc.n,2)+fx(cc,{tam:6,suc:-2})}},
  {l:'Nhận làm đệ tử thường',f:cc=>{sc.ds=(sc.ds||0)+1;G.tie.rel(n,6,'nhận vào phái');return 'Người ấy vào dãy phòng đệ tử, tập cùng mọi người.'+fx(cc,{tam:2})}},
  {l:'Không nhận',f:cc=>{G.tie.rel(n,-10,'không nhận làm đệ tử');return 'Người ấy lặng lẽ xuống núi, đi tìm thầy khác.'+fx(cc,{tam:-1})}}]}}),
/* ---------- nhân duyên giang hồ ---------- */
GJ({id:'ghd_gap',t:'Người cùng đường',k:'Giang hồ',
 x:(c,d)=>{const p=G.mkMatch(c,{main:'vo',age:cl(G.age(c)+R(-4,3),18,42),story:1});p.vo=cl(Math.round(c.vo*(0.7+Math.random()*0.25)),40,190);p._jh=1;c.flags.ghDuyen=p;G.candReg(p,'Người có duyên');d.who=p.id;
  const ai=p.g==='nữ'?'một nữ hiệp':'một hiệp khách';const kc=pick(['cùng ra tay cứu một đoàn người bị cướp chặn','cùng trú mưa dưới mái đình hoang','cùng bị một tay giang hồ gây sự ở quán trà','cùng đi một chuyến đò ngang trong đêm']);
  return `Ở ${esc(pN(c.away.p))}, ${N(c)} và ${ai}, ${esc(p.given)}, ${kc}. Người ấy ${H().voTxt(p.vo)}, nói năng thẳng thắn, cũng đang hành tẩu một mình. Hai người hợp chuyện lạ thường.`},
 o:(c,d)=>[{l:'Hẹn cùng đi một quãng đường',f:cc=>{G.later(cc,'ghd_dong_hanh',R(4,9),{});return 'Hai người chia nhau ngựa, chia nhau bình rượu, nhắm một hướng mà đi.'+fx(cc,{tam:6})}},
  {l:'Chắp tay từ biệt',f:cc=>{cc.flags.ghDuyen=null;return 'Giang hồ rộng lớn, mỗi người một ngả.'+fx(cc,{tam:-1})}}]}),
GJ({id:'ghd_dong_hanh',t:'Cùng du sơn ngoạn thủy',k:'Giang hồ',
 c:c=>!!(c.flags.ghDuyen&&H().isJh(c)),
 x:(c,d)=>{const p=c.flags.ghDuyen;G.candReg(p,'Người có duyên');d.who=p.id;
  return `Mấy tháng nay ${N(c)} và ${esc(p.given)} cùng đi qua mấy vùng núi sông, cùng dẹp một ổ cướp nhỏ, đêm ngồi bên lửa kể chuyện sư môn. Một tối, ${esc(p.given)} hỏi đi hết quãng này rồi ${N(c)} định về đâu.`},
 o:(c,d)=>{const p=c.flags.ghDuyen;return [
  {l:'Ngỏ lời muốn cùng đi trọn đời',r:[{mi:0.6,eq:0.6},48],y:cc=>{G.later(cc,'ghd_thanh_than',R(2,4),{});return `${esc(p.given)} im lâu, rồi gật đầu.`+fx(cc,{tam:12})},n:cc=>{cc.flags.ghDuyen=null;return `${esc(p.given)} bảo còn món nợ sư môn chưa trả, chưa thể nghĩ chuyện ấy. Sáng hôm sau người đã đi.`+fx(cc,{tam:-10})}},
  {l:'Giữ trong lòng, cứ đi tiếp',f:cc=>{if(chance(0.5)){G.later(cc,'ghd_dong_hanh',R(8,14),{});return 'Hai người lại lên đường, chẳng ai nói thêm.'+fx(cc,{tam:2})}cc.flags.ghDuyen=null;return `Tới ngã ba, ${esc(p.given)} có thư sư môn gọi về. Hai người chia tay, hẹn ngày gặp lại mà không biết bao giờ.`+fx(cc,{tam:-6})}},
  {l:'Chia tay, việc mình còn nặng',f:cc=>{cc.flags.ghDuyen=null;return 'Nói lời từ biệt dưới gốc đa đầu bến.'+fx(cc,{tam:-4})}}]}}),
GJ({id:'ghd_thanh_than',t:'Kết tóc giữa giang hồ',k:'Giang hồ',
 c:c=>!!c.flags.ghDuyen,
 x:(c,d)=>{const p=c.flags.ghDuyen;G.candReg(p,'Người có duyên');d.who=p.id;return `${N(c)} và ${esc(p.given)} định thành thân. Người giang hồ thì lấy trời đất làm chứng, mời vài bằng hữu uống rượu là xong; nhưng ở quê vẫn còn gia đình, cưới mà không báo thì người nhà buồn.`},
 o:(c,d)=>{const p=c.flags.ghDuyen;const cuoi=(cc,ve)=>{const sp=G.mkSpouse(cc,true,p);if(sp){sp.job='hiep';sp.purse=sp.purse||0;if(!ve)sp.away={type:'jh',p:cc.away.p}}cc.flags.ghDuyen=null;return sp};return [
  {l:'Lấy trời đất làm chứng, cùng hành tẩu',f:cc=>{cuoi(cc,0);return `Một bữa rượu dưới trăng với mấy bằng hữu. Từ nay hai người cùng một đường.`+fx(cc,{tam:12,fame:3})}},
  {l:'Gửi thư về quê báo tin, rồi mới cưới',f:cc=>{cuoi(cc,0);return 'Thư về tới nhà, người nhà gửi lên ít lễ vật và lời chúc.'+fx(cc,{tam:10,cfame:1})}},
  {l:'Chưa thể',f:cc=>{cc.flags.ghDuyen=null;return 'Lời đã hứa rồi lại lỡ. Người kia lặng lẽ bỏ đi.'+fx(cc,{tam:-12})}}]}}),
/* ---------- chỗ ở ---------- */
GJ({id:'ghc_tro',t:'Đêm ở nhà trọ',k:'Giang hồ',fixed:0,cd:36,pcd:60,w:0.5,age:[16,70],c:c=>H().isJh(c)&&H().cho(c)==='tro',
 x:c=>`Nhà trọ ở ${esc(pN(c.away.p))} đông khách. Nửa đêm ${N(c)} nghe phòng bên có tiếng đánh nhau, rồi tiếng chủ quán van xin: mấy tay anh chị trong vùng đòi "tiền chỗ".`,
 o:c=>[{l:'Ra tay dẹp đám anh chị',r:[{vo:1},70],y:cc=>'Ba tên nằm sóng soài giữa sân. Chủ quán miễn tiền phòng cả tháng.'+fx(cc,{purse:B(1),fame:R(4,8),tam:4}),n:cc=>'Đánh nhau trong chỗ hẹp, bị chém một nhát vào vai.'+fx(cc,{suc:-R(6,12),fame:-1})},
  {l:'Đóng cửa ngủ tiếp',f:cc=>'Sáng ra chủ quán mặt bầm tím, giá phòng tăng thêm.'+fx(cc,{purse:-B(0.3)})}]}),
GJ({id:'ghc_nho',t:'Ngủ nhờ nhà dân',k:'Giang hồ',fixed:0,cd:36,pcd:60,w:0.5,age:[16,70],c:c=>H().isJh(c)&&H().cho(c)==='nho',
 x:(c,d)=>{const lang=KX(c.away.p);const n=G.tie.ensure(c,{key:'ghc_nho_'+c.away.p,vai:['lang_gieng'],nghe:'ông lão nghèo cho ngủ nhờ',g:'nam',age:R(60,72),tier:0,rel:R(10,20),why:'cho ngủ nhờ'});d.npc=n.id;return `Hết tiền trọ, ${N(c)} xin ngủ nhờ nhà ${esc(n.n)}, một ông lão ở ${esc(pN(c.away.p))}. Nhà nghèo${lang&&lang.doi>0.05?', năm nay lại mất mùa,':''} mà vẫn dọn cho bát cơm. Đêm ấy người của lý trưởng tới đòi nợ, dọa bắt con gái ông đi gán.`},
 o:(c,d)=>[{l:'Đứng ra đỡ cho ông lão',r:[{vo:0.6,eq:0.5},55],y:cc=>{const n=d.npc&&G.tie.get(d.npc);if(n)G.tie.rel(n,20,'đỡ cho lúc bị đòi nợ');return 'Bọn đòi nợ bỏ đi, hẹn ngày khác. Ông lão rơm rớm nước mắt.'+fx(cc,Object.assign({fame:R(4,8),tam:5},n?{qh:[n.n,20]}:{}))},n:cc=>'Đánh được bọn tay chân, nhưng lý trưởng báo quan nói có kẻ lạ gây sự. Phải bỏ vùng này mà đi.'+fx(cc,{fame:2,tam:-3})},
  {l:'Để lại hết tiền trong túi cho ông',c:()=>(c.purse||0)>0,f:cc=>{const n=d.npc&&G.tie.get(d.npc);if(n)G.tie.rel(n,15,'để lại tiền');const v=cc.purse;cc.purse=0;return 'Sáng sớm lặng lẽ đi, để lại túi tiền trên bàn.'+tra('Túi riêng (bạc)',-Math.round(v/1000)||-1)+fx(cc,{fame:3,tam:3})}},
  {l:'Không dính vào',f:cc=>'Nằm im trong góc bếp tới sáng.'+fx(cc,{tam:-4})}]}),
GJ({id:'ghc_co',t:'Đêm ngoài trời',k:'Giang hồ',fixed:0,cd:36,pcd:60,w:0.5,age:[16,70],c:c=>H().isJh(c)&&H().cho(c)==='co',
 x:(c,d)=>{const x=KX(c.away.p);const n=G.tie.ensure(c,{key:'ghc_co_'+S().t,vai:['cao_nhan'],nghe:'ông già nướng cá bên đường',g:'nam',age:R(62,80),main:'vo',tier:1,rel:R(5,15),why:'mời ăn chung'});d.npc=n.id;return `Túi rỗng, ${N(c)} ngủ dưới gốc cây ở ${esc(pN(c.away.p))}${x&&x.trat<45?', vùng này trộm cướp như rươi':''}. Gần sáng thấy ${esc(n.n)}, một ông già, đốt lửa nướng cá gần đó, mời ăn chung.`},
 o:c=>[{l:'Ngồi ăn, nghe ông kể chuyện',f:cc=>{const tot=chance(0.35);return tot?'Ông già hóa ra là cao thủ ẩn cư, chỉ cho một chiêu bộ pháp trước khi đi.'+fx(cc,{vo:R(1,3),tam:5}):'Ông kể chuyện giang hồ đời trước suốt buổi. No bụng, ấm lòng.'+fx(cc,{tam:4,suc:2})}},
  {l:'Cảnh giác, cảm ơn rồi đi',f:cc=>'Đi sớm, đói bụng tới trưa.'+fx(cc,{suc:-1})}]})
];
});
