import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>({e:c}),J=v=>v&&v.e,AA=Array.isArray,D0=-2209075200000;
const VE=E('#VALUE!'),NA=E('#N/A'),NU=E('#NUM!'),DV=E('#DIV/0!'),RE=E('#REF!'),CI=E('#CIRC!'),NM=E('#NAME?');
const NR=/^[+-]?(\d*\.?\d+)([eE][+-]?\d+)?%?$/;
const TY=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const CF={'=':c=>c==0,'<>':c=>c!=0,'<':c=>c<0,'>':c=>c>0,'<=':c=>c<=0,'>=':c=>c>=0};
function N(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;if(J(v))throw v;if(AA(v))throw VE;const s=v.trim();if(!NR.test(s))throw VE;return +s.replace(/%$/,'')/(s.endsWith('%')?100:1);}
function U(v){if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='number')return String(+v.toPrecision(15));if(J(v))throw v;throw VE;}
function B(v){if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===null)return false;if(J(v))throw v;if(AA(v))throw VE;const s=v.toLowerCase();if(s=='true')return true;if(s=='false')return false;throw VE;}
function M(a,b){if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const r=TY(a),q=TY(b);if(r!==q)return r<q?-1:1;if(r===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;}
const PR=s=>[s.charCodeAt(0)-65,s.slice(1)-1];
const RF=(c,r)=>String.fromCharCode(65+c)+(r+1);
function H(a){if(a[0]!='r'&&a[0]!='g')return null;const p=PR(a[1]),q=a[0]=='r'?p:PR(a[2]);return[p[1]<q[1]?p[1]:q[1],p[0]<q[0]?p[0]:q[0],p[1]>q[1]?p[1]:q[1],p[0]>q[0]?p[0]:q[0]];}
function Y(a){const t=H(a),o=[];for(let r=t[0];r<=t[2];r++)for(let c=t[1];c<=t[3];c++)o.push(RF(c,r));return o;}
function L(v,vs,ty){let b=-1;for(let i=0;i<vs.length;i++){const x=vs[i];if(x===null||J(x)||typeof x!==typeof v)continue;const c=M(x,v);if(ty===0){if(c===0)return i;}else if(ty===1){if(c>0)break;if(c<=0)b=i;}else{if(c<0)break;if(c>=0)b=i;}}return b;}
function Q(f){const t=[],R=/\s+|\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Za-z]+\$?\d*|<=|>=|<>|[+\-*/^%&,():=<>]/g;let m;while(m=R.exec(f)){const s=m[0];if(s[0]==' ')continue;if(s[0]=='"'){t.push(['s',s.slice(1,-1).replace(/""/g,'"')]);continue;}if(s[0]>='0'&&s[0]<='9'){t.push(['n',+s]);continue;}if(/[$A-Za-z]/.test(s[0])){const w=s.replace(/\$/g,'').toUpperCase();if(w.length>1&&w[1]>='0'&&w[1]<='9')t.push(['r',w]);else t.push(['w',w]);continue;}t.push(['o',s]);}return t;}
let TK,TI,LT,FM,CY,MM,EG,RS;
const pk=()=>TK[TI],tk=()=>TK[TI++];
function P(m){let l;const t=pk();if(t&&t[0]=='o'&&/[-+]/.test(t[1])){tk();l=['u',t[1],P(7)];}else l=A();for(;;){const t=pk();if(!t)break;const o=t[1];if(o=='%'){if(6<m)break;tk();l=['%',l];continue;}const p={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}[o];if(!(p>=m))break;tk();l=['o',o,l,P(p+1)];}return l;}
function A(){const t=tk();if(!t)return['?',''];if(t[0]=='n'||t[0]=='s')return t;if(t[0]=='w'){if(t[1]=='TRUE'||t[1]=='FALSE')return['b',t[1]=='TRUE'];if(pk()&&pk()[1]=='('){tk();const a=[];if(!(pk()&&pk()[0]=='o'&&pk()[1]==')')){a.push(P(0));while(pk()&&pk()[1]==','){tk();a.push(P(0));}}if(pk()&&pk()[1]==')')tk();return['c',t[1],a];}return['?',t[1]];}if(t[0]=='r'){if(pk()&&pk()[1]==':'){tk();const u=tk();if(u&&u[0]=='r'){const g=['g',t[1],u[1]];RS.push(...Y(g));return g;}}RS.push(t[1]);return t;}if(t[0]=='o'&&t[1]=='('){const e=P(0);if(pk()&&pk()[1]==')')tk();return['p',e];}return['?',''];}
function V(r){if(CY.has(r))return CI;if(MM.has(r))return MM.get(r);if(LT.has(r))return LT.get(r);const f=FM.get(r);if(f===undefined)return null;let v;try{v=W(f);}catch(e){v=J(e)?e:VE;}if(AA(v))v=VE;MM.set(r,v);return v;}
const G=n=>{const v=W(n);if(J(v))throw v;if(AA(v))throw VE;return v;};
const RD=a=>Math.trunc(N(G(a)));
const TB=a=>{const t=H(a);if(!t)throw VE;return[t,t[2]-t[0]+1,t[3]-t[1]+1];};
const AC=(a,n,m)=>{if(a.length<n||a.length>m)throw VE;};
function W(n){const k=n[0];
if(k=='n'||k=='s'||k=='b')return n[1];
if(k=='?')throw NM;
if(k=='r')return V(n[1]);
if(k=='g')return Y(n);
if(k=='p')return W(n[1]);
if(k=='%')return N(W(n[1]))/100;
if(k=='u'){const x=N(W(n[2]));return n[1]=='-'?-x:x;}
if(k=='o'){const o=n[1],l=G(n[2]),r=G(n[3]);
if(o=='&')return U(l)+U(r);
const cf=CF[o];if(cf)return cf(M(l,r));
const a=N(l),b=N(r);let x;if(o=='/'){if(!b)throw DV;x=a/b;}else if(o=='^'){if(!a&&!b)throw NU;if(!a&&b<0)throw DV;x=Math.pow(a,b);}else x={'+':a+b,'-':a-b,'*':a*b}[o];if(!isFinite(x))throw NU;return x;}
return FN(n[1],n[2]);}
function AG(md,g){let s=0,c=0,mn=Infinity,mx=-Infinity,o='';const num=x=>{s+=x;c++;if(x<mn)mn=x;if(x>mx)mx=x;};
for(const a of g){const cs=a[0]=='r'?[a[1]]:a[0]=='g'?Y(a):null;
if(cs){for(const r of cs){const v=V(r);if(J(v)){if(md==4)continue;throw v;}if(md==5)o+=U(v);else if(md==4){if(typeof v=='number')c++;}else if(typeof v=='number')num(v);}}
else{let v;try{v=W(a);}catch(e){if(md==4)continue;throw e;}if(J(v)){if(md==4)continue;throw v;}if(AA(v)){if(md==4)continue;throw VE;}if(md==5)o+=U(v);else if(md==4){if(typeof v=='number'||typeof v=='boolean')c++;else if(typeof v=='string'&&NR.test(v.trim()))c++;}else num(N(v));}}
if(md==4)return c;if(md==5)return o;if(md==1){if(!c)throw DV;return s/c;}if(md==0){if(!isFinite(s))throw NU;return s;}if(md==2)return c?mn:0;return c?mx:0;}
function FN(f,a){
const AM={SUM:0,AVERAGE:1,MIN:2,MAX:3,COUNT:4,CONCAT:5};
if(f in AM){if(!a.length)throw VE;return AG(AM[f],a);}
if(f=='IF'){AC(a,2,3);const c=B(G(a[0]));return W(c?a[1]:a[2]||['b',false]);}
if(f=='VLOOKUP'){AC(a,3,4);const v=G(a[0]);if(v===null)throw NA;const[t,r1,c1]=TB(a[1]);const c=RD(a[2]);let ap=true;if(a[3])ap=B(G(a[3]));if(c<1)throw VE;if(c>c1)throw RE;const fc=[];for(let r=0;r<r1;r++)fc.push(V(RF(t[1],t[0]+r)));const ix=L(v,fc,ap?1:0);if(ix<0)throw NA;return V(RF(t[1]+c-1,t[0]+ix));}
if(f=='INDEX'){AC(a,2,3);const[t,r1,c1]=TB(a[0]);let r=1,cc=1;if(a.length==2){const x=RD(a[1]);if(r1==1&&c1>1)cc=x;else r=x;}else{r=RD(a[1]);cc=RD(a[2]);}if(r<1||cc<1)throw VE;if(r>r1||cc>c1)throw RE;return V(RF(t[1]+cc-1,t[0]+r-1));}
if(f=='MATCH'){AC(a,2,3);const v=G(a[0]);if(v===null)throw NA;const[t,r1,c1]=TB(a[1]);let ty=1;if(a[2])ty=Math.sign(RD(a[2]));if(r1>1&&c1>1)throw NA;const vs=[];for(let r=0;r<r1;r++)for(let c=0;c<c1;c++)vs.push(V(RF(t[1]+c,t[0]+r)));const ix=L(v,vs,ty);if(ix<0)throw NA;return ix+1;}
if(f=='LEFT'||f=='RIGHT'){AC(a,1,2);const s=U(G(a[0]));let m=1;if(a[1])m=RD(a[1]);if(m<0)throw VE;return f=='LEFT'?s.slice(0,m):m==0?'':s.slice(-m);}
if(f=='LEN'){AC(a,1,1);return U(G(a[0])).length;}
if(f=='DATE'){AC(a,3,3);const d=a.map(RD);if(d[0]<1900||d[0]>9999)throw NU;const u=Date.UTC(d[0],d[1]-1,d[2]),s=Math.round((u-D0)/864e5)+(u>=-2203891200000?1:0);if(!(s>=61&&s<=2958465))throw NU;return s;}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){AC(a,1,1);const v=RD(a[0]);if(!(v>=61&&v<=2958465))throw NU;const d=new Date(D0+(v-1)*864e5);return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
throw NM;}
const F=v=>v===null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v.e;
for(const d of fs.readdirSync(I).sort()){
LT=new Map();FM=new Map();MM=new Map();EG=new Map();
const ord=[];
for(const ln of fs.readFileSync(I+'/'+d+'/workbook.txt','utf8').split('\n')){
if(!ln)continue;const t=ln.indexOf('\t'),ref=ln.slice(0,t),ct=ln.slice(t+1);
if(ct[0]=='='){RS=[];TK=Q(ct.slice(1));TI=0;FM.set(ref,P(0));EG.set(ref,RS);ord.push(ref);}
else if(ct[0]=="'")LT.set(ref,ct.slice(1));
else if(ct=='TRUE')LT.set(ref,true);
else if(ct=='FALSE')LT.set(ref,false);
else if(/^-?\d+(\.\d+)?$/.test(ct))LT.set(ref,+ct);
else LT.set(ref,ct);}
CY=new Set();
for(const ref of FM.keys()){const q=new Set([ref]),s=[ref];let h=false;while(s.length&&!h){const x=s.pop();for(const y of EG.get(x)){if(y===ref){h=true;break;}if(FM.has(y)&&!q.has(y)){q.add(y);s.push(y);}}}if(h)CY.add(ref);}
const out=[];
for(const ref of ord)out.push(ref+'\t'+F(V(ref))+'\n');
fs.mkdirSync(O+'/'+d,{recursive:true});
fs.writeFileSync(O+'/'+d+'/values.txt',out.join(''));}
