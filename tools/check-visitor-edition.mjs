/* Run with node tools/check-visitor-edition.mjs from the repository root.
   The real counter and voting code runs in memory. No external requests. */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const get=f=>readFileSync(f,'utf8');
const {default:worker}=await import('data:text/javascript;base64,'+Buffer.from(get('cloudflare-worker/scores-worker.js')).toString('base64'));
const store=new Map(), env={VOTES:{get:async k=>store.get(k),put:async(k,v)=>store.set(k,v)}};
async function call(path,body){
  const r=await worker.fetch(new Request('https://local.test/'+path,{
    method:body?'POST':'GET',headers:{Origin:'https://williamgeorgeworks.co.uk','User-Agent':'Browser'},
    body:body?JSON.stringify(body):undefined
  }),env);
  assert.equal(r.status,200);
  const j=await r.json();
  assert(j.ok);return j;
}
const edition='2026-12-13';
await call('vote',{edition,story:13,side:'terry'});
await call('vote',{edition:'n-'+edition,story:13,side:'fave'});
for(const story of [13,14,14])await call('vote',{edition,story,side:'fave'});
const t=await call('tally?edition='+edition);
assert.equal(t.stories[13].fave,1);assert.equal(t.stories[14].fave,2);
assert.equal(t.stories[13].terry,1);assert.deepEqual(t.total,{terry:1,reggie:0});
assert.equal((await call('tally?edition=n-'+edition)).stories[13].fave,1);
const keys=['sample/lancashire-ghost-stories','amazon/great-british-disagreement','newsletter','game/grand-theft-kitty','verdict'];
await call('hit',{page:'/books.html',first:true});
for(const key of keys)await call('hit',{page:'/actions/'+key,first:false});
const result=(await call('stats?days=1')).days[0];
assert.equal(result.visits,1);assert.equal(result.views,6);
for(const key of keys)assert.equal(result.pages['/actions/'+key],1);
const books=[...get('books.html').matchAll(/href="(book-.*?\.html)#sample"/g)].map(m=>m[1]);
assert.equal(new Set(books).size,6);
for(const f of books){
  const s=get(f);
  for(const needle of ['id="sample"', 'id="editions"', 'www.amazon.co.uk/dp/', 'class="credit"', 'id="main"'])assert(s.includes(needle),f+' '+needle);
  assert(get('sitemap.xml').includes('/'+f+'</loc>'));
}
const games=[...get('arcade.html').matchAll(/class="launch" href="([^"]+)"/g)];
assert.equal(games.length,10);
for(const [,file] of games)assert(get(file).includes('hits.js'),file);
for(const [,fragment] of get('haunted-map.html').matchAll(/class="pin place-\d+"[^>]*href="#([^"]+)"/g)){
  assert(get('haunted-map.html').includes('id="'+fragment+'"'));
}
console.log('Visitor edition checks passed.');
