'use strict';
(()=>{
 const cv=document.querySelector('canvas'),c=cv.getContext('2d',{alpha:false}),bg=document.createElement('canvas'),R=StageRules,T=Theatre
 bg.width=cv.width;bg.height=cv.height;T.setBack(bg.getContext('2d'))
 let l,game,actor=0,playing=false,help=false,hover='',message='',hits=[],flight=0,now=0,last=0,ms=0,pop=0
 const a11y=document.getElementById('announce'),small=document.getElementById('mobileText'),selector=document.querySelector('select'),rows=document.getElementById('mobileRows')
 let save={bests:Array(8).fill(null),index:0,books:{}},sessionOnly=false
 const key='tidepost.troupe.v1'
 try{const prev=JSON.parse(localStorage.getItem(key));if(prev&&Array.isArray(prev.bests)&&prev.bests.length===8&&prev.books&&typeof prev.books==='object'&&LanternBills[prev.index]&&Number.isInteger(prev.index)&&prev.bests.every(x=>x===null||Number.isInteger(x)&&x>0))save=prev}catch{sessionOnly=true}
 const rest=()=>{playing=false;ms=0;flight=0}
 const store=()=>{save.books[l.id]=game.save();try{localStorage.setItem(key,JSON.stringify(save))}catch{sessionOnly=true}}
 function text(){
    const v=game.view(),who='兔鲤鹤'[actor]
    const positions=R.pose(l,v.state,v.cursor).visible.map(i=>'·兔鲤鹤'[i+1]).join(' ')
    const s=(message||l.tip)+'　第'+(v.cursor+1)+'拍 '+positions+'　已齐 '+v.score+'/'+l.targets.length+'　已拨 '+v.steps+' 步　选'+who+(sessionOnly?'　仅当前页面保存':'')
    a11y.textContent=l.name+'　'+s;small.textContent=s
 }
 function scene(i){
    l=LanternBills[i];game=R.session(l);save.index=i;actor=0;help=false;rest();message=''
    if(save.books[l.id]){
      try{game.load(save.books[l.id])}catch{message='本出旧记录无法读取，已回到开场。'}
    }
    selector.selectedIndex=i
    rows.replaceChildren()
    for(let j=0;j<l.paths.length;j++){
       let row=document.createElement('div'),tag=document.createElement('span')
       tag.textContent='兔鲤鹤'[j];row.append(tag)
       for(let a=0;a<(l.flip?3:2);a++){
         let btn=document.createElement('button');btn.textContent=['后退','前进','换向'][a];btn.dataset.id='move'+(3*j+a);row.append(btn)
       }
       rows.append(row)
    }
    store();text();draw()
 }
 function press(id){
    if(!id||help&&id!=='help')return
    let k=Number(id.match(/\d+$/)?.[0]||0)
    if(id.startsWith('scene')){scene(k);return}
    const v=game.view()
    message=''
    if(id==='play'){
       if(playing)rest();else playing=true
    }else{
       rest()
       if(id==='help')help=!help
       if(id==='reset'){game.reset();actor=0}
       if(id==='undo'){if(!v.steps)message='还没有拨动纸带。';else{actor=Math.floor(v.history.at(-1)/3);game.undo()}}
       if(id==='next'){
          if(v.solved){scene(l.id%8);return}
          message='还有指定拍没齐。点“查未齐的拍”看看。'
       }
       if(id==='find'){
         const missed=v.beats.filter(g=>!g.ok)
         const next=missed.find(e=>e.t>v.cursor)||missed[0]
         if(next){game.jump(next.t);message='第'+(next.t+1)+'拍，看有红线的窗。'}else message='所有指定拍都已对齐。'
       }
       if(id==='hint'){
          let hint=game.hint()
          if(hint?.first!==null&&hint){actor=Math.floor(hint.first/3);message='试试让'+R.name(hint.first)+'。从这里至少再拨 '+hint.steps+' 次。'}
          else message=hint?'台本已齐。':'当前没有可达解，试试重排。'
       }
       if(id.startsWith('actor')&&k<l.paths.length)actor=k
       if(id.startsWith('beat'))game.jump(k)
       if(id.startsWith('move')){
          if(!R.commands(l).includes(k))message='这出戏还不能换向。'
          else{
             actor=Math.floor(k/3);const next=game.act(k);pop=1
             if(next.solved){
               const best=save.bests[l.id-1]
               save.bests[l.id-1]=Math.min(best||Infinity,next.steps)
               message=(next.steps===l.par?'一拨不多，刚刚好。':'八拍排好了。')+'点走戏，看看完整的一轮。'
             }
          }
       }
    }
    store();text();draw()
 }
 function draw(){
    const v=game.view()
    hits=T.frame(c,bg,l,{...v,beat:v.cursor,time:now,actor,playing,travel:flight,pop,message,bests:save.bests,help,hover})
 }
 const tick=t=>{
    if(document.hidden){last=0;requestAnimationFrame(tick);return}
    const dt=last?t-last:33
    if(dt>=32){
      last=t;now+=Math.min(100,dt)*.001;pop=Math.max(0,pop-dt/235)
      if(playing){
        ms+=dt
        if(ms>=875){game.jump(game.view().cursor+Math.floor(ms/875));ms%=875;text()}
        flight=Math.max(0,Math.min(1,(ms-510)/365))
      }
      draw()
    }
    requestAnimationFrame(tick)
 }
 function hit(e){
    const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*1536/b.width,y=(e.clientY-b.top)*960/b.height
    return hits.find(h=>x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h)
 }
 cv.addEventListener('pointermove',e=>{const item=hit(e);hover=item?.id||'';cv.style.cursor=item?'pointer':'default';cv.title=item?.label||''})
 cv.addEventListener('pointerleave',()=>{hover=''})
 cv.addEventListener('click',e=>{cv.focus({preventScroll:true});press(hit(e)?.id)})
 document.addEventListener('keydown',e=>{
    if(e.target.closest('button,select')||e.ctrlKey||e.metaKey||e.altKey)return
    const k=e.key.toLowerCase()
    const action={'1':'actor0','2':'actor1','3':'actor2','arrowleft':'move'+3*actor,'arrowright':'move'+(3*actor+1),'r':'move'+(3*actor+2),'u':'undo','h':'hint',' ':'play','?':'help','escape':help?'help':null,'enter':'next','f':'find','[':'beat'+((game.view().cursor+7)%8),']':'beat'+((game.view().cursor+1)%8)}[k]
    if(action){e.preventDefault();if(!e.repeat)press(action)}
 })
 document.getElementById('compact').addEventListener('click',e=>press(e.target.dataset.id))
 for(let item of LanternBills){let opt=document.createElement('option');opt.textContent=item.id+' · '+item.name;selector.append(opt)}
 selector.onchange=()=>scene(selector.selectedIndex)
 document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden){rest();store()}})
 window.addEventListener('pagehide',store)
 scene(save.index);requestAnimationFrame(tick)
})();
