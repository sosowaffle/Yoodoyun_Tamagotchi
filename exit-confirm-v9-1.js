/* Single history guard for the installed PWA and browser back navigation. */
(function(){
  'use strict';
  const STATE_KEY='doyeonExitGuardV1';
  let leaving=false,hiddenAfterExit=false,waitingForBase=false;
  const modal=()=>document.getElementById('modal');
  const current=()=>history.state&&history.state[STATE_KEY];
  function withMarker(kind,previous){
    return Object.assign({},history.state||{}, {[STATE_KEY]:{kind,previous}});
  }
  function previousEntryExists(){
    try{if(window.navigation&&typeof window.navigation.canGoBack==='boolean')return window.navigation.canGoBack;}catch{}
    return history.length>1;
  }
  function arm(){
    if(leaving)return;
    const marker=current();
    if(marker&&marker.kind==='guard')return;
    try{
      const previous=marker&&marker.kind==='base'?marker.previous:previousEntryExists();
      history.replaceState(withMarker('base',previous),'');
      history.pushState(withMarker('guard',previous),'');
    }catch(error){console.warn('Back confirmation could not be initialized',error);}
  }
  function saveProgress(){
    try{if(typeof tick==='function')tick();if(typeof save==='function')save();}catch(error){console.warn('Could not save before exit',error);}
  }
  function atRootFallback(){
    waitingForBase=false;
    // Browsers may forbid closing their own tab; installed web apps can
    // still use the native Back action once the guard has been removed.
    const installed=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
    if(installed)try{window.close();}catch{}
    if(typeof toast==='function')toast('기록을 저장했어요. 닫히지 않으면 뒤로 가기를 한 번 더 눌러 주세요.');
  }
  function confirmExit(){
    saveProgress();close();
    if(window.DoyeonBgm&&typeof window.DoyeonBgm.stop==='function')window.DoyeonBgm.stop();
    leaving=true;hiddenAfterExit=false;
    const marker=current();
    if(marker&&marker.kind==='guard'){
      waitingForBase=true;
      history.back();
      setTimeout(()=>{if(leaving&&waitingForBase)atRootFallback();},1000);
    }else if(marker&&marker.previous){
      history.back();
    }else atRootFallback();
  }
  function showExit(){
    open('앱을 종료할까요?','도연이는 여기서 기다리고 있을게요.',
      '<p class="exit-copy">지금까지의 성장 기록과 아이템은 저장돼요.</p><div class="exit-actions"><button type="button" class="secondary" id="exit-cancel">계속 돌보기</button><button type="button" class="primary" id="exit-confirm">종료하기</button></div>');
    const cancel=document.getElementById('exit-cancel');
    cancel.onclick=close;document.getElementById('exit-confirm').onclick=confirmExit;cancel.focus();
  }
  window.addEventListener('popstate',()=>{
    const marker=current();
    if(leaving){
      if(waitingForBase&&marker&&marker.kind==='base'){
        waitingForBase=false;
        if(marker.previous)history.back();else atRootFallback();
      }
      return;
    }
    if(!marker||marker.kind!=='base')return;
    arm();
    if(!modal().hidden){close();return;}
    showExit();
  });
  function resume(){
    if(!leaving)return;
    leaving=false;waitingForBase=false;hiddenAfterExit=false;arm();
  }
  document.addEventListener('pointerdown',()=>{if(leaving&&!waitingForBase)resume();},{capture:true,passive:true});
  window.addEventListener('pageshow',event=>{if(event.persisted){if(leaving)resume();else arm();}});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){saveProgress();if(leaving)hiddenAfterExit=true;}
    else if(leaving&&hiddenAfterExit)resume();
  });
  arm();
})();

