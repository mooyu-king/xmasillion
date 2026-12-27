const tools=document.querySelector('.tools')
tools.addEventListener('click',e=>{
 const pick=e.target.closest('button')
 if(!pick)return
 for(const b of tools.children)b.setAttribute('aria-pressed',String(pick===b))
 document.querySelector('.lesson output').textContent=pick.dataset.result
})
