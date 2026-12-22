/* Daily gameplay, gift calendar and library. No network or personal data collection. */
const BIRTHDAY='2027-03-20', QUEST_ALL_REWARD=5, ATTEND_REWARD=3;
const MILESTONES=[{n:3,r:5},{n:7,r:10},{n:14,r:20},{n:30,r:32},{n:60,r:50},{n:90,r:70},{n:120,r:90},{n:180,r:120},{n:270,r:150},{n:365,r:200},{n:540,r:250},{n:730,r:320}];
const dateNum=k=>Math.floor(Date.parse(k+'T00:00:00Z')/86400000);
const dateFromNum=n=>new Date(n*86400000).toISOString().slice(0,10);
const dateShift=(k,n)=>dateFromNum(dateNum(k)+n);
const rotatingIndex=(k,n,offset=0)=>((dateNum(k)+offset)%n+n)%n;
const getTheme=k=>DOYEON_DAILY.themes[rotatingIndex(k,DOYEON_DAILY.themes.length,2)];
const getQuestion=(cat,k=day())=>{const pool=DOYEON_DAILY[cat];return pool[rotatingIndex(k,pool.length,cat==='theology'?7:0)]};
const getQuests=(k=day())=>[{id:'pet',name:'도연이 쓰다듬어 주기',goal:5,emoji:'♡',reward:3,action:'pet-button'},DOYEON_DAILY.rotating[rotatingIndex(k,DOYEON_DAILY.rotating.length)],{id:'quiz',name:'오늘의 서재 문제 풀기',goal:1,emoji:'📖',reward:3,action:'study'}];
function ensureDaily(){if(!state.dailyRecords||typeof state.dailyRecords!=='object')state.dailyRecords={};if(!Array.isArray(state.ownedDecor))state.ownedDecor=[];if(!Array.isArray(state.milestoneClaimed))state.milestoneClaimed=[];if(!state.decor)state.decor='';if(typeof state.birthdayClaim!=='boolean')state.birthdayClaim=false}
function rec(k=day()){ensureDaily();const d=state.dailyRecords[k]||(state.dailyRecords[k]={attended:false,attendReward:0,actions:{},claimed:[],quiz:{},bonus:false});d.actions ||= {};d.claimed ||= [];d.quiz ||= {};return d}
function attendanceCount(){ensureDaily();return Object.values(state.dailyRecords).filter(r=>r.attended).length}
function streak(k=day()){ensureDaily();let count=0;for(let n=dateNum(k);state.dailyRecords[dateFromNum(n)]?.attended;n--)count++;return count}
function seasonForDay(k){
 const md=k.slice(5);
 if(md==='12-25')return {id:'christmas',item:'christmas-present',label:'MERRY CHRISTMAS!',name:'크리스마스 선물상자',emoji:'🎁'};
 if(md==='03-20'&&k>=BIRTHDAY)return {id:'birthday',item:'birthday-firework',label:'HAPPY BIRTHDAY!',name:'생일 폭죽',emoji:'🎉'};
 return null
}
function awardHoliday(k,d){
 const season=seasonForDay(k);
 if(!season||!d.attended||d.holidayItem)return false;
 if(!state.ownedDecor.includes(season.item))state.ownedDecor.push(season.item);
 d.holidayItem=season.item;
 return true
}
function dailyVisit(){const d=rec();if(!d.attended){d.attended=true;d.attendReward=ATTEND_REWARD;d.attendCoins=8;state.stars+=ATTEND_REWARD;addCoins(8);addXP(3,'출석');let total=attendanceCount();for(const m of MILESTONES){if(total>=m.n&&!state.milestoneClaimed.includes(m.n)){state.milestoneClaimed.push(m.n);d.attendReward+=m.r;state.stars+=m.r;const bonusCoins=Math.ceil(m.r/2);addCoins(bonusCoins);d.attendCoins+=bonusCoins;addXP(Math.ceil(m.r/3),'누적 출석 보상')}}awardHoliday(day(),d);state.visit=day();save();return true}const holiday=awardHoliday(day(),d);state.visit=day();save();return holiday}
function countAction(id){return rec().actions[id]||0}
function logDaily(id,amount=1){const d=rec();d.actions[id]=(d.actions[id]||0)+amount;save();render()}
function questSummary(){const d=rec(),qs=getQuests();const done=qs.filter(q=>(d.actions[q.id]||0)>=q.goal).length;return {qs,done,claimed:d.claimed.length,available:qs.filter(q=>(d.actions[q.id]||0)>=q.goal&&!d.claimed.includes(q.id)).length}}
function fmtShort(k){return k.slice(5).replace('-','.')}
function quizCount(){return Object.keys(rec().quiz).length}
function renderDaily(){
  if(!$('daily-hub'))return;
  let d=rec(),q=questSummary(),total=attendanceCount(),st=streak(),quiz=quizCount(),theme=getTheme(day()),m=MILESTONES.find(x=>x.n>total);
  $('daily-quick-count').textContent=q.done+'/3';$('study-count').textContent=quiz+'/2';
  $('quick-dot').hidden=!(q.available||q.done===3&&!d.bonus);
  $('from-soso').textContent='FROM. 너의 마니또 소소와플';
  $('daily-theme').textContent=theme.icon+' '+theme.name;$('room').style.setProperty('--daily-color',theme.tint);$('room').dataset.dailyEffect=theme.effect;
  $('daily-weather').textContent=theme.effect==='stars'?'✦ · ✧':theme.effect==='petals'?'✿ · ❀':theme.effect==='rain'?'╎╎╎':theme.effect==='sun'?'☀':theme.effect==='cloud'?'☁':theme.effect==='books'?'✦':'';
  const season=seasonForDay(day());
  $('room').dataset.holiday=season?.id||'';
  $('room').classList.toggle('birthday',season?.id==='birthday');
  $('holiday-tag').hidden=!season;$('holiday-tag').textContent=season?.label||'';
  $('holiday-note').hidden=!season;
  $('holiday-note').textContent=season?season.emoji+' '+season.name+(d.holidayItem?' · 오늘의 한정 출석 보상 획득!':' · 오늘 출석하면 획득!'):'';
  let deco=DOYEON_DAILY.shop.find(x=>x.id===state.decor&&state.ownedDecor.includes(x.id));$('room-prop').textContent=deco?.emoji||'';$('room-prop').hidden=!deco;$('room-prop').setAttribute('aria-label',deco?.name||'방 장식');
  const days=Array.from({length:7},(_,i)=>dateShift(day(),i-6)),week=['일','월','화','수','목','금','토'];
  const dayHtml=days.map(k=>{const hit=!!state.dailyRecords[k]?.attended;return '<div class="stamp '+(hit?'hit ':'')+(k===day()?'today':'')+'"><small>'+week[new Date(k+'T00:00:00Z').getUTCDay()]+'</small><i>'+ (hit?'✓':'·') +'</i><small>'+fmtShort(k)+'</small></div>'}).join('');
  $('attendance-state').textContent=d.attended?'출석 완료 · ✦ '+d.attendReward+' · 🪙 '+(d.attendCoins||0):'오늘 출석 대기';$('attendance-count').textContent=total+'일';$('streak-count').textContent=st+'일';$('attendance-calendar').innerHTML=dayHtml;
  $('milestone').textContent=m?'누적 '+m.n+'일 달성 시 ✦ '+m.r+' 추가 선물':'모든 준비된 출석 기념 보상 달성!';
  $('milestone-progress').style.width=m?Math.min(100,total/m.n*100)+'%':'100%';
  $('quest-overview').textContent=q.done+' / 3 완료';$('quest-list').innerHTML=dailyQuestRows();
  $('quest-bonus').textContent=d.bonus?'오늘의 완수 보상 수령 완료':q.done===3?'완수 보상 받기 · ✦ 5 · 🪙 5':'완수 보상 · ✦ 5 · 🪙 5';
  $('quest-bonus').disabled=d.bonus||q.done<3;
  $('history-card').querySelector('small').textContent=rec().quiz.history?'✓ 오늘 완료':'✦ 2 · 🪙 2~3';
  $('theology-card').querySelector('small').textContent=rec().quiz.theology?'✓ 오늘 완료':'✦ 2 · 🪙 2~3';
  const remain=Math.max(0,dateNum(BIRTHDAY)-dateNum(day()));$('birthday-count').textContent=day()<BIRTHDAY?'D-'+remain:day()===BIRTHDAY?'HAPPY BIRTHDAY!':'생일 선물 열기';
  $('birthday-desc').textContent=day()<BIRTHDAY?'우리 둘의 생일 3.20에 열리는 특별 선물':state.birthdayClaim?'2027년 생일의 추억을 다시 볼 수 있어요.':'늦게 찾아와도 언제든 받을 수 있는 특별 선물';
  $('birthday-flag').textContent=day()<BIRTHDAY?'🔒':'🎁';
  $('daily-reward-star').textContent=state.stars;
  document.querySelectorAll('#quest-list [data-questclaim]').forEach(b=>b.onclick=()=>claimQuest(b.dataset.questclaim));
  document.querySelectorAll('#quest-list [data-questgo]').forEach(b=>b.onclick=()=>goQuest(b.dataset.questgo));
}
function dailyQuestRows(){const d=rec();return getQuests().map(q=>{let progress=Math.min(q.goal,d.actions[q.id]||0),done=progress>=q.goal,claimed=d.claimed.includes(q.id);return `<div class="quest-row"><span class="quest-symbol">${q.emoji}</span><div class="quest-text"><b>${q.name}</b><div class="quest-detail"><span>${progress}/${q.goal}</span><div class="quest-meter"><i style="width:${progress/q.goal*100}%"></i></div><span class="quest-xp">✦ ${q.reward} · 🪙 3</span></div></div><button class="quest-small ${done?'complete':''}" ${claimed?'disabled':done?'data-questclaim="'+q.id+'"':'data-questgo="'+q.action+'"'}>${claimed?'✓ 수령':done?'받기':'진행'}</button></div>`}).join('')}
function claimQuest(id){const d=rec(),q=getQuests().find(x=>x.id===id);if(!q||d.claimed.includes(id)||(d.actions[id]||0)<q.goal)return;d.claimed.push(id);state.stars+=q.reward;addCoins(3);addXP(2,'퀘스트 완료');save();render();if(!$('modal').hidden&&$('sheettitle').textContent==='오늘의 퀘스트')dailySheet();toast('퀘스트 완료! 별 조각 +'+q.reward+' · 코인 +3');ping('reward')}
function claimBonus(){const d=rec(),q=questSummary();if(d.bonus||q.done<3)return;d.bonus=true;state.stars+=QUEST_ALL_REWARD;addCoins(5);addXP(4,'일일 퀘스트 완수');save();render();if(!$('modal').hidden&&$('sheettitle').textContent==='오늘의 퀘스트')dailySheet();toast('일일 퀘스트 완수! 별 조각 +'+QUEST_ALL_REWARD);ping('reward');fx('✦',5)}
function goQuest(id){if(!$('modal').hidden)close();if(id==='study')openStudy();else{const e=$(id);if(e){document.querySelector('.device').scrollIntoView({behavior:'smooth',block:'start'});e.click()}}}
function dailySheet(){const d=rec(),q=questSummary();open('오늘의 퀘스트',day().replaceAll('-','.')+' · 매일 한국 시간 자정에 갱신',`<div class="daily-quest-panel"><div class="quest-sheet-header">오늘의 진행도 <strong>${q.done}/3</strong></div><div id="sheet-quests">${dailyQuestRows()}</div><button class="primary" id="sheetbonus" ${d.bonus||q.done<3?'disabled':''}>${d.bonus?'완수 보상 수령 완료':'완수 보상 · ✦ 5 · 🪙 5'}</button></div><p class="muted">하루를 건너뛰어도 이미 얻은 별 조각이나 누적 출석 기록은 사라지지 않아요.</p>`);document.querySelectorAll('#sheet-quests [data-questclaim]').forEach(b=>b.onclick=()=>claimQuest(b.dataset.questclaim));document.querySelectorAll('#sheet-quests [data-questgo]').forEach(b=>b.onclick=()=>goQuest(b.dataset.questgo));$('sheetbonus').onclick=claimBonus}
function openStudy(){open('도연이의 오늘의 서재','역사와 신학, 매일 바뀌는 두 가지 이야기.',`<div class="study-pair"><button class="study-choice" data-study="history"><span>🏛️</span><b>역사 탐구</b><small>${rec().quiz.history?'✓ 오늘 완료':'✦ 2 · 🪙 2~3'}</small></button><button class="study-choice" data-study="theology"><span>📖</span><b>신학 탐구</b><small>${rec().quiz.theology?'✓ 오늘 완료':'✦ 2 · 🪙 2~3'}</small></button></div><p class="muted">틀려도 괜찮아요. 두 분야 모두 답을 확인하고 해설을 읽으면 보상을 받아요. 특정 교단의 입장을 강요하지 않는 역사적·학술적 문제로 구성했어요.</p>`);document.querySelectorAll('[data-study]').forEach(b=>b.onclick=()=>quizSheet(b.dataset.study))}
function optionsOrder(q,cat,k=day()){let x=rotatingIndex(k,3,cat==='history'?0:1);return [0,1,2].map(i=>(i+x)%3)}
function quizSheet(cat){if(!['history','theology'].includes(cat))return;const k=day(),q=getQuestion(cat,k),r=rec(k).quiz[cat],order=optionsOrder(q,cat,k),name=cat==='history'?'역사 탐구':'신학 탐구';let html=`<div class="quiz-title">${q.q}</div><div class="quiz-answers">${order.map(i=>`<button class="quiz-option ${r&&i===q.correct?'correct':''} ${r&&i===r.answer&&i!==q.correct?'incorrect':''}" data-answer="${i}" ${r?'disabled':''}>${q.a[i]}${r&&i===q.correct?' ✓':''}</button>`).join('')}</div>`;
if(r){html+=`<div class="quiz-explanation"><b>${r.answer===q.correct?'정답이에요!':'오늘 하나 더 알게 됐어요.'}</b><p>${q.note}</p><a href="${q.url}" target="_blank" rel="noopener noreferrer">출처: ${q.source}</a><small>참여 보상 ✦ +2 · 🪙 ${r.answer===q.correct?3:2} 수령 완료</small></div><button class="secondary" id="studyback">서재로 돌아가기</button>`}else{html+='<p class="muted">선택하면 정답과 함께 짧은 해설을 볼 수 있어요.</p>'}open(name,k.replaceAll('-','.')+' · 오늘의 문제',html);if(r){$('studyback').onclick=openStudy}else{document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=e=>{const answer=Number(b.dataset.answer);if(day()!==k){close();toast('새로운 날의 문제가 도착했어요.');openStudy();return}const d=rec(k);if(d.quiz[cat])return;d.quiz[cat]={answer,correct:answer===q.correct};d.actions.quiz=(d.actions.quiz||0)+1;state.stars+=2;addCoins(answer===q.correct?3:2);addXP(answer===q.correct?3:2,'서재 탐구');save();render();quizSheet(cat);toast('서재 참여 보상 ✦ +2 · 🪙 '+(answer===q.correct?3:2));ping('reward')})}}
function shopSheet(){const balance=state.stars;open('별 조각 교환소','도연이가 모은 별 조각으로 방을 꾸며요.',`<div class="shop-balance">보유 별 조각 <strong>✦ ${balance}</strong></div><div class="shop-grid">${DOYEON_DAILY.shop.map(item=>{let owned=state.ownedDecor.includes(item.id),equipped=state.decor===item.id;return `<div class="shop-item"><div class="shop-emoji">${item.emoji}</div><b>${item.name}</b><small>${item.desc}</small><button class="shop-buy" data-shop="${item.id}" ${(!owned&&item.exclusive)||(!owned&&balance<item.price)?'disabled':''}>${equipped?'✓ 전시 중 · 빼기':owned?'방에 전시':item.exclusive?item.unlockLabel||'3.20 생일 선물':'✦ '+item.price+' 교환'}</button></div>`}).join('')}</div><p class="muted">별 조각은 게임 안에서만 모으는 가상 보상이에요.</p>`);document.querySelectorAll('[data-shop]').forEach(b=>b.onclick=()=>{const item=DOYEON_DAILY.shop.find(x=>x.id===b.dataset.shop);if(!item)return;const owned=state.ownedDecor.includes(item.id);if(!owned){if(item.exclusive||state.stars<item.price)return;state.stars-=item.price;state.ownedDecor.push(item.id);state.decor=item.id;toast(item.name+'을 획득했어요!');ping('reward')}else{state.decor=state.decor===item.id?'':item.id;toast(state.decor?'방에 장식했어요.':'장식을 보관했어요.')}save();render();shopSheet()})}
function birthdaySheet(){const unlocked=day()>=BIRTHDAY,remaining=Math.max(0,dateNum(BIRTHDAY)-dateNum(day()));if(!unlocked){open('3월 20일, 우리 둘의 생일','소소와플 × 유도연',`<div class="birthday-locked"><span>🎂</span><strong>D-${remaining}</strong></div><h3>2027.03.20 생일 이벤트</h3><p>3월 20일이 되면 특별 생일 축하 일러스트와 한정 선물이 열려요. 당일 출석 시 생일 모자와 폭죽 장식도 받을 수 있어요. 기존 생일 선물은 늦게 찾아와도 받을 수 있어요.</p><p class="muted">2027.03.20 · 한국 시간 자정 공개</p>`);return}open('도연아, 생일 축하해!','2027.03.20 · 소소와플과 유도연의 같은 생일',`<div class="birthday-postcard"><img id="birthday-art" src="./assets/birthday.png" alt="도연이에게 생일 케이크를 건네는 소소와플"><p id="birthday-art-offline" class="muted" hidden>생일 일러스트를 불러올 수 없어요. 인터넷에 연결해 주세요. 잠시 후 다시 열어 주세요.</p></div><div class="birthday-greeting"><b>HAPPY BIRTHDAY!</b>3월 20일, 소소와플 & 유도연</div><button class="primary" id="claimBirthday" ${state.birthdayClaim?'disabled':''}>${state.birthdayClaim?'생일 선물 수령 완료':'🎁 생일 선물 받기 · ✦ 32 · 🪙 32 & 케이크'}</button><a class="birthday-save" href="assets/birthday.png" download="유도연_소소와플_2027_생일축하.png">축하 일러스트 이미지 저장</a>`);const art=$('birthday-art');art.onerror=()=>{art.hidden=true;$('birthday-art-offline').hidden=false};if(art.complete&&!art.naturalWidth)art.onerror();$('claimBirthday').onclick=()=>{if(state.birthdayClaim||day()<BIRTHDAY)return;state.birthdayClaim=true;state.stars+=32;addCoins(32);addXP(30,'생일 선물');if(!state.ownedDecor.includes('cake'))state.ownedDecor.push('cake');state.decor='cake';save();render();birthdaySheet();toast('생일 축하해! ✦ +32 · 케이크 획득');ping('reward');fx('🎉',8)}}
function initializeDailyUI(){ensureDaily();$('daily-quick').onclick=dailySheet;$('study-quick').onclick=openStudy;$('quest-bonus').onclick=claimBonus;$('history-card').onclick=()=>quizSheet('history');$('theology-card').onclick=()=>quizSheet('theology');$('shop-open').onclick=shopSheet;$('birthday-open').onclick=birthdaySheet;$('room-prop').onclick=shopSheet;$('daily-view-all').onclick=dailySheet}
