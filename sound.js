// Original synthesized effects, no audio assets or downloads.
export function moveEffect(before, after){
  if(before.type!==after.type || after.log.length!==before.log.length+1)return null;
  const s=after.log.at(-1)||'';
  if(after.winner!==null)return after.winner==='draw'?'draw':'win';
  if(after.type==='artillery')return 'capture';
  if(after.type==='pool')return after.balls.length<before.balls.length?'drop':'wood';
  if(after.type==='chess')return s.includes('+')?'check':s.includes('x')?'capture':s.includes('=')?'crown':'wood';
  if(after.type==='checkers')return after.board.some((p,i)=>p?.k&&!before.board[i]?.k)&&after.board.filter(p=>p?.k).length>before.board.filter(p=>p?.k).length?'crown':s.includes('×')?'capture':'wood';
  if(after.type==='chinese'){const m=s.match(/(-?\d+),(-?\d+) → (-?\d+),(-?\d+)/);return m&&Math.max(Math.abs(m[1]-m[3]),Math.abs(m[2]-m[4]),Math.abs(+m[1]+ +m[2]-m[3]-m[4]))>1?'jump':'wood'}
  return after.type==='domino'?'wood':after.type==='connect'?'drop':'tap';
}
export function effect(ctx,type,volume){
 if(!ctx||ctx.state!=='running'||!type||volume<=0)return;
 const master=ctx.createGain();master.gain.value=volume*.32;master.connect(ctx.destination);let end=0;
 function tone(f,t,d,shape='sine',v=.5,to=f){let o=ctx.createOscillator(),g=ctx.createGain(),at=ctx.currentTime+t;o.type=shape;o.frequency.setValueAtTime(f,at);o.frequency.exponentialRampToValueAtTime(to,at+d);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(v,at+.005);g.gain.exponentialRampToValueAtTime(.0001,at+d);o.connect(g);g.connect(master);o.start(at);o.stop(at+d+.01);end=Math.max(end,t+d+.01)}
 if(type==='wood'){tone(620,0,.065,'triangle',.55,180);tone(160,0,.045,'sine',.6,85)}
 if(type==='capture'){tone(350,0,.08,'triangle',.6,100);tone(700,.07,.07,'triangle',.45,200)}
 if(type==='jump'){tone(420,0,.08,'sine',.7,650);tone(750,.07,.08,'triangle',.4,250)}
 if(type==='drop'){tone(180,0,.13,'triangle',.7,65);tone(300,.035,.07,'sine',.4,100)}
 if(type==='tap')tone(520,0,.09,'sine',.6,310);
 if(type==='check'){tone(660,0,.12);tone(880,.12,.14)}
 if(type==='crown'){[523,659,784].forEach((f,i)=>tone(f,i*.08,.15))}
 if(type==='win'){[523,659,784,1047].forEach((f,i)=>tone(f,i*.105,.25,'triangle',.45))}
 if(type==='draw'){tone(440,0,.15);tone(330,.16,.22)}
 if(type==='start'){tone(440,0,.1);tone(660,.1,.14)}
 setTimeout(()=>{try{master.disconnect()}catch{}},(end+.15)*1000);
}
