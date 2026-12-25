const MAX_LEVEL=100; // historical appearance milestone only
/* Unlimited leveling on the original curve. Stage 100 is a milestone, not a cap. */
const safeXP=x=>Number.isFinite(Number(x))?Math.min(Number.MAX_SAFE_INTEGER,Math.max(0,Math.floor(Number(x)))):0;
const xpRequired=level=>{const k=BigInt(Math.max(0,Math.floor(level)-1));return Number(45n+(520n*k+3n*k*k)/200n)};
const XP_REMAINDERS=[0n];
for(let k=0n;k<200n;k++)XP_REMAINDERS.push(XP_REMAINDERS.at(-1)+(520n*k+3n*k*k)%200n);
function xpForLevel(level){
 const n=BigInt(Math.max(0,Math.floor(level)-1)),s=n*(n-1n)/2n,q=n*(n-1n)*(2n*n-1n)/6n;
 return Number(45n*n+(520n*s+3n*q-(n/200n*XP_REMAINDERS[200]+XP_REMAINDERS[Number(n%200n)]))/200n)
}
function levelFromXP(xp){
 const t=safeXP(xp);let lo=1,hi=2;
 while(xpForLevel(hi)<=t)hi*=2;
 while(lo+1<hi){const m=Math.floor((lo+hi)/2);if(xpForLevel(m)<=t)lo=m;else hi=m}
 return lo
}
/* Restore the original earned XP plus all XP actually earned during v8.3.0.
   Legacy saves that skipped v8.3.0 already use the original scale. */
function migrateGrowthBalance(){
 if(state.growthBalanceVersion==='8.4.0'){state.bond=Math.max(safeXP(state.bond),safeXP(state.xpLedgerV9));state.xpLedgerV9=state.bond;save();return;}
 const n=Number(state.bond),beforeXP=Number.isFinite(n)?Math.max(0,Math.floor(n)):0;
 let priorLevel=levelFromXP(beforeXP),restoredXP=beforeXP;
 if(state.growthBalanceVersion==='8.3.0'){
  const previousRequired=l=>45+Math.floor(2.6*(l-1)+2.9*(l-1)**2);
  let threshold=0;
  priorLevel=1;
  while(priorLevel<100&&beforeXP>=threshold+previousRequired(priorLevel)){threshold+=previousRequired(priorLevel);priorLevel++}
  const migration=state.growthBalanceMigration;
  if(migration&&Number.isSafeInteger(migration.fromXP)&&migration.fromXP>=0&&Number.isSafeInteger(migration.toXP)&&migration.toXP>=0&&beforeXP>=migration.toXP){
   restoredXP=migration.fromXP+(beforeXP-migration.toXP);
  }else{
   // If an older save lacks the conversion metadata, keep level and progress.
   const progress=beforeXP-threshold;
   restoredXP=xpForLevel(priorLevel)+(priorLevel===100?progress:Math.floor(progress*xpRequired(priorLevel)/previousRequired(priorLevel)));
  }
  restoredXP=Math.max(restoredXP,xpForLevel(priorLevel));
 }
 state.bond=Math.max(safeXP(restoredXP),safeXP(state.xpLedgerV9));state.xpLedgerV9=state.bond;restoredXP=state.bond;
 const restoredLevel=levelFromXP(restoredXP);
 if(restoredLevel>priorLevel){
  state.coins=(state.coins||0)+(restoredLevel-priorLevel)*2;
  state.stars=(state.stars||0)+(Math.floor(restoredLevel/5)-Math.floor(priorLevel/5))*3;
 }
 state.growthBalanceVersion='8.4.0';
 state.growthBalanceRestoration={fromXP:beforeXP,toXP:restoredXP,fromLevel:priorLevel,toLevel:restoredLevel};
 save();
}
const STAGES=[
 {level:1,title:'새싹 도연이',img:'doyeon.png',desc:'작은 방에서 시작하는 첫 만남.',reward:'기본 모습',accessory:''},
 {level:5,title:'탐구 도연이',img:'doyeon_study.png',desc:'새로운 책을 든 모습으로 성장해요.',reward:'책갈피 · 별 10 · 코인 18',decor:'growth-bookmark',stars:10,coins:18,accessory:'📖'},
 {level:15,title:'기록자 도연이',img:'doyeon_study.png',desc:'작은 깃펜과 기록의 빛을 얻어요.',reward:'기록의 깃펜 · 별 15 · 코인 24',decor:'growth-quill',stars:15,coins:24,accessory:'🪶'},
 {level:30,title:'별빛 도연이',img:'doyeon_star.png',desc:'별 배지를 달고 새로운 모습으로 변해요.',reward:'별빛 트로피 · 별 25 · 코인 30',decor:'growth-trophy',stars:25,coins:30,accessory:'⭐'},
 {level:45,title:'서재의 현자',img:'doyeon_star.png',desc:'보랏빛 별과 서재의 지혜가 함께해요.',reward:'지혜의 두루마리 · 별 35 · 코인 40',decor:'growth-wisdom',stars:35,coins:40,accessory:'📜'},
 {level:60,title:'달빛 도연이',img:'doyeon_star.png',desc:'푸른 달빛 효과와 달 장식이 생겨요.',reward:'달빛 오르골 · 별 45 · 코인 50',decor:'growth-moon',stars:45,coins:50,accessory:'🌙'},
 {level:80,title:'빛나는 도연이',img:'doyeon_star.png',desc:'금빛 오라와 반짝이는 별이 피어나요.',reward:'성장 메달 · 별 60 · 코인 60',decor:'growth-medal',stars:60,coins:60,accessory:'🏅'},
 {level:100,title:'우리의 별',img:'doyeon_star.png',desc:'100레벨에 도달한 도연이의 특별한 성장 모습. 이후에도 레벨은 계속 올라가요.',reward:'730일의 별 · 별 100 · 코인 100',decor:'growth-crown',stars:100,coins:100,accessory:'👑'}
];
function stageForLevel(lvl){return STAGES.filter(s=>lvl>=s.level).at(-1)||STAGES[0]}
function nextStageForLevel(lvl){return STAGES.find(s=>s.level>lvl)||null}
function growthRewards(){
 if(!Array.isArray(state.growthMilestones))state.growthMilestones=[];
 if(!Array.isArray(state.ownedDecor))state.ownedDecor=[];
 const unlocked=[];
 for(const stage of STAGES){
  const token='v7-'+stage.level;
  if(stage.level<=1||levels()<stage.level||state.growthMilestones.includes(token))continue;
  state.growthMilestones.push(token);if(stage.decor&&!state.ownedDecor.includes(stage.decor))state.ownedDecor.push(stage.decor);
  state.stars+=stage.stars;state.coins=(state.coins||0)+stage.coins;unlocked.push(stage)
 }
 return unlocked;
}
let xpFlyTimer,growthNoticeTimer;
function addXP(amount,reason='돌보기'){
 if(!(amount>0))return;
 const oldLevel=levels();state.bond=safeXP(Math.max(safeXP(state.bond),safeXP(state.xpLedgerV9))+amount);state.xpLedgerV9=state.bond;state.lastXP={amount,reason,time:Date.now()};
 const now=levels();if(now>oldLevel){state.coins=(state.coins||0)+(now-oldLevel)*2;state.stars+=(Math.floor(now/5)-Math.floor(oldLevel/5))*3}
 const unlocked=growthRewards();
 if($('xp-pop')){$('xp-pop').textContent='+'+amount+' XP';$('xp-pop').classList.remove('show');void $('xp-pop').offsetWidth;$('xp-pop').classList.add('show');clearTimeout(xpFlyTimer);xpFlyTimer=setTimeout(()=>$('xp-pop').classList.remove('show'),1100)}
 if(unlocked.length||now>oldLevel){const msg=unlocked.length?unlocked.at(-1).title+' 성장 완료!':'LEVEL UP! Lv. '+now;if($('growth-unlock')){$('growth-unlock').textContent=msg;$('growth-unlock').hidden=false;clearTimeout(growthNoticeTimer);growthNoticeTimer=setTimeout(()=>$('growth-unlock').hidden=true,3700)}if(typeof ping==='function')ping('reward');if(typeof fx==='function')fx('✦',7)}
}
function renderGrowth(){
 if(!$('xp-amount'))return;
 const level=levels(),stage=stageForLevel(level),next=nextStageForLevel(level);
 const xp=state.bond-xpForLevel(level),needed=xpRequired(level),pct=xp/needed*100;
 $('level').textContent='Lv. '+level.toLocaleString('ko-KR');
 $('xp-stage').textContent=stage.title;
 $('xp-amount').textContent=xp.toLocaleString('ko-KR')+' / '+needed.toLocaleString('ko-KR')+' XP';
 $('bondbar').style.width=pct+'%';$('bondbar').parentElement.setAttribute('aria-valuemax',String(needed));$('bondbar').parentElement.setAttribute('aria-valuenow',String(xp));
 $('xp-last').textContent=state.lastXP?'최근 +'+state.lastXP.amount+' XP · '+state.lastXP.reason:'도연이를 돌보면 경험치가 쌓여요.';
 $('growth-next').textContent=next?'Lv. '+next.level+'에서 '+next.title+' · '+Math.max(0,xpForLevel(next.level)-state.bond).toLocaleString('ko-KR')+' XP 남음':'다음 Lv. '+(level+1).toLocaleString('ko-KR')+'까지 '+(needed-xp).toLocaleString('ko-KR')+' XP 남음';
 $('growth-detail').textContent='총 '+state.bond.toLocaleString('ko-KR')+' XP';
 $('growth-mini').textContent='성장 '+(STAGES.indexOf(stage)+1)+' / '+STAGES.length+' 단계';
 const img=$('awake-sprite');if(img.getAttribute('src')!=='assets/'+stage.img)img.setAttribute('src','assets/'+stage.img);
 $('room').dataset.growth=String(stage.level);$('stage-accessory').textContent=stage.accessory||'';$('stage-accessory').hidden=!stage.accessory;
}
function growthSheet(){
 const level=levels(),current=stageForLevel(level),xp=state.bond-xpForLevel(level),need=xpRequired(level);
 const goal=(Math.floor(level/100)+1)*100,goalStart=xpForLevel(Math.max(1,goal-100)),goalXP=xpForLevel(goal);
 open('도연이의 성장 기록','100레벨 이후에도 우리 함께 계속 성장해요.',`<div class="growth-showcase"><img src="assets/${current.img}" alt="${current.title}"><div><span>현재 Lv. ${level.toLocaleString('ko-KR')}</span><h3>${current.title}</h3><b>${state.bond.toLocaleString('ko-KR')} XP 누적</b><div class="growth-shortbar"><i style="width:${xp/need*100}%"></i></div><small>다음 레벨까지 ${(need-xp).toLocaleString('ko-KR')} XP</small></div></div><div class="growth-long"><div><b>다음 목표 Lv. ${goal.toLocaleString('ko-KR')}</b><span>${Math.max(0,goalXP-state.bond).toLocaleString('ko-KR')} XP 남음</span></div><div class="quest-meter"><i style="width:${Math.max(0,Math.min(100,(state.bond-goalStart)/(goalXP-goalStart)*100))}%"></i></div><small>목표 누적 ${goalXP.toLocaleString('ko-KR')} XP</small></div><div class="stage-list">${STAGES.map(s=>`<div class="stage-row ${level>=s.level?'unlocked':'locked'} ${current.level===s.level?'current':''}"><div class="stage-preview ${s.level>=45?'ultimate':''}"><img src="assets/${s.img}" alt="${s.title} 성장 모습"><span class="preview-accessory">${s.accessory}</span></div><div class="stage-info"><div class="stage-heading"><b>${s.title}</b><span>Lv. ${s.level} ${level>=s.level?'달성':'해금'}</span></div><p>${s.desc}</p><small>${s.reward}</small><small>누적 ${xpForLevel(s.level).toLocaleString('ko-KR')} XP</small></div></div>`).join('')}</div><p class="muted">레벨업 요구 경험치는 기존의 완만한 곡선으로 돌아왔어요. 100레벨 이후에도 레벨과 돌봄 XP는 제한 없이 계속 쌓여요. 레벨업할 때마다 돌봄 코인 +2, 5레벨마다 별 조각 +3을 받아요. 쉬어 가도 획득한 경험치와 장식은 유지돼요.</p>`);
}
function guideSheet(){
 open('도연이의 다마고치 안내','도연이와 함께하는 두 해의 여정.',`<div class="guide-list">
 <div><span>🐾</span><section><b>다마고치 돌보기</b><p>쓰다듬을 때마다 +1 XP. 잠들어 있어도 경험치를 얻어요. 시간이 지나면 상태가 낮아지고 수면으로 체력이 회복돼요. 도연이는 죽거나 사라지지 않아요.</p></section></div>
 <div><span>🪙</span><section><b>돌봄 코인과 식료품 가게</b><p>출석·퀘스트·서재·놀이·선물로 코인을 모아서 음식을 구매해요. 음식마다 효과가 다르고, 성장하면 메뉴가 늘어나요. 구매한 음식은 냉장고에 보관해 필요할 때 먹일 수 있어요.</p></section></div>
 <div><span>✦</span><section><b>경험치와 성장</b><p>레벨별 필요 XP는 기존의 완만한 성장 곡선을 따르고, 100레벨 이후에도 계속 레벨업할 수 있어요. 돌봄 XP는 횟수 제한 없이 쌓여요. 8개의 성장 단계에서 외형, 장식, 효과, 코인 보상을 얻어요.</p></section></div>
 <div><span>📅</span><section><b>매일 출석 및 퀘스트</b><p>한국 시간 자정마다 갱신돼요. 꾸준히 돌아오면 730일 누적 출석 보상까지 모을 수 있어요. 특별한 날의 출석 기록도 유지돼요.</p></section></div>
 <div><span>🏅</span><section><b>주간·월간 여정</b><p>일주일과 한 달 목표를 달성해 코인과 별 조각, XP를 모아요. 월간 목표를 모두 달성하면 해당 달의 여정 도장을 받아요. 지난 기간의 달성한 보상도 놓치지 않게 정산해요.</p></section></div>
 <div><span>📖</span><section><b>역사·신학 서재</b><p>두 분야의 일일 문제와 해설을 확인하고 보상을 받아요. 정답을 맞히면 돌봄 코인도 추가로 얻어요.</p></section></div>
 <div><span>🎮</span><section><b>놀이터</b><p>별 찾기와 문헌 짝 맞추기를 즐겨요. 성공하면 경험치와 기분을, 하루 첫 3회 성공 시 코인도 얻어요.</p></section></div>
 <div><span>🏺</span><section><b>장식과 수집 도감</b><p>별 조각 교환소에서 방 장식을 모으고, 먹어 본 음식을 도감에 수집해요. 월간 도장과 누적 기록도 확인할 수 있어요.</p></section></div>
 <div><span>💌</span><section><b>마니또 우편함</b><p>소소와플이 남긴 단 하나의 편지를 언제든 읽어요.</p></section></div>
 <div><span>🎂</span><section><b>3월 20일</b><p>3월 20일에 다시 찾아와 주세요.</p></section></div>
 </div><p class="muted">육성 기록과 오늘의 마음은 현재 기기의 브라우저에만 저장돼요. 현금 결제나 카메라·마이크가 필요하지 않아요.</p>`);
}
function initializeGrowth(){growthRewards();save();$('growth-open').onclick=growthSheet;$('growth-link').onclick=growthSheet;$('guide-open').onclick=guideSheet}

