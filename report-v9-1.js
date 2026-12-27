/* User-controlled reporting: never uploads personal records or attachments automatically. */
let reportPhoto=null,reportURL='',recentError='';
window.addEventListener('error',e=>{if(e.error)recentError=(e.error.name||'Error')+' · line '+(e.lineno||'?')});
window.addEventListener('unhandledrejection',()=>{recentError='Unhandled promise rejection'});
function diagnostics(){return ['앱 버전: '+APP_VERSION,'레벨: '+levels(),'누적 XP: '+state.bond,'다음 레벨: '+(levels()+1),'시간: '+new Date().toISOString(),'브라우저: '+navigator.userAgent.slice(0,180),'최근 오류: '+(recentError||'감지되지 않음')].join('\n')}
function reportSheet(){
 if(reportURL)URL.revokeObjectURL(reportURL);reportURL='';reportPhoto=null;
 open('버그 신고','문제 상황과 화면을 함께 전달해 주세요.',`<label for="report-desc">문제 상황 / 재현 방법</label><textarea class="report-text" id="report-desc" maxlength="1000" placeholder="어떤 버튼을 누른 뒤 어떤 문제가 발생했나요?"></textarea><label for="report-file">스크린샷 (선택)</label><input class="report-file" type="file" id="report-file" accept="image/*"><img id="report-preview" class="report-preview" hidden alt="첨부 사진 미리 보기"><button id="report-photo" class="secondary" hidden>첨부 사진 저장 / 공유</button><details><summary>함께 전달할 진단 정보</summary><pre class="report-diag" id="report-diag"></pre></details><p class="report-note">보고서는 GitHub 이슈에 작성됩니다. GitHub 로그인 필요 · 공개 이슈이므로 개인 정보가 담긴 사진은 첨부하지 마세요. 사진은 저장한 뒤 이슈 작성 화면에서 직접 추가할 수 있어요. 전송은 작성 화면에서 완료해야 합니다. 일기나 저장 데이터 전체는 전송하지 않아요.</p><button class="primary" id="report-submit">GitHub 신고 작성 열기</button><button class="secondary" id="report-copy">신고 내용 복사</button>`);
 $('report-diag').textContent=diagnostics();
 $('report-file').onchange=()=>{const f=$('report-file').files[0];if(reportURL)URL.revokeObjectURL(reportURL);reportURL='';reportPhoto=null;$('report-preview').hidden=true;$('report-photo').hidden=true;if(!f)return;if(!f.type.startsWith('image/')||f.size>8*1024*1024){toast('8MB 이하 이미지 파일을 선택해 주세요.');$('report-file').value='';return}reportPhoto=f;reportURL=URL.createObjectURL(f);$('report-preview').src=reportURL;$('report-preview').hidden=false;$('report-photo').hidden=false};
 $('report-photo').onclick=async()=>{if(!reportPhoto)return;try{if(navigator.canShare?.({files:[reportPhoto]})){await navigator.share({files:[reportPhoto],title:'도연이 버그 신고 사진'});return}}catch{}const a=document.createElement('a');a.href=reportURL;a.download=reportPhoto.name||'doyeon-bug.png';a.click()};
 const body=()=>('## 문제 상황\n'+$('report-desc').value.trim()+'\n\n## 진단 정보\n'+diagnostics()+(reportPhoto?'\n\n## 스크린샷\n(사진을 이곳에 직접 첨부해 주세요.)':''));
 $('report-submit').onclick=()=>{if(!$('report-desc').value.trim()){toast('문제 상황을 먼저 적어 주세요.');return}const url=new URL('https://github.com/sosowaffle/Yoodoyun_Tamagotchi/issues/new');url.searchParams.set('title','[버그] '+$('report-desc').value.trim().slice(0,60));url.searchParams.set('body',body());window.open(url.href,'_blank','noopener,noreferrer')};
 $('report-copy').onclick=async()=>{try{await navigator.clipboard.writeText(body());toast('신고 내용을 복사했어요.')}catch{const a=document.createElement('a');const u=URL.createObjectURL(new Blob([body()],{type:'text/plain;charset=utf-8'}));a.href=u;a.download='doyeon-bug-report.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}};
}
async function repairApp(){
 if(!navigator.onLine){toast('인터넷 연결 후 다시 시도해 주세요.');return}
 if(!confirm('육성 기록은 그대로 유지하고 앱 파일만 다시 불러올까요?'))return;
 tick();save();try{if('serviceWorker' in navigator){const reg=await navigator.serviceWorker.getRegistration(document.baseURI);if(reg){await reg.unregister();const prefix='doyeon-tamagotchi-'+encodeURIComponent(new URL(reg.scope).pathname)+'-';for(const k of await caches.keys())if(k.startsWith(prefix))await caches.delete(k)}}}catch{}
 const url=new URL(location.href);url.searchParams.set('repair',Date.now());location.replace(url.href)
}
function initializeReport(){$('report-open').onclick=reportSheet}
