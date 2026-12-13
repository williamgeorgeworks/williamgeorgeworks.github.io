(() => {
'use strict';
const $=id=>document.getElementById(id), day=new Date(), sting=$('sting');
const releases=[
 ['now-playing','super-chop','Super Chop','A familiar brass fanfare goes under the knife. Listen for the rhythm in the cuts.'],
 ['loco-renegades','loco-renegades','Loco meets Renegades!','Acapulco sunshine and the stomp of Renegades of Funk. Which one takes the lead?'],
 ['holiday','holiday','F*** The Holiday!','Madonna meets N.W.A. HR would like a word. Explicit, YouTube only.'],
 ['live-deck','live-deck','Live Deck Session','Watch the hands for the tiny adjustments behind a transition. Recorded at the decks.']
];
releases.forEach(([id,img,title,story],i)=>{
 const box=document.createElement('div'), flip=document.createElement('button'), link=document.createElement('a');
 const cover=new Image(); cover.src='thumb-'+img+'.jpg';cover.alt=title;
 flip.append(cover);flip.setAttribute('aria-label','Flip '+title);
 flip.onclick=()=>{if(flip.firstChild===cover)flip.textContent=story+' • DJ Incognito Science';else flip.replaceChildren(cover)};
 link.href='#'+id;link.textContent='IS-00'+(i+1)+' / '+title;
 box.append(flip,link);document.querySelector('.covers').append(box);
 if(i===day.getMonth()%4){$('monthly').href=link.href;$('monthly').textContent='This month · '+title}
});
const tracks=$('dj-playback-track'), all=[...tracks.options], load=$('dj-playback-load');
function filter(n){
 const found=all.filter(o=>o.text.toLowerCase().includes($('find').value.toLowerCase().trim()));
 tracks.replaceChildren(...found);tracks.disabled=load.disabled=!found.length;
 $('dj-playback-link').hidden=!found.length;
 $('count').textContent=' '+found.length+' matches';
 if(found.length){
  tracks.selectedIndex=n===undefined?0:n;
  tracks.dispatchEvent(new Event('change'));
 }
}
$('find').oninput=()=>{if($('dj-playback-slot').firstChild)load.click();filter()};
function cue(n){$('find').value='';filter(n);tracks.focus()}
$('daily').onclick=()=>cue(Math.floor(Date.UTC(day.getFullYear(),day.getMonth(),day.getDate())/86400000)%all.length);
const notes={
 1:'Mickey Finn, Shabba and Spyda. Follow the MCs for a minute, then switch your attention to the spaces between their lines. That’s where the drums get their say.',
 37:'Wind It Up by Nicky Allen and Daz Mclean. Try tapping a straight four on the kitchen table while the rest of the tune moves around it.',
 21:'Dope Ammo, Shroomz and Yi-Ching at Bass Syndicate. The back-to-back guessing game. Can you tell when the next DJ takes over?'
};
document.querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>{
 const n=b.dataset.track, a=document.createElement('a');a.href='#playback-2026';a.textContent='Cue tape '+n;
 a.onclick=()=>cue(n-1);$('liner').replaceChildren(notes[n]+' ',a);
});
const message=()=> $('kind').value+'\n'+$('note').value;
$('draft').onclick=()=>location.href='mailto:ferret@williamgeorgeworks.co.uk?subject='+encodeURIComponent('Dead Air FM / '+$('kind').value)+'&body='+encodeURIComponent($('note').value);
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(message());$('recipient').textContent='Copied. Send to ferret@williamgeorgeworks.co.uk'}catch{$('note').select();$('recipient').textContent='Copy the selected text and email ferret@williamgeorgeworks.co.uk'}};
let review=0;
$('cat').onclick=$('judge').onclick=()=>{$('verdict').textContent=['Arthur • Two paws out of five. The drop woke me up.','Arthur • I sat on the mixer and improved the arrangement considerably.','Reggie has filed a noise complaint. Arthur has eaten it. Try the star above the aerial.'][review++%3]};
$('signal').onclick=()=>{$('secrets').hidden=false;$('dial').focus()};
$('dial').oninput=()=>{$('freq').value=($('dial').value/10).toFixed(1);$('cup').disabled=$('dial').value!=990;$('cup').textContent=$('cup').disabled?'Locked cupboard':'Open cupboard'};
$('cup').onclick=()=>{
 $('pass').hidden=false;
 $('pass').href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="700" height="320"><rect width="100%" height="100%" fill="#140b32"/><g font-family="monospace" fill="#65ffeb" x="35"><text x="35" y="70" font-size="28">INCOGNITO SCIENCE / 99.0</text><text x="30" y="168" font-size="88" fill="#dfff55">DEAD AIR FM</text><text x="35" y="260" font-size="32">BACKSTAGE / KQ-'+day.getFullYear()+'-'+(day.getMonth()+1)+'</text></g></svg>');
 $('verdict').textContent='Kenneth’s unauthorised experiment loaded. Start the Lab. Reggie accepts no liability.';
 preset(1,186);$('lab').scrollIntoView();
};
// Keep only one source playing. Restore each video poster with its original listener.
const videos=[...document.querySelectorAll('.player[data-yt]')].map(p=>[p,p.firstElementChild]);
function solo(which){
 if(which!==sting)sting.pause();
 if(which!=='lab')stop();
 if(which!==load&&$('dj-playback-slot').firstChild)load.click();
 for(const [p,b] of videos)if(which!==p&&p.querySelector('iframe'))p.replaceChildren(b);
}
for(const [p,b] of videos)b.addEventListener('click',()=>solo(p),true);
load.addEventListener('click',()=>{if(!$('dj-playback-slot').firstChild)solo(load)},true);
$('ident').onclick=async()=>{
 if(!sting.paused){sting.pause();return}
 solo(sting);
 try{await sting.play()}catch{$('verdict').textContent='Unable to play the station ident.'}
};
sting.onplay=()=>$('ident').textContent='Ⅱ Pause ident';
sting.onpause=()=>$('ident').textContent='▶ The Penny Drop · 18s';
let ctx,master,filterNode,delay,wet,room,noise,meter,stream,timer,beat,next,record,limit,url;
const value=id=>Number($(id).value);
function setup(){
 solo('lab');
 if(ctx){ctx.resume();return}
 ctx=new AudioContext();ctx.resume();
 filterNode=ctx.createBiquadFilter();master=ctx.createDynamicsCompressor();
 master.threshold.value=-14;master.ratio.value=9;
 meter=ctx.createAnalyser();meter.fftSize=128;
 filterNode.connect(master);master.connect(meter);meter.connect(ctx.destination);
 stream=ctx.createMediaStreamDestination();meter.connect(stream);
 delay=ctx.createDelay();wet=ctx.createGain();filterNode.connect(delay).connect(wet).connect(master);
 const ir=ctx.createBuffer(2,ctx.sampleRate,ctx.sampleRate), rev=ctx.createConvolver();
 for(let c=0;c<2;c++){const a=ir.getChannelData(c);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**4}
 rev.buffer=ir;room=ctx.createGain();filterNode.connect(rev).connect(room).connect(master);
 noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
 const data=noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 controls();
 const canvas=$('scope'),g=canvas.getContext('2d'),arr=new Uint8Array(64);
 function draw(){
  meter.getByteFrequencyData(arr);g.clearRect(0,0,860,70);
  arr.forEach((v,i)=>{g.fillStyle=i<32?'#60ffeb':'#ba84ff';g.fillRect(i*13.45,70,10,-1-v/4)});
  if(ctx.state==='running')requestAnimationFrame(draw);else ctx.onstatechange=()=>{if(ctx.state==='running'){ctx.onstatechange=null;draw()}}
 }
 draw();
}
function controls(){
 $('tempo').value=value('speed');
 if(!ctx)return;
 for(const [p,v] of [[filterNode.frequency,100*200**(value('tone')/100)],[delay.delayTime,45/value('speed')],[wet.gain,value('echo')/150],[room.gain,value('verb')/120]])p.setTargetAtTime(v,ctx.currentTime,.02);
}
document.querySelectorAll('.console input').forEach(el=>el.oninput=controls);
function preset(i,bpm){
 $('breaks').selectedIndex=$('bass').selectedIndex=i;
 Object.entries({speed:bpm,tone:90,fade:50,echo:i?55:12,verb:i?34:8}).forEach(([k,v])=>$(k).value=v);
 controls();
}
$('resetLab').onclick=()=>preset(0,174);
function hit(t,type,f,end,length,amp){
 if(!amp)return;
 let src,out;
 if(type==='noise'){
  src=ctx.createBufferSource();src.buffer=noise;
  out=ctx.createBiquadFilter();out.type='highpass';out.frequency.value=f;src.connect(out);
 }else{
  src=out=ctx.createOscillator();src.type=type;
  src.frequency.setValueAtTime(f,t);src.frequency.exponentialRampToValueAtTime(end,t+length*.62);
 }
 const vol=ctx.createGain();out.connect(vol).connect(filterNode);
 vol.gain.setValueAtTime(0,t);vol.gain.linearRampToValueAtTime(amp,t+.004);vol.gain.exponentialRampToValueAtTime(.0001,t+length);
 src.start(t);src.stop(t+length);
}
function pad(n,t,v=1){
 const voice=(type,f,end,len,gain)=>hit(t,type,f,end,len,gain*v);
 if(n===0)voice('sine',162,38,.32,.88);
 if(n===1){voice('noise',1400,0,.2,.42);voice('triangle',234,146,.16,.36)}
 if(n===2)voice('noise',6700,0,.085,.24);
 if(n===3)voice('noise',3700,0,.42,.19);
 if(n===4)voice('sine',87,43.65,.7,.7);
 if(n===5)[349,415,523].forEach(f=>voice('sawtooth',f,f,.36,.09));
 if(n===6)voice('sine',1046,1397,.58,.23);
 if(n===7)voice('triangle',880,55,.75,.32);
}
['Kick','Snare','Tick','Wash','Sub','Stab','Coin','Laser'].forEach((name,i)=>{
 const b=document.createElement('button');b.textContent=name;b.onclick=()=>{setup();pad(i,ctx.currentTime)};$('pads').append(b);
});
function tick(){
 if(next<ctx.currentTime)next=ctx.currentTime;
 while(next<ctx.currentTime+.1){
  const i=beat%16,x=value('fade')/100,a=Math.cos(x*Math.PI/2),b=Math.sin(x*Math.PI/2),dr=$('breaks').selectedIndex,bs=$('bass').selectedIndex;
  if(dr!==2){
   if((dr?[0,4,8,12]:[0,7,10]).includes(i))pad(0,next,a);
   if(i===4||i===12||(!dr&&i===15))pad(1,next,a*(i===15?.3:1));
   if(!(i%2)||i===11)pad(i%8===6?3:2,next,a*(i%4?.85:.48));
  }
  if(bs!==2&&[0,3,6,10,14].includes(i)){
   const f=43.65*2**(([0,3,6,10,14].indexOf(i)===3&&beat%32>15?10:({0:0,3:12,6:3,10:7,14:5})[i])/12);
   hit(next,bs?'sawtooth':'triangle',f,f,.48,b*(bs?.26:.65));
  }
  next+=15/value('speed');beat++;
 }
}
function stop(){
 clearInterval(timer);timer=null;$('run').textContent='▶ Start decks';
 if(record?.state==='recording')record.stop();
}
$('run').onclick=()=>{
 if(timer)return stop();
 setup();next=ctx.currentTime+.02;beat=0;timer=setInterval(tick,25);tick();$('run').textContent='■ Stop decks';
};
if(!window.MediaRecorder){$('rec').disabled=true;$('notice').textContent='Recording unavailable in this browser. You can still play the Lab.'}
$('rec').onclick=()=>{
 if(record?.state==='recording'){record.stop();return}
 setup();
 try{
  const parts=[];record=new MediaRecorder(stream.stream);
  record.ondataavailable=e=>parts.push(e.data);
  record.onstop=()=>{
   clearTimeout(limit);$('rec').textContent='● Record';
   if(url)URL.revokeObjectURL(url);
   const blob=new Blob(parts,{type:record.mimeType});
   url=URL.createObjectURL(blob);$('save').href=url;$('save').hidden=false;
   $('save').download='dead-air.'+(blob.type.includes('mp4')?'m4a':blob.type.includes('ogg')?'ogg':'webm');
   $('notice').textContent='Take ready. Save it before recording another.';
  };
  record.start();$('rec').textContent='■ Finish take';$('notice').textContent='Recording · play the pads or start the decks.';
  limit=setTimeout(()=>{if(record.state==='recording')record.stop()},60000);
 }catch{$('notice').textContent='This browser could not start recording.'}
};
document.querySelector('.tune').addEventListener('click',()=>solo(null));
window.addEventListener('pagehide',()=>{solo(null);ctx?.suspend()});
})();
