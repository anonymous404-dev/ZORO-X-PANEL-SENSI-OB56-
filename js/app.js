const AURORA_CHANNEL='https://whatsapp.com/channel/0029Vb9C3YN5vKAEvtoKsC2r';
const AURORA_UNLOCK_KEY='aurora_ob56_channel_gate_v2';
const AURORA_MUSIC_KEY='aurora_theme_enabled_v1';
const AURORA_ASSET_PREFIX=location.pathname.includes('/admin/')?'../':'';
function auroraGate(){
 if(localStorage.getItem(AURORA_UNLOCK_KEY)==='1') return false;
 document.body.innerHTML=`<main class="gate-screen">
 <section class="gate-card channel-gate-card">
  <div class="gate-brand"><img class="brand-logo-large" src="assets/zoro-x-panel-logo.png" alt="ZORO X PANEL logo"><span class="brand-name">ZORO X PANEL</span><small>FREE FIRE SENSITIVITY TOOLKIT</small></div>
  <div class="gate-step">CHANNEL ACCESS REQUIRED</div>
  <h1>JOIN THE CHANNEL<br><em>UNLOCK YOUR SENSI</em></h1>
  <p class="gate-copy">To access the sensitivity tools, tap the button below to open our WhatsApp channel. Join or follow the channel, then return to this website and tap <b>“I’VE JOINED — ACCESS SENSI”</b>.</p>
  <div class="channel-notice">NOTICE <span>Click “JOIN WHATSAPP CHANNEL”, join/follow the channel, then come back here to access your sensi.</span></div>
  <div class="channel-step">
   <a class="btn channel-btn" id="channelOpen" href="${AURORA_CHANNEL}" target="_blank" rel="noopener">JOIN WHATSAPP CHANNEL ↗</a>
   <button class="btn continue-btn" id="channelContinue" disabled>I’VE JOINED — ACCESS SENSI</button>
   <small id="channelHint">The site cannot verify channel membership. Access continues when you return and press the button.</small>
  </div>
  <audio id="gateTheme" src="assets/winterland-theme.mp3" loop autoplay preload="auto"></audio>
  <div class="gate-credit">ZORO X PANEL <b>· PLAYER COMMUNITY</b></div>
 </section></main>`;
 let opened=false;
 const gateAudio=document.getElementById('gateTheme');
 const playGateMusic=async()=>{try{await gateAudio.play();return true;}catch(e){return false;}};
 // Attempt autoplay immediately. Browser policy may require the first tap/keypress.
 playGateMusic();
 const gesture=()=>{if(gateAudio.paused)playGateMusic();};
 document.addEventListener('pointerdown',gesture,{once:true});
 document.addEventListener('keydown',gesture,{once:true});
 document.getElementById('channelOpen').addEventListener('click',()=>{
   opened=true;
   const b=document.getElementById('channelContinue');
   b.disabled=false;
   document.getElementById('channelHint').textContent='Channel link opened. Return here and tap “I’VE JOINED — ACCESS SENSI” to continue.';
   if(gateAudio.paused)playGateMusic();
 });
 document.getElementById('channelContinue').addEventListener('click',()=>{
   if(opened){localStorage.setItem(AURORA_UNLOCK_KEY,'1');location.reload();}
 });
 return true;
}
const AURORA_GATED=auroraGate();
const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
const pages=[['Home','index.html'],['Generate','generator.html'],['Devices','devices.html'],['Compare','compare.html'],['HUD Gallery','hud-builder.html'],['DPI Tool','dpi-calculator.html'],['Crosshair Tips','crosshair-guide.html'],['Saved Profiles','profiles.html']];
function shell(title,body){
 if(AURORA_GATED)return;
 document.title=title+' | ZORO X PANEL';
 document.body.innerHTML=`<header class="top"><div class="wrap nav"><a class="brand" href="index.html"><img class="brand-logo" src="assets/zoro-x-panel-logo.png" alt="ZORO X PANEL logo"><span class="brand-name">ZORO <b>X PANEL</b></span></a><button class="menu" id="menu" aria-expanded="false">MENU</button><audio id="siteTheme" src="assets/theme-song.mp3" loop autoplay preload="auto"></audio><nav class="links" id="links">${pages.map(([n,u])=>`<a href="${u}" class="${location.pathname.endsWith(u)?'active':''}">${n}</a>`).join('')}</nav></div></header><main class="wrap">${body}</main><footer class="footer"><div class="wrap">ZORO X PANEL · Community-made settings guide. Not affiliated with Garena. Recommendations are starting points, not guaranteed results.</div></footer>`;
 $('#menu').onclick=()=>{const open=$('#links').classList.toggle('open');$('#menu').setAttribute('aria-expanded',String(open));};
 const audio=$('#siteTheme');
 if(audio){
   const start=async()=>{try{await audio.play();}catch(e){/* Browser autoplay policy may require a user gesture. */}};
   start();
   const firstGesture=()=>{if(audio.paused)start();};
   document.addEventListener('pointerdown',firstGesture,{once:true});
   document.addEventListener('keydown',firstGesture,{once:true});
 }
}
async function loadData(){
 const get=async path=>{const response=await fetch(path);if(!response.ok)throw new Error(`Unable to load ${path} (${response.status})`);return response;};
 const [d,r,c]=await Promise.all([get('data/devices.json').then(x=>x.json()),get('data/refresh-rates.json').then(x=>x.json()),get('data/sensitivity-profiles.csv').then(x=>x.text())]);
 return {devices:d,refresh:r,profiles:parseCSV(c)};
}
function parseCSV(s){
 const rows=[];let row=[],cell='',quoted=false;
 for(let i=0;i<s.length;i++){const ch=s[i];if(ch==='"'){if(quoted&&s[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}else if(ch===','&&!quoted){row.push(cell);cell='';}else if((ch==='\n'||ch==='\r')&&!quoted){if(ch==='\r'&&s[i+1]==='\n')i++;row.push(cell);if(row.some(v=>v!==''))rows.push(row);row=[];cell='';}else cell+=ch;}
 if(cell.length||row.length){row.push(cell);rows.push(row);}const keys=rows.shift()||[];
 return rows.map(vals=>Object.fromEntries(keys.map((k,i)=>[k,vals[i]===''||vals[i]===undefined?vals[i]:Number.isNaN(Number(vals[i]))?vals[i]:Number(vals[i])])));
}
function allDevices(data){return data.devices.brands.flatMap(b=>b.models.map(m=>({...m,brand:b.brand})));}
function deviceOptions(devices){return devices.map(d=>`<option value="${d.id}">${d.brand} ${d.model}</option>`).join('')}
function safeCopy(text){if(navigator.clipboard)navigator.clipboard.writeText(text).then(()=>alert('Copied!'));else alert(text)}
