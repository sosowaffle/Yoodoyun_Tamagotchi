/* Owned room decorations, free placement and permanent Christmas accessory. */
const DECOR_SLOTS=[[20,70],[80,70],[18,43],[82,43],[35,82],[65,82],[35,28],[65,28],[18,28],[82,28],[12,84],[88,84],[50,25],[50,82],[30,50],[70,50]];
let selectedDecorId='',decorRoomSignature='',decorDrag=null;
const decorItem=id=>DOYEON_DAILY.shop.find(item=>item.id===id);
const decorVisible=id=>day()>=BIRTHDAY||!['birthday-firework','cake'].includes(id);
const decorOwned=id=>!!decorItem(id)&&state.ownedDecor.includes(id);
const boundedDecorPoint=(x,y)=>({x:Math.round(Math.max(7,Math.min(93,x))*10)/10,y:Math.round(Math.max(10,Math.min(90,y))*10)/10});
function grantSantaHat(){
 if(state.santaHatOwned)return false;
 state.santaHatOwned=true;state.santaHatEquipped=true;state.santaHatNoticeSeen=false;
 return true;
}
function ensureDecorState(){
 if(!state.roomDecor||typeof state.roomDecor!=='object'||Array.isArray(state.roomDecor))state.roomDecor={};
 if(state.roomDecorVersion!==1){
  if(decorOwned(state.decor))state.roomDecor[state.decor]={x:20,y:70};
  state.decor='';state.roomDecorVersion=1;
 }
 for(const [id,pos] of Object.entries(state.roomDecor)){
  if(!decorOwned(id)||!pos||!Number.isFinite(pos.x)||!Number.isFinite(pos.y))delete state.roomDecor[id];
  else state.roomDecor[id]=boundedDecorPoint(pos.x,pos.y);
 }
 // Christmas attendance on an earlier app version already qualifies for the hat.
 if(!state.santaHatOwned){
  const recorded=state.ownedDecor.includes('christmas-present')||Object.entries(state.dailyRecords||{}).some(([k,d])=>k.slice(5)==='12-25'&&d?.attended);
  if(recorded)grantSantaHat();
 }
 save();
}
function placedDecorItems(){
 return DOYEON_DAILY.shop.filter(i=>decorVisible(i.id)&&decorOwned(i.id)&&state.roomDecor?.[i.id]);
}
function placeDecor(id){
 if(!decorOwned(id)||!decorVisible(id))return false;
 if(state.roomDecor[id])return true;
 const used=Object.values(state.roomDecor);
 const point=DECOR_SLOTS.find(([x,y])=>used.every(p=>Math.hypot(p.x-x,p.y-y)>13))||[50,60];
 state.roomDecor[id]=boundedDecorPoint(...point);return true;
}
function moveDecor(id,x,y){
 if(!decorOwned(id)||!state.roomDecor[id]||!Number.isFinite(x)||!Number.isFinite(y))return false;
 state.roomDecor[id]=boundedDecorPoint(x,y);return true;
}
function storeDecor(id){if(!decorOwned(id)||!state.roomDecor[id])return false;delete state.roomDecor[id];return true}
function toggleSantaHat(){
 if(!state.santaHatOwned)return false;
 state.santaHatEquipped=!state.santaHatEquipped;save();render();return true;
}
function decorToken(item,editor=false){
 const p=state.roomDecor[item.id],selected=editor&&selectedDecorId===item.id;
 return '<button type="button" class="placed-decor'+(selected?' selected':'')+'" data-decor-id="'+item.id+'" style="left:'+p.x+'%;top:'+p.y+'%" aria-label="'+item.name+(editor?' 위치 이동':' · 서랍에서 관리')+'" aria-pressed="'+(selected?'true':'false')+'" title="'+item.name+'">'+item.emoji+'</button>';
}
function renderRoomDecor(){
 const room=$('room'),layer=$('room-decor-layer');
 if(!room||!layer)return;
 room.dataset.santaHat=state.santaHatOwned&&state.santaHatEquipped?'on':'off';
 const placed=placedDecorItems(),signature=JSON.stringify(placed.map(i=>[i.id,state.roomDecor[i.id]]));
 if(signature!==decorRoomSignature){
  decorRoomSignature=signature;layer.innerHTML=placed.map(i=>decorToken(i)).join('');
  layer.querySelectorAll('[data-decor-id]').forEach(btn=>btn.onclick=()=>decorDrawer(btn.dataset.decorId));
 }
 $('decor-count').textContent=placed.length+'개 배치';
}
function showSantaRewardNotice(){
 if(!state.santaHatOwned||state.santaHatNoticeSeen||document.hidden||!$('modal').hidden)return false;
 state.santaHatNoticeSeen=true;save();
 open('산타 모자를 획득했어요!','12월 25일 크리스마스 출석 보상',`<div class="santa-reward"><div class="hat-reward-icon"><span class="holiday-hat santa"><i class="cap"></i><i class="brim"></i><i class="pom"></i></span></div><h3>크리스마스 산타 모자</h3><p>도연이가 입을 수 있는 한정 아이템이에요. 날짜가 지나도 장식 서랍에서 언제든지 쓰거나 벗길 수 있어요.</p><div class="santa-reward-status">🎁 출석 보상 수령 완료</div></div><button class="primary" id="santa-reward-confirm">확인</button><button class="secondary" id="santa-reward-drawer">🗄 장식 서랍 열기</button>`);
 $('santa-reward-confirm').onclick=close;$('santa-reward-drawer').onclick=()=>decorDrawer();
 ping('reward');return true;
}
function decorationRows(items){
 if(!items.length)return '<div class="drawer-empty">아직 보유한 장식이 없어요.</div>';
 return items.map(item=>{
  const placed=!!state.roomDecor[item.id];
  return '<div class="drawer-item'+(selectedDecorId===item.id?' chosen':'')+'"><span class="drawer-emoji">'+item.emoji+'</span><div class="drawer-item-info"><b>'+item.name+'</b><small>'+(placed?'방에 배치 중':'서랍에 보관 중')+'</small></div><div class="drawer-actions"><button type="button" class="drawer-action" data-drawer-place="'+item.id+'">'+(placed?'이동':'배치')+'</button>'+(placed?'<button type="button" class="drawer-action store" data-drawer-store="'+item.id+'">보관</button>':'')+'</div></div>';
 }).join('');
}
function refreshDrawer(){
 if(!$('drawer-list')||!$('decor-preview'))return;
 const owned=DOYEON_DAILY.shop.filter(i=>decorVisible(i.id)&&decorOwned(i.id));
 const purchased=owned.filter(i=>!i.exclusive),rewards=owned.filter(i=>i.exclusive);
 $('drawer-list').innerHTML='<div class="drawer-heading"><b>구매한 장식</b><small>'+purchased.length+'개</small></div>'+decorationRows(purchased)
  +(rewards.length?'<div class="drawer-heading"><b>출석 · 성장 기념품</b><small>'+rewards.length+'개</small></div>'+decorationRows(rewards):'');
 $('drawer-list').querySelectorAll('[data-drawer-place]').forEach(btn=>btn.onclick=()=>{
  const id=btn.dataset.drawerPlace;if(!placeDecor(id))return;
  useFeature("decor");selectedDecorId=id;save();renderRoomDecor();checkAchievements();refreshDrawer();
  $('decor-preview').scrollIntoView({block:'nearest',behavior:'smooth'});
 });
 $('drawer-list').querySelectorAll('[data-drawer-store]').forEach(btn=>btn.onclick=()=>{
  const id=btn.dataset.drawerStore;if(!storeDecor(id))return;
  if(selectedDecorId===id)selectedDecorId='';save();renderRoomDecor();refreshDrawer();
 });
 $('drawer-wearables').innerHTML=state.santaHatOwned?
  '<div class="drawer-heading"><b>착용 아이템</b><small>1개</small></div><div class="drawer-item"><div class="hat-mini"><span class="holiday-hat santa"><i class="cap"></i><i class="brim"></i><i class="pom"></i></span></div><div class="drawer-item-info"><b>산타 모자</b><small>'+(state.santaHatEquipped?'착용 중':'보관 중')+'</small></div><button type="button" class="drawer-action" id="santa-hat-toggle">'+(state.santaHatEquipped?'벗기':'착용')+'</button></div>':'';
 if($('santa-hat-toggle'))$('santa-hat-toggle').onclick=()=>{toggleSantaHat();refreshDrawer()};
 refreshDrawerPreview();
}
function refreshDrawerPreview(){
 const preview=$('decor-preview');if(!preview)return;
 preview.dataset.santaHat=state.santaHatOwned&&state.santaHatEquipped?'on':'off';
 const items=placedDecorItems();
 $('preview-decor-layer').innerHTML=items.map(i=>decorToken(i,true)).join('');
 const selected=decorItem(selectedDecorId);
 $('drawer-selection').textContent=selected&&state.roomDecor[selected.id]?selected.emoji+' '+selected.name+' · 끌거나 원하는 위치를 누르세요.':'아래에서 장식을 선택해 배치해 보세요.';
 $('drawer-placed-count').textContent=items.length+'개 배치 중';
}
function pointFromPointer(preview,event,offsetX=0,offsetY=0){
 const r=preview.getBoundingClientRect();return boundedDecorPoint((event.clientX-r.left-offsetX)/r.width*100,(event.clientY-r.top-offsetY)/r.height*100);
}
function attachDrawerMovement(){
 const preview=$('decor-preview');
 preview.addEventListener('pointerdown',e=>{
  if(e.button!==0||decorDrag)return;
  const token=e.target.closest('[data-decor-id]');
  const id=token?.dataset.decorId||selectedDecorId;
  if(!decorOwned(id)||!state.roomDecor[id])return;
  selectedDecorId=id;
  let ox=0,oy=0;
  if(token){const r=token.getBoundingClientRect();ox=e.clientX-(r.left+r.width/2);oy=e.clientY-(r.top+r.height/2)}
  decorDrag={id,pointerId:e.pointerId,ox,oy};preview.setPointerCapture(e.pointerId);e.preventDefault();
  refreshDrawerPreview();
  if(!token){const p=pointFromPointer(preview,e);moveDecor(id,p.x,p.y);updateMovingToken(id)}
 });
 preview.addEventListener('pointermove',e=>{
  if(!decorDrag||decorDrag.pointerId!==e.pointerId)return;
  const p=pointFromPointer(preview,e,decorDrag.ox,decorDrag.oy);
  moveDecor(decorDrag.id,p.x,p.y);updateMovingToken(decorDrag.id);e.preventDefault();
 });
 const finish=e=>{
  if(!decorDrag||decorDrag.pointerId!==e.pointerId)return;
  decorDrag=null;save();renderRoomDecor();refreshDrawer();
  if(preview.hasPointerCapture(e.pointerId))preview.releasePointerCapture(e.pointerId);
 };
 preview.addEventListener('pointerup',finish);preview.addEventListener('pointercancel',finish);preview.addEventListener('lostpointercapture',finish);
 preview.addEventListener('keydown',e=>{
  const id=e.target.closest('[data-decor-id]')?.dataset.decorId,offset={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key];
  if(!id||!offset||!state.roomDecor[id])return;
  e.preventDefault();selectedDecorId=id;const p=state.roomDecor[id];moveDecor(id,p.x+offset[0],p.y+offset[1]);updateMovingToken(id);save();renderRoomDecor();
 });
}
function updateMovingToken(id){
 const token=$('preview-decor-layer')?.querySelector('[data-decor-id="'+id+'"]');
 if(token){token.style.left=state.roomDecor[id].x+'%';token.style.top=state.roomDecor[id].y+'%'}
}
function decorDrawer(preselect=''){
 selectedDecorId=decorOwned(preselect)&&state.roomDecor[preselect]?preselect:'';
 decorDrag=null;
 const awake=$('awake-sprite').getAttribute('src');
 const room=$('room'),phase=room.dataset.phase,holiday=room.dataset.holiday;
 open('도연이의 장식 서랍','구매하거나 보상으로 받은 아이템만 보관돼요.',`<div class="drawer-preview-header"><b>방 꾸미기</b><small id="drawer-placed-count"></small></div><div class="room decor-preview ${state.sleeping?'sleeping':''}" id="decor-preview" data-phase="${phase}" data-holiday="${holiday}" aria-label="장식 위치 편집"><img class="room-bg" src="assets/room.png" alt="도연이 방 미리 보기"><div class="pet ${state.sleeping?'sleep':''}"><img class="awake" src="${awake}" alt=""><img class="asleep" src="assets/doyeon_sleep.png" alt=""><span class="holiday-hat santa"><i class="cap"></i><i class="brim"></i><i class="pom"></i></span><span class="holiday-hat party"><i class="cap"></i><i class="brim"></i><i class="pom"></i></span></div><div id="preview-decor-layer" class="room-decor-layer"></div></div><div class="drawer-instruction" id="drawer-selection"></div><div id="drawer-wearables"></div><div id="drawer-list"></div><div class="drawer-bottom"><button class="secondary" id="drawer-shop">✦ 별 조각 교환소</button><button class="primary" id="drawer-done">완료</button></div>`);
 document.querySelector('.sheet').scrollTop=0;
 refreshDrawer();attachDrawerMovement();
 $('drawer-shop').onclick=shopSheet;$('drawer-done').onclick=close;
}
function initializeDecor(){
 ensureDecorState();$('decor-open').onclick=()=>decorDrawer();renderRoomDecor();
}

