/* The printed links stay in the HTML for readers without JavaScript. */
(function () {
  'use strict';
  const header = document.querySelector('header.site');
  const nav = header && header.querySelector('nav.main');
  if (!nav) return;
  const here = location.pathname.split('/').pop() || 'index.html';
  const prefix = nav.querySelector('a[href^="/"]') ? '/' : '';
  const groups = {
    Entertainment: [
      ['comic','Monthly comic'],['news','Daily Row'],['gaming','Gaming Row'],
      ['haunted-map','Haunted Lancashire map'],['gazette','The Gazette'],['radio','Dead Air FM · Radio'],['music','Music · 18+'],
      ['taster','Short story'],['advent-calendar','Advent calendar'],['weather','Weather Row']
    ],
    'The Works': [
      ['story','Our story'],['cats','The cats'],['tribunal','Summon the Tribunal'],
      ['letters','Letters'],['dear-terry','Dear Terry'],['office','The office'],
      ['log','The Log'],['accord','The Accord'],['invoices','Invoices'],
      ['employee-of-the-month','Employee of the Month'],['road','The road ahead'],['contact','Contact']
    ]
  };
  function link([slug,title]) {
    const el = document.createElement('a');
    el.href = prefix + slug + '.html';
    el.textContent = title;
    if (slug === 'radio') {
      el.target = '_blank';
      el.rel = 'noopener';
      el.title = 'Listen in a new tab';
    }
    if (slug + '.html' === here) el.setAttribute('aria-current','page');
    if (slug === 'books' && here.startsWith('book-')) el.className = 'section-current';
    return el;
  }
  function control(text,id) {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = text;
    el.setAttribute('aria-controls', id);
    el.setAttribute('aria-expanded', 'false');
    return el;
  }
  nav.id = nav.id || 'wgw-navigation';
  const menu = control('Menu',nav.id);
  menu.className = 'navbtn';
  nav.before(menu);
  const panels = [];
  function closePanels(keep) {
    panels.forEach(({button,list}) => {
      const active = button === keep;
      button.setAttribute('aria-expanded',String(active));
      list.hidden = !active;
    });
  }
  function mobile(open) {
    header.classList.toggle('open',open);
    menu.textContent = open ? 'Close' : 'Menu';
    menu.setAttribute('aria-expanded',String(open));
    closePanels();
  }
  nav.replaceChildren(...[['index','Home'],['books','Books'],['arcade','Arcade']].map(link));
  for (const [name,items] of Object.entries(groups)) {
    const group = document.createElement('div'), list = document.createElement('div');
    group.className = 'press-group';
    list.className = 'press-list';
    list.id = 'press-group-' + panels.length;
    list.hidden = true;
    list.append(...items.map(link));
    const button = control(name,list.id);
    if (list.querySelector('[aria-current]')) button.className = 'section-current';
    panels.push({button,list});
    button.addEventListener('click',()=>closePanels(list.hidden ? button : null));
    group.append(button,list);
    nav.append(group);
  }
  nav.append(link(['shop','Shop']));
  header.classList.add('js-nav','press-menu');
  menu.addEventListener('click',()=>mobile(!header.classList.contains('open')));
  const outside = e => {
    if (!header.contains(e.target)) mobile(false);
    else if (!e.target.closest('.press-group') && e.target !== menu) closePanels();
  };
  document.addEventListener('click',outside);
  document.addEventListener('focusin',e => {
    if (!header.contains(e.target)) mobile(false);
    else if (!menu.offsetWidth) panels.forEach(({button,list})=>{
      if (!list.hidden && !button.parentNode.contains(e.target)) closePanels();
    });
  });
  document.addEventListener('keydown',e => {
    if (e.key !== 'Escape') return;
    const current = panels.find(p=>!p.list.hidden);
    if (current) { closePanels(); current.button.focus(); }
    else if (header.classList.contains('open')) { mobile(false); menu.focus(); }
  });
  const media=matchMedia('(max-width: 900px)');
  if (media.addEventListener) media.addEventListener('change',()=>mobile(false));
  // Long end-of-page directories duplicate the menu. Keep every link one tap away.
  document.querySelectorAll('.closing .wrap').forEach(box=>{
    if (box.querySelectorAll('a').length < 9) return;
    const details = document.createElement('details'), summary = document.createElement('summary');
    summary.textContent = 'More from the Works';
    details.className = 'press-directory';
    details.append(summary,...Array.from(box.childNodes));
    box.append(details);
  });
})();
