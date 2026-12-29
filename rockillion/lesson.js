document.querySelectorAll('.board').forEach(box=>{
 box.addEventListener('click',e=>{
  const pick=e.target.closest('[data-pick]')
  if(!pick)return
  const right=box.dataset.key
  for(const b of box.querySelectorAll('[data-pick]')){
   b.setAttribute('aria-pressed',b===pick?'true':'false')
   b.dataset.right=b.dataset.pick===right?'yes':'no'
  }
  box.querySelector('output').textContent=(pick.dataset.pick===right?'Correct! ':'Try the highlighted answer. ')+box.dataset.note
 })
})
const menu=document.querySelector('.rk-head details')
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}})
