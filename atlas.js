(function(){
  const pins=[...document.querySelectorAll('.pin')];
  const notes=[...document.querySelectorAll('.field-note')];
  const tally=document.querySelector('.lantern-count');
  const visited=new Set();
  const trail=document.getElementById('trail');
  function select(moved){
    const key=location.hash.slice(1);
    const current=notes.find(n=>n.id===key);
    if(current)visited.add(key);
    if(key!=='trail'||!moved){
      notes.forEach(n=>n.hidden=n!==(current||notes[0]));
      pins.forEach((pin,i)=>{
        pin.classList.toggle('lit',visited.has(pin.hash.slice(1)));
        if(!notes[i].hidden)pin.setAttribute('aria-current','location');
        else pin.removeAttribute('aria-current');
      });
    }
    tally.textContent=visited.size===6?'All six lanterns lit. Arthur grants you safe passage to the kettle.':visited.size+' of 6 lanterns lit · Choose a place to light one.';
    if(current && (moved||key)){
      current.focus({preventScroll:true});
      (matchMedia('(max-width:800px)').matches?current:trail).scrollIntoView({block:'start'});
    }else if(key==='trail')trail.focus();
  }
  document.querySelectorAll('.explorer a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{
    if(a.hash===location.hash)select(true);
  }));
  window.addEventListener('hashchange',()=>select(true));
  select(false);
})();
