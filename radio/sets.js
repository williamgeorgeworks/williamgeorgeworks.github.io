'use strict';
const sets=[
 [159499046,'Mickey Finn','Shabba & Spyda · Jungle Fever, 2012','50:34','eaxsound/mickey-finn-jungle-fever-vs-amazon-jungle-gathering-2012'],
 [2362527224,'Dope Ammo B2B Shroomz B2B Yi-Ching','Bass Syndicate · Riot Dubs','60:25','riotdubsrecs/dope-ammo-b2b-shroomz-b2b-yi'],
 [2380243680,'Mind Vortex','Ohlala Festival 2026 · STUDIO','53:28','wearestudio/mind-vortex-dj-set-ohlala'],
 [546662559,'Problem Central','Problem Central Mixtape','59:15','problemcentral/problem-central-mixtape'],
 [2245951817,'DJ Faydz','Rave Mix 2026','82:00','djfaydz/dj-faydz-rave-mix-2026'],
 [2365565801,'Mr Schaff','Closing set · Villa, Perth','89:44','schaff_dnb/mr-schaff-inhibit-boosted-v1'],
 [1505537800,'Riya','Goldtop guest mix #30 · Goldfat','73:23','goldfat/riya-goldtop-guest-mix-30-drum-bass'],
 [1677292752,'Process','Liquid & Rollers · November 2023','60:46','process_dnb/process-liquid-rollers-nov-23']
];
const $=id=>document.getElementById(id);
let current=0,api,frame;
function select(i){
 current=i;
 const [,artist,show,duration,path]=sets[i];
 $('show').textContent=artist;
 $('track').textContent=show+' · '+duration;
 $('direct').href='https://soundcloud.com/'+path;
 $('next').textContent=i+1<sets.length?'Next · '+sets[i+1][1]:'Last set';
 [...$('list').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
}
function closePlayer(){
 frame=null;$('deck').replaceChildren();
 $('play').textContent='▶ Load SoundCloud';
 $('msg').textContent='Choose another mix or reload this one.';
}
function load(i){
 select(i);
 const f=document.createElement('iframe');
 frame=f;
 f.title=sets[i][1]+' on SoundCloud';f.height='166';
 f.allow='autoplay; encrypted-media';
 f.src='https://w.soundcloud.com/player/?url='+encodeURIComponent('https://api.soundcloud.com/tracks/'+sets[i][0])+'&auto_play=true&color=%237054bf&show_teaser=false';
 $('deck').replaceChildren(f);
 $('play').textContent='■ Close player';
 $('msg').textContent='Press play inside SoundCloud if it doesn’t start automatically.';
 if(!api)api=new Promise(resolve=>{
  const tag=document.createElement('script');
  tag.onload=()=>resolve(window.SC?.Widget);tag.onerror=()=>resolve(null);
  tag.src='https://w.soundcloud.com/player/api.js';document.head.append(tag);
 });
 api.then(Widget=>{
  if(frame!==f)return;
  if(!Widget){$('queue').disabled=true;return}
  const w=Widget(f);
  w.bind(Widget.Events.PLAY,()=>{if(frame===f)$('msg').textContent='Playing via SoundCloud · '+sets[i][1]});
  w.bind(Widget.Events.ERROR,()=>{if(frame===f)$('msg').textContent='Set unavailable here. Try Open set or pick another mix.'});
  w.bind(Widget.Events.FINISH,()=>{
   if(frame===f&&$('queue').checked&&i+1<sets.length)load(i+1);
  });
 });
}
sets.forEach(([,artist,show,duration],i)=>{
 const b=document.createElement('button'),t=document.createElement('small'),a=document.createElement('strong'),s=document.createElement('span');
 t.textContent=duration;a.textContent=artist;s.textContent=show;
 a.append(s);b.append(t,a);$('list').append(b);
 b.onclick=()=>{load(i);$('deck').scrollIntoView({block:'center'})};
});
$('play').onclick=()=>frame?closePlayer():load(current);
$('clock').textContent='8 sets · 8 h 49 min';
select(0);
