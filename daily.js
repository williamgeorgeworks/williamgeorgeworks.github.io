/* A new edition at midnight in Lancashire. No account or new publishing job. */
(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  const zone='Europe/London';
  const localDate=new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'});
  const date=localDate.format(new Date());
  const [year,month,day]=date.split('-').map(Number);
  const serial=Math.floor(Date.UTC(year,month-1,day)/86400000);
  const line=$('edition-day');
  line.dateTime=date;
  line.textContent=new Intl.DateTimeFormat('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:zone}).format(new Date());
  const cases=[
    ['Does the milk go in first?','Milk first','Tea first','I put a paw in first. This settles both ownership and temperature.'],
    ['Who gets the last roast potato?','The cook','First fork in','Leave the kitchen for thirty seconds and the matter will resolve itself.'],
    ['Can you wear slippers to the bins?','Of course','Shoes on','The end of the drive is international waters.'],
    ['Chips on a butty. Which sauce?','Red','Brown','The correct answer was vinegar. I am surrounded by amateurs.'],
    ['Is a Jaffa Cake a suitable breakfast?','Yes','Absolutely not','Fruit, sponge and a thin duvet. I see no difficulty.'],
    ['Is the big light ever necessary?','Sometimes','Never','Only for finding the little light.'],
    ['Should a dog be allowed on the sofa?','Let it up','Floor only','I have consulted the sofa. It is full of me.'],
    ['How many biscuits go with a brew?','Two','The packet','Once opened, the packet counts as a single serving.'],
    ['Should you tell a stranger their tag is out?','Have a word','Let it flap','I wear a bell. Nobody has had the decency to mention it.'],
    ['Can you have gravy with fish and chips?','Pour it on','Outrageous','I will hold the fish while you settle this.'],
    ['Which is the superior end of a loaf?','The crust','The middle','The bag. I put my head in it this morning.'],
    ['Is a chair still yours when you stand up?','Of course','Fair game','Possession is nine tenths of the claw.'],
    ['Which gets top billing on a scone?','Cream on top','Jam on top','Both parties may submit fresh evidence. Two of each.'],
    ['Should a cake go in the fridge?','Keep it cool','In a tin','I am surprised it has lasted long enough to require storage.'],
    ['What do you call the end of a roll of tape?','Easy to find','A myth','My whisker is attached to it. Nobody move.'],
    ['Is five minutes early actually on time?','Yes','Too keen','Dinner was due nine minutes ago. Your objection is academic.'],
    ['Can beans touch the egg?','Let them meet','Build a dam','The sausage has been appointed boundary commissioner.'],
    ['Who controls the car stereo?','Driver','Passenger','The person who can reach the volume knob when the bass lands.'],
    ['Should you wave back at a train?','Always','Keep walking','Nobody is too grand to wave at a child on a train.'],
    ['Where do tomatoes belong?','Fridge','Fruit bowl','On the floor, if they roll as well as I suspect.'],
    ['Must you thank the bus driver?','Every time','A nod will do','A cheery ta costs nothing. The fare has already done enough damage.'],
    ['Are socks acceptable in bed?','Warm toes','Bare feet','Both are legitimate targets under the duvet.'],
    ['Is a fishing trip successful without a fish?','Absolutely','Show me a fish','An enjoyable day, certainly. A disappointing delivery, nonetheless.'],
    ['Can you eat the chips on the walk home?','A few','Wait for plates','An open bag is an invitation. A closed bag is a puzzle.'],
    ['Does a bath need bubbles?','Lots','None','Before we discuss bubbles I should like to establish who authorised the bath.'],
    ['Should you read the last page first?','I do','Never','You may inspect the back cover. Anything further requires a warrant.'],
    ['Can a nap last two hours?','Easily','That’s a sleep','Two hours is the opening stretch.'],
    ['Is a brew still hot after a phone call?','Drink it','Start again','The telephone is a remarkably efficient cooling device.'],
    ['Does the last biscuit need permission?','Ask first','Too late','The court has eaten the exhibit.'],
    ['Do you put the trolley back in the right row?','Always','Nearest gap','Anarchy begins with one small trolley in the large trolley lane.'],
    ['When does the weekend start?','Friday tea','Saturday','As soon as you switch off the laptop. I can assist.']
  ];
  const winter=[
    ['Is a mince pie acceptable before breakfast?','Certainly','Wait till lunch','Breakfast is a social construct. Proceed.'],
    ['Should sprouts be compulsory?','Pile them on','Spare me','Each sprout must be rolled across the kitchen floor for inspection.'],
    ['Can you open one present early?','Just one','Hands off','The box is mine, irrespective of the contents.'],
    ['Who gets to switch the tree lights on?','Youngest','Oldest','The cat who brought the whole thing down has first refusal.'],
    ['When is it time for leftovers?','Boxing Day','Immediately','I have been sitting beside this fridge since November.']
  ];
  const jokes=[
    'Reggie bought a book on procrastination. I’ll let you know how it ends.',
    'My fishing club has a very strict dress code. You have to turn up in schools.',
    'What did the DJ call his allotment? The beet department.',
    'Arthur’s started charging for legal advice. First consultation flea.',
    'I put the kettle in the witness box. It went to pieces under a light grilling.',
    'Why did the ghost keep the receipt? He wanted proof of purchase in the aftersales.',
    'The cheese shop closed early. There was a grate deal of confusion.',
    'I asked the librarian for a book about tides. She said it should be back in six hours.',
    'The boat was spotless. Somebody had taken it through the canal wash.',
    'I bought a second-hand clock. The minute hand was extra.',
    'The printer has joined a band. It jams every Thursday.',
    'How does a cat sign a court order? With a paw of attorney.',
    'I told a joke at the fish counter. It went down well with the sole audience member.',
    'Terry tried stand-up at the pier. The audience was a little wooden.',
    'I wrote a book about a broken pencil. The ending needs sharpening.',
    'Reggie has invented a waterproof teabag. Sales have yet to pick up.',
    'I tried to photograph the wind. All I got was a draft.'
  ];
  const games=[
    ['dead-air-fm','Dead Air FM'],['kitty-grand-prix','The Kitty Grand Prix'],['ferrets-ditch','Ferret’s Ditch'],
    ['grand-theft-kitty','Grand Theft Kitty'],['slay-the-pier','Seen Off'],['red-light-green-light','Red Light, Green Light'],
    ['arthurs-tribunal','Arthur’s Tribunal'],['unemployable-arcade','The Unemployable Arcade'],['lion-and-albert','The Lion and Albert'],['moulding-museum','The Moulding Museum']
  ];
  const [slug,title]=games[serial%games.length], play=$('play-pick');
  play.href=slug==='dead-air-fm'?'games/dead-air-fm/index.html':slug+'.html';
  play.querySelector('img').src=slug==='dead-air-fm'?'games/dead-air-fm/arcade.webp':'thumb-'+slug+'.jpg';
  play.querySelector('strong').textContent=title;
  $('groaner').hidden=false;
  $('groaner').querySelector('p').textContent=jokes[serial%jokes.length];
  const holidays=month===12 && [1,7,13,19,25].includes(day);
  const [question,a,b,verdict]=holidays?winter[([1,7,13,19,25].indexOf(day)+3)%5]:cases[serial%cases.length];
  $('question').textContent=question;
  $('ruling').textContent=verdict;
  // In the existing tally format, plain dates reserve 'fave' at 13 and 14 for
  // this ballot. Gaming uses only terry/reggie, and news has its own n- prefix.
  const api='https://arcade-scores.williamgeorgeworks.workers.dev';
  const status=$('poll-status');
  let chosen=null, busy=false, submitted=false;
  try {
    const prior=JSON.parse(localStorage.getItem('wgw-daily-choice'));
    if(prior?.date===date && [0,1].includes(prior.choice))chosen=prior.choice;
  }catch{}
  function paint(stories){
    buttons.forEach((button,i)=>{
      const count=Number(stories?.[13+i]?.fave)||0;
      button.textContent=(i===chosen?'✓ ':'')+[a,b][i]+(stories?' · '+count:'');
      button.disabled=busy || chosen!==null;
    });
    if(chosen!==null)status.textContent='You voted for “'+[a,b][chosen]+'”. New question tomorrow.';
  }
  async function vote(i){
    if(busy||chosen!==null)return;
    if(localDate.format(new Date())!==date){location.reload();return;}
    busy=true;submitted=true;paint();status.textContent='Counting your vote…';
    try{
      const r=await fetch(api+'/vote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({edition:date,story:13+i,side:'fave'}),signal:AbortSignal.timeout(9000)});
      const j=await r.json();
      if(!r.ok||!j.ok)throw Error();
      chosen=i;
      try{localStorage.setItem('wgw-daily-choice',JSON.stringify({date,choice:i}));}catch{}
      busy=false;paint(j.stories);
    }catch{
      busy=false;paint();
      status.textContent='The ballot box didn’t reply. Check your connection and try again later.';
    }
  }
  const buttons=[a,b].map((name,i)=>{
    const el=document.createElement('button');
    el.type='button';el.onclick=()=>vote(i);$('choices').append(el);return el;
  });
  paint();
  fetch(api+'/tally?edition='+date,{cache:'no-store'}).then(r=>r.json()).then(j=>{
    if(j.ok&&!busy && !submitted)paint(j.stories);
  }).catch(()=>{});
  const winterIssue=month===12 || month===1 && day<=5;
  const special=winterIssue ?
    (month===12 && day<=24 ? ['Christmas at the Works','Door '+day+' is open. Arthur has checked it for mice.','advent-calendar.html','Open the calendar'] :
      ['Christmas at the Works','Six cats. One festive reading break.','comic.html','Read the comic']) :
    month===10 ? ['Halloween trail','Collect the six lanterns on our Lancashire map.','haunted-map.html#trail','Start the trail'] :
    month>=6 && month<=8 ? ['Summer on the prom','Two free daily challenges. Who can beat the tide?','arcade.html#challenges','Take the challenge'] :
    month>=3 && month<=5 ? ['Spring reading club','A short story, a lion and a very Lancashire day out.','taster.html','Read Minding the Ferret'] :
    ['The winter court','Bring your domestic disputes to Arthur.','tribunal.html','State your case'];
  $('season-name').textContent=special[0];$('season-task').textContent=special[1];
  $('season-link').href=special[2];$('season-link').textContent=special[3]+' →';
  function reveal(){
    const el=document.getElementById(location.hash.slice(1));
    if(el?.closest('.home-fold details')){
      el.closest('details').open=true;el.scrollIntoView();
    }
  }
  $('movie').addEventListener('toggle',()=>{
    if(!$('movie').open && $('promo-play').textContent!=='Play the trailer' && $('promo-play').textContent!=='Play it again')$('promo-play').click();
  });
  reveal();window.addEventListener('hashchange',reveal);
  function updateDay(){
    if(!document.hidden && localDate.format(new Date())!==date && !document.querySelector('dialog[open],.stage.running') && !$('join-email')?.value)location.reload();
  }
  document.addEventListener('visibilitychange',updateDay);
  setInterval(updateDay,60000);
})();
