import {labels} from './labels.mjs'
import {cards,words,daily,practice,day,detect,locales,match,closeChoice,tier,mark,score,streak} from './engine.mjs'
const $=id=>document.getElementById(id),game=$('game'),panel=$('panel'),modal=$('modal')
const get=k=>{try{return JSON.parse(localStorage.getItem('rock.v1.'+k))}catch{return null}}
const put=(k,v)=>{try{localStorage.setItem('rock.v1.'+k,JSON.stringify(v))}catch{}}
const readRuns=()=>{const v=get('history');return Array.isArray(v)?v.filter(r=>Number.isInteger(r.s)&&typeof r.d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.d)&&(r.m===0||r.m===1)):[]}
let lang=detect([get('lang'),...(navigator.languages||[]),navigator.language]),mode=0
let phase='home',date,ids=[],ix,rows=[],end=0,assisted=false,open=false,entry='',mistake='',miss=false,hint=-1,review=0,q,lock=0
const t=n=>labels[lang][n],name=n=>words[n].labels[lang]
const icon=s=>'<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#i-'+s+'"/></svg>'
const btn=(act,label,ic,cls='',props='')=>'<button type="button" data-act="'+act+'" class="'+cls+'" '+props+'>'+icon(ic)+label+'</button>'
const small=(act,label,ic)=>btn(act,'',ic,'small','aria-label="'+label+'" title="'+label+'"')
const full=()=>!!document.fullscreenElement||game.classList.contains('wide')
const topic=()=>t(50+Math.floor(q.id/32))
function garageList(){
 if(q.id>=32||q.id<24&&![0,3].includes(q.id%4))return ''
 return '<p class="roster" lang="en">'+q.choices.map(i=>words[i].labels[0]).join(' · ')+'</p>'
}
function focus(){
 if(game.getBoundingClientRect().top<0||game.getBoundingClientRect().bottom>innerHeight)game.scrollIntoView({block:'start'})
 if(full())game.scrollTop=0
 if($('answer')&&matchMedia('(pointer:fine)').matches)$('answer').focus({preventScroll:true})
 else panel.focus({preventScroll:true})
}
function render(){
 const home=phase==='home',done=phase==='done',play=phase==='play',graded=phase==='review'
 const s=score(rows),runs=readRuns(),r=rows[done?review:ix]
 game.dataset.boost=graded?(r.pts>=90?'high':r.pts>=70?'mid':'low'):'high'
 game.lang=locales[lang];game.dataset.phase=phase;game.dataset.mood=(graded&&r.pts||done&&s>=350)?'win':graded||miss?'miss':'ready'
 $('car').src='art/xmasillion-rockillion-'+({win:'happy',miss:'tired',ready:'car'}[game.dataset.mood])+'.webp'
 $('bar').innerHTML='<div class="brand">'+(home?'<img src="art/xmasillion-rockillion-icon.webp" width="36" height="36" alt="">Rockillion':small('home',t(30),'home')+'<b>'+s+' <small>/ 700</small></b>')+'</div><label>'+icon('globe')+'<select id="lang" aria-label="'+t(73)+'">'+['English','中文','Español','Português','Français','Deutsch'].map((title,i)=>'<option '+(i===lang?'selected':'')+' value="'+i+'">'+title+'</option>').join('')+'</select></label>'+small('history',t(67),'history')+small('full',t(full()?70:37),full()?'shrink':'full')
 $('lang').onchange=e=>{lang=+e.target.value;put('lang',locales[lang]);render();$('lang').focus({preventScroll:true})}
 $('sign').hidden=home
 $('sign').innerHTML=home?'':done?icon('cup')+s+' / 700':(streak(rows)>1?icon('bolt')+t(35)+' × '+streak(rows):icon('flag')+topic())
 $('gameTitle').hidden=!home
 if(home){
  const best=Math.max(0,...runs.filter(r=>r.m===mode&&(mode||r.d===day())).map(r=>r.s))
  $('kind').textContent=t(4)
  $('ui').innerHTML='<p class="intro">'+t(7)+'</p><div class="tabs">'+[0,1].map(i=>btn('mode'+i,t(i),i?'loop':'calendar','','aria-pressed="'+(i===mode)+'"')).join('')+'</div><div class="modeNote">'+icon(mode?'loop':'time')+t(5+mode)+'</div>'+btn('start',t(2+mode),'start','primary launch')+'<div class="aside">'+icon('cup')+t(76)+' · '+best+' / 700</div>'
 }else if(done){
  $('ui').innerHTML='<div class="eyebrow">'+icon('flag')+t(33)+'</div><h2 class="total">'+s+' <small>/ 700</small></h2><p>'+t(58)+'</p><div class="steps">'+rows.map((v,n)=>'<button data-act="review'+n+'" aria-pressed="'+(review===n)+'"><small>'+(n+1)+'</small>'+v.pts+'</button>').join('')+'</div><p class="review">'+cards[r.q].title[lang]+'</p><div class="actions">'+btn('start',t(27),'loop','primary')+btn('share',t(28),'share')+btn('list',t(23),'list')+btn('report',t(26),'mail')+'</div>'
 }else{
  $('ui').innerHTML='<div class="status"><b>'+t(34)+' '+(ix+1)+' / 7</b><span id="time">'+(mode?t(69):t(0))+'</span></div><div class="progress">'+ids.map((_,i)=>'<i class="'+(rows[i]?rows[i].pts?'hit':'skip':ix===i?'now':'')+'"></i>').join('')+'</div><div class="illustration"><img class="clue" width="236" height="88" alt="" src="art/xmasillion-rockillion-q'+q.id+'.webp"></div><h2>'+q.title[lang]+'</h2>'+garageList()+(play?
    '<form id="guess"><input id="answer" aria-label="'+t(11)+'" maxlength="80" placeholder="'+t(11)+'" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="primary" aria-label="'+t(10)+'">'+icon('arrow')+'</button></form><div class="hint" role="status">'+(miss?hint>=0?btn('suggest',t(15)+' '+name(hint)+'?','check','suggest'):t(14):assisted?t(13):t(12)+(lang?' · '+t(63):''))+'</div><div class="actions">'+btn('options',t(8),'list','','aria-expanded="'+open+'" title="'+t(44)+'"')+btn('pass',t(9),'skip')+'</div>'+(open?'<div class="actions options">'+q.choices.map(i=>btn('pick'+i,name(i)+(lang===1&&q.id<32?' <small lang="en">'+words[i].labels[0]+'</small>':''),'dot')).join('')+'</div>':'<div class="fine">'+t(44)+'</div>'):
    '<div class="result" role="status"><strong>+'+r.pts+'</strong><div><b>'+t(r.timeout?16:r.pts===100?19:r.pts?18:17)+'</b>'+(r.pts?' · '+name(r.id)+'<small>'+t(20)+' 50 · '+t(21)+' '+tier(q,r.id)+' · '+t(22)+' '+(r.help?0:10)+'</small>':'')+'</div></div>'+btn('next',t(ix===6?25:24),'arrow','primary launch')+'<div class="actions">'+btn('list',t(23),'list')+btn('report',t(26),'mail')+'</div>')
  if(play){
   const input=$('answer');input.value=entry
   input.oninput=()=>entry=input.value
   input.onkeydown=e=>{if(e.isComposing&&e.key==='Enter')e.stopPropagation()}
   $('guess').onsubmit=e=>{e.preventDefault();guess(input.value)}
   tick()
  }
 }
}
function ask(){
 phase='play';q=cards[ids[ix]];entry='';mistake='';assisted=open=miss=false;hint=-1;end=Date.now()+25000
 render();focus()
}
function start(){
 mode=mode===1?1:0;date=day();ids=mode?practice([...daily(date),...ids]):daily(date);rows=[];ix=0;ask()
}
function guess(raw){
 if(phase!=='play')return
 if(!mode&&Date.now()>=end)return grade(-1,true)
 if(!raw.trim()){$('ui').querySelector('.hint').textContent=t(48);$('answer').focus();return}
 const id=match(q,raw)
 if(id>=0)return grade(id)
 mistake=raw;miss=assisted=true;hint=closeChoice(q,raw);render()
 if($('answer')){$('answer').focus({preventScroll:true});$('answer').select()}
}
function grade(id,timeout=false){
 if(phase!=='play')return
 if(!mode&&Date.now()>=end){id=-1;timeout=true}
 const pts=mark(q,id,assisted)
 rows.push({q:q.id,id,pts,help:assisted,timeout,raw:entry,miss:mistake})
 phase='review';lock=Date.now()+180;render();focus();const b=panel.querySelector('[data-act=next]');b.disabled=true;setTimeout(()=>b.disabled=false,190)
}
function tick(){
 if(phase!=='play'||mode)return
 const left=Math.ceil((end-Date.now())/1000)
 if(left<=0)return grade(-1,true)
 if($('time')){$('time').textContent=left+' s';$('time').classList.toggle('urgent',left<=5)}
}
function popup(html){
 modal.innerHTML=small('close',t(36),'close')+html
 modal.setAttribute('aria-label',modal.querySelector('h2').textContent)
 if(!modal.open)modal.showModal()
}
function feedback(r){
 const title=cards[r.q].title[lang]
 const info=['Review the draft and send it from your email app. Keep personal details out of your report.','请在邮件应用内确认并发送。请勿填写个人隐私。','Revisa y envía el borrador en tu aplicación de correo. Evita los datos personales.','Confira e envie o rascunho no aplicativo de e-mail. Evite dados pessoais.','Vérifiez le brouillon et envoyez-le dans votre messagerie. Évitez les données personnelles.','Prüfe und sende den Entwurf in deiner Mail-App. Vermeide persönliche Angaben.'][lang]
 const action=['Open email draft','打开邮件草稿','Abrir borrador','Abrir rascunho','Ouvrir le brouillon','Mailentwurf öffnen'][lang]
 const copy=['Copy report','复制反馈','Copiar mensaje','Copiar relato','Copier le texte','Bericht kopieren'][lang]
 popup('<h2>'+t(38)+'</h2><p>'+title+'</p><form id="feedback"><label>'+t(39)+'<input id="proposed" maxlength="80"></label><label>'+t(40)+'<textarea id="reason" required maxlength="500" rows="3"></textarea></label><p class="fine">'+info+'</p><div class="actions"><button class="primary">'+icon('mail')+action+'</button><button type="button" id="copyReport">'+icon('share')+copy+'</button></div><p id="receipt" role="status"></p><textarea id="draft" rows="5" readonly hidden></textarea><a id="sendMail" hidden>'+action+'</a></form>')
 $('proposed').value=r.miss||r.raw
 const f=$('feedback')
 const make=()=>{
  if(!$('reason').value.trim()){$('reason').value='';f.reportValidity();return}
  const body=['Rockillion · '+location.host,'#'+(r.q+1)+' · '+date+' UTC · '+t(mode)+' · '+locales[lang],title, r.pts+' / 100',t(39)+' — '+$('proposed').value.trim(),t(40)+' — '+$('reason').value.trim()].join('\n')
  const to=game.dataset.email
  const link=$('sendMail')
  link.href='mailto:'+to+'?subject='+encodeURIComponent('Rockillion #'+(r.q+1)+' · '+location.hostname)+'&body='+encodeURIComponent(body)
  link.hidden=false;$('draft').hidden=false;$('draft').value=to+'\n'+body;$('draft').setAttribute('aria-label',copy)
  return $('draft').value
 }
 f.oninput=()=>{$('draft').hidden=$('sendMail').hidden=true;$('receipt').textContent=''}
 f.onsubmit=e=>{e.preventDefault();if(make())$('sendMail').click()}
 $('copyReport').onclick=async()=>{const text=make();if(!text)return
  try{await navigator.clipboard.writeText(text);$('receipt').textContent=t(29)}
  catch{$('draft').focus();$('draft').select()}
 }
}
game.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b)return
 const act=b.dataset.act
 if(act==='close'){modal.close();return}
 if(act==='full'){
  if(document.fullscreenElement)return document.exitFullscreen()
  if(game.classList.contains('wide'))game.classList.remove('wide')
  else if(document.fullscreenEnabled)try{await game.requestFullscreen()}catch{game.classList.add('wide')}
  else game.classList.add('wide')
  render();focus();return
 }
 if(act==='history'){
  const runs=readRuns()
  popup('<h2>'+t(67)+'</h2>'+(runs.length?runs.slice(0,12).map(r=>'<p class="row">'+r.d+' · '+t(r.m)+'<b>'+r.s+' / 700</b></p>').join(''):'<p>'+t(68)+'</p>'));return
 }
 if(act==='home'&&phase!=='done'){popup('<h2>'+t(45)+'</h2><div class="actions">'+btn('close',t(46),'arrow','primary')+btn('leave',t(47),'home')+'</div>');return}
 if(act==='leave'||act==='home'){modal.close();phase='home';miss=false;render();focus();return}
 if(act.startsWith('mode')){mode=+act.at(-1);render();panel.querySelector('[aria-pressed=true]').focus({preventScroll:true});return}
 if(act==='start')return start()
 if(act==='options'){open=!open;assisted=true;render();panel.querySelector('.options')?.scrollIntoView({block:'nearest'});return}
 if(act==='suggest'){entry=name(hint);guess(entry);return}
 if(act.startsWith('pick')){entry=name(+act.slice(4));return guess(entry)}
 if(act==='pass')return grade(-1)
 if(act==='next'&&phase==='review'&&Date.now()>=lock){
  if(++ix<7)return ask()
  phase='done';review=0;put('history',[{d:date,m:mode,s:score(rows)},...readRuns()].slice(0,90));render();focus();return
 }
 if(act.startsWith('review')){review=+act.slice(6);render();panel.querySelector('.steps [aria-pressed=true]').focus({preventScroll:true});return}
 const r=rows[phase==='done'?review:ix]
 if(act==='report')return feedback(r)
 if(act==='list'){
  const z=cards[r.q]
  return popup('<h2>'+t(23)+'</h2><p>'+z.title[lang]+'</p>'+z.good.map(v=>'<div class="row '+(v===r.id?'chosen':'')+'"><span>'+name(v)+(name(v)!==words[v].labels[0]?'<small>'+words[v].labels[0]+'</small>':'')+'</span><b>+'+mark(z,v,true)+'</b></div>').join('')+'<p>'+t(12)+'</p>')
 }
 if(act==='share'){
  const data='Rockillion · '+t(mode)+' · '+date+' UTC\n'+score(rows)+'/700  '+rows.map(r=>r.pts===100?'★':r.pts?'◆':'·').join(' ')
  try{await navigator.clipboard.writeText(data);b.innerHTML=icon('check')+t(29)}catch{popup('<h2>'+t(28)+'</h2><textarea readonly></textarea>');modal.querySelector('textarea').value=data;modal.querySelector('textarea').select()}
 }
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open&&game.classList.contains('wide')){game.classList.remove('wide');render()}})
document.addEventListener('fullscreenchange',()=>{render();focus()})
document.addEventListener('visibilitychange',tick);setInterval(tick,200)
render()
