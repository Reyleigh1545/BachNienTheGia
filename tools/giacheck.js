// node tools/giacheck.js  : quét tĩnh mọi ev-*.js, tìm lựa chọn pay('nhãn', GIÁ, {...}) mà phần thân trừ tiền theo số khác GIÁ, hoặc không trừ gì (luật 0.20).
// Hiểu cả công thức lãi ròng money:m(thu)-m(giá). Cờ: LECH = không nhánh nào trừ đúng GIÁ; NHANH = có nhánh trừ nhiều hơn GIÁ; KHONG = nhãn ghi giá mà thân không trừ gì.
const fs=require('fs'),path=require('path');const D=path.join(__dirname,'..');
const files=fs.readdirSync(D).filter(f=>/^ev-.*\.js$/.test(f));const out=[];let tong=0;
function biuThuc(body){const r=[];const re=/money\s*:/g;let m;while((m=re.exec(body))){let i=m.index+m[0].length,dep=0;const a=i;while(i<body.length){const ch=body[i];if(ch==='('||ch==='['||ch==='{')dep++;else if(ch===')'||ch===']'||ch==='}'){if(dep===0)break;dep--}else if(ch===','&&dep===0)break;i++}r.push(body.slice(a,i))}return r}
for(const f of files){const s=fs.readFileSync(path.join(D,f),'utf8');const re=/\bpay\(\s*(`[^`]*`|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")\s*,\s*([0-9.]+)\s*,\s*\{/g;let m;
  while((m=re.exec(s))){tong++;const N=+m[2];let i=m.index+m[0].length,dep=1;const a=i;while(i<s.length&&dep>0){const ch=s[i];if(ch==='{')dep++;else if(ch==='}')dep--;else if(ch==='`'||ch==="'"||ch==='"'){const q=ch;i++;while(i<s.length&&s[i]!==q){if(s[i]==='\\')i++;i++}}i++}
    const body=s.slice(a,i);const line=s.slice(0,m.index).split('\n').length;
    const ex=biuThuc(body);const chi=[];let khongRo=false;
    ex.forEach(e=>{const t=e.replace(/\s+/g,'');const dm=[...t.matchAll(/-\(?(?:Math\.round\()?m\(([0-9.]+)\)/g)].map(x=>+x[1]);if(dm.length)chi.push(...dm);else if(/^-/.test(t)||/-\(?[a-zA-Z]/.test(t))khongRo=true});
    const coChi=chi.length||khongRo||/(?:purse|S\(\)\.money|G\.S\(\)\.money)\s*[:]?\s*-/.test(body)||/charge\(/.test(body)||/purse\s*:\s*-/.test(body);
    const id=(s.slice(0,m.index).match(/id\s*:\s*['"]([A-Za-z0-9_]+)['"](?![\s\S]*id\s*:\s*['"])/)||[])[1]||'?';
    const lb=m[1].slice(1,-1).slice(0,60);const dis=[...new Set(chi)];
    if(chi.length&&!chi.some(x=>Math.abs(x-N)<0.01))out.push('LECH  '+f+':'+line+' '+id+' | "'+lb+'" | nhãn '+N+' | trừ '+dis.join(','));
    else if(chi.length&&chi.some(x=>x>N*1.01))out.push('NHANH '+f+':'+line+' '+id+' | "'+lb+'" | nhãn '+N+' | trừ '+dis.join(','));
    else if(!chi.length&&!coChi)out.push('KHONG '+f+':'+line+' '+id+' | "'+lb+'" | nhãn '+N+' | thân không trừ gì')}}
console.log('pay() quét: '+tong+' | có cờ: '+out.length);console.log(out.join('\n'));
