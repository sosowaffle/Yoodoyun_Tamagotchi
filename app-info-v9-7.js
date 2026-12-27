/* Version notices and the in-game handbook. Add each future release to the top. */
const APP_RELEASES = [
  {version:'9.1.0',date:'2026-12-27',title:'별빛 수첩과 활동 도전 과제',changes:[
    {title:'새로운 이야기 · 별빛 수첩',body:'도연이와 작은 마을을 탐험하는 8장의 이야기가 시작돼요. 선택지에 따라 대화가 달라지고, 돌봄·산책·일·미니 게임 목표를 완료하면 다음 이야기가 열려요. 완독한 이야기는 다시 읽을 수 있어요.'},
    {title:'활동 도전 과제',body:'레벨이나 날짜와 관계없이 직접 플레이해서 달성하는 도전 과제가 늘었어요. 돌봄, 미니 게임, 직업, 산책, 수집, 나눔, 이야기의 진행도를 확인할 수 있어요. 기존 달성 기록은 그대로 유지돼요.'},
    {title:'문구 교정',body:'맞춤법과 띄어쓰기, 문장 표현, 메뉴 이름, 안내 문구를 정리했어요. 자고 있을 때의 안내도 같은 표현으로 통일했어요.'}
  ]},
  {version:'9.0.0',date:'2026-12-25',title:'새로운 일상, 끝없는 성장',changes:[
    {title:'성장 기록 안정화',body:'100레벨 이후에도 정상적으로 경험치가 쌓이고 다음 레벨이 표시되도록 성장 계산과 오프라인 업데이트를 보강했어요. 기존 경험치와 기록은 유지돼요.'},
    {title:'도연이의 새로운 일상',body:'일하기 6종, 산책 3종, 낚시·과일·기억 놀이가 추가됐어요. 활동마다 상태 변화와 XP·코인 보상이 달라요.'},
    {title:'기록실과 도감',body:'도전 과제, 수집 도감, 퀘스트를 한곳에서 볼 수 있어요. 달성 알림을 터치하면 관련 기록을 확인할 수 있어요.'},
    {title:'꾸미기와 기부',body:'음식과 방 장식이 늘었어요. 돌봄 코인으로 게임 속 기부 활동도 할 수 있어요.'},
    {title:'새로운 발견',body:'숨겨진 이스터 에그가 더 추가됐어요. 직접 찾아 보세요!'},
    {title:'설치와 오류 신고',body:'iPhone 홈 화면 설치 안내, 기록을 유지하는 앱 복구 기능, 사진을 준비해 GitHub에 오류를 신고하는 메뉴가 추가됐어요.'}
  ]},
  {version:'8.5.0',date:'2026-12-25',title:'크리스마스 선물과 장식 서랍',changes:[{title:'산타 모자 획득 알림',body:'크리스마스 출석 보상에 산타 모자가 추가됐어요. 이미 출석한 도연이도 받을 수 있고, 첫 획득 알림이 한 번 표시돼요. 이후 서랍에서 자유롭게 착용하거나 벗을 수 있어요.'},{title:'장식 서랍',body:'별 조각으로 교환한 장식은 서랍에 들어가요. 구매한 장식과 출석·성장 보상을 구분해서 보관해요.'},{title:'자유롭게 방 꾸미기',body:'서랍에서 보유한 장식을 여러 개 배치하고, 방 미리 보기에서 원하는 위치로 이동할 수 있어요. 보관하거나 다시 배치할 수 있고 위치는 자동 저장돼요.'}]},
  {version:'8.4.0',date:'2026-12-25',title:'끝없이 함께하는 성장',changes:[{title:'기존 레벨 상승 난이도 복원',body:'30레벨에서 31레벨까지 133 XP가 필요한 기존 성장 곡선으로 돌아왔어요. 이전 기록과 난이도 상향 기간에 획득한 실제 XP는 모두 복원돼요.'},{title:'100레벨 이후 무한 성장',body:'100레벨은 마지막 외형 해금 단계일 뿐, 이후에도 같은 공식으로 레벨을 올릴 수 있어요. 레벨 상승 코인과 5레벨마다 받는 별 조각도 계속 지급돼요.'},{title:'성장 기록 개선',body:'다음 레벨까지의 경험치와 다음 100레벨 단위 목표를 표시해요. 기존 장식과 수집 기록, 반복 돌봄 보상은 유지돼요.'}]},
  {version:'8.3.0',date:'2026-12-24',title:'오래 함께하는 성장 여정',changes:[{title:'레벨 상승 난이도 대폭 상승',body:'레벨이 높아질수록 다음 레벨에 필요한 경험치가 크게 늘어나요. Lv. 100까지 더 긴 여정을 함께할 수 있어요.'},{title:'기존 성장 기록 유지',body:'지금까지 달성한 레벨과 다음 레벨까지의 진행률, 아이템, 코인과 별 조각은 그대로 유지돼요. 누적 XP는 새 경험치 기준에 맞게 환산돼요.'},{title:'반복 돌봄 보상 유지',body:'쓰다듬기와 식사, 목욕, 놀이 경험치는 기존과 같아요. 반복 돌봄 XP에 새 횟수 제한을 추가하지 않았어요.'}]},
  {version:'8.2.0',date:'2026-12-24',title:'안심하고 종료하기',changes:[{title:'뒤로 가기 종료 확인',body:'화면을 돌보는 중 뒤로 가기를 누르면 종료 여부를 먼저 확인해요. 열린 창은 뒤로 가기로 먼저 닫을 수 있어요.'},{title:'육성 기록 보존',body:'종료하기를 고르면 성장 기록과 아이템을 저장하고 BGM을 끈 뒤 나갈 수 있어요.'}]},
  {version:'8.1.1',date:'2026-12-23',title:'BGM 조작 안정화',changes:[{title:'곡 선택 개선',body:'음표 버튼을 꾹 눌렀다 떼면 곡 선택 창이 열려요. 길게 누르는 동작과 ON/OFF 동작이 겹치지 않도록 개선했어요.'}]},
  {version:'8.1.0',date:'2026-12-23',title:'도연이와 함께 듣는 두 곡',changes:[
    {title:'새로운 배경 음악',body:'너라는 계절 (Season of You), 어느 봄날의 우리 (Us, One Spring Day)가 추가됐어요.'},
    {title:'음표 버튼 사용법',body:'짧게 누르면 BGM을 켜거나 끄고, 0.6초 이상 누르면 곡 선택 창이 열려요. 곡을 선택하면 반복 재생돼요.'},
    {title:'효과음 설정 유지',body:'환경 설정에서 효과음을 따로 켜고 끌 수 있어요. 기존 육성 기록은 그대로 유지돼요.'}
  ]},
  {version:'8.0.0',date:'2026-12-23',title:'도연이와 함께하는 육성 설명집',changes:[
    {title:'새 업데이트 알림',body:'새 버전으로 변경된 후 처음 열면 변경 내용을 자동으로 알려줘요. 놓친 버전은 업데이트 내역에서 다시 읽을 수 있어요.'},
    {title:'육성 설명집',body:'상태 변화 시간, 수면, 음식, 코인, 성장, 퀘스트, 역사·신학 서재, 놀이, 특별 이벤트를 항목별로 정리했어요.'},
    {title:'수면 회복 시간 안내',body:'현재 체력이 100까지 회복되려면 얼마나 걸리는지, 재우면 육성 화면에서도 예상 시간을 확인할 수 있어요.'}
  ]},
  {version:'7.0.0',date:'2026-12-23',title:'두 해의 성장 여정',changes:[
    {title:'Lv. 100까지 성장',body:'레벨별 필요 XP 증가, 8단계 성장, 쓰다듬을 때마다 +1 XP.'},
    {title:'돌봄 코인과 음식 상점',body:'10가지 음식, 냉장고와 수집 도감, 성장 단계별 메뉴 해금.'},
    {title:'장기 여정과 문헌 짝 맞추기',body:'주간·월간 목표, 24개월 도장, 730일 출석 보상, 역사·신학 탐구.'}
  ]}
];
const APP_VERSION=APP_RELEASES[0].version;
const APP_SEEN_KEY='doyeon-pocket-release-seen';
const CARE_RULES=Object.freeze({food:5,mood:2.5,clean:3.5,energy:4,sleepFactor:.45,sleepRecovery:18,foodFloor:20,moodFloor:25,cleanFloor:25,energyFloor:20});
let currentSeen='', availableVersion='', lastUpdateCheck=0, updateCheckPending=false, autoNoticeTimer, infoChapter='', releaseNoticeActive=false;

function versionCompare(a,b){
  if(!/^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(a)||!/^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(b))return 0;
  const x=a.split('.').map(Number),y=b.split('.').map(Number);
  for(let i=0;i<3;i++)if(x[i]!==y[i])return Math.sign(x[i]-y[i]);
  return 0;
}
function releaseIsNew(seen){return !seen||versionCompare(APP_VERSION,seen)>0}
function readReleaseSeen(){try{const v=localStorage.getItem(APP_SEEN_KEY);if(v&&/^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(v))currentSeen=v}catch{}return currentSeen}
function markReleaseSeen(){if(!releaseIsNew(readReleaseSeen()))return;currentSeen=APP_VERSION;try{localStorage.setItem(APP_SEEN_KEY,APP_VERSION)}catch{}}
function acknowledgeReleaseNotice(){if(releaseNoticeActive){releaseNoticeActive=false;markReleaseSeen()}}
function infoOpen(title,sub,html){acknowledgeReleaseNotice();open(title,sub,html);document.querySelector('.sheet').scrollTop=0}
function releaseCard(r,isLatest=false){return `<article class="release-card"><div class="release-head"><div><span class="release-number">v${r.version}${isLatest?' · 최신':''}</span><h3>${r.title}</h3></div><time>${r.date.replaceAll('-','.')}</time></div><ul class="release-list">${r.changes.map(c=>`<li><b>${c.title}</b><p>${c.body}</p></li>`).join('')}</ul></article>`}
function releaseHistory(){infoChapter='';infoOpen('업데이트 내역','도연이와 함께해 온 변화의 기록',APP_RELEASES.map((r,i)=>releaseCard(r,i===0)).join('')+'<button class="secondary" id="release-guide">📖 육성 설명집 보기</button>');$('release-guide').onclick=handbook}
function releaseNotice(){
  const seen=readReleaseSeen();
  if(!releaseIsNew(seen))return;
  infoChapter='';
  const releases=seen?APP_RELEASES.filter(r=>versionCompare(r.version,seen)>0):[APP_RELEASES[0]];
  infoOpen('새로운 업데이트가 도착했어요!','도연이의 다마고치 · v'+APP_VERSION,`<div class="release-hero"><span aria-hidden="true">✦</span><div><b>도연아, 달라진 내용을 확인해 봐!</b><small>기존 성장 기록과 아이템은 그대로 유지돼요.</small></div></div>${releases.map((r,i)=>releaseCard(r,i===0)).join('')}<button class="primary" id="release-confirm">확인 · 도연이 만나기</button><div class="info-split"><button class="secondary" id="release-guide">📖 설명집</button><button class="secondary" id="release-all">전체 내역</button></div>`);
  $('release-confirm').onclick=close;$('release-guide').onclick=handbook;$('release-all').onclick=releaseHistory;
  releaseNoticeActive=true;
}
function maybeShowRelease(){
  if(releaseNoticeActive||!releaseIsNew(readReleaseSeen()))return;
  if(document.hidden||!$('modal').hidden){clearTimeout(autoNoticeTimer);autoNoticeTimer=setTimeout(maybeShowRelease,1500);return}
  releaseNotice()
}
async function checkForAppUpdate(force=false){
  const now=Date.now();
  if(updateCheckPending||(!force&&now-lastUpdateCheck<30000))return;
  updateCheckPending=true;lastUpdateCheck=now;
  try{
    const response=await fetch(new URL('./version.json',document.baseURI),{cache:'no-store',credentials:'same-origin'});
    if(!response.ok)return;
    const data=await response.json();
    if(typeof data.version!=='string'||versionCompare(data.version,APP_VERSION)<=0)return;
    availableVersion=data.version;
    $('update-available').hidden=false;$('update-available-text').textContent='새 버전(v'+availableVersion+')이 나왔어요.';
    if('serviceWorker' in navigator){const reg=await navigator.serviceWorker.getRegistration();if(reg)reg.update().catch(()=>{})}
  }catch{}finally{updateCheckPending=false}
}
function reloadForUpdate(){
  if(!availableVersion)return;
  tick();save();const url=new URL(location.href);url.searchParams.set("v",availableVersion);location.replace(url.href)
}
function formatRecovery(energy){
  if(energy>=100)return '회복 완료!';
  const minutes=Math.max(1,Math.ceil((100-Math.max(0,energy))/CARE_RULES.sleepRecovery*60));
  const hours=Math.floor(minutes/60),mins=minutes%60;
  return (hours?hours+'시간 ':'')+(mins?mins+'분':'')+(hours&&!mins?'':'');
}
function renderCareHelp(){
  if($('sleep-eta')){
    $('sleep-eta').textContent=state.sleeping?(state.energy>=100?'🌙 체력 회복 완료 · 깨워도 좋아요':'🌙 체력 100까지 약 '+formatRecovery(state.energy)): 'ⓘ 상태 변화와 수면 시간';
    $('sleep-eta').classList.toggle('resting',state.sleeping);
  }
  if(infoChapter==='care'&&!$('modal').hidden&&$('guide-energy')){
    $('guide-energy').textContent=Math.round(state.energy)+' / 100';
    $('guide-recovery').textContent=state.energy>=100?'회복 완료!':'약 '+formatRecovery(state.energy);
  }
}
const HANDBOOK=[
  {id:'care',icon:'🌙',title:'상태와 수면',summary:'배부름·기분·청결·체력, 회복 예상 시간'},
  {id:'food',icon:'🍙',title:'밥 주기와 상점',summary:'돌봄 코인, 음식 효과, 냉장고'},
  {id:'growth',icon:'✦',title:'경험치와 레벨',summary:'필요 XP, 8단계 성장, 레벨 상승 보상'},
  {id:'daily',icon:'📅',title:'출석과 퀘스트',summary:'매일·매주·매달 목표와 보상'},
  {id:'study',icon:'📚',title:'서재와 놀이터',summary:'역사·신학 퀴즈와 다섯 가지 미니 게임'},
  {id:'collection',icon:'🏺',title:'수집과 방 꾸미기',summary:'별 조각, 장식, 24개월 도장'},
  {id:'special',icon:'🎂',title:'특별한 날과 시간',summary:'크리스마스, 생일, 창밖 시간 변화'},
  {id:'story',icon:'📖',title:'별빛 수첩과 활동 도전 과제',summary:'이야기 목표, 선택지, 장기 도전'},
  {id:'save',icon:'📱',title:'앱과 육성 기록',summary:'설치, 오프라인, 업데이트, 기록 보관'}
];
function handbook(){
  infoChapter='';infoOpen('도연이의 육성 설명집','궁금한 기능을 선택하면 자세히 볼 수 있어요.',`<div class="handbook-intro"><span>📖</span><div><b>도연이를 위한 돌봄 안내서</b><small>현재 버전 v${APP_VERSION} · 실제 게임 규칙 기준</small></div></div><div class="handbook-grid">${HANDBOOK.map(c=>`<button class="handbook-tile" data-chapter="${c.id}"><span aria-hidden="true">${c.icon}</span><div><b>${c.title}</b><small>${c.summary}</small></div><i aria-hidden="true">›</i></button>`).join('')}</div><p class="muted">얼마나 오래 쉬어 가도 기존에 얻은 경험치와 장식은 사라지지 않아요.</p>`);
  document.querySelectorAll('[data-chapter]').forEach(b=>b.onclick=()=>handbookChapter(b.dataset.chapter))
}
const guideTable=(headers,rows)=>`<div class="guide-table-wrap"><table class="guide-table"><thead><tr>${headers.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((x,i)=>i===0?`<th scope="row">${x}</th>`:`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const guideSection=(title,html)=>`<section class="guide-section"><h3>${title}</h3>${html}</section>`;
const guidePara=text=>`<p>${text}</p>`;
const guideBullets=items=>`<ul class="guide-bullets">${items.map(x=>`<li>${x}</li>`).join('')}</ul>`;
function handbookChapter(id){
  const c=HANDBOOK.find(x=>x.id===id);if(!c)return;
  infoChapter=id;
  let body='', extra='';
  if(id==='care'){
    tick();
    const r=CARE_RULES, sleepRate=n=>Number((n*r.sleepFactor).toFixed(3));
    body=`<div class="guide-highlight"><small>현재 체력 <b id="guide-energy">${Math.round(state.energy)} / 100</b></small><strong id="guide-recovery">${state.energy>=100?'회복 완료!':'약 '+formatRecovery(state.energy)}</strong><span>지금부터 자면 체력 100까지 걸리는 시간</span></div>`;
    body+=guideSection('실제 시간 1시간당 상태 변화',guideTable(['상태','깨어 있을 때','잠자는 중'],[
      ['🍙 배부름','−'+r.food,'−'+sleepRate(r.food)],['♥ 기분','−'+r.mood,'−'+sleepRate(r.mood)],['🫧 청결','−'+r.clean,'−'+sleepRate(r.clean)],['🌙 체력','−'+r.energy,'+'+r.sleepRecovery]
    ])+guidePara('상태는 최대 100이에요. 자연 감소만으로 배부름과 체력은 20, 기분과 청결은 25 아래로 내려가지 않아요. 앱을 닫아도 실제 경과 시간을 계산해요.'));
    body+=guideSection('체력 100까지의 수면 시간',guideTable(['시작 체력','회복 시간'],[0,20,40,60,80,90].map(n=>[n,'약 '+formatRecovery(n)]))+guideBullets(['재우기를 누르면 잠들고, 다시 누르면 깨어나요. 자동으로 깨지는 않아요.','자는 동안 체력은 1시간에 18씩 회복하고 나머지 세 상태의 감소 속도는 평소의 45%가 돼요.','기본 놀이는 체력 35 이상일 때 시작할 수 있고, 다른 놀이는 활동별 상태 조건이 달라요. 식사와 목욕은 깨어 있을 때 가능해요.','쓰다듬기는 잠든 동안에도 +1 XP. 깨어 있으면 기분 +5도 얻어요.','씻기기는 청결 +40, 기분 +3, 2 XP. 청결이 98 이상이면 목욕할 필요가 없어요.']));
    extra='<button class="secondary" id="guide-direct-sleep">'+(state.sleeping?'☀️ 도연이 깨우기':'🌙 도연이 재우기')+'</button>';
  }else if(id==='food'){
    body=guideSection('구매하고 냉장고에서 먹이기',guideBullets(['돌봄 코인으로 구매한 음식은 냉장고에 보관돼요. 먹이면 1개를 소비해요.','처음에는 주먹밥 2개, 우유 1개와 코인 18개가 있어요.','배부름이 98 미만이고 깨어 있을 때 먹일 수 있어요.','처음 먹이는 종류는 도감 등록과 함께 추가 3 XP와 별 조각 1개를 얻어요.','코인 4 미만이고 냉장고가 비어 있으면 하루 한 번 긴급 보급 주먹밥을 받을 수 있어요.']));
    body+=guideSection('음식별 가격과 효과',guideTable(['음식 (해금 Lv.)','코인','배부름 / 기분 / 체력','XP'],FOOD_ITEMS.map(f=>[f.emoji+' '+f.name+' ('+f.level+')',f.price,`+${f.food} / +${f.mood} / +${f.energy}`,f.xp])));extra='<button class="secondary" id="guide-direct-shop">🍙 식료품 가게 열기</button>';
  }else if(id==='growth'){
    body=guideSection('경험치를 얻는 방법',guideTable(['행동','기본 XP'],[['쓰다듬기','1'],['식사','2~6'],['처음 먹는 음식','추가 3'],['목욕','2'],['출석','3'],['일일 퀘스트','각 2'],['퀘스트 모두 완료','4'],['서재','2~3'],['별 찾기 / 문헌 짝 맞추기','3 / 5'],['일일 선물 상자','1']])+guidePara('쓰다듬기 등 반복 돌봄 XP에는 새 제한이 없어요. 주간·월간 여정, 누적 출석과 일부 특별 보상에서도 XP를 얻어요.'));
    body+=guideSection('레벨 상승에 필요한 XP',guideTable(['현재 레벨','다음 레벨까지'],[1,10,30,50,60,80,99,100,150,200].map(l=>['Lv. '+l,xpRequired(l).toLocaleString('ko-KR')+' XP']))+guidePara('Lv. 100까지 누적 '+xpForLevel(100).toLocaleString('ko-KR')+' XP. 100레벨 이후에도 레벨 제한 없이 성장해요. 레벨을 올릴 때마다 코인 2개, 5레벨마다 별 조각 3개를 받아요.'));
    body+=guideSection('성장 단계',guideTable(['해금 레벨','성장 단계'],STAGES.map(s=>['Lv. '+s.level,s.title]))+guidePara('새로운 모습과 장식, 특수 효과 및 보상이 해금돼요. 100레벨에서 마지막 외형과 장식이 해금되며, 그 이후에도 레벨과 경험치는 계속 성장해요.'));
    extra='<button class="secondary" id="guide-direct-growth">✦ 성장 기록 보기</button>';
  }else if(id==='daily'){
    body=guideSection('매일',guideTable(['행동','보상'],[['출석','코인 8 · 별 3 · 3 XP'],['퀘스트 한 개','코인 3 · 별 보상 · 2 XP'],['세 개 모두 완료','코인 5 · 별 5 · 4 XP'],['일일 선물 상자','코인 4~6 · 별 3~5 · 1 XP']])+guidePara('한국 시간 자정마다 출석, 퀘스트, 서재, 선물 상자가 갱신돼요. 퀘스트 완료 후에는 보상 받기 버튼을 눌러야 해요. 누적 출석은 최대 730일 보상까지 이어져요.'));
    body+=guideSection('주간 여정 (월요일~일요일)',guideTable(['목표','보상'],missionDefs.week.map(d=>[d.desc,`코인 ${d.coins} · 별 ${d.stars} · ${d.xp} XP`])));
    body+=guideSection('월간 여정 (매월 1일~말일)',guideTable(['목표','보상'],missionDefs.month.map(d=>[d.desc,`코인 ${d.coins} · 별 ${d.stars} · ${d.xp} XP`]))+guidePara('월간 목표 3개 완료 후 보상까지 받으면 도장 및 코인 15 · 별 10 · 20 XP를 추가로 얻어요. 이미 달성했지만 받지 않은 주간·월간 보상은 기간이 지나면 자동으로 지급돼요.'));
    extra='<button class="secondary" id="guide-direct-daily">📅 오늘의 퀘스트 보기</button>';
  }else if(id==='study'){
    body=guideSection('역사·신학 서재',guideBullets(['역사와 신학 각각 하루 한 문제를 풀 수 있어요.','정답: 코인 3 · 별 2 · 3 XP. 오답: 코인 2 · 별 2 · 2 XP.','정답과 함께 해설 및 출처를 볼 수 있어요.']));
    body+=guideSection('새로운 활동',guideBullets(['일하기: 공사장, 선교 활동, 유치부, 카페, 도서관, 정원에서 코인과 XP를 얻어요. 활동 시작 전에 각 상태 변화를 확인해요.','산책: 기분이 회복되고 체력이 감소해요.','낚시, 과일 바구니, 기억의 발자국에서 각각 다른 보상과 상태 변화를 경험해요.','돌봄 코인 기부는 게임 속 활동이며 실제 금전을 사용하지 않아요.'])) + guideSection('놀이터',guideTable(['미니 게임','성공 보상','체력 소모'],[['별 찾기','3 XP · 코인 3','7'],['문헌 짝 맞추기','5 XP · 코인 4','9']])+guidePara('시간 제한은 없어요. 성공마다 기분 +28, 하루 첫 성공 때 별 조각 3개, 하루 처음 세 번 성공할 때만 코인도 얻어요. 체력이 35 미만이면 잠시 쉬어 줘요.'));
    extra='<button class="secondary" id="guide-direct-study">📚 오늘의 서재 보기</button>';
  }else if(id==='collection'){
    body=guideSection('별 조각과 방 장식',guideBullets(['별 조각은 음식 구매용 코인과 별개인 화폐예요.','별 조각으로 교환한 장식은 장식 서랍에 보관돼요. 배치를 누르고 미리 보기에서 장식을 직접 끌거나 원하는 위치를 누르면 이동해요. 여러 개를 동시에 배치하고 보관할 수 있어요.','성장과 특별 출석으로 받은 장식은 서랍의 기념품에 표시돼요. 보유하지 않은 장식은 배치할 수 없어요.']));
    body+=guideSection('수집 도감과 추억 앨범',guideBullets(['먹어 본 음식 14종의 기록과 횟수를 모아요.','월간 목표를 모두 달성하면 도장을 얻고, 24개월 기록을 살펴볼 수 있어요. 첫 달에 15일 미만 남았다면 다음 달부터 도장판이 시작돼요.','누적 출석, 서재 문제, 첫 식사 등 달성한 업적은 기록실에서 확인할 수 있어요.']));
    extra='<button class="secondary" id="guide-direct-collection">🏺 수집 도감 열기</button>';
  }else if(id==='special'){
    body=guideSection('방의 하루',guideTable(['한국 시간','창밖 분위기'],[['06:00–10:00','아침'],['10:00–17:00','낮'],['17:00–20:00','노을'],['20:00–06:00','밤']]));
    body+=guideSection('한정 출석과 생일',guideBullets(['12월 25일 출석: 산타 모자와 크리스마스 선물 상자 장식. 처음 산타 모자를 받으면 알림이 표시되며, 이후 언제든 서랍에서 착용하거나 벗길 수 있어요.','3월 20일에는 다시 방문해 주세요.','우편함에는 “너의 마니또 소소와플”이 보낸 편지가 있어요.']));
  }else if(id==='story'){
    body=guideSection('별빛 수첩',guideBullets(['첫 장부터 선택지를 고르고 활동 목표를 완료하면 다음 장이 열려요. 날짜나 레벨 제한은 없어요.','활동 목표는 장을 시작한 뒤의 활동을 세고, 종류 수집 목표는 기존 기록도 인정해요.','모든 목표를 완료하고 결말을 읽으면 보상을 한 번 받아요. 완독한 장은 언제든 다시 읽을 수 있어요.']));
    body+=guideSection('활동 도전 과제',guideBullets(['기록실의 활동 도전 과제에서 분야별 달성률과 남은 횟수를 확인할 수 있어요.','기존 도전 과제와 별도로 활동 도전 과제의 달성률 보상 칭호가 제공돼요.','기존 저장 기록 중 확인할 수 있는 활동은 인정돼요. 세부 미니 게임 성공 횟수와 음식 구매 횟수는 이 버전부터 새로 기록해요. 기존 낚시 기록은 인정돼요.']));
    extra='<button class="secondary" id="guide-direct-story">📖 별빛 수첩 열기</button><button class="secondary" id="guide-direct-mastery">🏆 활동 도전 과제 보기</button>';
  }else if(id==='save'){
    body=guideSection('기록을 지키는 방법',guideBullets(['육성 데이터와 일기는 사용하는 기기·브라우저에 저장돼요. 계정 연동이나 서버 동기화는 없어요.','브라우저의 사이트 데이터 삭제, 앱 데이터 초기화, 기기 변경 시 기록이 사라질 수 있어요.','오래 쉬어도 도연이는 사라지거나 죽지 않아요. 이미 쌓은 XP와 장식은 유지돼요.']));
    body+=guideSection('설치와 업데이트',guideBullets(['Android Chrome 메뉴에서 앱 설치, iPhone Safari 공유 메뉴에서 홈 화면에 추가를 선택해요.','첫 온라인 방문 후 기본 육성은 오프라인에서도 이용할 수 있어요.','온라인에서 새 버전을 열면 변경 사항이 자동 표시돼요. 실행 중 새 버전을 발견하면 다시 열기 안내가 나와요.','업데이트 내역은 설정이나 홈 화면 하단에서 다시 볼 수 있어요.']));
    extra='<button class="secondary" id="guide-direct-release">✦ 업데이트 내역 보기</button>';
  }
  infoOpen(c.icon+' '+c.title,'육성 설명집 · '+c.summary,body+extra+'<button class="secondary" id="guide-back">‹ 설명집 목차로 돌아가기</button>');
  $('guide-back').onclick=handbook;
  const direct={'guide-direct-story':storyMenu91,'guide-direct-mastery':()=>masterySheet(),'guide-direct-shop':foodShop,'guide-direct-growth':growthSheet,'guide-direct-daily':dailySheet,'guide-direct-study':openStudy,'guide-direct-collection':collectionSheet,'guide-direct-release':releaseHistory,'guide-direct-sleep':()=>{close();$('sleep').click()}};
  for(const [key,action] of Object.entries(direct))if($(key))$(key).onclick=()=>{infoChapter='';action()};
}
function initializeAppInfo(){
  $('guide-open').onclick=handbook;$('update-history-open').onclick=releaseHistory;
  $('sleep-eta').onclick=()=>handbookChapter('care');
  $('update-reload').onclick=reloadForUpdate;$('app-version-label').textContent='v'+APP_VERSION;
  renderCareHelp();
  maybeShowRelease();
  checkForAppUpdate(true);
  window.addEventListener('online',()=>checkForAppUpdate(true));
  window.addEventListener('focus',()=>checkForAppUpdate());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){maybeShowRelease();checkForAppUpdate()}});
  setInterval(()=>{if(!document.hidden)checkForAppUpdate()},300000);
}


