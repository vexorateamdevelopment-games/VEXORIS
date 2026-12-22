(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var C=$('cv'),X=C.getContext('2d'),FR=$('frame'),BODY=document.body;
var W=960,H=540,G=440,Z=4/3,R=Math.PI/180;            // world 960x540 shown on a 1280x720 stage
var K={},E={},BG=document.createElement('canvas');
var SC=0,perfCap=2,fa=0,fn=0,FG,VG,AC=null,muted=false;
var MH=300,SGT=5,waiting=false,mode='title',ph='',pc=0,T=0,ts=1,hs=0,shake=0,flash=0,P,Q,wins=[0,0],rd=1,tm=60,win=0,tu=0,lock=0;
var waves=[],ROT=false,CS=1,parts=[],nums=[],embers=[],rings=[],last=performance.now();
var paused=false,rotBlock=false,rotSkip=false,dif=1,hintT=0;
var cam={x:480,y:270,z:1},combo=0,comboT=0,stat={hits:0,dmg:0,max:0,par:0,dod:0},gv=[100,100],gd=[0,0];

/* ---------- save data (safe if storage is blocked) ---------- */
var STORE='inferno_duel_mark4',UKEY='velocity_users',SKEY='velocity_session';
function getJ(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
var CK='vexoris_consent',PK='vexoris_prefs',CONS=getJ(CK),SAVEOK=!!(CONS&&CONS.s===1);
function wr(k,v){if(!SAVEOK&&k!==CK)return false;try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function clean(d){var f={best:[0,0,0,0],cur:[0,0,0,0],pro:{xp:0,m:0,w:0,h:0,c:0,d:0,skin:0,chr:0,swd:0,thm:0,trl:0}},k;if(!d)return f;
  ['best','cur'].forEach(function(n){if(d[n]&&d[n].length==4)f[n]=d[n].map(function(x){return +x||0})});
  if(d.pro)for(k in f.pro)f.pro[k]=+d.pro[k]||0;return f}
var SKINS=[
 {n:'AZURE',lv:1,gl:'#84cff5',S:['#5ec1f2','#b3e2f9','#0f7eb6'],ey:'#b3e2f9'},
 {n:'CRIMSON',lv:2,gl:'#ff7a68',S:['#d8392e','#ff9a8a','#7a1410'],ey:'#ffd0c8'},
 {n:'EMERALD',lv:3,gl:'#6af0a8',S:['#2fbf7a','#9ff5c8','#0b6a40'],ey:'#c8ffe4'},
 {n:'SOLAR',lv:5,gl:'#ffc94d',S:['#e8a21c','#ffe08a','#8a5a05'],ey:'#fff0c0'},
 {n:'VIOLET',lv:7,gl:'#c08cff',S:['#9a5cf0','#d9bcff','#4a1f9a'],ey:'#eadcff'},
 {n:'SPECTER',lv:10,gl:'#f2f8fb',S:['#e8f0f5','#ffffff','#8aa0ad'],ey:'#ffffff'}
];
var CHARS=[
 {n:'WARDEN',lv:1,ttl:'THE EMBERBOUND',t:'The classic duelist. Balanced in every way.',perk:'BALANCED \u00b7 NO WEAKNESSES',hd:'scarf',
  A:['#112541','#3b8ab1','#040b15'],B:['#081220','#337291','#020408'],spd:1,dm:1,gm:1,rg:1,jv:1,dots:[3,3,3,3]},
 {n:'SHADE',lv:1,ttl:'THE SILENT BLADE',t:'A cloaked blade that lives on speed and nerve.',perk:'+10% SPEED \u00b7 -10% DAMAGE \u00b7 WEAKER GUARD',hd:'hood',
  A:['#1a1424','#6b4a8c','#07040c'],B:['#0d0912','#4b3566','#030205'],spd:1.1,dm:.9,gm:1.15,rg:1,jv:1.05,dots:[5,2,2,3]},
 {n:'TITAN',lv:1,ttl:'THE UNBROKEN',t:'A horned bruiser who trades speed for raw power.',perk:'+15% DAMAGE \u00b7 -6% SPEED \u00b7 SLOWER STAMINA',hd:'horn',
  A:['#3a3f47','#aab4bf','#12151a'],B:['#1c1f24','#6c7580','#07080a'],spd:.94,dm:1.15,gm:.9,rg:.9,jv:.95,dots:[2,5,3,2]},
 {n:'SENTINEL',lv:1,ttl:'THE IRON GUARD',t:'A gilded defender. Hard to break, slow to kill.',perk:'GUARD DRAINS 40% LESS STAMINA \u00b7 -5% DAMAGE',hd:'helm',
  A:['#6b5a2a','#e8cf84','#241c08'],B:['#2b2410','#a38f4a','#0b0903'],spd:.97,dm:.95,gm:.6,rg:1,jv:1,dots:[3,2,5,3]},
 {n:'VALKYRIE',lv:1,ttl:'THE SKYBORN',t:'Light on her feet and tireless in a long fight.',perk:'+30% STAMINA REGEN \u00b7 HIGHER JUMP',hd:'tail',
  A:['#7a2230','#e58a9a','#2a060c'],B:['#2a0c12','#9a4a58','#0a0305'],spd:1.03,dm:.98,gm:1,rg:1.3,jv:1.12,dots:[4,3,3,5]}
];
var SWORDS=[
 {n:'STEEL KATANA',lv:1,t:'Folded steel. Light, balanced, honest.',g:['#def2fc','#e8eff2','#8d8780','#dbe1e4','#e5f0f5','#a09a92'],w:1,gd:0,gc:['#bde5f9','#62aed4','#196f9a'],gs:'#83c3e3',gi:'#62aed4',pm:'#2584b4'},
 {n:'EMBER BLADE',lv:2,t:'Forged from lava glass. Still warm to the touch.',g:['#ffe9c4','#ffc070','#b8441a','#ffd592','#fff0d6','#7a2a0c'],w:1.1,gd:0,gc:['#ffd49a','#e0782e','#7a2a0c'],gs:'#f0a560',gi:'#e0782e',pm:'#c8561c'},
 {n:'OBSIDIAN',lv:3,t:'Volcanic glass with a razor-thin violet edge.',g:['#9b96b8','#4a4560','#14121f','#5c5678','#a8a3c4','#0b0a12'],w:1.1,gd:1,gc:['#9a8ac8','#4b3f78','#1c1630'],gs:'#9a8ac8',gi:'#7a62c8',pm:'#5a47a0'},
 {n:'CRYSTAL',lv:5,t:'Singing ice-glass. Weightless in the hand.',g:['#f2feff','#bff3ff','#63c9e4','#dcfaff','#fafeff','#3ea5c4'],w:.92,gd:2,gc:['#d9f7ff','#76d3ec','#2c8fae'],gs:'#a8e8f8',gi:'#76d3ec',pm:'#3ea5c4'},
 {n:'GOLDEN EDGE',lv:7,t:'A ceremonial blade for champions.',g:['#fff6cf','#ffd95e','#a8751a','#ffe796','#fffadb','#8c5d10'],w:1.2,gd:1,gc:['#ffe79a','#d9a52a','#7a5208'],gs:'#ffd45e',gi:'#e8b53a',pm:'#c18a1c'},
 {n:'VOID REAVER',lv:10,t:'Cut from the dark between the stars.',g:['#cdbbff','#7442d9','#1c0c40','#9366ee','#dccfff','#100629'],w:1.15,gd:2,gc:['#b79cff','#6a3fd0','#24104f'],gs:'#a97dff',gi:'#8a5cf0',pm:'#5a2fb8'}
];
var THEMES=[
 {n:'GLACIER',lv:1,h:0,t:'The classic frost-blue arena.'},
 {n:'INFERNO',lv:1,h:178,t:'Molten reds and ember orange.'},
 {n:'JADE',lv:1,h:-55,t:'Cool forest greens.'},
 {n:'AMETHYST',lv:1,h:75,t:'A royal violet night.'},
 {n:'AUREATE',lv:1,h:-158,t:'Burnished gold and amber.'},
 {n:'ROSE',lv:1,h:135,t:'A crimson-pink dusk.'}
];
var TRAILS=[
 {n:'GLOW',lv:1,m:0,t:'Classic blade-light that follows each slash.'},
 {n:'EMBER',lv:2,m:1,t:'Burning orange sparks trail every swing.'},
 {n:'PRISM',lv:4,m:2,t:'A rainbow arc that shifts colour as you cut.'},
 {n:'SHADOW',lv:6,m:3,t:'A dark smear with a violet edge.'}
];
var CUT=[{k:'chr',t:'CHARACTER',a:CHARS},{k:'swd',t:'SWORD',a:SWORDS},{k:'skin',t:'FLAME',a:SKINS},{k:'thm',t:'THEME',a:THEMES},{k:'trl',t:'TRAIL',a:TRAILS}];
var thDeg=0,TCc={},CF=!!(window.CanvasRenderingContext2D&&('filter' in window.CanvasRenderingContext2D.prototype));
var CAN=SAVEOK&&wr(CK,CONS),USERS=getJ(UKEY)||{},USER=getJ(SKEY)||'';
if(!USERS.hasOwnProperty(USER))USER='';
var SV=clean(USER?USERS[USER].data:getJ(STORE));
function pickSel(k,a){var i=SV.pro[k]|0;return a[i<0?0:i>=a.length?a.length-1:i]}
function CHR(){return pickSel('chr',CHARS)}
function SWD(){return pickSel('swd',SWORDS)}
function SK(){return pickSel('skin',SKINS)}
function THM(){return pickSel('thm',THEMES)}
function TRL(){return pickSel('trl',TRAILS)}
function fixSel(){var v=lvOf(SV.pro.xp).l;CUT.forEach(function(t){var i=SV.pro[t.k]|0;if(i<0||i>=t.a.length||(t.a[i].lv||1)>v)SV.pro[t.k]=0})}
function rotRGB(hex,deg){
  var r=parseInt(hex.substr(1,2),16)/255,g=parseInt(hex.substr(3,2),16)/255,b=parseInt(hex.substr(5,2),16)/255;
  if(!deg)return [Math.round(r*255),Math.round(g*255),Math.round(b*255)];
  var mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn,s=0,h=0;
  if(d){s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx==r?(g-b)/d+(g<b?6:0):mx==g?(b-r)/d+2:(r-g)/d+4;h*=60}
  h=((h+deg)%360+360)%360;
  var a=s*Math.min(l,1-l),f=function(n){var k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))};
  return [f(0),f(8),f(4)];
}
function tc(hex,a){var key=hex+'|'+a,c;if(TCc[key])return TCc[key];c=rotRGB(hex,thDeg).join(',');return TCc[key]=(a==null?'rgb('+c+')':'rgba('+c+','+a+')')}
function rg(hex,deg){return 'rgb('+rotRGB(hex,deg).join(',')+')'}
function mkFG(){FG=X.createLinearGradient(0,G-70,0,G+8);FG.addColorStop(0,tc('#3fade4',0));FG.addColorStop(1,tc('#3fade4',.18))}
function tintBG(g){
  if(!thDeg)return;
  var w=BG.width,h=BG.height,t=document.createElement('canvas');t.width=w;t.height=h;t.getContext('2d').drawImage(BG,0,0);
  g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);
  if(CF){g.filter='hue-rotate('+thDeg+'deg)';g.drawImage(t,0,0);g.filter='none'}
  else{g.drawImage(t,0,0);g.globalCompositeOperation='hue';g.fillStyle=tc('#5ec1f2');g.fillRect(0,0,w,h)}
  g.restore();
}
function applyTheme(){
  thDeg=THM().h|0;TCc={};
  if(thDeg)BODY.classList.add('thm');else BODY.classList.remove('thm');
  document.documentElement.style.setProperty('--thue',thDeg+'deg');
  mkFG();if(SC)mkBG();
}
function applyChar(){var e=$('hudTitle');if(e)e.textContent=CHR().ttl}
function applyAll(){applyTheme();applyChar()}
function save(){if(USER){USERS[USER].data=SV;wr(UKEY,USERS)}else wr(STORE,SV)}

/* ---------- accounts ---------- */
var armed='';
function pname(){return USER&&USERS[USER]?USERS[USER].name:'PLAYER'}
function applyName(){var n=pname().toUpperCase();Array.prototype.forEach.call(document.querySelectorAll('.pn'),function(e){e.textContent=n})}
function hash(t){var a=0xdeadbeef,b=0x41c6ce57,r,i;for(r=0;r<500;r++)for(i=0;i<t.length;i++){a=Math.imul(a^t.charCodeAt(i),2654435761);b=Math.imul(b^t.charCodeAt(i),1597334677)}return(a>>>0).toString(16)+'-'+(b>>>0).toString(16)}
var hex=function(a){return Array.from(a,function(b){return b.toString(16).padStart(2,'0')}).join('')};
function newSalt(){return hex(crypto.getRandomValues(new Uint8Array(16)))}
async function strongHash(p,salt){
  var enc=new TextEncoder(),key=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveBits']);
  return hex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:600000},key,256)));
}
var busy=false;
function say(t){$('acMsg').textContent=t}
function paint(){
  $('acWho').textContent=(USER?'Signed in as '+USERS[USER].name:'Playing as guest')+(CAN?'':'. This browser is not keeping data, so use Save to file.');
  Array.prototype.forEach.call(document.querySelectorAll('#acct .in'),function(b){b.style.display=USER?'':'none'});
  var l=$('acList');l.textContent='';
  Object.keys(USERS).forEach(function(k){var b=document.createElement('button');b.textContent=USERS[k].name;b.onclick=function(){$('acU').value=USERS[k].name;$('acP').value='';$('acP').focus()};l.appendChild(b)});
}
function use(k){USER=k;wr(SKEY,k);SV=clean(k?USERS[k].data:getJ(STORE));if(k)USERS[k].data=SV;wr(UKEY,USERS);$('acP').value='';applyAll();refreshLobby();pick(dif);paint()}
async function act(a,btn){
  if(busy)return;
  var n=$('acU').value.trim(),p=$('acP').value,k='u:'+n.toLowerCase(),u=USERS.hasOwnProperty(k)?USERS[k]:null;
  if(a!=='del'){armed='';document.querySelector('#acct [data-a=del]').textContent='Delete account'}
  if(a==='close'){$('acct').classList.remove('on');$('acP').value='';if(BODY.classList.contains('touch'))fsr();return}
  if(a==='load'){$('acF').click();return}
  if(a==='out'){save();use('');return say('Logged out. Your progress is saved.')}
  if(a==='file'){save();u=USERS[USER];var l=document.createElement('a');
    l.href=URL.createObjectURL(new Blob([JSON.stringify({game:'vexoris',name:u.name,salt:u.salt,hash:u.hash,v:u.v,data:u.data})],{type:'application/json'}));
    l.download='vexoris-'+u.name+'.json';document.body.appendChild(l);l.click();l.remove();return say('Downloading '+l.download)}
  if(!n||!p)return say('Enter a username and password.');
  if(a==='new'){
    if(!/^\w{3,16}$/.test(n))return say('Username: 3 to 16 letters, numbers or _');
    if(p.length<8)return say('Password: at least 8 characters.');
    if(u)return say('That username is taken.');
    if(!window.crypto||!crypto.subtle)return say('Accounts need a secure (HTTPS) page.');
    save();var salt=newSalt(),guest=!USER,h;
    busy=true;try{h=await strongHash(p,salt)}finally{busy=false}
    USERS[k]={name:n,salt:salt,hash:h,v:2,data:guest?SV:clean()};
    if(guest)wr(STORE,clean());
    use(k);return say('Account created.')}
  if(!u)return say('Wrong username or password.');
  var secure=!!(window.crypto&&crypto.subtle);
  if(u.v===2&&!secure)return say('Accounts need a secure (HTTPS) page.');
  busy=true;
  try{
    if(u.hash!==(u.v===2?await strongHash(p,u.salt):hash(u.salt+p)))return say('Wrong username or password.');
    if(u.v!==2&&secure){var ns=newSalt();u.hash=await strongHash(p,ns);u.salt=ns;u.v=2;wr(UKEY,USERS)}
  }finally{busy=false}
  if(a==='in'){save();use(k);return say('Welcome, '+u.name+'.')}
  if(armed!==k){armed=k;btn.textContent='Tap again to delete';return say('This permanently erases '+u.name+'.')}
  armed='';btn.textContent='Delete account';delete USERS[k];
  if(USER===k)use('');else{wr(UKEY,USERS);$('acP').value='';paint()}
  say('Account deleted.');
}
function initAccounts(){
  $('btnProfile').onclick=function(){try{screen.orientation.unlock()}catch(e){}say('');paint();$('acct').classList.add('on')};
  Array.prototype.forEach.call(document.querySelectorAll('#acct [data-a]'),function(b){b.onclick=function(){act(b.getAttribute('data-a'),b)}});
  $('acF').onchange=function(){var f=this.files[0],r=new FileReader();if(!f)return;if(f.size>262144){this.value='';return say('That file is not a saved player.')}
    r.onload=function(){try{var o=JSON.parse(r.result),k='u:'+o.name.toLowerCase();
      if((o.game!=='vexoris'&&o.game!=='velocity')||!/^\w{3,16}$/.test(o.name)||typeof o.salt!=='string'||typeof o.hash!=='string'||!o.salt||!o.hash||o.salt.length>128||o.hash.length>128)throw 0;
      if(USERS.hasOwnProperty(k))return say(o.name+' is already on this device. Delete it first.');
      USERS[k]={name:o.name,salt:o.salt,hash:o.hash,v:o.v===2?2:1,data:clean(o.data)};wr(UKEY,USERS);paint();$('acU').value=o.name;say('Loaded. Enter the password and tap Log in.')
    }catch(e){say('That file is not a saved player.')}};
    r.readAsText(f);this.value=''};
}

/* ---------- audio ---------- */
function snd(f,d,t,v){
  if(!AC||muted)return;
  try{var n=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
    o.type=t;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,f/3),n+d);
    g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);
    o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}
}
function go(){
  try{if(!AC){var A=window.AudioContext||window.webkitAudioContext;if(A)AC=new A()}
    if(AC&&AC.state==='suspended'){var p=AC.resume();if(p&&p.catch)p.catch(function(){})}}catch(e){}
}
var NB=null,MS={next:0,step:0},PEN=[293.7,349.2,392,440,523.3,587.3,698.5],ROOT=[73.4,55,87.3,65.4];
function nz(d,v,f,t){
  if(!AC||muted)return;
  try{if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);var a=NB.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=Math.random()*2-1}
    var n=t||AC.currentTime,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();
    s.buffer=NB;b.type='bandpass';b.frequency.value=f;b.Q.value=.9;
    g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);
    s.connect(b);b.connect(g);g.connect(AC.destination);s.start(n);s.stop(n+d)}catch(e){}
}
function tn(f,t,d,ty,v,sl){
  if(!AC||muted)return;
  try{var o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);
    if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(20,f*sl),t+d);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.05)}catch(e){}
}
function chime(){if(AC)tn(1318,AC.currentTime,.3,'triangle',.12)}
function sting(w){if(!AC||muted)return;var t=AC.currentTime;(w?[392,494,587,784]:[392,349,294,220]).forEach(function(f,i){tn(f,t+i*.14,w?.7:.9,'triangle',.09)})}
function musicStep(t,s){
  var fight=mode==='fight'&&ph==='play'&&!paused,calm=!(mode==='fight'&&(ph==='play'||ph==='intro'))||paused,
      st=s&7,r=ROOT[(s>>3)&3],e=fight?.30:.45;
  if(st===0){tn(r,t,e*8,'triangle',.07);tn(r*2,t,e*8,'sine',.035);if(!calm)tn(r*3,t,e*4,'sine',.02)}
  if(fight){
    if(st===0||st===4){tn(95,t,.32,'sine',.3,.35);nz(.12,.12,180,t)}
    if(st===3||st===7)tn(80,t,.2,'sine',.12,.4);
    if(st===6)nz(.12,.1,2400,t);
    if(st&1)nz(.04,.035,7000,t);
  }
  if(Math.random()<(fight?.4:.14))tn(PEN[Math.floor(Math.random()*PEN.length)]*(Math.random()<.3?.5:1),t,.55,'triangle',fight?.045:.035);
}
function musicTick(){
  if(!AC||muted||AC.state!=='running'||mode==='splash')return;
  var now=AC.currentTime,e=(mode==='fight'&&ph==='play'&&!paused)?.30:.45;
  if(MS.next<now-.3)MS.next=now+.05;
  while(MS.next<now+.3){musicStep(MS.next,MS.step++);MS.next+=e}
}
/* gamepad: stick/d-pad move, A jump, X slash, B kick, Y blast, LB/LT guard, RB/RT dash, Start pause */
var PD={};
function padSet(c,on){if(on){if(!PD[c]){PD[c]=1;pressKey(c);return true}}else if(PD[c]){PD[c]=0;K[c]=0}return false}
function pollPad(){
  var gp,p=null,i;try{gp=navigator.getGamepads?navigator.getGamepads():[]}catch(e){return}
  for(i=0;i<gp.length;i++)if(gp[i]&&gp[i].connected){p=gp[i];break}
  if(!p)return;
  var b=function(n){return !!(p.buttons[n]&&p.buttons[n].pressed)},ax=p.axes[0]||0,ay=p.axes[1]||0;
  if(p.buttons.some(function(x){return x.pressed}))go();
  if(padSet('KeyA',ax<-.4||b(14)))uiKey('KeyA');
  if(padSet('KeyD',ax>.4||b(15)))uiKey('KeyD');
  padSet('KeyL',b(4)||b(6)||ay>.6||b(13));
  padSet('KeyI',b(5)||b(7));
  padSet('KeyK',b(1));padSet('KeyE',b(3));
  if(padSet('KeyJ',b(2)))uiKey('KeyJ');
  if(padSet('KeyW',b(0)||ay<-.6||b(12)))uiKey('Enter');
  if(padSet('KeyP',b(9)))uiKey('KeyP');
  if(padSet('Escape',b(8)))uiKey('Escape');
}
function fsr(){
  try{var de=document.documentElement,rf=de.requestFullscreen||de.webkitRequestFullscreen||de.msRequestFullscreen;
    if(rf&&!document.fullscreenElement&&!document.webkitFullscreenElement){var p=rf.call(de);if(p&&p.catch)p.catch(function(){})}}catch(e){}
  try{var so=screen.orientation;if(so&&so.lock){var q=so.lock('landscape');if(q&&q.catch)q.catch(function(){})}}catch(e){}
}

/* ---------- overlays / banner / combo ---------- */
function ov(id,on){var e=$(id);if(on)e.classList.add('on');else e.classList.remove('on')}
var curB='';
function setBanner(key,text,sub,cls){
  if(key===curB)return;curB=key;var b=$('banner');b.className='';
  if(!key)return;$('bannerText').textContent=text;$('bannerSub').textContent=sub||'';
  void b.offsetWidth;b.className='show '+(cls||'');
}
function showCombo(n){
  var b=$('comboBox');b.classList.remove('pop');
  if(n<2)return;$('comboV').textContent='\u00d7'+n;void b.offsetWidth;b.classList.add('pop');
}
function denyFx(){var e=$('stamP');e.classList.remove('deny');void e.offsetWidth;e.classList.add('deny');snd(150,.12,'square',.06)}

/* ---------- difficulty cards ---------- */
var ICO={
 easy:'<svg viewBox="0 0 24 24"><path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z"/><path d="M5 19l8-8"/></svg>',
 normal:'<svg viewBox="0 0 24 24"><path d="M5 5l13 13M19 5L6 18M3 17l4 4M21 17l-4 4"/></svg>',
 hard:'<svg viewBox="0 0 24 24"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/></svg>',
 impossible:'<svg viewBox="0 0 24 24"><path d="M5 12a7 7 0 0 1 14 0v3l-2 1v3H7v-3l-2-1z"/><circle cx="9.5" cy="12" r="1.3"/><circle cx="14.5" cy="12" r="1.3"/></svg>'
};
var DN=[
 {id:'easy',n:'EASY',t:'Slow and forgiving. Learn the moves.',s:2,a:2,g:1},
 {id:'normal',n:'NORMAL',t:'A fair fight between equals.',s:3,a:3,g:3},
 {id:'hard',n:'HARD',t:'Relentless. Dashes, guards and blasts.',s:5,a:5,g:4},
 {id:'impossible',n:'IMPOSSIBLE',t:'Fully armed. Only a master wins.',s:5,a:5,g:5}
];
function dots(n){var h='<div class="dots">';for(var i=0;i<5;i++)h+='<i'+(i<n?' class="f"':'')+'></i>';return h+'</div>'}
function buildCards(){
  var h='';
  DN.forEach(function(d,i){
    h+='<button class="diff" type="button" data-d="'+d.id+'" data-i="'+i+'">'+ICO[d.id]+'<h3>'+d.n+'</h3><p>'+d.t+'</p>'+
    '<div class="dstats"><div class="row"><span>SPEED</span>'+dots(d.s)+'</div><div class="row"><span>AGGRESSION</span>'+dots(d.a)+
    '</div><div class="row"><span>GUARD</span>'+dots(d.g)+'</div></div><div class="best" id="best'+i+'"></div></button>';
  });
  $('diffRow').innerHTML=h;
  var cs=document.querySelectorAll('.diff');
  Array.prototype.forEach.call(cs,function(c){c.addEventListener('click',function(){pick(+c.getAttribute('data-i'));c.blur()})});
}
function pick(n){
  dif=Math.max(0,Math.min(3,n));
  Array.prototype.forEach.call(document.querySelectorAll('.diff'),function(c,i){if(i===dif)c.classList.add('sel');else c.classList.remove('sel')});
  for(var i=0;i<4;i++)$('best'+i).textContent=SV.best[i]?'BEST STREAK '+SV.best[i]:'NO VICTORIES YET';
}

/* ---------- input ---------- */
var KC={13:'Enter',27:'Escape',32:'Space',37:'ArrowLeft',38:'ArrowUp',39:'ArrowRight',40:'ArrowDown',65:'KeyA',68:'KeyD',69:'KeyE',74:'KeyJ',75:'KeyK',76:'KeyL',80:'KeyP',83:'KeyS',87:'KeyW',88:'KeyX',90:'KeyZ',73:'KeyI',16:'ShiftLeft'};
function kc(e){return e.code||KC[e.keyCode]||''}
function pressKey(c){var f=!K[c];K[c]=1;if(f)E[c]=1;return f}
function clearKeys(){
  var c;for(c in K)K[c]=0;for(c in E)E[c]=0;
  Array.prototype.forEach.call(document.querySelectorAll('.tbtn'),function(b){b.classList.remove('held')});
}
function uiKey(c){if(privOn){if(c==='Escape'&&CONS)closePriv();return}
  if(mode==='fight'){
    if(c==='KeyP'||c==='Escape')setPause(!paused);
    else if(paused&&(c==='Enter'||c==='Space'))setPause(false);
  }else if(mode==='lobby'){
    if(cuOn){if(c==='Escape'||c==='KeyP')closeCust();return}
    if(c==='Enter'||c==='Space')openDiff();
  }else if(mode==='title'){
    if(c==='Escape')showLobby();else if(c==='KeyA'||c==='ArrowLeft')pick(dif-1);
    else if(c==='KeyD'||c==='ArrowRight')pick(dif+1);
    else if(c==='Enter'||c==='Space'||c==='KeyJ')start();
  }else if(mode==='over'){
    if(c==='Enter'||c==='Space')start();else if(c==='Escape')showLobby();
  }
}
window.addEventListener('keydown',function(e){
  if(e.ctrlKey||e.metaKey||e.altKey||$('acct').classList.contains('on'))return;
  var c=kc(e);if(!c)return;
  if(c==='Space'||c==='Enter'||c.indexOf('Arrow')===0)e.preventDefault();
  go();
  if(!pressKey(c))return;
  uiKey(c);
});
window.addEventListener('keyup',function(e){var c=kc(e);if(c)K[c]=0});
window.addEventListener('blur',function(){clearKeys();if(mode==='fight')setPause(true)});
document.addEventListener('visibilitychange',function(){if(document.hidden){clearKeys();if(mode==='fight')setPause(true)}});
document.addEventListener('contextmenu',function(e){if(e.target.tagName!=='INPUT')e.preventDefault()});
document.addEventListener('touchmove',function(e){if(!$('acct').classList.contains('on'))e.preventDefault()},{passive:false});
document.addEventListener('gesturestart',function(e){e.preventDefault()});
['pointerdown','touchstart','mousedown'].forEach(function(v){document.addEventListener(v,go)});

/* touch buttons: works with Pointer Events, falls back to Touch/Mouse events */
function bindHold(el,code){
  function down(e){if(e.cancelable)e.preventDefault();go();el.classList.add('held');pressKey(code)}
  function up(e){if(e&&e.cancelable)e.preventDefault();el.classList.remove('held');K[code]=0}
  if(window.PointerEvent){
    el.addEventListener('pointerdown',function(e){try{el.setPointerCapture(e.pointerId)}catch(x){}down(e)});
    ['pointerup','pointercancel','lostpointercapture'].forEach(function(v){el.addEventListener(v,up)});
  }else{
    el.addEventListener('touchstart',down);el.addEventListener('touchend',up);el.addEventListener('touchcancel',up);
    el.addEventListener('mousedown',down);el.addEventListener('mouseup',up);el.addEventListener('mouseleave',up);
  }
}
Array.prototype.forEach.call(document.querySelectorAll('.tbtn'),function(b){
  bindHold(b,'Key'+b.getAttribute('data-k').toUpperCase());
});
var coarse=false;try{coarse=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches)}catch(e){}
if(coarse)BODY.classList.add('touch');
var seenTouch=false;
['touchend','pointerup'].forEach(function(v){document.addEventListener(v,function(){if(BODY.classList.contains('touch')&&!waiting&&!$('acct').classList.contains('on'))fsr()},true)});
document.addEventListener('touchstart',function(){if(!seenTouch){seenTouch=true;BODY.classList.add('touch');fit()}});

/* ---------- arena: obsidian colosseum above a lava sea (pre-rendered) ---------- */
function mkBG(){
  BG.width=Math.round(W*SC*Z);BG.height=Math.round(H*SC*Z);
  var g=BG.getContext('2d'),s,i,k;g.scale(SC*Z,SC*Z);
  var rn=function(n){var v=Math.sin(n*127.1)*43758.5;return v-Math.floor(v)};
  var box=function(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)};
  var poly=function(c,p){g.fillStyle=c;g.beginPath();g.moveTo(p[0],p[1]);for(var n=2;n<p.length;n+=2)g.lineTo(p[n],p[n+1]);g.fill()};
  var dot=function(c,x,y,r){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
  s=g.createLinearGradient(0,0,0,G);s.addColorStop(0,'#040a1f');s.addColorStop(.55,'#12305c');s.addColorStop(1,'#5f93c4');box(s,0,0,W,H);
  for(i=0;i<130;i++)box('rgba(220,240,255,'+(.3+rn(i+7)*.6).toFixed(2)+')',rn(i)*W,rn(i+200)*G*.55,1.6,1.6);
  g.shadowColor='#bfe4ff';g.shadowBlur=50;dot('#eef8ff',W*.72,135,62);g.shadowBlur=0;
  dot('#d3e8f7',W*.72-18,120,12);dot('#d3e8f7',W*.72+20,152,8);
  /* Mount Fuji */
  var fx=W*.4;poly('#1d3a66',[fx-430,G,fx-60,190,fx+60,190,fx+430,G]);
  poly('#dcefff',[fx-60,190,fx+60,190,fx+133,265,fx+80,250,fx+45,285,fx,252,fx-40,282,fx-80,250,fx-133,265]);
  box('rgba(150,195,235,.18)',0,G-130,W,40);box('rgba(150,195,235,.22)',0,G-85,W,85);
  /* pagoda */
  var px=W*.86;
  for(i=0;i<5;i++){var y=G-20-i*62,w=92-i*12;box('#081430',px-w*.6,y-44,w*1.2,44);
    box('#ffe3a3',px-w*.3,y-30,9,15);box('#ffe3a3',px+w*.3-9,y-30,9,15);
    poly('#050d22',[px-w-24,y-42,px-w*.55,y-64,px+w*.55,y-64,px+w+24,y-42])}
  box('#050d22',px-3,G-390,6,62);
  /* torii gate */
  var tx=W*.2;box('#0a1736',tx-105,G-210,20,210);box('#0a1736',tx+85,G-210,20,210);box('#0a1736',tx-118,G-172,236,15);
  poly('#0a1736',[tx-150,G-238,tx,G-222,tx+150,G-238,tx+140,G-206,tx-140,G-206]);
  /* cherry blossom branches */
  g.strokeStyle='#050c20';g.lineCap='round';
  [[0,1],[W,-1]].forEach(function(b){var x=b[0],d=b[1];
    g.lineWidth=13;g.beginPath();g.moveTo(x,40);g.quadraticCurveTo(x+d*130,50,x+d*280,125);g.stroke();
    for(i=0;i<120;i++){var t=rn(i*3+d),bx=x+d*t*290,bY=40+t*t*85;
      dot(['#cfe9ff','#9fd0f5','#f3d6ee'][i%3],bx+(rn(i+11)-.5)*55,bY+(rn(i+23)-.5)*55,2.5+rn(i+31)*3.5)}});
  /* wooden dojo deck */
  box('#0d1a36',0,G,W,H-G);box('#6ea8d8',0,G,W,3);
  for(i=0;i<8;i++)box('#1c3158',0,G+12+i*i*3+i*9,W,2);
  for(i=-10;i<=10;i++){g.strokeStyle='#1c3158';g.lineWidth=2;g.beginPath();g.moveTo(W/2+i*70,G+3);g.lineTo(W/2+i*150,H);g.stroke()}
  tintBG(g);
}
function initEmbers(){embers=[];for(var i=0;i<46;i++)embers.push({x:Math.random()*W,y:Math.random()*H,s:.8+Math.random()*1.8,vy:-(12+Math.random()*34),p:Math.random()*6})}

/* ---------- viewport fit (scale the 1280x720 stage) ---------- */
function fit(){
  var iw=window.innerWidth||document.documentElement.clientWidth||1280,ih=window.innerHeight||document.documentElement.clientHeight||720;
  var por=ih>iw&&(BODY.classList.contains('touch')||iw<820);ROT=por;
  var s=por?Math.min(ih/1280,iw/720):Math.min(iw/1280,ih/720),t=(por?'rotate(90deg) ':'')+'scale('+s+')';CS=s;
  FR.style.webkitTransform=t;FR.style.msTransform=t;FR.style.transform=t;
  var nsc=Math.min(perfCap,Math.max(1,Math.min(2,s*(window.devicePixelRatio||1))));
  if(nsc!==SC||!BG.width){SC=nsc;C.width=Math.round(1280*SC);C.height=Math.round(720*SC);mkBG()}
  checkRot();
}
function checkRot(){}
// poses: torso, head, frontArm(up,low), backArm(up,low), frontLeg(up,low), backLeg(up,low), hipDrop. Angles: 0 = down, + = forward
const PS={idle:[6,0,45,135,25,115,25,2,-22,-6,0],block:[12,6,28,168,14,150,34,4,-28,-8,12],hurt:[-24,-26,-25,70,-35,50,12,-12,-30,-22,8],jump:[2,0,70,140,40,125,75,-25,35,-55,0],
sw:[[-14,-8,165,205,40,120,30,2,-26,-8,4],[24,6,88,90,30,125,34,4,-30,-10,10],[10,2,60,100,25,115,28,2,-24,-8,4]],
k:[[-6,0,50,130,20,110,85,6,-20,-6,6],[-16,-6,40,112,15,100,100,94,-18,-4,12],[0,0,45,125,25,110,40,5,-22,-6,4]]};
PS.ko=PS.hurt;
PS.dash=[-20,-8,55,125,40,110,65,10,-42,-12,16];
PS.bz=[[-22,-14,175,215,40,120,30,2,-26,-8,6],[30,8,95,95,30,125,40,4,-34,-10,14],[10,2,60,100,25,115,28,2,-24,-8,4]];
const AT={sw:[.14,.28,.46,10,.7],k:[.17,.3,.5,13,.9],bz:[.45,.62,1,60,1.5]}; // windup end, active end, total, damage, knockback
const set=(f,s)=>{f.st=s;f.t=0;f.hit=0;f.bf=0};
function skel(f){
 const d=f.d,p=f.pose,hx=f.x,hy=G-82+f.y+p[10],
 q=(x,y,a,l)=>[x+Math.sin(a*R)*l*d,y+Math.cos(a*R)*l],
 sh=[hx+Math.sin(p[0]*R)*62*d,hy-Math.cos(p[0]*R)*62],
 hd=[sh[0]+Math.sin((p[0]+p[1])*R)*20*d,sh[1]-Math.cos((p[0]+p[1])*R)*20],
 fe=q(sh[0],sh[1],p[2],30),fh=q(fe[0],fe[1],p[3],32),be=q(sh[0],sh[1],p[4],30),bh=q(be[0],be[1],p[5],32),
 fk=q(hx,hy,p[6],40),ft=q(fk[0],fk[1],p[7],42),bk=q(hx,hy,p[8],40),bt=q(bk[0],bk[1],p[9],42),
 tip=[fh[0]+Math.sin(p[3]*R)*90*d,fh[1]+Math.cos(p[3]*R)*90];
 return{hx,hy,sh,hd,fe,fh,be,bh,fk,ft,bk,bt,tip}
}
function target(f){
 const s=f.st,t=f.t,b=Math.sin(T*3);
 if(s=='sw'||s=='k'||s=='bz'){const a=AT[s],z=PS[s];return t<a[0]?z[0]:t<a[1]?z[1]:z[2]}
 if(s=='walk'){const w=Math.sin(f.wk),p=PS.idle.slice();p[6]=25+32*w;p[8]=-22-32*w;p[7]=p[6]*.2-Math.max(0,-w)*45;p[9]=p[8]*.2-Math.max(0,w)*45;return p}
 if(s=='idle'){const p=PS.idle.slice();p[0]+=b*2;p[10]+=b*2;p[3]+=b*4;return p}
 return PS[s]
}
function spark(x,y,n,c){for(let i=0;i<n;i++){const a=Math.random()*7,v=120+Math.random()*380;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,l:.35+Math.random()*.3,c})}}
function strike(f,o,a){
 if(f.st=='bz'){const dx=(o.x-f.x)*f.d;if(dx>0&&dx<470&&o.y>-110){f.hit=1;hurt(o,f,a[3],a[4])}return}
 const j=skel(f),tp=f.st=='sw'?j.tip:j.ft,oh=G-82+o.y,dm=a[3]*(f.sg>0&&f.st=='sw'?1.5:1);
 if(Math.abs(tp[0]-o.x)<38&&tp[1]>oh-150&&tp[1]<oh+95){f.hit=1;hurt(o,f,dm,a[4])}
}
const DF=[{h:.6,b:.08,r:.35,a:.35,p:.08,d:.7,s:.85,g:.05,ds:.08,bz:.25,bc:.35,rs:1},{h:.3,b:.42,r:.2,a:.58,p:.4,d:1.05,s:1.03,g:.2,ds:.25,bz:.55,bc:.8,rs:1},{h:.16,b:.62,r:.09,a:.82,p:.65,d:1.25,s:1.14,g:.5,ds:.5,bz:.85,bc:1.5,rs:1},{h:.11,b:.72,r:.05,a:.92,p:.8,d:1.4,s:1.22,g:.62,ds:.65,bz:1,bc:1.9,rs:.72}];
function ai(e,p,dt){
 const D=DF[dif],dx=p.x-e.x,ad=Math.abs(dx),tw=dx>0?'r':'l',aw=dx>0?'l':'r',i={},pa=p.st=='sw'||p.st=='k',rec=pa&&p.t>.28,pb=p.st=='bz';
 e.ait-=dt;
 if(pa&&!e.pa){e.hist=e.hist||[];e.hist.push(p.st);if(e.hist.length>4)e.hist.shift();
  var sp3=e.hist.length>=3&&e.hist.slice(-3).every(function(h){return h==p.st}),mid=dif>0;
  e.bk=Math.random()<D.b+(sp3&&p.st=='sw'&&mid?.35:0);e.bd=D.r*Math.random();
  e.dg=!e.bk&&Math.random()<D.g+(sp3&&p.st=='k'&&mid?.45:0)}
 if(pb&&!e.pb)e.dz=Math.random()<D.g+.25;
 if(rec&&!e.rc)e.pn=Math.random()<D.p;
 e.pa=pa;e.rc=rec;e.pb=pb;
 if(e.ait<=0){e.ait=D.h*(.6+Math.random()*.8);const r=Math.random();
  e.plan=ad>200?'app':ad>135?(r<D.a?'sw':r<.8?'app':'hold'):(r<D.a*.5?'sw':r<D.a?'k':r<.8?'ret':'hold');
  e.bl=Math.random()<D.bz;e.go=Math.random()<D.ds}
 const pl=e.plan;
 if(pb&&e.dz&&ad<480&&p.t>.28&&p.t<.44){i.dsh=1;i[tw]=1}
 else if(pa&&e.dg&&ad<190&&p.t>=.05&&p.t<.2){i.dsh=1;i[aw]=1}
 else if(pa&&ad<215&&e.bk&&p.t>=e.bd)i.b=1;
 else if(pb&&!e.dz&&ad<480&&p.t>.2)i.b=1;
 else if(rec&&e.pn&&ad<185){if(ad>110)i.s=1;else i.k=1}
 else if(e.bm>=100&&e.bl&&ad<430&&p.y>-110)i.e=1;
 else if(pl=='app'){i[tw]=1;if(e.go&&ad>250&&ad<540)i.dsh=1}
 else if(pl=='ret'){i[aw]=1;if(e.go&&ad<130&&Math.random()<.05)i.dsh=1}
 else if(pl=='sw'){if(ad<185){i.s=1;e.plan='ret';e.ait=D.h*.6}else{i[tw]=1;if(e.go&&ad>260)i.dsh=1}}
 else if(pl=='k'){if(ad<105){i.k=1;e.plan='ret';e.ait=D.h*.6}else i[tw]=1}
 if(Math.random()<.003*D.a)i.j=1;
 return i
}
function blade(f,j){
 const a=f.pose[3]*R,d=f.d,L=90,atk=f.st=='sw'||f.st=='bz'||f.sg>0,gl=f.gl,S0=f.me?SWD():SWORDS[0],w=S0.w;
 X.save();X.translate(j.fh[0],j.fh[1]);X.rotate(Math.atan2(Math.cos(a),Math.sin(a)*d));X.scale(1,d);
 const bp=()=>{X.beginPath();X.moveTo(18,-4.4*w);X.bezierCurveTo(18+L*.35,-5.6*w,18+L*.75,-6.6*w,18+L,-10);X.quadraticCurveTo(18+L*.84,2.8*w,18,4.4*w);X.closePath()};
 let g=X.createLinearGradient(0,-10,0,5);
 g.addColorStop(0,S0.g[0]);g.addColorStop(.28,S0.g[1]);g.addColorStop(.5,S0.g[2]);g.addColorStop(.64,S0.g[3]);g.addColorStop(.85,S0.g[4]);g.addColorStop(1,S0.g[5]);
 X.shadowColor=gl;X.shadowBlur=atk?28:13;X.fillStyle=g;bp();X.fill();X.shadowBlur=0;
 X.save();bp();X.clip();
 X.fillStyle='rgba(71,82,88,.38)';X.beginPath();X.moveTo(18,.2);X.quadraticCurveTo(18+L*.5,-.9,18+L,-9.6);X.lineTo(18+L,6);X.lineTo(18,6);X.fill();
 g=X.createLinearGradient(18,0,18+L,0);const pk=.5+.42*Math.sin(T*1.4+(f.me?0:2));
 g.addColorStop(Math.max(0,pk-.2),'rgba(255,255,255,0)');g.addColorStop(pk,'rgba(255,255,255,.6)');g.addColorStop(Math.min(1,pk+.2),'rgba(255,255,255,0)');
 X.fillStyle=g;X.fillRect(18,-12,L,20);
 X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=1.3;X.beginPath();X.moveTo(24,2.6);
 for(let x=26;x<18+L*.82;x+=4)X.lineTo(x,2.6-(x-18)/L*5.2+Math.sin(x*.55)*.8);X.stroke();
 X.restore();
 X.strokeStyle='rgba(255,255,255,.95)';X.lineWidth=.9;X.beginPath();X.moveTo(18,-.4);X.quadraticCurveTo(18+L*.5,-1.7,18+L*.97,-9.4);X.stroke();
 X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=.7;X.beginPath();X.moveTo(18,4.4*w);X.quadraticCurveTo(18+L*.84,2.8*w,18+L,-10);X.stroke();
 if(atk){X.save();X.globalCompositeOperation='lighter';X.shadowColor=gl;X.shadowBlur=18;X.strokeStyle=gl;X.lineWidth=2.4;X.beginPath();X.moveTo(18,4.4*w);X.quadraticCurveTo(18+L*.84,2.8*w,18+L,-10);X.stroke();X.restore()}
 g=X.createLinearGradient(0,-6,0,6);g.addColorStop(0,S0.gc[0]);g.addColorStop(.5,S0.gc[1]);g.addColorStop(1,S0.gc[2]);
 X.fillStyle=g;X.fillRect(15.6,-5,3.4,10);
 X.fillStyle='#0d141d';X.strokeStyle=S0.gs;X.lineWidth=1.6;X.beginPath();
 if(S0.gd==1)X.rect(11.2,-11.5,4.2,23);else if(S0.gd==2){X.moveTo(16,0);X.lineTo(10.5,-13);X.lineTo(12.6,-2.2);X.lineTo(12.6,2.2);X.lineTo(10.5,13);X.closePath()}else X.ellipse(13,0,3.8,11,0,0,7);
 X.fill();X.stroke();
 X.fillStyle=S0.gi;X.beginPath();if(S0.gd==1)X.rect(12.3,-6,2,12);else if(S0.gd==2)X.ellipse(13.2,0,1.4,5,0,0,7);else X.ellipse(13,0,1.6,6,0,0,7);X.fill();
 X.fillStyle='#10161f';X.fillRect(-15,-3.6,28,7.2);
 X.strokeStyle=S0.gs;X.lineWidth=1;for(let x=-13;x<11;x+=5){X.beginPath();X.moveTo(x,-3.6);X.lineTo(x+4,3.6);X.moveTo(x+4,-3.6);X.lineTo(x,3.6);X.stroke()}
 X.fillStyle='rgba(255,255,255,.16)';X.fillRect(-15,-3.6,28,1.6);
 g=X.createRadialGradient(-17,-1,1,-17,0,5);g.addColorStop(0,S0.gc[0]);g.addColorStop(1,S0.pm);X.fillStyle=g;X.beginPath();X.arc(-17.5,0,4.4,0,7);X.fill();
 X.fillStyle=gl;X.shadowColor=gl;X.shadowBlur=8;X.beginPath();X.arc(-17.5,0,1.7,0,7);X.fill();
 X.restore()
}
function lm(a,b,r1,r2,c){
 const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,s=nx*.5-ny*.85<0?-1:1,t=Math.atan2(ny,nx),
 g=X.createLinearGradient(a[0]-s*nx*r1,a[1]-s*ny*r1,a[0]+s*nx*r1,a[1]+s*ny*r1);
 g.addColorStop(0,c[2]);g.addColorStop(.55,c[0]);g.addColorStop(1,c[1]);
 X.fillStyle=g;X.beginPath();X.arc(a[0],a[1],r1,t,t+Math.PI);X.arc(b[0],b[1],r2,t+Math.PI,t+2*Math.PI);X.closePath();X.fill()
}
function ci(p,r,c){const g=X.createRadialGradient(p[0]-r*.3,p[1]-r*.4,1,p[0],p[1],r);g.addColorStop(0,c[1]);g.addColorStop(.6,c[0]);g.addColorStop(1,c[2]);X.fillStyle=g;X.beginPath();X.arc(p[0],p[1],r,0,7);X.fill()}
function hgear(k,hd,d,A,S,wv){
 const HR=['#e9e2cc','#fff8e6','#9a9078'],PT=['#7a2230','#e58a9a','#2a060c'];
 if(k=='hood'){lm([hd[0]-d*3,hd[1]-5],[hd[0]-d*22,hd[1]+16+wv(1)*4],8,2.5,A);lm(hd,[hd[0]-d*10,hd[1]-9],9,6,A)}
 else if(k=='horn'){lm([hd[0]+d*2,hd[1]-8],[hd[0]+d*11,hd[1]-27],3.6,.8,HR);lm([hd[0]-d*5,hd[1]-8],[hd[0]-d*7,hd[1]-25],3.2,.8,HR)}
 else if(k=='helm'){X.fillStyle=A[1];X.beginPath();X.arc(hd[0],hd[1]-1,12.4,Math.PI,0);X.fill();lm([hd[0]-d,hd[1]-11],[hd[0]-d*16,hd[1]-20+wv(3)*3],4.6,1.2,S)}
 else if(k=='tail'){lm([hd[0]-d*7,hd[1]-6],[hd[0]-d*30,hd[1]+8+wv(2)*7],3.6,1.2,PT);lm([hd[0]-d*7,hd[1]-3],[hd[0]-d*26,hd[1]+18+wv(4)*6],3,1,PT)}
}
function body(f,j){
 const d=f.d,h=[j.hx,j.hy],me=f.me,hd=j.hd,
 A=me?CHR().A:['#122540','#679eba','#040b15'],
 B=me?CHR().B:['#72201c','#7ec5e8','#071427'],
 S=me?SK().S:['#a8261f','#89d0f4','#0b1f3c'],
 GL=['#62aed4','#bde5f9','#196f9a'],ey=me?SK().ey:'#76caf4',
 v=[j.sh[0]-h[0],j.sh[1]-h[1]],fl=Math.hypot(v[0],v[1])||1,fn=[-v[1]/fl*d,v[0]/fl*d],
 ax=t=>[h[0]+v[0]*t,h[1]+v[1]*t],qf=(t,k)=>[h[0]+v[0]*t+fn[0]*k,h[1]+v[1]*t+fn[1]*k],
 lp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],wv=k=>Math.sin(T*8+k),
 ft=(a,gd)=>{const r=gd*R;lm(a,[a[0]+Math.cos(r)*d*17+Math.sin(r)*d*3,a[1]-Math.sin(r)*17+Math.cos(r)*3],4.8,3.2,B)};
 const au=X.createRadialGradient(h[0],h[1]-50,8,h[0],h[1]-50,140);au.addColorStop(0,f.gl+'30');au.addColorStop(1,f.gl+'00');X.fillStyle=au;X.fillRect(h[0]-150,h[1]-200,300,320);
 X.lineCap=X.lineJoin='round';
 let a=j.sh,r=4.6;for(let n=0;n<3;n++){const b=[a[0]-d*15,a[1]+3+wv(n*1.3)*5+n*2];lm(a,b,r,r-1.3,S);a=b;r-=1.3}
 lm(j.sh,j.be,5.4,4.6,A);lm(j.be,j.bh,4.6,3.8,A);ci(j.bh,4,B);
 lm(h,j.bk,9,6.8,A);lm(j.bk,j.bt,6.6,4.6,A);lm(lp(j.bk,j.bt,.3),j.bt,6.2,4.6,B);ft(j.bt,f.pose[9]);ci(j.bk,5.4,B);
 lm(h,ax(.45),9.5,8.6,A);lm(ax(.4),j.sh,12,10.2,A);lm(qf(.45,3),qf(.95,3),9.6,8.4,B);lm(ax(.03),ax(.12),10.2,10.2,S);
 if(me)lm(ax(.1),[ax(.1)[0]-d*14,ax(.1)[1]+26+wv(5)*4],3,1.5,S);else lm(qf(.08,6),[h[0]+fn[0]*9,h[1]+26],8,5.5,B);
 lm(h,j.fk,9.4,7,A);lm(j.fk,j.ft,6.8,4.8,A);lm(lp(j.fk,j.ft,.3),j.ft,6.4,4.8,B);ft(j.ft,f.pose[7]);ci(j.fk,5.8,B);
 lm(j.sh,hd,4.6,4.2,A);ci(hd,11.4,B);
 if(me){lm([hd[0]-d*8,hd[1]-3],[hd[0]-d*27,hd[1]-2+wv(2)*5],2.6,1.1,S);hgear(CHR().hd,hd,d,A,S,wv)}
 else{lm([hd[0]+d,hd[1]-9],[hd[0]+d*15,hd[1]-27],2.8,.8,GL);lm([hd[0]-d*8,hd[1]-4],[hd[0]-d*26,hd[1]+9+wv(2)*5],3,1,S)}
 X.fillStyle=me?'#b4d5e5':'#040c17';X.beginPath();X.ellipse(hd[0]+d*5,hd[1]+1.5,5,4,0,0,7);X.fill();
 X.fillStyle=ey;X.shadowColor=ey;X.shadowBlur=7;X.fillRect(hd[0]+d*5.4-2.3,hd[1]-.4,4.6,2);X.shadowBlur=0;
 lm(j.sh,j.fe,5.8,4.8,A);lm(j.fe,j.fh,4.8,3.9,A);lm(lp(j.fe,j.fh,.4),j.fh,5.1,4.2,B);ci(j.sh,8,B);ci(j.fh,4.2,B);
 blade(f,j)
}
function fig(f){
 const j=skel(f),d=f.d;
 X.save();
 if(f.st=='ko'){const k=Math.min(1,f.t/.45);X.translate(f.x,G);X.rotate(-d*k*85*R);X.translate(-f.x,-G-6*k)}
 body(f,j);
 X.restore();
 X.lineCap='round';
 if(f.tr.length>1){const tm=f.me?TRL().m:0;X.save();X.globalCompositeOperation=tm==3?'source-over':'lighter';
  for(let n=1;n<f.tr.length;n++){const k=n/f.tr.length;X.beginPath();X.moveTo(f.tr[n-1][0],f.tr[n-1][1]);X.lineTo(f.tr[n][0],f.tr[n][1]);
   X.strokeStyle=tm==1?'#ff9a3c':tm==2?'hsl('+((n*38+T*160)%360)+',95%,62%)':tm==3?'#1b1033':f.gl;X.globalAlpha=k*.4;X.lineWidth=n*4.4;X.stroke();X.strokeStyle=tm==1?'#fff0c8':tm==3?'#b79cff':'#def2fc';X.globalAlpha=k*.85;X.lineWidth=n*1.3;X.stroke()}
  X.restore()}
}

/* ================= engine pieces that differ from Steel Duel ================= */
function mk(x,d,me){return{x:x,y:0,vy:0,kv:0,d:d,hp:MH,st:'idle',t:0,hit:0,pose:PS.idle.slice(),tr:[],ait:0,plan:'app',wk:0,
  gl:me?SK().gl:'#ff3a2a',me:me,sp:100,sd:0,inf:0,bm:0,sg:0,bf:0,dc:0,dx:0,spd:me?CHR().spd:1,dm:me?CHR().dm:1,gm:me?CHR().gm:1,rg:me?CHR().rg:1,jv:me?CHR().jv:1}}
function round(){
  P=mk(W*.32,1,1);Q=mk(W*.68,-1,0);Q.inf=0;
  ph='intro';pc=0;ts=1;tm=99;waves=[];win=0;tu=0;gv=[MH,MH];gd=[0,0];combo=0;comboT=0;showCombo(0);
  for(var c in E)E[c]=0;
}
function spend(f,c){
  if(c==0)return true;
  if(f.inf||f.sp>=c){if(!f.inf)f.sp-=c;f.sd=.55;return true}
  if(f.me)denyFx();
  return false;
}
function addNum(x,y,v,c){nums.push({x:x,y:y,v:v,c:c,l:.9})}
function hurt(o,f,dmg,kb){
  if(o.st=='ko'||ph!='play')return;
  var bl=o.st=='block'&&o.d==-f.d,oh=G-82+o.y,gb=0,oi=o==P?0:1;
  
  if(o.st=='dash'&&o.t<.2){addNum(o.x,oh-130,'DODGE','#cfeefc');spark(o.x,oh-60,8,'#9fdcff');snd(700,.08,'triangle',.07);
    if(o==P){P.bm=Math.min(100,P.bm+8);P.sp=Math.min(100,P.sp+12);stat.dod++}return}
  if(bl&&o==P&&o.t<.16&&f.st!='bz'){
    addNum(o.x,oh-140,'PARRY!','#ffd36a');spark(o.x+o.d*34,oh-50,16,'#ffd36a');spark(o.x+o.d*34,oh-50,8,'#ffffff');
    rings.push({x:o.x+o.d*34,y:oh-70,l:.45,m:.45,c:'255,214,120'});
    chime();nz(.12,.15,3500);hs=.13;flash=Math.max(flash,.14);shake=Math.max(shake,8);
    o.sp=Math.min(100,o.sp+30);o.bm=Math.min(100,o.bm+14);stat.par++;
    set(f,'hurt');f.t=-.4;f.kv=-f.d*300;return}
  if(f==Q)dmg*=DF[dif].d;else if(f==P&&combo>1)dmg*=1+Math.min(.25,(combo-1)*.04);
  if(f==P)dmg*=f.dm;
  if(o==Q)dmg*=DF[dif].rs;
  if(bl&&!o.inf){o.sp-=(f.st=='bz'?40:f.st=='k'?24:14)*o.gm;if(o.sp<=0){o.sp=0;o.sd=1.3;bl=false;gb=1}}
  if(bl){dmg*=f.st=='bz'?.5:f.st=='k'?.4:.1;kb*=.5;snd(320,.09,'square',.1);nz(.1,.12,3200);spark(o.x+o.d*34,oh-50,8,'#ffffff');addNum(o.x,oh-130,'BLOCK','#ebeeef')}
  else{snd(120,.2,'sawtooth',.18);nz(.16,.2,650);spark(o.x,oh-70,18,'#69c5f3');spark(o.x,oh-70,6,'#b3e2f9');shake=14;
    addNum(o.x,oh-130,gb?'GUARD BREAK':String(Math.max(1,Math.round(dmg))),gb?'#d1e6f0':(o==P?'#87d0f5':'#84cff5'))}
  if(f==P&&f.st!='bz'&&f.sg<=0)P.bm=Math.min(100,P.bm+(bl?4:12));
  if(o==P&&o.st!='bz'&&o.sg<=0)P.bm=Math.min(100,P.bm+(bl?2:8));
  if(f==Q&&f.st!='bz'&&f.sg<=0)Q.bm=Math.min(100,Q.bm+(bl?3:10)*DF[dif].bc);if(o==Q&&o.st!='bz'&&o.sg<=0)Q.bm=Math.min(100,Q.bm+(bl?1:5)*DF[dif].bc);
  rings.push({x:o.x+(bl?o.d*34:0),y:oh-70,l:.38,m:.38,c:bl?'200,230,255':'140,211,246'});
  o.hp=Math.max(0,o.hp-dmg);o.kv=f.d*kb*520;hs=.07;gd[oi]=.45;
  if(!bl&&o==Q&&f==P){combo++;comboT=1.8;stat.hits++;stat.dmg+=Math.round(dmg);if(combo>stat.max)stat.max=combo;showCombo(combo)}
  if(!bl&&o==P){combo=0;showCombo(0)}
  if(!bl&&o.st!='bz')set(o,'hurt');
  if(o.hp<=0){set(o,'ko');ph='ko';pc=0;ts=.3;win=f;o.kv=f.d*300;flash=.55;combo=0;showCombo(0)}
}
function step(f,o,i,dt){
  f.t+=dt;var s=f.st;if(f.dc>0)f.dc-=dt;
  if(f.sg>0){f.sg-=dt;if(f.st=='sw')f.t+=dt*.4}
  else if(ph=='play'&&f.st!='bz')f.bm=Math.min(100,f.bm+(f.me?1.6:DF[dif].bc)*dt);
  f.gl=f.me?(f.sg>0?'#ffd36a':SK().gl):f.gl;
  if(f.st=='bz'){if(f.t<AT.bz[0]&&Math.random()<.6)spark(f.x+f.d*20,G-100-Math.random()*140,1,'#ffd36a');
   else if(f.t>=AT.bz[0]&&!f.bf){f.bf=1;waves.push({x:f.x,d:f.d,l:.38,m:.38});shake=26;flash=Math.max(flash,.3);snd(90,.5,'sawtooth',.28);nz(.7,.25,260);rings.push({x:f.x,y:G-20,l:.5,m:.5,c:'255,214,120'})}}
  if(s=='idle'||s=='walk'||s=='block'||s=='jump'){
    f.d=o.x>=f.x?1:-1;
    var dir=(i.r?1:0)-(i.l?1:0);
    if(f.y>=0){
      if(i.b){if(s!='block')set(f,'block')}
      else{
        if(s=='block')set(f,'idle');
        if(i.e&&f.bm>=100){f.bm=0;set(f,'bz');snd(200,.5,'sawtooth',.2)}
        else if(i.s&&spend(f,f.sg>0?0:16)){set(f,'sw');snd(500,.12,'triangle',.08);nz(.16,.07,2000)}
        else if(i.k&&spend(f,22)){set(f,'k');snd(380,.12,'triangle',.08);nz(.18,.08,1000)}
        else if(i.dsh&&f.dc<=0&&spend(f,20)){set(f,'dash');f.dx=dir?dir:-f.d;f.dc=.45;snd(260,.15,'sine',.1);nz(.2,.09,1400);rings.push({x:f.x,y:G-30,l:.35,m:.35,c:f.me?'140,211,246':'255,110,120'})}
        else if(i.j){f.vy=-780*f.jv;set(f,'jump')}
      }
    }
    s=f.st;
    if(s=='idle'||s=='walk'||s=='jump'){f.x+=dir*(dir==f.d?250:190)*f.spd*dt;if(s!='jump')f.st=dir?'walk':'idle'}
  }
  if(f.st=='walk')f.wk+=dt*11;
  if(f.st=='dash'){f.x+=f.dx*640*dt;(f.gh=f.gh||[]).push({x:f.x,y:f.y,a:1});if(f.gh.length>16)f.gh.shift();if(Math.random()<.7)spark(f.x,G-50-Math.random()*60,1,'#9fdcff');if(f.t>.26)set(f,'idle')}
  var a=AT[f.st];
  if(a){if(f.t>=a[2]){if(f.st=='bz')f.sg=SGT;set(f,'idle')}else if(f.t>=a[0]&&f.t<a[1]&&!f.hit)strike(f,o,a)}
  if(f.st=='hurt'&&f.t>.34)set(f,'idle');
  f.vy+=2300*dt;f.y+=f.vy*dt;
  if(f.y>=0){f.y=0;f.vy=0;if(f.st=='jump')set(f,'idle')}
  f.x+=f.kv*dt;f.kv*=Math.pow(.003,dt);
  if(f.inf)f.sp=100;
  else if(f.sd>0)f.sd-=dt;
  else if(f.st!='sw'&&f.st!='k'&&f.st!='ko')f.sp=Math.min(100,f.sp+(f.st=='block'?12:28)*dt*f.rg);
  var tg=target(f),sp=a?26:f.st=='hurt'?30:13;
  for(var n=0;n<11;n++)f.pose[n]+=(tg[n]-f.pose[n])*Math.min(1,sp*dt);
  f.st=='sw'&&f.t>.05?f.tr.push(skel(f).tip):f.tr.shift();if(f.tr.length>8)f.tr.shift();
}

/* ================= match flow ================= */
var TIPS_W=['Slashes get blocked. Kicks do not: mix them in.','Back off a swing, then punish its recovery.','Spend stamina in bursts, then let it refill.','Tap guard right as a hit lands to PARRY and stagger your foe.'];
var TIPS_L=['Watch the blue stamina bar: with none left, an attack is denied.','Hold guard through slashes, then answer with a kick.','A broken guard takes full damage. Do not turtle on empty stamina.','Jump in only when the opponent is recovering.','Dash (I) through a swing, then punish the recovery.','The AI companion adapts: do not spam the same move.'];
function startMatch(){
  mode='fight';cam={x:W/2,y:H/2,z:1.05};wins=[0,0];rd=1;stat={hits:0,dmg:0,max:0,par:0,dod:0};dif=dif;
  ov('menu',false);ov('lobby',false);ov('endOv',false);ov('pauseOv',false);BODY.classList.add('playing');
  paused=false;round();hintT=7;$('hintBar').classList.add('on');clearKeys();
}
function start(){
  if(mode==='fight'||performance.now()<lock)return;
  go();if(BODY.classList.contains('touch'))fsr();startMatch();
}
function showMenu(){
  mode='title';ph='';paused=false;clearKeys();BODY.classList.remove('playing');
  ov('pauseOv',false);ov('endOv',false);ov('lobby',false);ov('menu',true);setBanner('');showCombo(0);
  $('hintBar').classList.remove('on');round();ph='';pick(dif);
}
var LR=[['TOTAL XP','xp'],['MATCHES','m'],['VICTORIES','w'],['WIN RATE','wr'],['BEST COMBO','c'],['TOTAL HITS','h'],['DAMAGE DEALT','d']];
var RK=['EMBER INITIATE','EMBERBOUND','BLADE ADEPT','FLAME WARDEN','ASH SLAYER','OBSIDIAN KNIGHT','VEXORIS LORD'];
function lvOf(x){var l=1;while(x>=800*l){x-=800*l;l++}return{l:l,c:x,n:800*l}}
function buildLobby(){
  var h='<h4>COMBAT RECORD</h4>';LR.forEach(function(r){h+='<div class="lr"><span>'+r[0]+'</span><b id="lr_'+r[1]+'">0</b></div>'});$('lbStats').innerHTML=h;
}
function refreshLobby(){
  var p=SV.pro,v=lvOf(p.xp);fixSel();$('lbName').textContent=pname();applyName();
  $('lbLv').textContent='LV '+v.l;$('lbRank').textContent=RK[Math.min(RK.length-1,(v.l-1)>>1)];
  $('lbXpf').style.width=(v.c/v.n*100)+'%';$('lbXpT').textContent=v.c+' / '+v.n+' XP  \u00b7  NEXT LEVEL';
  var o={xp:p.xp,m:p.m,w:p.w,wr:(p.m?Math.round(p.w/p.m*100):0)+'%',c:p.c,h:p.h,d:p.d};
  for(var k in o)$('lr_'+k).textContent=o[k];
}
var cuOn=false,cuTab=0,cuIc=0;
function cuIcon(k,it){
  var id='cg'+(cuIc++),s='<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">',h,m,o,c;
  if(k=='chr'){
    var A=it.A,B=it.B,sc='#5ec1f2',hs=it.hd;
    s+='<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+A[1]+'"/><stop offset=".55" stop-color="'+A[0]+'"/><stop offset="1" stop-color="'+A[2]+'"/></linearGradient></defs>';
    if(hs=='scarf')s+='<path d="M14 40c-8 2-10 9-8 15 3-5 8-7 13-7z" fill="'+sc+'"/>';
    if(hs=='tail')s+='<path d="M44 18c14-2 16 14 8 26 1-10-3-16-11-17z" fill="'+A[1]+'"/>';
    if(hs=='hood')s+='<path d="M10 40c0-18 8-34 22-34s22 16 22 34c-6-8-12-12-22-12s-16 4-22 12z" fill="'+A[0]+'" stroke="'+A[1]+'" stroke-width="1.5"/>';
    if(hs=='horn')s+='<path d="M21 20c-8-1-13-8-13-16 5 4 11 7 17 9z" fill="#e9e2cc"/><path d="M43 20c8-1 13-8 13-16-5 4-11 7-17 9z" fill="#e9e2cc"/>';
    s+='<path d="M7 63c0-15 11-22 25-22s25 7 25 22z" fill="url(#'+id+')" stroke="'+A[1]+'" stroke-width="1.5"/>';
    s+='<circle cx="32" cy="27" r="13" fill="'+B[1]+'" stroke="'+A[1]+'" stroke-width="1.5"/>';
    if(hs=='helm')s+='<path d="M19 26a13 13 0 0 1 26 0z" fill="'+A[1]+'"/><path d="M32 13c9-9 20-6 24 3-9-3-15-1-20 4z" fill="'+sc+'"/>';
    s+='<ellipse cx="35" cy="28" rx="7.5" ry="5" fill="#b4d5e5"/><rect x="33" y="26.8" width="7" height="2.4" fill="#b3e2f9"/>';
    if(hs=='scarf')s+='<path d="M19 41c8 6 18 6 26 0l-1 6c-8 4-16 4-24 0z" fill="'+sc+'"/>';
  }else if(k=='swd'){
    s+='<defs><linearGradient id="'+id+'" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="'+it.g[2]+'"/><stop offset=".35" stop-color="'+it.g[0]+'"/><stop offset=".65" stop-color="'+it.g[3]+'"/><stop offset="1" stop-color="'+it.g[1]+'"/></linearGradient></defs>';
    s+='<path d="M23.8 41L61 3Q50 28 28.2 45z" fill="url(#'+id+')" stroke="'+it.g[5]+'" stroke-width="1"/>';
    s+='<path d="M24 45L12 58" stroke="#10161f" stroke-width="5" stroke-linecap="round"/><path d="M24 45L12 58" stroke="'+it.gs+'" stroke-width="5" stroke-dasharray="1.5 3.5" opacity=".7"/>';
    if(it.gd==1)s+='<rect x="16" y="40.5" width="20" height="5" transform="rotate(42 26 43)" fill="#0d141d" stroke="'+it.gs+'" stroke-width="1.4"/>';
    else if(it.gd==2)s+='<path d="M15 43L21 38 26 42 31 38 37 43 31 47 26 44 21 47z" transform="rotate(42 26 43)" fill="#0d141d" stroke="'+it.gs+'" stroke-width="1.3"/>';
    else s+='<ellipse cx="26" cy="43" rx="9" ry="2.8" transform="rotate(42 26 43)" fill="#0d141d" stroke="'+it.gs+'" stroke-width="1.5"/>';
    s+='<circle cx="10.5" cy="60" r="3.6" fill="'+it.pm+'"/>';
  }else if(k=='skin'){
    s+='<circle cx="32" cy="34" r="22" fill="'+it.gl+'" opacity=".16"/><path d="M32 8c3 11 16 14 16 29a16 16 0 0 1-32 0c0-7 4-11 8-14 0 7 4 10 7 10-1-9-2-17 1-25z" fill="'+it.gl+'"/><path d="M32 30c2 7 8 9 8 17a8 8 0 0 1-16 0c0-4 2-6 4-8 0 4 2 5 4 5z" fill="#fff" opacity=".75"/>';
  }else if(k=='thm'){
    h=it.h;
    s+='<rect x="6" y="9" width="52" height="46" rx="4" fill="'+rg('#0b1018',h)+'" stroke="'+rg('#387390',h)+'" stroke-width="2"/>';
    s+='<rect x="12" y="15" width="40" height="7" fill="'+rg('#5ec1f2',h)+'"/><rect x="12" y="27" width="26" height="4" fill="'+rg('#84cff5',h)+'" opacity=".85"/><rect x="12" y="35" width="32" height="4" fill="'+rg('#c1d1d9',h)+'" opacity=".5"/><circle cx="46" cy="46" r="5" fill="'+rg('#5ec1f2',h)+'"/>';
  }else if(k=='trl'){
    m=it.m;
    if(m==2)s+='<defs><linearGradient id="'+id+'" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ff5a5a"/><stop offset=".25" stop-color="#ffd24a"/><stop offset=".5" stop-color="#5aff8a"/><stop offset=".75" stop-color="#4ac8ff"/><stop offset="1" stop-color="#c06bff"/></linearGradient></defs>';
    o=m==1?'#ff9a3c':m==2?'url(#'+id+')':m==3?'#2a1650':'#84cff5';c=m==1?'#fff0c8':m==2?'#ffffff':m==3?'#b79cff':'#def2fc';
    s+='<path d="M8 52Q26 8 58 20" fill="none" stroke="'+o+'" stroke-width="9" stroke-linecap="round" opacity=".75"/><path d="M8 52Q26 8 58 20" fill="none" stroke="'+c+'" stroke-width="2.6" stroke-linecap="round"/>';
  }
  return s+'</svg>';
}
function cuInfo(i){
  var tab=CUT[cuTab],it=tab.a[i],lk=(it.lv||1)>lvOf(SV.pro.xp).l,h='<h4>'+it.n+'</h4><p>'+(it.t||'')+'</p>';
  if(tab.k=='chr'){
    h+='<div class="perk">'+it.perk+'</div><div class="dstats">';
    [['SPEED',0],['POWER',1],['GUARD',2],['STAMINA',3]].forEach(function(r){h+='<div class="row"><span>'+r[0]+'</span>'+dots(it.dots[r[1]])+'</div>'});
    h+='</div>';
  }else if(tab.k=='thm')h+='<div class="perk">RECOLOURS THE MENUS, HUD AND ARENA</div>';
  else h+='<div class="perk">COSMETIC \u00b7 NO EFFECT ON GAMEPLAY</div>';
  if(lk)h+='<div class="perk lock">LOCKED \u00b7 REACH LEVEL '+it.lv+' TO UNLOCK</div>';
  $('cuInfo').innerHTML=h;
}
function cuBuild(){
  var tab=CUT[cuTab],v=lvOf(SV.pro.xp).l,cur=Math.min(tab.a.length-1,SV.pro[tab.k]|0),h='',th='';
  CUT.forEach(function(t,i){th+='<button type="button" data-t="'+i+'" class="'+(i===cuTab?'on':'')+'">'+t.t+'</button>'});
  $('cuTabs').innerHTML=th;
  tab.a.forEach(function(it,i){var lk=(it.lv||1)>v;
    h+='<button type="button" class="cuc'+(i===cur?' sel':'')+(lk?' lk':'')+'" data-i="'+i+'">'+cuIcon(tab.k,it)+'<span class="cn">'+it.n+'</span><em>'+(lk?'LOCKED \u00b7 LV '+it.lv:(i===cur?'EQUIPPED':'&nbsp;'))+'</em></button>'});
  $('cuGrid').innerHTML=h;cuInfo(cur);
}
function cuPick(i){
  var tab=CUT[cuTab],it=tab.a[i];
  if((it.lv||1)>lvOf(SV.pro.xp).l){snd(150,.12,'square',.08);cuInfo(i);return}
  if((SV.pro[tab.k]|0)===i)return;
  SV.pro[tab.k]=i;save();snd(620,.12,'triangle',.08);
  if(tab.k=='thm')applyTheme();
  if(tab.k=='chr')applyChar();
  if(mode==='lobby'&&P&&P.st=='idle')set(P,'sw');
  cuBuild();
}
function openCust(){go();cuOn=true;fixSel();$('lobby').classList.add('cu');ov('cust',true);cuBuild()}
function closeCust(){cuOn=false;ov('cust',false);$('lobby').classList.remove('cu');save()}
function initCust(){
  var g=$('cuGrid'),cl=function(e,q){return e.target&&e.target.closest?e.target.closest(q):null};
  $('cuTabs').addEventListener('click',function(e){var b=cl(e,'button');if(!b)return;cuTab=+b.getAttribute('data-t');snd(500,.06,'triangle',.05);cuBuild()});
  g.addEventListener('click',function(e){var b=cl(e,'.cuc');if(b)cuPick(+b.getAttribute('data-i'))});
  g.addEventListener('mouseover',function(e){var b=cl(e,'.cuc');if(b)cuInfo(+b.getAttribute('data-i'))});
  g.addEventListener('mouseleave',function(){var t=CUT[cuTab];cuInfo(Math.min(t.a.length-1,SV.pro[t.k]|0))});
}
function showLobby(){
  mode='lobby';cuOn=false;ov('cust',false);$('lobby').classList.remove('cu');ph='';paused=false;clearKeys();BODY.classList.remove('playing');
  ov('pauseOv',false);ov('endOv',false);ov('menu',false);ov('poster',false);ov('splash',false);ov('lobby',true);setBanner('');showCombo(0);
  $('hintBar').classList.remove('on');round();ph='';refreshLobby();
}
function openDiff(){go();if(BODY.classList.contains('touch'))fsr();showMenu()}

/* ---------- XP ---------- */
function awardXP(won){
  var p=SV.pro,b=lvOf(p.xp),m=[1,1.2,1.4,1.6][dif],r=[['MATCH PLAYED',20]];
  if(won)r.push(['VICTORY',60]);
  if(wins[0])r.push(['ROUNDS WON \u00d7'+wins[0],wins[0]*15]);
  if(stat.hits)r.push(['HITS LANDED \u00d7'+stat.hits,Math.min(60,Math.round(stat.hits/4))]);
  if(stat.max>1)r.push(['BEST COMBO \u00d7'+stat.max,Math.min(30,stat.max*3)]);
  if(stat.par)r.push(['PARRIES \u00d7'+stat.par,Math.min(40,stat.par*8)]);
  if(stat.dod)r.push(['DODGES \u00d7'+stat.dod,Math.min(30,stat.dod*5)]);
  if(stat.dmg)r.push(['DAMAGE DEALT '+stat.dmg,Math.round(stat.dmg/50)]);
  var s=0;r.forEach(function(x){s+=x[1]});var tot=Math.round(s*m);
  p.xp+=tot;p.m++;if(won)p.w++;p.h+=stat.hits;p.d+=stat.dmg;if(stat.max>p.c)p.c=stat.max;
  return{r:r,m:m,tot:tot,b:b,a:lvOf(p.xp)};
}
function countUp(el,to,ms,pre){var t0=performance.now();(function f(n){var k=Math.min(1,(n-t0)/ms);el.textContent=pre+Math.round(to*(1-Math.pow(1-k,3)));if(k<1)raf(f)})(t0)}
function showXP(xr){
  var h='',i=0,f=$('xpBarF'),up=xr.a.l>xr.b.l;
  xr.r.forEach(function(x){h+='<div class="xr" style="animation-delay:'+(.5+i*.12).toFixed(2)+'s"><span>'+x[0]+'</span><b>+'+x[1]+'</b></div>';i++});
  if(xr.m!==1)h+='<div class="xr mul" style="animation-delay:'+(.5+i*.12).toFixed(2)+'s"><span>DIFFICULTY BONUS</span><b>\u00d7'+xr.m+'</b></div>';
  $('xpRows').innerHTML=h;countUp($('xpTot'),xr.tot,1200,'+');
  var nw=[],lab={swd:'SWORD',skin:'FLAME',trl:'TRAIL'};
  CUT.forEach(function(t){if(!lab[t.k])return;t.a.forEach(function(it){if(it.lv>xr.b.l&&it.lv<=xr.a.l)nw.push(it.n+' '+lab[t.k])})});
  $('xpUnlock').classList.remove('on');$('xpUnlock').textContent=nw.length?'UNLOCKED  \u00b7  '+nw.join('  \u00b7  '):'';
  $('xpLvUp').classList.remove('on');$('xpLv').textContent='LEVEL '+xr.b.l;$('xpNum').textContent=xr.a.c+' / '+xr.a.n+' XP';
  f.style.transition='none';f.style.width=(xr.b.c/xr.b.n*100)+'%';void f.offsetWidth;
  setTimeout(function(){
    f.style.transition='width .9s ease';f.style.width=up?'100%':(xr.a.c/xr.a.n*100)+'%';
    if(up)setTimeout(function(){
      $('xpLv').textContent='LEVEL '+xr.a.l;$('xpLvUp').classList.add('on');$('xpUnlock').classList.add('on');snd(660,.4,'triangle',.12);
      f.style.transition='none';f.style.width='0%';void f.offsetWidth;f.style.transition='width .7s ease';f.style.width=(xr.a.c/xr.a.n*100)+'%';
    },950);
  },700);
}
function initJoy(){
  var j=$('joy'),kn=$('joyKnob'),pid=null,hd={};
  function sk(c,on){if(on){if(!hd[c]){hd[c]=1;pressKey(c)}}else if(hd[c]){hd[c]=0;K[c]=0}}
  function rel(){pid=null;['KeyA','KeyD','KeyW','KeyL'].forEach(function(c){sk(c,0)});kn.style.transform='translate(0,0)'}
  function mv(e){
    var r=j.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),sx=ROT?dy:dx,sy=ROT?-dx:dy,m=r.width/2*.62,l=Math.hypot(sx,sy)||1,k=Math.min(1,m/l),nx=sx*k,ny=sy*k;
    kn.style.transform='translate('+(nx/CS)+'px,'+(ny/CS)+'px)';
    sk('KeyD',nx>m*.3);sk('KeyA',nx<-m*.3);sk('KeyW',ny<-m*.55);sk('KeyL',ny>m*.55);
  }
  j.addEventListener('pointerdown',function(e){e.preventDefault();go();pid=e.pointerId;try{j.setPointerCapture(pid)}catch(x){}mv(e)});
  j.addEventListener('pointermove',function(e){if(e.pointerId===pid)mv(e)});
  ['pointerup','pointercancel','lostpointercapture'].forEach(function(v){j.addEventListener(v,rel)});
}
/* ---------- lobby (2D hero) ---------- */
function stage(){X.drawImage(BG,0,0,W,H);dyn()}
function drawLobby(){
  var cx=W/2,gy=G+56,g;
  stage();X.fillStyle='rgba(2,5,9,.35)';X.fillRect(0,0,W,H);
  g=X.createRadialGradient(cx,gy,10,cx,gy,270);g.addColorStop(0,tc('#67c4f3',.5));g.addColorStop(1,tc('#4cb9f0',0));X.fillStyle=g;X.fillRect(cx-280,gy-120,560,240);
  X.fillStyle='#05090e';X.beginPath();X.ellipse(cx,gy+10,176,36,0,0,7);X.fill();
  g=X.createLinearGradient(0,gy-30,0,gy+30);g.addColorStop(0,tc('#192a41'));g.addColorStop(1,tc('#070c14'));X.fillStyle=g;X.beginPath();X.ellipse(cx,gy,170,33,0,0,7);X.fill();
  X.strokeStyle=tc('#5ec1f2');X.lineWidth=2;X.shadowColor=tc('#42b6f0');X.shadowBlur=16;X.beginPath();X.ellipse(cx,gy,170,33,0,0,7);X.stroke();X.shadowBlur=0;
  X.setLineDash([12,9]);X.lineDashOffset=-T*26;X.strokeStyle=tc('#b1e1f9',.55);X.lineWidth=1.5;X.beginPath();X.ellipse(cx,gy,142,27,0,0,7);X.stroke();X.setLineDash([]);
  X.fillStyle='rgba(0,0,0,.55)';X.beginPath();X.ellipse(cx,gy+2,70,12,0,0,7);X.fill();
  X.save();X.translate(cx,gy-4);X.scale(1.9,1.9);X.translate(-P.x,-G);fig(P);X.restore();
  drawEmbers();X.fillStyle=VG;X.fillRect(0,0,W,H);
}
var lt=0;
function lobbyTick(dt){lt+=dt;if(lt>4.5){lt=0;if(P.st=='idle')set(P,'sw')}}
/* ---------- intro: black VELOCITY splash -> poster + loading bar -> lobby ---------- */
var IN={ph:'',t0:0,dur:6500,tip:-1};
var TIPS_L2=['GUARD BLOCKS SLASHES. KICKS BREAK THROUGH.','EVERY STRIKE SPENDS STAMINA. PACE YOURSELF.','TAP GUARD AT IMPACT TO PARRY. DASH TO DODGE.','HARDER DIFFICULTIES MULTIPLY YOUR XP.'];
function startIntro(){
  mode='splash';BODY.classList.remove('playing');round();ph='';
  ['menu','lobby','pauseOv','endOv','poster'].forEach(function(i){ov(i,false)});ov('splash',true);
  IN.ph='splash';IN.t0=0;
}
function introTick(n){
  if(IN.ph==='splash'){
    if(!IN.t0)IN.t0=n;
    if(n-IN.t0>3800){IN.ph='poster';IN.t0=n;IN.dur=6000+Math.random()*1000;mode='poster';ov('splash',false);ov('poster',true)}
  }else if(IN.ph==='poster'){
    var k=Math.min(1,(n-IN.t0)/IN.dur),p=(k*k*(3-2*k)*.55+k*.45),ti=Math.min(3,Math.floor(k*4));
    $('pBar').style.width=(p*100).toFixed(1)+'%';$('pPct').textContent=Math.round(p*100)+'%';
    $('pLd').textContent='LOADING'+'...'.slice(0,Math.floor(n/350)%4);
    if(ti!==IN.tip){IN.tip=ti;$('pTip').textContent=TIPS_L2[ti]}
    if(n-IN.t0>IN.dur+450){IN.ph='';gate()}
  }
}
function drawPoster(){
  var i,g,cx=W/2;
  stage();X.fillStyle='rgba(2,6,11,.45)';X.fillRect(0,0,W,H);
  X.save();X.globalCompositeOperation='lighter';X.lineCap='round';
  for(i=0;i<30;i++){var x=((i*173+T*(260+i%5*130))%(W+500))-250,y=30+(i*61)%470,l=90+i%4*70;
    X.strokeStyle='rgba('+(i%2?'140,211,246':'113,200,243')+','+(.1+.12*(i%3)/2).toFixed(2)+')';X.lineWidth=1+i%3;X.beginPath();X.moveTo(x,y);X.lineTo(x-l,y-l*.12);X.stroke()}
  X.restore();
  P.x=cx-105;Q.x=cx+105;P.y=Q.y=0;P.d=1;Q.d=-1;P.pose=PS.sw[1].slice();Q.pose=PS.sw[1].slice();
  X.save();X.translate(cx,G+24);X.scale(1.6,1.6);X.translate(-cx,-G);
  [P,Q].forEach(function(f){X.fillStyle='rgba(0,0,0,.6)';X.beginPath();X.ellipse(f.x,G+6,48,9,0,0,7);X.fill()});
  fig(Q);fig(P);
  X.save();X.globalCompositeOperation='lighter';var fx=cx,fy=G-112,r=80+12*Math.sin(T*9);
  g=X.createRadialGradient(fx,fy,2,fx,fy,r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.3,'rgba(159,218,247,.6)');g.addColorStop(1,'rgba(85,189,241,0)');X.fillStyle=g;X.fillRect(fx-r,fy-r,r*2,r*2);
  X.strokeStyle='rgba(222,242,252,.8)';X.lineWidth=1.5;
  for(i=0;i<10;i++){var a=i*Math.PI/5+T*.6,L=i%2?55:100;X.beginPath();X.moveTo(fx+Math.cos(a)*14,fy+Math.sin(a)*14);X.lineTo(fx+Math.cos(a)*L,fy+Math.sin(a)*L);X.stroke()}
  X.restore();X.restore();
  drawEmbers();X.fillStyle=VG;X.fillRect(0,0,W,H);
}
function setPause(on){
  if(on){if(mode!=='fight'||paused)return;paused=true;clearKeys();ov('pauseOv',true)}
  else{if(!paused)return;paused=false;ov('pauseOv',false);last=performance.now()}
}
function finish(){
  var won=wins[0]>1,d=dif;mode='over';ph='';
  if(won){SV.cur[d]++;if(SV.cur[d]>SV.best[d])SV.best[d]=SV.cur[d]}else SV.cur[d]=0;
  var xr=awardXP(won);
  save();
  BODY.classList.remove('playing');setBanner('');showCombo(0);$('hintBar').classList.remove('on');
  var t=$('endTitle');t.textContent=won?'VICTORY':'DEFEAT';t.className=won?'win':'lose';
  $('endSub').textContent=(won?'AI COMPANION FALLS':pname().toUpperCase()+' FALLS')+'  \u00b7  '+wins[0]+' \u2013 '+wins[1];
  $('sRnd').textContent=wins[0];$('sHits').textContent=stat.hits;$('sCombo').textContent=stat.max;$('sDmg').textContent=stat.dmg;
  $('streakLine').textContent='WIN STREAK '+SV.cur[d]+'   \u00b7   BEST '+SV.best[d]+'   \u00b7   '+DN[d].n;
  var pool=d==3?(won?['Impossible conquered. Few duelists ever do it.']:['Parry his slash, dash through his blast, then strike back.']):won?TIPS_W:TIPS_L;
  $('endTip').textContent=pool[Math.floor(Math.random()*pool.length)];
  lock=performance.now()+700;ov('endOv',true);showXP(xr);sting(won);
}
function endRound(){
  if(win)wins[win==P?0:1]++;rd++;
  if(wins[0]>1||wins[1]>1)finish();else round();
}
function inp(){
  var r={dsh:E.KeyI||E.ShiftLeft||E.ShiftRight,l:K.KeyA||K.ArrowLeft,r:K.KeyD||K.ArrowRight,b:K.KeyL||K.KeyS||K.ArrowDown,j:E.KeyW||E.ArrowUp||E.Space,s:E.KeyJ||E.KeyZ,k:E.KeyK||E.KeyX,e:E.KeyE};
  for(var c in E)E[c]=0;return r;
}
function tick(now){
  var raw=(now-last)/1000,dt=Math.min(.033,raw);last=now;
  if(paused||rotBlock)return;
  T+=dt;
  if(raw<.5){fa+=raw;if(++fn>=90){if(fa/fn>.026&&perfCap>1&&SC>1){perfCap=Math.max(1,perfCap-.5);fit()}fa=0;fn=0}}
  pc+=dt;if(mode==='lobby')lobbyTick(dt);
  parts.forEach(function(q){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=900*dt;q.l-=dt});parts=parts.filter(function(q){return q.l>0});
  nums.forEach(function(n){n.y-=46*dt;n.l-=dt});nums=nums.filter(function(n){return n.l>0});
  embers.forEach(function(e){e.y+=e.vy*dt;e.x+=Math.sin(T*1.3+e.p)*14*dt;if(e.y<-8){e.y=H+8;e.x=Math.random()*W}});
  rings.forEach(function(r){r.l-=dt});rings=rings.filter(function(r){return r.l>0});
  [P,Q].forEach(function(f){if(f&&f.gh){f.gh.forEach(function(g){g.a-=dt*4.5});f.gh=f.gh.filter(function(g){return g.a>0})}});
  waves.forEach(function(w){w.l-=dt});waves=waves.filter(function(w){return w.l>0});
  if(flash>0)flash=Math.max(0,flash-dt*1.6);
  if(hintT>0){hintT-=dt;if(hintT<=0)$('hintBar').classList.remove('on')}
  if(comboT>0){comboT-=dt;if(comboT<=0){combo=0;showCombo(0)}}
  if(mode=='fight'){
    var gap=Math.abs(P.x-Q.x),tz=1.04+Math.max(0,520-gap)/520*.14,tx=(P.x+Q.x)/2,ty=H/2+30,kk;
    if(ph=='ko'&&win){var ls=win==P?Q:P;tz=1.4;tx=ls.x;ty=G-80}
    kk=Math.min(1,dt*(ph=='ko'?3:5));cam.z+=(tz-cam.z)*kk;cam.x+=(tx-cam.x)*kk;cam.y+=(ty-cam.y)*kk;
  }
  if(hs>0){hs-=dt;return}
  var sd=dt*ts,pl=mode=='fight'&&ph=='play';
  step(P,Q,pl?inp():{},sd);step(Q,P,pl?ai(Q,P,sd):{},sd*DF[dif].s);
  var ovl=56-Math.abs(P.x-Q.x);
  if(ovl>0&&P.y>-60&&Q.y>-60){var sg=P.x<Q.x?-1:1;P.x+=sg*ovl/2;Q.x-=sg*ovl/2}
  P.x=Math.max(50,Math.min(W-50,P.x));Q.x=Math.max(50,Math.min(W-50,Q.x));
  if(mode=='fight'){
    if(ph=='intro'){
      if(pc>1.9){ph='play';pc=0;for(var c in E)E[c]=0}
    }else if(ph=='play'){
      tm-=dt;
      if(tm<=0){tm=0;tu=1;win=P.hp>Q.hp?P:Q.hp>P.hp?Q:0;ph='ko';pc=0;ts=1}
    }else if(ph=='ko'&&pc>2.2)endRound();
  }
}

/* ================= drawing ================= */
function flame(x,y,sc){
  var t=T*9,cs=['rgba(66,182,240,.75)','rgba(94,193,242,.85)','rgba(205,236,251,.95)'];
  for(var n=0;n<3;n++){
    var w=(22-n*6)*sc,h=(50-n*14)*sc*(1+.14*Math.sin(t+n*2+x)),sw=Math.sin(t*.7+n+x)*5;
    X.fillStyle=cs[n];X.beginPath();X.moveTo(x-w,y);X.quadraticCurveTo(x-w*1.1,y-h*.5,x+sw,y-h);X.quadraticCurveTo(x+w*1.1,y-h*.5,x+w,y);X.fill();
  }
}
function dyn(){
  var i,g,fl=.9+.1*Math.sin(T*5);rays();
  [W*.07,W*.93].forEach(function(x){
    X.save();X.globalCompositeOperation='lighter';
    g=X.createRadialGradient(x,G-150,8,x,G-150,150);g.addColorStop(0,'rgba(255,215,150,'+(.35*fl).toFixed(3)+')');g.addColorStop(1,'rgba(255,215,150,0)');
    X.fillStyle=g;X.fillRect(x-150,G-300,300,300);X.restore();
    X.fillStyle='#07102a';X.fillRect(x-4,G-125,8,125);X.fillRect(x-24,G-190,48,9);X.fillRect(x-24,G-127,48,9);
    X.fillStyle='#ffe6b0';X.beginPath();X.ellipse(x,G-154,27,29,0,0,7);X.fill();
    X.fillStyle='rgba(120,60,30,.35)';for(var n=-2;n<=2;n++)X.fillRect(x-25,G-155+n*10,50,1.5);
  });
  /* falling petals */
  X.fillStyle='rgba(205,232,255,.8)';
  for(i=0;i<28;i++){var px=((i*173+T*(22+i%5*8))%(W+60))-30,py=((i*97+T*(30+i%4*9))%(G+20))-10;
    X.beginPath();X.ellipse(px+Math.sin(T*1.4+i)*18,py,5,2.6,T+i,0,7);X.fill()}
}
function drawEmbers(){
  X.save();X.globalCompositeOperation='lighter';
  embers.forEach(function(e){
    var a=.35+.35*Math.sin(T*3+e.p);X.fillStyle='rgba(255,'+(110+Math.floor(e.s*40))+',40,'+a.toFixed(2)+')';
    X.beginPath();X.arc(e.x,e.y,e.s,0,7);X.fill();
  });
  X.restore();
}
/* ---------- VEXORIS graphics pass: light shafts, fog, auras, dash ghosts, bloom, grading ---------- */
var BLC=[[8,.28],[3,.14]].map(function(b){var c=document.createElement('canvas');return{c:c,x:c.getContext('2d'),k:b[0],a:b[1]}});
function rays(){X.save();X.globalCompositeOperation='lighter';for(var i=0;i<6;i++){var x=W*(.1+i*.17)+Math.sin(T*.25+i*1.7)*34,w=36+i%3*28,g=X.createLinearGradient(x,0,x-150,G);
  g.addColorStop(0,'rgba(130,205,255,'+(.085+.035*Math.sin(T*.7+i*2)).toFixed(3)+')');g.addColorStop(1,'rgba(130,205,255,0)');
  X.fillStyle=g;X.beginPath();X.moveTo(x,0);X.lineTo(x+w,0);X.lineTo(x+w-190,G);X.lineTo(x-190,G);X.fill()}X.restore()}
function fog(){X.save();X.globalCompositeOperation='lighter';for(var i=0;i<3;i++){var x=((T*(13+i*8)+i*440)%(W+760))-380,g=X.createRadialGradient(x,G-6,8,x,G-6,320);
  g.addColorStop(0,'rgba(90,165,225,.12)');g.addColorStop(1,'rgba(90,165,225,0)');X.fillStyle=g;X.fillRect(x-320,G-150,640,190)}X.restore()}
function aura(){[P,Q].forEach(function(f){var c=f.me?'90,190,255':'255,70,80',g=X.createRadialGradient(f.x,G+6,2,f.x,G+6,100);
  g.addColorStop(0,'rgba('+c+',.3)');g.addColorStop(1,'rgba('+c+',0)');X.save();X.globalCompositeOperation='lighter';X.fillStyle=g;X.fillRect(f.x-100,G-94,200,200);X.restore()})}
function ghosts(){[P,Q].forEach(function(f){if(!f.gh)return;f.gh.forEach(function(g){var ox=f.x,oy=f.y;f.x=g.x;f.y=g.y;X.save();X.globalCompositeOperation='lighter';X.globalAlpha=g.a*.35;fig(f);X.restore();f.x=ox;f.y=oy})})}
function post(){
  var w=C.width,h=C.height,g;X.save();X.setTransform(1,0,0,1,0,0);X.imageSmoothingEnabled=true;
  BLC.forEach(function(b){var bw=Math.max(8,w/b.k|0),bh=Math.max(8,h/b.k|0);if(b.c.width!==bw){b.c.width=bw;b.c.height=bh}b.x.drawImage(C,0,0,bw,bh)});
  X.globalCompositeOperation='screen';BLC.forEach(function(b){X.globalAlpha=b.a;X.drawImage(b.c,0,0,w,h)});
  X.globalAlpha=1;X.globalCompositeOperation='soft-light';g=X.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'rgba(40,110,255,.28)');g.addColorStop(.6,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(255,120,50,.22)');X.fillStyle=g;X.fillRect(0,0,w,h);
  X.restore()}
function draw(){
  if(CALM){if(flash>.06)flash=.06;if(shake>5)shake=5}X.setTransform(SC*Z,0,0,SC*Z,0,0);X.imageSmoothingEnabled=true;if(X.imageSmoothingQuality)X.imageSmoothingQuality='high';
  if(mode==='lobby'){drawLobby();post();return}
  if(mode==='poster'){drawPoster();post();return}
  if(mode==='splash'){X.fillStyle='#000000';X.fillRect(0,0,W,H);return}
  X.save();
  if(shake>0){X.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake*=.88;if(shake<.5)shake=0}
  if(mode==='fight'){var z=cam.z,hw=W/(2*z),hh=H/(2*z),cx=Math.max(hw,Math.min(W-hw,cam.x)),cy=Math.max(hh,Math.min(H-hh,cam.y));
    X.translate(W/2,H/2);X.scale(z,z);X.translate(-cx,-cy)}
  X.drawImage(BG,0,0,W,H);dyn();
  [P,Q].forEach(function(f){X.fillStyle='rgba(0,0,0,.6)';X.beginPath();X.ellipse(f.x,G+6,46+f.y*.2,9,0,0,7);X.fill()});
  X.fillStyle=FG;X.fillRect(0,G-70,W,78);aura();fog();
  X.save();X.beginPath();X.rect(0,G+6,W,H);X.clip();X.translate(0,2*(G+6));X.scale(1,-1);X.globalAlpha=.2;fig(Q);fig(P);X.restore();
  ghosts();fig(Q);fig(P);
  [P,Q].forEach(function(f){if(f.st=='bz'&&f.t<AT.bz[0]){var j=skel(f),r=20+70*f.t/AT.bz[0],g=X.createRadialGradient(j.tip[0],j.tip[1],2,j.tip[0],j.tip[1],r);
    X.save();X.globalCompositeOperation='lighter';g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.4,'rgba(255,214,120,.6)');g.addColorStop(1,'rgba(255,170,60,0)');X.fillStyle=g;X.fillRect(j.tip[0]-r,j.tip[1]-r,r*2,r*2);X.restore()}});
  waves.forEach(function(w){var k=1-w.l/w.m,fx=w.x+w.d*(50+k*440),g=X.createRadialGradient(fx,G-90,4,fx,G-90,150),n;
    X.save();X.globalCompositeOperation='lighter';X.globalAlpha=Math.min(1,w.l/w.m*1.6);
    g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.35,'rgba(255,214,120,.7)');g.addColorStop(1,'rgba(255,170,60,0)');
    X.fillStyle=g;X.beginPath();X.ellipse(fx,G-90,60+k*30,150,0,0,7);X.fill();
    X.strokeStyle='rgba(255,236,170,.8)';X.lineWidth=4;
    for(n=0;n<5;n++){X.beginPath();X.moveTo(fx-w.d*(90+n*20),G-190+n*50);X.lineTo(fx-w.d*10,G-190+n*50+(n-2)*4);X.stroke()}
    X.restore()});
  X.save();X.globalCompositeOperation='lighter';X.lineCap='round';parts.forEach(function(q){X.globalAlpha=Math.min(1,q.l*3);X.strokeStyle=q.c;X.lineWidth=2.4;X.beginPath();X.moveTo(q.x,q.y);X.lineTo(q.x-q.vx*.028,q.y-q.vy*.028);X.stroke()});X.restore();X.globalAlpha=1;
  X.textAlign='center';X.lineWidth=4;X.strokeStyle='rgba(0,0,0,.7)';X.font='900 24px Cinzel,Impact,"Arial Black",sans-serif';
  nums.forEach(function(n){X.globalAlpha=Math.min(1,n.l*2.5);X.strokeText(n.v,n.x,n.y);X.fillStyle=n.c;X.fillText(n.v,n.x,n.y)});X.globalAlpha=1;
  X.save();X.globalCompositeOperation='lighter';
  rings.forEach(function(r){var k=r.l/r.m;X.strokeStyle='rgba('+r.c+','+(k*.9).toFixed(2)+')';X.lineWidth=1+4*k;X.beginPath();X.ellipse(r.x,r.y,10+(1-k)*80,6+(1-k)*58,0,0,7);X.stroke()});
  X.restore();
  drawEmbers();
  X.restore();
  X.fillStyle=VG;X.fillRect(0,0,W,H);
  if(flash>0){X.fillStyle='rgba(214,239,252,'+flash.toFixed(3)+')';X.fillRect(0,0,W,H)}
  post();
}

/* ================= HUD (DOM) ================= */
var hc={},pipsDone='';
function setW(id,pct){var v=Math.max(0,Math.min(100,pct)).toFixed(1);if(hc[id]!==v){hc[id]=v;$(id).style.width=v+'%'}}
function hudUpdate(dt){
  var fs=[P,Q],i;
  for(i=0;i<2;i++){
    var f=fs[i];
    if(f.hp>=gv[i])gv[i]=f.hp;else{if(gd[i]>0)gd[i]-=dt;else gv[i]=Math.max(f.hp,gv[i]-.55*MH*dt)}
  }
  setW('hpPf',P.hp/MH*100);setW('hpPg',gv[0]/MH*100);setW('hpEf',Q.hp/MH*100);setW('hpEg',gv[1]/MH*100);
  setW('blPf',P.sg>0?P.sg/SGT*100:P.bm);setW('blEf',Q.sg>0?Q.sg/SGT*100:Q.bm);var be=Q.sg>0?'surge':Q.bm>=100?'ready':'';if(hc.be!==be){hc.be=be;$('blE').className='blast '+be}
  var bz=P.sg>0?'surge':P.bm>=100?'ready':'';
  if(hc.bz!==bz){hc.bz=bz;$('blP').className='blast '+bz;$('blT').textContent=bz=='surge'?'SWORD SURGE':bz=='ready'?'BLAST \u00b7 E':'BLAST';
    var tb=document.querySelector('.tbtn[data-k=e]');if(tb)tb.classList[bz=='ready'?'add':'remove']('rdy')}
  setW('stPf',P.sp);setW('stEf',Q.sp);
  $('barP').classList[P.hp<=MH*.3?'add':'remove']('low');$('barE').classList[Q.hp<=MH*.3?'add':'remove']('low');
  var tv=String(Math.ceil(tm));if(hc.t!==tv){hc.t=tv;$('timerV').textContent=tv}
  $('timerV').className=(tm<=10&&ph=='play')?'hot':'';
  var pk=wins[0]+'-'+wins[1];
  if(pk!==pipsDone){pipsDone=pk;
    [['pipsP',wins[0]],['pipsE',wins[1]]].forEach(function(p){
      Array.prototype.forEach.call($(p[0]).children,function(e,n){if(n<p[1])e.classList.add('won');else e.classList.remove('won')})});
  }
  if(mode=='fight'){
    if(ph=='intro'){
      if(pc<1.2)setBanner('r'+rd,'ROUND '+rd,wins[0]==1&&wins[1]==1?'FINAL ROUND':'BEST OF THREE','');
      else setBanner('fight','FIGHT!','','fight');
    }else if(ph=='play')setBanner('');
    else if(ph=='ko')setBanner('ko'+rd,tu?'TIME UP':'K.O.',win?(win==P?pname().toUpperCase()+' PREVAILS':'AI COMPANION PREVAILS'):'NO VICTOR','ko');
  }
}

/* ---------- privacy, permissions and saving consent ---------- */
var privOn=false,privT=0,CALM=(function(){var p=getJ(PK);if(p&&typeof p.calm==='boolean')return p.calm;try{return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){return false}})();
if(CALM)BODY.classList.add('calm');
function setCalm(v){CALM=!!v;BODY.classList[CALM?'add':'remove']('calm');if(SAVEOK)wr(PK,{calm:CALM})}
function openPriv(first){privOn=true;$('privK').textContent=first?'BEFORE YOU PLAY':'SAVING IS '+(SAVEOK?'ON':'OFF');$('privCalm').checked=CALM;
  $('privYes').style.display=(first||!SAVEOK)?'':'none';$('privNo').style.display=(first||SAVEOK)?'':'none';
  $('privYes').textContent=first?'ACCEPT & SAVE':'TURN SAVING ON';$('privNo').textContent=first?'PLAY WITHOUT SAVING':'TURN SAVING OFF';
  $('privBtns2').style.display=first?'none':'';$('privDel').textContent='ERASE ALL MY DATA';privT=0;ov('privOv',true)}
function closePriv(){privOn=false;ov('privOv',false);if(mode==='poster')showLobby()}
function choose(v){go();CONS={v:1,s:v,t:Date.now()};SAVEOK=!!v;wr(CK,CONS);CAN=SAVEOK&&wr(PK,{calm:CALM});if(SAVEOK)save();paint();closePriv()}
function gate(){if(CONS)showLobby();else{$('pLd').textContent='READY';openPriv(true)}}
$('privYes').addEventListener('click',function(){choose(1)});$('privNo').addEventListener('click',function(){choose(0)});
$('privClose').addEventListener('click',closePriv);$('privCalm').addEventListener('change',function(){setCalm(this.checked)});
$('btnPrivacy').addEventListener('click',function(){go();openPriv(false)});
$('privDel').addEventListener('click',function(){var b=this;
  if(!privT||Date.now()-privT>4000){privT=Date.now();b.textContent='TAP AGAIN TO ERASE';setTimeout(function(){if(privT&&Date.now()-privT>=3900){privT=0;b.textContent='ERASE ALL MY DATA'}},4000);return}
  try{Object.keys(localStorage).forEach(function(k){if(/^(velocity_|vexoris_|inferno_duel)/.test(k))localStorage.removeItem(k)})}catch(e){}
  try{location.reload()}catch(e){}});

/* ================= wiring & boot ================= */
var tpl=function(id,fn){$(id).addEventListener('click',function(e){fn();if(e.currentTarget.blur)e.currentTarget.blur()})};
tpl('btnFight',start);tpl('pResume',function(){setPause(false)});
tpl('pRestart',function(){paused=false;ov('pauseOv',false);mode='title';startMatch()});
tpl('pQuit',showLobby);tpl('eRematch',start);tpl('eMenu',showLobby);tpl('btnStart',openDiff);tpl('btnBack',showLobby);
tpl('btnPause',function(){setPause(!paused)});
tpl('btnCust',openCust);tpl('cuDone',closeCust);

tpl('btnAudio',function(){
  muted=!muted;$('audOn').style.display=muted?'none':'';$('audOff').style.display=muted?'':'none';
  $('audLbl').textContent=muted?'SOUND OFF':'SOUND ON';
});
window.addEventListener('resize',fit);
window.addEventListener('orientationchange',function(){setTimeout(fit,300)});

var raf=window.requestAnimationFrame||window.webkitRequestAnimationFrame||function(f){return setTimeout(function(){f(performance.now())},16)};
buildCards();initEmbers();initAccounts();applyName();initCust();
applyAll();
VG=X.createRadialGradient(W/2,H/2,H*.42,W/2,H/2,H*.98);VG.addColorStop(0,'rgba(0,0,0,0)');VG.addColorStop(1,'rgba(0,0,0,.72)');
buildLobby();initJoy();fit();startIntro();
(function loop(n){var dt=Math.min(.033,Math.max(0,(n-(loop.p||n))/1000));loop.p=n;if(!waiting)introTick(n);try{pollPad();musicTick()}catch(e){}tick(n);draw();hudUpdate(dt);raf(loop)})(performance.now());
})();
