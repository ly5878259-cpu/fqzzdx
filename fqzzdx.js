//  â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ•—â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ•—    â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ•—    â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ•—
//  â–ˆâ–ˆâ•”â•â•â•â•â•â–ˆâ–ˆâ•”â•â•â•â•â•   â–ˆâ–ˆâ•”â•â•â–ˆâ–ˆâ•—   â–ˆâ–ˆâ•”â•â•â–ˆâ–ˆâ•—
//  â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ•—  â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ•—     â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ•‘   â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ•”â•
//  â–ˆâ–ˆâ•”â•â•â•  â–ˆâ–ˆâ•”â•â•â•     â–ˆâ–ˆâ•”â•â•â–ˆâ–ˆâ•‘   â–ˆâ–ˆâ•”â•â•â–ˆâ–ˆâ•—
//  â–ˆâ–ˆâ•‘â–ˆâ–ˆâ•—  â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ•—â–ˆâ–ˆâ•—â–ˆâ–ˆâ•‘  â–ˆâ–ˆâ•‘â–ˆâ–ˆâ•—â–ˆâ–ˆâ•‘  â–ˆâ–ˆâ•‘
//  â•â•â•â•â•â•  â•â•â•â•â•â•â•â•â•â•â•â•â•â•  â•â•â•â•â•â•â•â•â•  â•â•â•
// Forcefully Eliminating Advertising Redirects
// by iWoozy_Real - OPEN SOURCE - V2.1
// Discord Server : https://trw.lat/ds
// "Un tabaco no hace que un sapo que vuelva un capo y un revolver no hace que un muchacho se haga un macho" - Canserbero

// ==UserScript==
// @name         F.E.A.R. V2.1
// @namespace    âƒŸâƒâƒŸâƒ  -THE NOTORIUS â±².Ă˜.Z̀£̀£̀£ âœ
// @version      2.1
// @description  Enhanced AdLink bypass
// @author       iWoozy_real
// @license      MIT
// @run-at       document-start
// @match        *://linkvertise.com/*
// @match        *://loot-link.com/*
// @match        *://loot-links.com/*
// @match        *://lootdest.com/*
// @match        *://lootdest.org/*
// @match        *://lootlinks.co/*
// @match        *://lootlinks.com/*
// @match        *://daughablelea.com/*
// @match        *://*.*/s?*
// @match        *://cuty.io/*
// @match        *://www.cuty.io/*
// @match        *://cety.app/*
// @match        *://www.cety.app/*
// @match        *://work.ink/*
// @match        *://lockr.so/*
// @match        *://link-unlock.com/*
// @match        *://rip.linkvertise.lol/bypass?url=*
// @match        *://rip.linkvertise.lol/workink?url=*
// @match        *://*.*.*/*?iwantreferrer=*
// @match        *://trw.lat/?url=*
// @match        *://*.*.*/riplvlol*
// @updateURL    https://raw.githubusercontent.com/ly5878259-cpu/fqzzdx/main/fqzzdx.js
// @downloadURL  https://raw.githubusercontent.com/ly5878259-cpu/fqzzdx/main/fqzzdx.js
// @exclude      *://tria.ge/*
// @exclude      *://*.google.*/*

// @grant        unsafeWindow


// @downloadURL  https://trw.lat/install/userscript/u.user.js
// @updateURL    https://trw.lat/install/userscript/u.user.js
// @homepageURL  https://trw.lat
// @supportURL   https://trw.lat/ds
// ==/UserScript==

const CONFIG = {
  wait: 1, // Normal Waiting time
  site: 'rip.linkvertise.lol/bypass?url=', // In case of domain change, replace rip.linkvertise.lol with sub.host.TLD
  interval: 500, // Check for result interval (In LAG Case up to 1000 / 2000)
  SecureMode: true, // Secure mode to avoid getting detected
  // Client-Side bypasses - Userscript makes requests to the server to get payloads but the requests are made in your client, this bypasses IP-Checks from LootLabs & Work.ink
  LootLabs:true, // LootLabs Client-Side bypass
  WorkInk:true // Work.ink Client-Side bypass
};

if (window.self !== window.top) {
  try {
    window.top.location.href = window.location.href;
  } catch (e) {}
    return;
}

if (CONFIG.WorkInk && location.hostname=="work.ink"){
    (function(){"use strict";if("undefined"==typeof WebSocket)return;const OriginalWebSocket=unsafeWindow.WebSocket;let wsCount=0,requestCount=0,overlayCreated=!1;function createFEAROverlay(){if(overlayCreated)return;overlayCreated=!0;const e=document.createElement("style");e.textContent="@import url('https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@500;600&display=swap');",document.head.appendChild(e);const t=document.createElement("div");t.id="fear-overlay",Object.assign(t.style,{position:"fixed",top:"0",left:"0",width:"100vw",height:"100vh",background:"#000000",color:"#ffffff",fontFamily:'"Roboto Mono", "Courier New", monospace',display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:"999999",textAlign:"center",padding:"40px",boxSizing:"border-box",overflow:"hidden"});const o=document.createElement("h1");o.textContent="F.E.A.R",o.style.fontSize="5em",o.style.margin="0 0 10px 0",o.style.letterSpacing="8px",o.style.color="#0066cc",t.appendChild(o);const n=document.createElement("h2");n.textContent="Forcefully Eliminating Advertising Redirects",n.style.fontSize="1.4em",n.style.margin="0 0 40px 0",n.style.opacity="0.7",n.style.letterSpacing="2px",t.appendChild(n);const r=document.createElement("p");r.innerHTML='\n          This shit takes forever, I know, but doing it manually is gonna take you way longer, you\'ll end up with AIDS (your PC from all the malware and you too lol), and you\'ll install extensions that log every single type of depraved shit you goon to lmao<br><br>\n          Just wait it out, it shouldn\'t take more than 2 or 3 minutes. If it does, report it in our\n          <a href="https://trw.lat/ds" style="color: #00aaff; text-decoration: underline; font-weight: bold; transition: all 0.2s;">discord</a>\n        ',r.style.fontSize="0.85em",r.style.lineHeight="1.6",r.style.maxWidth="800px",r.style.color="#cccccc",r.style.margin="15px 0",r.style.padding="0 10px",r.style.fontFamily="Arial, sans-serif",t.appendChild(r);const s=document.createElement("p");s.innerHTML='Bypassing your work.ink URL client-side to bypass IP-Checks...<br><strong style="font-size:1.3em; color:#ffffff;">TRW-Server requests done : <span id="wkest-count">0/3 (aprox)</span></strong>',s.style.fontSize="1.2em",s.style.lineHeight="1.8",s.style.maxWidth="800px",s.style.color="#cccccc",t.appendChild(s);const i=document.createElement("button");i.textContent="Next",i.id="fear-redirect-btn",Object.assign(i.style,{marginTop:"50px",padding:"16px 48px",fontSize:"1.4em",fontWeight:"600",background:"#0066cc",border:"none",borderRadius:"8px",color:"white",cursor:"pointer",transition:"background 0.3s ease",display:"none"}),i.onmouseover=()=>i.style.background="#0052a3",i.onmouseout=()=>i.style.background="#0066cc",i.onclick=()=>{unsafeWindow.wokeresponse&&unsafeWindow.open(unsafeWindow.wokeresponse,"_blank")},t.appendChild(i),document.body.appendChild(t)}function updateWKestCount(){const e=document.getElementById("wkest-count");e&&(e.textContent=`${requestCount}/3 (aprox)`)}function showRedirectButton(){const e=document.getElementById("fear-redirect-btn");e&&(e.style.display="block")}async function getTurnstileToken(){let e="",t=0;for(;!e&&t<150;){if(t++,"undefined"!=typeof turnstile&&"function"==typeof turnstile.getResponse)try{if(e=turnstile.getResponse(),e&&"string"==typeof e&&e.length>10)return e}catch(e){return"valid_by_error"}await new Promise((e=>setTimeout(e,200)))}return"valid_by_error"}unsafeWindow.wokeresponse=null,unsafeWindow.WebSocket=function(url,protocols){console.log("[F.E.A.R]: F.W.E.D Done");const urlStr=url.toString();let hostname="";try{hostname=new URL(urlStr).hostname}catch(e){hostname=urlStr}if(!hostname.includes("work.ink"))return new OriginalWebSocket(url,protocols);const ws=new OriginalWebSocket(url,protocols),id=++wsCount,originalSend=ws.send;return ws.send=function(e){return originalSend.call(this,e)},ws.addEventListener("message",(async event=>{let rawData=event.data;if("string"==typeof rawData)try{const token=await getTurnstileToken();overlayCreated||(createFEAROverlay(),"valid_by_error"!==token&&await new Promise((e=>setTimeout(e,1e3))));const encodedPayload=encodeURIComponent(rawData),response=await unsafeWindow.fetch(`https://trw.lat/api/clientSides/workink?payl=${encodedPayload}&pal=${encodeURIComponent(location.href)}`,{method:"GET",headers:{Accept:"application/json"}});if(!response.ok)return;requestCount++,updateWKestCount();let payloadsToSend=[rawData];if(response.ok){const e=await response.json();if(e.pyl&&Array.isArray(e.pyl)&&e.pyl.length>0){const t=e.pyl;for(const e of t)if("string"==typeof e&&e.startsWith("USC:setrep")){const t=e.match(/USC:setrep[ao]?\((.+)\)/);t&&t[1]&&(unsafeWindow.wokeresponse=t[1].trim(),showRedirectButton(),ws.close())}payloadsToSend=t}}for(const item of payloadsToSend){if("string"==typeof item){if(item.startsWith("USC:wait(")){const e=item.match(/USC:wait\((\d+)\)/);if(e){const t=parseInt(e[1],10);await new Promise((e=>setTimeout(e,1e3*t)));continue}}if(item.startsWith("USC:eval(")){const match=item.match(/USC:eval\((.+)\)/);if(match){const encodedCode=match[1];try{const decodedCode=decodeURIComponent(encodedCode);console.log(decodedCode),eval(decodedCode)}catch(e){console.error("Error en USC:eval:",e)}continue}}}const toSend="string"==typeof item?item:JSON.stringify(item);originalSend.call(ws,toSend)}}catch(e){console.error("[F.E.A.R] Error:",e),originalSend.call(ws,rawData)}})),ws},console.log("[F.E.A.R]: Started...");try{Object.setPrototypeOf(unsafeWindow.WebSocket,OriginalWebSocket),Object.assign(unsafeWindow.WebSocket,OriginalWebSocket)}catch(e){}})();
    return
}

if (CONFIG.LootLabs && location.href.includes("/s?")){
    if (!false) {
      !function(){"use strict";const e=unsafeWindow.fetch;unsafeWindow.fetch=async function(t,n={}){if("string"!=typeof t&&!(t instanceof Request))return e(t,n);const o=t instanceof Request?t.url:t;if("POST"!==(n.method||(t instanceof Request?t.method:"GET")).toUpperCase()||!o.endsWith("/tc"))return e(t,n);let s=n.body||(t instanceof Request?await t.clone().text():null);if(!s)return e(t,n);let i,c=!1;try{const e=JSON.parse(s);e&&"object"==typeof e&&("max_tasks"in e&&(e.max_tasks=1,c=!0),i=JSON.stringify(e))}catch(e){}if(c){const s={...n,body:i,headers:{...n.headers,"Content-Type":"application/json"}};return e(t instanceof Request?t:o,s)}return e(t,n)},console.log("[Charlie Hook] fetch hookeado - max_tasks=0 for /tc POSTs")}();let overlayCreated=!1,requestCount=0,zIndexInterval=null;function createFEAROverlay(){if(overlayCreated)return;overlayCreated=!0;const e=document.createElement("style");e.textContent="@import url('https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@500;600&display=swap');",document.head.appendChild(e);const t=document.createElement("div");t.id="fear-overlay",Object.assign(t.style,{position:"fixed",top:"0",left:"0",width:"100vw",height:"100vh",background:"#000000",color:"#ffffff",fontFamily:'"Roboto Mono", "Courier New", monospace',display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:"2147483647",textAlign:"center",padding:"40px",boxSizing:"border-box",overflow:"hidden",pointerEvents:"none"});const n=document.createElement("h1");n.textContent="F.E.A.R",n.style.fontSize="5em",n.style.margin="0 0 10px 0",n.style.letterSpacing="8px",n.style.color="#0066cc",t.appendChild(n);const o=document.createElement("h2");o.textContent="Forcefully Eliminating Advertising Redirects",o.style.fontSize="1.4em",o.style.margin="0 0 40px 0",o.style.opacity="0.7",o.style.letterSpacing="2px",t.appendChild(o);const s=document.createElement("p");s.innerHTML='Bypassing your loot-links URL client-side to bypass IP-Checks...<br><strong style="font-size:1.3em; color:#ffffff;">TRW-Server requests done : <span id="wkest-count">0/6</span></strong>',s.style.fontSize="1.2em",s.style.lineHeight="1.8",s.style.maxWidth="800px",s.style.color="#cccccc",t.appendChild(s);const i=document.createElement("button");i.textContent="Next",i.id="fear-redirect-btn",Object.assign(i.style,{marginTop:"50px",padding:"16px 48px",fontSize:"1.4em",fontWeight:"600",background:"#0066cc",border:"none",borderRadius:"8px",color:"white",cursor:"pointer",transition:"background 0.3s ease",display:"none",pointerEvents:"auto"}),i.onmouseover=()=>i.style.background="#0052a3",i.onmouseout=()=>i.style.background="#0066cc",i.onclick=()=>{unsafeWindow.wokeresponse&&unsafeWindow.open(unsafeWindow.wokeresponse)},t.appendChild(i),document.body.appendChild(t),zIndexInterval=setInterval((()=>{t.style.zIndex="2147483647"}),500)}function updateWKestCount(){const e=document.getElementById("wkest-count");e&&(e.textContent=`${requestCount}/6`)}function showRedirectButton(e){unsafeWindow.wokeresponse=e;const t=document.getElementById("fear-redirect-btn");t&&(t.style.display="block")}console.log("[F.E.A.R]: Started!");const originalFetch=unsafeWindow.fetch;unsafeWindow.fetch=async function(...e){const[t]=e;if(("string"==typeof t?t:t.url).includes("/tc"))try{const t=await originalFetch(...e),n=await t.clone().json();if(console.log("[F.E.A.R]: Intercepted TC!"),setTimeout((()=>{createFEAROverlay()}),1500),Array.isArray(n)&&n.length>0){let{urid:e,task_id:t,action_pixel_url:o,session_id:s}=n[0];1===n.length?(e=n[0].urid,t=n[0].task_id):(e=n.map((e=>e.urid)).join(","),t=n.map((e=>e.task_id)).join(","));const i=parseInt(e.slice(-5))%3;console.log("[F.E.A.R]: Started WS...");const c="undefined"!=typeof INCENTIVE_SERVER_DOMAIN?INCENTIVE_SERVER_DOMAIN:"onsultingco.com",a="undefined"!=typeof INCENTIVE_SYNCER_DOMAIN?INCENTIVE_SYNCER_DOMAIN:"nismscoldnesfspu.org",r="undefined"!=typeof KEY?KEY:unsafeWindow.conf_rew.key,l="undefined"!=typeof TID?TID:unsafeWindow.conf_rew.cd,d=location.href.includes("loot")?"1":"0",u=new WebSocket(`wss://${i}.${c}/c?uid=${e}&cat=${t}&key=${r}&session_id=${s}&is_loot=${d}&tid=${l}`);u.onopen=()=>{setInterval((()=>{u.send("PG0"),console.log("[F.E.A.R]: PG0"),fetch("https://trw.lat/api/status?op=llbs"),requestCount++,updateWKestCount()}),1e4)},u.onmessage=async e=>{if(console.log("[F.E.A.R]: MEOB",e.data),e.data.startsWith("r:")){const t=e.data.replace("r:","").trim().replace(/[^ -~]/g,""),n=await fetch(`https://trw.lat/api/clientSides/lootlabs?payl=${encodeURIComponent(t)}&pal=${encodeURIComponent(location.href)}`);showRedirectButton((await n.json()).pyl),u.close()}},navigator.sendBeacon(`https://${i}.${c}/st?uid=${e}&cat=${t}`),fetch(o),fetch(`https://${a}/td?ac=auto_complete&urid=${e}&cat=${t}&tid=${l}`)}return t}catch(t){return console.error("Bypass error:",t),originalFetch(...e)}return originalFetch(...e)};
    }
    return
}

(function () {
  'use strict';

  if (location.href.startsWith('https://rip.linkvertise.lol/workink?url=')) {
    unsafeWindow.TRW_Running = true;
    return;
  }

  if (CONFIG.SecureMode) {
    CONFIG.wait = 10;
  }

  async function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function isBot() {
    const t = document.title;
    return t.includes('Just a moment') || t.includes('Just a second')
  }

  async function findHref() {
    const start = Date.now();
    while (Date.now() - start < 6000000000000) {
      await sleep(CONFIG.interval + Math.random() * 100);
      try {
        const titleEl = document.querySelector('#bypass-title');
        if (titleEl?.textContent === 'BYPASS DONE' && unsafeWindow.o1success) {
          return unsafeWindow.o1result;
        } else if (titleEl?.textContent === 'BYPASS FAILED!') {
          return false;
        }
      } catch (err) {}
    }
    return false;
  }

  function generateRandomPath() {
    return '/' + ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, c =>
      (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)
    );
  }

  function handleReferrerRedirect(ref) {
    const dest = atob(ref);

    history.replaceState(null, null, generateRandomPath());
    setInterval(() => history.replaceState(null, null, generateRandomPath()), 1000 + Math.random() * 500);

    document.documentElement.innerHTML = `<!DOCTYPE html><html><head><title>RIP.LINKVERTISE.LOL</title>` +
      `<style>body{font-family:Arial,sans-serif;background:#1a1a1a;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;margin:0;color:#e0e0e0}h2{font-size:2.5em;margin-bottom:10px}p{font-size:1.2em;text-align:center;margin:5px 0}button{font-size:1.5em;padding:15px 30px;background:#333;color:#e0e0e0;border:none;border-radius:8px;cursor:pointer;transition:transform .2s,background .2s}button:hover{transform:scale(1.05);background:#4a4a4a}button:disabled{background:#555;color:#999;cursor:not-allowed}#countdown{font-size:1.3em;margin-bottom:10px}</style>` +
      `</head><body><h2>F.E.A.R - Forcefully Eliminating Advertising Redirects</h2><p>Click the button below to proceed.</p>` +
      `<div id="countdown"></div><button id="nextBtn">Next</button></body></html>`;

    setTimeout(() => {
      const countdownEl = document.getElementById('countdown');
      const btn = document.getElementById('nextBtn');

      btn.addEventListener('click', () => {
        if (!btn.disabled && dest) {
          window.location.href = dest;
        }
      });

      function hasHash(url) {
        try {
          return url.includes('hash=');
        } catch {
          return false;
        }
      }

      if (hasHash(dest)) {
        countdownEl.style.color = 'red';
        countdownEl.style.fontWeight = 'bold';
        let time = 8;
        countdownEl.textContent = `YOU HAVE EXACTLY ${time} SECONDS TO CLICK THE BUTTON BEFORE YOUR HASH EXPIRES`;
        const interval = setInterval(() => {
          time--;
          if (time > 0) {
            countdownEl.textContent = `YOU HAVE EXACTLY ${time} SECONDS TO CLICK THE BUTTON BEFORE YOUR HASH EXPIRES`;
          } else {
            countdownEl.textContent = `WELL DONE, NOW THE HASH IS INVALID AND IF YOU CLICK YOU WILL BE DETECTED, STARTING BYPASS AGAIN...`;
            countdownEl.style.color = '';
            countdownEl.style.fontWeight = '';
            btn.disabled = true;
            clearInterval(interval);
            setTimeout(() => {
              location.replace(location.href.split('?')[0]);
            }, 3500);
          }
        }, 1000);
      } else {
        countdownEl.style.display = 'none';
      }
    }, 100);
  }

  async function handleRipBypass() {
    if (location.hostname === 'rip.linkvertise.lol' && location.pathname === '/bypass') {
      const success = await findHref();
      if (success) {
        const p = new URLSearchParams(window.location.search);
        const redirect = p.get('url');
        const host = new URL(redirect).hostname;
        await sleep(2000 + Math.random() * 1000);
        const bypassUrl = `https://${host}/cdn-cgi/rum?iwantreferrer=${btoa(success)}`;
        window.location.href = bypassUrl;
      }
      return true;
    }
    return false;
  }

  async function handleTrwRedirect() {
    if (location.href.includes('https://trw.lat/?url=')) {
      await sleep(1500);
      const info = document.getElementById('information');
      if (info) info.click();

      let timeLeft = CONFIG.wait;
      const h1 = document.querySelector("html body div.centered h1");
      if (h1) {
        h1.textContent = `Redirecting in ${timeLeft}s...`;
        const countdown = setInterval(() => {
          timeLeft--;
          if (timeLeft <= 0) {
            clearInterval(countdown);
            h1.textContent = 'Redirecting now...';
          } else {
            h1.textContent = `Redirecting in ${timeLeft}s...`;
          }
        }, 1000);
      }

      await sleep(CONFIG.wait * 1000);
      const u = new URLSearchParams(location.search).get('url');
      window.location.href = `https://${CONFIG.site}${encodeURIComponent(atob(u))}`;
      return true;
    }
    return false;
  }

  function createCopyOverlay(text) {
    const overlay = document.createElement('div');
    overlay.id = 'copy-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);display:flex;align-items:center;justify-content:center;z-index:2147483647;';
    const panel = document.createElement('div');
    panel.style.cssText = 'background:#1a1a1a;color:#e0e0e0;padding:20px;border-radius:10px;text-align:center;max-width:80%;font-family:sans-serif;';
    panel.innerHTML = `<p style="margin:0 0 10px;">Copy this:</p><p style="margin:0 0 15px;word-break:break-all;background:#333;padding:10px;border-radius:5px;">${text}</p><button id="copy-btn" style="padding:10px 20px;background:#2ea44f;color:white;border:none;border-radius:5px;cursor:pointer;font-weight:bold;">Copy</button><button id="close-btn" style="padding:10px 20px;background:#2d3a57;color:#e0e0e0;border:none;border-radius:5px;cursor:pointer;font-weight:bold;margin-left:10px;">Close</button>`;
    overlay.appendChild(panel);
    document.body.appendChild(overlay);

    const copyBtn = document.getElementById('copy-btn');
    const closeBtn = document.getElementById('close-btn');

    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(text).then(() => {
        copyBtn.textContent = 'Copied!';
        copyBtn.style.background = '#4a4a4a';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
          copyBtn.style.background = '#2ea44f';
        }, 2000);
      });
    });

    closeBtn.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') overlay.remove(); }, { once: true });
  }

  async function handleDefaultBypass(originalHref) {
    const bypassUrl = `https://trw.lat/?url=${btoa(originalHref)}`;
    window.location.assign(bypassUrl);
  }

  async function main() {
    const p = new URLSearchParams(window.location.search);
    const ref = p.get('iwantreferrer');

    if (ref) {
      handleReferrerRedirect(ref);
      return;
    }

    if (isBot()) {
      return;
    }

    const originalHref = location.href;

    if (await handleTrwRedirect()) return;
    if (await handleRipBypass()) return;
    if (!confirm('F.E.A.R - Do you want to bypass this link?')) {
      return;
    }
    handleDefaultBypass(originalHref);
  }

  (async () => {
    try {
      await main();
    } catch (e) {
      console.log(e)
    }
  })();
})();