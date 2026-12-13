'use strict';
const $=id=>document.getElementById(id);
const audio=document.querySelector('audio'),bar=document.querySelector('progress');
let epoch,slot,active,want=false,attempt=0,retry,generation=0;
for(const [h,name,,style] of shows){
 const item=document.createElement('article'),time=document.createElement('small'),title=document.createElement('strong'),genre=document.createElement('span'),box=document.createElement('div');
 time.textContent=String(h).padStart(2,'0')+':00';
 title.textContent=name;genre.textContent=style;
 box.append(title,document.createElement('br'),genre);item.append(time,box);$('list').append(item);
}
function update(){
 const now=Date.now(),hour=Math.floor(now/3600000);
 if(epoch!==hour){
  epoch=hour;slot=programme(hour);
  $('show').textContent=shows[slot.index][1];
  [...$('list').children].forEach((el,i)=>el.setAttribute('aria-current',String(i===slot.index)));
 }
 const second=(now%3600000)/1000;
 const i=slot.playlist.findIndex(item=>second<item.start+item.length);
 const item=slot.playlist[i];
 const pos=second-item.start;
 const time=clock.format(now);
 if($('clock').textContent!==time)$('clock').textContent=time;
 if(active!==item){
  active=item;
  $('track').textContent=item.title;
  $('next').textContent='Next · '+(slot.playlist[i+1]?.title||'The Penny Drop');
  if(want)tune();
 }
 bar.value=pos/item.length;
 if(want&&audio.readyState>=2&&!audio.seeking&&!audio.paused){
  if(Math.abs(audio.currentTime-pos)>2.5)audio.currentTime=pos;
  if(item.id==='coast')audio.volume=Math.min(1,Math.max(0,(item.length-pos)/3));
 }
}
function stop(){
 want=false;generation++;clearTimeout(retry);
 audio.onloadedmetadata=null;audio.onplaying=null;audio.onerror=null;
 audio.pause();audio.removeAttribute('src');audio.load();
 $('play').textContent='▶ Listen now';$('msg').textContent='';
}
function tune(){
 const token=++generation,item=active;
 clearTimeout(retry);
 $('msg').textContent='Tuning in…';
 audio.volume=1;
 audio.onloadedmetadata=()=>{
  if(token!==generation)return;
  const pos=Date.now()/1000-epoch*3600-item.start;
  if(pos>=0&&pos<item.length)audio.currentTime=pos;
 };
 function failed(err){
  if(token!==generation||!want)return;
  clearTimeout(retry);
  if(err?.name==='NotAllowedError'||++attempt>3){
   stop();$('msg').textContent='Playback interrupted. Tap Listen now to reconnect.';return;
  }
  $('msg').textContent='Signal interrupted. Retrying…';
  retry=setTimeout(tune,3500);
 }
 audio.onerror=()=>failed();
 audio.onplaying=()=>{
  if(token!==generation)return;
  clearTimeout(retry);attempt=0;$('msg').textContent='';
  if('mediaSession' in navigator&&window.MediaMetadata){
   navigator.mediaSession.metadata=new MediaMetadata({title:item.title,artist:'Dead Air FM',album:shows[slot.index][1],artwork:[{src:'games/dead-air-fm/art/booth.webp'}]});
  }
 };
 audio.src=item.src;audio.play().catch(failed);
}
function start(){
 if(want)return;
 update();attempt=0;want=true;$('play').textContent='■ Stop';tune();
}
$('play').disabled=false;
$('play').onclick=()=>want?stop():start();
audio.onended=()=>{if(want)update()};
if('mediaSession' in navigator){
 navigator.mediaSession.setActionHandler('pause',stop);
 navigator.mediaSession.setActionHandler('play',start);
}
window.addEventListener('pagehide',stop);
document.addEventListener('visibilitychange',update);
update();setInterval(update,300);
