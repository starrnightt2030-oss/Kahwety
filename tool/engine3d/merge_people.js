const fs=require('fs'),zlib=require('zlib');const rd=f=>{const w={};new Function('window',fs.readFileSync(f,'utf8'))(w);const P=w.PEOPLE;return{m:P.m,r:zlib.inflateRawSync(Buffer.from(P.z,'base64'))}};
const[,,base,add]=process.argv,a=rd(base),b=rd(add);const parts=[a.r];let at=a.r.length;const sz=(P,k)=>P.m[k].n*18+P.m[k].i*4;
for(const k in b.m){const e=b.m[k];parts.push(b.r.subarray(e.a,e.a+sz(b,k)));a.m[k]={...e,a:at};at+=sz(b,k)}
const z=zlib.deflateRawSync(Buffer.concat(parts),{level:9});fs.writeFileSync(base,`window.PEOPLE={m:${JSON.stringify(a.m)},z:"${z.toString('base64')}"};`);console.log(Object.keys(a.m).length,(z.length/1e6).toFixed(2));
