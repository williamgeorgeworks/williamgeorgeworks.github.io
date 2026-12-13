/* Anonymous page totals and five fixed action categories. No field values, full URLs or identifiers. */
(function(){
  'use strict';
  const path=location.pathname, endpoint='https://arcade-scores.williamgeorgeworks.workers.dev/hit';
  function count(page,visit=false){
    try{
      if(navigator.doNotTrack==='1' || localStorage.getItem('wgw-nostats'))return;
      const key='wgw-hit:'+page;
      if(sessionStorage.getItem(key))return;
      const first=visit&&!sessionStorage.getItem('wgw-visit');
      let ref='';
      if(first&&document.referrer){
        try{ref=new URL(document.referrer).origin;}catch{}
      }
      sessionStorage.setItem(key,'1');
      if(first)sessionStorage.setItem('wgw-visit','1');
      fetch(endpoint,{method:'POST',headers:{'Content-Type':'text/plain'},keepalive:true,
        referrerPolicy:'no-referrer',credentials:'omit',body:JSON.stringify({page,first,ref})}).catch(()=>{});
    }catch{}
  }
  if(!path.startsWith('/actions/'))count(path,true);
  // Sent as reserved keys understood by the existing counter. stats.html separates them from page views.
  function event(key){count('/actions/'+key);}
  const book=document.querySelector('[data-book]')?.dataset.book;
  if(book && /^[a-z-]{1,34}$/.test(book)){
    const sample=document.getElementById('sample');
    const onSample=()=>{if(location.hash==='#sample')event('sample/'+book);};
    onSample();window.addEventListener('hashchange',onSample);
    if(sample&&'IntersectionObserver' in window){
      const view=new IntersectionObserver(entries=>{
        if(entries.some(e=>e.isIntersecting)){event('sample/'+book);view.disconnect();}
      },{rootMargin:'0px 0px -25% 0px'});
      view.observe(sample);
    }
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(a&&a.hostname==='www.amazon.co.uk'&&a.pathname.startsWith('/dp/')&&a.hash!=='#customerReviews')
      event('amazon/'+(book||'other'));
  },true);
  document.addEventListener('submit',e=>{
    if(e.target.closest('#join-list') && !e.defaultPrevented && e.target.checkValidity())event('newsletter');
  });
  document.addEventListener('wgw-ruling',()=>event('verdict'));
  const games={
    'grand-theft-kitty':'#startBtn,#dailyBtn',
    'ferrets-ditch':'#goFree,#goDaily',
    'slay-the-pier':'[data-a="begin"],[data-a="resume"]',
    'unemployable-arcade':'#start',
    'kitty-grand-prix':'#startBtn',
    'red-light-green-light':'#startBtn',
    'arthurs-tribunal':'#startBtn',
    'moulding-museum':'#startGame',
    'lion-and-albert':'#begin,#beginq',
    'dead-air-fm':'[data-action="launch"]'
  };
  const game=path.startsWith('/games/dead-air-fm/')?'dead-air-fm':path.slice(1).replace(/\.html$/,'');
  if(!Object.hasOwn(games,game))return;
  function launch(){
    try{
      const recent=JSON.parse(localStorage.getItem('wgw-recent-games')||'[]');
      const valid=Array.isArray(recent)?recent.filter(g=>g!==game&&Object.hasOwn(games,g)):[];
      localStorage.setItem('wgw-recent-games',JSON.stringify([game,...valid].slice(0,3)));
    }catch{}
    event('game/'+game);
  }
  document.addEventListener('click',e=>{if(e.target.closest(games[game]))launch();},true);
  if(game==='dead-air-fm')document.addEventListener('keydown',e=>{
    if(e.code==='Space'&&!e.repeat&&document.querySelector('#launchPanel:not([hidden])'))launch();
  },true);
})();
