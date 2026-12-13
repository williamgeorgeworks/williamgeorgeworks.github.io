/* Compose an illustrated ruling on this device. Only the file chosen for sharing leaves it. */
(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  const paper=$('papers'), mask=$('mask-name'), save=$('save-ruling'), send=$('send-ruling');
  const preview=$('proof'), note=$('export-note');
  let ruling, rendered, previous, serial=0;
  document.addEventListener('wgw-ruling',e=>{
    ruling={...e.detail, number:$('vno').textContent, verdict:$('vruling').textContent, stamp:$('vstamp').textContent,
      date:new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/London'})};
    serial++;
    $('mask-label').hidden=!ruling.who;
    paper.hidden=true;
  });
  function card(image){
    const canvas=document.createElement('canvas');
    canvas.width=1200;canvas.height=1500;
    const ctx=canvas.getContext('2d');
    const ink='#19161b', red='#af1b29', cream='#faf4e5', blue='#1b3960';
    const title='Anton, Impact, sans-serif', body='Spectral, Georgia, serif', hand='"Permanent Marker", cursive';
    function rule(y,x=100,w=1000,colour=ink,width=3){
      ctx.fillStyle=colour;ctx.fillRect(x,y,w,width);
    }
    function letters(str,y,size,font=title,colour=ink,x=600,maxWidth=980){
      ctx.fillStyle=colour;
      ctx.textAlign='center';
      ctx.font=size+'px '+font;
      ctx.fillText(str,x,y,maxWidth);
    }
    // Fit the whole case, including long words and unbroken strings, on the paper.
    function wrap(str,size,width){
      ctx.font=size+'px '+body;
      const lines=[];
      let line='';
      for(const word of str.split(/\s+/)){
        if(line && ctx.measureText(line+' '+word).width>width){lines.push(line);line='';}
        if(line)line+=' ';
        for(const ch of word){
          if(ctx.measureText(line+ch).width>width){lines.push(line);line='';}
          line+=ch;
        }
      }
      if(line)lines.push(line);
      return lines;
    }
    function paragraph(text,centre,height,start,width=960){
      let size=start, lines=wrap(text,size,width);
      while(lines.length*size*1.25>height && size>14)lines=wrap(text,--size,width);
      lines.forEach((s,i)=>letters(s,centre+(i-(lines.length-1)/2)*size*1.25+size*.28,size,body,ink,600,width));
    }
    ctx.fillStyle=cream;ctx.fillRect(0,0,1200,1500);
    for(const [offset,w,c] of [[32,10,ink],[50,3,red],[62,2,ink]]){
      ctx.lineWidth=w;ctx.strokeStyle=c;ctx.strokeRect(offset,offset,1200-2*offset,1500-2*offset);
    }
    letters('WILLIAM GEORGE WORKS',129,38,title,ink,317,424);
    letters(ruling.number.toUpperCase(),128,33,title,red,915,355);
    rule(155);
    letters('OFFICIAL TRIBUNAL RULING',276,105,title,ink);
    rule(307,100,1000,red,9);
    if(image)ctx.drawImage(image,452,338,296,296);
    else letters('ARTHUR',520,88,hand,red);
    letters('LANCASHIRE',492,39,title,blue,265,270);
    letters(ruling.date.toUpperCase(),492,35,title,blue,931,278);
    rule(453,136,258,blue);rule(513,136,258,blue);
    rule(453,802,258,blue);rule(513,802,258,blue);
    letters('IN THE MATTER OF',692,38,title,red);
    const subject=ruling.who && !mask.checked?ruling.who+' v. Everybody Else — '+ruling.matter:ruling.matter;
    paragraph(subject,824,221,47);
    rule(950,392,416,red,5);
    paragraph(ruling.verdict,1066,202,49);
    letters('Arthur the Cat',1258,59,hand,blue,385,550);
    letters('CHIEF JUSTICE   /   THE FELINE BENCH',1312,29,title,ink,385,550);
    ctx.save();ctx.translate(886,1260);ctx.rotate(-.12);
    ctx.strokeStyle=red;ctx.lineWidth=8;ctx.strokeRect(-172,-62,344,124);
    ctx.lineWidth=2;ctx.strokeRect(-162,-52,324,104);
    letters(ruling.stamp.toUpperCase(),18,49,title,red,0,288);ctx.restore();
    rule(1360);
    letters('williamgeorgeworks.co.uk/tribunal.html',1417,37,title,ink);
    return canvas;
  }
  async function generate(){
    const version=++serial;
    save.hidden=send.hidden=preview.hidden=true;
    note.textContent='Applying the official paw print…';
    try {
      const image=document.querySelector('.court-top img');
      const ready=await image.decode().then(()=>image,()=>null);
      if(document.fonts)await document.fonts.ready;
      if(version!==serial)return;
      const blob=await new Promise(resolve=>card(ready).toBlob(resolve,'image/png'));
      if(!blob)throw Error();
      if(version!==serial)return;
      if(previous)URL.revokeObjectURL(previous);
      previous=URL.createObjectURL(blob);
      preview.src=save.href=previous;preview.hidden=save.hidden=false;
      note.textContent='You can also press and hold the picture to save it on a phone.';
      if(navigator.canShare && navigator.share && window.File){
        rendered=new File([blob],save.download,{type:'image/png'});
        send.hidden=!navigator.canShare({files:[rendered]});
      }
    }catch{
      if(version===serial)note.textContent='The certificate couldn’t be prepared. Copy the verdict above instead.';
    }
  }
  $('certificate').addEventListener('click',()=>{
    if(!ruling)return;
    paper.hidden=false;generate();paper.scrollIntoView({block:'start'});
  });
  mask.addEventListener('change',generate);
  send.addEventListener('click',async()=>{
    try{await navigator.share({files:[rendered],title:'Arthur’s Tribunal'});}
    catch(e){if(e.name!=='AbortError')note.textContent='Save the PNG and attach it to your message instead.';}
  });
})();
