(function(host){
'use strict';
const A=typeof module==='object'?require('../shared/paper.js'):host.Paper,R=typeof module==='object'?require('./score.js'):host.StageRules
const {ink,oil,paint,pale,teal,coral,wine,marine,yellow}=A,plain='#fff1cd',red='#ac351f',sage='#43766b',black='#0d292d'
const C=Math.cos,S=Math.sin,P=Math.PI,numerals='一二三四五六七八'
const X=i=>208+i*161,Y=[361,318,342]
function setBack(c){
 const {save,restore,stroke,path,txt,oval,r,flower,stamp}=A.brush(c)
 c.lineCap='round';c.lineJoin='round'
 r(0,0,1536,960,'#eee3ca')
 let seed=8191
 function rng(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
 function silk(x,y,w,h,alpha){
    c.save();c.globalAlpha=alpha
    for(let i=0;i<(w*h/49);i++){
      const a=x+w*rng(),b=y+h*rng(),v=rng()
      r(a,b,.37+v*2.5,.26+rng()*1.71,rng()<.54?'#fff9db':'#643c2a')
    }c.restore()
 }
 silk(0,0,1536,960,.09)
 // Marquee on thick printed paper.
 r(0,0,1536,6,red)
 save(73,53,1,-.16)
 for(let i=-4;i<=4;i++){
   save(0,17,1,i*.262);path('M0 4 L-6 -38 Q0 -42 6 -38Z',i%2?red:'#d55d2b');stroke([[0,3],[0,-38]],'#812e24',1.2);restore()
 }
 stamp(0,17,4,pale,wine);flower(0,-11,1.09,pale,red)
 restore();txt('借影班',129,51,48,ink,'left',900,'display')
 r(288,30,1,42,'#c3aa81')
 txt('八 拍 皮 影 戏',312,43,17,red,'left',800)
 txt('PAPER TROUPE',311,66,14,ink,'left',600,'num')
 stroke([[34,94],[1502,94]],ink,1.6)
 // The stage stands separate from its bound cue book.
 r(32,110,994,488,ink,null,0,12);r(41,119,976,470,null,'#eab164',2.5,8)
 r(50,128,958,451,'#61252a','#9d5738',2,5)
 let g=c.createRadialGradient(530,298,10,531,343,540);g.addColorStop(0,'#ffefbe');g.addColorStop(.47,'#f8d788');g.addColorStop(.99,'#de883f')
 r(78,141,902,382,g)
 c.save();c.beginPath();c.rect(78,141,902,382);c.clip()
 for(let j=0;j<13;j++){
   save(656,277,1,.48332*j)
   path('M0 0 L-40 -441 L40 -441Z','#ffecc81a');restore()
 }
 oval(646,259,88,88,'#fff2c3')
 oval(646,259,95,95,null,'#fff4b7',1.5)
 function auspicious(x,y,size){
  save(x,y,size)
  path('M-71 11C-48 8 -60 -14 -36 -8C-32 -27 1 -35 14 -9Q40 -16 41 2C46 5 67 3 78 10H-71Z','#fff2bc')
  path('M-68 16 L-23 16 Q-16 16 -16 9 Q-17 1 -25 4 Q-31 11 -22 10 M-9 18 H60',null,'#fff2c3',3)
  restore()
 }
 auspicious(351,234,.77);auspicious(720,272,.62);auspicious(858,205,1.16);auspicious(145,311,.93)
 path('M14 363 Q139 264 176 279 Q209 294 268 345 Q328 261 420 354 Q455 319 499 317 Q563 308 610 381 Q639 378 685 345 Q763 320 865 269 Q913 266 1030 371 L1030 511 H0Z','#d0945e')
 path('M0 307 Q152 361 196 353 Q241 349 323 297 Q357 281 409 370 Q478 344 520 370 Q616 439 705 354 Q797 300 883 326 Q943 306 1061 313 L1059 511 H0Z','#bc915d')
 path('M-30 375 Q183 350 218 381 C297 426 321 342 427 383 Q592 442 718 382 Q897 283 1044 293 L1044 499 H0Z','#467365')
 for(let j=0;j<6;j++)path('M40 '+(423+j*6)+' Q200 '+(389+j*7)+' 371 '+(421+j*6)+' T1020 '+(383+j*6),null,'#d7c381',1.4)
 function pine(x,y,size){
   save(x,y,size);stroke([[2,0],[-1,-53],[-9,-103],[0,-142]],ink,6)
   for(let n=0;n<5;n++){
     const side=(-1)**n
     save(0,-39-n*23,side*(1.-n*.082),-.07*n,1-n*.098)
     path('M0 0 L27 -23 L54 -19 Q46 -42 11 -36 Q6 -37 0 -31 L-4 -29Z',ink)
     path('M-11 -17 Q-1 -34 22 -32 Q53 -27 71 -19 Q54 -17 37 -19 Q12 -21 -11 -17',ink)
     restore()
   }
   restore()
 }
 pine(99,406,1.5);pine(930,388,.976);pine(893,383,.491)
 path('M0 404 Q130 421 278 404 T576 409 T970 380 L1100 544 H0Z','#1b5352')
 for(let i=0;i<8;i++){
   let a=418+i*10
   path('M59 '+a+' Q231 '+(a+12)+' 370 '+a+' T755 '+a+' T1080 '+a,null,i%3?'#46796a':'#81a275',1.2)
 }
 for(let j=0;j<5;j++){
   let x=X(j);r(x-73,183,146,276,'#fff1c729','#ffe6ac75',1,63)
   stroke([[x,405],[x,475]],'#eec273',1.1)
   for(let i=-1;i<=1;i++)oval(x+33*i,456,42-6*Math.abs(i),4.7,null,'#d6b866',1.27)
 }
 silk(79,154,900,363,.16)
 c.restore()
 // Traditional ridge, bracket sets and valance.
 for(let a=0;a<17;a++){
  let x=83+a*55.9
  path('M'+(x-30)+' 139 l2 29 q27 24 55 0 l1 -29Z',a%2?wine:red,'#edab57',1.8)
  flower(x,159,1.07,'#ffbc5d',wine,6)
 }
 r(70,131,920,11,ink,'#edb062',1.25)
 for(let j of [-1,1]){
  save(530+443*j,145,-j,0,1)
  r(-14,0,30,363,wine,'#e3a456',2.6,4)
  r(1,7,3,352,'#d97039')
  path('M11 -2 H186 Q125 29 112 41 Q69 75 38 151 L10 229 Z',wine,'#e9a453',3.3)
  for(let i=0;i<3;i++)path('M'+(24+i*43)+' 11 Q44 74 17 '+(178-i*36),null,i%2?'#d47a3d':'#65232b',7.5)
  path('M11 212 Q41 237 44 359 H8Z',wine,'#e49343',2)
  r(4,191,28,15,yellow,oil,2,4)
  for(let y of [62,122,278,336]){stamp(-2,y,8.3,'#e3a354','#fbd889')}
  restore()
 }
 r(60,496,936,12,oil,'#dda056',3)
 r(56,510,944,64,ink,'#c49052',2)
 for(let i=0;i<5;i++){
   const x=X(i);oval(x,458,52,10,'#183b3c','#e0b874',2)
   r(x-51,458,102,23,ink);oval(x,480,51,7,ink,'#cea157',1.5);oval(x,458,52,10,'#68988a','#f1cc83',2)
   txt(numerals[i],x,478,19,plain,'center',800,'display')
 }
}
function frame(c,base,l,v){
 const {save,restore,stroke,path,txt,oval,r,flower,stamp,seal,puppet}=A.brush(c),buttons=[]
 const btn=(id,label,x,y,w,h)=>buttons.push({id,label,x,y,w,h})
 c.drawImage(base,0,0,1536,960);c.lineJoin='round';c.lineCap='round'
 let b=v.beat,t=v.time||0,p=R.pose(l,v.state,b),cue=R.read(l,v.state),done=cue.solved,active=v.actor
 // Level tabs.
 txt('选戏',651,54,18,sage,'right',700)
 for(let i=0;i<8;i++){
    let x=686+55*i,chosen=l.id===i+1
    if(chosen){path('M'+(x-23)+' 6 h46 v73 l-23 -7 -23 7Z',red)}
    txt(numerals[i],x,46,27,chosen?plain:ink,'center',800,'display')
    if(v.bests?.[i])oval(x,68,3.2,3.2,chosen?pale:coral)
    btn('scene'+i,'选择第'+numerals[i]+'出',x-25,12,51,68)
 }
 for(let [x,s,label,id]of [[1170,'↶','撤回','undo'],[1296,'↻','重排','reset'],[1420,'?','玩法','help']]){
    r(x-55,28,110,49,'#f8ecd1','#b59969',1.4,25)
    txt(s,x-29,53,24,red,'center',700);txt(label,x+14,52,19,ink,'center',700)
    btn(id,label,x-55,28,110,49)
 }
 if(p.rear)r(102,182,854,267,'#08597831')
 // At the bell, the back puppet is completely occluded. Use a single cutout per window.
 const travel=v.travel||0,nxt=R.pose(l,v.state,b+1)
 const alpha=travel*travel*(3-2*travel)
 for(const id of (alpha<.5?p.stack:nxt.stack)){
   let k=p.visible.indexOf(id),end=nxt.visible.indexOf(id)
   if(k<0&&(!travel||end<0))continue
   const a=X(k<0?end:k),z=X(end<0?k:end)
   const x=a+(z-a)*alpha
   const show=k<0?alpha:end<0?1-alpha:1
   if(show<.035)continue
   c.save();c.globalAlpha=show
   const dip=1.+.014*S(2.4*t+id),bob=S(t*3+1.2*id)*(id===1?8:3),h=Y[id]+bob+(1-show)*36-S(travel*P)*(10+id*9)
   const sx=[1.07,.92,.941][id]
   const scale=sx*dip*(1-.165*(v.pop||0))*(.77+.23*show),f=(v.state[id]&8)?-1:1
   stroke([[x-12*f,h+6],[x-24*f,453]],'#75432c',3.8)
   stroke([[x+12*f,h-5],[x+11*f,453]],'#825439',2.44)
   c.save();c.shadowColor='rgba(81,34,14,.22)';c.shadowOffsetX=2.13;c.shadowOffsetY=3.57;c.shadowBlur=5
   puppet(id,x,h,scale,t*3.2+id,f);c.restore()
   if(id===active){
      oval(x,456,44,5,null,'#ffe49d',3)
      for(let j=0;j<3;j++)flower(x-46+44*j,435-7*S(t*2.4+j),.55,'#ffe89d',coral,4,t)
   }
   c.restore();if(!travel)btn('actor'+id,'选'+('兔鲤鹤'[id]),x-69,218,138,250)
 }
 // Little suspended lamps and frame trim.
 for(let j=0;j<2;j++){
   let x=157+j*743
   save(x,169,1,.064*S(t*2+j))
   r(-1.45,0,3,27,oil);oval(0,41,21,24,red,'#a73620',2)
   for(let rx of [9,16])oval(0,41,rx,24,null,'#ffc278',1.6)
   for(let y of [17,62])r(-10,y,20,5,oil,yellow,1,2)
   r(-2,66,4,16,yellow)
   for(let k=-2;k<3;k++)stroke([[1.5*k,80],[3*k,97]],red,2)
   restore()
 }
 // Transport and the eight bells.
 r(75,521,136,44,'#f4ba5f',null,0,22)
 txt(v.playing?'Ⅱ　停住':'▶　走戏',143,543,20,ink,'center',800)
 btn('play','播放或暂停',74,519,137,50)
 for(let i=0;i<8;i++){
   const a=277+i*66,match=cue.beats.find(g=>g.t===i)
   const h=i===b?plain:l.back.includes(i)?'#9ac9c1':'#ebbc73'
   if(b===i)oval(a,542,21,21,h)
   else oval(a,542,18.5,18.5,null,h,1.5)
   txt(i+1,a,542,21,b===i?ink:h,'center',800,'num')
   if(match)oval(a,568,3.5,3.5,match.ok?'#91eac2':'#fa984a')
   btn('beat'+i,'第'+(i+1)+'拍',a-26,515,52,59)
 }
 txt(travel?'过窗 …':p.rear?'背灯 · 反照':'正灯 · 顺照',904,544,20,p.rear?'#b5e2da':pale,'center',800)
 // Paper strips, numbers and reversible controls.
 const bg='#f9eed7'
 r(33,617,993,313,bg,'#ba9d71',1.5,8)
 txt('拨 动 纸 带',59,650,18,ink,'left',800)
 txt('起点',213,650,17,sage,'center')
 txt('纸带上的数字是正灯窗号，短横是藏在幕后。',478,650,16,sage,'center',500)
 txt('退 / 进',797,650,17,sage,'center',700)
 txt(l.flip?'换向':'正演',938,650,17,sage,'center',700)
 for(let j=0;j<3;j++){
    let y=710+j*83,selected=j===active,ok=j<v.state.length,hue=paint[j]
    if(!ok){
       if(j===v.state.length){
        stroke([[55,y-43],[1005,y-43]],'#caaa75',1)
        txt(j===1?'先试一个影子。到第二出，鲤鱼就会上场。':'下一出，白鹤也要来借一盏灯。',529,y+9,22,sage,'center',600,'display')
       }continue
    }
    r(47,y-36,963,72,selected?'#f5dcac':'#efe1c5',selected?hue:'#ddc99f',selected?1.8:1,7)
    oval(88,y,23,23,hue);seal(j,88,y,13,plain,hue)
    txt('兔鲤鹤'[j],128,y,26,hue,'left',900,'display')
    txt(''+((v.state[j]&7)+1),213,y,25,hue,'center',700,'num')
    const index=p.actors[j].at
    for(let k=0;k<8;k++){
       let x=282+k*52,opt=k===index
       r(x-20,y-22,40,44,opt?hue:'#fff6df',opt?hue:'#d8bc8a',1,4)
       txt(l.paths[j][k]<0?'–':l.paths[j][k]+1,x,y,23,opt?plain:ink,'center',700,'num')
       if((v.state[j]&7)===k)path('M'+(x-5)+' '+(y+26)+'h10 l-5 6Z',hue)
    }
    btn('actor'+j,'选'+('兔鲤鹤'[j]),50,y-38,652,75)
    for(let i=0;i<2;i++){
       let x=760+73*i
       r(x-31,y-25,62,50,i?ink:'#fff5d7',ink,1.9,8)
       stroke([[x+(i?-5:5),y-10],[x+(i?6:-6),y],[x+(i?-5:5),y+10]],i?pale:ink,3.6)
       btn('move'+(3*j+i),R.name(3*j+i),x-33,y-31,66,62)
    }
    let rev=v.state[j]&8
    if(l.flip){r(887,y-24,100,48,rev?red:'#ffefd0',rev?red:'#b99868',1.5,24);btn('move'+(3*j+2),R.name(3*j+2),885,y-32,104,64)}
    txt(rev?'逆演':'正演',938,y,19,rev?plain:l.flip?ink:'#917e64','center',700)
 }
 // Chapter and beat register.
 r(1048,110,456,820,'#fff3d7','#b69a6d',1.6,8)
 r(1048,110,456,88,ink,null,0,[8,8,0,0])
 r(1070,110,43,69,red)
 txt(numerals[l.id-1],1091,149,30,plain,'center',800,'display')
 txt(l.name,1134,156,35,plain,'left',800,'display')
 txt(cue.score+'/'+cue.beats.length,1477,155,24,'#eac583','right',700,'num')
 const instruct=v.message||l.tip
 const lines=[]
 for(let i=0;i<instruct.length;i+=20)lines.push(instruct.slice(i,i+20))
 for(let i=0;i<Math.min(3,lines.length);i++)txt(lines[i],1072,227+i*28,19,v.message?red:ink,'left',600)
 const linkNames=l.links.map(([a,b,w])=>'兔鲤鹤'[a]+(w>0?'带':'反带')+'兔鲤鹤'[b])
 txt(linkNames.length?linkNames.join('    '):'同一扇窗只看最前的剪影',1072,305,16,sage,'left',700)
 stroke([[1070,328],[1481,328]],'#c2a16e',1.4)
 txt('拍',1098,354,16,sage,'center',700)
 for(let j=0;j<5;j++)txt(numerals[j],1165+j*55,353,20,sage,'center',800,'display')
 txt('对上',1458,354,15,sage,'center')
 for(let i=0;i<cue.beats.length;i++){
   let el=cue.beats[i],y=394+i*45,lit=l.back.includes(el.t),on=el.t===b
   r(1064,y-20,425,40,on?'#f7d992':lit?'#dbeadf':i%2?'#fae8cc':'#f9efd9',on?'#ad581c':null,1.35,4)
   oval(1098,y,15,15,lit?teal:'#a8522d');txt(el.t+1,1098,y,18,'white','center',800,'num')
   for(let k=0;k<5;k++){
     let x=1165+k*55,id=el.wanted[k]
     seal(id,x,y-1,11.2,id<0?'#a78967':paint[id],plain)
     if(id!==el.actual[k])stroke([[x-9,y+15],[x+9,y+15]],'#bd4823',2)
   }
   if(el.ok){oval(1458,y,13,13,teal);stroke([[1451,y],[1456,y+5],[1465,y-5]],plain,2.7)}
   else oval(1458,y,9,9,null,'#c6a779',1.5)
   btn('beat'+el.t,'查看指定拍 '+(el.t+1),1061,y-22,430,44)
 }
 const n=cue.beats.length
 if(n<=5){
   const y=402+45*n
   stroke([[1070,y],[1482,y]],'#c2a16e',1.2)
   txt('看台本',1072,y+30,20,red,'left',700,'display')
   txt('点一行，舞台会停在对应的拍子。',1072,y+63,17,ink)
   txt('红线表示还没对上，圆点是空窗。',1072,y+89,17,ink)
   if(n<5)txt('一行五扇窗，全部对上才算一拍。',1072,y+115,17,ink)
 }
 stroke([[1070,751],[1481,751]],'#c2a16e',1.5)
 txt('已拨 '+v.steps+' 次',1070,789,22,ink,'left',800)
 txt('最少 '+l.par+' 次',1210,789,19,sage,'left',700)
 txt('提示 '+(v.cues||0),1478,789,17,sage,'right',600)
 const y=851
 if(done){
   r(1069,y-32,413,64,teal,null,0,7)
   txt(l.id===8?'末出谢幕　·　回到第一出':'此出已齐　·　下一出  →',1274,y,23,plain,'center',800)
   btn('next','下一出',1069,y-32,413,64)
 }else{
   r(1069,y-32,134,64,'#f6dfaa','#ab9166',1.4,7)
   txt('问一步',1136,y,21,ink,'center',700);btn('hint','问一步',1069,y-32,134,64)
   r(1216,y-32,266,64,red,null,0,7)
   txt('查未齐的拍  →',1349,y,21,plain,'center',800);btn('find','查未齐的拍',1216,y-32,266,64)
 }
 txt(v.bests?.[l.id-1]?'本出最佳 '+v.bests[l.id-1]+' 次':'红线未齐　·　蓝底是背灯',1277,905,16,sage,'center')
 if(v.help){
    r(0,0,1536,960,'#0d272cd4')
    r(264,116,1008,722,'#fff1ce',oil,3,14)
    txt('借影班　·　看戏须知',343,193,43,ink,'left',800,'display')
    let list=[
     '每出八拍。右页是目标，点一行停到这拍，红线标出不符的窗。',
     '拨轮让整条纸带前进或后退一格。实色方块是当前格，小三角是起点。',
     '数字 1 到 5 是正灯窗号，短横表示藏在幕后。逆演从起点倒读。',
     '同窗只看前面的影子。正灯时鹤遮鲤、鲤遮兔。背灯把窗和顺序都翻转。',
     '第六出起有牵线。手拨一次只牵直接相邻的轮，换向不会传递。',
     '每次进、退、换向各算一步。撤回退一步。问一步只提示，不自动替你拨。',
     '按 1、2、3 选角，← → 拨轮，R 换向，空格走戏，U 撤回，H 提示。'
    ]
    list.forEach((s,i)=>{txt('0'+(i+1),344,273+59*i,22,coral,'left',800,'num');txt(s,398,273+59*i,21,ink)})
    r(913,704,285,70,red,null,0,8)
    txt('回到戏台  →',1055,738,24,plain,'center',700)
    return [{id:'help',label:'回到戏台',x:913,y:704,w:285,h:70}]
 }
 if(v.hover){
    const t=buttons.find(b=>b.id===v.hover)
    if(t)r(t.x,t.y,t.w,t.h,null,'#cf6930',2,8)
 }
 return buttons
}
const api={setBack,frame}
if(typeof module!=='undefined'&&module.exports)module.exports=api;else host.Theatre=api
})(typeof globalThis!=='undefined'?globalThis:this);
