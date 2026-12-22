// 거북등 마을 느루 - 게임 자료 (모두 창작)
export const STATS=['손재주','입담','호기심','뚝심'];
export const PTS=['솜씨','정','슬기','신명'];
export const CATS={home:'집',food:'먹거리',shop:'장터',learn:'배움',rest:'쉼터',play:'놀이',stay:'숙소',work:'일터',deco:'꾸밈'};
export const NEED={food:'배고픔',shop:'살림',learn:'궁금증',rest:'피로',play:'심심함'};
// 서로 가까이 두었을 때의 어울림. 없으면 0
const A={'home-home':1,'home-rest':2,'home-food':1,'home-play':-1,'home-work':-2,'food-shop':1,'food-play':2,'food-work':-1,'shop-shop':1,'shop-work':2,'learn-rest':2,'learn-play':-2,'learn-shop':1,'learn-learn':1,'rest-work':-2,'rest-play':-1,'play-play':1,'work-work':1,'stay-rest':2,'stay-food':1,'stay-shop':1,'stay-play':-1,'stay-work':-2,'home-stay':1};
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
['inn','파도 여인숙','stay',1,480,34,12,1,1,1,1,8,'파도 소리가 자장가인 방'],
['sail','돛천 여관','stay',2,3000,85,26,3,1,3,3,26,'돛을 이불 삼아 잔다'],
['hotel','별바다 호텔','stay',2,6200,165,42,1,1,5,1,46,'천장이 온통 유리다'],
['nkr','온돌 사랑채','rest',2,2600,120,40,3,1,3,1,30,'한국에서 배운 따끈한 구들방','kr'],
['njp','종이등 다실','food',1,2400,115,38,2,1,3,1,30,'일본에서 배운 고요한 차 한 잔','jp'],
['ncn','비단 누각','shop',2,2700,135,40,1,0,3,0,30,'중국에서 배운 고운 비단','cn'],
['nin','향신료 시장','shop',1,2500,125,40,2,3,3,1,34,'인도에서 배운 백 가지 향','in'],
['ngr','바닷가 야외극장','play',2,2800,140,44,1,3,4,1,38,'그리스에서 배운 돌계단 무대','gr'],
['neg','모래시계 도서관','learn',2,2900,145,46,2,2,4,2,42,'이집트에서 배운 오래된 지혜','eg'],
['nno','오로라 산장','stay',2,3100,190,50,3,1,5,3,48,'노르웨이에서 배운 통나무집','no'],
['nmx','햇살 축제 마당','play',2,3200,210,54,3,3,6,0,54,'멕시코에서 배운 색종이 잔치','mx'],
['grass','갯잔디','deco',1,60,0,3,-1,-1,1,-1,0,'폭신한 풀'],
['lamp','해파리 등','deco',1,140,0,5,-1,-1,1,-1,0,'밤이면 은은하게 빛난다'],
['coral','산호 화분','deco',1,240,0,8,-1,-1,2,-1,0,'물을 주면 색이 바뀐다'],
['wind','소라 풍경','deco',1,420,0,12,-1,-1,3,-1,0,'바람이 불면 노래한다'],
['pine','굽은 솔','deco',1,700,0,16,-1,-1,5,-1,0,'느루가 어릴 때부터 있던 나무']];
export const B={};for(const r of raw)B[r[0]]={id:r[0],name:r[1],cat:r[2],size:r[3],cost:Math.round(r[4]*[0,1,1.6,2.6,4,6,8.5,11][r[9]]/10)*10,price:r[5],base:r[6],stat:r[7],pt:r[8],rank:r[9],js:r[10],jn:r[11],desc:r[12],nat:r[13]||null};
export const START=['hut','porridge','net','spring','stall','swing','inn','grass','lamp'];
// 골목: 세 건물이 가까이 모이면 이름이 붙는다
export const LANES=[
['뱃사람 아침길',['porridge','net','stall']],['낮잠 골목',['hut','spring','swing']],['책 읽는 물가',['book','spring','lamp']],
['땀 식히는 길',['kiln','bath','porridge']],['장단 맞는 거리',['drum','dumpling','swing']],['물들이는 골목',['dye','stall','coral']],
['별 보는 언덕',['star','book','hut']],['해장 골목',['noodle','bath','drum']],['약손 모퉁이',['clinic','spring','grass']],
['나무 냄새 길',['yard','net','kiln']],['막 오르는 밤',['puppet','dumpling','lamp']],['안개 산책로',['tea','book','wind']],
['반짝이는 길',['glass','dye','lamp']],['글 읽는 마을',['school','star','spring']],['초록 숨길',['garden','clinic','tea']],
['소문의 거리',['radio','stall','noodle']],['큰상 차림',['feast','puppet','tea']],['꿈 기록소 길',['obser','school','pine']],
['파도 장날',['market','glass','feast']],['종 울리는 저녁',['tower','garden','pine']],['나그네 쉼길',['inn','spring','porridge']],['돛 올리는 거리',['sail','stall','dumpling']],['별 헤는 하룻밤',['hotel','star','tea']]].map(([name,need],i)=>({id:i,name,need}));
// 들를 나라. boost: 잘되는 분류, fav: 손님이 많이 찾는 분류
export const SEAS={
kr:{name:'한국',flag:'한복',desc:'먹거리와 쉼터가 잘된다. 주민 사이가 빨리 가까워진다',rank:1,at:[30.4,4.9],mood:5,visit:1,spend:1,boost:{food:1.25,rest:1.2},fav:['food','rest'],bond:1.6},
jp:{name:'일본',flag:'기모노',desc:'쉼터와 배움이 잘된다. 느루가 푹 쉰다',rank:1,at:[32.6,4.7],mood:8,visit:.95,spend:1.05,boost:{rest:1.35,learn:1.2},fav:['rest','stay']},
cn:{name:'중국',flag:'한푸',desc:'손님이 아주 많이 온다. 장터가 북적인다',rank:1,at:[28,5.2],mood:-2,visit:1.35,spend:.95,boost:{shop:1.3},fav:['shop','food']},
in:{name:'인도',flag:'사리와 터번',desc:'장터와 배움이 잘되고 점수가 더 모인다',rank:2,at:[25.6,6.5],mood:0,visit:1.2,spend:1,boost:{shop:1.2,learn:1.35},fav:['shop','learn'],pt:1.35},
gr:{name:'그리스',flag:'푸스타넬라',desc:'놀이와 배움이 잘된다. 편안한 바다',rank:3,at:[20,4.6],mood:4,visit:1.05,spend:1.2,boost:{play:1.35,learn:1.15},fav:['play','stay']},
eg:{name:'이집트',flag:'갈라비야',desc:'덥지만 도착할 때 보물을 얻는다',rank:4,at:[21.1,5.9],mood:-10,visit:1,spend:1.25,boost:{learn:1.45},fav:['learn','rest'],loot:1},
no:{name:'노르웨이',flag:'부나드',desc:'손님은 적지만 씀씀이가 크다. 일터와 숙소가 잘된다',rank:5,at:[18.9,2.5],mood:-4,visit:.8,spend:1.75,boost:{work:1.35,stay:1.4},fav:['stay','rest']},
mx:{name:'멕시코',flag:'판초와 솜브레로',desc:'놀이와 먹거리가 큰 인기. 신나는 바다',rank:6,at:[7.8,6.3],mood:3,visit:1.3,spend:1.4,boost:{play:1.4,food:1.3},fav:['play','food']}};
export const FRL=[10,35,90];
// 주민 등급. eff: 가게 수입 보탬, pay: 철마다 품삯
export const GR=[{n:'C',c:'#8d9aa3',st:7,cap:40,eff:.12,pay:20,tr:0},{n:'B',c:'#5f9a4c',st:13,cap:65,eff:.3,pay:70,tr:1},{n:'A',c:'#3f82c4',st:24,cap:105,eff:.6,pay:240,tr:1},{n:'S',c:'#8a4fb0',st:44,cap:170,eff:1.1,pay:900,tr:2},{n:'SS',c:'#d9503c',st:78,cap:280,eff:1.9,pay:3000,tr:3},{n:'SSS',c:'#c98a10',st:135,cap:450,eff:3.2,pay:9000,tr:4}];
export const TRAITS=[{n:'손맛',d:'먹거리에서 일하면 수입 +30%',k:'food',v:.3},{n:'흥정꾼',d:'장터에서 일하면 수입 +30%',k:'shop',v:.3},{n:'살뜰한 손길',d:'쉼터에서 일하면 수입 +30%',k:'rest',v:.3},{n:'타고난 광대',d:'놀이에서 일하면 수입 +30%',k:'play',v:.3},{n:'이야기 선생',d:'배움에서 일하면 수입 +30%',k:'learn',v:.3},{n:'정겨운 주인',d:'숙소에서 일하면 수입 +30%',k:'stay',v:.3},{n:'무쇠 팔',d:'일터에서 일하면 수입 +30%',k:'work',v:.3},{n:'소문난 얼굴',d:'마을 손님 +5%',k:'crowd',v:.05},{n:'잔치 체질',d:'잔치 점수 +30%',k:'fest',v:.3},{n:'햇살 웃음',d:'온 마을 행복이 천천히 오름',k:'cheer',v:.15},{n:'눈썰미',d:'마을 점수를 더 자주 얻음 +4%',k:'pt',v:.04}];
export const TICKETS=[{n:'나뭇잎 초대장',cost:350,p:[62,27,8.5,2,.45,.05]},{n:'은빛 초대장',cost:4500,p:[22,42,26,8,1.7,.3]},{n:'황금 초대장',cost:32000,p:[0,22,44,25,7.5,1.5]}];
export const CAP=[0,8,13,19,26,34,42,50,60];
export const SPECIES=['수달','고슴도치','왜가리','너구리','토끼','두꺼비'];
export const NAMES='모루 단비 여울 도담 누리 가람 보늬 해솔 미르 다온 아라 새벽 두루 소담 한별 나래 이든 라온 벼리 마루 윤슬 바론 초롱 달래 시내 고은 버들 잔디 이랑 노을 구름 산들 파랑 자두 머루 다래 봄이 여름 가온 하람 솔비 은새 찬솔 들찬 새론 온유 해나 별하'.split(' ');
export const RANKS=[null,
{name:'이끼 마을',pop:0,charm:0,lanes:0,star:0},{name:'조가비 마을',pop:4,charm:230,lanes:1,star:0},{name:'물결 마을',pop:9,charm:700,lanes:2,star:1},
{name:'등불 마을',pop:15,charm:1350,lanes:4,star:3},{name:'돛 마을',pop:22,charm:2150,lanes:6,star:5},{name:'고래 마을',pop:30,charm:2900,lanes:9,star:7},
{name:'별빛 마을',pop:38,charm:3600,lanes:12,star:10},{name:'전설의 거북 마을',pop:46,charm:4300,lanes:14,star:14}];
export const GIFTS=[{name:'손때 묻은 끌',s:0},{name:'이야기 구슬',s:1},{name:'별 지도 조각',s:2},{name:'소금 주먹밥',s:3}];
export const FEST=[{name:'그물 엮기 겨루기',s:0},{name:'허풍 큰잔치',s:1},{name:'수수께끼 바다',s:2},{name:'뗏목 끌기',s:3}];
export const RIVALS=['가오리섬','해마 언덕','집게발 나루','문어 다리 마을'];
