'use strict'
// Reproduce the four stills with ordinary public actions. Only the chosen chapter is loaded.
const R=require('../reference/score.js'),level=require('../shared/bills.js')[7]
const q=R.session(level),moves=[0,0,0,2,4,4,5,8]
function show(tag){
  const v=q.view(),f=t=>R.pose(level,v.state,t)
  const row=t=>f(t).visible.map(x=>'·兔鲤鹤'[x+1]).join('')
  console.log(tag,'步数',v.steps,'已齐',v.score+'/'+v.beats.length,'轮',v.state.join('.'),'第一拍',row(0),'第二拍',row(1))
  const cells=f(1).actors.map(a=>a.x<0?'幕外':a.x+1)
  console.log('第二拍灯位',f(1).rear?'背灯':'正灯','兔鲤鹤所在窗',cells.join(' / '))
}
for (const a of moves.slice(0,4))q.act(a)
const hint=q.hint()
console.log('第四步提示',R.name(hint.first),'还需',hint.steps,'步','当前步数',q.view().steps)
for (const a of moves.slice(4,7))q.act(a)
show('换向前')
q.act(moves[7])
show('换向后')
q.undo()
show('撤回后')
