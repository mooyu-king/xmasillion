import {cards,words} from './bank.mjs'
export const locales=['en','zh','es','pt','fr','de']
export function detect(tags){return tags.map(t=>locales.indexOf(String(t).toLowerCase().split(/[-_]/)[0])).find(i=>i>=0)??0}
export const day=(time=Date.now())=>new Date(time).toISOString().slice(0,10)
function shuffled(n,seed){
 const order=Array.from({length:n},(_,i)=>i)
 for(let i=n-1;i>0;i--){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  const k=Math.floor(seed/4294967296*(i+1))
  ;[order[i],order[k]]=[order[k],order[i]]
 }
 return order
}
// Within a block, each topic visits its 32 cards once. Adjacent pairs
// may swap across blocks, so a card can move by at most one day.
export function daily(date){
 const n=Math.floor(Date.parse(date)/86400000)
 const b=Math.floor(n/32),pos=n-b*32
 const result=Array.from({length:7},(_,i)=>{
  const swap=shuffled(16,Math.imul(b,31169)+i*997)[pos>>1]%2
  return 32*i+shuffled(32,8431+i*1337)[pos^swap]
 })
 return orderRound(result,shuffled(7,Math.imul(n,98227)))
}
// Ease into the roster questions with a mode, rank or match term.
function orderRound(pool,order){
 const warm=order.findIndex(i=>[2,3,6].includes(i))
 ;[order[0],order[warm]]=[order[warm],order[0]]
 const pro=order.indexOf(1)
 if(pro<4)[order[6],order[pro]]=[order[pro],order[6]]
 return order.map(i=>pool[i])
}
export function practice(avoid=[]){
 const list=Array.from({length:7},(_,i)=>{
  const allowed=cards.slice(32*i,32*i+32).map(q=>q.id).filter(n=>!avoid.includes(n))
  return allowed[Math.floor(Math.random()*allowed.length)]
 })
 return orderRound(list,shuffled(7,Date.now()>>>0))
}
const trad='車體賽戰場術熱練門球凍張開輪駕駛風電動擊氣線場鋼銅傳說銀鑽軍超級飛撲爭鏡軌跡聲煙霧頂號贏藍進過時鐵選轉隊極燈龍換護異獨雙後動轉衛觸學雙裝飾雲聖傭獵獲閃電鉤別',simp='车体赛战场术热练门球冻张开轮驾驶风电动击气线场钢铜传说银钻军超级飞扑争镜轨迹声烟雾顶号赢蓝进过时铁选转队极灯龙换护异独双后动转卫触学双装饰云圣佣猎获闪电钩别'
export const normalize=x=>String(x).normalize('NFKD').toLowerCase().replaceAll('ß','ss').replace(/\p{M}/gu,'').replace(/[^a-z0-9\u3400-\u9fff]/g,'').replace(/[\u3400-\u9fff]/g,c=>simp[trad.indexOf(c)]||c)
const forms=words.map(w=>new Set([...w.labels,...w.aka].map(normalize).filter(Boolean)))
export function match(q,raw){
 const val=normalize(raw)
 if(!val)return -1
 return q.good.find(i=>forms[i].has(val))??-1
}
export function closeChoice(q,raw){
 const key=normalize(raw)
 if(key.length<5)return -1
 function near(s){
  if(Math.abs(key.length-s.length)>1||s[0]!==key[0]||key.replace(/\D/g,'')!==s.replace(/\D/g,''))return false
  let i=0
  while(i<key.length&&s[i]===key[i])i++
  return s.length===key.length?s.slice(i+1)===key.slice(i+1):s.length>key.length?s.slice(i+1)===key.slice(i):s.slice(i)===key.slice(i+1)
 }
 const candidates=q.choices.filter(i=>Array.from(forms[i]).some(near))
 return candidates.length===1&&q.good.includes(candidates[0])?candidates[0]:-1
}
export function tier(q,id){
 const k=q.good.indexOf(id)
 if(k<0)return 0
 return q.good.length===1?40:Math.round(2*k/(q.good.length-1))*20
}
export function mark(q,id,assisted=false){
 return q.good.includes(id)?50+tier(q,id)+(assisted?0:10):0
}
export function score(log){return log.reduce((sum,r)=>sum+r.pts,0)}
export function streak(log){return log.reduce((s,r)=>r.pts?s+1:0,0)}
export {cards,words}
