// KIỂM TRƯỚC MỖI COMMIT (chủ dự án 9/12, Tin 45). Chạy: node tools/check-all.js [--nhanh] [--ghi-goc] [--cai-hook]
//  1. node --check mọi tệp .js ở thư mục gốc và tools/.
//  2. id sự kiện trùng giữa các tệp ev-*.js (cả trong cùng tệp).
//  3. cờ chỉ đặt không đọc: c.flags.X (và S.flags.X…) được gán ở đâu đó mà không chỗ nào đọc.
//  4. evlint: các luật R27a, R27b, R28a, R28b (lời kể nhắc người mà không kiểm).
//  5. kqthat cho sự kiện trong các tệp ev-*.js đã đổi so với HEAD (bỏ qua bằng --nhanh): cờ GIA, QH, SUONG, CHENH tiền.
//  6. troi (lựa chọn trội, Tin 49) cho cùng các sự kiện ấy: sự kiện MỚI có lựa chọn trội thì chặn; sự kiện cũ đã sửa thì nhắc.
//  7. tiền trừ thẳng trong ev-*.js (S().money-=, S().money+=): d.1.5.128 đã đổi hết sang fx (quy, quyDa); có chỗ mới thì chặn.
//  9. kết quả lựa chọn phải có câu kể riêng, không để game chép lại lựa chọn (d.1.5.139).
// 10. lựa chọn trả tiền ngay phải ghi giá (d.1.5.141).
//  8. r:[{…},số+điểm tích lũy] mà không có _g: càng nhiều điểm càng khó, ngược (d.1.5.137).
// Mục 2 đến 4 so với gốc đã biết (tools/check-all-goc.json): chỉ báo LỖI khi có cái MỚI; cái cũ in thành nhắc.
// --ghi-goc: ghi lại gốc bằng tình trạng hiện tại (chỉ dùng khi đã duyệt từng cái cũ). --cai-hook: cài .git/hooks/pre-commit gọi tệp này.
// Thoát mã 1 khi có lỗi mới.
const fs=require('fs'),path=require('path'),cp=require('child_process');
const D=path.join(__dirname,'..');const A=process.argv.slice(2);const NHANH=A.includes('--nhanh'),GHI=A.includes('--ghi-goc');
const GOCF=path.join(__dirname,'check-all-goc.json');
if(A.includes('--cai-hook')){const h=path.join(D,'.git','hooks','pre-commit');fs.writeFileSync(h,'#!/bin/sh\n# cài bởi tools/check-all.js --cai-hook (Tin 45)\nnode tools/check-all.js || { echo "check-all báo lỗi mới, commit dừng. Sửa xong rồi commit lại."; exit 1; }\n');try{fs.chmodSync(h,0o755)}catch(e){}console.log('đã cài '+h);process.exit(0)}
const goc=fs.existsSync(GOCF)?JSON.parse(fs.readFileSync(GOCF,'utf8')):{trung:[],coSuong:[],evlint:{}};
const loi=[],nhac=[];const moi={};
const jsFiles=d=>fs.readdirSync(d).filter(f=>f.endsWith('.js')).map(f=>path.join(d,f));
// 1
{const L=jsFiles(D).concat(jsFiles(path.join(D,'tools')));let hong=0;for(const f of L){try{cp.execFileSync(process.execPath,['--check',f],{stdio:'pipe'})}catch(e){hong++;loi.push('node --check hỏng: '+path.relative(D,f)+' :: '+String(e.stderr||e.message).split('\n').slice(0,4).join(' '))}}
  console.log(`1. node --check: ${L.length} tệp, hỏng ${hong}`)}
// 2
const evF=fs.readdirSync(D).filter(f=>/^ev-.*\.js$/.test(f));
{const DEF=/\{\s*id\s*:\s*['"]([A-Za-z0-9_]+)['"]\s*,\s*t\s*:/g;const noi={};
  for(const f of evF){const s=fs.readFileSync(path.join(D,f),'utf8');let m;while((m=DEF.exec(s))){(noi[m[1]]=noi[m[1]]||[]).push(f+':'+s.slice(0,m.index).split('\n').length)}}
  const trung=Object.keys(noi).filter(k=>noi[k].length>1).sort();moi.trung=trung;
  const mo=trung.filter(k=>!goc.trung.includes(k));mo.forEach(k=>loi.push('id trùng MỚI: '+k+' ở '+noi[k].join(', ')));trung.filter(k=>goc.trung.includes(k)).forEach(k=>nhac.push('id trùng cũ: '+k+' ở '+noi[k].join(', ')));
  console.log(`2. id trùng: ${trung.length} (mới ${mo.length})`)}
// 3
{const L=jsFiles(D).filter(f=>!/admin\.js$/.test(f));const dat=Object.create(null),doc=Object.create(null);
  const RE=/(delete\s+)?\bflags\.([A-Za-z_$][\w$]*)(\s*(?:=(?!=)|\+\+|--|[-+*|&]=|\?\?=|\|\|=))?/g;
  for(const f of L){const s=fs.readFileSync(f,'utf8');let m;while((m=RE.exec(s))){const k=m[2];const pre=s.slice(Math.max(0,m.index-2),m.index);
    if(m[1]||m[3]){(dat[k]=dat[k]||new Set()).add(path.basename(f));if(m[3]&&/\+\+|--|[-+*|&]=|\?\?=|\|\|=/.test(m[3]))(doc[k]=doc[k]||new Set()).add(path.basename(f))}
    else if(!/\+\+$|--$/.test(pre))(doc[k]=doc[k]||new Set()).add(path.basename(f))}
    /* đọc theo chuỗi: flags['x'], flags["x"], và tên cờ nằm trong chuỗi danh sách */
    const R2=/flags\[['"]([\w$]+)['"]\]/g;while((m=R2.exec(s)))(doc[m[1]]=doc[m[1]]||new Set()).add(path.basename(f));
    /* đọc qua biến tắt (const f=c.flags; f.x): mọi chỗ .x không phải gán */
    const R4=/\.([A-Za-z_$][\w$]*)\b(?!\s*(?:=(?!=)|\+\+|--|[-+*|&]=|\?\?=|\|\|=))/g;while((m=R4.exec(s))){if(!/flags$/.test(s.slice(Math.max(0,m.index-5),m.index)))(doc[m[1]]=doc[m[1]]||new Set()).add(path.basename(f))}
    const R3=/['"]([A-Za-z_$][\w$]{1,})['"]/g;const chu=new Set();while((m=R3.exec(s)))chu.add(m[1]);chu.forEach(k=>(doc['"'+k]=doc['"'+k]||new Set()).add(1))}
  /* cờ ghi chép: không hứa gì với người chơi, giữ để soi save (d.1.5.101 đã duyệt từng cái). Thêm vào đây phải ghi lý do. */
  const GHI_CHEP={ccvFrom:'kỳ vật truyền từ ai',ctF_eq:'lúc mất danh hiệu EQ',gho:'chỗ ở giang hồ tháng này',lostKid:'lúc mất con',parentDied:'lúc mất cha mẹ',ngoaiLo:'ngoại tình đã lộ',tatNang:'thương tật nặng hay nhẹ',termGrade:'xếp loại nhiệm kỳ',tuyetHoc:'đã học tuyệt học phái nào',vuongId:'vương phi của vương nào'};
  const suong=Object.keys(dat).filter(k=>!doc[k]&&!GHI_CHEP[k]&&!doc['"'+k]).sort();moi.coSuong=suong;
  const mo=suong.filter(k=>!goc.coSuong.includes(k));mo.forEach(k=>loi.push('cờ chỉ đặt không đọc MỚI: flags.'+k+' (đặt ở '+[...dat[k]].join(', ')+')'));
  if(suong.length-mo.length)nhac.push('cờ chỉ đặt không đọc cũ: '+suong.filter(k=>goc.coSuong.includes(k)).join(' '));
  console.log(`3. cờ chỉ đặt không đọc: ${suong.length} (mới ${mo.length})`)}
// 4
{let o='';try{o=cp.execFileSync(process.execPath,[path.join(__dirname,'evlint.js'),'--list'],{encoding:'utf8',maxBuffer:64<<20})}catch(e){o=String(e.stdout||'')}
  const KHOA=['R27a','R27b','R28a','R28b'];moi.evlint={};let tong=0,tm=0;
  for(const k of KHOA){const line=o.split('\n').find(l=>l.startsWith(k+' '));const ids=line&&line.includes('::')?line.split('::')[1].trim().split(/\s+/).filter(Boolean).map(x=>x.replace(/\(.*$/,'')).filter(x=>x&&x!=='…'):[];moi.evlint[k]=ids;tong+=ids.length;
    const cu=(goc.evlint||{})[k]||[];const mo=ids.filter(i=>!cu.includes(i));tm+=mo.length;mo.forEach(i=>loi.push(`evlint ${k} MỚI: ${i}`))}
  if(!/khối quét/.test(o))loi.push('evlint không chạy được');
  console.log(`4. evlint R27, R28: ${tong} (mới ${tm})`)}
// 8. độ khó cộng nhầm điểm tích lũy (d.1.5.137, Tin 82): không có _g thì số sau là ĐỘ KHÓ, điểm tốt phải trừ
{let n=0;for(const f of evF){const s=fs.readFileSync(path.join(D,f),'utf8');const re=/r:\[(\{[^}]*\}),\s*\d+\s*\+\s*(?:Math\.\w+\()?\(?(?:d|f|c\.flags)\.(?:sc|ccvT|rel)\b/g;let m;while((m=re.exec(s))){if(/_g|_p/.test(m[1]))continue;n++;loi.push(`độ khó cộng điểm tích lũy ở ${f}:${s.slice(0,m.index).split('\n').length}`)}}
  console.log(`8. độ khó cộng nhầm điểm tích lũy: ${n}`)}
// 9. lựa chọn không có câu kể riêng (d.1.5.139, Tin 82): kết quả bắt đầu thẳng bằng fx( hay rỗng thì game chép lại lựa chọn. Nút thoát khi người trong chuyện không còn (return [{l:'Thôi',f:()=>''}]) được miễn
{let n=0;for(const f of evF){const s=fs.readFileSync(path.join(D,f),'utf8');const re=/\b(?:f|y|n|yy|nn):\(?[a-z,]{0,5}\)?=>(nx\(c,[^)]*\)\s*[,}]|fx\(|'')/g;let m;
  while((m=re.exec(s))){const pre=s.slice(Math.max(0,m.index-120),m.index);if(m[1]==="''"&&/(return ?\[|:\[|\(\)=>\[|thoi=\[|=>\(|nope=\[)\{l:['"][^'"]*['"],(ax:[^}]*\},)?$/.test(pre))continue;n++;loi.push(`lựa chọn không có câu kể ở ${f}:${s.slice(0,m.index).split('\n').length} ${pre.slice(-50).replace(/\s+/g,' ')}`)}}
  console.log(`9. lựa chọn không có câu kể: ${n}`)}
// 10. lựa chọn trả tiền ngay mà không ghi giá (d.1.5.141, Tin 82): nhãn mở đầu bằng động từ trả tiền, kết quả có trừ tiền, thì phải có pay(), gia:, giaD: hay giá trong nhãn. Miễn: tiền chỉ mất khi hỏng việc, tiền chưa biết trước; chuỗi vil_ cũ đã tắt
{const MIEN=/^(Mua thóc giá rẻ trữ|Trả được bao nhiêu|Mua buôn về bán lại|Thuê người đi đàm phán|Mua muối lậu|Thuê người canh giữ, bắt|Trả lại ngay|Mua chịu|Nộp, nhưng ghi lại ai|Nộp tạm, nhưng|Nộp nhưng xin biên lai|Thuê người điều tra kẻ phóng)/;
  const RE=/\{l:(['`])((?:(?!\1).)*)\1((?:(?!\{l:|pay\().)*)/g;let n=0;
  for(const f of evF)fs.readFileSync(path.join(D,f),'utf8').split('\n').forEach((L,i)=>{for(const m of L.matchAll(RE)){const l=m[2],r=m[3];
    if(!/^(Mời thầy|Mời đại phu|Mua|Thuê|Trả|Nộp|Góp|Biếu|Lo lót|Đút|Chuộc|Bỏ tiền|Bỏ bạc|Sắm|Đền|Quyên|Cúng|Chi tiền|Dâng lễ|Đặt)(?![\p{L}])/u.test(l)||MIEN.test(l))continue;
    if(/gia:|giaD:|s:`|\(\$\{/.test(l+r)||/\([^()]*(bạc|đồng)\)$/.test(l)||!/money:-/.test(r))continue;n++;loi.push(`lựa chọn trả tiền không ghi giá ở ${f}:${i+1}: ${l.slice(0,60)}`)}});
  console.log(`10. lựa chọn trả tiền không ghi giá: ${n}`)}
// 7 (chạy trước 5 vì 5 dài)
{let n=0;for(const f of evF){const s=fs.readFileSync(path.join(D,f),'utf8');const L=s.split('\n');L.forEach((l,i)=>{if(/(?<![\w$.])(?:G\.)?S\(\)\.money\s*[-+]=(?!_q\d)/.test(l)){n++;loi.push(`tiền trừ thẳng ${f}:${i+1}: dùng fx(c,{quy:±v}) để tiền đi qua fx và hiện dòng Công quỹ`)}})}
  console.log(`7. tiền trừ thẳng trong sự kiện: ${n}`)}
// 5
if(NHANH)console.log('5. kqthat, 6. troi: bỏ qua (--nhanh)');
else{let doi=[];try{doi=cp.execSync('git diff --name-only HEAD && git ls-files --others --exclude-standard',{cwd:D,encoding:'utf8',stdio:['ignore','pipe','ignore']}).split('\n').map(s=>s.trim()).filter(f=>/^ev-.*\.js$/.test(f)&&fs.existsSync(path.join(D,f)))}catch(e){}
  doi=[...new Set(doi)];const ids=new Set(),idMoi=new Set();
  for(const f of doi){const s=fs.readFileSync(path.join(D,f),'utf8').replace(/\r\n/g,'\n');const DEF=/\{\s*id\s*:\s*['"]([A-Za-z0-9_]+)['"]\s*,\s*t\s*:/g;let m;
    let truoc='';try{truoc=cp.execSync('git show HEAD:'+f,{cwd:D,encoding:'utf8',stdio:['ignore','pipe','ignore'],maxBuffer:64<<20}).replace(/\r\n/g,'\n')}catch(e){}
    while((m=DEF.exec(s))){const id=m[1];const re=new RegExp("\\{\\s*id\\s*:\\s*['\"]"+id+"['\"][\\s\\S]*?(?=\\{\\s*id\\s*:|$)");const a=(s.slice(m.index).match(re)||[''])[0],b=(truoc.match(re)||[''])[0];if(a!==b){ids.add(id);if(!b)idMoi.add(id)}}}
  if(!ids.size)console.log('5. kqthat, 6. troi: không có sự kiện mới hay đã sửa');
  else{const re='^('+[...ids].join('|')+')$';const url='file:///'+D.replace(/\\/g,'/')+'/admin.html?b=0&n=1&m=900&re='+encodeURIComponent(re);let o='';
    try{o=cp.execFileSync(process.execPath,[path.join(__dirname,'run.js'),url,path.join(__dirname,'kqthat.js')],{encoding:'utf8',maxBuffer:64<<20,timeout:900000,cwd:D})}catch(e){o=String(e.stdout||'')+String(e.message)}
    for(let t=0;t<10;t++){const L=fs.readdirSync(D).filter(f=>/^prof/.test(f));if(!L.length)break;L.forEach(f=>{try{fs.rmSync(path.join(D,f),{recursive:true,force:true})}catch(e){}});cp.execFileSync(process.execPath,['-e','setTimeout(()=>{},1000)'])}
    const kq=(o.match(/KQ::(\{.*?\})/)||[])[1];if(!kq)loi.push('kqthat không chạy được: '+o.slice(-300));
    const co=o.split('\n').filter(l=>/^(LOI|GIA|QH|SUONG|CHENH:[^|]*(Tiền|quỹ|Quỹ|Công quỹ))/.test(l));co.forEach(l=>loi.push('kqthat: '+l.slice(0,220)));
    o.split('\n').filter(l=>/^(TRONG|AN|CHENH)/.test(l)&&!co.includes(l)).slice(0,15).forEach(l=>nhac.push('kqthat (xem lại): '+l.slice(0,200)));
    console.log(`5. kqthat: ${ids.size} sự kiện ở ${doi.length} tệp; cờ chặn ${co.length}${kq?' · '+kq:''}`);
    /* 6. lựa chọn trội */
    let o2='';try{o2=cp.execFileSync(process.execPath,[path.join(__dirname,'run.js'),url,path.join(__dirname,'troi.js')],{encoding:'utf8',maxBuffer:64<<20,timeout:900000,cwd:D})}catch(e){o2=String(e.stdout||'')+String(e.message)}
    for(let t=0;t<10;t++){const L=fs.readdirSync(D).filter(f=>/^prof/.test(f));if(!L.length)break;L.forEach(f=>{try{fs.rmSync(path.join(D,f),{recursive:true,force:true})}catch(e){}});cp.execFileSync(process.execPath,['-e','setTimeout(()=>{},1000)'])}
    const kq2=(o2.match(/KQ::(\{.*?\})/)||[])[1];if(!kq2)loi.push('troi không chạy được: '+o2.slice(-300));
    const tr=o2.split('\n').filter(l=>/^(TROI|KHONGGIA) \| /.test(l));let chan=0;
    tr.forEach(l=>{const id=l.split(' | ')[1].trim();if(idMoi.has(id)&&/^TROI/.test(l)){chan++;loi.push('troi (sự kiện mới có lựa chọn trội, cho mỗi lựa chọn một cái giá khác loại): '+l.slice(0,260))}else nhac.push('troi (xem lại): '+l.slice(0,220))});
    console.log(`6. troi: ${ids.size} sự kiện, mới ${idMoi.size}; chặn ${chan}, nhắc ${tr.length-chan}`)}}
if(GHI){fs.writeFileSync(GOCF,JSON.stringify({ghi:new Date().toISOString().slice(0,10),trung:moi.trung||[],coSuong:moi.coSuong||[],evlint:moi.evlint||{}},null,1));console.log('đã ghi gốc '+path.relative(D,GOCF))}
if(nhac.length)console.log('\nNhắc (cái cũ, đã có trong gốc):\n- '+nhac.slice(0,12).join('\n- ')+(nhac.length>12?`\n… và ${nhac.length-12} dòng nữa`:''));
if(loi.length){console.log('\nLỖI MỚI ('+loi.length+'):\n- '+loi.join('\n- '));if(!GHI)process.exit(1)}else console.log('\nKhông có lỗi mới.');
