(function(root){
'use strict';
const mod=n=>(n+8)&7
const copy=v=>v.slice()
function validate(s,l){
 if(!Array.isArray(s)||s.length!==l.paths.length||s.some(v=>!Number.isInteger(v)||v<0||v>=16))throw Error('Each puppet needs a 4-bit reel setting.');
}
function commands(l){return l.paths.flatMap((_,i)=>[3*i,3*i+1,...(l.flip?[3*i+2]:[])])}
function name(m){return '兔鲤鹤'[Math.floor(m/3)]+['后退一格','前进一格','换向'][m%3]}
function turn(l,s,m){
 validate(s,l)
 if(!Number.isInteger(m)||!commands(l).includes(m))throw Error('Action unavailable');
 const a=m/3|0,k=m%3,out=copy(s)
 if(k===2)out[a]^=8
 else{
   let add=k?1:-1
   const roll=(i,q)=>out[i]=(s[i]&8)|mod((s[i]&7)+q)
   roll(a,add)
   for(const [src,target,weight] of l.links)if(a===src)roll(target,weight*add)
 }
 return out
}
function pose(l,s,beat){
 let t=mod(beat),rear=l.back.includes(t),visible=[-1,-1,-1,-1,-1],actors=[]
 for(let i=0;i<s.length;++i){
   let at=mod((s[i]&7)+((s[i]&8)?-t:t)),x=l.paths[i][at]
   if(x>=0&&rear)x=4-x
   actors.push({id:i,x,at})
 }
 const stack=actors.slice();if(rear)stack.reverse()
 for(const actor of stack)if(actor.x>=0)visible[actor.x]=actor.id
 return {t,rear,actors,visible,stack:stack.map(v=>v.id)}
}
function equals(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i])}
function read(l,s){
 validate(s,l)
 let beats=[],score=0
 for(const g of l.targets){
   const now=pose(l,s,g.t).visible
   const ok=equals(now,g.v);if(ok)score++
   beats.push({t:g.t,wanted:g.v.slice(),actual:now,ok})
 }
 return {beats,score,solved:score===l.targets.length}
}
function goal(l,s){
 // Compare only audience-visible positions, including the empty ones.
 return l.targets.every(g=>equals(pose(l,s,g.t).visible,g.v))
}
function code(s){return s.reduce((n,x)=>n*16+x,0)}
function shortest(l,s){
 validate(s,l)
 const start=code(s),seen=new Set([start]),edges=commands(l),q=[[s,[]]]
 for(let i=0;i<q.length;i++){
    const [here,path]=q[i]
    if(goal(l,here))return {first:path[0]??null,steps:path.length,route:path,visited:i+1}
    for(const m of edges){
       const nxt=turn(l,here,m),key=code(nxt)
       if(!seen.has(key)){q.push([nxt,path.concat(m)]);seen.add(key)}
    }
 }
 return null
}
function session(l){
 const history=[],initial=copy(l.start)
 validate(initial,l)
 let state=initial,cues=0,cursor=l.targets[0].t
 const view=()=>({state:copy(state),history:history.map(h=>h.move),steps:history.length,cues,cursor,...read(l,state)})
 function act(m){
  const next=turn(l,state,m)
  history.push({state,move:m});state=next
  return view()
 }
 function undo(){if(history.length)state=history.pop().state;return view()}
 function reset(){history.length=0;state=initial;cues=0;cursor=l.targets[0].t;return view()}
 function hint(){const p=shortest(l,state);if(p&&p.steps)cues++;return p}
 function jump(t){if(!Number.isInteger(t))throw Error('Beat must be an integer');cursor=mod(t);return view()}
 function save(){return {id:l.id,revision:1,moves:history.map(v=>v.move),cues,cursor}}
 function load(data){
    if(!data||data.id!==l.id||data.revision!==1||!Array.isArray(data.moves)||!Number.isSafeInteger(data.cues)||data.cues<0||!Number.isInteger(data.cursor)||data.cursor<0||data.cursor>7)throw Error('Cannot use this rehearsal')
    let tmp=initial,records=[]
    for(const move of data.moves){const next=turn(l,tmp,move);records.push({state:tmp,move});tmp=next}
    history.length=0;for(const r of records)history.push(r);state=tmp;cues=data.cues;cursor=data.cursor;return view()
 }
 return {act,undo,reset,view,jump,hint,save,load}
}
const api={commands,name,turn,pose,read,shortest,session,goal,code}
if(typeof module!=='undefined'&&module.exports)module.exports=api
else root.StageRules=api
})(typeof globalThis!=='undefined'?globalThis:this);
