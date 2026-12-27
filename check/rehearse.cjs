'use strict';
// Black-box scenarios call the same public rules module as the game.
const {deepStrictEqual:eq,ok,throws}=require('node:assert/strict')
const R=require(process.argv[2]?require('node:path').resolve(process.argv[2]):'../reference/score.js')
const book=require('../shared/bills.js'),routes=require('./routes.json')
let groups=0
function test(id,fn){fn();groups++;console.log('PASS '+id)}
const l=book[7]
test('A Sheet and chapter count',()=>{
 eq(book.length,8)
 for(let [i,b] of book.entries()){
  eq(i+1,b.id);eq(b.start.length,b.paths.length)
  ok(b.targets.length>0);ok(b.paths.every(p=>p.length===8&&p.every(k=>Number.isInteger(k)&&k>=-1&&k<5)))
 }
})
test('B Circular tape and reverse',()=>{
 const b=book[3],p=[0,0,0]
 eq(R.turn(b,p,0),[7,0,0]);eq(p,[0,0,0])
 eq(R.turn(b,[7,0,0],1),p)
 eq(R.turn(b,p,2),[8,0,0])
 eq(R.pose(b,p,0).visible,R.pose(b,[8,0,0],0).visible)
 eq(R.pose(b,[8,0,0],1).actors[0].at,7)
 eq(R.pose(b,[8,0,0],9).actors[0].at,7)
 throws(()=>R.turn(book[0],[0],2));throws(()=>R.turn(b,p,9))
})
test('C Occlusion and order reversal with blanks',()=>{
 const probe={...l,paths:[[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,-1,1,-1,1,-1,1,-1]],back:[2,3]}
 eq(R.pose(probe,[0,0,0],0).visible,[-1,2,-1,-1,-1])
 eq(R.pose(probe,[0,0,0],1).visible,[-1,1,-1,-1,-1])
 eq(R.pose(probe,[0,0,0],2).visible,[-1,-1,-1,0,-1])
 eq(R.pose(probe,[0,0,0],3).visible,[-1,-1,-1,0,-1])
})
test('D Direct links, no propagation and no duplicate action',()=>{
 const q=R.session(l);eq(q.view().state,[1,5,3])
 eq(q.act(1).state,[2,4,3]);eq(q.view().steps,1)
 eq(q.act(2).state,[10,4,3]);eq(q.act(7).state,[11,4,4])
 eq(q.undo().state,[10,4,3]);eq(q.undo().state,[2,4,3]);eq(q.undo().state,[1,5,3])
 eq(q.undo().steps,0)
})
test('E Visible matching, no answer-key gate',()=>{
 const b=book[1];let s=R.session(b);s.act(4);s.act(4);s.act(1);ok(s.view().solved)
 const split={...b,targets:[{t:0,v:[-1,-1,-1,-1,1]}]}
 ok(R.read(split,[2,0]).solved)
 ok(!R.read(split,[0,0]).solved)
 const alt={...split,paths:[[-1,4,0,1,1,1,1,1],b.paths[1]]}
 ok(R.read(alt,[0,0]).solved);ok(R.read(alt,[1,0]).solved)
})
test('F Cue, cursor and actions kept independent',()=>{
 const q=R.session(l),a=q.view()
 eq(q.jump(-1).cursor,7);eq(q.jump(8).cursor,0)
 const h=q.hint();eq(q.view().steps,0);eq(q.view().state,a.state);eq(q.view().cues,1)
 q.act(h.first);eq(R.shortest(l,q.view().state).steps,h.steps-1)
 eq(q.reset(),a)
})
test('G Save, restore and reject invalid tape atomically',()=>{
 const g=R.session(l);g.act(0);g.act(5);g.jump(6);g.hint()
 const d=g.save(),p=R.session(l);eq(p.load(d),g.view());eq(p.undo(),g.undo())
 const before=p.view();throws(()=>p.load({...d,moves:[1,99]}));eq(p.view(),before)
 throws(()=>p.load({...d,id:2}));eq(p.view(),before)
})
let total=0
test('H Eight actual performances',()=>{
 for(let i=0;i<book.length;++i){
   const b=book[i],q=R.session(b),gold=routes[i];eq(q.view().solved,false)
   for(let a of gold.route){q.act(a);total++}
   const v=q.view();eq(v.solved,true);eq(v.steps,b.par);eq(v.score,b.targets.length)
   eq(v.beats.map(g=>g.actual),b.targets.map(g=>g.v));eq(v.state,gold.result)
   eq(q.hint().steps,0);eq(q.view().cues,0);eq(q.undo().solved,false)
 }
})
console.log(groups+' groups / '+total+' prescribed moves / 8 chapters')
