(()=>{
if(window.top!==window||window.rockillionLinks)return
window.rockillionLinks=true
const {id,hook,cover}={"id":7,"host":"xmasillion.com","title":"Rockillion – Party games and extra modes | Xmasillion","desc":"Play Rockillion, a free Rocket League quiz on Xmasillion. Take a seven-question party break. Try seven daily clues or untimed practice.","brand":"Xmasillion","cover":"/rockillion/art/xmasillion-rockillion-cover.webp","hook":"Take a seven-question party break"}
const $=(s,p=document)=>p.querySelector(s)
const $$=(s,p=document)=>[...p.querySelectorAll(s)]
const route='/rockillion/',path='a[href="/rockillion/"]'
const sym='<svg class="nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m12 7 5 4-2 5H9l-2-5zM12 7V3M7 11 3 9m14 2 4-2M9 16l-2 4m8-4 2 4"/></svg>'
function anchor(after,kind,extra=''){
 const item=document.createElement('a')
 item.href=route;item.dataset.rock=kind
 item.className=extra;item.innerHTML=after
 return item
}
function copy(reference,kind){
 const item=reference.cloneNode(true)
 item.href=route;item.dataset.rock=kind
 for(const key of ['target','rel','id','aria-current','aria-label','tabindex','download','data-game'])item.removeAttribute(key)
 item.title='Rockillion · Rocket League trivia'
 const img=$('img',item)
 if(img){img.src=cover;img.removeAttribute('srcset');img.alt='Rockillion'}
 const walker=document.createTreeWalker(item,NodeFilter.SHOW_TEXT)
 let node,changed=false
 while(node=walker.nextNode()){
  if(!node.data.trim())continue
  if(/^(?:new|↗|→)$/i.test(node.data.trim()))continue
  if(node.data.includes('More games'))node.data='More games · New'
  else if(!changed){node.data='Rockillion';changed=true}
  else node.data=hook
 }
 return item
}
function menus(){
 const points=['.play-more-links','.play-more-menu > .play-more-links','.play-more-menu','.medical-more nav','.play-dropdown','.medical-more>div','.more-quiz nav','.games-menu ul','header details .max-h-80','.gym-more>div','.music-more>div']
 const node=$(points[id])||$('header details nav,header details .play-more-links,header details .menu,header details>div')
 if(node&&!$(path,node)&&!node.matches('details.mobile,details.mobile-nav')){
  const ref=$('a[href*="krillion/"]',node)||$('a',node)
  if(ref){
   const link=copy(ref,'menu')
   if(ref.parentElement.tagName==='LI'){
    const li=document.createElement('li');li.append(link);ref.parentElement.before(li)
   }else ref.before(link)
  }
 }
 if([3,4].includes(id))for(const n of $$('#desktop-navigation,#mobile-navigation nav,#sidebar-navigation,details.mobile nav')){
  if($(path,n))continue
  const ref=$('a[href*="krillion/"]',n)||$('a:nth-child(2)',n)
  if(ref){const l=anchor(sym+'<span>Rockillion</span>','side');l.setAttribute('aria-label','Rockillion');l.title='Rockillion';ref.before(l)}
 }
}
function cards(){
 const zones=['.game-card-grid','.game-card-grid','.discovery-grid','#collection .catalog-top','.collection-grid','.medical-card-grid','.quiz-cards','.game-cards','#category-puzzle .grid','main','main']
 const zone=$(zones[id])
 if(!zone||$('[data-rock="card"]')||$('a[href="/rockillion/"] img',zone)&&id!==3)return
 const img='<img src="'+cover+'" loading="lazy" width="320" height="180" alt="Rockillion car soccer quiz">'
 if(id===2){
  const c=document.createElement('article');c.className='discovery-card'
  c.innerHTML='<a data-rock="card" href="'+route+'">'+img+'</a><h3>Rockillion</h3><p>'+hook+'.</p><a href="'+route+'" class="button">Play Rockillion →</a>';zone.prepend(c)
 }else if(id===3){
  zone.before(anchor(img+'<span><small>NEW · ROCKET LEAGUE TRIVIA</small><strong>Rockillion</strong>'+hook+'</span><b aria-hidden="true">→</b>','card','rock-feature'))
 }else if(id===4){
  const c=document.createElement('div');c.dataset.region='rockillion';c.className='collection-card'
  c.append(anchor(img+'<div class="collection-copy"><span class="tag">Car soccer · PLAY NOW</span><h3>Rockillion</h3><p>'+hook+'.</p></div>','card'));zone.prepend(c)
 }else if(id===5){
  const c=document.createElement('article')
  c.innerHTML='<a data-rock="card" href="'+route+'">'+img+'</a><h3>Rockillion</h3><p>'+hook+'.</p><a href="'+route+'" class="button">▶ Play Rockillion</a>';zone.prepend(c)
 }else{
  const ref=$(id===8?'a[href="/gd-krillion/"]':id===9?'.gym-pick':id===10?'.music-card':'a.rec-card,a[href="/wwe-krillion/"]',zone)
  if(ref)ref.before(copy(ref,'card'))
 }
}
function announce(){
 const track=$('.arc-track')||$('.updates-track,.update-track,.ticker-track,.news-track,[class*="RecentGamesTicker_track"],.ticker .scroll,.music-track')
 if(!track||track.children.length!==2)return
 const box=track.closest('.arc-news,.game-updates,.updates,.music-news,.ticker,.holiday-news,.campus-ticker,.medical-updates,.latest-strip,aside')
 if(!box)return
 const button=$('button',box)
 if(!button)return
 box.classList.add('rock-news')
 track.classList.add('rock-track')
 for(const [index,group] of [...track.children].entries()){
  if($(path,group))continue
  const link=anchor('<em>NEW</em> Rockillion · Rocket League trivia · '+hook+' ↗','news')
  link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label','New Rockillion game. '+hook+' (opens in a new tab)')
  if(index){link.tabIndex=-1;group.setAttribute('aria-hidden','true')}
  group.prepend(link)
 }
 if(!button.dataset.rockPause){
  button.dataset.rockPause='1'
  // Siege's older strip stops itself once at startup. Leave decorative motion off, keep the news accessible.
  if(id===10&&matchMedia('(prefers-reduced-motion: reduce)').matches&&box.classList.contains('paused')&&button.getAttribute('aria-pressed')==='true')button.click()
  const useLabel=!button.hasAttribute('aria-pressed')
  const pause=()=>{
   const on=useLabel?/resume/i.test(button.getAttribute('aria-label')||'')||box.classList.contains('arc-pause'):button.getAttribute('aria-pressed')==='true'
   if(useLabel&&button.getAttribute('aria-pressed')!==String(on))button.setAttribute('aria-pressed',String(on))
   button.title=button.getAttribute('aria-label')||(on?'Resume updates':'Pause updates')
   track.classList.toggle('rock-still',on)
  }
  button.addEventListener('click',()=>requestAnimationFrame(pause))
  new MutationObserver(pause).observe(button,{attributes:true,attributeFilter:['aria-pressed','aria-label']})
  pause()
 }
}
function refresh(){
 const home=['/','/index.html'].includes(location.pathname)
 if(!home){
  for(const e of $$('[data-rock=side],[data-rock=menu]'))if(!e.closest('header,aside,dialog'))e.remove()
  if(id===8||[2,3,4,5,6].includes(id))menus()
  return
 }
 menus();cards();announce()
}
let queued=false
function queue(){
 if(queued)return
 queued=true;requestAnimationFrame(()=>{queued=false;refresh()})
}
function init(){
 queue()
 new MutationObserver(queue).observe(document.body,{subtree:true,childList:true})
 addEventListener('pageshow',queue)
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()
})();