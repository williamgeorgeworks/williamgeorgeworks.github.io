/* Operation Red Dot • William George Works. Terrance Quill, using Reginald Quill's player and original 174 BPM theme. */
(function () {
  "use strict";
  var cv = document.getElementById("promo");
  if (!cv || !cv.getContext) return;
  var g = cv.getContext("2d"), W = 1280, H = 720;
  const INK='#090917',BEAT=60/174,BAR=BEAT*4,END=90,MUSIC='promo-theme.mp3?v=20261119a';
  function B(n, beat) { return (n - 1) * BAR + ((beat || 1) - 1) * BEAT; }     // the time of bar n, beat b
  var calm = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);   // no shaking or flashing for those who have asked
  var playing = false, shown = END - 0.01;

  /* ---------- pictures: only the poster's picture loads with the page, the rest when Play is pressed ---------- */
  var pics={},waiting={},FILES={arthur:'promo-arthur.webp',judge:'promo-judge.jpg',comic:'comic/issues/2026-11/art/arthur.jpg',g10:'games/dead-air-fm/arcade.webp',g8:'thumb-kitty-grand-prix.jpg',
    c1: "cover-great-british-disagreement.jpg", c2: "cover-last-of-the-unemployable.jpg", c3: "cover-man-who-wanted-to-sue-god.jpg",
    c4: "cover-lancashire-ghost-stories.jpg", c5: "cover-haunted-lancashire.jpg", c6: "cover-small-stove-cookbook.jpg",};
  var CAST = ["ferret", "jo", "terry", "reggie", "kenneth", "arthur", "spyro", "tilly", "trixie", "dexter", "daisy"];   // people, then the bench; used for files and the finale
  CAST.forEach(function (n) { FILES["p_" + n] = "portraits/" + n + ".jpg"; });
  function fetchPic(k, done) {
    if (pics[k] || waiting[k] === false) { if (done) done(); return; }
    if (waiting[k]) { if (done) waiting[k].push(done); return; }
    waiting[k] = done ? [done] : [];
    var im = new Image(), fin = function (ok) { var q = waiting[k]; waiting[k] = false; if (ok) pics[k] = im; if (!playing) draw(shown); q.forEach(function (f) { f(); }); };
    im.onload = function () { fin(true); }; im.onerror = function () { fin(false); }; im.src = FILES[k];
  }
  function fetchAll(done, tick) { var ks = Object.keys(FILES), left = ks.length; ks.forEach(function (k) { fetchPic(k, function () { left--; if (tick) tick(1 - left / ks.length); if (!left && done) done(); }); }); }
  fetchPic('p_arthur');
  function rng(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = clamp(x); return 1 - Math.pow(1 - x, 3); }
  function span(t, a, b) { return clamp((t - a) / (b - a)); }
  function fill(col) { g.fillStyle = col; g.fillRect(0, 0, W, H); }


  var pats = {};
  function pattern(name, make, size, scale) {
    if (pats[name]) return pats[name];
    var c = document.createElement("canvas"); c.width = c.height = size; make(c.getContext("2d"), size);
    var p = g.createPattern(c, "repeat"); try { if (scale && p.setTransform) p.setTransform(new DOMMatrix().scale(scale)); } catch (e) {}
    return (pats[name] = p);
  }
  function grain() {                                           // a little paper tooth over everything
    var p = pattern("grain", function (q, s) { var R = rng(99), d = q.createImageData(s, s), i; for (i = 0; i < d.data.length; i += 4) { var v = R() < 0.5 ? 0 : 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = R() * 34; } q.putImageData(d, 0, 0); }, 256, 0.5);
    g.save(); g.globalAlpha = 0.5; g.fillStyle = p; g.fillRect(0, 0, W, H); g.restore();
  }
  const red='#ff303e',cream='#fff1ce',gold='#ffca45',ice='#55efff',black='#090917',tau=Math.PI*2;
  const {sin,cos,exp,abs,floor}=Math;
  function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
  function ring(x,y,r,c,w=0){
    g.beginPath();g.arc(x,y,r,0,tau);
    if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke()}else{g.fillStyle=c;g.fill()}
  }
  function line(x,y,u,v,c,w=2){
    g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
  }
  function local(x,y,a,s,fn){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);fn();g.restore()}
  function title(str,x,y,h,c=cream,max=1140,small=false){
    g.font=small?'bold '+h+'px Consolas,monospace':'900 '+h+'px Impact,Anton,"Arial Black",sans-serif';
    g.textAlign='center';g.textBaseline='middle';
    g.fillStyle=c;g.fillText(str,x,y,max)
  }
  function pic(k,x,y,w,h,fit=false){
    let im=pics[k];if(!im)return;
    
    if(fit){g.drawImage(im,x-w/2,y-h/2,w,h);return}
    let s=Math.max(w/im.width,h/im.height);
    g.drawImage(im,(im.width-w/s)/2,(im.height-h/s)/2,w/s,h/s,x-w/2,y-h/2,w,h)
  }
  function halo(x,y,r,c){
    let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,c.slice(0,7)+'00');rect(x-r,y-r,r*2,r*2,a)
  }
  function dot(x,y,r=12){
    halo(x,y,r*6,'#ff0021cc');ring(x,y,r,red);ring(x,y,r*.52,'#fff6eb')
  }
  function target(x,y,r,t){
    local(x,y,t,1,()=>{
      ring(0,0,r,red,2);
      for(let i=0;i<48;i++){g.rotate(tau/48);rect(r+4,-1,i%12?6:32,3,i%12?red:cream)}
    })
  }
  function burst(t,color){
    local(640,360,t*.06,1,()=>{
      for(let i=0;i<96;i++){
        g.rotate(tau/96);let r=90+((i*173+t*560)%780);
        rect(r,0,r*.6,i%4?2:8,color)
      }
    })
  }
  function strip(a,b,y=580){
    local(640,y,-.025,1,()=>{
      rect(-690,-47,1380,101,black);
      title(a,0,-3,64,cream,1140);
      if(b){rect(-360,54,720,45,gold);title(b,0,77,28,black,688,true)}
    })
  }
  function poster(t){
    fill(black);halo(900,330,680,'#be1127');burst(t,'#ff654425');
    local(925,360,.08,1+.014*sin(t*4),()=>{
      rect(-290,-330,580,660,cream);pic('p_arthur',0,0,556,632);
      target(5,-28,170,t*.36);dot(5,-28)
    });
    local(336,342,-.065,1,()=>{
      rect(-305,-242,610,58,red);title('WILLIAM GEORGE WORKS',0,-213,34,cream,574,true);
      title('OPERATION',0,-90,132,cream,615);
      title('RED DOT',0,82,183,red,594);
      title('SIX CATS.  ONE LITTLE LIGHT.',0,217,31,gold,625,true)
    })
  }
  function intro(t){
    fill(cream);local(640,360,0,1.29+t*.07,()=>pic('arthur',0,0,1020,670,true));
    let x=640+350*sin(t*1.45),y=355+105*cos(t*3);
    let a=g.createRadialGradient(x,y,75,x,y,430);a.addColorStop(0,'#0a071322');a.addColorStop(1,'#070615ef');fill(a);
    target(x,y,105,t);dot(x,y);
    rect(45,92,375,49,black);title('ST ANNES   /   03:17',232,117,26,cream,350,true);
    strip(t<BAR*2?'The Chief Justice is asleep.':'Keep it that way.',null,581)
  }
  function sonar(t){
    fill(black);halo(640,360,520,'#123e48');
    for(let i=-12;i<=12;i++){line(640+i*60,0,640+i*60,720,'#61e5dc21');line(0,360+i*60,1280,360+i*60,'#61e5dc21')}
    for(let j=1;j<7;j++)ring(640,360,j*66,'#64ffdb55',2);
    local(640,360,t*3,1,()=>{for(let i=0;i<45;i++){g.rotate(.022);line(0,0,460,0,'rgba(65,255,218,'+i/360+')',10)}});
    let x=640+220*sin(t*2),y=340+115*cos(t*3);target(x,y,59,-t);dot(x,y,17);
    title('CONTACT',183,222,65,ice,315);title('Ø  4 mm',1089,221,52,cream,300,true);
    strip(t<2*BAR?'Unidentified object detected.':'It’s on the bloody carpet.')
  }
  function dossier(key,name,quote,t,d){
    fill(black);halo(270,320,750,'#ad182f');burst(t,'#fdcc5520');
    local(333,360,-.05+t*.03,1.04+.15*exp(-15*t)+t*.015,()=>{
      rect(-280,-280,560,560,cream);pic('p_'+key,0,0,544,544)
    });
    local(935,350,-.035,1,()=>{
      title('WGW   /   OPEN CHANNEL',0,-156,29,ice,525,true);
      title(name,0,-41,112,gold,542);
      quote.split('|').forEach((s,i)=>title(s,0,79+i*68,58,cream,545));
      for(let i=-24;i<25;i++){let h=4+28*abs(sin(i*54+t*12)*cos(t*7+i));rect(i*10,228-h/2,6,h,red)}
    })
  }
  function squad(t){
    fill(red);burst(t,'#00000024');
    let n=Math.min(5,floor(t/BEAT*0.5));
    for(let j=0;j<6;j++){
      let i=(j+1)%6,x=262+i%3*378,y=186+floor(i/3)*340;
      if(j<=n)local(x,y,.03*sin(j),1+.25*exp(-12*(t-j*2*BEAT)),()=>{
        rect(-167,-167,334,334,black);pic('p_'+CAST[5+i],0,0,319,319)
      })
    }
    if(t>3*BAR)strip('All units deployed.','ONE UNIT STILL IN BED',540)
  }
  // Project successive road sections from the moving camera.
  function chase(t,d,T,mode){
    let speed=calm ? .16 : 1, u=t*speed, beat=exp(-6*(T%BEAT)), bend=sin(u*2.3);
    fill(black);
    const angle=calm?0:bend*.105, close=!calm&&floor(t/(BAR*2))%2;
    local(640,close?223:320,angle,close?1.45:1,()=>{
      let col=[gold,cream,ice][mode];
      halo(0,0,690,mode===0?'#e64332':mode===1?'#7e2137':'#4121bd');
      ring(0,0,155+beat*5,col);
      for(let i=0;i<10;i++)rect(-158,-10+i*16,316,i+1,black);
      for(let i=-20;i<=20;i++){
        let h=30+abs(sin(i*523))*115;
        rect(i*43,-h,44,h,black);
        for(let j=0;j<5;j++)rect(i*43+5,-h+8+j*18,22,3,j%3?col:'#ff3065')
      }
      rect(-850,0,1700,540,'#0d0a20');
      function point(z){
        let s=1/(.14+z*.43);return [bend*128*sin(z*.3)*s,142*s,s]
      }
      for(let i=48;i>=0;i--){
        let z=i+1-(u*8%1),[x,y,s]=point(z),[X,Y,S]=point(z+1);
        if(y>1000)continue;
        for(let side of [-1,1]){
          for(let k of [74,195,220,350])if(k!==74||(i+floor(u*8))%3)
            line(x+side*k*s,y,X+side*k*S,Y,k===195?red:col,s*(k===195?7:2));
          if((i+floor(u*8))%5===0){
            let a=x+side*242*s;
            line(a,y,a,y-270*s,col,4*s);
            if(mode){
              let j=floor((i+u*8)/5),key=mode===1?'c'+(1+(j*2+(side>0?1:0))%6):['g10','g8','comic'][(j+(side>0?1:0))%3];
              let w=mode===1?143:270,h=mode===1?217:161;
              rect(a-(w/2+5)*s,y-(h+44)*s,(w+10)*s,(h+10)*s,col);
              pic(key,a,y-(h/2+39)*s,w*s,h*s,true)
            }else{
              line(a,y-270*s,a-side*56*s,y-270*s,col,6*s);
              halo(a-side*56*s,y-267*s,52*s,'#ffbd64bb')
            }
          }
        }
        line(x-900,y,x+900,y,'#be90ff35',s)
      }
      for(let i=0;i<28;i++){
        let a=i*2.4,r=190+((i*97+u*830)%690);
        line(cos(a)*r,sin(a)*r,cos(a)*(r+95),sin(a)*(r+95),'#ffffee52',2)
      }
      let path=v=>[188*sin(v*3.7),54+47*cos(v*4)];
      for(let i=22;i>0;i--){let [x,y]=path(u-i*.009);ring(x,y,13-i*.47,'#ff224452')}
      dot(...path(u),15);
      // Rear view of the pursuit car, with a pair of ears over the seat.
      local(-143*sin(u*3.7+1),232+beat*5,-bend*.06,.89+.11*cos(u*3),()=>{
        halo(0,77,208,'#ec004a8a');
        for(let k of [-1,1]){
          rect(k*125-26,15,52,74,black);
          line(k*108,43,k*191,273,'#ff203554',20);
          line(k*108,43,k*191,273,red,3);
          g.fillStyle=black;g.beginPath();g.moveTo(k*44,-53);g.lineTo(k*52,-118);g.lineTo(k*8,-75);g.fill()
        }
        ring(0,-35,55,black);
        rect(-137,-13,274,77,red);rect(-152,-20,304,12,col);rect(-133,0,266,40,black);
        for(let k of [-1,1]){rect(k*96-28,10,56,12,red);halo(k*96,16,40,'#ff2233aa')}
        rect(-56,5,112,31,gold);title('M1 AOW',0,21,24,black,107,true);
        for(let k of [-1,1]){ring(k*88,58,17,black);ring(k*88,58,11,ice);halo(k*88,63,38+beat*29,'#22ccffaa')}
      })
    });
    let labels=mode===0?['THE PROMENADE','TARGET SPEED   /   97 MPH','DRIVER   /   DEXTER','LICENCE   /   PROVISIONAL']:mode===1?['SHORTCUT THROUGH THE BOOKS','MIND THE SPINES']:['ENTERING THE ARCADE','EXTRA LIVES   /   09','EXTRA LIVES   /   01'];
    rect(42,37,619,62,black);title(labels[floor(t/(BAR*2))]||labels.at(-1),351,69,36,cream,590,true);
    if(mode===0&&t>BAR*4&&t<BAR*6)strip('“Who gave Dexter the keys?”',null,634)
  }
  function decks(t){
    fill(black);halo(340,350,717,'#2443b0');burst(t,'#63ffe633');
    local(357,360,t*3.2,1,()=>{
      ring(0,0,320,black);for(let i=106;i<320;i+=5)ring(0,0,i,i%3?'#293455':ice,1);
      ring(0,0,103,red);title('WGW',0,-39,43);ring(0,0,10,black);dot(251,0,19)
    });
    line(635,91,527,387,black,30);line(635,91,527,387,cream,16);ring(635,91,35,gold);
    for(let i=0;i<30;i++){
      let h=33+149*abs(sin(i*.23+t*5)*cos(i*4+t*7))+57*exp(-7*(t%BEAT));
      rect(716+i*17,628-h,12,h,i%4?ice:red)
    }
    title('WILLIAM GEORGE',968,151,90,cream,527);title('WORKS',966,257,123,red,520);
    title(t<BAR*2?'174 BPM':'STILL GOING ROUND.',971,361,37,cream,538,true)
  }
  function court(t){
    let width=1370+70*t+260*ease(clamp((t-2*BAR)*5));
    pic('judge',640+width*.015,307+width*.21,width,width*.922,true);rect(0,0,1280,720,'#13031742');
    let x=640+321*sin(4*t)*exp(-t*1.1),y=307+166*cos(5*t)*exp(-t*1.1);
    target(x,y,125,t);dot(x,y,18);strip(t<2*BAR?'“I’ve got it surrounded.”':'“Arthur. It’s on your face.”')
  }
  function silence(t){
    fill(black);
    if(t<.62){dot(640,360,18);return}
    for(let i=0;i<6;i++){
      let x=213+427*(i%3),y=182+floor(i/3)*196;
      if(t<.76+i*.19)continue;
      local(x,y,.14*sin(i*45),1,()=>{
        for(let k of [-1,1]){
          g.save();g.scale(1,abs(sin(t*2+i))<.06?.05:.79);
          ring(k*43,0,34,i===0?ice:gold);ring(k*43+9*sin(t*4),0,20,black);ring(k*43+6,-9,5,cream);g.restore()
        }
      })
    }
    if(t>BAR*2)title('“Right. Who’s purring?”',640,572,74)
  }
  function verdict(t){
    pic('p_arthur',325,360,650,650);rect(650,0,630,720,cream);
    title('ARTHUR’S TRIBUNAL',963,143,51,black,560);
    line(702,201,1224,201,black,4);
    title('JO',962,284,73,black);title('Saving Britain',961,380,54,black,563);
    title('without permission.',961,447,55,black,568);
    if(t>1.75*BAR)local(964,565,-.11,1+.55*exp(-16*(t-1.75*BAR)),()=>{
      rect(-267,-65,534,130,red);title('FINE: ONE TIN OF TUNA',0,0,52,cream,505)
    })
  }
  const CUTS=[];
  function cut(bar,fn,thump=2){CUTS.push({at:B(bar),fn,thump})}
  cut(1,intro,0);cut(5,sonar);cut(9,poster);
  function radio(bar,key,name,quote){cut(bar,(t,d)=>dossier(key,name,quote,t,d))}
  radio(13,'ferret','FERRET','“Get me the|best minds we’ve got.”');
  radio(15,'kenneth','KENNETH','“They’re busy.”');
  radio(17,'reggie','REGGIE','“Is it red dot|or red-dot?”');
  radio(19,'terry','TERRY','“I’ve invoiced it.”');
  cut(21,squad);
  [25,33,37].forEach((bar,i)=>cut(bar,(t,d,T)=>chase(t,d,T,i)));
  cut(43,decks);cut(47,court);
  radio(51,'jo','JO','“Have you tried|switching it off?”');
  cut(55,silence,0);cut(59,verdict);cut(63,t=>{
    poster(t);if(t>1.4*BAR){rect(0,592,1280,88,black);title('WILLIAM GEORGE WORKS   /   COME INSIDE',640,637,44,cream,1190,true)}
  });
  var HITS=[];
  function score(){
    let music=ac.createGain();src.connect(music);music.connect(master);
    let f=music.gain;
    f.setValueAtTime(.82,t0);f.setValueAtTime(.82,t0+B(55)+.56);
    f.linearRampToValueAtTime(.015,t0+B(55)+.63);
    f.setValueAtTime(.015,t0+B(59)-.24);f.linearRampToValueAtTime(.88,t0+B(59));
    f.setValueAtTime(.88,t0+END-.85);f.linearRampToValueAtTime(0,t0+END-.02);
    function sweep(time,hz,to,len,vol,wave='sine',pan=0){
      let at=t0+time,o=ac.createOscillator(),v=ac.createGain();o.type=wave;
      o.frequency.setValueAtTime(hz,at);o.frequency.exponentialRampToValueAtTime(to,at+len);
      v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(vol,at+.012);v.gain.exponentialRampToValueAtTime(.0001,at+len);
      o.connect(v);
      if(ac.createStereoPanner){let p=ac.createStereoPanner();v.connect(p);p.connect(master);p.pan.setValueAtTime(pan,at);p.pan.linearRampToValueAtTime(-pan,at+len)}
      else v.connect(master);
      o.start(at);o.stop(at+len+.01)
    }
    for(let i=0;i<8;i++)sweep(B(5)+i*2*BEAT,1300,1110,.49,.09,'sine',i%2?.6:-.6);
    for(let bar of [9,13,21,25,33,37,43,47,59,63]){
      sweep(B(bar)-.19,230,1650,.38,.044,'triangle',-.9);
      sweep(B(bar),158,36,.67,.24)
    }
    for(let i=25;i<43;i++){
      sweep(B(i),67,278,1.55,.085,'sawtooth',i%2?.84:-.84);
      if(i>=37)for(let j=0;j<3;j++)sweep(B(i)+j*BEAT/3,450+j*220,490+j*220,.18,.052,'square')
    }
    sweep(B(55)+.59,1900,105,.09,.16,'square');
    for(let j=0;j<4;j++)sweep(B(56)+.32*j,37,31,.51,.069,'triangle');
    sweep(B(57),740,393,.74,.093,'triangle');
    sweep(B(59)+BAR*1.75,255,52,.28,.24,'triangle')
  }
  CUTS.forEach(function (c) { if (c.thump) HITS.push([c.at, c.thump]); });

  function draw(t) {
    shown = t;
    g.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0); g.globalAlpha = 1;
    var n = 0, k; for (k = 0; k < CUTS.length; k++) if (CUTS[k].at <= t + 1e-6) n = k;
    var c = CUTS[n], lt = t - c.at, dur = (n + 1 < CUTS.length ? CUTS[n + 1].at : END) - c.at, sx = 0, sy = 0, zoom = 1, white = 0;
    if (!calm) for (k = 0; k < HITS.length; k++) {
      var d = t - HITS[k][0]; if (d < 0 || d > 0.4) continue; var amp = HITS[k][1] === 2 ? 11 : 5, e = Math.exp(-d / 0.09);
      sx += Math.sin(d * 95) * amp * e; sy += Math.cos(d * 80) * amp * 0.7 * e; zoom += (HITS[k][1] === 2 ? 0.045 : 0.02) * e; if (HITS[k][1] === 2 && d < 0.07) white = Math.max(white, 0.16 * (1 - d / 0.07));
    }
    g.fillStyle = INK; g.fillRect(0, 0, W, H);
    g.save(); g.translate(W / 2 + sx, H / 2 + sy); g.scale(zoom, zoom); g.translate(-W / 2, -H / 2);
    c.fn(calm && c.fn===poster ? 0 : lt, dur, t); g.restore(); g.globalAlpha = 1;
    grain();
    if (t < B(9) + 0.3) { var lb = 56 * (1 - ease(span(t, B(9) - 0.04, B(9) + 0.26))); if (lb > 0.5) { g.fillStyle = "#000"; g.fillRect(0, 0, W, lb); g.fillRect(0, H - lb, W, lb); } }
    if (white > 0) { g.fillStyle = "rgba(255,253,247," + white + ")"; g.fillRect(0, 0, W, H); }
  }

  /* ---------- running it ---------- */
  var ac = null, master = null, src = null, tune = null, tuneAsked = 0, tuneWait = [], muted = false, t0 = 0, p0 = 0, raf = 0, loading = false, VOL = 0.9;
  var btn = document.getElementById("promo-play"), snd = document.getElementById("promo-sound"), stage = cv.parentNode;
  function fetchTune(done) {                                    // the music arrives as bytes; it is decoded once Play has made a player for it
    if (tuneAsked === 2) { if (done) done(); return; }
    if (done) tuneWait.push(done); if (tuneAsked) return;
    tuneAsked = 1; var fin = function (buf) { tune = buf || null; tuneAsked = tune ? 2 : 0; var q = tuneWait; tuneWait = []; q.forEach(function (f) { f(); }); };
    try { fetch(MUSIC).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(fin, function () { fin(null); }); } catch (e) { fin(null); }
  }
  function now() {
    if (ac && src && ac.state === "running") { var lag = ac.outputLatency || ac.baseLatency || 0; return ac.currentTime - t0 - Math.min(0.3, lag); }
    return (performance.now() - p0) / 1000;
  }
  function frame() {
    if (!playing) return;
    var t = now();
    if (t >= END) { stop(true); return; }
    draw(Math.max(0, t)); raf = requestAnimationFrame(frame);
  }
  function stop(finished) {
    playing = false; loading = false; cancelAnimationFrame(raf);
    if (src) { try { src.stop(); } catch (e) {} src = null; }
    if (ac) { try { ac.close(); } catch (e) {} ac = null; }
    draw(END - 0.01); stage.classList.remove("running"); btn.textContent = finished ? "Play it again" : "Play the trailer";
  }
  function begin(buf) {
    loading = false; btn.textContent = "Stop the trailer";
    p0 = performance.now() + 120;
    if (ac && buf) { try { src = ac.createBufferSource(); src.buffer = buf; t0 = ac.currentTime + 0.12; score(); src.start(t0); } catch (e) { src = null; } }
    playing = true; stage.classList.add("running"); raf = requestAnimationFrame(frame);
  }
  function play() {
    if (playing || loading) return;
    loading = true; btn.textContent = "Loading the band…";
    var AC = window.AudioContext || window.webkitAudioContext; ac = null; src = null;
    if (AC) { try { ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : VOL; master.connect(ac.destination); if (ac.resume) ac.resume(); } catch (e) { ac = null; } }
    var left = 2, bytes = null, timer = 0, go = function () {
      if (--left > 0 || !loading) return; clearTimeout(timer);
      if (!ac || !tune) { begin(null); return; }
      var mine = ac, ok = function (b) { if (loading && ac === mine) begin(b); }, bad = function () { if (loading && ac === mine) begin(null); };
      try { var pr = ac.decodeAudioData(tune.slice(0), ok, bad); if (pr && pr.catch) pr.catch(function () {}); } catch (e) { bad(); }
    };
    fetchAll(go, function (p) { if (loading) btn.textContent = "Loading the band… " + Math.round(p * 100) + "%"; }); fetchTune(go);
    timer = setTimeout(function () { if (loading && left > 0) { left = 1; go(); } }, 15000);   // a slow line gets the film with whatever has arrived
    if (document.fonts && document.fonts.load) { try { document.fonts.load("40px Anton"); document.fonts.load("40px 'Permanent Marker'"); } catch (e) {} }
  }
  function toggle() { if (playing || loading) stop(false); else play(); }      // the button and the picture both start it and stop it
  btn.addEventListener("click", toggle); cv.addEventListener("click", toggle);
  snd.addEventListener("click", function () {
    muted = !muted; snd.textContent = muted ? "Sound: off" : "Sound: on"; snd.setAttribute("aria-pressed", muted ? "true" : "false");
    if (master && ac) master.gain.setValueAtTime(muted ? 0 : VOL, ac.currentTime);
  });
  document.addEventListener("visibilitychange", function () { if (document.hidden && (playing || loading)) stop(false); });
  function warm() { fetchAll(); fetchTune(); }                  // a head start when somebody looks interested
  btn.addEventListener("pointerenter", warm); cv.addEventListener("pointerenter", warm); btn.addEventListener("focus", warm); cv.addEventListener("touchstart", warm, { passive: true });
  function size() { var r = Math.min(window.devicePixelRatio || 1, 2), box = Math.min(stage.clientWidth || W, 1400), w = Math.max(320, Math.min(1920, Math.round(box * r))); if (w === cv.width) { if (!playing) draw(shown); return; } cv.width = w; cv.height = Math.round(w * H / W); if (!playing) draw(shown); }
  window.addEventListener("resize", size);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!playing) draw(shown); });
  window.__promo = { seek: function (t) { draw(t); }, end: END, bar: BAR, cuts: CUTS.map(function (c) { return c.at; }), load: function (cb) { fetchAll(cb); }, time: function () { return playing ? now() : -1; } };
  const big=document.getElementById('promo-big');
  if(big){
    big.hidden=!stage.requestFullscreen;
    big.onclick=()=>stage.requestFullscreen().catch(()=>{big.hidden=true});
    document.addEventListener('fullscreenchange',size);
  }
  size();
})();
