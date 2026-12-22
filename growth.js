/* Progression, experience feedback, and in-game guide. */
const XP_PER_LEVEL=20;
const STAGES=[
 {level:1,title:'새싹 도연이',img:'doyeon.png',desc:'처음 만난 작은 도연이. 기본 방과 돌보기 기능을 이용할 수 있어요.',reward:'기본 캐릭터'},
 {level:3,title:'탐구 도연이',img:'doyeon_study.png',desc:'책을 든 새로운 모습으로 성장해요. 도연이의 서재를 닮은 장식도 해금돼요.',reward:'탐구의 책갈피 + 별 10',decor:'growth-bookmark',stars:10},
 {level:6,title:'별빛 도연이',img:'doyeon_star.png',desc:'별 배지를 단 활기찬 모습으로 변해요. 새로운 기념 장식이 열려요.',reward:'별빛 트로피 + 별 20',decor:'growth-trophy',stars:20},
 {level:10,title:'빛나는 도연이',img:'doyeon_star.png',desc:'별빛 도연이의 모습에 특별한 반짝임이 생겨요. 성장 기념 메달을 획득해요.',reward:'성장 기념 메달 + 별 32',decor:'growth-medal',stars:32}
];
function stageForLevel(lvl){return STAGES.filter(s=>lvl>=s.level).at(-1)||STAGES[0]}
function nextStageForLevel(lvl){return STAGES.find(s=>s.level>lvl)||null}
function growthRewards(){
  if(!Array.isArray(state.growthMilestones))state.growthMilestones=[];
  if(!Array.isArray(state.ownedDecor))state.ownedDecor=[];
  const unlocked=[];
  for(const stage of STAGES){if(stage.level<=1||levels()<stage.level||state.growthMilestones.includes(stage.level))continue;
    state.growthMilestones.push(stage.level);
    if(stage.decor&&!state.ownedDecor.includes(stage.decor))state.ownedDecor.push(stage.decor);
    state.stars+=stage.stars;unlocked.push(stage);
  }
  return unlocked;
}
let xpFlyTimer;
function addXP(amount,reason='돌보기'){
  if(!(amount>0))return;
  const oldLevel=levels();state.bond+=amount;
  state.lastXP={amount,reason,time:Date.now()};
  const unlocked=growthRewards();
  if($('xp-pop')){
    $('xp-pop').textContent='+'+amount+' XP';$('xp-pop').classList.remove('show');void $('xp-pop').offsetWidth;$('xp-pop').classList.add('show');
    clearTimeout(xpFlyTimer);xpFlyTimer=setTimeout(()=>$('xp-pop').classList.remove('show'),1500);
  }
  if(unlocked.length){const stage=unlocked.at(-1);if($('growth-unlock')){$('growth-unlock').textContent=stage.title+' 성장 완료!';$('growth-unlock').hidden=false;setTimeout(()=>$('growth-unlock').hidden=true,4200)};if(typeof ping==='function')ping('reward');if(typeof fx==='function')fx('✦',7)}
  else if(levels()>oldLevel){if($('growth-unlock')){$('growth-unlock').textContent='LEVEL UP! Lv. '+levels();$('growth-unlock').hidden=false;setTimeout(()=>$('growth-unlock').hidden=true,3400)}}
}
function renderGrowth(){
  if(!$('xp-amount'))return;
  const level=levels(),stage=stageForLevel(level),next=nextStageForLevel(level);
  const xp=state.bond%XP_PER_LEVEL,stageTarget=next?(next.level-1)*XP_PER_LEVEL:null;
  $('level').textContent='Lv. '+level;
  $('xp-stage').textContent=stage.title;
  $('xp-amount').textContent=xp+' / '+XP_PER_LEVEL+' XP';
  $('bondbar').style.width=xp/XP_PER_LEVEL*100+'%';
  $('bondbar').parentElement.setAttribute('aria-valuenow',String(xp));
  $('xp-last').textContent=state.lastXP?'최근 +'+state.lastXP.amount+' XP · '+state.lastXP.reason:'도연이를 돌보면 경험치가 쌓여요.';
  $('growth-next').textContent=next?'Lv. '+next.level+'에서 '+next.title+' · '+Math.max(0,stageTarget-state.bond)+' XP 남음':'모든 성장 단계를 달성했어요!';
  $('growth-detail').textContent='총 경험치 '+state.bond+' XP';
  $('growth-mini').textContent='성장 '+(STAGES.indexOf(stage)+1)+' / '+STAGES.length+' 단계';
  const img=$('awake-sprite');if(img.getAttribute('src')!=='assets/'+stage.img)img.setAttribute('src','assets/'+stage.img);
  $('room').dataset.growth=String(stage.level);
}
function growthSheet(){
  const level=levels(),current=stageForLevel(level),next=nextStageForLevel(level);
  open('도연이의 성장 기록','돌보고 함께 놀면서 모습을 해금해요.',`<div class="growth-showcase"><img src="assets/${current.img}" alt="${current.title}"><div><span>현재 Lv. ${level}</span><h3>${current.title}</h3><b>${state.bond} XP 누적</b><div class="growth-shortbar"><i style="width:${state.bond%XP_PER_LEVEL/XP_PER_LEVEL*100}%"></i></div><small>다음 레벨까지 ${XP_PER_LEVEL-state.bond%XP_PER_LEVEL} XP</small></div></div><div class="stage-list">${STAGES.map((s,i)=>`<div class="stage-row ${level>=s.level?'unlocked':'locked'} ${current.level===s.level?'current':''}"><div class="stage-preview ${s.level===10?'ultimate':''}"><img src="assets/${s.img}" alt="${s.title} 성장 모습"></div><div class="stage-info"><div class="stage-heading"><b>${s.title}</b><span>${level>=s.level?'Lv. '+s.level+' 달성':'Lv. '+s.level+' 해금'}</span></div><p>${s.desc}</p><small>${s.reward}</small></div></div>`).join('')}</div><p class="muted">경험치가 쌓여도 도연이의 캐릭터 설정은 유지돼요. 접속을 쉬어도 레벨과 해금된 모습은 잃지 않아요.</p>`);
}
function guideSheet(){
  open('도연이의 다마고치 안내','도연이만을 위한 작은 육성 게임.',`<div class="guide-list">
  <div><span>🐾</span><section><b>도연이 돌보기</b><p>캐릭터를 터치해 쓰다듬고, 음식 선택·별 찾기 놀이·목욕·수면으로 배부름, 기분, 청결, 체력을 관리해요. 시간이 지나면서 배부름, 기분, 청결, 체력이 낮아져요. 잠들면 체력이 회복돼요. 바빠서 오래 쉬어도 캐릭터가 죽거나 사라지지 않아요.</p></section></div>
  <div><span>✦</span><section><b>경험치와 성장</b><p>20 XP마다 레벨이 1씩 올라가요. Lv. 3, 6, 10에서 새로운 외형과 장식, 별 조각 보상을 해금해요. 누적 XP와 다음 성장 조건은 성장 기록에서 확인해요.</p></section></div>
  <div><span>📅</span><section><b>매일 출석</b><p>한국 시간 자정마다 새 출석 기회와 퀘스트가 생겨요. 누적 출석 기념 보상도 있어요. 매일 달라지는 테마와 선물을 확인해요. 크리스마스와 생일에 출석하면 한정 장식을 받아요.</p></section></div>
  <div><span>📋</span><section><b>일일 퀘스트</b><p>퀘스트의 진행률을 보고 완료한 보상을 직접 받아요. 세 가지를 전부 완료하면 추가 별 조각 +5를 얻어요.</p></section></div>
  <div><span>📖</span><section><b>역사·신학 서재</b><p>하루에 역사와 신학 문제 각 1개가 바뀌어요. 정답을 맞히지 못해도 해설을 확인하면 참여 보상을 받아요.</p></section></div>
  <div><span>🏺</span><section><b>별 조각 교환소</b><p>획득한 별 조각으로 방 장식을 교환하고 원하는 아이템을 전시해요. 성장과 생일에만 획득할 수 있는 장식도 있어요.</p></section></div>
  <div><span>💌</span><section><b>마니또 우편함</b><p>소소와플이 남긴 단 하나의 편지를 언제든 다시 읽을 수 있어요.</p></section></div>
  <div><span>🎂</span><section><b>3월 20일 생일</b><p>2027년 3월 20일 한국 시간부터 특별 축하 그림과 한정 선물이 열려요. 3월 20일에는 생일 모자와 폭죽 장식, 12월 25일에는 산타 모자와 선물상자 장식을 만나요. 기존 생일 선물은 늦게 들어와도 받을 수 있어요.</p></section></div>
  <div><span>♡</span><section><b>추억 앨범과 오늘의 마음</b><p>돌보기 업적을 모으고, 하루의 기록을 남길 수 있어요. 기록은 현재 기기의 브라우저에만 저장돼요.</p></section></div>
  </div><p class="muted">오랫동안 접속하지 않아도 도연이는 아프거나 사라지지 않아요. 소리, 카메라, 마이크 사용은 필요하지 않아요.</p>`);
}
function initializeGrowth(){growthRewards();save();$('growth-open').onclick=growthSheet;$('growth-link').onclick=growthSheet;$('guide-open').onclick=guideSheet;}
