(function(host){
'use strict';
const wine='#963641',coral='#d4562e',marine='#135859',ink='#15383a',paint=[wine,coral,marine],pale='#f6dfae',yellow='#efad50',oil='#552439',teal='#267674'
function brush(c){
 const TAU=2*Math.PI,PI=Math.PI,sin=Math.sin,cos=Math.cos
 function save(x,y,s=1,a=0,fy=s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,fy)}
 const restore=()=>c.restore()
 function mark(fill,line,w=1,path=null){if(fill){c.fillStyle=fill;if(path)c.fill(path,'evenodd');else c.fill('evenodd')}if(line){c.lineWidth=w;c.strokeStyle=line; if(path)c.stroke(path);else c.stroke()}}
 function path(d,f,h,w){mark(f,h,w,new Path2D(d))}
 function oval(x,y,rx,ry,fill,h,w=1,a=0){c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);mark(fill,h,w)}
 function r(x,y,w,h,fill,line,lw=1,radius=0){if(radius||line){c.beginPath();c.roundRect(x,y,w,h,radius);mark(fill,line,lw)}else{c.fillStyle=fill;c.fillRect(x,y,w,h)}}
 function stroke(points,col,w=1){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));mark(null,col,w)}
 function txt(msg,x,y,size=20,fill=ink,align='left',weight=500,style='sans'){
   let font=style==='display'?'"STKaiti","KaiTi","Kaiti SC","Songti SC",serif':style==='num'?'Consolas,monospace':'"Microsoft YaHei","PingFang SC",sans-serif'
   c.font=weight+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillStyle=fill;c.fillText(msg,x,y)
 }
 function flower(x,y,size,color,core,arms=6,phase=0){
  save(x,y,size,phase)
  for(let j=0;j<arms;j++){c.rotate(TAU/arms);path('M0 -1 Q-4 -5 0 -8 Q4 -5 0 -1Z',color)}
  oval(0,0,1.8,1.8,core);restore()
 }
 function stamp(x,y,r0,fill,edge){
   oval(x,y,r0,r0,fill,edge,1.4);oval(x,y,.34*r0,.34*r0,edge)
 }
 function hare(t){
   let h=wine,b=oil
   c.lineJoin='round'
   // Hind leg comes from behind the jacket.
   save(-23,19,1,.22*sin(t+.4))
   path('M-16 -20 Q-40 0 -31 19 Q-26 24 -10 22 L-21 50 Q-19 56 -9 56 Q6 59 9 50 Q0 43 -6 45 L11 8 Z',b)
   path('M-20 43 Q-14 47 -6 44 M-20 39 Q-16 43 -4 40',null,yellow,2)
   restore()
   path('M-37 -7 Q-66 -26 -68 1 Q-72 18 -48 18 L-36 13',h,b,3);flower(-57,1,1.21,yellow,pale,5,t*.21)
   save(11,21,1,-.22*sin(t+.1))
   path('M-22 -11 Q-34 12 -14 24 Q-7 35 -3 51 L27 51 Q30 43 7 40 L5 12 L12 -6Z',h,b,3)
   stroke([[0,32],[6,31]],yellow,3.5)
   restore()
   path('M-43 -19 Q-17 -43 7 -33 L19 -27 Q17 5 3 35 C-11 31 -22 45 -52 22 Q-41 5 -43 -19Z',h,b,3)
   path('M-42 -9 Q-32 4 -6 -8 Q-8 13 2 29 Q-26 23 -48 15Z',b)
   path('M-51 14 Q-33 24 -23 24 L2 20 M-38 -8 Q-29 -1 -13 -7',null,yellow,3.1)
   flower(-23,8,1.43,pale,coral,7,.12)
   for(let i=0;i<6;i++)oval(-45+i*7,20+5*sin(i*.57),1.5,1.7,pale)
   save(0,-36,1,.073*sin(t))
   for(let j=0;j<2;j++){
     save(-11+j*13,-18,1,-.74+j*.58+.059*sin(t*2+j))
     path('M-6 12 C-15 -6 -13 -55 -2 -59 C13 -60 15 -19 7 5 Z',h,b,3)
     path('M-4 -3 Q-6 -51 1 -51 Q10 -45 1 -4Z',yellow)
     path('M0 -10 Q-1 -34 1 -43',null,pale,1.8);restore()
   }
   path('M-27 -4 C-33 -31 -5 -41 10 -31 C31 -32 30 -9 40 -7 Q37 11 14 12 L10 22 L-10 25 C-14 12 -31 12 -27 -4Z',h,b,3)
   path('M-15 -24 Q-1 -31 4 -19 Q-13 -16 -18 -4 L-23 -8Z',yellow)
   path('M4 -10 Q11 -24 23 -14 Q21 -3 9 -4Z',pale)
   oval(16,-13,4.8,5,b);oval(18,-15,1.7,1.6,pale)
   oval(38,-6,3.6,3,b);path('M25 4 Q31 6 34 1',null,pale,1.8)
   flower(-8,1,1.18,yellow,pale,5)
   for(let i=0;i<3;i++)stroke([[23,-1+i*2],[48,-4+5*i]],b,1.45)
   restore()
   path('M-31 -30 L-16 -35 Q0 -21 17 -24 L18 -13 Q-2 -8 -31 -30',teal,b,2.4)
   path('M-21 -30 L-49 -40 L-65 -33 L-51 -35 L-70 -27 Q-41 -34 -31 -23Z',teal,b,2)
   save(2,-9,1,-.3+.247*sin(t))
   path('M-9 -9 Q14 -15 28 -6 L57 -19 Q68 -13 62 -6 L28 8 Q9 16 -3 9 Z',h,b,3)
   path('M26 -7 L29 8 M20 -9 L23 10',null,yellow,3)
   stamp(0,0,5.4,yellow,b)
   stroke([[55,32],[55,-53]],b,3)
   save(55,-52,1,.093*cos(t));flower(0,0,1.97,coral,pale,8,t*.13);restore();restore()
 }
 function carp(t){
   const b='#9b3023',a=coral
   save(-40,0,1,.246*sin(t))
   path('M25 1 C-6 -36 -29 -47 -46 -39 Q-37 -20 -19 -9 Q-41 -23 -58 -1 Q-42 22 -20 15 Q-36 26 -46 40 Q-12 44 24 5Z',a,b,3)
   for(let i=-2;i<=2;i++){
    save(3,0,1,i*.34)
    path('M0 0 Q-20 -9 -44 0 Q-16 6 0 0',i%2?pale:yellow);restore()
   }
   restore()
   path('M-42 -17 Q-53 -41 -26 -55 L-29 -43 Q-6 -61 13 -57 L7 -45 L27 -43 L37 -22Z',a,b,3)
   for(let i=0;i<6;i++)stroke([[-29+i*9,-26],[-29+i*7,-43-5*sin(i*.7)]],yellow,2.5)
   path('M-40 19 Q-42 46 -25 55 L-26 45 Q-12 57 12 56 L7 42 L25 38 L32 17Z',a,b,3)
   for(let i=0;i<5;i++)stroke([[-29+i*8,26],[-29+i*7,41+7*sin(i*.72)]],yellow,2.5)
   path('M-58 2 C-39 -29 -8 -38 23 -35 Q58 -38 77 -4 L70 1 L77 7 C55 43 -2 51 -58 2Z',a,b,3)
   path('M27 -31 Q0 0 30 32 Q17 4 32 -25Z',pale)
   save(-3,-1)
   for(let i=-2;i<=2;i++)for(let j=0;j<(Math.abs(i)===2?2:Math.abs(i)===1?3:4);j++){
     save(12-j*14-6*(Math.abs(i)%2),i*11,.96)
     path('M1 -8 Q-18 1 1 8 Q-9 0 1 -8',pale);oval(-.6,0,1.7,2.1,yellow);restore()
   }
   restore()
   oval(49,-10,13,12,pale,b,2.5);oval(52,-10,7.3,7,b);oval(55,-12,2.6,2.7,pale)
   path('M38 9 C49 14 60 15 70 4 Q60 22 43 19Z',b)
   for(let i=0;i<2;i++)path(i?'M70 1 Q106 2 89 22 C82 33 71 13 80 16':'M72 -2 Q96 -8 89 -19 Q82 -28 78 -23',null,b,2.2)
   save(24,10,1,.249*cos(t))
   path('M0 0 Q-5 22 -41 36 Q-38 18 -25 9 L-39 12 Q-27 -1 0 0Z',yellow,b,2.5)
   path('M-6 7 L-28 27 M-12 6 L-26 12',null,b,1.7);stamp(0,0,5,pale,b);restore()
   flower(40,24,.83,pale,b,6)
 }
 function crane(t){
   const d='#163c49'
   for(let j=0;j<2;j++){
      save(-17+j*21,15,1,(j?.33:-.23)*sin(t))
      path('M-6 -13 L7 25 L3 54 M-12 59 L3 54 L18 57 M3 54 L16 64',null,d,3.32)
      stamp(7,25,3.8,yellow,d);restore()
   }
   save(0,-4,1,.27*sin(t)+.22)
   path('M13 6 Q-4 -60 -41 -72 L-38 -62 L-62 -68 L-50 -46 L-74 -52 Q-52 -9 -10 7Z',teal,d,3)
   restore()
   path('M-42 -9 L-76 -13 L-52 0 L-75 10 L-34 9 Q-18 35 11 24 Q43 14 33 -3 C10 -51 26 -69 45 -61 L56 -69 C23 -97 -14 -57 9 -15 Q-11 -24 -42 -9Z',marine,d,3.6)
   path('M25 6 Q6 -43 20 -56 C1 -43 17 -21 18 1Z',pale)
   path('M39 -56 L98 -50 L48 -66Z',yellow,d,2.7)
   path('M26 -54 Q29 -75 46 -72 Q68 -70 56 -57 Q49 -50 35 -53 Z',pale,d,3)
   path('M26 -66 Q37 -87 54 -71 L46 -68Z',coral,oil,1.6)
   oval(46,-62,3.8,3.8,d);oval(47,-63,1,1,pale)
   stroke([[56,-59],[96,-51]],d,1.3)
   save(9,-4,1,.49+.329*cos(t))
   path('M2 7 Q-36 42 -87 19 L-69 13 Q-91 15 -103 -8 L-77 -3 Q-97 -9 -103 -32 L-69 -21 Q-77 -32 -81 -46 Q-39 -49 -3 -17Z',marine,d,3)
   for(let i=0;i<5;i++){
      save(-17,-5,1,-.33+.207*i);path('M8 2 Q-24 14 -63 0 Q-29 5 -6 -3Z',i%2?pale:yellow);restore()
   }
   flower(-6,-3,1.55,pale,yellow,8,.27)
   restore()
   stamp(8,-3,4,yellow,d)
 }
 function puppet(id,x,y,scale,t=0,f=1){
    save(x,y,scale*f,.0,scale);[hare,carp,crane][id](t);restore()
 }
 function seal(id,x,y,rr,color,fg){
   if(id<0){oval(x,y,rr*.24,rr*.24,color);return}
   save(x,y,rr/14)
   if(id===0){oval(-4,-8,3.6,9,color,null,0,-.24);oval(5,-9,3.2,9,color,null,0,.25);oval(0,4,11,8.4,color);oval(4,3,1.6,1.6,fg)}
   if(id===1){path('M-7 1 Q5 -15 17 0 Q5 15 -7 1 L-16 9 L-16 -9Z',color);oval(9,0,1.88,1.88,fg)}
   if(id===2){path('M-13 -11 Q-1 -9 1 0 Q5 -13 10 -12 L17 -8 L9 -7 Q12 12 1 10 L-16 4 L-5 2Z',color);stroke([[-3,6],[-10,13]],color,2)}
   restore()
 }
 return {save,restore,stamp,stroke,oval,path,flower,txt,r,puppet,seal}
}
const api={brush,paint,pale,ink,teal,oil,wine,yellow,coral,marine}
if(typeof module!=='undefined'&&module.exports)module.exports=api
else host.Paper=api
})(typeof globalThis!=='undefined'?globalThis:this);
