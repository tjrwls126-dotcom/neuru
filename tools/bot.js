import * as S from '../src/sim.js';import {B,LANES,FEST,RANKS,GR,TICKETS,SEAS} from '../src/data.js';
const N=+process.argv[2]||60,Y=+process.argv[3]||10;const rows=[];
for(let n=0;n<N;n++){const g=S.newGame(1000+n*77+(+process.argv[4]||0)*9999);const rk={};let stuck=0,maxStuck=0,neg=0,types=new Set;let lastBuy=0,qn=0,vn=0,best=0;
 while(S.day(g)<Y*S.YEAR){S.tick(g);for(const e of g.ev){types.add(e.k);if(e.k==='rank')rk[g.rank]??=(S.day(g)/96).toFixed(1)*1}g.ev=[];
  while(g.ask.length){const a=g.ask[0];if(a.k==='sea')S.answer(g,0,[...a.o].sort((x,y)=>(S.frLv(g,x)-S.frLv(g,y))||(g.fr[y]||0)-(g.fr[x]||0))[0]);else if(a.k==='fest')S.answer(g,0,[...g.p].sort((x,y)=>y.st[FEST[a.f].s]-x.st[FEST[a.f].s]).slice(0,3).map(p=>p.id));else S.answer(g,0,true)}
  if(g.money<0)neg++;if(g.t%40)continue;let did=false;const cq=S.claim(g);if(cq){qn++;did=true}if(S.vclaim(g)){vn++;did=true}
  if(g.cand){const i=g.cand.map((p,i)=>[p.gr,i]).sort((a,b)=>b[0]-a[0])[0][1];if(!S.room(g)&&S.adults(g)>=S.cap(g)){const w=[...g.p].filter(p=>S.isAdult(g,p)).sort((a,b)=>a.gr-b.gr)[0];if(w.gr<g.cand[i].gr)S.farewell(g,w.id)}if(!S.takeCand(g,i)&&S.adults(g)>=S.cap(g))S.takeCand(g,null)}
  else{const t=g.tk[2]||g.money>S.tkCost(g,2)*2?2:g.tk[1]||g.money>S.tkCost(g,1)*3?1:g.tk[0]||g.money>1500?0:-1;if(t>=0&&S.emptyHome(g)&&S.recruit(g,t)){for(const p of g.cand)best=Math.max(best,p.gr);did=true}}
  if(S.day(g)%6===0)for(const p of [...g.p].sort((a,b)=>b.gr-a.gr)){if(S.canPromo(p))S.promote(g,p.id);if(p.pin||p.gr<2)continue;const b=g.b.filter(b=>!b.wait&&S.slots(b)&&p.st[B[b.k].js]>=B[b.k].jn&&g.p.filter(q=>q.job===b.id&&q.gr>=p.gr).length<S.slots(b)).sort((a,b)=>B[b.k].price-B[a.k].price)[0];if(b)S.assign(g,p.id,b.id)}
  for(const k in B)if(S.research(g,k)){did=true;break}
  if(S.expand(g))did=true;
  const nonDeco=g.known.filter(k=>B[k].cat!=='deco'),reserve=200;let k=null;
  if(!S.emptyHome(g)&&!g.b.some(b=>b.k==='hut'&&b.wait))k='hut';else{const cnt=k=>g.b.filter(b=>b.k===k).length;const lane=LANES.find(l=>!g.lanes.includes(l.id)&&l.need.every(q=>g.known.includes(q)));const c=[...nonDeco].filter(k=>k!=='hut'&&cnt(k)<1+g.rank/4).sort((a,b)=>cnt(a)-cnt(b)||B[b].cost-B[a].cost);k=(lane&&lane.need.find(q=>!cnt(q)))||c.find(q=>S.costOf(g,q)<g.money-reserve)||(g.b.filter(b=>B[b.k].cat==='deco').length<g.b.length*.35?g.known.filter(q=>B[q].cat==='deco').pop():null)}
  if(S.quest(g).k==='deco'||g.vq?.c==='deco')k='lamp';else if(g.vq&&g.vq.c!=='staff'){const z=nonDeco.filter(q=>B[q].cat===g.vq.c).sort((a,b)=>B[a].cost-B[b].cost)[0];if(z)k=z}
  if(k&&S.costOf(g,k)<=g.money-reserve){let best=null,bv=-1e9;for(let y=0;y<16;y++)for(let x=0;x<12;x++){if(((x%3===2)||(y%4===3))&&B[k].size===1&&B[k].cat!=='deco')continue;if(!S.canPlace(g,k,x,y))continue;const p=S.preview(g,k,x,y),v=p.ap+p.near.reduce((s,q)=>s+q.v*4,0)+p.lanes.length*40;if(v>bv){bv=v;best=[x,y]}}if(best&&S.place(g,k,...best)){did=true}}
  const ln=LANES.find(l=>!g.lanes.includes(l.id)&&l.need.every(q=>g.b.some(b=>b.k===q)));
  if(!did&&ln&&S.day(g)%3===0){out:for(const q of ln.need){const b=g.b.find(b=>b.k===q);for(let y=0;y<16;y++)for(let x=0;x<12;x++)if(S.canPlace(g,q,x,y,b.id)&&S.preview(g,q,x,y,b.id).lanes.length){S.move(g,b.id,x,y);did=true;break out}}}
  if(S.quest(g).k==='up'){for(const b of [...g.b].filter(b=>B[b.k].cat!=='deco').sort((a,b)=>a.lv-b.lv))if(S.upgrade(g,b.id)){did=true;break}}
  if(!did&&g.pts[1]>120&&!Object.keys(B).some(k=>!g.known.includes(k)&&B[k].rank<=g.rank)){const b=[...g.b].filter(b=>B[b.k].cat!=='deco').sort((a,b)=>a.lv-b.lv)[0];if(S.upgrade(g,b.id))did=true}
  if(did){lastBuy=S.day(g)}maxStuck=Math.max(maxStuck,S.day(g)-lastBuy)}
 rows.push({rk,money:g.money|0,pop:g.p.length,charm:g.charm,lanes:g.lanes.length,wins:g.wins,quests:qn,voices:vn,topGrade:Math.max(...g.p.map(p=>p.gr)),star:Object.keys(SEAS).reduce((s,n)=>s+S.frLv(g,n),0),neg,maxStuck,...g.stats,happy:g.p.reduce((s,p)=>s+p.happy,0)/g.p.length|0,mood:g.mood|0,pts:g.pts,land:g.land,types,h:g.hist.filter((_,i)=>i%4===3).map(h=>h.inc)})}
const med=a=>a.sort((x,y)=>x-y)[a.length>>1];for(let r=2;r<=8;r++){const a=rows.map(x=>x.rk[r]).filter(x=>x!=null);console.log('등급',r,'도달',a.length+'/'+N,'중앙 연도',med(a)??'-')}
for(const k of['money','pop','charm','lanes','wins','quests','voices','topGrade','star','births','weds','left','happy','mood','land','maxStuck','neg'])console.log(k,'중앙',med(rows.map(r=>r[k])),'최소',Math.min(...rows.map(r=>r[k])),'최대',Math.max(...rows.map(r=>r[k])));
console.log('철 수입 예',rows[0].h.join(' '),'| 점수',rows[0].pts.join(','),'| 사건',[...rows[0].types].join(','));
