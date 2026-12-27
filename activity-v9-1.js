/* Game expansion: activities, collection, achievements and discreet notifications. */
const JOBS=[
 {id:'construction',name:'공사장 일손 돕기',icon:'🦺',scene:2,seconds:11,coins:22,xp:18,food:-14,energy:-23,clean:-20,mood:-12},
 {id:'mission',name:'선교 활동',icon:'📖',scene:3,seconds:8,coins:14,xp:14,food:-9,energy:-13,clean:-5,mood:-5},
 {id:'kindergarten',name:'유치부 돌보기',icon:'🧸',scene:4,seconds:8,coins:16,xp:12,food:-10,energy:-16,clean:-9,mood:-7},
 {id:'cafe',name:'카페 일손 돕기',icon:'☕',scene:5,seconds:7,coins:12,xp:9,food:-7,energy:-11,clean:-8,mood:-4},
 {id:'library',name:'도서관 정리',icon:'📚',scene:3,seconds:6,coins:10,xp:8,food:-5,energy:-9,clean:-4,mood:-3},
 {id:'garden',name:'정원 가꾸기',icon:'🌿',scene:5,seconds:9,coins:17,xp:13,food:-10,energy:-17,clean:-15,mood:-6}
];
const WALKS=[
 {id:'park',name:'공원 한 바퀴',icon:'🌳',scene:1,seconds:6,coins:0,xp:5,food:-3,energy:-7,clean:-2,mood:22},
 {id:'river',name:'강변 산책',icon:'🌊',scene:0,seconds:9,coins:0,xp:8,food:-5,energy:-12,clean:-4,mood:34},
 {id:'gardenwalk',name:'꽃길 산책',icon:'🌸',scene:1,seconds:8,coins:0,xp:7,food:-4,energy:-9,clean:-3,mood:28}
];
const EXTRA_GAMES=[
 {id:'fishing',name:'물고기 낚시',icon:'🎣',scene:0,xp:9,coins:5,food:-3,energy:-10,clean:-3,mood:18,desc:'찌가 움직일 때 낚아 올려요.'},
 {id:'fruit',name:'과일 바구니',icon:'🍎',scene:5,xp:7,coins:4,food:-3,energy:-8,clean:-2,mood:22,desc:'주문한 과일을 다섯 번 찾아요.'},
 {id:'sequence',name:'기억의 발자국',icon:'🐾',scene:1,xp:12,coins:6,food:-4,energy:-12,clean:-1,mood:25,desc:'빛나는 발자국의 순서를 기억해요.'}
];
const FISH=[
 {id:'minnow',name:'피라미',icon:'🐟',xp:2,weight:34},{id:'crucian',name:'붕어',icon:'🐠',xp:3,weight:25},{id:'carp',name:'잉어',icon:'🐟',xp:5,weight:19},{id:'goldfish',name:'금빛 물고기',icon:'🐠',xp:7,weight:13},{id:'rainbow',name:'무지개 물고기',icon:'🐡',xp:12,weight:7},{id:'starfish',name:'별빛 물고기',icon:'⭐',xp:20,weight:2}
];
const USE_NAMES={pet:'쓰다듬기',meal:'식사',wash:'목욕',rest:'수면',game:'놀이',work:'일하기',walk:'산책',donate:'기부',gift:'선물',mail:'우편함',diary:'기록',quiz:'서재',quest:'퀘스트',journey:'여정',shop:'장식 교환',decor:'방 꾸미기',collection:'수집 도감'};
let activityTimer=0,gameSession=null,gameTimers=[],noticeQueue=[],noticeTimer=0,activeNotice=null,achievementReady=false,recordsTab='achievements';
function ensureV9(){
 state.useCounts=state.useCounts&&typeof state.useCounts==='object'?state.useCounts:{};
 state.activityCounts=state.activityCounts&&typeof state.activityCounts==='object'?state.activityCounts:{};
 state.fishCaught=state.fishCaught&&typeof state.fishCaught==='object'?state.fishCaught:{};
 state.achievementV9=state.achievementV9&&typeof state.achievementV9==='object'?state.achievementV9:{};
 state.secretsV9=state.secretsV9&&typeof state.secretsV9==='object'?state.secretsV9:{};
 if(state.pendingActivity&&(!activityDef(state.pendingActivity.id)||!Number.isFinite(state.pendingActivity.ends)||!Number.isFinite(state.pendingActivity.started)||!['work','walk'].includes(state.pendingActivity.kind)))state.pendingActivity=null;
 state.donationTotal=Math.max(0,Number(state.donationTotal)||0);state.donationCount=Math.max(0,Number(state.donationCount)||0);
}
function useFeature(id){ensureV9();state.useCounts[id]=(state.useCounts[id]||0)+1}
function markUsage(id){useFeature(id);save();if(achievementReady)checkAchievements()}
function activityCount(id){return state.activityCounts[id]||0}
function activityDef(id){return [...JOBS,...WALKS].find(a=>a.id===id)}
function statsLine(a){return ['food','energy','clean','mood'].map((k,i)=>['🍙','🌙','🫧','♡'][i]+' '+(a[k]>0?'+':'')+a[k]).join(' · ')}
function sceneMarkup(idx,extra=''){return '<div class="activity-scene scene-'+idx+' '+extra+'" role="img" aria-label="활동하는 도연이"></div>'}
function activityAvailable(a){return !state.sleeping&&!state.pendingActivity&&['food','energy','clean','mood'].every(k=>a[k]>=0||state[k]>=-a[k]+5)}
function statusGate(a){
 tick();completeActivity();
 if(state.sleeping){toast(WAKE_PROMPT);return false}
 if(state.pendingActivity){showActivityProgress();return false}
 if(!activityAvailable(a)){toast('활동할 수 있는 상태 수치가 부족해요. 밥과 휴식, 목욕으로 회복해 주세요.');return false}
 return true
}
function changeActivityStats(a){for(const k of ['food','energy','clean','mood'])careChange(k,a[k]||0)}
function activityMenu(kind){
 ensureV9();tick();completeActivity();if(state.pendingActivity){showActivityProgress();return}
 const list=kind==='work'?JOBS:WALKS;
 open(kind==='work'?'도연이의 일터':'도연이와 산책',kind==='work'?'활동마다 코인과 XP, 상태 변화가 달라요.':'기분을 회복하고 새로운 풍경을 만나 봐요.',`<div class="wallet-panel"><div><small>돌봄 코인</small><b>🪙 ${state.coins.toLocaleString('ko-KR')}</b></div><div><small>현재 체력</small><b>🌙 ${Math.round(state.energy)}</b></div></div><div class="v9-activity-list">${list.map(a=>`<article class="v9-activity-card">${sceneMarkup(a.scene)}<div><b>${a.icon} ${a.name}</b><small>${statsLine(a)}</small><small>${a.seconds}초 · +${a.xp} XP ${a.coins?'· 🪙 +'+a.coins:''}</small></div><button class="drawer-action" data-activity="${a.id}" ${activityAvailable(a)?'':'disabled'}>시작</button></article>`).join('')}</div><p class="muted">활동을 시작하면 상태 수치가 감소하고, 완료하면 보상을 받아요. 앱을 잠시 닫아도 진행 시간이 유지돼요.</p>`);
 document.querySelectorAll('[data-activity]').forEach(b=>b.onclick=()=>startActivity(kind,b.dataset.activity));
}
function startActivity(kind,id){
 const a=activityDef(id);if(!a||!(kind==='work'?JOBS:WALKS).includes(a)||!statusGate(a))return;
 changeActivityStats(a);state.pendingActivity={id,kind,started:Date.now(),ends:Date.now()+a.seconds*1000};save();render();showActivityProgress()
}
function completeActivity(){
 const p=state.pendingActivity;if(!p||Date.now()<p.ends)return false;
 const a=activityDef(p.id);state.pendingActivity=null;
 if(!a){save();return false}
 state.activityCounts[a.id]=(state.activityCounts[a.id]||0)+1;useFeature(p.kind);
 const d=rec();d.actions[p.kind]=(d.actions[p.kind]||0)+1;
 addCoins(a.coins);addXP(a.xp,a.name);state.lastActivity={id:a.id,at:Date.now(),xp:a.xp,coins:a.coins};
 save();msg(a.name+' 완료! +'+a.xp+' XP'+(a.coins?' · 🪙 +'+a.coins:''));eventNotice('활동 완료',a.name+' · +'+a.xp+' XP'+(a.coins?' · 코인 +'+a.coins:''),'records');return true
}
function showActivityProgress(){
 const p=state.pendingActivity;if(!p){activityMenu('work');return}
 const a=activityDef(p.id);if(!a){state.pendingActivity=null;save();return}
 open(a.name,'도연이가 열심히 활동하고 있어요.',sceneMarkup(a.scene,'large-activity')+'<div class="v9-progress"><i id="activity-progress-bar"></i></div><p class="activity-time" id="activity-time">진행 중</p><button class="secondary" id="activity-home">방으로 돌아가기</button>');
 $('activity-home').onclick=close;updateActivityUI()
}
function updateActivityUI(){
 const p=state.pendingActivity,overlay=$('room-activity-scene');
 if(p&&activityDef(p.id)){
  const a=activityDef(p.id);overlay.hidden=false;overlay.className='activity-scene room-activity-scene scene-'+a.scene;
  $('room').classList.add('away-activity');$('activity-resume').hidden=false;$('activity-resume').textContent=a.name+' 진행 중 · '+Math.max(0,Math.ceil((p.ends-Date.now())/1000))+'초';
  if($('activity-progress-bar')){$('activity-progress-bar').style.width=Math.min(100,Math.max(0,(Date.now()-p.started)/(p.ends-p.started)*100))+'%';$('activity-time').textContent=Math.max(0,Math.ceil((p.ends-Date.now())/1000))+'초 남았어요'}
 }else{
  overlay.hidden=true;$('room').classList.remove('away-activity');$('activity-resume').hidden=true;
  if($('activity-progress-bar')){$('activity-progress-bar').style.width='100%';$('activity-time').textContent='완료! 보상을 받았어요.'}
 }
}
function pulseActivities(){if(state.pendingActivity&&Date.now()>=state.pendingActivity.ends){render()}else updateActivityUI()}
function playMenu(){
 if(state.pendingActivity){showActivityProgress();return}if(state.sleeping){toast(WAKE_PROMPT);return}tick();
 open('도연이의 놀이터','놀이마다 보상과 상태 변화가 달라요.',`<div class="wallet-panel"><div><small>오늘 기본 놀이 보상 횟수</small><b>${Math.min(3,countAction('game'))} / 3회</b></div><div><small>현재 체력</small><b>🌙 ${Math.round(state.energy)}</b></div></div><div class="play-menu"><button id="star-game" ${state.energy<35?'disabled':''}><span>🌟</span><b>별 찾기</b><small>+3 XP · 🌙 -7 · ♡ +28</small></button><button id="memory-game" ${state.energy<35?'disabled':''}><span>📜</span><b>문헌 짝 맞추기</b><small>+5 XP · 🌙 -9 · ♡ +28</small></button></div><div class="v9-activity-list">${EXTRA_GAMES.map(a=>`<article class="v9-activity-card">${sceneMarkup(a.scene)}<div><b>${a.icon} ${a.name}</b><small>${a.desc}</small><small>${statsLine(a)}</small><small>+${a.xp} XP · 🪙 +${a.coins}</small></div><button class="drawer-action" data-new-game="${a.id}" ${activityAvailable(a)?'':'disabled'}>시작</button></article>`).join('')}</div><p class="muted">새 놀이는 성공할 때마다 코인과 XP를 받아요. 기본 별 찾기와 문헌 짝 맞추기는 기존 보상 규칙을 유지해요.</p>`);
 $('star-game').onclick=()=>{game={hits:0,target:chooseTarget()};drawGame()};$('memory-game').onclick=startMemory;
 document.querySelectorAll('[data-new-game]').forEach(b=>b.onclick=()=>startNewGame(b.dataset.newGame));
}
function gameLater(fn,ms){const id=setTimeout(fn,ms);gameTimers.push(id)}
function clearNewGame(){for(const t of gameTimers)clearTimeout(t);gameTimers=[];gameSession=null}
function gameLive(s){return gameSession===s&&!$('modal').hidden&&$('sheettitle').textContent===s.def.name}
function startNewGame(id){
 const a=EXTRA_GAMES.find(x=>x.id===id);if(!a||!statusGate(a))return;
 clearNewGame();changeActivityStats({...a,mood:0});save();render();const s=gameSession={def:a,score:0,miss:0,phase:'ready',round:0};
 if(id==='fishing')drawFishing(s);else if(id==='fruit')fruitRound(s);else sequenceRound(s)
}
function finishNewGame(s,success,extra=0,fish=null){
 if(gameSession!==s)return;const a=s.def;clearNewGame();
 useFeature('game');state.activityCounts[a.id]=(state.activityCounts[a.id]||0)+1;
 const d=rec();d.actions.game=(d.actions.game||0)+(success?1:0);
 let xp=success?a.xp+extra:1,coins=success?a.coins:0;
 if(success){state.played++;recordWin91(a.id);careChange('mood',a.mood)}else careChange('mood',4);
 if(fish){state.fishCaught[fish.id]=(state.fishCaught[fish.id]||0)+1}
 addCoins(coins);addXP(xp,a.name);save();render();
 open(a.name,success?'성공!':'다음에는 더 잘할 수 있어요.',sceneMarkup(a.scene,'large-activity')+`<div class="game-result"><b>${fish?fish.icon+' '+fish.name+' 발견!':success?'잘했어요!':'아쉬워요!'}</b><span>+${xp} XP ${coins?'· 🪙 +'+coins:''}</span></div><button class="primary" id="game-retry">다른 놀이 선택</button>`);$('game-retry').onclick=playMenu;
 if(success)eventNotice('놀이 완료',a.name+' · +'+xp+' XP','records')
}
function drawFishing(s){
 open(s.def.name,'찌가 움직이는 순간 낚아 올려요.',sceneMarkup(0,'large-activity')+'<div class="fishing-water" id="fishing-state">🎣 준비됐나요?</div><button class="primary" id="fish-action">낚싯대 던지기</button>');
 $('fish-action').onclick=()=>{
  if(s.phase==='ready'){s.phase='waiting';$('fishing-state').textContent='🌊 물고기를 기다리는 중…';$('fish-action').textContent='낚아 올리기';
   gameLater(()=>{if(!gameLive(s)||s.phase!=='waiting')return;s.phase='bite';$('fishing-state').textContent='‼️ 입질이다!';$('fishing-state').classList.add('bite');gameLater(()=>{if(gameLive(s)&&s.phase==='bite')finishNewGame(s,false)},1400)},1200+Math.random()*2600)
  }else if(s.phase==='bite'){let r=Math.random()*100,fish=FISH.find(f=>(r-=f.weight)<0)||FISH[0];finishNewGame(s,true,fish.xp,fish)}
  else if(s.phase==='waiting')finishNewGame(s,false)
 }
}
const FRUIT=['🍎','🍐','🍊','🍓','🍇','🍑'];
function fruitRound(s){
 if(gameSession!==s)return;const target=FRUIT[Math.floor(Math.random()*FRUIT.length)],choices=[...FRUIT].sort(()=>Math.random()-.5);
 open(s.def.name,'요청한 과일을 골라 바구니에 담아요.',sceneMarkup(5)+'<div class="game-score">'+s.score+' / 5 · 실수 '+s.miss+' / 3</div><div class="fruit-target">찾아 주세요: '+target+'</div><div class="game-grid">'+choices.map(f=>'<button class="game-cell" data-fruit="'+f+'">'+f+'</button>').join('')+'</div>');
 document.querySelectorAll('[data-fruit]').forEach(b=>b.onclick=()=>{if(!gameLive(s))return;if(b.dataset.fruit===target)s.score++;else s.miss++;if(s.score>=5)finishNewGame(s,true);else if(s.miss>=3)finishNewGame(s,false);else fruitRound(s)})
}
const FOOTPRINTS=['🌸','🌿','⭐','🍄'];
function sequenceRound(s){
 if(gameSession!==s)return;s.round++;s.seq=Array.from({length:s.round+2},()=>FOOTPRINTS[Math.floor(Math.random()*4)]);s.input=[];s.phase='show';
 open(s.def.name,'순서를 기억해요! 3라운드에 도전해 보세요.',sceneMarkup(1)+'<div class="game-score">라운드 '+s.round+' / 3</div><div class="sequence-line" id="sequence-line">'+s.seq.join('　')+'</div><div class="game-grid" id="sequence-choices">'+FOOTPRINTS.map(x=>'<button class="game-cell" data-seq="'+x+'" disabled>'+x+'</button>').join('')+'</div>');
 gameLater(()=>{if(!gameLive(s))return;s.phase='answer';$('sequence-line').textContent='기억한 순서대로 눌러 주세요.';document.querySelectorAll('[data-seq]').forEach(b=>{b.disabled=false;b.onclick=()=>{if(s.phase!=='answer'||!gameLive(s))return;const x=b.dataset.seq;if(x!==s.seq[s.input.length]){finishNewGame(s,false);return}s.input.push(x);$('sequence-line').textContent=s.input.join('　');if(s.input.length===s.seq.length){s.phase='done';if(s.round===3)finishNewGame(s,true);else sequenceRound(s)}}})},1600+s.round*300)
}
function donateSheet(){
 open('마음을 나누는 기부','가상 돌봄 코인으로만 참여해요. 실제 금전 기부가 아니에요.',`<div class="wallet-panel"><div><small>보유 코인</small><b>🪙 ${state.coins}</b></div><div><small>지금까지 기부</small><b>♥ ${state.donationTotal}</b></div></div><div class="v9-donate"><span>🤝</span><h3>도연이의 작은 나눔</h3><p>기부는 재화를 되돌려 받지 않지만, 추억과 도전 과제가 남아요.</p></div><div class="donation-grid">${[1,5,10,25,50,100].map(n=>`<button class="secondary" data-donate="${n}" ${state.coins<n?'disabled':''}>🪙 ${n}</button>`).join('')}</div><p class="muted">기부한 코인은 반환되지 않아요.</p>`);
 document.querySelectorAll('[data-donate]').forEach(b=>b.onclick=()=>{const n=Number(b.dataset.donate);if(![1,5,10,25,50,100].includes(n)||state.coins<n)return;state.coins-=n;state.donationTotal+=n;state.donationCount++;useFeature('donate');save();render();donateSheet();toast('마음을 나누었어요! ♥ '+n)})
}
const SPECIAL_BADGES=[
 {id:'s01',title:'작은 비밀을 찾아서',emoji:'✨'},{id:'s02',title:'별빛의 약속',emoji:'🌟'},{id:'s03',title:'시간의 작은 틈',emoji:'⌛'},{id:'s04',title:'포근한 발견',emoji:'🪴'},{id:'s05',title:'숨은 마음',emoji:'💌'},{id:'s06',title:'행운의 숫자',emoji:'🍀'}
];
function revealSecret(id){
 if(state.secretsV9[id]||!SPECIAL_BADGES.some(b=>b.id===id))return;
 state.secretsV9[id]=Date.now();save();checkAchievements()
}
function installSecrets(){
 const triggers=[['.frommark','s01',7],['#daily-theme','s02',6],['#clock','s03',5],['.window-view','s04',4],['.from-signature','s05',6]];
 triggers.forEach(([selector,id,count])=>{const el=document.querySelector(selector);if(!el)return;let hits=0,last=0;el.addEventListener('click',()=>{const now=Date.now();hits=now-last<1400?hits+1:1;last=now;if(hits>=count){hits=0;revealSecret(id)}})});
}
function normalBadgeDefs(){
 const base=achievements.map((a,i)=>({...a,id:'legacy-'+i,test:i===13?()=>FOOD_ITEMS.filter(f=>!["toast","soup","tea","pasta"].includes(f.id)).every(f=>state.foodTasted?.[f.id]):a.test}));
 const firsts=Object.entries(USE_NAMES).map(([id,label])=>({id:'use-'+id,emoji:'✦',title:label+' 첫걸음',desc:label+' 처음 이용하기',test:()=>!!state.useCounts[id]}));
 const extras=[
 {id:'jobs-all',emoji:'🧰',title:'만능 일꾼',desc:'모든 일 종류 완료',test:()=>JOBS.every(a=>activityCount(a.id)>0)},
 {id:'jobs-10',emoji:'🪙',title:'성실한 하루',desc:'일 10회 완료',test:()=>JOBS.reduce((n,a)=>n+activityCount(a.id),0)>=10},
 {id:'walks-all',emoji:'👟',title:'길을 따라',desc:'모든 산책 코스 완료',test:()=>WALKS.every(a=>activityCount(a.id)>0)},
 {id:'games-all',emoji:'🎮',title:'놀이 탐험가',desc:'모든 새 미니 게임 이용',test:()=>EXTRA_GAMES.every(a=>activityCount(a.id)>0)},
 {id:'fish-1',emoji:'🎣',title:'첫 물고기',desc:'낚시 성공',test:()=>Object.keys(state.fishCaught).length>0},
 {id:'fish-all',emoji:'🐠',title:'낚시 도감 완성',desc:'모든 물고기 발견',test:()=>FISH.every(f=>state.fishCaught[f.id]>0)},
 {id:'donate-25',emoji:'🤝',title:'작은 나눔',desc:'누적 코인 25 기부',test:()=>state.donationTotal>=25},
 {id:'donate-100',emoji:'♥',title:'따뜻한 마음',desc:'누적 코인 100 기부',test:()=>state.donationTotal>=100},
 {id:'decor-3',emoji:'🏡',title:'나만의 방',desc:'장식 3개 동시 배치',test:()=>placedDecorItems().length>=3},
 {id:'level-100',emoji:'🌟',title:'별을 넘어',desc:'Lv. 100 달성',test:()=>levels()>=100},
 {id:'level-200',emoji:'👑',title:'끝없는 여정',desc:'Lv. 200 달성',test:()=>levels()>=200},
 {id:'all-features',emoji:'🧭',title:'도연이의 하루 완전 정복',desc:'모든 기본 활동 이용',test:()=>Object.keys(USE_NAMES).every(id=>state.useCounts[id]>0)}
 ];return [...base,...firsts,...extras]
}
function eventNotice(title,detail,target='records'){
 noticeQueue.push({title,detail,target});if(!activeNotice)nextNotice()
}
function nextNotice(){
 clearTimeout(noticeTimer);const n=noticeQueue.shift(),el=$('event-notice');if(!n||!el){activeNotice=null;if(el)el.hidden=true;return}activeNotice=n;el.hidden=false;$('notice-title').textContent=n.title;$('notice-detail').textContent=n.detail;ping('reward');noticeTimer=setTimeout(()=>{el.hidden=true;activeNotice=null;nextNotice()},4000)
}
function checkAchievements(silent=false){
 if(!achievementReady)return;ensureV9();const defs=normalBadgeDefs(),newly=[];
 const award=(id,title,emoji)=>{if(state.achievementV9[id])return;state.achievementV9[id]=Date.now();newly.push({title,emoji})};
 for(const a of defs){try{if(a.test())award(a.id,a.title,a.emoji)}catch{}}
 const done=defs.filter(a=>state.achievementV9[a.id]).length;
 for(const [pct,name] of [[25,'도전의 시작'],[50,'절반의 추억'],[75,'오래 함께'],[100,'모든 도전 완수']])if(done/defs.length*100>=pct)award('progress-'+pct,name,'🏅');
 for(const b of SPECIAL_BADGES)if(state.secretsV9[b.id])award(b.id,b.title,b.emoji);
 if(SPECIAL_BADGES.every(b=>state.secretsV9[b.id]))award('secret-all','모든 비밀의 열쇠','🔑');
 if(state.donationTotal===77)revealSecret('s06');
 if(newly.length){save();if(!silent)newly.forEach(x=>eventNotice('도전 과제 달성',x.emoji+' '+x.title,'records'))}
 const masteryDone=checkMastery91(silent);updateStory91(silent);const count=$('record-count');if(count)count.textContent=(done+masteryDone)+'/'+(defs.length+MASTERY_DEFS91.length)+' 달성'
}
function checkQuestNotices(silent=false){
 if(!achievementReady)return;const d=rec();d.questNotified ||= [];
 for(const q of getQuests())if((d.actions[q.id]||0)>=q.goal&&!d.questNotified.includes(q.id)){d.questNotified.push(q.id);save();if(!silent)eventNotice('퀘스트 달성',q.name+' · 보상 받기','quests')}
 for(const kind of ['week','month']){const key=periodKey(kind,day()),progress=periodProgress(kind,key);state.journeyNotifiedV9 ||= [];for(const m of missionDefs[kind]){const token=kind+':'+key+':'+m.id;if(progress[m.id]>=m.target&&!state.journeyNotifiedV9.includes(token)){state.journeyNotifiedV9.push(token);save();if(!silent)eventNotice(kind==='week'?'주간 목표 달성':'월간 목표 달성',m.name+' · 보상 받기','journey')}}}
}
function recordsSheet(tab='achievements'){
 recordsTab=tab;ensureV9();if(tab==='collection')markUsage('collection');if(tab==='story'){storyMenu91();return}
 const defs=normalBadgeDefs(),done=defs.filter(a=>state.achievementV9[a.id]).length,tabs=[['achievements','도전 과제'],['collection','도감'],['quests','퀘스트'],['history','기록'],['story','이야기']];
 let body='';
 if(tab==='achievements'){
  const tiers=[[25,'도전의 시작'],[50,'절반의 추억'],[75,'오래 함께'],[100,'모든 도전 완수']];
  body=`<button class="mastery-entry" id="mastery-open"><span>🏆</span><span><b>활동 도전 과제</b><small>레벨과 관계없이 플레이로 달성해요.</small></span><strong id="mastery-count">${MASTERY_DEFS91.filter(d=>ensure91().badges[d.id]).length} / ${MASTERY_DEFS91.length}</strong><span>›</span></button><div class="v9-record-summary"><b>${done} / ${defs.length}</b><small>기본 도전 과제 · ${Math.floor(done/defs.length*100)}%</small><div class="quest-meter"><i style="width:${done/defs.length*100}%"></i></div></div><div class="v9-badge-grid">${[...tiers.map(([p,name])=>({id:'progress-'+p,title:name,desc:p+'% 달성',emoji:'🏅'})),...defs].map(a=>`<article class="v9-badge ${state.achievementV9[a.id]?'hit':''}"><span>${state.achievementV9[a.id]?a.emoji:'🔒'}</span><div><b>${a.title}</b><small>${a.desc}</small></div></article>`).join('')}</div>`;
  const discovered=SPECIAL_BADGES.filter(b=>state.secretsV9[b.id]);
  if(discovered.length)body+='<h3>발견한 특별한 기억</h3><div class="v9-badge-grid">'+discovered.map(a=>'<article class="v9-badge hit"><span>'+a.emoji+'</span><b>'+a.title+'</b></article>').join('')+(state.achievementV9['secret-all']?'<article class="v9-badge hit"><span>🔑</span><b>모든 비밀의 열쇠</b></article>':'')+'</div>';
 }else if(tab==='collection'){
  const owned=DOYEON_DAILY.shop.filter(i=>state.ownedDecor.includes(i.id)&&decorVisible(i.id));
  body='<h3>🎣 낚시 도감</h3><div class="v9-collection-grid">'+FISH.map(f=>{const n=state.fishCaught[f.id]||0;return '<article class="v9-collection-item"><span>'+(n?f.icon:'❔')+'</span><b>'+(n?f.name:'미발견')+'</b><small>'+(n?n+'마리':'낚시로 발견')+'</small></article>'}).join('')+'</div><h3>🏡 보유 장식</h3><div class="v9-collection-grid">'+(owned.length?owned.map(i=>'<article class="v9-collection-item"><span>'+i.emoji+'</span><b>'+i.name+'</b><small>보유</small></article>').join(''):'<p class="muted">아직 장식이 없어요.</p>')+'</div><button class="secondary" id="record-food">🍙 음식 도감 · 월간 도장</button>';
 }else if(tab==='quests'){
  const q=questSummary();body='<div class="v9-record-summary"><b>'+q.done+'/3</b><small>오늘의 퀘스트</small></div><div class="daily-quest-panel">'+dailyQuestRows()+'</div><button class="primary" id="record-daily">📋 오늘의 퀘스트 및 보상</button><button class="secondary" id="record-journey">🏅 주간·월간 여정</button>';
 }else{
  body='<div class="v9-record-summary"><b>함께한 지 '+(diff(state.first,day())+1)+'일</b><small>누적 출석 '+attendanceCount()+'일 · Lv. '+levels().toLocaleString('ko-KR')+'</small></div><div class="v9-stats-list">'+[['일한 횟수',JOBS.reduce((n,a)=>n+activityCount(a.id),0)],['산책 횟수',WALKS.reduce((n,a)=>n+activityCount(a.id),0)],['놀이 성공',state.played],['기부 코인',state.donationTotal],['낚은 물고기',Object.values(state.fishCaught).reduce((a,b)=>a+b,0)]].map(([a,b])=>'<div><b>'+a+'</b><span>'+Number(b||0).toLocaleString('ko-KR')+'</span></div>').join('')+'</div><button class="secondary" id="record-diary">♡ 오늘의 마음</button><button class="secondary" id="record-growth">✦ 성장 기록</button>';
 }
 open('도연이의 기록실','도전 과제 · 도감 · 퀘스트 · 추억 · 이야기',`<div class="record-tabs">${tabs.map(([id,label])=>'<button data-record-tab="'+id+'" class="'+(tab===id?'active':'')+'">'+label+'</button>').join('')}</div>${body}`);
 document.querySelectorAll('[data-record-tab]').forEach(b=>b.onclick=()=>recordsSheet(b.dataset.recordTab));
 const links={'mastery-open':()=>masterySheet(),'record-food':collectionSheet,'record-daily':dailySheet,'record-journey':journeySheet,'record-diary':diary,'record-growth':growthSheet};for(const [id,fn] of Object.entries(links))if($(id))$(id).onclick=fn;
 document.querySelectorAll('#content [data-questclaim]').forEach(b=>b.onclick=()=>{claimQuest(b.dataset.questclaim);recordsSheet('quests')});
 document.querySelectorAll('#content [data-questgo]').forEach(b=>b.onclick=()=>goQuest(b.dataset.questgo))
}
function initializeV9(){
 ensureV9();for(const d of Object.values(state.dailyRecords||{})){for(const id of ['pet','meal','wash','rest','game','gift','quiz'])if(d.actions?.[id]>0)state.useCounts[id]=Math.max(1,state.useCounts[id]||0);if(d.claimed?.length)state.useCounts.quest=1}
 if(state.read?.length)state.useCounts.mail=1;if(Object.keys(state.diary||{}).length)state.useCounts.diary=1;if(Object.keys(state.journeyClaims||{}).length)state.useCounts.journey=1;if(DOYEON_DAILY.shop.some(i=>!i.exclusive&&state.ownedDecor.includes(i.id)))state.useCounts.shop=1;if(placedDecorItems().length)state.useCounts.decor=1;
 $('work').onclick=()=>activityMenu('work');$('walk').onclick=()=>activityMenu('walk');$('play').onclick=playMenu;$('activity-resume').onclick=showActivityProgress;
 $('album').onclick=()=>recordsSheet();$('collection-open').onclick=()=>recordsSheet('collection');$('record-open').onclick=()=>recordsSheet();
 $('donate-open').onclick=donateSheet;$('event-notice').onclick=()=>{const n=activeNotice;clearTimeout(noticeTimer);$('event-notice').hidden=true;activeNotice=null;if(n?.target==='quests')recordsSheet('quests');else if(n?.target==='journey')journeySheet();else if(n?.target==='story'){const s=ensure91().story;if(s.active&&s.index<STORY91.length)storyChapter91(s.index);else storyMenu91()}else if(n?.target==='mastery')masterySheet();else recordsSheet();nextNotice()};
 installSecrets();achievementReady=true;checkAchievements(true);checkQuestNotices(true);save();setInterval(pulseActivities,500)
}
