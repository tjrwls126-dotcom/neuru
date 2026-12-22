// 거북등 마을 느루 - 게임 자료 (모두 창작)
export const STATS=['손재주','입담','호기심','뚝심'];
export const PTS=['솜씨','정','슬기','신명'];
export const CATS={home:'집',food:'먹거리',shop:'장터',learn:'배움',rest:'쉼터',play:'놀이',work:'일터',deco:'꾸밈'};
export const NEED={food:'배고픔',shop:'살림',learn:'궁금증',rest:'피로',play:'심심함'};
// 서로 가까이 두었을 때의 어울림. 없으면 0
const A={'home-home':1,'home-rest':2,'home-food':1,'home-play':-1,'home-work':-2,'food-shop':1,'food-play':2,'food-work':-1,'shop-shop':1,'shop-work':2,'learn-rest':2,'learn-play':-2,'learn-shop':1,'learn-learn':1,'rest-work':-2,'rest-play':-1,'play-play':1,'work-work':1};
export const aff=(a,b)=>A[a+'-'+b]??A[b+'-'+a]??0;
// id,이름,분류,크기,건설비,요금,기본매력,능력치,점수,마을등급,일꾼능력(-1 없음),필요치,설명
const raw=[
['hut','조가비 집','home',1,300,0,10,-1,-1,1,-1,0,'두 식구가 살기 좋은 작은 집'],
['porridge','미역죽집','food',1,450,24,12,3,1,1,0,8,'속이 뜨끈해지는 아침 한 그릇'],
['net','그물 수선소','work',1,500,0,8,0,0,1,0,6,'일자리가 넉넉한 마을의 첫 일터'],
['spring','이끼 샘터','rest',1,380,12,14,3,1,1,-1,0,'등껍질 틈에서 솟는 맑은 물'],
['stall','표류물 가게','shop',1,520,30,12,1,0,1,1,8,'떠내려온 물건을 고쳐 판다'],
['swing','해먹 그네','play',1,420,16,13,2,3,1,-1,0,'바람 방향에 따라 흔들린다'],
['book','젖은 책방','learn',1,700,26,14,2,2,1,2,10,'말려서 읽는 재미가 있다'],
['dumpling','성게 만두집','food',1,900,42,17,1,1,2,1,16,'가시는 빼고 빚는다'],
['kiln','소금 가마','work',1,1100,0,10,3,0,2,3,16,'밤새 하얀 소금을 굽는다'],
['bath','따개비 목욕탕','rest',2,2200,48,24,3,1,2,1,18,'등딱지를 밀어 주는 집'],
['drum','물북 마당','play',2,2000,40,24,3,3,2,0,18,'물 위에서 울리는 북'],
['dye','노을 염색방','shop',1,1300,55,18,0,0,2,0,20,'해 질 녘 색만 쓴다'],
['star','별자리 다락','learn',1,1500,46,20,2,2,3,2,24,'항로를 읽는 법을 배운다'],
['noodle','해초 국숫집','food',1,1700,66,22,0,1,3,0,26,'면발이 살아 있다'],
['clinic','약초 할멈네','rest',1,1900,60,22,2,2,3,2,28,'쓴 만큼 잘 듣는다'],
['yard','뗏목 공방','work',2,3200,0,16,0,0,3,0,28,'이웃 섬까지 소문난 솜씨'],
['puppet','그림자 극장','play',2,3800,88,32,1,3,4,1,34,'등불 하나로 천 가지 이야기'],
['tea','안개 찻집','food',1,2600,92,27,1,1,4,1,34,'안개 낀 날만 나오는 차가 있다'],
['glass','바다유리 공방','shop',1,3000,105,28,0,0,4,0,36,'파도가 깎은 보석'],
['school','물살 서당','learn',2,4600,80,34,2,2,4,2,38,'파도 소리로 셈을 배운다'],
['garden','떠다니는 온실','rest',2,5400,110,38,2,1,5,3,42,'소금기 없는 흙이 귀하다'],
['radio','고래 방송국','work',2,6000,0,24,1,3,5,1,44,'고래가 중계해 주는 소식'],
['feast','등불 연회장','food',2,7600,170,44,1,3,6,1,52,'온 마을이 한 상에'],
['obser','느루 연구소','learn',2,9000,150,46,2,2,6,2,56,'거북의 꿈을 기록한다'],
['market','뜬바다 시장','shop',2,9800,210,48,1,0,7,1,62,'배째로 들어오는 장터'],
['tower','종소리 탑','play',2,12000,200,55,3,3,7,3,64,'세 바다 밖까지 들린다'],
['grass','갯잔디','deco',1,60,0,3,-1,-1,1,-1,0,'폭신한 풀'],
['lamp','해파리 등','deco',1,140,0,5,-1,-1,1,-1,0,'밤이면 은은하게 빛난다'],
['coral','산호 화분','deco',1,240,0,8,-1,-1,2,-1,0,'물을 주면 색이 바뀐다'],
['wind','소라 풍경','deco',1,420,0,12,-1,-1,3,-1,0,'바람이 불면 노래한다'],
['pine','굽은 솔','deco',1,700,0,16,-1,-1,5,-1,0,'느루가 어릴 때부터 있던 나무']];
export const B={};for(const r of raw)B[r[0]]={id:r[0],name:r[1],cat:r[2],size:r[3],cost:Math.round(r[4]*[0,1,1.6,2.6,4,6,8.5,11][r[9]]/10)*10,price:r[5],base:r[6],stat:r[7],pt:r[8],rank:r[9],js:r[10],jn:r[11],desc:r[12]};
export const START=['hut','porridge','net','spring','stall','swing','grass','lamp'];
// 골목: 세 건물이 가까이 모이면 이름이 붙는다
export const LANES=[
['뱃사람 아침길',['porridge','net','stall']],['낮잠 골목',['hut','spring','swing']],['책 읽는 물가',['book','spring','lamp']],
['땀 식히는 길',['kiln','bath','porridge']],['장단 맞는 거리',['drum','dumpling','swing']],['물들이는 골목',['dye','stall','coral']],
['별 보는 언덕',['star','book','hut']],['해장 골목',['noodle','bath','drum']],['약손 모퉁이',['clinic','spring','grass']],
['나무 냄새 길',['yard','net','kiln']],['막 오르는 밤',['puppet','dumpling','lamp']],['안개 산책로',['tea','book','wind']],
['반짝이는 길',['glass','dye','lamp']],['글 읽는 마을',['school','star','spring']],['초록 숨길',['garden','clinic','tea']],
['소문의 거리',['radio','stall','noodle']],['큰상 차림',['feast','puppet','tea']],['꿈 기록소 길',['obser','school','pine']],
['파도 장날',['market','glass','feast']],['종 울리는 저녁',['tower','garden','pine']]].map(([name,need],i)=>({id:i,name,need}));
export const SEAS={
calm:{name:'잔잔한 앞바다',desc:'손님도 바람도 고만고만한 편안한 바다',mood:4,visit:1,boost:{}},
coral:{name:'산호 여울',desc:'손님이 늘고 놀이·먹거리가 잘된다',mood:2,visit:1.35,boost:{play:1.25,food:1.15}},
mist:{name:'안개 바다',desc:'손님은 줄지만 배움과 슬기가 쌓인다',mood:-3,visit:.7,boost:{learn:1.6,rest:1.15}},
whale:{name:'고래 길목',desc:'정이 깊어지는 바다. 사이가 빨리 가까워진다',mood:6,visit:.95,boost:{rest:1.3},bond:2},
light:{name:'등대 군도',desc:'장사꾼이 몰려 장터와 일터가 바쁘다',mood:-2,visit:1.2,boost:{shop:1.4,work:1.25}},
storm:{name:'천둥 곶',desc:'느루가 지치지만 떠밀려 온 보물을 얻는다',mood:-16,visit:.6,boost:{},loot:1}};
export const SPECIES=['수달','고슴도치','왜가리','너구리','토끼','두꺼비'];
export const NAMES='모루 단비 여울 도담 누리 가람 보늬 해솔 미르 다온 아라 새벽 두루 소담 한별 나래 이든 라온 벼리 마루 윤슬 바론 초롱 달래 시내 고은 버들 잔디 이랑 노을 구름 산들 파랑 자두 머루 다래 봄이 여름 가온 하람 솔비 은새 찬솔 들찬 새론 온유 해나 별하'.split(' ');
export const RANKS=[null,
{name:'이끼 마을',pop:0,charm:0,lanes:0},{name:'조가비 마을',pop:4,charm:170,lanes:1},{name:'물결 마을',pop:9,charm:480,lanes:2},
{name:'등불 마을',pop:15,charm:950,lanes:4},{name:'돛 마을',pop:22,charm:1600,lanes:6},{name:'고래 마을',pop:30,charm:2500,lanes:9},
{name:'별빛 마을',pop:38,charm:3600,lanes:12},{name:'전설의 거북 마을',pop:46,charm:4900,lanes:14}];
export const GIFTS=[{name:'손때 묻은 끌',s:0},{name:'이야기 구슬',s:1},{name:'별 지도 조각',s:2},{name:'소금 주먹밥',s:3}];
export const FEST=[{name:'그물 엮기 겨루기',s:0},{name:'허풍 큰잔치',s:1},{name:'수수께끼 바다',s:2},{name:'뗏목 끌기',s:3}];
export const RIVALS=['가오리섬','해마 언덕','집게발 나루','문어 다리 마을'];
