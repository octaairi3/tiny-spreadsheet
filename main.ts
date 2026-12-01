import*as fs from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';let m,u;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Za-z_][\w.$]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const[EV,ED,ER,EN,EA,EU,EC]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const at=s=>[s.charCodeAt()-64,+s.slice(1)],EP=Date.UTC(1899,11,30),M=Math,tn=(v,f)=>v?.e?v:f(v);
const parse=src=>{let ts=[],i=0;TOK.lastIndex=0;while(m=TOK.exec(src))ts.push(m);
const op=v=>ts[i]?.[4]===v;
const prim=()=>{const t=ts[i++];
if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){const w=t[3];
if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(expr(1));i++;return['f',w.toUpperCase(),a]}
const s=w.replaceAll('$','');
if(/^[A-Z][1-9]\d{0,2}$/.test(s)){const p=at(s);
if(op(':')){i++;const q=at(ts[i++][3].replaceAll('$',''));return['g',M.min(p[0],q[0]),M.min(p[1],q[1]),M.max(p[0],q[0]),M.max(p[1],q[1]),0]}
return['g',p[0],p[1],p[0],p[1],1]}
u=w.toUpperCase();return u=='TRUE'||u=='FALSE'?['l',u=='TRUE']:['x']}
const e=expr(1);i++;return e};
const pct=()=>{let a=op('-')||op('+')?['n',ts[i++][4],pct()]:prim();for(;op('%');i++)a=['p',a];return a};
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const expr=m=>{let a=pct();while(P[ts[i]?.[4]]>=m){const o=ts[i++][4];a=['b',o,a,expr(P[o]+1)]}return a};
return expr(1)}
const workbook=text=>{const cells=new Map,forms=[];
for(const line of text.split('\n').filter(Boolean)){const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,ref};
if(s[0]=='='){x.f=1;x.ast=parse(s.slice(1));forms.push(x)}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells.set(r*32+c,x)}
for(const f of forms){const out=new Set;
const wk=n=>{const k=n[0];
k=='g'?n[5]?(g=>g?.f&&out.add(g))(cells.get(n[2]*32+n[1])):forms.forEach(g=>g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4]&&out.add(g))
:k=='f'?n[2].forEach(wk)
:k=='b'||k=='n'||k=='p'?(wk(n[k=='p'?1:2]),k=='b'&&wk(n[3])):0};
wk(f.ast);f.d=out}
for(const f of forms){const seen=new Set,st=[...f.d];while(st.length){const g=st.pop();if(g===f){f.circ=1;break}seen.has(g)||(seen.add(g),st.push(...g.d))}}
const get=(c,r)=>{const x=cells.get(r*32+c);return x?.f?x.circ?EC:'v'in x?x.v:x.v=ev(x.ast)??0:x?x.v:null};
const fin=x=>isFinite(x)?x:EU;
const toNum=v=>v===+v?v:v===null?0:v?.e?v:v===!!v?+v:((m=NR.exec(v))?+m[1]/(m[2]?100:1):EV);
const toText=v=>v===v+''?v:v===null?'':v?.e?v:v===!!v?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const toBool=v=>v===!!v?v:v?.e?v:v===null?false:v===+v?v!==0:((u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:EV);
const rank=v=>v===+v?0:v===v+''?1:2;
const z=v=>v===+v?0:v===v+''?'':false;
const ord=(a,b)=>{a===null&&(a=z(b));b===null&&(b=z(a));
const x=rank(a),y=rank(b);if(x!==y)return x<y?-1:1;x==1?(a=a.toLowerCase(),b=b.toLowerCase()):(a=+a,b=+b);return(a>b)-(a<b)};
const rect=n=>n[0]=='g'?n:null;
const all=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o};
const agg=(a,f)=>{const o=[];for(const x of a){const q=rect(x);
if(q){for(const v of all(q)){if(v?.e)return v;v===+v&&o.push(v)}}
else{const v=toNum(ev(x));if(v?.e)return v;o.push(v)}}return f(o)};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x?.e||rank(x)!==rank(v))continue;const o=ord(x,v);
if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const WI=x=>tn(toNum(ev(x)),M.trunc),cnt=(a,lo,hi)=>a.length>=lo&&a.length<=hi;
const vr=a=>{const v=ev(a[0]);return v?.e?v:v===null?EA:rect(a[1])?[v,rect(a[1])]:EV};
const mm=(a,hi)=>agg(a,xs=>xs.reduce((m,x)=>x>m==hi?x:m,xs[0]??0));
const side=(a,left)=>{if(!cnt(a,1,2))return EV;const t=toText(ev(a[0]));if(t?.e)return t;
const n=a[1]?WI(a[1]):1;return n?.e?n:n<0?EV:left?t.slice(0,n):n?t.slice(-n):''};
const part=(a,k)=>{if(!cnt(a,1,1))return EV;const n=tn(toNum(ev(a[0])),M.floor);if(n?.e)return n;
const d=new Date(EP+n*864e5);return n<61||n>2958465?EU:[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={
SUM:a=>agg(a,xs=>fin(xs.reduce((s,x)=>s+x,0))),
AVERAGE:a=>agg(a,xs=>xs.length?fin(xs.reduce((s,x)=>s+x,0)/xs.length):ED),
MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);
if(q){for(const v of all(q))v===+v&&n++;continue}
const v=ev(x);if(v===+v||v===!!v||v===v+''&&!toNum(v)?.e)n++}return n},
IF:a=>{if(!cnt(a,2,3))return EV;const c=toBool(ev(a[0]));return c?.e?c:c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(!cnt(a,3,4))return EV;const r=vr(a);if(r?.e)return r;const[v,q]=r;
const col=WI(a[2]);if(col?.e)return col;const ap=a[3]?toBool(ev(a[3])):true;if(ap?.e)return ap;
if(col<1)return EV;if(col>q[3]-q[1]+1)return ER;
const k=look(v,all([0,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?EA:get(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(!cnt(a,2,3))return EV;const q=rect(a[0]);if(!q)return EV;
let row=WI(a[1]);if(row?.e)return row;let col=1;
if(a[2]){col=WI(a[2]);if(col?.e)return col}
else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1}
if(row<1||col<1)return EV;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return ER;return get(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{if(!cnt(a,2,3))return EV;const r=vr(a);if(r?.e)return r;const[v,q]=r;let t=1;
if(a[2]){t=WI(a[2]);if(t?.e)return t;t=M.sign(t)}
if(q[2]!==q[4]&&q[1]!==q[3])return EA;const k=look(v,all(q),t);return k<0?EA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?all(q):[ev(x)]){const t=toText(v);if(t?.e)return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>cnt(a,1,1)?tn(toText(ev(a[0])),t=>t.length):EV,
DATE:a=>{if(!cnt(a,3,3))return EV;const p=[];
for(const x of a){const v=WI(x);if(v?.e)return v;p.push(v)}
if(p[0]<1900||p[0]>9999)return EU;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;
return s>=61&&s<=2958465?s:EU},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const binary=(op,a,b)=>{
if(op=='&'){const s=toText(a);if(s?.e)return s;const t=toText(b);return t?.e?t:s+t}
if('<=>'.includes(op[0])){if(a?.e)return a;if(b?.e)return b;const o=ord(a,b);
return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=toNum(a);if(x?.e)return x;const y=toNum(b);if(y?.e)return y;
const z={'+':x+y,'-':x-y,'*':x*y,'/':y?x/y:ED}[op];if(z!=null)return z?.e?z:fin(z);
if(!x)return!y?EU:y<0?ED:0;
const p=M.pow(x,y);return p!=p?EU:fin(p)}
const ev=n=>{const k=n[0];
return k=='l'?n[1]:k=='g'?n[5]?get(n[1],n[2]):EV:k=='x'?EN:k=='n'?n[1]=='+'?ev(n[2]):tn(toNum(ev(n[2])),x=>-x):k=='p'?tn(toNum(ev(n[1])),x=>x/100):k=='f'?F[n[1]]?F[n[1]](n[2]):EN:binary(n[1],ev(n[2]),ev(n[3]))};
const fmt=v=>v?.e?v.e:v===!!v?v?'TRUE':'FALSE':v===v+''?JSON.stringify(v):''+v;
return forms.map(x=>x.ref+'\t'+fmt(get(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});
fs.writeFileSync(d+'/values.txt',workbook(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
