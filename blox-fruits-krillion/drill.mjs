const drill=document.querySelector('.lesson'),out=drill.querySelector('output'),buttons=[...drill.querySelectorAll('button')]
const site=Number(drill.dataset.site)
let start,clock,rep=0
function tick(){
 const left=Math.max(0,20-Math.floor((performance.now()-start)/1000))
 out.textContent=left+' seconds left'
 if(!left){clearInterval(clock);start=0;out.textContent='Time. Try another pair with a shorter name.'}
}
if(site===0){
 const input=drill.querySelector('input')
 input.oninput=()=>{const n=+input.value;out.textContent=n+' rare + '+(7-n)+' safe = '+(420+n*40)+' points out of 700'}
 input.oninput()
}
buttons.forEach((b,i)=>b.onclick=()=>{
 buttons.forEach(button=>button.classList.toggle('on',button===b))
 if(site===4){
  clearInterval(clock)
  if(i===0){start=performance.now();tick();clock=setInterval(tick,150)}
  if(i===1&&start){out.textContent='Stopped at '+((performance.now()-start)/1000).toFixed(1)+' seconds. Can you name both?';start=0}
  if(i===2){out.textContent='20 seconds ready';start=0}
  return
 }
 out.textContent=(site===7?'Rep '+(rep++%3+1)+' of 3 · ':'')+b.dataset.result
})
