'use strict';
const shows=[
 [6,"Liquid Breakfast","Glasswater","Liquid soul"],
 [10,"The Working Frequency","Shift Change","Rolling breaks"],
 [13,"Jungle Business","South Pier Signal","Chopped jungle"],
 [16,"Rush Hour","Red Lights on the Prom","Dancefloor"],
 [18,"The Record Crate","Two Pence Left","Rave keys"],
 [20,"Incognito Sessions","White Label 174","Resident slot"],
 [22,"After Dark","Below the Boards","Dark rollers"],
 [2,"The Night Shift","Shipping Forecast","Atmospheric"]
];
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'short'});
const links=[7.34,8.96,6.66,6.61,6.08,6.37,6.21,8.62,8.25,7.34,9.14,8.2,9.4];
const voices=['Station call','Reggie’s noise complaint','Quill & Sons','Brian Drum','Terrance Quill'];
// Anchor each hour in absolute time. UK local hours select the show, including both autumn 01:00 slots.
function programme(epoch) {
 const time=clock.format(epoch*3600000);
 const hour=Number(time.slice(0,2));
 const index=shows.findIndex(([start],i)=> (hour-start+24)%24 < (shows[(i+1)%8][0]-start+24)%24);
 let seed=epoch;
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const playlist=[];
 let start=0;
 function add(id,title,length) {
  playlist.push({id,title,start,length,src:id==='penny'?'penny.mp3':'radio/'+id+'.mp3'});
  start+=length;
 }
 const order=[0,1,2,3,4,5,6,7].filter(i=>i!==index);
 for(let i=order.length-1;i>0;i--){
  const j=Math.floor(random()*(i+1));
  [order[i],order[j]]=[order[j],order[i]];
 }
 order.unshift(index);
 for(let n=0;n<26;n++){
  if(n%10===0)add('penny','The Penny Drop',18.15);
  if(n%3===0){
   const k=n%12===0?index:8+(epoch+n/3)%5;
   add('l'+String(k).padStart(2,'0'),k<8?shows[k][1]+' · Show intro':voices[k-8],links[k]);
  }
  const i=order[n%8],mix=(epoch+i+Math.floor(n/8))%3;
  add('t'+i+mix,shows[i][2]+['',' · Tidal dub',' · Night bus mix'][mix],132.41);
 }
 add('coast','Pier lights · Station break',3600-start);
 return {index,playlist};
}
