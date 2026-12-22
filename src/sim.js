import {B,START,LANES,SEAS,NAMES,RANKS,FEST,RIVALS,aff,SPECIES} from './data.js';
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
export function person(g,o={}){const used=new Set(g.p.map(p=>p.name));const free=NAMES.filter(n=>!used.has(n));const q=4+year(g)*1.5;
 return{id:g.nid++,name:free.length?pick(g,free):pick(g,NAMES)+ri(g,2,9),sp:ri(g,0,SPECIES.length-1),col:ri(g,0,7),born:day(g)-ri(g,96,240),st:[0,1,2,3].map(()=>Math.round(q+rnd(g)*8)),need:{food:40,shop:20,learn:20,rest:20,play:30},money:ri(g,80,200),job:0,jl:0,worked:-1,home:0,x:0,y:0,path:[],s:'idle',w:0,to:0,rel:{},mate:0,kin:[],happy:50,wish:null,...o}}
export function newGame(seed=Date.now()|0,legacy=null){const g={v:1,seed,t:0,nid:1,money:3200+(legacy?.money||0),pts:[12,12,12,12],land:0,rank:1,mood:60,sea:'calm',b:[],p:[],vis:[],known:[...START],lanes:legacy?.lanes||[],active:[],charm:0,ev:[],log:[],ask:[],tool:[1,1,1,1],hist:[],wins:0,inc:0,gen:legacy?(legacy.gen+1):1,stats:{births:0,weds:0,left:0,earned:0}};
 put(g,'hut',5,7,1);put(g,'porridge',7,7,1);put(g,'net',7,9,1);const p=person(g);p.home=g.b[0].id;p.x=5;p.y=8;g.p.push(p);recalc(g);ev(g,'hello');log(g,p.name+'이(가) 느루의 등에 첫 살림을 차렸다');return g}
function put(g,k,x,y,free){const b={id:g.nid++,k,x,y,lv:1,xp:0,use:0,bonus:0,ap:0,wait:free?0:DAY*(B[k].cat==='deco'?0:B[k].size),goal:0,earn:0};g.b.push(b);return b}
export function canPlace(g,k,x,y,skip){const s=B[k].size;for(let i=0;i<s;i++)for(let j=0;j<s;j++){if(!inLand(g,x+i,y+j))return false;const o=at(g,x+i,y+j);if(o&&o.id!==skip)return false}return true}
export const costOf=(g,k)=>Math.round(B[k].cost*(B[k].cat==='deco'?1:1+.18*g.b.filter(b=>b.k===k).length)/10)*10;
export function place(g,k,x,y){const c=costOf(g,k);if(g.money<c||!g.known.includes(k)||!canPlace(g,k,x,y))return null;g.money-=c;const b=put(g,k,x,y);if(B[k].stat>=0)for(const p of g.p)p.st[B[k].stat]+=1;recalc(g);ev(g,'built',{id:b.id});return b}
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
export function research(g,k){const c=resCost(k);if(g.known.includes(k)||B[k].rank>g.rank||c.some((v,i)=>g.pts[i]<v))return false;c.forEach((v,i)=>g.pts[i]-=v);g.known.push(k);ev(g,'learned',{b:k});log(g,B[k].name+' 짓는 법을 익혔다');return true}
export const upCost=b=>[b.lv*12,0];
export function upgrade(g,id){const b=bOf(g,id),d=B[b.k],[c,e]=upCost(b),i=d.pt<0?1:d.pt;if(g.pts[i]<c||g.pts[0]<(i===0?c+e:e)||b.lv>=10)return false;g.pts[i]-=c;g.pts[0]-=e;b.lv++;recalc(g);ev(g,'up',{id});return true}
export function gift(g,pid,i){const p=pOf(g,pid);if(!p||g.tool[i]<1)return false;g.tool[i]--;p.st[i]+=5;p.happy=Math.min(100,p.happy+8);ev(g,'gift',{p:pid});return true}
export function buyGift(g,i){const c=150*g.rank;if(g.money<c)return false;g.money-=c;g.tool[i]++;return true}
export function expand(g){const c=EXPAND[g.land+1];if(!c||g.money<c)return false;g.money-=c;g.land++;ev(g,'land');log(g,'느루가 기지개를 켜자 등이 넓어졌다');return true}
export const homes=g=>g.b.filter(b=>B[b.k].cat==='home'&&!b.wait);
const adult=(g,p)=>day(g)-p.born>=96;export const ageOf=(g,p)=>Math.floor((day(g)-p.born)/YEAR*8)+4;
export const emptyHome=g=>homes(g).find(h=>!g.p.some(p=>p.home===h.id));
export const slots=b=>B[b.k].js<0||B[b.k].cat==='deco'?0:(B[b.k].cat==='work'?2:1)+(b.lv>=4?1:0)+(B[b.k].size>1?1:0);
export const wage=(g,b)=>Math.round((26+B[b.k].rank*16)*(1+b.ap/120)*(B[b.k].cat==='work'?(SEAS[g.sea].boost.work||1)*1.35:1));
export function hire(g,pid,bid){const p=pOf(g,pid),b=bOf(g,bid);if(!p||!b||!adult(g,p)||b.wait||g.p.filter(q=>q.job===bid).length>=slots(b)||p.st[B[b.k].js]<B[b.k].jn)return false;p.job=bid;p.jl=1;ev(g,'job',{p:pid,id:bid});return true}
function route(g,p,b){const s=B[b.k].size,sx=Math.round(p.x),sy=Math.round(p.y),prev=new Map([[sy*W+sx,-1]]),q=[[sx,sy]];const hit=(x,y)=>x>=b.x-1&&y>=b.y-1&&x<=b.x+s&&y<=b.y+s&&((x>=b.x&&x<b.x+s)||(y>=b.y&&y<b.y+s));
 for(let i=0;i<q.length;i++){const[x,y]=q[i];if(hit(x,y)){const r=[];let k=y*W+x;while(prev.get(k)!==-1){r.unshift([k%W,Math.floor(k/W)]);k=prev.get(k)}return r}
 for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=ny*W+nx;if(nx<0||ny<0||nx>=W||ny>=H||prev.has(k)||!inLand(g,nx,ny))continue;const o=at(g,nx,ny);if(o&&B[o.k].cat!=='deco')continue;prev.set(k,y*W+x);q.push([nx,ny])}}return null}
function go(g,p,b,s){const r=route(g,p,b);if(!r)return false;p.path=r;p.to=b.id;p.s=s;return true}
function choose(g,p,guest){const hr=g.t%DAY;if(!guest){if(p.job&&p.worked!==day(g)){const b=bOf(g,p.job);if(b&&go(g,p,b,'work'))return}if(hr>31){const h=bOf(g,p.home);if(h&&go(g,p,h,'home'))return}}
 let best=null,bs=0;for(const b of g.b){const d=B[b.k];if(!(d.cat in p.need)||b.wait||p.money<d.price)continue;const v=(p.need[d.cat]+8)*(b.ap+12)*(SEAS[g.sea].boost[d.cat]||1)/(6+Math.abs(b.x-p.x)+Math.abs(b.y-p.y))*(.6+rnd(g)*.8);if(v>bs){bs=v;best=b}}
 if(best&&go(g,p,best,'use'))return;p.w=6}
function use(g,p,b,guest){const d=B[b.k],m=SEAS[g.sea].boost[d.cat]||1,pay=Math.round(d.price*(1+b.ap/150)*(g.p.some(q=>q.job===b.id)?1.3:1)*m);const got=Math.min(p.money,pay);p.money-=got;g.money+=got;g.inc+=got;g.stats.earned+=got;b.earn+=got;b.use++;b.xp++;p.need[d.cat]=0;p.money=Math.round(p.money);if(got)ev(g,'coin',{x:b.x+d.size/2-.5,y:b.y,n:got});
 if(d.pt>=0&&rnd(g)<.34+b.lv*.03){g.pts[d.pt]+=m>1.5?2:1;ev(g,'pt',{x:b.x+d.size/2-.5,y:b.y,i:d.pt})}
 if(b.xp>=b.lv*14&&b.lv<10){b.xp=0;b.lv++;recalc(g);ev(g,'up',{id:b.id})}
 if(!guest){if(d.stat>=0&&rnd(g)<.3)p.st[d.stat]++;p.happy=Math.min(100,p.happy+1+b.ap/40);for(const q of g.p)if(q!==p&&(q.to===b.id&&q.s!=='idle'))bond(g,p,q,4)}else p.like=(p.like||0)+b.ap;goals(g,b)}
export const goalText=b=>[['매력 '+(B[b.k].base+14)+' 달성',b.ap>=B[b.k].base+14],['손님 40번 맞이',b.use>=40],['레벨 5 달성',b.lv>=5]][b.goal]||null;
function goals(g,b){const t=goalText(b);if(!t||!t[1])return;b.goal++;b.bonus+=3;const n=Math.round(B[b.k].cost*.25);g.money+=n;const i=ri(g,0,3);g.tool[i]++;ev(g,'goal',{id:b.id,n});recalc(g)}
function bond(g,p,q,n){n*=(SEAS[g.sea].bond||1)*.5;const v=Math.min(100,(p.rel[q.id]||0)+n);p.rel[q.id]=v;q.rel[p.id]=v;if(v>=70&&!p.mate&&!q.mate&&adult(g,p)&&adult(g,q)&&!p.kin.includes(q.id)&&!q.kin.includes(p.id)&&!g.ask.some(a=>a.k==='wed')&&!(p.no||[]).includes(q.id)){g.ask.push({k:'wed',a:p.id,b:q.id})}}
function walk(p,sp){if(!p.path.length)return true;const[x,y]=p.path[0],dx=x-p.x,dy=y-p.y,d=Math.abs(dx)+Math.abs(dy);if(d<=sp){p.x=x;p.y=y;p.path.shift()}else{p.x+=Math.sign(dx)*Math.min(sp,Math.abs(dx));if(!dx)p.y+=Math.sign(dy)*Math.min(sp,Math.abs(dy))}if(dx)p.f=Math.sign(dx);return !p.path.length}
function act(g,p,guest){if(p.w>0){p.w--;return}const b=p.to&&bOf(g,p.to);if(p.s==='idle')return choose(g,p,guest);if(!b){p.s='idle';return}
 if(!p.s.endsWith('!')){if(walk(p,.22)){p.w=p.s==='work'?12:p.s==='home'?8:5;p.s+='!'}return}
 if(p.s==='use!')use(g,p,b,guest);else if(p.s==='work!'){p.worked=day(g);p.money+=Math.round(wage(g,b)*(1+(p.jl-1)*.08));if(rnd(g)<.05&&p.jl<9){p.jl++;ev(g,'promo',{p:p.id})}if(rnd(g)<.4){const i=B[b.k].pt;g.pts[i]++;ev(g,'pt',{x:b.x,y:b.y,i})}if(B[b.k].cat==='work'){const n=Math.round(wage(g,b)*.55);g.money+=n;g.inc+=n;b.earn+=n;b.use++;b.xp++;ev(g,'coin',{x:b.x,y:b.y,n});if(b.xp>=b.lv*14&&b.lv<10){b.xp=0;b.lv++;recalc(g);ev(g,'up',{id:b.id})}goals(g,b)}for(const q of g.p)if(q!==p&&q.job===p.job)bond(g,p,q,1)}else if(p.s==='home!'){p.need.rest=Math.max(0,p.need.rest-30);if(p.mate){const q=pOf(g,p.mate);if(q)bond(g,p,q,1)}}
 p.s='idle';p.to=0;p.w=ri(g,1,5);if(guest&&(--p.left<=0||p.money<12))p.bye=1}
const leg=(g,p)=>{g.p=g.p.filter(q=>q!==p);for(const q of g.p)if(q.mate===p.id)q.mate=0;g.stats.left++};
export function answer(g,i,yes){const a=g.ask.splice(i,1)[0];if(!a)return;
 if(a.k==='in'){if(!yes)return;const h=emptyHome(g);if(!h)return;const p=a.p;p.home=h.id;p.x=h.x;p.y=Math.min(H-1,h.y+1);p.s='idle';p.path=[];p.born=Math.min(p.born,day(g)-96);g.p.push(p);const n=200+g.rank*150;g.money+=n;ev(g,'in',{p:p.id});log(g,p.name+'이(가) 이사 왔다')}
 if(a.k==='wed'){const p=pOf(g,a.a),q=pOf(g,a.b);if(!p||!q)return;if(!yes){(p.no??=[]).push(q.id);(q.no??=[]).push(p.id);return}p.mate=q.id;q.mate=p.id;q.home=p.home;p.happy=q.happy=100;g.stats.weds++;g.pts[1]+=15;ev(g,'wed',{a:p.id,b:q.id});log(g,p.name+'와(과) '+q.name+'이(가) 부부가 되었다')}
 if(a.k==='sea'){g.sea=yes||'calm';const s=SEAS[g.sea];if(s.loot){const m=ri(g,500,900)*g.rank;g.money+=m;const j=ri(g,0,3);g.tool[j]+=2;ev(g,'loot',{n:m})}log(g,'느루가 '+s.name+'(으)로 헤엄쳐 갔다')}
 if(a.k==='fest'){const team=(yes||[]).map(id=>pOf(g,id)).filter(Boolean).slice(0,3),f=FEST[a.f];const me=Math.round(team.reduce((s,p)=>s+p.st[f.s]+p.happy/10,0)*(.85+rnd(g)*.3)*(g.mood>70?1.1:1));const y=year(g);const rv=RIVALS.map((n,j)=>({n,v:Math.round((26+y*21+j*(7+y*5))*(.85+rnd(g)*.3))}));const list=[...rv,{n:'우리 마을',v:me,me:1}].sort((x,z)=>z.v-x.v),r=list.findIndex(x=>x.me);const n=[2600,1300,700,300,120][r]*(1+y*.35)|0;g.money+=n;if(r===0){g.wins++;for(const p of team){p.st=p.st.map(v=>v+3)}g.pts=g.pts.map(v=>v+12)}ev(g,'fest',{list,r,n,f:a.f});log(g,f.name+' '+(r+1)+'위!')}}
export const wishText=p=>p.wish?({cat:'집 가까이에 '+({food:'먹거리',rest:'쉼터',shop:'장터',play:'놀이',learn:'배움'})[p.wish.v]+' 건물이 있으면',job:'일자리를 구하고 싶어',deco:'집 둘레를 예쁘게 꾸며 줘'})[p.wish.k]:null;
function wish(g,p){const h=bOf(g,p.home);if(!h||!p.wish)return;const w=p.wish,ok=w.k==='job'?p.job:w.k==='deco'?g.b.filter(b=>B[b.k].cat==='deco'&&gap(h,b)<=1).length>=3:g.b.some(b=>B[b.k].cat===w.v&&!b.wait&&gap(h,b)<=2);if(ok){p.wish=null;p.happy=Math.min(100,p.happy+20);const n=80*g.rank;g.money+=n;g.pts[1]+=3;ev(g,'wish',{p:p.id,n})}}
function daily(g){const d=day(g);recalc(g);
 for(const p of g.p){for(const k in p.need)p.need[k]=Math.min(100,p.need[k]+(k==='food'?26:14));const h=bOf(g,p.home);p.happy=Math.max(0,Math.min(100,p.happy-1.2+(h?(h.ap-14)/22:-2)));p.money+=p.job?8:22;wish(g,p);if(!p.wish&&rnd(g)<.012)p.wish=!p.job&&adult(g,p)?{k:'job'}:rnd(g)<.4?{k:'deco'}:{k:'cat',v:pick(g,['food','rest','shop','play','learn'])};
  if(!p.job&&adult(g,p)&&rnd(g)<.3){const c=g.b.filter(b=>!b.wait&&slots(b)>g.p.filter(q=>q.job===b.id).length&&p.st[B[b.k].js]>=B[b.k].jn).sort((a,b)=>wage(g,b)-wage(g,a))[0];if(c)hire(g,p.id,c.id)}
  else if(p.job&&rnd(g)<.03){const cur=bOf(g,p.job),c=g.b.filter(b=>!b.wait&&slots(b)>g.p.filter(q=>q.job===b.id).length&&p.st[B[b.k].js]>=B[b.k].jn).sort((a,b)=>wage(g,b)-wage(g,a))[0];if(cur&&c&&wage(g,c)>wage(g,cur)*1.3)hire(g,p.id,c.id)}}
 for(const p of g.p){const q=p.mate&&pOf(g,p.mate);if(q&&p.id<q.id&&p.happy>60&&g.p.filter(c=>c.home===p.home).length<4&&rnd(g)<.009){const c=person(g,{born:d,home:p.home,x:p.x,y:p.y,money:0,sp:rnd(g)<.5?p.sp:q.sp,col:rnd(g)<.5?p.col:q.col,st:p.st.map((v,i)=>Math.round((v+q.st[i])*.3)),kin:[p.id,q.id,...g.p.filter(z=>z.kin.includes(p.id)).map(z=>z.id)]});g.p.push(c);g.stats.births++;ev(g,'baby',{p:c.id});log(g,p.name+'네에 아기 '+c.name+'이(가) 태어났다')}}
 for(const p of g.p){if(p.kin.length&&adult(g,p)&&g.p.some(q=>p.kin.includes(q.id)&&q.home===p.home)){const h=emptyHome(g);if(h){p.home=h.id;ev(g,'grow',{p:p.id});log(g,p.name+'이(가) 자라서 독립했다')}}}
 const old=g.p.find(p=>d-p.born>YEAR*8&&rnd(g)<.02);if(old&&g.p.length>3){const i=old.st.indexOf(Math.max(...old.st));g.tool[i]+=2;g.pts=g.pts.map(v=>v+8);ev(g,'old',{n:old.name});log(g,old.name+'이(가) 유품을 남기고 먼바다 여행을 떠났다');leg(g,old)}
 const v=SEAS[g.sea].visit*(.3+g.charm/1800+g.rank*.1)*(.7+g.mood/200);let n=Math.floor(v)+(rnd(g)<v%1?1:0);n=Math.min(n,14-g.vis.length);for(let i=0;i<n;i++){const p=person(g,{money:ri(g,50,110)*(1+g.rank*.45)|0,left:ri(g,2,4)});const a=AREA[g.land];p.x=a[0]+1;p.y=a[3];if(at(g,p.x,p.y)&&B[at(g,p.x,p.y).k].cat!=='deco')p.x=a[2]-1;g.vis.push(p)}
 g.mood=Math.max(0,Math.min(100,g.mood+(60-g.mood)*.03+Math.min(.9,g.b.filter(b=>B[b.k].cat==='deco').length*.03)-g.b.filter(b=>B[b.k].cat==='work').length*.12));
 while(nextRank(g)&&g.p.length>=nextRank(g).pop&&g.charm>=nextRank(g).charm&&g.lanes.length>=nextRank(g).lanes){g.rank++;g.money+=g.rank*900;g.pts=g.pts.map(v=>v+10);ev(g,'rank');log(g,RANKS[g.rank].name+'(으)로 자랐다!')}
 if(d%SEASON===0){const due=Math.round(g.b.reduce((s,b)=>s+B[b.k].cost*(.07+b.lv*.012),0));const up=Math.min(due,Math.max(0,Math.round(g.money*.5)));g.money-=up;g.hist.push({d,inc:g.inc,up,pop:g.p.length,charm:g.charm});if(g.hist.length>60)g.hist.shift();ev(g,'season',{inc:g.inc,up});g.inc=0;const ks=Object.keys(SEAS).filter(k=>k!==g.sea);const o=[];while(o.length<3){const k=pick(g,ks);if(!o.includes(k))o.push(k)}g.ask=g.ask.filter(a=>a.k!=='sea');g.ask.push({k:'sea',o});g.mood=Math.max(0,Math.min(100,g.mood+SEAS[g.sea].mood))}
 if(d%YEAR===60)g.ask.push({k:'fest',f:ri(g,0,3)});
 if(d%YEAR===0&&d)ev(g,'year',{y:d/YEAR,score:score(g)});}
export const score=g=>Math.round(g.charm+g.p.length*40+g.lanes.length*60+g.wins*250+g.p.reduce((s,p)=>s+p.happy,0)*.8);
export function tick(g){g.t++;for(const b of g.b)if(b.wait>0&&!--b.wait){ev(g,'open',{id:b.id})}
 for(const p of g.p)if(day(g)-p.born>=24)act(g,p,false);
 for(const p of g.vis)act(g,p,true);
 for(const p of g.vis.filter(p=>p.bye))if((p.like||0)>40-Math.min(20,g.rank*2)&&emptyHome(g)&&!g.ask.some(a=>a.k==='in')&&rnd(g)<.45)g.ask.push({k:'in',p:{...p,s:'idle',path:[],bye:0,happy:55}});
 g.vis=g.vis.filter(p=>!p.bye);if(g.t%DAY===0)daily(g)}
export const legacy=g=>({money:Math.min(20000,g.rank*1500),lanes:g.lanes.slice(),gen:g.gen});
