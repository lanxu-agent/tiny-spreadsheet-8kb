import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),J=v=>v&&typeof v=='object'&&'e'in v,Z=Math.trunc,D0=Date.UTC(1899,11,31),D1=Date.UTC(1900,2,1);
const NR=/^[+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?%?$/;
function N(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;if(J(v))return v;if(Array.isArray(v))return E('#VALUE!');const s=v.trim();if(!NR.test(s))return E('#VALUE!');const p=s.endsWith('%');const n=Number(p?s.slice(0,-1):s);return p?n/100:n;}
function U(v){if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='number')return v===0?'0':String(Number(v.toPrecision(15)));if(J(v))return v;return E('#VALUE!');}
function B(v){if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===null)return false;if(J(v))return v;if(Array.isArray(v))return E('#VALUE!');const s=v.toLowerCase();return s=='true'?true:s=='false'?false:E('#VALUE!');}
function M(a,b){if(a===null&&b===null)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const r=typeof a=='number'?0:typeof a=='string'?1:2,q=typeof b=='number'?0:typeof b=='string'?1:2;if(r!==q)return r<q?-1:1;if(r===0)return a<b?-1:a>b?1:0;if(r===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}return a===b?0:a?1:-1;}
const PR=s=>[s.charCodeAt(0)-65,+s.slice(1)-1];
const RF=(c,r)=>String.fromCharCode(65+c)+(r+1);
function H(a){let p,q;if(a[0]=='r'){p=PR(a[1]);q=p;}else if(a[0]=='g'){p=PR(a[1]);q=PR(a[2]);}else return null;return[Math.min(p[1],q[1]),Math.min(p[0],q[0]),Math.max(p[1],q[1]),Math.max(p[0],q[0])];}
function Y(a){const t=H(a),o=[];for(let r=t[0];r<=t[2];r++)for(let c=t[1];c<=t[3];c++)o.push(RF(c,r));return o;}
function L(v,vs,ty){let b=-1;for(let i=0;i<vs.length;i++){const x=vs[i];if(x===null||J(x)||typeof x!==typeof v)continue;const c=M(x,v);if(ty===0){if(c===0)return i;}else if(ty===1){if(c>0)break;if(c<=0)b=i;}else{if(c<0)break;if(c>=0)b=i;}}return b;}
function Q(f){const t=[],R=/\s+|\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Za-z]+\$?\d*|<=|>=|<>|[+\-*/^%&,():=<>]/g;let m;while(m=R.exec(f)){const s=m[0];if(/^\s/.test(s))continue;if(s[0]=='"'){t.push(['s',s.slice(1,-1).replace(/""/g,'"')]);continue;}if(s[0]>='0'&&s[0]<='9'){t.push(['n',+s]);continue;}if(/^[A-Za-z$]/.test(s)){const w=s.replace(/\$/g,'').toUpperCase();if(/^([A-Z])(\d+)$/.test(w))t.push(['r',w]);else t.push(['w',w]);continue;}t.push(['o',s]);}return t;}
let TK,TI;
const pk=()=>TK[TI],tk=()=>TK[TI++];
function P(m){let l;const t=pk();if(t&&t[0]=='o'&&(t[1]=='-'||t[1]=='+')){tk();l=['u',t[1],P(7)];}else l=A();for(;;){const t=pk();if(!t||t[0]!='o')break;const o=t[1];if(o=='%'){if(6<m)break;tk();l=['%',l];continue;}const p={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}[o];if(p===undefined||p<m)break;tk();l=['o',o,l,P(p+1)];}return l;}
function A(){const t=tk();if(!t)return['?',''];if(t[0]=='n'||t[0]=='s')return t;if(t[0]=='w'){if(t[1]=='TRUE')return['b',true];if(t[1]=='FALSE')return['b',false];if(pk()&&pk()[0]=='o'&&pk()[1]=='('){tk();const a=[];if(!(pk()&&pk()[0]=='o'&&pk()[1]==')')){a.push(P(0));while(pk()&&pk()[0]=='o'&&pk()[1]==','){tk();a.push(P(0));}}if(pk()&&pk()[1]==')')tk();return['c',t[1],a];}return['?',t[1]];}if(t[0]=='r'){if(pk()&&pk()[0]=='o'&&pk()[1]==':'){tk();const u=tk();if(u&&u[0]=='r')return['g',t[1],u[1]];}return t;}if(t[0]=='o'&&t[1]=='('){const e=P(0);if(pk()&&pk()[1]==')')tk();return['p',e];}return['?',''];}
function CL(n,o){const k=n[0];if(k=='r')o.push(n[1]);else if(k=='g'){for(const r of Y(n))o.push(r);}else if(k=='c'){for(const a of n[2])CL(a,o);}else if(k=='o'){CL(n[2],o);CL(n[3],o);}else if(k=='u')CL(n[2],o);else if(k=='%'||k=='p')CL(n[1],o);}
let LT,FM,CY,MM;
function V(r){if(CY.has(r))return E('#CIRC!');if(MM.has(r))return MM.get(r);if(LT.has(r))return LT.get(r);if(!FM.has(r))return null;const v=W(FM.get(r));const w=Array.isArray(v)?E('#VALUE!'):v;MM.set(r,w);return w;}
const G=n=>{const v=W(n);return J(v)?v:Array.isArray(v)?E('#VALUE!'):v;};
const RD=a=>{const v=G(a);if(J(v))return v;const x=N(v);return J(x)?x:Z(x);};
function W(n){const k=n[0];
if(k=='n'||k=='s'||k=='b')return n[1];
if(k=='?')return E('#NAME?');
if(k=='r')return V(n[1]);
if(k=='g')return Y(n);
if(k=='p')return W(n[1]);
if(k=='%'){const v=G(n[1]);if(J(v))return v;const x=N(v);return J(x)?x:x/100;}
if(k=='u'){const v=G(n[2]);if(J(v))return v;const x=N(v);return J(x)?x:n[1]=='-'?-x:x;}
if(k=='o'){const o=n[1],l=G(n[2]);if(J(l))return l;const r=G(n[3]);if(J(r))return r;
if(o=='&'){const a=U(l),b=U(r);return J(a)?a:J(b)?b:a+b;}
if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){const c=M(l,r);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}
const a=N(l),b=N(r);if(J(a))return a;if(J(b))return b;let x;if(o=='+')x=a+b;else if(o=='-')x=a-b;else if(o=='*')x=a*b;else if(o=='/'){if(b==0)return E('#DIV/0!');x=a/b;}else{if(a==0&&b==0)return E('#NUM!');if(a==0&&b<0)return E('#DIV/0!');x=Math.pow(a,b);}return isFinite(x)?x:E('#NUM!');}
return FN(n[1],n[2]);}
function AG(mode,args){let s=0,c=0,mn=Infinity,mx=-Infinity,o='';for(const a of args){const cs=a[0]=='r'?[a[1]]:a[0]=='g'?Y(a):null;if(cs){for(const r of cs){const v=V(r);if(J(v)){if(mode=='COUNT')continue;return v;}if(mode=='CONCAT')o+=U(v);else if(mode=='COUNT'){if(typeof v=='number')c++;}else if(typeof v=='number'){s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v;}}}else{const v=W(a);if(J(v)){if(mode=='COUNT')continue;return v;}if(Array.isArray(v)){if(mode=='COUNT')continue;return E('#VALUE!');}if(mode=='CONCAT'){const t=U(v);if(J(t))return t;o+=t;}else if(mode=='COUNT'){if(typeof v=='number'||typeof v=='boolean')c++;else if(typeof v=='string'){const x=N(v);if(!J(x))c++;}}else{const x=N(v);if(J(x))return x;s+=x;c++;if(x<mn)mn=x;if(x>mx)mx=x;}}}if(mode=='COUNT')return c;if(mode=='CONCAT')return o;if(mode=='AVERAGE')return c?s/c:E('#DIV/0!');if(mode=='SUM')return isFinite(s)?s:E('#NUM!');if(mode=='MIN')return c?mn:0;return c?mx:0;}
function FN(nm,args){
if(nm=='SUM'||nm=='AVERAGE'||nm=='MIN'||nm=='MAX'||nm=='COUNT'||nm=='CONCAT'){if(!args.length)return E('#VALUE!');return AG(nm,args);}
if(nm=='IF'){if(args.length<2||args.length>3)return E('#VALUE!');let c=G(args[0]);if(J(c))return c;c=B(c);if(J(c))return c;return W(c?args[1]:args[2]||['b',false]);}
if(nm=='VLOOKUP'){if(args.length<3||args.length>4)return E('#VALUE!');let v=G(args[0]);if(J(v))return v;if(v===null)return E('#N/A');const t=H(args[1]);if(!t)return E('#VALUE!');let c=RD(args[2]);if(J(c))return c;let ap=true;if(args[3]){const a=G(args[3]);if(J(a))return a;ap=B(a);if(J(ap))return ap;}const rows=t[2]-t[0]+1,cols=t[3]-t[1]+1;if(c<1)return E('#VALUE!');if(c>cols)return E('#REF!');const fc=[];for(let r=0;r<rows;r++)fc.push(V(RF(t[1],t[0]+r)));const ix=L(v,fc,ap?1:0);if(ix<0)return E('#N/A');return V(RF(t[1]+c-1,t[0]+ix));}
if(nm=='INDEX'){if(args.length<2||args.length>3)return E('#VALUE!');const t=H(args[0]);if(!t)return E('#VALUE!');const rows=t[2]-t[0]+1,cols=t[3]-t[1]+1;let r=1,cc=1;if(args.length==2){const x=RD(args[1]);if(J(x))return x;if(rows==1&&cols>1)cc=x;else r=x;}else{const x=RD(args[1]);if(J(x))return x;r=x;const y=RD(args[2]);if(J(y))return y;cc=y;}if(r<1||cc<1)return E('#VALUE!');if(r>rows||cc>cols)return E('#REF!');return V(RF(t[1]+cc-1,t[0]+r-1));}
if(nm=='MATCH'){if(args.length<2||args.length>3)return E('#VALUE!');let v=G(args[0]);if(J(v))return v;if(v===null)return E('#N/A');const t=H(args[1]);if(!t)return E('#VALUE!');let ty=1;if(args[2]){const x=RD(args[2]);if(J(x))return x;ty=Math.sign(x);}const rows=t[2]-t[0]+1,cols=t[3]-t[1]+1;if(rows>1&&cols>1)return E('#N/A');const vs=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)vs.push(V(RF(t[1]+c,t[0]+r)));const ix=L(v,vs,ty);return ix<0?E('#N/A'):ix+1;}
if(nm=='LEFT'||nm=='RIGHT'){if(!args.length||args.length>2)return E('#VALUE!');let s=G(args[0]);if(J(s))return s;s=U(s);if(J(s))return s;let m=1;if(args[1]){m=RD(args[1]);if(J(m))return m;}if(m<0)return E('#VALUE!');return nm=='LEFT'?s.slice(0,m):m==0?'':s.slice(-m);}
if(nm=='LEN'){if(args.length!=1)return E('#VALUE!');let s=G(args[0]);if(J(s))return s;s=U(s);return J(s)?s:s.length;}
if(nm=='DATE'){if(args.length!=3)return E('#VALUE!');const a=[];for(const g of args){const v=RD(g);if(J(v))return v;a.push(v);}if(a[0]<1900||a[0]>9999)return E('#NUM!');const u=Date.UTC(a[0],a[1]-1,a[2]);const s=Math.round((u-D0)/864e5)+(u>=D1?1:0);return s>=61&&s<=2958465?s:E('#NUM!');}
if(nm=='YEAR'||nm=='MONTH'||nm=='DAY'){if(args.length!=1)return E('#VALUE!');let v=RD(args[0]);if(J(v))return v;if(!(v>=61&&v<=2958465))return E('#NUM!');const d=new Date(D0+(v-1)*864e5);return nm=='YEAR'?d.getUTCFullYear():nm=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
return E('#NAME?');}
function F(v){if(v===null)return'0';if(typeof v=='number')return String(v);if(typeof v=='string')return JSON.stringify(v);if(typeof v=='boolean')return v?'TRUE':'FALSE';return v.e;}
for(const id of readdirSync(I).sort()){
LT=new Map();FM=new Map();MM=new Map();
const ord=[];
for(const ln of readFileSync(join(I,id,'workbook.txt'),'utf8').split('\n')){
if(!ln)continue;const t=ln.indexOf('\t'),ref=ln.slice(0,t),ct=ln.slice(t+1);
if(ct[0]=='='){TK=Q(ct.slice(1));TI=0;FM.set(ref,P(0));ord.push(ref);}
else if(ct[0]=="'")LT.set(ref,ct.slice(1));
else if(ct=='TRUE')LT.set(ref,true);
else if(ct=='FALSE')LT.set(ref,false);
else if(/^-?\d+(\.\d+)?$/.test(ct))LT.set(ref,+ct);
else LT.set(ref,ct);}
const eg=new Map();
for(const[ref,ast]of FM){const rs=[];CL(ast,rs);eg.set(ref,rs.filter(r=>FM.has(r)));}
CY=new Set();
for(const ref of FM.keys()){const seen=new Set([ref]),st=[ref];let hit=false;while(st.length&&!hit){const x=st.pop();for(const y of eg.get(x)||[]){if(y===ref){hit=true;break;}if(!seen.has(y)){seen.add(y);st.push(y);}}}if(hit)CY.add(ref);}
const out=[];
for(const ref of ord)out.push(ref+'\t'+F(V(ref))+'\n');
mkdirSync(join(O,id),{recursive:true});
writeFileSync(join(O,id,'values.txt'),out.join(''));}
