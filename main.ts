import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[EV,ED,ER,EN,EA,EU,EC]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(s=>({e:s}));
const isE=v=>v?.e!==undefined,isN=v=>v===+v,isS=v=>v===v+'',isB=v=>v===!!v,M=Math;
const RX=/\s*(?:(\d+(?:\.\d*)?|\.\d+)|("(?:[^"]|"")*")|(\$?[A-Za-z_][\w.$]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y,NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const cr=s=>[s.charCodeAt()-64,+s.slice(1)];const parse=src=>{const ts=[];let m,i=0;RX.lastIndex=0;
while(m=RX.exec(src))ts.push(m);
const op=v=>ts[i]?.[4]===v,P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pr=()=>{const t=ts[i++];if(t[1])return['v',+t[1]];if(t[2])return['v',t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){const w=t[3];
if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(ex(1));i++;return['f',w.toUpperCase(),a]}
const s=w.replaceAll('$','');
if(/^[A-Z][1-9]\d{0,2}$/.test(s)){const[c,r]=cr(s);
if(op(':')){i++;const[c2,r2]=cr(ts[i++][3].replaceAll('$',''));return['r',M.min(c,c2),M.min(r,r2),M.max(c,c2),M.max(r,r2),0]}
return['r',c,r,c,r,1]}
const u=w.toUpperCase();return u=='TRUE'?['v',true]:u=='FALSE'?['v',false]:['x']}
const e=ex(1);i++;return e};
const un=()=>{let a=op('-')||op('+')?['u',ts[i++][4],un()]:pr();for(;op('%');i++)a=['p',a];return a};
const ex=mn=>{let a=un();while(P[ts[i]?.[4]]>=mn){const o=ts[i++][4];a=['b',o,a,ex(P[o]+1)]}return a};
return ex(1)};const solve=text=>{const C=new Map(),F=[];let m,u;
for(const line of text.split('\n')){if(!line)continue;
const[ref,raw]=line.split('\t'),[c,r]=cr(ref),x={c,r,ref};
if(raw[0]=='='){x.f=1;x.ast=parse(raw.slice(1));F.push(x)}
else x.v=raw[0]=="'"?raw.slice(1):raw=='TRUE'?true:raw=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(raw)?+raw:raw;
C.set(r*64+c,x)}
const D=new Map();
const cl=(n,out)=>{if(n[0]=='r'){if(n[5]){const g=C.get(n[2]*64+n[1]);g?.f&&out.add(g)}else F.forEach(g=>g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4]&&out.add(g))}
else if(n[0]=='f')n[2].forEach(a=>cl(a,out));else if(n[0]=='b'){cl(n[2],out);cl(n[3],out)}
else if(n[0]=='u')cl(n[2],out);else if(n[0]=='p')cl(n[1],out)};
for(const f of F){const s=new Set();cl(f.ast,s);D.set(f,s)}
for(const f of F){const seen=new Set(),st=[...D.get(f)];
while(st.length){const g=st.pop();if(g===f){f.circ=1;break}seen.has(g)||(seen.add(g),st.push(...D.get(g)))}}
const val=(c,r)=>{const x=C.get(r*64+c);return!x?null:!x.f?x.v:x.circ?EC:'v'in x?x.v:(x.v=ev(x.ast))??0},fin=x=>isFinite(x)?x:EU;
const tn=v=>isN(v)?v:v===null?0:isE(v)?v:isB(v)?+v:((m=NR.exec(v))?+m[1]/(m[2]?100:1):EV),tt=v=>isS(v)?v:v===null?'':isE(v)?v:isB(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15)),tb=v=>isB(v)?v:isE(v)?v:v===null?false:isN(v)?v!==0:((u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:EV),rk=v=>isN(v)?0:isS(v)?1:2;
const cmp=(a,b)=>{a===null&&(a=isN(b)?0:isS(b)?'':false);b===null&&(b=isN(a)?0:isS(a)?'':false);
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
x==1?(a=a.toLowerCase(),b=b.toLowerCase()):(a=+a,b=+b);return(a>b)-(a<b)};
const rv=n=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(val(c,r));return o};
const agg=(args,fn)=>{const ns=[];for(const a of args){if(a[0]=='r'){for(const v of rv(a)){if(isE(v))return v;isN(v)&&ns.push(v)}}
else{const v=tn(ev(a));if(isE(v))return v;ns.push(v)}}return fn(ns)};
const fi=(nd,l,md)=>{let f=-1;
for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(nd))continue;const o=cmp(x,nd);
if(!md){if(!o)return k}else if(md>0?o<=0:o>=0)f=k;else break}
return f};
const ia=a=>te(tn(ev(a)),M.trunc),EP=Date.UTC(1899,11,30),cnt=(a,lo,hi)=>a.length>=lo&&a.length<=hi,te=(v,f)=>isE(v)?v:f(v),wd=q=>q[3]-q[1]+1,ht=q=>q[4]-q[2]+1,sm=xs=>xs.reduce((s,x)=>s+x,0),mm=(a,hi)=>agg(a,xs=>xs.reduce((m,x)=>x>m==hi?x:m,xs[0]??0));
const lh=args=>{const v=ev(args[0]);return isE(v)?v:v===null?EA:args[1][0]!='r'?EV:[v,args[1]]};
const st=(args,left)=>{if(!cnt(args,1,2))return EV;const t=tt(ev(args[0]));if(isE(t))return t;
const n=args[1]?ia(args[1]):1;return isE(n)?n:n<0?EV:left?t.slice(0,n):n?t.slice(-n):''};
const dp=(args,k)=>{if(!cnt(args,1,1))return EV;const raw=tn(ev(args[0]));if(isE(raw))return raw;
const n=M.floor(raw);if(n<61||n>2958465)return EU;const d=new Date(EP+n*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const FN={SUM:a=>agg(a,xs=>fin(sm(xs))),AVERAGE:a=>agg(a,xs=>xs.length?fin(sm(xs)/xs.length):ED),MIN:a=>mm(a,0),MAX:a=>mm(a,1),COUNT:a=>{let n=0;
for(const x of a){if(x[0]=='r'){for(const v of rv(x))isN(v)&&n++}
else{const v=ev(x);(isN(v)||isB(v)||isS(v)&&!isE(tn(v)))&&n++}}
return n},IF:a=>{if(!cnt(a,2,3))return EV;const c=tb(ev(a[0]));return isE(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(!cnt(a,3,4))return EV;const h=lh(a);if(isE(h))return h;const[nd,q]=h,col=ia(a[2]);if(isE(col))return col;const ap=a[3]?tb(ev(a[3])):true;if(isE(ap))return ap;if(col<1)return EV;if(col>wd(q))return ER;const fc=[];for(let r=q[2];r<=q[4];r++)fc.push(val(q[1],r));const k=fi(nd,fc,ap?1:0);return k<0?EA:val(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(!cnt(a,2,3)||a[0][0]!='r')return EV;const q=a[0];let row=ia(a[1]);if(isE(row))return row;let col=1;if(a[2]){col=ia(a[2]);if(isE(col))return col}else if(q[2]==q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return EV;if(row>ht(q)||col>wd(q))return ER;return val(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{if(!cnt(a,2,3))return EV;const h=lh(a);if(isE(h))return h;const[nd,q]=h;let md=1;if(a[2]){md=ia(a[2]);if(isE(md))return md;md=M.sign(md)}if(q[1]!=q[3]&&q[2]!=q[4])return EA;const k=fi(nd,rv(q),md);return k<0?EA:k+1},CONCAT:a=>{let s='';for(const x of a)for(const v of x[0]=='r'?rv(x):[ev(x)]){const t=tt(v);if(isE(t))return t;s+=t}return s},
LEFT:a=>st(a,1),RIGHT:a=>st(a,0),LEN:a=>cnt(a,1,1)?te(tt(ev(a[0])),t=>t.length):EV,
DATE:a=>{if(!cnt(a,3,3))return EV;const p=a.map(ia);if(p.some(isE))return p.find(isE);
if(p[0]<1900||p[0]>9999)return EU;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;
return s>=61&&s<=2958465?s:EU},YEAR:a=>dp(a,0),MONTH:a=>dp(a,1),DAY:a=>dp(a,2)};
const bin=(op,a,b)=>{if(op=='&'){const s=tt(a);if(isE(s))return s;const t=tt(b);return isE(t)?t:s+t}if('=<>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=cmp(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}const x=tn(a);if(isE(x))return x;const y=tn(b);if(isE(y))return y;const z={'+':x+y,'-':x-y,'*':x*y,'/':y?x/y:ED}[op];if(z!==undefined)return isE(z)?z:fin(z);if(!x)return!y?EU:y<0?ED:0;const p=M.pow(x,y);return p!=p?EU:fin(p)};
const ev=n=>{const k=n[0];return k=='v'?n[1]:k=='r'?n[5]?val(n[1],n[2]):EV:k=='x'?EN:k=='u'?n[1]=='+'?ev(n[2]):te(tn(ev(n[2])),v=>-v):k=='p'?te(tn(ev(n[1])),v=>v/100):k=='f'?FN[n[1]]?FN[n[1]](n[2]):EN:bin(n[1],ev(n[2]),ev(n[3]))};
const rd=v=>isE(v)?v.e:isB(v)?v?'TRUE':'FALSE':isS(v)?JSON.stringify(v):''+v;return F.map(f=>f.ref+'\t'+rd(val(f.c,f.r))+'\n').join('')};
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',solve(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
