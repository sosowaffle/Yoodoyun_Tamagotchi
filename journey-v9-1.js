/* Economy, food inventory, collection and time-period journeys. */
const FOOD_ITEMS=[
 {id:'rice',emoji:'🍙',name:'주먹밥',food:28,mood:4,energy:0,price:4,level:1,xp:2},
 {id:'omelet',emoji:'🍱',name:'따뜻한 도시락',food:42,mood:7,energy:5,price:8,level:1,xp:3},
 {id:'pudding',emoji:'🍮',name:'푸딩',food:12,mood:20,energy:0,price:6,level:1,xp:2},
 {id:'milk',emoji:'🥛',name:'우유',food:17,mood:9,energy:7,price:5,level:1,xp:2},
 {id:'sandwich',emoji:'🥪',name:'달걀 샌드위치',food:35,mood:8,energy:9,price:9,level:5,xp:3},
 {id:'fruit',emoji:'🍓',name:'과일 컵',food:18,mood:23,energy:10,price:10,level:15,xp:3},
 {id:'stew',emoji:'🍲',name:'따뜻한 스튜',food:55,mood:10,energy:12,price:13,level:30,xp:4},
 {id:'waffle',emoji:'🧇',name:'소소와플의 와플',food:30,mood:30,energy:10,price:15,level:45,xp:5},
 {id:'cakefood',emoji:'🍰',name:'별빛 케이크',food:36,mood:40,energy:12,price:18,level:60,xp:5},
 {id:'toast',emoji:'🍞',name:'버터 토스트',food:25,mood:9,energy:5,price:6,level:1,xp:2},
 {id:'soup',emoji:'🥣',name:'옥수수 수프',food:32,mood:15,energy:8,price:10,level:10,xp:3},
 {id:'tea',emoji:'🍵',name:'따뜻한 차',food:9,mood:20,energy:12,price:8,level:20,xp:3},
 {id:'pasta',emoji:'🍝',name:'토마토 파스타',food:49,mood:18,energy:12,price:16,level:35,xp:4},
 {id:'banquet',emoji:'🍽️',name:'기념 만찬',food:65,mood:25,energy:20,price:22,level:80,xp:6}
];
const fmtNumber=n=>Math.floor(n||0).toLocaleString('ko-KR');
function ensureJourney(){if(!Number.isFinite(state.coins))state.coins=18;state.pantry ||= {rice:2,milk:1};state.foodTasted ||= {};state.journeyClaims ||= {};state.monthStamps ||= [];state.journeySettled ||= {};state.gameWins ||= 0}
function addCoins(n){ensureJourney();state.coins=Math.max(0,state.coins+Math.floor(n));return state.coins}
function countPantry(){ensureJourney();return Object.values(state.pantry).reduce((a,b)=>a+b,0)}
function buyFood(id){ensureJourney();const f=FOOD_ITEMS.find(x=>x.id===id);if(!f||levels()<f.level||state.coins<f.price||(state.pantry[id]||0)>=99)return false;state.coins-=f.price;state.pantry[id]=(state.pantry[id]||0)+1;ensure91().buyFood++;save();render();return true}
function rescueAllowed(){ensureJourney();return state.coins<FOOD_ITEMS[0].price&&countPantry()===0&&state.supplyDate!==day()}
function claimSupply(){if(!rescueAllowed())return false;state.supplyDate=day();state.pantry.rice=1;save();render();toast('긴급 보급 주먹밥 1개를 받았어요.');return true}
function foodEffect(f){return '배부름 +'+f.food+' · 기분 +'+f.mood+(f.energy?' · 체력 +'+f.energy:'')+' · '+f.xp+' XP'}
function foodShop(){
 ensureJourney();tick();const enough=state.food<98;
 open('도연이의 식료품 가게','돌봄 코인으로 구매하고 냉장고에서 먹여요.',`<div class="wallet-panel"><div><small>보유 돌봄 코인</small><b>🪙 ${fmtNumber(state.coins)}</b></div><div><small>냉장고</small><b>🍽️ ${countPantry()}개</b></div></div><p class="food-status">현재 배부름 <strong>${Math.round(state.food)} / 100</strong>${state.sleeping?' · 자고 있어요':state.pendingActivity?' · 활동 중이에요':enough?'':' · 배가 가득 찼어요'}</p><div class="food-market">${FOOD_ITEMS.map(f=>{const unlocked=levels()>=f.level,qty=state.pantry[f.id]||0,ate=state.foodTasted[f.id]||0;return `<article class="market-food ${unlocked?'':'food-locked'}"><div class="market-emoji">${unlocked?f.emoji:'🔒'}</div><div class="market-detail"><b>${f.name}</b><small>${foodEffect(f)}</small><div class="food-meta"><span>${unlocked?'보유 '+qty+'개':'Lv. '+f.level+' 해금'}</span><span>${ate?'✓ 도감 수집':''}</span></div></div><div class="market-actions"><button class="market-buy" data-buy="${f.id}" ${!unlocked||state.coins<f.price||qty>=99?'disabled':''}>🪙 ${f.price} 구매</button><button class="market-feed" data-eat="${f.id}" ${!unlocked||qty<1||!enough||state.sleeping||state.pendingActivity?'disabled':''}>먹이기</button></div></article>`}).join('')}</div>${rescueAllowed()?'<button class="primary" id="free-supply">📦 긴급 보급 주먹밥 1개 받기</button>':''}<button class="secondary" id="food-donate">♡ 돌봄 코인 기부하기</button><div class="food-guide">코인은 일하기·출석·퀘스트·서재·놀이에서 획득해요. 별 조각은 방 장식 전용 재화예요.</div>`);
 $('food-donate').onclick=donateSheet;
 document.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{if(buyFood(b.dataset.buy)){foodShop();toast('냉장고에 '+FOOD_ITEMS.find(f=>f.id===b.dataset.buy).name+' 1개를 넣었어요.');ping('reward')}});
 document.querySelectorAll('[data-eat]').forEach(b=>b.onclick=()=>{eatFood(b.dataset.eat)});
 if($('free-supply'))$('free-supply').onclick=()=>{if(claimSupply())foodShop()};
}
function canEatFood(id){ensureJourney();return !state.sleeping&&!state.pendingActivity&&state.food<98&&(state.pantry[id]||0)>0&&FOOD_ITEMS.some(f=>f.id===id&&levels()>=f.level)}
function eatFood(id){
 tick();if(state.pendingActivity){showActivityProgress();return false}if(!canEatFood(id)){toast(state.sleeping?WAKE_PROMPT:'먹일 수 있는 음식이 없거나 배가 가득 찼어요.');foodShop();return false}
 const f=FOOD_ITEMS.find(x=>x.id===id),first=!state.foodTasted[id];state.pantry[id]--;state.foodTasted[id]=(state.foodTasted[id]||0)+1;
 close();logDaily('meal');careChange('food',f.food);careChange('mood',f.mood);careChange('energy',f.energy);state.fed++;
 animate('eat');let el=document.createElement('span');el.className='food-fx';el.textContent=f.emoji;$('room').append(el);setTimeout(()=>el.remove(),950);
 msg(f.name+' 냠냠! 맛있어!'+(first?' 새로운 맛이야!':''));let stars=state.feedDate===day()?1:0;state.feedDate=day();
 gainBond(f.xp+(first?3:0),stars+(first?1:0),first?'첫 음식 수집':'식사');
 toast(first?'새 음식 도감 등록! 추가 +3 XP':withParticle(f.name,'을','를')+' 먹였어요.');ping('reward');return true
}
function weekKey(k){const n=dateNum(k),d=new Date(n*86400000).getUTCDay();return dateShift(k,-((d+6)%7))}
function periodKey(kind,k){return kind==='week'?weekKey(k):k.slice(0,7)}
const missionDefs={
 week:[{id:'attend',name:'한 주의 출석',desc:'5일 출석',target:5,icon:'📅',coins:10,xp:10,stars:5},
 {id:'pet',name:'다정한 손길',desc:'24회 쓰다듬기',target:24,icon:'♡',coins:10,xp:10,stars:5},
 {id:'quiz',name:'깊어지는 탐구',desc:'서재 문제 6개',target:6,icon:'📖',coins:12,xp:12,stars:6}],
 month:[{id:'attend',name:'한 달의 발자국',desc:'15일 출석',target:15,icon:'📆',coins:22,xp:25,stars:15},
 {id:'quiz',name:'역사와 신학의 여정',desc:'서재 문제 20개',target:20,icon:'🏛️',coins:25,xp:30,stars:18},
 {id:'care',name:'포근한 보살핌',desc:'식사·목욕 18회',target:18,icon:'🍲',coins:25,xp:30,stars:18}]
};
function periodProgress(kind,key){ensureDaily();const rows=Object.entries(state.dailyRecords).filter(([k])=>periodKey(kind,k)===key).map(([,r])=>r);return {attend:rows.filter(r=>r.attended).length,pet:rows.reduce((n,r)=>n+(r.actions?.pet||0),0),quiz:rows.reduce((n,r)=>n+Object.keys(r.quiz||{}).length,0),care:rows.reduce((n,r)=>n+(r.actions?.meal||0)+(r.actions?.wash||0),0)}}
const missionClaimKey=(kind,key,id)=>kind+':'+key+':'+id;
function claimMission(kind,key,id,quiet=false){
 ensureJourney();const def=missionDefs[kind]?.find(m=>m.id===id);if(!def||key>periodKey(kind,day())||state.journeyClaims[missionClaimKey(kind,key,id)]||periodProgress(kind,key)[id]<def.target)return false;
 state.journeyClaims[missionClaimKey(kind,key,id)]=true;addCoins(def.coins);state.stars+=def.stars;addXP(def.xp,kind==='week'?'주간 여정':'월간 여정');
 if(kind==='month'&&missionDefs.month.every(m=>state.journeyClaims[missionClaimKey(kind,key,m.id)])&&!state.monthStamps.includes(key)){state.monthStamps.push(key);addCoins(15);state.stars+=10;addXP(20,'월간 도장');if(!quiet)toast('월간 도장 획득!')}
 save();return true;
}
function settlePastMissions(){
 ensureJourney();ensureDaily();for(const kind of ['week','month']){let now=periodKey(kind,day());let keys=new Set(Object.keys(state.dailyRecords).map(k=>periodKey(kind,k)));for(const key of keys){const token=kind+':'+key;if(key>=now||state.journeySettled[token])continue;for(const def of missionDefs[kind])claimMission(kind,key,def.id,true);state.journeySettled[token]=true}}
 save()
}
function missionDone(kind){const key=periodKey(kind,day()),p=periodProgress(kind,key);return missionDefs[kind].filter(d=>p[d.id]>=d.target).length}
function missionRows(kind){const key=periodKey(kind,day()),p=periodProgress(kind,key);return missionDefs[kind].map(d=>{const hit=p[d.id]>=d.target,got=!!state.journeyClaims[missionClaimKey(kind,key,d.id)],current=Math.min(d.target,p[d.id]);return `<div class="journey-row"><span class="journey-icon">${d.icon}</span><div><b>${d.name}</b><small>${d.desc} · ${current}/${d.target}</small><div class="quest-meter"><i style="width:${current/d.target*100}%"></i></div><small>🪙 ${d.coins} · ✦ ${d.stars} · ${d.xp} XP</small></div><button data-mission="${kind}:${d.id}" class="quest-small ${hit?'complete':''}" ${!hit||got?'disabled':''}>${got?'✓ 완료':hit?'받기':'진행 중'}</button></div>`}).join('')}
function journeySheet(){markUsage("journey");
 ensureJourney();open('도연이의 주간·월간 여정','꾸준히 할 수 있는 만큼, 함께 기록해요.',`<div class="journey-heading"><b>주간 목표</b><small>${weekKey(day())} ~ ${dateShift(weekKey(day()),6)}</small></div>${missionRows('week')}<div class="journey-heading"><b>월간 목표</b><small>${periodKey('month',day())} · 월간 도장 도전</small></div>${missionRows('month')}<div class="food-guide">월간 목표 3개 완료 시 도장과 🪙 15 · ✦ 10 · 20 XP 추가. 이미 달성한 보상은 받지 않았더라도 기간이 지나면 자동으로 지급돼요.</div><button class="secondary" id="collection-from-journey">수집 도감 보기</button>`);
 document.querySelectorAll('[data-mission]').forEach(b=>b.onclick=()=>{const [kind,id]=b.dataset.mission.split(':');if(claimMission(kind,periodKey(kind,day()),id)){render();journeySheet();ping('reward');toast('여정 보상을 받았어요!')}});
 $('collection-from-journey').onclick=collectionSheet
}
function collectionSheet(){
 ensureJourney();const discovered=FOOD_ITEMS.filter(x=>state.foodTasted[x.id]).length,first=state.first.slice(0,7),startYear=Number(first.slice(0,4)),startMonth=Number(first.slice(5,7)),remainingDays=new Date(Date.UTC(startYear,startMonth,0)).getUTCDate()-Number(state.first.slice(8,10))+1,startOffset=remainingDays<15?1:0,monthList=Array.from({length:24},(_,i)=>{let dt=new Date(Date.UTC(startYear,startMonth-1+startOffset+i,1));return dt.toISOString().slice(0,7)});
 open('도연이의 수집 도감','맛있는 기억과 함께한 달을 모아요.',`<div class="journey-heading"><b>음식 도감</b><small>${discovered} / ${FOOD_ITEMS.length} 수집</small></div><div class="collection-grid">${FOOD_ITEMS.map(f=>`<div class="collection-cell ${state.foodTasted[f.id]?'got':''}"><span>${state.foodTasted[f.id]?f.emoji:'?'}</span><b>${f.name}</b><small>${state.foodTasted[f.id]?'먹어 본 횟수 '+state.foodTasted[f.id]:'미수집'}</small></div>`).join('')}</div><div class="journey-heading"><b>함께한 24개월</b><small>${monthList.filter(k=>state.monthStamps.includes(k)).length} / 24 도장</small></div><div class="month-grid">${monthList.map((k,i)=>`<div class="month-cell ${state.monthStamps.includes(k)?'got':''}"><span>${state.monthStamps.includes(k)?'✿':'○'}</span><b>${k.slice(5)}월</b><small>${k.slice(0,4)}</small></div>`).join('')}</div><p class="muted">음식을 처음 먹이면 보너스 3 XP와 별 조각 1개를 얻어요. 월간 도장은 그 달의 여정 목표를 모두 완료하면 얻을 수 있어요. 첫 달에 15일 미만 남았다면 다음 달부터 24개월을 기록해요.</p>`);
}
function renderJourney(){ensureJourney();$('coin-count').textContent=fmtNumber(state.coins);$('pantry-count').textContent=countPantry()+'개';$('journey-count').textContent=missionDone('week')+'/3 · '+missionDone('month')+'/3';$('collection-count').textContent=FOOD_ITEMS.filter(f=>state.foodTasted[f.id]).length+'/'+FOOD_ITEMS.length+' 음식'}
function initializeJourney(){ensureJourney();$('food-market-open').onclick=foodShop;$('journey-open').onclick=journeySheet;$('collection-open').onclick=collectionSheet;settlePastMissions()}

