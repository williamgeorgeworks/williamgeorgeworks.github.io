/* Seasonal quizzes. Each answer gets an explanation and the final score can be shared. */
(function(){
  'use strict';
  const start=document.getElementById('season-quiz'), card=document.getElementById('quiz-card');
  if(!card.showModal)return;
  const season=Math.floor((Number(document.getElementById('edition-day').dateTime.slice(5,7))%12)/3);
  const editions=[
    ['The winter inquest',[
      ['How many gifts arrive in all twelve verses of The Twelve Days of Christmas?', ['78','364','144'],1,'Count the repeats. By the end, even the partridge is looking for a smaller place.'],
      ['Which word can follow snow, foot and butter?', ['Ball','Flake','Print'],0,'Snowball, football and butterball. The last is how the court describes Arthur after lunch.'],
      ['Which is heavier, a kilo of tinsel or a kilo of sprouts?', ['Sprouts','Tinsel','They weigh the same'],2,'Both weigh a kilo. Only one is likely to be left on your plate.'],
      ['Six cats pull three crackers in pairs. How many cats get a paper hat if each cracker holds one?', ['Three','Six','Two'],0,'Three hats. Six applications. The appeals list opens on Boxing Day.'],
      ['Which word hides a tree in its first three letters?', ['Candle','Firkin','Turkey'],1,'Fir. A firkin also makes an excellent measure of festive optimism.']
    ]],
    ['The spring inspection',[
      ['A gardener plants six rows of five peas. How many peas?', ['Eleven','Thirty','Sixty'],1,'Thirty. The pigeon has independently confirmed the total.'],
      ['Which flower is an anagram of “I say” plus a D?', ['Daisy','Iris','Rose'],0,'Daisy. Also a member of the bench.'],
      ['A seedling doubles in height each week. It is 16 cm tall now. How tall was it two weeks ago?', ['4 cm','8 cm','2 cm'],0,'Eight last week, four the week before.'],
      ['How many vowels are in “Lancashire”, counting repeats?', ['Three','Five','Four'],2,'A, A, I and E. The court accepts no substitutions.'],
      ['Which month comes immediately after April?', ['June','May','March'],1,'May. Permission to put the kettle on is granted.']
    ]],
    ['The promenade trials',[
      ['Three piers, two ice creams on each. How many cones?', ['Five','Six','Nine'],1,'Six, assuming no intervention by gulls.'],
      ['You pass the cat in second place. Where are you now?', ['First','Third','Second'],2,'You take second. First is still ahead, looking unbearable.'],
      ['Which word can follow deck and arm?', ['Chair','Rail','Band'],0,'Deckchair and armchair. Both now occupied.'],
      ['A fish is 20 cm long plus half its length. How long is the fish?', ['30 cm','40 cm','50 cm'],1,'Half is 20 cm. Its length will double again by the time the angler gets home.'],
      ['A tram leaves at 11.48 and runs for 25 minutes. When does it arrive?', ['12.13','12.03','12.23'],0,'Twelve minutes to noon and thirteen after.']
    ]],
    ['The lantern trials',[
      ['In the Cockerham tale, what must the Devil make a rope from?', ['Seaweed','Sand','Smoke'],1,'Sand. Washing it is where the plan really falls apart.'],
      ['What arrives at Wycoller Hall in the old tale?', ['A horseman','A coach full of cats','A fishing boat'],0,'A spectral horseman, with business upstairs.'],
      ['In which year were the Pendle trials held at Lancaster?', ['1812','1712','1612'],2,'1612. The trial records matter more than the myths.'],
      ['What colour gives the legendary lady at Ordsall her name?', ['Grey','White','Green'],1,'The White Lady. Her identity is less certain.'],
      ['Which river runs by Speke Hall?', ['Mersey','Ribble','Lune'],0,'The Mersey. You can find all five answers on the haunted map.']
    ]]
  ];
  const [title,rounds]=editions[season], panel=document.getElementById('quiz-round');
  start.hidden=false;
  document.getElementById('quiz-title').textContent=title;
  let round,score;
  function add(tag,text){
    const node=document.createElement(tag);node.textContent=text;panel.append(node);return node;
  }
  function step(){
    panel.replaceChildren();
    if(round===rounds.length){
      add('h3',score+' out of '+rounds.length);
      add('p',score===5?'Full marks. You may now wear the wig.':score>=3?'The court is impressed. A biscuit is authorised.':'The evidence suggests a second cup of tea and another go.');
      const share=add('button','Share result'), again=add('button','Try again');
      const msg=add('p','');
      share.onclick=async()=>{
        const text='I scored '+score+'/5 in '+title+' at William George Works. Can you beat me?';
        const url='https://williamgeorgeworks.co.uk/#quiz';
        try{
          if(navigator.share)await navigator.share({text,url});
          else{await navigator.clipboard.writeText(text+' '+url);msg.textContent='Copied to your clipboard.';}
        }catch(e){if(e.name!=='AbortError')msg.textContent=text+' '+url;}
      };
      again.onclick=begin;
      again.focus();return;
    }
    const [question,choices,key,reason]=rounds[round];
    add('p','Question '+(round+1)+' of '+rounds.length+' · Score '+score);
    const prompt=add('h3',question);prompt.tabIndex=-1;prompt.focus();
    const buttons=choices.map((choice,i)=>{
      const button=add('button',choice);
      button.onclick=()=>{
        if(i===key)score++;
        buttons.forEach((b,j)=>{b.disabled=true;if(j===key)b.textContent='✓ '+choices[j];});
        add('p',(i===key?'Correct. ':'The answer is '+choices[key]+'. ')+reason);
        const next=add('button',round+1===rounds.length?'See my result':'Next question');
        next.onclick=()=>{round++;step();};next.focus();
      };
      return button;
    });
  }
  function begin(){round=score=0;if(!card.open)card.showModal();step();}
  start.onclick=begin;
  if(location.hash==='#quiz')begin();
  window.addEventListener('hashchange',()=>{if(location.hash==='#quiz')begin();});
  card.addEventListener('close',()=>{if(location.hash==='#quiz')history.replaceState(null,'',location.pathname+location.search);start.focus();});
})();
