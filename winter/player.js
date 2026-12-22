if (!customElements.get("winter-quiz")) customElements.define("winter-quiz",class extends HTMLElement {
 connectedCallback(){
  // A parser-created element may connect before its children are available.
  this.setupTimer=setTimeout(()=>this.isConnected&&this.setup(),0)
 }
 disconnectedCallback(){clearTimeout(this.setupTimer);this.dispose?.()}
 setup(){
  const find=s=>this.querySelector(s), btn=s=>find('[data-w="'+s+'"]')
  const box=find('.w-window'), player=find('.w-player'), start=btn('start'), expand=btn('expand'), close=btn('close'), status=find('[role=status]')
  const url=new URL(this.dataset.url)
  let frame,poll,timeout
  const controller=new AbortController(), signal=controller.signal
  const stop=()=>{clearInterval(poll);clearTimeout(timeout)}
  function fit(){if(!player.classList.contains('wide'))return
    const v=window.visualViewport;player.style.setProperty('--vh',(v?.height||innerHeight)+'px');player.style.setProperty('--offset',(v?.offsetTop||0)+'px')}
  const enlarge=on=>{
    player.classList.toggle('wide',on)
    expand.setAttribute('aria-pressed',String(on))
    expand.title=expand.querySelector('span').textContent=on?'Exit full screen':'Full screen'
    fit()
  }
  window.visualViewport?.addEventListener('resize',fit,{signal})
  document.addEventListener('keydown',e=>{if(e.key==='Escape')enlarge(false)},{signal})
  expand.onclick=()=>enlarge(!player.classList.contains('wide'))
  const reset=()=>{stop();frame?.remove();frame=null;status.textContent='';player.classList.remove('launched','ready');enlarge(false);start.disabled=false;start.focus({preventScroll:true})}
  close.onclick=reset
  this.dispose=()=>{stop();controller.abort()}
  window.addEventListener('message',e=>{
   if(!frame||e.source!==frame.contentWindow||e.origin!==url.origin||e.data!=='game-ready')return
   stop();status.textContent='';player.classList.add('ready')
  },{signal})
  start.onclick=()=>{
   if(frame)return
   start.disabled=true
   frame=document.createElement('iframe')
   frame.title=this.querySelector('h1').textContent+' game'
   frame.referrerPolicy='strict-origin-when-cross-origin'
   frame.allow='fullscreen; clipboard-write';frame.allowFullscreen=true
   frame.src=url.href;player.classList.add('launched')
   if(matchMedia('(max-width:700px),(max-height:480px)').matches)enlarge(true)
   status.textContent='Loading game…'
   box.append(frame)
   if(!player.classList.contains('wide'))player.scrollIntoView({block:'center',behavior:'instant'})
   poll=setInterval(()=>frame?.contentWindow?.postMessage('check-game',url.origin),250)
   timeout=setTimeout(()=>{reset();status.textContent='Unable to load. Retry or open the official site.';start.querySelector('span').textContent='Retry game'},24000)
  }
  const k=Number(this.dataset.kind),labels=JSON.parse(this.dataset.options)
  const msg=find('.w-lab output'),q=find('.w-question'),opts=find('.w-opts')
  const hints=[
    ['Clubhouse','Theme Park','Kanal','Tower'],
    ['Years 1–7, without A','Assault rifle containing A'],
    ['Pulse','Heartbeat Sensor','Candela','Ying'],
    ['Weight at each end of a short grip','A single handle above a rounded weight','A flat disc with a central opening'],
    ['Bar in front of the shoulders · ___ squat','Step sideways · ___ lunge','Step behind you · ___ lunge']
  ]
  const prompt={
    1:[hints[0],['Europe','Asia'],[0,1,0,1]],
    3:[hints[1],[labels.slice(0,2),labels.slice(2)],[0,1]],
    6:[hints[2],['Operator','Gadget'],[0,1,1,0]],
    8:[hints[3],labels,[0,1,2]],
    9:[hints[4],[labels.slice(0,2),labels.slice(2),labels.slice(2)],[0,0,1]]
  }[k]
  let step,hits,seat
  function fill(values,act){
   opts.replaceChildren()
   values.forEach((v,i)=>{
    const b=document.createElement('button');b.type='button';b.textContent=v
    b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10h13m-6-6 6 6-6 6"/></svg>')
    b.onclick=()=>{for(const x of opts.children)x.setAttribute('aria-pressed',String(x===b));act(i)};opts.append(b)
   })
  }
  function quiz(){
   const [questions,options,answers]=prompt
   q.textContent=(step+1)+' / '+questions.length+' · '+questions[step]
   const choices=Array.isArray(options[0])?options[step]:options
   fill(choices,i=>{
    const correct=i===answers[step];if(correct)hits++
    const detail=k===3?['Ash contains A. Buck passes the exclusion.','AK-12 contains A and is an assault rifle.'][step]:questions[step]+' → '+choices[answers[step]]
    msg.textContent=(correct?'Correct. ':'Look again. ')+detail+' · '+hits+' / '+(step+1)
    step++
    fill([step===questions.length?'Play again':'Next clue'],()=>step===questions.length?resetLab():quiz())
    opts.firstChild.focus({preventScroll:true})
   })
  }
  function resetLab(){
   step=0;hits=0;seat=0;msg.textContent='';q.textContent=''
   if(prompt)return quiz()
   if(k===5){
    q.textContent='Mystery destination'
    function open(){msg.textContent=labels[step++];fill([[ 'Show a hint','Reveal answer','Wrap again'][step-1]],step===3?resetLab:open)}
    fill(['Open the first card'],open);return
   }
   if(k===2){
    function plan(i){const count=i+2
     msg.textContent='Callers for turns 1–7 · '+Array.from({length:7},(_,j)=>1+(seat+j)%count).join(' → ')
     fill(['Rotate opener','Change group size'],x=>{if(x)return resetLab();seat=(seat+1)%count;plan(i)})}
    fill(labels,plan);return
   }
   if(k===4){
    fill(labels,i=>{const t=[40,25,15][i];q.textContent='Seconds for reading'
     fill(['3 seconds','5 seconds','8 seconds'],j=>{msg.textContent=(t-[3,5,8][j]-3)+' seconds for recall and typing · 3 seconds reserved for checking.'})});return
   }
   fill(labels,i=>{msg.textContent=k===0?'Tier '+(i+1)+' · Rare '+(i+1)*20+' / Crowd '+(5-i)*20:['Recall Iana, Maverick and Osa. Check each initial, then play an attacker set.','List three defenders from D through M. Use Echo as your midpoint, then try a defender set.','Alternate one attacker and one defender aloud. Start a mixed set and record your first category miss.'][i]})
  }
  btn('reset').onclick=resetLab;resetLab()
  for(const b of this.querySelectorAll('button[data-w]'))b.disabled=false
 }
})
