/* Doyeon BGM: one tap toggles playback; hold 600ms to choose a track. */
(function () {
  'use strict';
  const TRACKS = [
    {id:'season',title:'너라는 계절',english:'Season of You',src:'assets/bgm/season-of-you.mp3'},
    {id:'spring',title:'어느 봄날의 우리',english:'Us, One Spring Day',src:'assets/bgm/us-one-spring-day.mp3'}
  ];
  const KEY = 'doyeon-bgm-track-v1';
  const HOLD_MS = 600;
  let selected = TRACKS[0];
  try { selected = TRACKS.find(t => t.id === localStorage.getItem(KEY)) || selected; } catch {}
  let audio, button, enabled = false, generation = 0, holdTimer = null, activePointer = null, ignoredClick = false, held=false, cancelled=false, started=0, startX=0, startY=0;
  function notify(message) { if(typeof toast === 'function') toast(message); }
  function refresh() {
    if(!button)return;
    button.classList.toggle('tool-on',enabled);
    button.textContent = enabled ? '♫' : '♪';
    button.setAttribute('aria-pressed',String(enabled));
    button.setAttribute('aria-label',enabled?'BGM 끄기':'BGM 켜기');
    button.title=(enabled?'BGM ON':'BGM OFF')+' · '+selected.title+' · 길게 눌러 곡 선택';
  }
  function pick(id) {
    const track=TRACKS.find(t=>t.id===id); if(!track)return false;
    if(track.id!==selected.id){ generation++; audio.pause(); selected=track; audio.src=track.src; }
    try{localStorage.setItem(KEY,selected.id)}catch{}
    refresh();return true;
  }
  async function play(showMessage=true) {
    const attempt=++generation;
    if(!audio.getAttribute('src'))audio.src=selected.src;
    enabled=true;refresh();
    try {
      await audio.play();
      if(attempt!==generation)return;
      if(showMessage)notify(selected.title+' · BGM ON');
    } catch(error) {
      if(attempt!==generation)return;
      enabled=false;refresh();
      notify('배경 음악을 재생하지 못했어요. 연결을 확인하고 다시 눌러 주세요.');
    }
  }
  function pause(showMessage=true){
    generation++;enabled=false;audio.pause();refresh();
    if(showMessage)notify('BGM OFF');
  }
  function toggle(){ if(enabled)pause();else play(); }
  function showMenu(){
    const rows=TRACKS.map(t=>'<button type="button" class="bgm-track'+(t.id===selected.id?' selected':'')+'" data-bgm-track="'+t.id+'" aria-pressed="'+(t.id===selected.id)+'"><span class="bgm-note" aria-hidden="true">♫</span><span class="bgm-track-text"><b>'+t.title+'</b><small>'+t.english+'</small></span><span class="bgm-track-check" aria-hidden="true">'+(t.id===selected.id?'✓':'')+'</span></button>').join('');
    open('배경 음악 선택','도연이와 함께 들을 음악을 골라 주세요.', '<div class="bgm-list">'+rows+'</div><p class="muted">선택한 곡은 반복 재생돼요. 음표 버튼을 짧게 누르면 켜거나 끌 수 있어요.</p><button class="primary" id="bgm-menu-close">닫기</button>');
    document.querySelectorAll('[data-bgm-track]').forEach(el=>{el.onclick=()=>{if(pick(el.dataset.bgmTrack)){close();play();}}});
    document.getElementById('bgm-menu-close').onclick=close;
  }
  function clearHold(){if(holdTimer!==null){clearTimeout(holdTimer);holdTimer=null;}}
  function finishPointer(ev){
    if(activePointer===null||ev.pointerId!==activePointer)return;
    const openAfterRelease=!cancelled&&(held||performance.now()-started>=HOLD_MS)&&ev.type==='pointerup';
    clearHold();activePointer=null;
    if(openAfterRelease){ignoredClick=true;setTimeout(showMenu,0);}
  }
  function init(){
    button=document.getElementById('sound'); if(!button)return;
    audio=new Audio();
    audio.preload='none'; audio.loop=true; audio.volume=.45; audio.setAttribute('playsinline','');
    audio.addEventListener('error',()=>{if(enabled){pause(false);notify('배경 음악 파일을 불러올 수 없어요. 연결을 확인해 주세요.')}});
    button.addEventListener('pointerdown',ev=>{
      if(!ev.isPrimary||ev.button!==0)return;
      clearHold();ignoredClick=false;held=false;cancelled=false;started=performance.now();activePointer=ev.pointerId;startX=ev.clientX;startY=ev.clientY;
      try{button.setPointerCapture(ev.pointerId)}catch{}
      holdTimer=setTimeout(()=>{holdTimer=null;held=true;ignoredClick=true;},HOLD_MS);
    });
    button.addEventListener('pointermove',ev=>{
      if(ev.pointerId===activePointer&&Math.hypot(ev.clientX-startX,ev.clientY-startY)>12){clearHold();cancelled=true;ignoredClick=true;}
    });
    button.addEventListener('pointerup',finishPointer);
    button.addEventListener('pointercancel',ev=>{cancelled=true;ignoredClick=true;finishPointer(ev);});
    button.addEventListener('lostpointercapture',finishPointer);
    window.addEventListener('blur',()=>{clearHold();activePointer=null;});
    button.addEventListener('click',ev=>{
      if(ignoredClick){ignoredClick=false;ev.preventDefault();ev.stopImmediatePropagation();return;}
      ignoredClick=false;toggle();
    });
    button.addEventListener('contextmenu',ev=>{ev.preventDefault();});
    button.addEventListener('keydown',ev=>{if(ev.key==='ArrowDown'||(ev.key==='Enter'&&ev.shiftKey)){ev.preventDefault();showMenu();}else if(ev.key==='Enter'||ev.key===' '){ignoredClick=false;}});
    refresh();
  }
  window.DoyeonBgm={showMenu,stop:()=>pause(false)};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

