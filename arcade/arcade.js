(()=>{
 const data=[{"title":"WWE Krillion","path":"/wwe-krillion/","cover":"/wwe-krillion/xmasillion-wwe-cover.webp","hook":"Sort events for a holiday quiz"},{"title":"Blox Fruits Krillion","path":"/blox-fruits-krillion/","cover":"/blox-fruits-krillion/xmasillion-blox-cover.webp","hook":"Sort fruit families"},{"title":"Kpop Krillion","path":"/kpop-krillion/","cover":"/arcade/kpop-krillion/xmasillion-kpop-krillion-cover.webp","source":"https://kpopkrillion.app","entry":"/practice/","hook":"A six turn party quiz for friends","drill":[["Warm up","Which answer names the group that released Dynamite?","BTS","RM","0","The group gets this point. RM is one of its members."],["Take turns","Three people share six clues equally. How many each?","Three","Two","1","Each person leads twice. Rotate after every clue."]]},{"title":"Siege Krillion","path":"/siege-krillion/","cover":"/winter/xmasillion-siege-krillion-cover.webp","source":"https://siegekrillion.net","entry":"/partner/","hook":"Christmas game night"},{"title":"Gym Krillion","path":"/gym-krillion/","cover":"/arcade/gym-krillion/xmasillion-gym-krillion-cover.webp","source":"https://gymkrillion.online","entry":"/play/","hook":"Host a holiday gym guessing round","drill":[["Read the clue","Which object times a sprint?","Stopwatch","Wall clock","0","Start and stop controls measure elapsed time."],["Second turn","Who should enter the shared answer?","Every player together","The reader assigned to type","1","Use one typist so the final entry is clear."]]},{"title":"Liftillion","path":"/liftillion/","cover":"/arcade/liftillion/xmasillion-liftillion-cover.webp","source":"https://gymkrillion.online","entry":"/play-lift/","hook":"Play a lifting vocabulary relay","drill":[["Read the clue","Which object adds the measured load?","Weight plate","Collar","0","The large disc supplies the load in this example."],["Second turn","What keeps the plates in place?","A second platform","A collar","1","The fastener and the disc serve different purposes."]]},{"title":"Doomsday Quiz","path":"/doomsday-quiz/","cover":"/arcade/doomsday-quiz/xmasillion-doomsday-quiz-cover.webp","source":"https://doomsdayquiz.games","entry":"/play/","hook":"Run a family movie quiz night","drill":[["Read the clue","A question asks which movie contains a scene. What do you type?","The title","The city","0","A title identifies the film."],["Second turn","Who should see review answers before a second team plays?","Everyone","Only the first team","1","Keep the answer key away from players who have yet to try."]]}],host=location.hostname,home=()=>location.pathname==='/',select=s=>document.querySelector(s)
document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const m of document.querySelectorAll('details[open]')){m.open=false;m.querySelector('summary')?.focus()}})
 addEventListener('pageshow',()=>document.querySelectorAll('.rec-more').forEach(m=>m.open=false))
  const player=select('.arc-player')
 if(!player)return
 const installer=select('header #install-app,header #install-open,header #install-button')
 if(installer){
 let prompt=null
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e})
 installer.addEventListener('click',async()=>{
 if(prompt){const ready=prompt;prompt=null;try{await ready.prompt();return}catch{}}
 let box=select('#arc-install')
 if(!box){
 box=document.createElement('dialog');box.id='arc-install';box.setAttribute('aria-labelledby','arc-install-heading')
 box.innerHTML='<h2 id="arc-install-heading">Keep this game handy</h2><p>On iPhone or iPad, open Share in Safari and choose Add to Home Screen. On Android, look for Install app or Add to Home screen in your browser menu. On a computer, bookmark this page if installation is unavailable.</p><form method="dialog"><button>Close</button></form>'
 document.body.append(box)
 }
 box.showModal()
 })
 }
 const current=data.find(g=>g.path===location.pathname||g.path===location.pathname+'/')
 const open=select('#arc-open'),back=select('#arc-back'),zoom=select('#arc-zoom'),msg=select('#arc-status'),box=select('.arc-window')
 let frame,timer,deadline
 function stop(){clearInterval(timer);clearTimeout(deadline)}
 function reset(){stop();delete player.dataset.ready;player.classList.remove('arc-full');if(document.fullscreenElement===player)document.exitFullscreen().catch(()=>{});sync();frame?.remove();frame=null;box.classList.remove('arc-running');open.hidden=false;back.hidden=true;msg.textContent='';open.focus({preventScroll:true})}
 window.addEventListener('message',e=>{
 if(!frame||e.source!==frame.contentWindow||e.origin!==current.source||e.data!=='game-ready')return
 stop();msg.textContent='';player.dataset.ready='yes'
 })
 open.disabled=false
 open.onclick=()=>{
 stop();frame?.remove();delete player.dataset.ready
 frame=document.createElement('iframe');frame.title=current.title;frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin'
 if(matchMedia('(max-width:700px),(max-height:480px)').matches&&!document.fullscreenElement){player.classList.add('arc-full');sync()}
 frame.src=current.source+(open.dataset.entry||current.entry||'/play/');delete open.dataset.entry;box.classList.add('arc-running');open.hidden=true;back.hidden=false;box.append(frame);msg.textContent='Opening game…';if(!player.classList.contains('arc-full'))box.scrollIntoView({block:'center',behavior:'instant'})
 timer=setInterval(()=>frame?.contentWindow?.postMessage('check-game',current.source),350)
 deadline=setTimeout(()=>{reset();msg.textContent='The game did not respond. Try again or open the official site.';open.querySelector('span').textContent='Try again'},35000)
 }
 const daily=select('#arc-daily');if(daily)daily.onclick=()=>{open.dataset.entry='/play-daily/';open.click()}
 back.onclick=reset
 zoom.onclick=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}
 if(player.classList.contains('arc-full'))player.classList.remove('arc-full')
 else try{await player.requestFullscreen()}catch{player.classList.add('arc-full')}
 sync()}
 function sync(){zoom.querySelector('span').textContent=document.fullscreenElement||player.classList.contains('arc-full')?'Exit':'Full screen'}
 document.addEventListener('fullscreenchange',sync)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){player.classList.remove('arc-full');sync()}})
 const drill=select('.arc-drill'),buttons=[...drill.querySelectorAll('button[data-answer]')]
 let q=0,hits=0
 function question(){const step=current.drill[q];drill.querySelector('h3').textContent=step[1];drill.querySelector('small').textContent=step[0].toUpperCase()+' · '+(q+1)+' / 2';buttons.forEach((b,i)=>{b.disabled=false;b.querySelector('span').textContent=step[i+2]});drill.querySelector('output').textContent='';drill.querySelector('.arc-next').hidden=true}
 buttons.forEach((b,i)=>b.onclick=()=>{const step=current.drill[q],ok=i==step[4];if(ok)hits++;buttons.forEach(a=>a.disabled=true);const next=drill.querySelector('.arc-next');next.hidden=false;next.textContent=q?'↻ Practice again':'Next decision →';drill.querySelector('output').textContent=(ok?'Correct. ':'Try a different approach. ')+step[5]+'  Score '+hits+' / 2'})
 drill.querySelector('.arc-next').onclick=()=>{q=1-q;if(!q)hits=0;question();buttons[0].focus()}
 question()
})();