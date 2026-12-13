(function(){
  'use strict';
  const $ = s=>document.querySelector(s);
  const old = {'#haunted-taster':'book-haunted-lancashire.html#sample','#disagreement-taster':'book-great-british-disagreement.html#sample'};
  function taster(){
    if ($('.six-books') && old[location.hash]) location.replace(old[location.hash]);
  }
  taster();
  window.addEventListener('hashchange',taster);
  if (!$('#games')) return;
  const games = Array.from(document.querySelectorAll('.cab'));
  const random = $('#shuffle');
  random.hidden=false;
  random.onclick = () => games[Math.floor(Math.random()*games.length)].querySelector('a').click();
  function recent(){
    const row = $('#recent-games');
    try {
      const ids=JSON.parse(localStorage.getItem('wgw-recent-games')||'[]');
      const entries=games.filter(g=>ids.includes(g.id)).sort((a,b)=>ids.indexOf(a.id)-ids.indexOf(b.id));
      row.replaceChildren();
      const title=document.createElement('b');
      title.textContent='Recently played';
      row.append(title);
      entries.forEach(g=>{
        const a=document.createElement('a');
        a.href=g.querySelector('a').href;
        a.textContent=g.querySelector('strong').textContent;
        row.append(a);
      });
      row.hidden=!entries.length;
    } catch(e){row.hidden=true;}
  }
  recent();
  window.addEventListener('pageshow',recent);
  const panels=Array.from(document.querySelectorAll('.arc-panel'));
  function section(){
    const fragment=location.hash.slice(1);
    const node=document.getElementById(fragment);
    const view=node?.closest('.arc-panel') || (fragment==='dead-air-fm-trophies' ? $('#badges') : $('#games'));
    panels.forEach(p=>p.hidden=p!==view);
    document.querySelectorAll('.aisles a').forEach(a=>{
      if(a.hash==='#'+view.id)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
    if(fragment && (node || fragment==='dead-air-fm-trophies')){
      const target=node && (node!==view || node.id==='send-score') ? node : $('.aisles');
      target.setAttribute('tabindex','-1');
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  section();
  window.addEventListener('hashchange',section);
})();
