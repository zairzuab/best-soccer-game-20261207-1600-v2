// Browser-only QA driver. Inject through DevTools; never loaded or shipped by game/.
// This steers normal keyboard actions, without editing score, charge, time, player or ball state.
window.qaEvidence=[];window.qaCapture=null;window.qaFrozen=false;window.qaWant='hero';
window.qaKey=(code,down=true)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,key:code==='Space'?' ':code,bubbles:true}));
window.qaTap=code=>{qaKey(code);qaKey(code,false);};
window.qaOriginalFrame=PR.frame;
window.qaLastPass=-10;window.qaLastShot=-10;
window.qaBot=true;
window.qaDrive=()=>{
 const s=PR.state;if(s.phase!=='play')return;
 const p=s.players[s.active],b=s.ball,dir=s.human===0?1:-1;
 let tx=b.x,ty=b.y;
 if(b.owner!==null&&s.players[b.owner].team===s.human){
  if(b.owner!==s.active){qaTap('KeyQ');return;}
  const distance=dir===1?1130-p.x:p.x-150;
  tx=p.x+dir*130;ty=s.charge>=100?382:440+Math.sin(s.elapsed)*80;
  if(s.charge>=100&&distance<310&&distance>115){qaTap('KeyL');qaLastShot=s.elapsed;}
  else if(s.charge<100&&s.elapsed-qaLastPass>1.1){qaTap('KeyJ');qaLastPass=s.elapsed;}
  else if(distance<160&&s.elapsed-qaLastShot>1.1){qaTap('Space');qaLastShot=s.elapsed;}
 }else{
  if(s.elapsed-qaLastPass>.7&&PR.dist(p,b)>160){qaTap('KeyQ');qaLastPass=s.elapsed;}
  if(b.owner!==null&&s.players[b.owner].team!==s.human&&PR.dist(p,b)<47)qaTap('KeyK');
 }
 PR.keys.clear();if(tx>p.x+9)PR.keys.add('KeyD');if(tx<p.x-9)PR.keys.add('KeyA');if(ty>p.y+9)PR.keys.add('KeyS');if(ty<p.y-9)PR.keys.add('KeyW');if(PR.dist(p,b)>100)PR.keys.add('ShiftLeft');
};
PR.frame=function(now){
 if(qaFrozen)return;
 if(qaBot)qaDrive();
 qaOriginalFrame(now);
 const s=PR.state;
 const hit=qaWant==='hero'?s.phase==='play'&&s.elapsed>7:qaWant==='action'?s.ball.prism>0&&s.trail.length>8:qaWant==='goal'?s.phase==='goal'&&s.phaseTime<2.9:qaWant==='end'?s.phase==='end':false;
 if(hit){qaFrozen=true;qaCapture={kind:qaWant,elapsed:s.elapsed,time:s.remaining,score:[...s.score],charge:s.charge,combo:s.combo,ball:{...s.ball},stats:JSON.parse(JSON.stringify(s.stats)),url:location.href,viewport:[innerWidth,innerHeight],frames:PR.frameCount};qaEvidence.push(qaCapture);}
};
window.qaResume=kind=>{qaWant=kind;qaCapture=null;qaFrozen=false;PR.last=performance.now();requestAnimationFrame(PR.frame);};
