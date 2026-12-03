import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),V=E('#VALUE!'),D=E('#DIV/0!'),R=E('#REF!'),N=E('#NAME?'),A=E('#N/A'),U=E('#NUM!');
const e=v=>v&&v.e,CP='=<><>>=<=';
function P(s){
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const t=[];let m;
while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
let i=0;
const op=v=>t[i]&&t[i][5]==v;
const pr=o=>o=='^'?5:o=='*'||o=='/'?4:o=='+'||o=='-'?3:o=='&'?2:CP.includes(o)?1:0;
const ex=d=>{
let a;
if(op('-')||op('+'))a=['n',t[i++][5],ex(6)];
else{
const x=t[i++];
if(x[1])a=['l',+x[1]];
else if(x[2])a=['l',x[2].slice(1,-1).replaceAll('""','"')];
else if(x[3]){const p=x[3].replaceAll('$','').split(':'),b=at(p[0]),c=at(p[1]||p[0]);a=p[1]?['g',[b[0]<c[0]?b[0]:c[0],b[1]<c[1]?b[1]:c[1],b[0]>c[0]?b[0]:c[0],b[1]>c[1]?b[1]:c[1]]]:['r',b[0],b[1]]}
else if(x[4]){const w=x[4].toUpperCase();if(op('(')){const g=[];i++;if(!op(')')){g.push(ex(0));while(op(',')){i++;g.push(ex(0))}}i++;a=['f',w,g]}else a=w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w]}
else{const q=ex(0);i++;a=q}
}
while(op('%')){i++;a=['p',a]}
while(t[i]&&pr(t[i][5])>d){const o=t[i++][5];a=['b',o,a,ex(pr(o))]}
return a;
};
return ex(0);
}
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const NT=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/;
const qn=v=>v===+v,qs=v=>typeof v=='string',qb=v=>typeof v=='boolean';
const TN=v=>{
if(qn(v))return v;
if(v==null)return 0;
if(e(v))return v;
if(qb(v))return v?1:0;
const m=NT.exec(v.trim());
return m?m[2]?+m[1]/100:+m[1]:V;
};
const TT=v=>{
if(qs(v))return v;
if(v==null)return'';
if(e(v))return v;
if(qb(v))return v?'TRUE':'FALSE';
return ''+(+v.toPrecision(15));
};
const TB=v=>{
if(qb(v))return v;
if(e(v))return v;
if(v==null)return false;
if(qn(v))return v!=0;
const u=v.toUpperCase();
return u=='TRUE'?true:u=='FALSE'?false:V;
};
const rk=v=>qn(v)?0:qs(v)?1:2;
const bl=(v,o)=>v==null?(qn(o)?0:qs(o)?'':false):v;
const ord=(a,b)=>{
a=bl(a,b);b=bl(b,a);
const x=rk(a),y=rk(b);
if(x!=y)return x<y?-1:1;
if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}
return a<b?-1:a>b?1:0;
};
const fin=x=>isFinite(x)?x:U;
const wh=v=>e(v)?v:Math.trunc(v);
function wb(t){
const S=[],F=[];
for(const l of t.split('\n')){
if(!l)continue;
const q=l.indexOf('\t'),ref=l.slice(0,q),s=l.slice(q+1),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref};
if(s[0]=='='){x.a=P(s.slice(1));x.f=1;F.push(x)}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
S[r*32+c]=x;
}
const get=(c,r)=>{
const x=S[r*32+c];
if(!x)return null;
if(!x.f)return x.v;
if(C.has(x))return E('#CIRC!');
x.v??=ev(x.a)??0;
return x.v;
};
const rc=n=>n[0]=='g'?n[1]:n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const cells=q=>{const o=[];let r,c;for(r=q[1];r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nums=a=>{
const o=[];
for(const n of a){
const q=rc(n);
if(q){for(const v of cells(q)){if(e(v))return v;if(qn(v))o.push(v)}}
else{const v=TN(ev(n));if(e(v))return v;o.push(v)}
}
return o;
};
const lk=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x==null||e(x)||rk(x)!=rk(v))continue;
const o=ord(x,v);
if(t==0){if(o==0)return k}
else if(t==1?o<=0:o>=0)f=k;
else break;
}
return f;
};
const sd=(a,l)=>{
if(a.length<1||a.length>2)return V;
const t=TT(ev(a[0]));
if(e(t))return t;
const n=a.length==2?wh(TN(ev(a[1]))):1;
if(e(n))return n;
if(n<0)return V;
return l?t.slice(0,n):n==0?'':t.slice(-n);
};
const pt=(a,k)=>{
if(a.length!=1)return V;
let n=TN(ev(a[0]));
if(e(n))return n;
n=~~n;
if(n<61||n>2958465)return U;
const d=new Date((n-25569)*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
};
const FNS={
SUM:a=>{const x=nums(a);return e(x)?x:fin(x.reduce((s,y)=>s+y,0))},
AVERAGE:a=>{const x=nums(a);if(e(x))return x;if(!x.length)return D;return fin(x.reduce((s,y)=>s+y,0)/x.length)},
MIN:a=>{const x=nums(a);return e(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=nums(a);return e(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cells(q))if(qn(v))n++}else{const v=ev(x);if(qn(v))n++;else if(qb(v)||(qs(v)&&!e(TN(v))))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)return V;const c=TB(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=ev(a[0]);if(e(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;const c=wh(TN(ev(a[2])));if(e(c))return c;const p=a.length==4?TB(ev(a[3])):true;if(e(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=lk(v,cells([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=rc(a[0]);if(!q)return V;let r=wh(TN(ev(a[1])));if(e(r))return r;let c=1;if(a.length==3){c=wh(TN(ev(a[2])));if(e(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return V;const v=ev(a[0]);if(e(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=wh(TN(ev(a[2])));if(e(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=lk(v,cells(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?cells(q):[ev(n)]){const t=TT(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!=1)return V;const t=TT(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(a.length!=3)return V;const p=[];for(const n of a){const x=wh(TN(ev(n)));if(e(x))return x;p.push(x)}const[y,m,d]=p;if(y<1900||y>9999)return U;const mo=y*12+m-1,yy=~~(mo/12),s=(Date.UTC(yy+400,mo-yy*12,d)+25569*864e5)/864e5-146097;return s<61||s>2958465||s!=s?U:s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function bn(o,a,b){
if(e(a))return a;
if(e(b))return b;
if(o=='&')return TT(a)+TT(b);
const x=ord(a,b),r={'=':x==0,'<>':x!=0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o];
if(r!==undefined)return r;
const y=TN(a);if(e(y))return y;
const z=TN(b);if(e(z))return z;
if(o=='+')return fin(y+z);
if(o=='-')return fin(y-z);
if(o=='*')return fin(y*z);
if(o=='/')return z==0?D:fin(y/z);
if(y==0&&z==0)return U;
if(y==0&&z<0)return D;
const p=y**z;
return p!=p?U:fin(p);
}
function ev(n){
let x;
switch(n[0]){
case'l':return n[1];
case'r':return get(n[1],n[2]);
case'g':return V;
case'm':return N;
case'n':x=ev(n[2]);return n[1]=='+'?x:(x=TN(x),e(x)?x:-x||0);
case'p':x=TN(ev(n[1]));return e(x)?x:x/100;
case'f':x=FNS[n[1]];return typeof x=='function'?x(n[2]):N;
case'b':return bn(n[1],ev(n[2]),ev(n[3]));
}
}
const nm=(n,cb)=>{
if(n[0]=='r'){const g=S[n[2]*32+n[1]];if(g&&g.f)cb(g)}
else if(n[0]=='g'){for(const g of F)if(g.c>=n[1][0]&&g.c<=n[1][2]&&g.r>=n[1][1]&&g.r<=n[1][3])cb(g)}
else if(n[0]=='b'){nm(n[2],cb);nm(n[3],cb)}
else if(n[0]=='n')nm(n[2],cb);
else if(n[0]=='p')nm(n[1],cb);
else if(n[0]=='f')for(const a of n[2])nm(a,cb);
};
const C=new Set();
for(const f of F){
const s=new Set([f]),q=[f];
let h=0;
while(q.length&&!h)nm(q.pop().a,g=>{if(g==f)h=1;else if(!s.has(g)){s.add(g);q.push(g)}});
if(h)C.add(f);
}
const fm=v=>e(v)?v.e:qb(v)?v?'TRUE':'FALSE':qs(v)?JSON.stringify(v):''+v;
return F.map(f=>f.ref+'\t'+fm(get(f.c,f.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
