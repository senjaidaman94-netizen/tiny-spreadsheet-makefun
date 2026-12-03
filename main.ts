import f from'node:fs';
let I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
let E={v:{e:'#VALUE!'},n:{e:'#NUM!'},d:{e:'#DIV/0!'},r:{e:'#REF!'},a:{e:'#N/A'},m:{e:'#NAME?'}};
let FI=x=>Number.isFinite(x)?x:E.n;
let NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let N2=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(v&&v.e)throw v;if(typeof v=='boolean')return+v;let m=NT.exec(v);if(!m)throw E.v;return m[2]?+m[1]/100:+m[1]};
let T2=v=>{if(typeof v=='string')return v;if(v===null)return '';if(v&&v.e)throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return ''+ +v.toPrecision(15)};
let B2=v=>{if(typeof v=='boolean')return v;if(v&&v.e)throw v;if(v===null)return false;if(typeof v=='number')return v!==0;let u=v.toUpperCase();if(u=='TRUE'||u=='FALSE')return u=='TRUE';throw E.v};
let RK=v=>typeof v=='number'?0:typeof v=='string'?1:2;
let OR=(a,b)=>{a=a??[0,'',false][RK(b)];b=b??[0,'',false][RK(a)];let q=RK(a),s=RK(b);if(q!=s)return q<s?-1:1;if(q==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
let G=Math.floor;
let J=Date.UTC(1899,11,30);
let DF=(y,m,d)=>(Date.UTC(y,m-1,d)-J)/864e5;
let CD=z=>{let t=new Date(J+z*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
let M,F;
let V=(c,r)=>{let x=M[r*32+c];if(x===undefined)return null;if(x[2]===null)return x[3];if(x[7])throw{e:'#CIRC!'};if(x[3]===undefined){try{x[3]=EV(x[2])??0}catch(e){x[3]=e}}let v=x[3];if(v&&v.e)throw v;return v};
let Q2=n=>n.q||null;
let EV=n=>{let q=n.q;return q?n.r?E.v:V(q[0],q[1]):n()};
let C2=q=>{let o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++){try{o.push(V(c,r))}catch(e){o.push(e)}}return o};
let NM=a=>{let o=[];for(let n of a){let q=Q2(n);if(q!==null){for(let w of C2(q)){if(w&&w.e)throw w;if(typeof w=='number')o.push(w)}}else o.push(N2(EV(n)))}return o};
let LK=(v,l,t)=>{let f=-1,k=0;for(let x of l){if(x!==null&&!x.e&&RK(x)==RK(v)){let o=OR(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}k++}return f};
let WN=a=>Math.trunc(N2(EV(a)));
let K=(f,l,h)=>a=>a.length>=l&&a.length<=h?f(a):E.v;
let AD=x=>x.reduce((s,y)=>s+y,0);
let SI=(a,l)=>{let t=T2(EV(a[0]));let n=a.length==2?WN(a[1]):1;return n<0?E.v:l?t.slice(0,n):n==0?'':t.slice(-n)};
let PA=(a,k)=>{let n=G(N2(EV(a[0])));return n<61||n>2958465?E.n:CD(n)[k]};
let NU=(a,f)=>f(NM(a));
let FN={
SUM:a=>NU(a,x=>FI(AD(x))),
AVERAGE:a=>NU(a,x=>x.length?FI(AD(x)/x.length):E.d),
MIN:a=>NU(a,x=>x.length?Math.min(...x):0),
MAX:a=>NU(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(let x of a){let q=Q2(x);if(q!==null){for(let w of C2(q))if(typeof w=='number')n++;continue}try{let v=EV(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'){N2(v);n++}}catch{}}return n},
IF:K(a=>{let c=B2(EV(a[0]));return c?EV(a[1]):a.length==3?EV(a[2]):false},2,3),
VLOOKUP:K(a=>{let v=EV(a[0]);if(v===null)return E.a;let q=Q2(a[1]);if(q===null)return E.v;let c=WN(a[2]),p=a.length==4?B2(EV(a[3])):true;if(c<1)return E.v;if(c>q[2]-q[0]+1)return E.r;let k=LK(v,C2([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E.a:V(q[0]+c-1,q[1]+k)},3,4),
INDEX:K(a=>{let q=Q2(a[0]);if(q===null)return E.v;let r=WN(a[1]),c=1;if(a.length==3)c=WN(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E.v;return r>q[3]-q[1]+1||c>q[2]-q[0]+1?E.r:V(q[0]+c-1,q[1]+r-1)},2,3),
MATCH:K(a=>{let v=EV(a[0]);if(v===null)return E.a;let q=Q2(a[1]);if(q===null)return E.v;let t=1;if(a.length==3)t=Math.sign(WN(a[2]));if(q[1]!=q[3]&&q[0]!=q[2])return E.a;let k=LK(v,C2(q),t);return k<0?E.a:k+1},2,3),
CONCAT:a=>{let s='';for(let x of a){let q=Q2(x);for(let w of q!==null?C2(q):[EV(x)])s+=T2(w)}return s},
LEFT:K(a=>SI(a,1),1,2),
RIGHT:K(a=>SI(a,0),1,2),
LEN:K(a=>T2(EV(a[0])).length,1,1),
DATE:K(a=>{let y=WN(a[0]),m=WN(a[1]),d=WN(a[2]);if(y<1900||y>9999)return E.n;let o=y*12+(m-1),z=G(o/12);if(z<1900||z>9999)return E.n;let s=DF(z,o-z*12+1,1)+(d-1);return s>=61&&s<=2958465?s:E.n},3,3),
YEAR:K(a=>PA(a,0),1,1),
MONTH:K(a=>PA(a,1),1,1),
DAY:K(a=>PA(a,2),1,1)};
let BI=(o,a,b)=>{if(o=='&')return T2(a)+T2(b);if(o[0]=='='||o[0]=='<'||o[0]=='>'){let c=OR(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}let x=N2(a),y=N2(b);if(o=='/')return y==0?E.d:FI(x/y);if(o!='^')return FI(o=='+'?x+y:o=='-'?x-y:x*y);if(x==0&&y==0)return E.n;if(x==0&&y<0)return E.d;let p=Math.pow(x,y);return Number.isNaN(p)?E.n:FI(p)};
let D=(r,q)=>{let fn=()=>0;fn.q=q;fn.r=r;return fn};
let TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
let TK=s=>[...s.matchAll(TR)];
let P=s=>{let t=TK(s),i=0,S=[],J=[];
let o=v=>t[i]?.[5]==v;
let e=v=>{if(!o(v))throw 0;i++};
let B=(n,ps)=>()=>{let a=n();while(ps.includes(t[i]?.[5])){let q=t[i++][5],p=a,r=n();a=()=>BI(q,EV(p),EV(r))}return a};
let R=()=>{let x=t[i++];if(x===undefined)throw 0;
if(x[1]!==undefined)return ()=>+x[1];
if(x[2]!==undefined)return ()=>x[2].slice(1,-1).replaceAll('""','"');
if(x[3]!==undefined){let p=x[3].replaceAll('$','').split(':'),A=z=>[z.charCodeAt(0)-64,+z.slice(1)],a=A(p[0]);if(p[1]===undefined){S.push(a);return D(0,[a[0],a[1],a[0],a[1]])}let b=A(p[1]),q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];J.push(q);return D(1,q)}
if(x[4]!==undefined){let w=x[4].toUpperCase();if(o('(')){i++;let g=[];if(!o(')')){g.push(C());while(o(',')){i++;g.push(C())}}e(')');return ()=>{let f=FN[w];return f?f(g):E.m}}return w=='TRUE'?()=>true:w=='FALSE'?()=>false:()=>E.m}
if(x[5]!='(')throw 0;let y=C();e(')');return y};
let U=()=>{let a;if(o('-')||o('+')){let p=t[i++][5],b=U();a=()=>{let v=EV(b);if(p=='+')return v;let x=N2(v);return -x||0}}else a=R();while(o('%')){i++;let p=a;a=()=>N2(EV(p))/100}return a};
let W=B(U,'^'),M2=B(W,'*/'),S2=B(M2,'+-'),N=B(S2,'&'),C=B(N,'=<> < ><= >=');
let y=C();if(t[i]!==undefined)throw 0;return[y,S,J]};
let FV=v=>typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
let DP=x=>{let o=[];for(let s of x[5]){let y=M[s[1]*32+s[0]];if(y&&y[2]!==null)o.push(y)}for(let q of x[6])for(let g of F)if(g[0]>=q[0]&&g[0]<=q[2]&&g[1]>=q[1]&&g[1]<=q[3])o.push(g);return o};
let VO=x=>{try{return FV(V(x[0],x[1]))}catch(e){return e.e}};
let WB=text=>{M={};F=[];for(let line of text.split('\n')){if(!line)continue;let[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),a=null,v,sn=[],rt=[];if(s[0]=='='){let q=P(s.slice(1));a=q[0];sn=q[1];rt=q[2]}else v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;let x=[c,r,a,v,ref,sn,rt,0];M[r*32+c]=x;if(a!==null)F.push(x)}
for(let f of F){let s=new Set(),q=DP(f);while(q.length){let x=q.pop();if(x===f){f[7]=1;break}if(!s.has(x)){s.add(x);q.push(...DP(x))}}}
return F.map(x=>x[4]+'\t'+VO(x)+'\n').join('')};
for(let id of f.readdirSync(I)){let d=O+'/'+id;f.mkdirSync(d,{recursive:true});f.writeFileSync(d+'/values.txt',WB(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
