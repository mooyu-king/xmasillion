import {bank,words,points,match,deck,utc,languages,detect} from './bank.mjs?v=001ff8d1bbb9'
import {icon,ui} from './ui.mjs?v=001ff8d1bbb9'

const $=id=>document.getElementById(id)
const game=$('game'),panel=$('panel'),bar=$('bar'),modal=$('modal')
const modes=['daily','practice','storm'],langNames=['English','Español','Português','中文','Français','Indonesia']
function isWide(){return Boolean(document.fullscreenElement)||game.classList.contains('expanded')}
function updateFull(){
 const b=bar.querySelector('.square')
 if(!b)return
 const text=t(isWide()?45:44)
 b.setAttribute('aria-label',text)
 b.setAttribute('aria-pressed',String(isWide()))
 b.innerHTML=icon(isWide()?'close':'full')+text
}
function theater(active){
 game.classList.toggle('expanded',active)
 document.documentElement.classList.toggle('in-game',active)
 game.scrollTop=0
 updateFull()
}
async function expand(){
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(isWide()){theater(false);return}
 if(document.fullscreenEnabled){
  try{await game.requestFullscreen();return}catch{}
 }
 // A browser may disallow native full screen in embedded or managed views.
 theater(true)
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!modal.open&&game.classList.contains('expanded'))theater(false)
})
const get=k=>{try{return localStorage.getItem('bfk.v1.'+k)}catch{return null}}
const put=(k,v)=>{try{localStorage.setItem('bfk.v1.'+k,v)}catch{}}
let lang=detect([get('language')||'',...(navigator.languages||[navigator.language])])
let mode=0,phase='home',score,day,run,round,log,q,selected,deadline,timer,last='',attempt='',show=false,review=0
const t=i=>ui[lang][i]
const name=i=>words[i].labels[lang]
const label=i=>name(i)+(lang&&name(i)!==words[i].labels[0]?' · '+words[i].labels[0]:'')
const btn=(action,text,symbol='',cls='')=>`<button type="button" class="${cls}" data-act="${action}">${symbol?icon(symbol):''}${text}</button>`
const key=()=>modes[mode]+(mode===0?day:'')
const feedbackButton=()=>btn('report',t(13),'mail')
const detail=r=>`<p>${t(30)} · <strong>${r.id<0?t(31):label(r.id)}</strong></p><strong>${t(23)}</strong>
 <div class="answers">${bank[r.q].good.map(id=>`<span class="${id===r.id?'picked':''}">${label(id)} <b>+${points(bank[r.q],id)}</b></span>`).join('')}</div>`
function render(){
 game.lang=languages[lang]
 $('game-title').innerHTML=phase==='home'?'':'<h1>Blox Fruits Krillion</h1>'
 $('game-title').hidden=phase==='home'
 game.dataset.phase=phase
 game.dataset.mood=phase==='graded'?(log.at(-1).points?'win':'miss'):phase==='finish'?'win':'ready'
 bar.innerHTML=`<b>${icon('cup')} ${phase==='home'?'Blox Fruits Krillion':score+' / 700'}</b>
 <label>${icon('globe')}<select aria-label="Language" id="lang">${langNames.map((n,i)=>`<option value="${i}" ${i===lang?'selected':''}>${n}</option>`).join('')}</select></label>
 ${btn('full',t(isWide()?45:44),'full','square')}`
 const plate=$('plate')
 plate.hidden=phase==='home'||phase==='finish'
 if(!plate.hidden){plate.src=game.dataset.prefix+q.pic+'.webp';plate.alt=q.title[lang]}
 if(phase==='home'){
  panel.innerHTML=`<div class="choose">${modes.map((m,i)=>btn('mode'+i,t(i),m,mode===i?'on':'')).join('')}</div>
  <h1>Blox Fruits <em>Krillion</em></h1><p>${t(4)}</p><div class="note">${t(5+mode)}</div>${btn('start',t(3),'play','gold launch')}`
 }else if(phase==='finish'){
  panel.innerHTML=`<div class="note">${t(37)} · ${t(score>=560?38:score>=350?39:40)}</div>
   <h2 class="total">${score}<small> / 700</small></h2><p>${t(34)} · ${get(key())||score}</p>
   <div class="steps">${log.map((r,i)=>btn('review'+i,`<small>${i+1}</small>${r.points}`,'',review===i?'on':'')).join('')}</div>
   <p class="review">${bank[log[review].q].title[lang]}</p>
   <div class="actions">${btn('start',t(24),'play','gold')+btn('share',t(25),'copy')+btn('answers',t(42),'list')+feedbackButton()}</div>
   ${btn('home',t(33),'back','sub')}`
 }else{
  const r=log[round]
  panel.innerHTML=`<div class="note">${t(14)} ${round+1} / 7 <b>${mode===2&&phase==='play'?'<span id="time"></span>':t(mode)}</b></div>
   <div class="dots">${run.map((_,i)=>`<i class="${log[i]?log[i].points?'good':'pass':round===i?'live':''}"></i>`).join('')}</div>
   <h2>${q.title[lang]}</h2>`+(phase==='play'?`
   <form id="reply"><input id="answer" maxlength="80" placeholder="${t(15)}" aria-label="${t(15)}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="gold">${t(10)}${icon('next')}</button></form>
   <div id="hint" role="status">${t(36)}${lang?' · '+t(35):''}</div>
   <div class="actions">${btn('options',t(8),'list',show?'on':'')+btn('pass',t(9),'skip')}</div>
   <div class="options" ${show?'':'hidden'}>${q.choices.map(id=>btn('pick'+id,label(id))).join('')}</div>`:
   `<div class="result" role="status"><strong>+${r.points}</strong><span>${t(r.timeout?22:r.points===100?18:r.points===80?19:r.points?20:21)} <br>${r.id<0?t(31):label(r.id)}</span></div>
   ${btn('next',t(round===6?12:11),'next','gold launch')}
   <div class="actions">${btn('answers',t(42),'list')+feedbackButton()}</div>`)
  if(phase==='play'){
   $('answer').value=last
   $('reply').onsubmit=e=>{e.preventDefault();guess($('answer').value)}
   tick()
  }
 }
 if($('lang'))$('lang').onchange=e=>{
  lang=Number(e.target.value);put('language',languages[lang]);last=$('answer')?.value||'';render();$('lang').focus({preventScroll:true})
 }
 updateFull()
}
function tick(){
 if(phase!=='play'||mode!==2)return
 const left=Math.ceil((deadline-performance.now())/1000)
 if(left<=0)return grade(-1,true)
 $('time').textContent=left+' s'
}
function focusGame(){
 if(isWide())game.scrollTop=0
 if(!isWide()&&(game.getBoundingClientRect().top<0||game.getBoundingClientRect().bottom>innerHeight))game.scrollIntoView({block:'start'})
 panel.scrollTop=0
 if($('answer')&&matchMedia('(pointer:fine)').matches)$('answer').focus({preventScroll:true})
 else panel.focus({preventScroll:true})
}
function ask(){
 last='';attempt='';show=false;q=bank[run[round]];phase='play'
 deadline=performance.now()+20000;clearInterval(timer)
 render();if(mode===2)timer=setInterval(tick,200);focusGame()
}
function start(){
 day=utc();run=deck(day,modes[mode]);log=[];score=0;round=0;review=0;ask()
}
function guess(raw){
 const id=match(q,raw)
 if(id<0){
  attempt=raw;$('hint').textContent=t(16);$('hint').className='warn';$('answer').select();return
 }
 grade(id)
}
function grade(id,timeout=false){
 if(phase!=='play')return
 if(mode===2&&performance.now()>=deadline){timeout=true;id=-1}
 clearInterval(timer)
 const gain=points(q,id)
 log.push({q:q.id,id,points:gain,timeout,raw:$('answer').value||attempt})
 phase='graded';score+=gain;render();focusGame()
}
function popup(html){
 modal.innerHTML=btn('close',t(27),'close','dismiss')+html
 modal.setAttribute('aria-label',modal.querySelector('h2')?.textContent||t(27))
 modal.showModal();modal.scrollTop=0
}
function report(r){
 const title=bank[r.q].title[lang]
 popup(`<h2>${t(29)}</h2><p>${title}</p><form id="feedback">
 <label>${t(30)}<input id="picked" maxlength="80"></label>
 <label>${t(41)}<textarea id="note" maxlength="500" rows="4" required></textarea></label>
 <p>${t(43)}</p><button class="gold">${icon('mail')}${t(28)}</button><p>${game.dataset.email}</p></form>`)
 $('picked').value=r.id<0?r.raw:name(r.id)
 $('feedback').onsubmit=e=>{
  e.preventDefault()
  const body=[location.origin+location.pathname,day+' '+modes[mode]+' · '+languages[lang],(r.q+1)+' · '+title,'Answer: '+$('picked').value,'Score: '+r.points,$('note').value].join('\n')
  location.href='mailto:'+game.dataset.email+'?subject=Blox%20Fruits%20Krillion%20%23'+(r.q+1)+'&body='+encodeURIComponent(body)
 }
}
game.onclick=async e=>{
 const b=e.target.closest('button[data-act]');if(!b)return
 const a=b.dataset.act
 if(a==='full')return expand()
 if(a==='close'){modal.close();return}
 if(a.startsWith('mode')){mode=+a.slice(4);render();panel.querySelector('.on').focus({preventScroll:true});return}
 if(a==='start')return start()
 if(a==='home'){phase='home';render();focusGame();return}
 if(a==='options'){show=!show;last=$('answer').value;render();panel.querySelector('[data-act=options]').focus({preventScroll:true});return}
 if(a.startsWith('pick')){const id=+a.slice(4);$('answer').value=name(id);return guess(name(id))}
 if(a==='pass')return grade(-1)
 if(a==='next'){
  if(++round<7)return ask()
  phase='finish';put(key(),Math.max(score,Number(get(key()))||0));render();focusGame();return
 }
 if(a.startsWith('review')){review=+a.slice(6);render();panel.querySelector('.steps .on').focus({preventScroll:true});return}
 const r=log[phase==='finish'?review:round]
 if(a==='report')return report(r)
 if(a==='answers')return popup(`<h2>${bank[r.q].title[lang]}</h2>${detail(r)}`)
 if(a==='share'){
  const text=`Blox Fruits Krillion · ${t(mode)} ${day}\n${score}/700 ${log.map(x=>x.points===100?'★':x.points?'◆':'·').join(' ')}\n${document.querySelector('link[rel=canonical]').href}`
  try{await navigator.clipboard.writeText(text);b.textContent=t(26)}catch{popup('<h2>'+t(25)+'</h2><textarea readonly rows="5"></textarea>');modal.querySelector('textarea').value=text;modal.querySelector('textarea').select()}
 }
}
document.addEventListener('fullscreenchange',updateFull)
render()

// Keep the question and entry row above a mobile keyboard.
window.visualViewport?.addEventListener('resize',()=>{
 if(document.activeElement===$('answer') && visualViewport.height<innerHeight*.8){
  $('reply').scrollIntoView({block:'center',behavior:'instant'})
 }
})
