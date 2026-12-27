/* GitHub Pages project-path friendly PWA, no birthday image in the offline cache. */
const SCOPE = new URL(self.registration.scope);
const PREFIX = "doyeon-tamagotchi-" + encodeURIComponent(SCOPE.pathname) + "-";
const CACHE = PREFIX + "v9.1.0";
const FILES = [
  "index.html", "manifest.webmanifest", "daily-content-v9-1.js", "daily-engine-v9-1.js", "room-decor-v9-1.js", "growth-v9-1.js", "journey-v9-1.js", "app-info-v9-7.js", "bgm-v9-3.js", "exit-confirm-v9-1.js", "activity-v9-1.js", "report-v9-1.js", "assets/activity-scenes.png", "story-v9-1.js", "assets/story-scenes-v9-1.png",
  "assets/bgm/season-of-you.mp3", "assets/bgm/us-one-spring-day.mp3",
  "icons/app-192.png", "icons/app-512.png",
  "assets/room.png", "assets/doyeon.png", "assets/doyeon_sleep.png",
  "assets/doyeon_study.png", "assets/doyeon_star.png", "assets/sosowaffle.png"
];
const FILE_SET = new Set(FILES);
const full = path => new URL(path, SCOPE).href;
function validResponse(path, response) {
  if (!response.ok || response.redirected || !response.url || new URL(response.url).origin !== SCOPE.origin) return false;
  const t=(response.headers.get("content-type")||"").toLowerCase();
  if(path==="index.html")return t.includes("text/html");
  if(path.endsWith(".mp3"))return /audio\/|application\/octet-stream/.test(t);
  if(path.endsWith(".js"))return /javascript|ecmascript/.test(t);
  if(path.endsWith(".webmanifest"))return /manifest\+json|application\/json|application\/octet-stream/.test(t);
  return t.startsWith("image/");
}
self.addEventListener("install", event => event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  try{
    await Promise.all(FILES.map(async path=>{
      const response=await fetch(full(path),{credentials:"same-origin",cache:"reload",redirect:"follow"});
      if(!validResponse(path,response))throw new Error("Unable to prepare "+path);
      if(path==="index.html"&&!(await response.clone().text()).includes('name="doyeon-build" content="9.1.0"'))throw new Error("Mixed deployment");
      await cache.put(full(path), response);
    }));
    await self.skipWaiting();
  }catch(error){await caches.delete(CACHE);throw error}
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
})()));
async function cachedRange(request,response) {
  const range=request.headers.get("range");
  if(!range)return response;
  const bytes=await response.arrayBuffer(), size=bytes.byteLength;
  const m=/^bytes=(\d*)-(\d*)$/.exec(range);
  if(!m||(!m[1]&&!m[2]))return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+size}});
  const start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));
  const end=m[1]&&m[2]?Math.min(size-1,Number(m[2])):size-1;
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=size||end<start)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+size}});
  return new Response(bytes.slice(start,end+1),{status:206,headers:{"Content-Type":response.headers.get("Content-Type")||"audio/mpeg","Accept-Ranges":"bytes","Content-Range":"bytes "+start+"-"+end+"/"+size,"Content-Length":String(end-start+1)}});
}
self.addEventListener("fetch",event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=="GET"||url.origin!==SCOPE.origin||!url.pathname.startsWith(SCOPE.pathname))return;
  const relative=url.pathname.slice(SCOPE.pathname.length);
  // The birthday picture is always network-only.
  if(relative==="assets/birthday.png"||relative.startsWith("private-release/")||relative==="service-worker.js"||relative==="version.json")return;
  const isNav=request.mode==="navigate"&&(relative===""||relative==="index.html");
  const path=isNav?"index.html":relative;
  if(!FILE_SET.has(path))return;
  if(isNav){
    event.respondWith((async()=>{
      try{const response=await fetch(request,{cache:"no-store"});if(!response.ok)throw new Error("Navigation unavailable");return response}catch(error){
        const cache=await caches.open(CACHE);return await cache.match(full("index.html"))||Response.error();
      }
    })());
  }else{
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      const cached=await cache.match(full(path));
      if(cached)return path.endsWith(".mp3") ? cachedRange(request,cached) : cached;
      try{const response=await fetch(request,{cache:"no-store"});if(!response.ok)throw new Error("Navigation unavailable");return response}catch(error){return Response.error()}
    })());
  }
});


