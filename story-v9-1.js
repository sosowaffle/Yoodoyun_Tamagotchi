/* Story and mastery challenges — independent of level and calendar. */
const GAME_KEYS91=['star','memory','fishing','fruit','sequence'];
const GAME_NAMES91=['별 찾기','문헌 짝 맞추기','낚시','과일 바구니','기억의 발자국'];
const STORY91=[
 {title:'별빛 수첩',icon:'📒',art:0,opening:['도연이는 책장 구석에서 별 모양 잠금장치가 달린 작은 수첩을 발견했어요.','첫 장에는 이렇게 쓰여 있었어요. “평범한 하루도 모아 두면 특별한 이야기가 된답니다.”'],choices:['오늘의 작은 행복부터 적자.','수첩에 담긴 비밀을 찾아보자.'],responses:['도연이: 좋아! 맛있는 밥도 먹고, 포근한 하루부터 기록할래.','도연이: 그럼 우리 주변부터 살펴보자. 준비를 단단히 하고!'],goals:[['pet',8,'도연이 쓰다듬기','pet'],['meal',2,'음식 먹이기','food'],['wash',1,'목욕하기','bath']],ending:['새로운 수첩에 첫 번째 이야기가 쓰였어요.','별이 그려진 작은 책갈피가 펼쳐지며 마을 지도가 나타났어요.'],reward:[16,12,20]},
 {title:'별이 가리키는 길',icon:'🌷',art:1,opening:['지도에는 공원과 강변, 꽃길이 표시되어 있었어요.','길 모퉁이에 떨어진 별 모양 종이에는 “천천히 걸으면 보이는 것들이 있어요.”라는 글귀가 적혀 있었답니다.'],choices:['햇살이 좋은 공원부터 가 보자.','꽃길과 강변의 풍경도 기억하자.'],responses:['도연이: 산책하면서 새로운 풍경을 수첩에 그려 볼게.','도연이: 작은 꽃과 물결도 놓치지 않고 관찰할래.'],goals:[['job:park',2,'공원 산책 완료','walk'],['job:river',1,'강변 산책 완료','walk'],['job:gardenwalk',1,'꽃길 산책 완료','walk']],ending:['도연이는 세 곳의 풍경을 차례대로 그렸어요.','지도 끝에 작은 도서관의 그림이 나타났어요.'],reward:[20,14,25]},
 {title:'잃어버린 책갈피',icon:'📚',art:2,opening:['마을 도서관의 책들이 뒤섞여 있었어요.','책을 정리하던 작은 토끼가 도연이에게 잃어버린 별빛 책갈피를 찾아 달라고 부탁했어요.'],choices:['책을 한 권씩 차근차근 정리하자.','작은 토끼와 함께 단서를 추리하자.'],responses:['도연이: 책을 아끼는 마음으로 도와줄게.','도연이: 다 함께 기억을 모으면 찾을 수 있을 거야!'],goals:[['job:library',3,'도서관 정리 완료','work'],['win:star',3,'별 찾기 성공','play'],['win:memory',2,'문헌 짝 맞추기 성공','play']],ending:['책갈피는 오래된 이야기책 사이에서 발견되었어요.','토끼는 고마움의 표시로 마을 어린이들의 작은 약속을 전했어요.'],reward:[28,18,35]},
 {title:'작은 손들의 약속',icon:'🧸',scene:4,opening:['유치부에 모인 동물 친구들은 함께 놀기 위한 작은 축제를 준비하고 있었어요.','과일 바구니가 뒤섞이고, 놀이 순서를 적은 카드도 흩어져 있었답니다.'],choices:['과일 바구니부터 정리해 주자.','친구들에게 놀이 순서를 알려 주자.'],responses:['도연이: 친구들이 좋아하는 과일을 찾아 줄게!','도연이: 모두가 즐겁게 놀 수 있도록 기억해 볼게.'],goals:[['job:kindergarten',3,'유치부 돌보기 완료','work'],['win:fruit',3,'과일 바구니 성공','play'],['win:sequence',2,'기억의 발자국 성공','play']],ending:['어린 친구들이 웃으며 작은 별 스티커를 선물했어요.','수첩에 “행복은 함께 나눌 때 커져요.”라는 문장이 채워졌답니다.'],reward:[30,20,40]},
 {title:'물결 속 보물',icon:'🎣',scene:0,opening:['강변에서 반짝이는 물결을 발견했어요.','도연이는 물고기를 관찰해 수첩에 여러 종류의 그림을 그리기로 했어요.'],choices:['차분하게 낚싯대를 드리우자.','물고기의 모양을 하나씩 기억하자.'],responses:['도연이: 기다리는 시간도 소중한 추억이 될 거야.','도연이: 처음 만나는 물고기를 그림으로 남길래.'],goals:[['fish',5,'물고기 낚기','play'],['job:river',2,'강변 산책 완료','walk'],['fishKinds',3,'물고기 종류 수집','play',true]],ending:['수첩 속에 알록달록한 물고기 그림이 가득해졌어요.','강 건너에 마을 사람들이 모여 있는 모습이 보였어요.'],reward:[32,22,45]},
 {title:'따뜻한 마을의 하루',icon:'🏡',scene:5,opening:['마을 주민들이 작은 쉼터를 만들고 있었어요.','누군가는 벽을 고치고, 누군가는 정원과 찻자리를 준비했어요. 도연이도 힘을 보태기로 했답니다.'],choices:['필요한 곳을 하나씩 찾아가자.','그동안 배운 일을 모두 활용하자.'],responses:['도연이: 조금씩 돕다 보면 멋진 쉼터가 완성될 거야.','도연이: 열심히 일하고 든든하게 챙겨 먹을게!'],goals:[['job:construction',3,'공사장 일손 돕기 완료','work'],['job:garden',3,'정원 가꾸기 완료','work'],['job:cafe',3,'카페 일손 돕기 완료','work'],['buyFood',5,'음식 구매하기','food']],ending:['정원과 따뜻한 찻자리가 준비되었어요.','도연이가 도운 작은 일들이 하나로 모여 모두의 쉼터가 되었답니다.'],reward:[44,28,55]},
 {title:'마음을 나누는 방법',icon:'🤝',art:2,opening:['새 쉼터에서 친구들의 웃음소리가 들려왔어요.','도연이는 마을의 작은 나눔 상자를 발견하고, 어떤 마음을 담을지 생각했어요.'],choices:['내가 가진 것을 조금씩 나누자.','일하며 모은 코인으로 함께 돕자.'],responses:['도연이: 작은 정성도 누군가에게 힘이 될 수 있겠지?','도연이: 일하고 놀면서 모은 마음을 전해 볼게.'],goals:[['donate',50,'돌봄 코인 50개 기부','donate'],['job:mission',2,'선교 활동 완료','work'],['work',4,'일하기 완료','work'],['game',4,'미니 게임 성공','play']],ending:['나눔 상자에 마음을 담은 도연이는 친구들의 따뜻한 인사를 받았어요.','수첩의 빈 페이지가 한 장만 남았어요.'],reward:[45,30,60]},
 {title:'우리의 별빛 일기',icon:'🌙',art:3,opening:['집으로 돌아온 도연이는 창가에 앉아 수첩을 펼쳤어요.','그동안 만난 풍경과 친구, 소중한 순간들이 별처럼 빛나고 있었어요. 이제 마지막 장에 도연이와 함께한 일상을 기록할 차례예요.'],choices:['오늘도 함께해서 고마워.','앞으로도 천천히 이야기를 모으자.'],responses:['도연이: 나도 고마워! 오늘의 기억을 오래 간직할게.','도연이: 우리만의 이야기는 아직 끝나지 않았으니까!'],goals:[['meal',4,'음식 먹이기','food'],['walk',3,'산책 완료','walk'],['work',3,'일하기 완료','work'],['game',4,'미니 게임 성공','play'],['pet',20,'도연이 쓰다듬기','pet']],ending:['도연이는 수첩의 마지막 장에 작은 별을 그렸어요.','“함께한 하루하루가 나의 가장 큰 선물이야.” 별빛 수첩은 완성되었지만, 도연이의 이야기는 앞으로도 계속됩니다.'],reward:[64,42,90]}
];
function count91(v){return Number.isFinite(Number(v))?Math.max(0,Math.floor(Number(v))):0}
function ensure91(){
 if(!state.extra91||typeof state.extra91!=='object'||Array.isArray(state.extra91))state.extra91={};
 const e=state.extra91;
 if(!e.wins||typeof e.wins!=='object'||Array.isArray(e.wins))e.wins={};
 if(!e.badges||typeof e.badges!=='object'||Array.isArray(e.badges))e.badges={};
 e.buyFood=count91(e.buyFood);
 if(!e.story||typeof e.story!=='object'||Array.isArray(e.story))e.story={};
 const s=e.story;
 if(!Array.isArray(s.completed))s.completed=[];
 if(!Array.isArray(s.choices))s.choices=[];
 s.index=Math.min(STORY91.length,count91(s.index));
 // Restore missing or malformed progress safely while retaining completed chapters.
 if(s.index!==s.completed.length){s.index=Math.min(STORY91.length,s.completed.length)}
 if(s.active&&(!s.active.baseline||s.active.index!==s.index||s.index>=STORY91.length))s.active=null;
 return e
}
function recordWin91(id){if(GAME_KEYS91.includes(id)){const e=ensure91();e.wins[id]=count91(e.wins[id])+1}}
function metrics91(){
 const e=ensure91(),d=Object.values(state.dailyRecords||{}),m={};
 const sum=(obj)=>Object.values(obj||{}).reduce((n,v)=>n+count91(v),0);
 m.pet=Math.max(count91(state.useCounts?.pet),d.reduce((n,r)=>n+count91(r?.actions?.pet),0));
 m.meal=Math.max(count91(state.fed),sum(state.foodTasted));
 m.wash=Math.max(count91(state.bathed),d.reduce((n,r)=>n+count91(r?.actions?.wash),0));
 m.game=count91(state.played);m.fish=sum(state.fishCaught);m.fishKinds=FISH.filter(f=>count91(state.fishCaught?.[f.id])>0).length;
 m.foodKinds=FOOD_ITEMS.filter(f=>count91(state.foodTasted?.[f.id])>0).length;
 m.buyFood=e.buyFood;m.donate=count91(state.donationTotal);m.donateTimes=count91(state.donationCount);
 m.decorOwned=DOYEON_DAILY.shop.filter(i=>!i.exclusive&&decorVisible(i.id)&&state.ownedDecor?.includes(i.id)).length;
 m.decorPlaced=placedDecorItems().filter(i=>!i.exclusive).length;
 m.work=JOBS.reduce((n,a)=>n+count91(state.activityCounts?.[a.id]),0);
 m.walk=WALKS.reduce((n,a)=>n+count91(state.activityCounts?.[a.id]),0);
 for(const a of [...JOBS,...WALKS])m['job:'+a.id]=count91(state.activityCounts?.[a.id]);
 for(const k of GAME_KEYS91)m['win:'+k]=count91(e.wins[k]);
 // Old versions stored exact fishing catches, but not successes by other mini-game.
 m['win:fishing']=Math.max(m['win:fishing'],m.fish);
 for(const f of FISH)m['fish:'+f.id]=count91(state.fishCaught?.[f.id]);
 for(const f of FOOD_ITEMS)m['food:'+f.id]=count91(state.foodTasted?.[f.id]);
 m.story=e.story.index;
 return m
}
const MASTERY_GROUPS91=[['care','🐾 돌봄'],['play','🎮 미니 게임'],['job','🧰 일하기'],['walk','🌿 산책'],['collect','📚 수집·나눔'],['story','📖 이야기']];
function masteryDefs91(){
 const all=[];
 const series=(group,key,title,unit,targets,emoji,desc=title)=>targets.forEach((goal,i)=>all.push({id:'m91-'+group+'-'+key+'-'+goal,group,key,title:title+' '+['Ⅰ','Ⅱ','Ⅲ','Ⅳ'][i],goal,unit,emoji,desc}));
 series('care','pet','다정한 손길','회',[100,500,1500],'♡','쓰다듬기');
 series('care','meal','든든한 식탁','회',[15,60,180],'🍙','음식 먹이기');
 series('care','wash','깨끗한 하루','회',[10,35,100],'🫧','목욕하기');
 series('care','buyFood','알뜰한 장보기','개',[15,60,150],'🛒','음식 구매');
 series('play','game','놀이의 달인','회',[30,100,250],'🎮','미니 게임 성공');
 for(let i=0;i<GAME_KEYS91.length;i++)series('play','win:'+GAME_KEYS91[i],GAME_NAMES91[i]+' 달인','회',[10,30,75],'🏅',GAME_NAMES91[i]+' 성공');
 series('play','fish','강변의 낚싯대','마리',[20,60,150],'🎣','물고기 낚기');
 for(const a of JOBS)series('job','job:'+a.id,a.name+' 전문가','회',[5,20,50],a.icon,a.name+' 완료');
 series('job','work','마을의 일꾼','회',[30,100,250],'🧰','일하기 완료');
 for(const a of WALKS)series('walk','job:'+a.id,a.name+' 단골','회',[5,20,50],a.icon,a.name+' 완료');
 series('walk','walk','걷는 즐거움','회',[25,80,200],'👟','산책 완료');
 series('collect','foodKinds','맛의 탐험가','종',[6,10,14],'🍽️','서로 다른 음식 먹기');
 series('collect','fishKinds','수중 탐험가','종',[3,5,6],'🐟','서로 다른 물고기 낚기');
 series('collect','decorOwned','장식 수집가','종',[5,10,14],'🏡','교환한 장식 보유');
 series('collect','decorPlaced','나만의 전시회','종',[4,8,12],'🪴','교환한 장식 동시 배치');
 series('collect','donate','나눔의 손길','코인',[150,500,1500],'🤝','누적 돌봄 코인 기부');
 for(const f of FISH)all.push({id:'m91-fish-'+f.id,group:'collect',key:'fish:'+f.id,title:f.name+' 수집가',goal:5,unit:'마리',emoji:f.icon,desc:f.name+' 낚기'});
 for(const f of FOOD_ITEMS)all.push({id:'m91-food-'+f.id,group:'collect',key:'food:'+f.id,title:f.name+' 단골',goal:5,unit:'회',emoji:f.emoji,desc:f.name+' 먹이기'});
 for(let i=0;i<STORY91.length;i++)all.push({id:'m91-story-'+(i+1),group:'story',key:'story',title:'이야기 · '+(i+1)+'장',goal:i+1,unit:'장',emoji:'📖',desc:(i+1)+'장까지 이야기 완독'});
 return all
}
const MASTERY_DEFS91=masteryDefs91();
const masteryTiers91=[[25,'새로운 길을 열다'],[50,'활동의 달인'],[75,'도연이의 보물 지도'],[100,'별빛 마스터']];
let masteryGroup91='care',masteryFilter91='all';
function checkMastery91(silent=false){
 const e=ensure91(),m=metrics91(),newly=[];
 const award=(id,title,emoji)=>{if(e.badges[id])return;e.badges[id]=Date.now();newly.push({title,emoji})};
 for(const d of MASTERY_DEFS91)if((m[d.key]||0)>=d.goal)award(d.id,d.title,d.emoji);
 const done=MASTERY_DEFS91.filter(d=>e.badges[d.id]).length;
 for(const [p,title] of masteryTiers91)if(done/MASTERY_DEFS91.length*100>=p)award('tier-'+p,title,'🏆');
 if(newly.length){save();if(!silent)newly.forEach(a=>eventNotice('도전 과제 달성',a.emoji+' '+a.title,'mastery'))}
 if($('mastery-count'))$('mastery-count').textContent=done+' / '+MASTERY_DEFS91.length;
 return done
}
function masterySheet(group=masteryGroup91,filter=masteryFilter91){
 masteryGroup91=MASTERY_GROUPS91.some(g=>g[0]===group)?group:'care';masteryFilter91=filter==='todo'?'todo':'all';
 const e=ensure91(),m=metrics91(),done=MASTERY_DEFS91.filter(d=>e.badges[d.id]).length,
 groupDefs=MASTERY_DEFS91.filter(d=>d.group===masteryGroup91),shown=groupDefs.filter(d=>masteryFilter91==='all'||!e.badges[d.id]);
 const num=n=>n.toLocaleString('ko-KR');
 const badge=d=>{
  const got=!!e.badges[d.id],progress=Math.min(d.goal,m[d.key]||0);
  return `<article class="mastery-row ${got?'earned':''}"><span class="mastery-icon">${got?d.emoji:'◯'}</span><div class="mastery-desc"><b>${d.title}</b><small>${d.desc} ${num(d.goal)}${d.unit}</small><div class="quest-meter"><i style="width:${progress/d.goal*100}%"></i></div></div><strong>${got?'✓':num(progress)+'/'+num(d.goal)}</strong></article>`
 };
 open('활동 도전 과제','날짜나 레벨과 관계없이 플레이하며 완성해요.',`<div class="v9-record-summary"><b>${done} / ${MASTERY_DEFS91.length}</b><small>활동 도전 과제 · ${Math.floor(done/MASTERY_DEFS91.length*100)}%</small><div class="quest-meter"><i style="width:${done/MASTERY_DEFS91.length*100}%"></i></div></div><div class="mastery-tiers">${masteryTiers91.map(([p,t])=>`<div class="${e.badges['tier-'+p]?'earned':''}"><b>${e.badges['tier-'+p]?'🏆':'🔒'} ${p}%</b><small>${t}</small></div>`).join('')}</div><div class="mastery-filters">${MASTERY_GROUPS91.map(([k,lab])=>`<button data-mastery-group="${k}" class="${k===masteryGroup91?'active':''}">${lab}<small>${MASTERY_DEFS91.filter(d=>d.group===k&&e.badges[d.id]).length}/${MASTERY_DEFS91.filter(d=>d.group===k).length}</small></button>`).join('')}</div><div class="mastery-filter"><b>${groupDefs.filter(d=>e.badges[d.id]).length}/${groupDefs.length} 달성</b><button class="secondary" id="mastery-toggle">${masteryFilter91==='all'?'미달성만 보기':'전체 보기'}</button></div><div class="mastery-list">${shown.map(badge).join('')||'<p class="muted">이 분야의 모든 도전 과제를 달성했어요!</p>'}</div><button class="secondary" id="mastery-back">‹ 기본 도전 과제로 돌아가기</button>`);
 document.querySelectorAll('[data-mastery-group]').forEach(b=>b.onclick=()=>masterySheet(b.dataset.masteryGroup,masteryFilter91));
 $('mastery-toggle').onclick=()=>masterySheet(masteryGroup91,masteryFilter91==='all'?'todo':'all');
 $('mastery-back').onclick=()=>recordsSheet('achievements')
}
function storyProgress91(ch,a,m=metrics91()){
 return ch.goals.map(([key,target,label,link,absolute])=>({key,target,label,link,progress:Math.min(target,Math.max(0,(m[key]||0)-(absolute?0:count91(a?.baseline?.[key]))))}))
}
function storyStatus91(s=ensure91().story){
 if(s.index>=STORY91.length)return '모든 이야기 완독';
 if(!s.active)return (s.index+1)+'장 · 새 이야기';
 const p=storyProgress91(STORY91[s.index],s.active);
 return (s.index+1)+'장 · '+p.filter(g=>g.progress>=g.target).length+'/'+p.length+' 목표'
}
function updateStory91(silent=false){
 const s=ensure91().story,el=$('story-count');if(el)el.textContent=storyStatus91(s);
 if(!achievementReady||!s.active||s.index>=STORY91.length)return;
 const goals=storyProgress91(STORY91[s.index],s.active),ready=goals.every(g=>g.progress>=g.target);
 if($('story-complete')&&$('sheettitle').textContent===(s.index+1)+'장. '+STORY91[s.index].title){$('story-complete').disabled=!ready;$('story-complete').textContent=ready?'결말 읽고 보상 받기':'목표를 모두 완료해 주세요';goals.forEach((g,i)=>{const row=$('story-goal-'+i);if(!row)return;row.querySelector('small').textContent=g.progress+' / '+g.target;row.querySelector('.quest-meter i').style.width=g.progress/g.target*100+'%';const b=row.querySelector('button');b.disabled=g.progress>=g.target;b.textContent=b.disabled?'✓ 완료':'이동'})}
 if(ready&&!s.active.notified){s.active.notified=true;save();if(!silent)eventNotice('이야기 목표 달성',STORY91[s.index].title+' · 결말 읽기','story')}
}
function storyArt91(ch){return ch.art!==undefined?'<div class="story-art art-'+ch.art+'" role="img" aria-label="이야기 속 도연이"></div>':sceneMarkup(ch.scene,'large-activity')}
function storyAction91(link){
 if(link==='work')activityMenu('work');else if(link==='walk')activityMenu('walk');else if(link==='play')playMenu();else if(link==='food')foodShop();else if(link==='donate')donateSheet();else if(link==='pet'||link==='bath'){close();$('room').scrollIntoView({block:'center',behavior:'smooth'});$(''+(link==='pet'?'pet-button':'bath')).focus()}
}
function storyMenu91(){
 const s=ensure91().story;const done=s.index;
 open('별빛 수첩','도연이와 함께 쓰는 작은 마을 이야기',`<div class="story-banner">${storyArt91(STORY91[done<STORY91.length?done:7])}<div><b>별빛 수첩</b><p>평범한 일상이 특별한 이야기가 되는 순간.</p></div></div><div class="v9-record-summary"><b>${done} / ${STORY91.length}장</b><small>이야기 진행도 · 날짜 제한 없음</small><div class="quest-meter"><i style="width:${done/STORY91.length*100}%"></i></div></div><div class="story-list">${STORY91.map((ch,i)=>{const unlocked=i<=done&&i<STORY91.length;return `<button class="story-chapter ${i===done?'current':''}" data-story-chapter="${i}" ${unlocked?'':'disabled'}><span>${unlocked?ch.icon:'🔒'}</span><div><small>${i+1}장</small><b>${unlocked?ch.title:'아직 펼쳐지지 않은 이야기'}</b><small>${i<done?'완독 · 다시 읽기':i===done?(s.active?'진행 중':'새 이야기 시작'):'이전 장 완료 후 해금'}</small></div><strong>${i<done?'✓':'›'}</strong></button>`}).join('')}</div>${done===STORY91.length?'<p class="story-ending">별빛 수첩을 모두 완성했어요! 이제 활동 도전 과제에 도전하며 도연이와의 일상을 계속 기록해 보세요.</p>':''}<button class="secondary" id="story-mastery">🏅 활동 도전 과제 보기</button>`);
 document.querySelectorAll('[data-story-chapter]').forEach(b=>b.onclick=()=>storyChapter91(Number(b.dataset.storyChapter)));
 $('story-mastery').onclick=()=>masterySheet('story')
}
function storyChapter91(i){
 const s=ensure91().story,ch=STORY91[i];if(!ch||i>s.index)return;
 const complete=i<s.index,active=i===s.index?s.active:null;
 const choice=complete?s.choices[i]:active?.choice;
 let html=storyArt91(ch)+'<div class="story-prose">'+ch.opening.map(x=>'<p>'+x+'</p>').join('')+'</div>';
 if(complete||active){
  const c=choice===1?1:0;
  html+='<div class="story-choice"><small>내가 선택한 말</small><b>'+ch.choices[c]+'</b></div><div class="story-dialog">'+ch.responses[c]+'</div>';
 }
 if(complete){
  html+='<div class="story-prose story-ending">'+ch.ending.map(x=>'<p>'+x+'</p>').join('')+'</div><p class="muted">완독한 이야기는 언제든 다시 읽을 수 있어요. 보상은 한 번만 받을 수 있어요.</p>';
 }else if(!active){
  html+='<div class="story-choices"><h3>도연이에게 어떤 말을 건넬까요?</h3>'+ch.choices.map((c,k)=>'<button class="story-choice-btn" data-story-choice="'+k+'">'+c+'</button>').join('')+'</div><p class="muted">선택지를 고르면 목표가 시작돼요. 선택에 따라 대화가 달라지지만, 목표와 보상은 같아요.</p>';
 }else{
  const goals=storyProgress91(ch,active),ready=goals.every(g=>g.progress>=g.target);
  html+='<h3>이야기 목표</h3><div class="story-goals">'+goals.map((g,k)=>`<div class="story-goal" id="story-goal-${k}"><div><b>${g.label}</b><small>${g.progress} / ${g.target}</small><div class="quest-meter"><i style="width:${g.progress/g.target*100}%"></i></div></div><button class="drawer-action" data-story-action="${g.link}" ${g.progress>=g.target?'disabled':''}>${g.progress>=g.target?'✓ 완료':'이동'}</button></div>`).join('')+'</div><p class="muted">이 장을 시작한 뒤 완료한 활동을 기록해요. 종류 수집 목표는 기존 기록도 인정돼요.</p><div class="story-reward">완독 보상 · 🪙 '+ch.reward[0]+' · ✦ '+ch.reward[1]+' · '+ch.reward[2]+' XP</div><button class="primary" id="story-complete" '+(ready?'':'disabled')+'>'+(ready?'결말 읽고 보상 받기':'목표를 모두 완료해 주세요')+'</button>';
 }
 if(complete&&i+1===s.index&&s.index<STORY91.length)html+='<button class="primary" id="story-next">다음 장 시작하기 ›</button>';
 html+='<button class="secondary" id="story-back">‹ 수첩 목차로 돌아가기</button>';
 open((i+1)+'장. '+ch.title,complete?'완독한 이야기':active?'진행 중인 이야기':'새로운 이야기',html);
 $('story-back').onclick=storyMenu91;if($('story-next'))$('story-next').onclick=()=>storyChapter91(i+1);
 document.querySelectorAll('[data-story-choice]').forEach(b=>b.onclick=()=>{const now=ensure91().story,k=Number(b.dataset.storyChoice);if(now.index!==i||now.active||![0,1].includes(k))return;now.active={index:i,choice:k,baseline:metrics91(),notified:false};now.choices[i]=k;save();updateStory91();storyChapter91(i)});
 document.querySelectorAll('[data-story-action]').forEach(b=>b.onclick=()=>storyAction91(b.dataset.storyAction));
 if($('story-complete'))$('story-complete').onclick=()=>finishStory91(i)
}
function finishStory91(i){
 const s=ensure91().story,ch=STORY91[i];
 if(!ch||s.index!==i||!s.active||!storyProgress91(ch,s.active).every(g=>g.progress>=g.target))return false;
 // Advance the persistent checkpoint before granting rewards; a repeat tap cannot pay twice.
 s.completed.push({chapter:i,at:Date.now()});s.index=i+1;s.active=null;
 addCoins(ch.reward[0]);state.stars+=ch.reward[1];addXP(ch.reward[2],'별빛 수첩 '+(i+1)+'장 완독');save();render();storyChapter91(i);eventNotice('이야기 완독',ch.title+' · 보상 획득','story');return true
}
function initializeStory91(){
 ensure91();$('story-open').onclick=storyMenu91;updateStory91(true);checkMastery91(true)
}
