// Inputs and the art tools are present. Implement the rule, playback and session API in the brief.
const ctx=document.querySelector('canvas').getContext('2d'),p=Paper.brush(ctx)
let i=0
function select(n){i=(n+8)%8;document.getElementById('note').textContent=LanternBills[i].tip}
function frame(t){
 let level=LanternBills[i]
 p.r(0,0,1024,450,'#fae3ad')
 p.txt((i+1)+'  '+level.name,512,50,40,Paper.ink,'center',800,'display')
 level.paths.forEach((track,id)=>{
   let x=512+(id-(level.paths.length-1)/2)*300
   p.puppet(id,x,222,1.3,t*.002+id)
   p.txt(track.map(a=>a<0?'–':a+1).join('  '),x,365,20,Paper.ink,'center',600)
 })
 requestAnimationFrame(frame)
}
document.getElementById('prev').onclick=()=>select(i-1)
document.getElementById('next').onclick=()=>select(i+1)
select(0);requestAnimationFrame(frame)
