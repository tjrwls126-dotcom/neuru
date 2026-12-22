import {B,START,LANES,SEAS,NAMES,RANKS,FEST,RIVALS,aff,SPECIES,GR,TRAITS,TICKETS,CAP,FRL} from './data.js';
export const W=12,H=16,DAY=40,SEASON=24,YEAR=96;
export const rnd=g=>{g.seed=(g.seed+0x6D2B79F5)|0;let t=Math.imul(g.seed^g.seed>>>15,1|g.seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const ri=(g,a,b)=>a+Math.floor(rnd(g)*(b-a+1)),pick=(g,a)=>a[Math.floor(rnd(g)*a.length)];
const AREA=[[3,5,8,11],[2,4,9,12],[1,3,10,13],[0,1,11,14],[0,0,11,15]];
export const EXPAND=[0,4000,16000,48000,120000];
export const inLand=(g,x,y)=>{const a=AREA[g.land];if(x<a[0]||y<a[1]||x>a[2]||y>a[3])return false;const c=(x===a[0]||x===a[2])&&(y===a[1]||y===a[3]);return !c};
export const day=g=>Math.floor(g.t/DAY),year=g=>Math.floor(day(g)/YEAR)+1,season=g=>Math.floor(day(g)%YEAR/SEASON);
const ev=(g,k,o={})=>{g.ev.push({k,...o});if(g.ev.length>60)g.ev.shift()};
const log=(g,s)=>{g.log.unshift({d:day(g),s});g.log.length=Math.min(g.log.length,60)};
export const bOf=(g,id)=>g.b.find(b=>b.id===id),pOf=(g,id)=>g.p.find(p=>p.id===id);
export const at=(g,x,y)=>g.b.find(b=>{const s=B[b.k].size;return x>=b.x&&y>=b.y&&x<b.x+s&&y<b.y+s});
const gap=(a,b)=>{const s=B[a.k].size,t=B[b.k].size;return Math.max(Math.max(a.x-(b.x+t-1),b.x-(a.x+s-1)),Math.max(a.y-(b.y+t-1),b.y-(a.y+s-1)))};
const rollTr=(g,n)=>{const a=[];while(a.length<n){const i=ri(g,0,TRAITS.length-1);if(!a.includes(i))a.push(i)}return a};
const grow=(p,i,n)=>{const c=GR[p.gr].cap;if(p.st[i]<c)p.st[i]=Math.min(c,p.st[i]+n)};
export const trSum=(g,k)=>g.p.reduce((s,p)=>s+p.tr.reduce((a,i)=>a+(TRAITS[i].k===k?TRAITS[i].v:0),0),0);
export const eff=(g,p,b)=>{const d=B[b.k];return GR[p.gr].eff*(.6+Math.min(1.4,p.st[d.js]/(d.jn*3+20)))*(1+p.jl*.03)+p.tr.reduce((a,i)=>a+(TRAITS[i].k===d.cat?TRAITS[i].v:0),0)};
export const staff=(g,b)=>1+g.p.reduce((s,p)=>s+(p.job===b.id?eff(g,p,b):0),0);
export const frLv=(g,n)=>FRL.filter(v=>(g.fr[n]||0)>=v).length;
export const bst=(g,c)=>{let v=SEAS[g.sea].boost[c]||1;for(const n in SEAS)if(SEAS[n].boost[c]&&frLv(g,n)>=3)v+=.08;return v};
export const stars=g=>Object.keys(SEAS).reduce((s,n)=>s+frLv(g,n),0);export const tkCost=(g,t)=>Math.round(TICKETS[t].cost*(1+.4*(g.rank-1))*(1+Math.min(3,g.cnt.rec*.015))/50)*50;
export const cap=g=>CAP[g.rank];export const seasOpen=g=>Object.keys(SEAS).filter(k=>SEAS[k].rank<=g.rank);
function befriend(g,n,v){const a=frLv(g,n);g.fr[n]=Math.min(120,(g.fr[n]||0)+v);const b=frLv(g,n);if(b>a){const k=Object.keys(B).find(k=>B[k].nat===n);if(b>=2&&!g.known.includes(k))g.known.push(k);g.tk[b>2?2:b-1]++;ev(g,'fr',{n,lv:b,b:b===2?k:null});log(g,SEAS[n].name+'과(와) 더 가까운 사이가 되었다')}}
export function person(g,o={}){const used=new Set(g.p.map(p=>p.name));const free=NAMES.filter(n=>!used.has(n));const G=GR[o.gr??0],q=G.st*(1+.06*(year(g)-1));
 return{gr:0,tr:rollTr(g,G.tr),nat:g.sea||'kr',id:g.nid++,name:free.length?pick(g,free):pick(g,NAMES)+ri(g,2,9),sp:ri(g,0,SPECIES.length-1),col:ri(g,0,7),born:day(g)-ri(g,96,240),st:[0,1,2,3].map(()=>Math.round(q*(.8+rnd(g)*.5))),need:{food:40,shop:20,learn:20,rest:20,play:30},money:ri(g,80,200),job:0,jl:0,worked:-1,home:0,x:0,y:0,path:[],s:'idle',w:0,to:0,rel:{},mate:0,kin:[],happy:50,wish:null,...o}}
export function newGame(seed=Date.now()|0,legacy=null){const g={v:2,tk:[2,0,0],fr:{},voice:{},qi:0,q:null,vq:null,cnt:{rec:0,sail:0,up:0,study:0},pity:0,cand:null,seed,t:0,nid:1,money:3200+(legacy?.money||0),pts:[12,12,12,12],land:0,rank:1,mood:60,sea:'kr',b:[],p:[],vis:[],known:[...START],lanes:legacy?.lanes||[],active:[],charm:0,ev:[],log:[],ask:[],tool:[1,1,1,1],hist:[],wins:0,inc:0,gen:legacy?(legacy.gen+1):1,stats:{births:0,weds:0,left:0,earned:0}};
 put(g,'hut',5,7,1);put(g,'porridge',7,7,1);put(g,'net',7,9,1);const p=person(g,{gr:1});p.st=p.st.map(v=>Math.max(9,v));p.home=g.b[0].id;p.x=5;p.y=8;g.p.push(p);recalc(g);ev(g,'hello');log(g,p.name+'이(가) 느루의 등에 첫 살림을 차렸다');return g}
export function migrate(g){if(g.v>=2)return g;g.v=2;Object.assign(g,{tk:[3,1,0],fr:{},voice:{},qi:0,q:null,vq:null,cnt:{rec:0,sail:1,up:0,study:Math.max(0,g.known.length-8)},pity:0,cand:null,sea:'kr',vis:[],ask:g.ask.filter(a=>a.k==='wed'||a.k==='fest')});if(!g.known.includes('inn'))g.known.push('inn');for(const p of g.p){const v=Math.max(...p.st);p.gr=v<20?0:v<35?1:v<60?2:3;p.tr=rollTr(g,GR[p.gr].tr);p.nat='kr'}g.log.unshift({d:day(g),s:'느루가 여러 나라로 가는 뱃길을 떠올렸다'});recalc(g);return g}
function put(g,k,x,y,free){const b={id:g.nid++,k,x,y,lv:1,xp:0,use:0,bonus:0,ap:0,wait:free?0:DAY*(B[k].cat==='deco'?0:B[k].size),goal:0,earn:0};g.b.push(b);return b}
export function canPlace(g,k,x,y,skip){const s=B[k].size;for(let i=0;i<s;i++)for(let j=0;j<s;j++){if(!inLand(g,x+i,y+j))return false;const o=at(g,x+i,y+j);if(o&&o.id!==skip)return false}return true}
export const costOf=(g,k)=>Math.round(B[k].cost*(B[k].cat==='deco'?1:1+.18*g.b.filter(b=>b.k===k).length)/10)*10;
export function place(g,k,x,y){const c=costOf(g,k);if(g.money<c||!g.known.includes(k)||!canPlace(g,k,x,y))return null;g.money-=c;const b=put(g,k,x,y);if(B[k].stat>=0)for(const p of g.p)grow(p,B[k].stat,1);recalc(g);ev(g,'built',{id:b.id});return b}
export function undo(g,id,c){const b=bOf(g,id);if(!b||g.p.some(p=>p.home===id||p.job===id))return false;g.b=g.b.filter(q=>q!==b);g.money+=c;if(B[b.k].stat>=0)for(const p of g.p)p.st[B[b.k].stat]=Math.max(0,p.st[B[b.k].stat]-1);recalc(g);return true}
export function move(g,id,x,y){const b=bOf(g,id);if(!b||!canPlace(g,b.k,x,y,id))return false;b.x=x;b.y=y;for(const p of[...g.p,...g.vis]){p.path=[];if(p.s!=='idle'){p.s='idle';p.w=2}}recalc(g);return true}
export function remove(g,id){const b=bOf(g,id);if(!b||g.p.some(p=>p.home===id))return false;g.money+=Math.round(B[b.k].cost*.4);g.b=g.b.filter(q=>q!==b);for(const p of g.p){if(p.job===id){p.job=0;p.jl=0}if(p.to===id){p.s='idle';p.path=[]}}recalc(g);return true}
export function appeal(g,b){const d=B[b.k];if(d.cat==='deco')return d.base;let s=d.base+(b.lv-1)*6+b.bonus,syn=0,de=0;for(const o of g.b){if(o===b||gap(b,o)>(d.size>1?2:1))continue;const e=B[o.k];if(e.cat==='deco')de+=e.base;else syn+=aff(d.cat,e.cat)*4-(o.k===b.k&&d.cat!=='home'?5:0)}
 return Math.max(1,Math.round(s+syn+Math.min(de,22+b.lv*4)))}
export function preview(g,k,x,y,skip){const old=g.b;const me={id:-1,k,x,y,lv:1,bonus:0};const src=skip?bOf(g,skip):null;if(src){me.lv=src.lv;me.bonus=src.bonus}g.b=old.filter(b=>b.id!==skip);const near=g.b.filter(o=>B[o.k].cat!=='deco'&&gap(me,o)<=(Math.max(B[k].size,B[o.k].size)>1?2:1)).map(o=>({id:o.id,v:B[k].cat==='deco'?1:aff(B[k].cat,B[o.k].cat)}));g.b.push(me);const r={ap:appeal(g,me),near,lanes:lanesNow(g).filter(i=>!g.active.includes(i))};g.b=old;return r}
function lanesNow(g){const out=[];for(const l of LANES){const c=l.need.map(k=>g.b.filter(b=>b.k===k));if(c.some(a=>!a.length))continue;if(c[0].some(a=>c[1].some(b=>gap(a,b)<=3&&c[2].some(d=>gap(a,d)<=3&&gap(b,d)<=3))))out.push(l.id)}return out}
export function recalc(g){g.active=lanesNow(g);for(const i of g.active)if(!g.lanes.includes(i)){g.lanes.push(i);g.pts=g.pts.map(v=>v+6);g.money+=300;ev(g,'lane',{i});log(g,'새 골목 이름이 생겼다: '+LANES[i].name)}
 const hot=new Set(g.active.flatMap(i=>LANES[i].need));let c=0;for(const b of g.b){b.ap=appeal(g,b)+(hot.has(b.k)&&B[b.k].cat!=='deco'?10:0);if(B[b.k].cat!=='deco')c+=b.ap}g.charm=Math.round(c+g.active.length*12)}
export const nextRank=g=>RANKS[g.rank+1];
export const resCost=k=>{const d=B[k];return [0,1,2,3].map(i=>i===(d.pt<0?1:d.pt)?d.rank*d.rank*7+14:i===((d.stat+5)%4)?d.rank*d.rank*5+6:0)};
export function research(g,k){const c=resCost(k);if(g.known.includes(k)||B[k].nat||B[k].rank>g.rank||c.some((v,i)=>g.pts[i]<v))return false;c.forEach((v,i)=>g.pts[i]-=v);g.known.push(k);g.cnt.study++;ev(g,'learned',{b:k});log(g,B[k].name+' 짓는 법을 익혔다');return true}
export const upCost=b=>[b.lv*12,0];
export function upgrade(g,id){const b=bOf(g,id),d=B[b.k],[c,e]=upCost(b),i=d.pt<0?1:d.pt;if(g.pts[i]<c||g.pts[0]<(i===0?c+e:e)||b.lv>=10)return false;g.pts[i]-=c;g.pts[0]-=e;b.lv++;g.cnt.up++;recalc(g);ev(g,'up',{id});return true}
export function gift(g,pid,i){const p=pOf(g,pid);if(!p||g.tool[i]<1)return false;g.tool[i]--;grow(p,i,4+g.rank);p.happy=Math.min(100,p.happy+8);ev(g,'gift',{p:pid});return true}
export function buyGift(g,i){const c=150*g.rank;if(g.money<c)return false;g.money-=c;g.tool[i]++;return true}
export function expand(g){const c=EXPAND[g.land+1];if(!c||g.money<c)return false;g.money-=c;g.land++;ev(g,'land');log(g,'느루가 기지개를 켜자 등이 넓어졌다');return true}
export const homes=g=>g.b.filter(b=>B[b.k].cat==='home'&&!b.wait);
const adult=(g,p)=>day(g)-p.born>=96;export const ageOf=(g,p)=>Math.floor((day(g)-p.born)/YEAR*8)+4;
export const emptyHome=g=>homes(g).find(h=>!g.p.some(p=>p.home===h.id));
export const slots=b=>B[b.k].js<0||B[b.k].cat==='deco'?0:(B[b.k].cat==='work'?2:1)+(b.lv>=4?1:0)+(B[b.k].size>1?1:0);
export const wage=(g,b)=>Math.round((26+B[b.k].rank*16)*(1+b.ap/120)*(B[b.k].cat==='work'?bst(g,'work')*1.35:1));
export function hire(g,pid,bid){const p=pOf(g,pid),b=bOf(g,bid);if(!p||!b||!adult(g,p)||b.wait||g.p.filter(q=>q.job===bid).length>=slots(b)||p.st[B[b.k].js]<B[b.k].jn)return false;p.job=bid;p.jl=1;ev(g,'job',{p:pid,id:bid});return true}
export function assign(g,pid,bid){const p=pOf(g,pid),b=bOf(g,bid);if(!p||!b||b.wait||!adult(g,p)||p.st[B[b.k].js]<B[b.k].jn)return false;const w=g.p.filter(q=>q.job===bid&&q!==p);if(w.length>=slots(b)){const o=w.sort((x,y)=>eff(g,x,b)-eff(g,y,b))[0];o.job=0;o.jl=0;o.pin=0}if(p.job!==bid){p.job=bid;p.jl=1}p.pin=1;ev(g,'job',{p:pid,id:bid});return true}
export const isAdult=(g,p)=>adult(g,p);
const mk=(g,t,o={})=>{let r=rnd(g)*100,i=0;const P=TICKETS[t].p;while(i<5&&(r-=P[i])>=0)i++;return person(g,{gr:i,nat:pick(g,seasOpen(g)),...o})};
export function recruit(g,t){if(g.cand)return false;if(g.tk[t]>0)g.tk[t]--;else if(g.money>=tkCost(g,t))g.money-=tkCost(g,t);else return false;const l=[mk(g,t),mk(g,t),mk(g,t)];if(t===2){if(l.some(p=>p.gr>=4))g.pity=0;else if(++g.pity>=10){l[0]=person(g,{gr:4,nat:l[0].nat});g.pity=0}}l.forEach(p=>{p.born=day(g)-ri(g,100,220)});g.cand=l;return true}
export const adults=g=>g.p.filter(p=>adult(g,p)).length;
export const room=g=>adults(g)<cap(g)&&!!emptyHome(g);
function settle(g,p){const h=emptyHome(g);p.home=h.id;p.x=h.x;p.y=Math.min(H-1,h.y+1);p.s='idle';p.path=[];p.born=Math.min(p.born,day(g)-96);g.p.push(p);ev(g,'in',{p:p.id});log(g,p.name+'이(가) 이사 왔다 ('+GR[p.gr].n+'급)')}
export function takeCand(g,i){if(!g.cand)return false;if(i==null){g.cand=null;return true}if(!room(g))return false;settle(g,g.cand[i]);g.cand=null;g.cnt.rec++;return true}
export function family(g,p){const m=p.mate&&pOf(g,p.mate);return{mate:m||null,kids:g.p.filter(c=>!adult(g,c)&&c.home===p.home&&c.kin.includes(p.id))}}
export function farewell(g,pid){const p=pOf(g,pid);if(!p||g.p.filter(q=>adult(g,q)).length<2)return false;const f=family(g,p),i=p.st.indexOf(Math.max(...p.st));g.tool[i]+=1+p.gr;g.pts[1]+=2+p.gr;if(f.mate)f.mate.happy=Math.max(10,f.mate.happy-25);else for(const c of f.kids)leg(g,c);log(g,p.name+'이(가) 선물을 남기고 고향으로 돌아갔다');leg(g,p);ev(g,'bye',{n:p.name});return true}
export const promoCost=p=>[40,90,220,0,0,0][p.gr];
export const canPromo=p=>p.gr<3&&p.jl>=5&&Math.max(...p.st)>=GR[p.gr].cap*.85;
export function promote(g,pid){const p=pOf(g,pid);if(!p||!canPromo(p)||g.pts[1]<promoCost(p))return false;g.pts[1]-=promoCost(p);p.gr++;while(p.tr.length<GR[p.gr].tr){const i=ri(g,0,TRAITS.length-1);if(!p.tr.includes(i))p.tr.push(i)}p.st=p.st.map(v=>Math.round(v*1.15));p.happy=100;ev(g,'promote',{p:pid});return true}
// 손님 목소리와 길라잡이
export const VC=['food','shop','learn','rest','play','stay'];
export const count=(g,c)=>c==='staff'?g.p.filter(p=>p.job).length:g.b.filter(b=>B[b.k].cat===c&&!b.wait).length;
const want=(g,c)=>c==='deco'?2+g.rank*2:c==='staff'?Math.min(g.b.reduce((s,b)=>s+slots(b),0),Math.floor(g.p.length*.5)):Math.round(.5+g.rank*.4)+(SEAS[g.sea].fav.includes(c)?1:0);
function comment(g,p){if(p.say>g.t-60||rnd(g)>.4)return;const l=[...VC,'deco','staff'].filter(c=>count(g,c)<want(g,c));p.say=g.t;if(l.length&&rnd(g)<.65){p.sc=pick(g,l);p.sg=0;g.voice[p.sc]=(g.voice[p.sc]||0)+1;if(g.voice[p.sc]>=3&&!g.vq&&g.qi>=3){g.vq={c:p.sc,goal:count(g,p.sc)+(p.sc==='deco'?4:1),nat:g.sea};g.voice={};ev(g,'voice',{c:p.sc})}}else{const best=g.b.filter(b=>VC.includes(B[b.k].cat)).sort((a,b)=>b.ap-a.ap)[0];p.sc=best?B[best.k].cat:'food';p.sg=1}}
const V={homes:g=>homes(g).length,rec:g=>g.cnt.rec,jobs:g=>g.p.filter(p=>p.job).length,lane:g=>g.lanes.length,study:g=>g.cnt.study,rank:g=>g.rank,deco:g=>count(g,'deco'),up:g=>g.cnt.up,sail:g=>g.cnt.sail,stall:g=>g.b.filter(b=>b.k==='stall'&&!b.wait).length,inn:g=>count(g,'stay'),charm:g=>g.charm,pop:g=>g.p.length,earn:g=>g.stats.earned,grade:g=>g.p.filter(p=>p.gr>=2).length,fr:g=>Object.keys(SEAS).reduce((s,n)=>s+frLv(g,n),0),top:g=>Math.max(0,...g.p.map(p=>p.gr))};
const Q=[['homes',2,'조가비 집을 한 채 더 지으세요','빈집이 있어야 새 주민이 와요',400,[1,0,0]],['rec',1,'모집에서 새 주민을 맞이하세요','초대장을 보내면 세 명이 찾아와요',500,[1,0,0]],['stall',1,'표류물 가게를 지으세요','장터 건물은 손님 주머니를 열어요',500,[0,0,0]],['jobs',2,'주민 2명을 취직시키세요','일꾼의 등급이 높을수록 가게가 더 벌어요',600,[1,0,0]],['lane',1,'첫 골목을 만들어 보세요','미역죽집, 그물 수선소, 표류물 가게를 가까이 모아요',800,[1,0,0]],['inn',1,'파도 여인숙을 지으세요','먼 나라 손님은 묵을 곳을 찾아요',700,[1,0,0]],['study',1,'연구로 새 건물을 익히세요','위쪽 점수를 누르면 모으는 법이 나와요',700,[1,0,0]],['rank',2,'조가비 마을로 키우세요','수첩에서 조건을 볼 수 있어요',900,[0,1,0]],['sail',1,'다른 나라로 떠나 보세요','철이 바뀔 때 지도에서 골라요',900,[1,0,0]],['deco',5,'꾸밈을 5개 놓으세요','건물 바로 옆에 두면 매력이 올라요',900,[1,0,0]],['up',2,'건물을 2번 다듬으세요','건물을 누르고 다듬기를 고르세요',1000,[1,0,0]],['rank',3,'물결 마을로 키우세요','주민, 매력, 골목이 모두 필요해요',1800,[0,1,0]],['grade',2,'A급 이상 주민 2명을 모으세요','은빛 초대장이나 승급을 노려 보세요',2000,[0,1,0]],['fr',2,'나라와 우호 별을 2개 모으세요','손님을 만족시키면 우호가 쌓여요',2500,[0,1,0]],['rank',4,'등불 마을로 키우세요','새 나라 이집트로 갈 수 있어요',4000,[0,1,0]],['top',3,'S급 이상 주민을 한 명 맞이하세요','등급이 높으면 가게 수입이 크게 늘어요',5000,[0,0,1]]];
const DY={lane:['새 골목을 찾으세요','수첩의 골목 도감에 실마리가 있어요'],charm:['마을 매력을 올리세요','다듬기, 꾸밈, 어울리는 배치가 좋아요'],earn:['가게에서 돈을 버세요','높은 등급 주민을 비싼 가게에 맡겨 보세요'],up:['건물을 다듬으세요','점수를 써서 레벨을 올려요'],fr:['나라와 우호 별을 늘리세요','한 나라에 머물며 손님의 부탁을 들어줘요'],rec:['새 주민을 모집하세요','정원이 차면 작별도 생각해 보세요']};
export function quest(g){if(g.qi<Q.length){const[k,n,t,h,m,tk]=Q[g.qi];return{t,h,a:Math.min(n,V[k](g)),b:n,m,tk,k}}
 if(!g.q){const v=k=>V[k](g),o=[];if(g.lanes.length<LANES.length)o.push(['lane',v('lane')+1]);o.push(['charm',Math.ceil(v('charm')*1.12/10)*10],['earn',Math.round((v('earn')+Math.max(4000,(g.hist.at(-1)?.inc||4000)*1.3))/100)*100],['up',v('up')+3],['rec',v('rec')+2]);if(v('fr')<24)o.push(['fr',v('fr')+1]);const c=o.filter(x=>x[0]!==g.lq);const x=pick(g,c);g.q={k:x[0],n:x[1],from:v(x[0])}}
 const q=g.q,z=g.rank;return{t:DY[q.k][0],h:DY[q.k][1],a:Math.min(q.n-q.from,V[q.k](g)-q.from),b:q.n-q.from,m:Math.round(700*z**1.5/100)*100,tk:z>=6&&g.qi%4===0?[0,0,1]:g.qi%2?[0,1,0]:[2,0,0],k:q.k}}
const reward=(g,m,tk,p)=>{g.money+=m;tk.forEach((n,i)=>g.tk[i]+=n);g.pts=g.pts.map(v=>v+p)};
export function claim(g){const q=quest(g);if(q.a<q.b)return null;reward(g,q.m,q.tk,3+g.rank);g.lq=q.k;g.q=null;g.qi++;return q}
export function vquest(g){const v=g.vq;if(!v)return null;const n=v.c==='deco'?4:1,a=count(g,v.c)-(v.goal-n);return{c:v.c,nat:v.nat,a:Math.max(0,Math.min(n,a)),b:n,m:Math.round(450*g.rank**1.45/50)*50,tk:g.rank>=4&&g.t%3===0?[0,1,0]:[1,0,0]}}
export function vclaim(g){const q=vquest(g);if(!q||q.a<q.b)return null;g.vq=null;g.voice={};reward(g,q.m,q.tk,4+g.rank);befriend(g,q.nat,8);g.fame=day(g)+12;return q}
function route(g,p,b){const s=B[b.k].size,sx=Math.round(p.x),sy=Math.round(p.y),prev=new Map([[sy*W+sx,-1]]),q=[[sx,sy]];const hit=(x,y)=>x>=b.x-1&&y>=b.y-1&&x<=b.x+s&&y<=b.y+s&&((x>=b.x&&x<b.x+s)||(y>=b.y&&y<b.y+s));
 for(let i=0;i<q.length;i++){const[x,y]=q[i];if(hit(x,y)){const r=[];let k=y*W+x;while(prev.get(k)!==-1){r.unshift([k%W,Math.floor(k/W)]);k=prev.get(k)}return r}
 for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=ny*W+nx;if(nx<0||ny<0||nx>=W||ny>=H||prev.has(k)||!inLand(g,nx,ny))continue;const o=at(g,nx,ny);if(o&&B[o.k].cat!=='deco')continue;prev.set(k,y*W+x);q.push([nx,ny])}}return null}
function go(g,p,b,s){const r=route(g,p,b);if(!r)return false;p.path=r;p.to=b.id;p.s=s;return true}
function choose(g,p,guest){const hr=g.t%DAY;if(!guest){if(p.job&&p.worked!==day(g)){const b=bOf(g,p.job);if(b&&go(g,p,b,'work'))return}if(hr>31){const h=bOf(g,p.home);if(h&&go(g,p,h,'home'))return}}
 let best=null,bs=0;for(const b of g.b){const d=B[b.k];if(!(d.cat in p.need)||b.wait||p.money<d.price)continue;const v=(p.need[d.cat]+8)*(b.ap+12)*bst(g,d.cat)/(6+Math.abs(b.x-p.x)+Math.abs(b.y-p.y))*(.6+rnd(g)*.8);if(v>bs){bs=v;best=b}}
 if(best&&go(g,p,best,'use'))return;if(guest){comment(g,p);p.left-=.5;if(p.left<=0)p.bye=1}p.w=6}
function use(g,p,b,guest){const d=B[b.k],m=bst(g,d.cat),base=Math.min(p.money,Math.round(d.price*(1+b.ap/150)));const got=Math.round(base*staff(g,b)*m*(guest?SEAS[g.sea].spend*(1+frLv(g,g.sea)*.06):1));p.money-=base;g.money+=got;g.inc+=got;g.stats.earned+=got;b.earn+=got;b.use++;b.xp++;p.need[d.cat]=0;p.money=Math.round(p.money);if(got)ev(g,'coin',{x:b.x+d.size/2-.5,y:b.y,n:got});
 if(d.pt>=0&&rnd(g)<(.34+b.lv*.03+Math.min(.3,trSum(g,'pt')))*(SEAS[g.sea].pt||1)){g.pts[d.pt]+=m>1.5?2:1;ev(g,'pt',{x:b.x+d.size/2-.5,y:b.y,i:d.pt})}
 if(b.xp>=b.lv*14&&b.lv<10){b.xp=0;b.lv++;recalc(g);ev(g,'up',{id:b.id})}
 if(!guest){if(d.stat>=0&&rnd(g)<.3)grow(p,d.stat,1);p.happy=Math.min(100,p.happy+1+b.ap/40);for(const q of g.p)if(q!==p&&(q.to===b.id&&q.s!=='idle'))bond(g,p,q,4)}else{p.like=(p.like||0)+b.ap;comment(g,p)}goals(g,b)}
export const goalText=b=>[['매력 '+(B[b.k].base+14)+' 달성',b.ap>=B[b.k].base+14],['손님 40번 맞이',b.use>=40],['레벨 5 달성',b.lv>=5]][b.goal]||null;
function goals(g,b){const t=goalText(b);if(!t||!t[1])return;b.goal++;b.bonus+=3;const n=Math.round(B[b.k].cost*.25);g.money+=n;const i=ri(g,0,3);g.tool[i]++;ev(g,'goal',{id:b.id,n});recalc(g)}
function bond(g,p,q,n){n*=(SEAS[g.sea].bond||1)*.5;const v=Math.min(100,(p.rel[q.id]||0)+n);p.rel[q.id]=v;q.rel[p.id]=v;if(v>=70&&!p.mate&&!q.mate&&adult(g,p)&&adult(g,q)&&!p.kin.includes(q.id)&&!q.kin.includes(p.id)&&!g.ask.some(a=>a.k==='wed')&&!(p.no||[]).includes(q.id)){g.ask.push({k:'wed',a:p.id,b:q.id})}}
function walk(p,sp){if(!p.path.length)return true;const[x,y]=p.path[0],dx=x-p.x,dy=y-p.y,d=Math.abs(dx)+Math.abs(dy);if(d<=sp){p.x=x;p.y=y;p.path.shift()}else{p.x+=Math.sign(dx)*Math.min(sp,Math.abs(dx));if(!dx)p.y+=Math.sign(dy)*Math.min(sp,Math.abs(dy))}if(dx)p.f=Math.sign(dx);return !p.path.length}
function act(g,p,guest){if(p.w>0){p.w--;return}const b=p.to&&bOf(g,p.to);if(p.s==='idle')return choose(g,p,guest);if(!b){p.s='idle';return}
 if(!p.s.endsWith('!')){if(walk(p,.22)){p.w=p.s==='work'?12:p.s==='home'?8:5;p.s+='!'}return}
 if(p.s==='use!')use(g,p,b,guest);else if(p.s==='work!'){p.worked=day(g);p.money+=Math.round(wage(g,b)*(1+(p.jl-1)*.08));if(rnd(g)<.05&&p.jl<9){p.jl++;ev(g,'promo',{p:p.id})}if(rnd(g)<.4){const i=B[b.k].pt;g.pts[i]++;ev(g,'pt',{x:b.x,y:b.y,i})}if(B[b.k].cat==='work'){const n=Math.round(wage(g,b)*.5*(1+eff(g,p,b)));g.money+=n;g.inc+=n;b.earn+=n;b.use++;b.xp++;ev(g,'coin',{x:b.x,y:b.y,n});if(b.xp>=b.lv*14&&b.lv<10){b.xp=0;b.lv++;recalc(g);ev(g,'up',{id:b.id})}goals(g,b)}for(const q of g.p)if(q!==p&&q.job===p.job)bond(g,p,q,1)}else if(p.s==='home!'){p.need.rest=Math.max(0,p.need.rest-30);if(p.mate){const q=pOf(g,p.mate);if(q)bond(g,p,q,1)}}
 p.s='idle';p.to=0;p.w=ri(g,1,5);if(guest&&(--p.left<=0||p.money<12))p.bye=1}
const leg=(g,p)=>{g.p=g.p.filter(q=>q!==p);for(const q of g.p)if(q.mate===p.id)q.mate=0;g.stats.left++};
export function answer(g,i,yes){const a=g.ask.splice(i,1)[0];if(!a)return;
 if(a.k==='in'){if(!yes)return;if(!room(g))return;settle(g,a.p);g.money+=200+g.rank*100}
 if(a.k==='wed'){const p=pOf(g,a.a),q=pOf(g,a.b);if(!p||!q)return;if(!yes){(p.no??=[]).push(q.id);(q.no??=[]).push(p.id);return}p.mate=q.id;q.mate=p.id;q.home=p.home;p.happy=q.happy=100;g.stats.weds++;g.pts[1]+=15;ev(g,'wed',{a:p.id,b:q.id});log(g,p.name+'와(과) '+q.name+'이(가) 부부가 되었다')}
 if(a.k==='sea'){const was=g.sea;g.sea=SEAS[yes]?yes:g.sea;const s=SEAS[g.sea];if(was!==g.sea){g.cnt.sail++;g.vis=[];g.voice={}}ev(g,'sail',{n:g.sea});if(s.loot&&was!==g.sea){const m=ri(g,500,900)*g.rank;g.money+=m;const j=ri(g,0,3);g.tool[j]+=2;ev(g,'loot',{n:m})}log(g,'느루가 '+s.name+' 앞바다에 닻을 내렸다')}
 if(a.k==='fest'){const team=(yes||[]).map(id=>pOf(g,id)).filter(Boolean).slice(0,3),f=FEST[a.f];const me=Math.round(team.reduce((s,p)=>s+p.st[f.s]*(1+p.tr.reduce((a,i)=>a+(TRAITS[i].k==='fest'?TRAITS[i].v:0),0))+p.happy/10,0)*(.85+rnd(g)*.3)*(g.mood>70?1.1:1));const y=year(g);const rv=RIVALS.map((n,j)=>({n,v:Math.round((24+y*20+j*(7+y*6))*(1+(g.rank-1)*.16+Math.max(0,...g.p.map(p=>p.gr))*.14)*(.85+rnd(g)*.3))}));const list=[...rv,{n:'우리 마을',v:me,me:1}].sort((x,z)=>z.v-x.v),r=list.findIndex(x=>x.me);const n=[2600,1300,700,300,120][r]*(1+y*.35)|0;g.money+=n;if(r===0){g.wins++;for(const p of team){for(let i=0;i<4;i++)grow(p,i,3)}g.pts=g.pts.map(v=>v+12)}ev(g,'fest',{list,r,n,f:a.f});log(g,f.name+' '+(r+1)+'위!')}}
export const wishText=p=>p.wish?({cat:'집 가까이에 '+({food:'먹거리',rest:'쉼터',shop:'장터',play:'놀이',learn:'배움'})[p.wish.v]+' 건물이 있으면',job:'일자리를 구하고 싶어',deco:'집 둘레를 예쁘게 꾸며 줘'})[p.wish.k]:null;
function wish(g,p){const h=bOf(g,p.home);if(!h||!p.wish)return;const w=p.wish,ok=w.k==='job'?p.job:w.k==='deco'?g.b.filter(b=>B[b.k].cat==='deco'&&gap(h,b)<=1).length>=3:g.b.some(b=>B[b.k].cat===w.v&&!b.wait&&gap(h,b)<=2);if(ok){p.wish=null;p.happy=Math.min(100,p.happy+20);const n=80*g.rank;g.money+=n;g.pts[1]+=3;ev(g,'wish',{p:p.id,n})}}
const open=(g,x,y)=>{if(!inLand(g,x,y))return false;const o=at(g,x,y);return!o||B[o.k].cat==='deco'};
// 손님은 가장 넓게 이어진 길 위에 내린다
function landing(g){const seen=new Set();let best=[];for(let y=H-1;y>=0;y--)for(let x=0;x<W;x++){const k=y*W+x;if(seen.has(k)||!open(g,x,y))continue;const q=[[x,y]];seen.add(k);for(let i=0;i<q.length;i++)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=q[i][0]+a,v=q[i][1]+b,n=v*W+u;if(u<0||v<0||u>=W||v>=H||seen.has(n)||!open(g,u,v))continue;seen.add(n);q.push([u,v])}if(q.length>best.length)best=q}return best.length?best[Math.floor(rnd(g)*Math.min(6,best.length))]:null}
function daily(g){const d=day(g);recalc(g);
 for(const p of g.p){for(const k in p.need)p.need[k]=Math.min(100,p.need[k]+(k==='food'?26:14));const h=bOf(g,p.home);p.happy=Math.max(0,Math.min(100,p.happy-1.2+Math.min(1,trSum(g,'cheer'))+(h?(h.ap-14)/22:-2)));p.money+=p.job?8:22;wish(g,p);if(!p.wish&&rnd(g)<.012)p.wish=!p.job&&adult(g,p)?{k:'job'}:rnd(g)<.4?{k:'deco'}:{k:'cat',v:pick(g,['food','rest','shop','play','learn'])};
  if(!p.job&&adult(g,p)&&rnd(g)<.3){const c=g.b.filter(b=>!b.wait&&slots(b)>g.p.filter(q=>q.job===b.id).length&&p.st[B[b.k].js]>=B[b.k].jn).sort((a,b)=>wage(g,b)-wage(g,a))[0];if(c)hire(g,p.id,c.id)}
  else if(p.job&&!p.pin&&rnd(g)<.03){const cur=bOf(g,p.job),c=g.b.filter(b=>!b.wait&&slots(b)>g.p.filter(q=>q.job===b.id).length&&p.st[B[b.k].js]>=B[b.k].jn).sort((a,b)=>wage(g,b)-wage(g,a))[0];if(cur&&c&&wage(g,c)>wage(g,cur)*1.3)hire(g,p.id,c.id)}}
 for(const p of g.p){const q=p.mate&&pOf(g,p.mate);if(q&&p.id<q.id&&p.happy>60&&g.p.length<cap(g)+10&&g.p.filter(c=>c.home===p.home).length<4&&rnd(g)<.009){const hi=Math.max(p.gr,q.gr),lo=Math.min(p.gr,q.gr),z=rnd(g),gr=z<.12?Math.min(5,hi+1):z<.5?hi:lo;const c=person(g,{gr,nat:rnd(g)<.5?p.nat:q.nat,born:d,home:p.home,x:p.x,y:p.y,money:0,sp:rnd(g)<.5?p.sp:q.sp,col:rnd(g)<.5?p.col:q.col,st:p.st.map((v,i)=>Math.round((v+q.st[i])*.3)),kin:[p.id,q.id,...g.p.filter(z=>z.kin.includes(p.id)).map(z=>z.id)]});g.p.push(c);g.stats.births++;ev(g,'baby',{p:c.id});log(g,p.name+'네에 아기 '+c.name+'이(가) 태어났다')}}
 for(const p of g.p){if(p.kin.length&&adult(g,p)&&g.p.some(q=>p.kin.includes(q.id)&&q.home===p.home)){const h=emptyHome(g);if(h){p.home=h.id;ev(g,'grow',{p:p.id});log(g,p.name+'이(가) 자라서 독립했다')}}}
 const old=g.p.find(p=>d-p.born>YEAR*8&&rnd(g)<.02);if(old&&g.p.length>3){const i=old.st.indexOf(Math.max(...old.st));g.tool[i]+=2;g.pts=g.pts.map(v=>v+8);ev(g,'old',{n:old.name});log(g,old.name+'이(가) 유품을 남기고 먼바다 여행을 떠났다');leg(g,old)}
 const v=SEAS[g.sea].visit*(.3+g.charm/1800+g.rank*.1)*(.7+g.mood/200)*(1+Math.min(.6,trSum(g,'crowd')))*(g.fame>d?1.3:1);let n=Math.floor(v)+(rnd(g)<v%1?1:0);n=Math.min(n,14-g.vis.length);for(let i=0;i<n;i++){const p=person(g,{nat:g.sea,need:{food:40,shop:30,learn:22,rest:26,play:32,stay:45},money:ri(g,60,120)*(1+g.rank*.6)|0,left:ri(g,2,4)});const s=landing(g);if(!s)break;p.x=s[0];p.y=s[1];g.vis.push(p)}
 g.mood=Math.max(0,Math.min(100,g.mood+(60-g.mood)*.03+Math.min(.9,g.b.filter(b=>B[b.k].cat==='deco').length*.03)-g.b.filter(b=>B[b.k].cat==='work').length*.12));
 while(nextRank(g)&&g.p.length>=nextRank(g).pop&&g.charm>=nextRank(g).charm&&g.lanes.length>=nextRank(g).lanes&&stars(g)>=nextRank(g).star){g.rank++;g.money+=g.rank*900;g.tk[g.rank>=5?2:1]++;g.pts=g.pts.map(v=>v+10);ev(g,'rank');log(g,RANKS[g.rank].name+'(으)로 자랐다!')}
 if(d%SEASON===0){const due=Math.round(g.b.reduce((s,b)=>s+B[b.k].cost*(.07+b.lv*.012),0));const pay=g.p.reduce((s,p)=>s+(p.job?GR[p.gr].pay:0),0);const up=Math.min(due+pay,Math.max(0,Math.round(g.money*.5)));g.money-=up;g.hist.push({d,inc:g.inc,up,pop:g.p.length,charm:g.charm});if(g.hist.length>60)g.hist.shift();ev(g,'season',{inc:g.inc,up});g.inc=0;const o=seasOpen(g);g.ask=g.ask.filter(a=>a.k!=='sea');g.ask.push({k:'sea',o});g.mood=Math.max(0,Math.min(100,g.mood+SEAS[g.sea].mood))}
 if(d%YEAR===60)g.ask.push({k:'fest',f:ri(g,0,3)});
 if(d%YEAR===0&&d)ev(g,'year',{y:d/YEAR,score:score(g)});}
export const score=g=>Math.round(g.charm+g.p.length*40+g.lanes.length*60+g.wins*250+g.p.reduce((s,p)=>s+p.happy,0)*.8);
export function tick(g){g.t++;for(const b of g.b)if(b.wait>0&&!--b.wait){ev(g,'open',{id:b.id})}
 for(const p of g.p)if(day(g)-p.born>=24)act(g,p,false);
 for(const p of g.vis)act(g,p,true);
 for(const p of g.vis.filter(p=>p.bye))if((p.like||0)>30)befriend(g,g.sea,.4);
 for(const p of g.vis.filter(p=>p.bye))if(room(g)&&(p.like||0)>40-Math.min(20,g.rank*2)&&!g.ask.some(a=>a.k==='in')&&rnd(g)<.12)g.ask.push({k:'in',p:mk(g,0,{nat:p.nat,sp:p.sp,col:p.col})});
 g.vis=g.vis.filter(p=>!p.bye);if(g.t%DAY===0)daily(g)}
export const legacy=g=>({money:Math.min(20000,g.rank*1500),lanes:g.lanes.slice(),gen:g.gen});
