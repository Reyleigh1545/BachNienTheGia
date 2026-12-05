/* d.1.5.94: chép khu và đường của data-map48.js ra JSON cho world-gen.js (chạy lại khi data-map48.js đổi) */
const fs=require('fs'),path=require('path'),vm=require('vm');const R=path.join(__dirname,'..');
const ctx={window:{},console};ctx.window.window=ctx.window;vm.createContext(ctx);
for(const f of ['data.js','data-map48.js'])vm.runInContext(fs.readFileSync(path.join(R,f),'utf8'),ctx,{filename:f});
const D=ctx.window.D;const ids=Object.keys(require('./world-geo.js').KHU);const K={};
ids.forEach(p=>{const o=D.PROV[p];if(!o)throw 'thiếu '+p;K[p]={n:o.n,nat:o.nat,k:o.k,dh:o.dh,dt:o.dt}});
fs.writeFileSync(path.join(__dirname,'world-oldkhu.json'),JSON.stringify(K));
fs.writeFileSync(path.join(__dirname,'world-oldroads.json'),JSON.stringify(D.ROADS));
console.log(Object.keys(K).length,'khu',D.ROADS.length,'đường; PROV có',Object.keys(D.PROV).length);
