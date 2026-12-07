// Fixed-step animation and exact requested controls. No screenshot staging or result fabrication.
PR.state=PR.makeMatch(0);
PR.resize=function(){const scale=Math.min(innerWidth/1280,innerHeight/800),el=document.getElementById('arena');el.style.transform=`scale(${scale})`;el.style.left=((innerWidth-1280*scale)/2)+'px';el.style.top=((innerHeight-800*scale)/2)+'px';};
addEventListener('resize',PR.resize);PR.resize();
const handled=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight','ShiftLeft','ShiftRight','Space','KeyJ','KeyK','KeyQ','KeyL','Escape','Enter']);
addEventListener('keydown',e=>{
 if(!handled.has(e.code))return;if(e.target.closest?.('button')&&(e.code==='Enter'||e.code==='Space'))return;
 e.preventDefault();PR.keys.add(e.code);if(e.repeat)return;PR.unlockAudio();
 if(e.code==='Escape'){if(PR.screen==='setup'){PR.screen='menu';PR.uiKey='';}else PR.pauseMatch();return;}
 if(e.code==='Enter'){if(PR.screen==='menu'){PR.screen='setup';PR.uiKey='';}else if(PR.screen==='setup'||PR.state.phase==='end')PR.startMatch();return;}
 const s=PR.state;if(PR.screen!=='match'||s.phase!=='play')return;
 const p=s.players[s.active];
 if(e.code==='KeyQ')PR.switchPlayer(s);
 if(e.code==='Space')PR.kickBall(s,p,'shot');
 if(e.code==='KeyJ')PR.kickBall(s,p,'pass');
 if(e.code==='KeyK')PR.tackle(s,p);
 if(e.code==='KeyL')PR.kickBall(s,p,'prism');
});
addEventListener('keyup',e=>PR.keys.delete(e.code));
addEventListener('blur',()=>{PR.keys.clear();if(PR.screen==='match'&&PR.state.phase!=='paused'&&PR.state.phase!=='end')PR.pauseMatch();});
PR.readMovement=function(){const k=PR.keys;return{x:Number(k.has('KeyD')||k.has('ArrowRight'))-Number(k.has('KeyA')||k.has('ArrowLeft')),y:Number(k.has('KeyS')||k.has('ArrowDown'))-Number(k.has('KeyW')||k.has('ArrowUp')),sprint:k.has('ShiftLeft')||k.has('ShiftRight')};};
PR.frameCount=0;PR.last=performance.now();PR.accumulator=0;
PR.frame=function(now){
 const dt=Math.min(.1,(now-PR.last)/1000);PR.last=now;PR.accumulator+=dt;
 while(PR.accumulator>=1/120){if(PR.screen==='match')PR.stepMatch(PR.state,1/120,PR.readMovement());PR.accumulator-=1/120;}
 while(PR.events.length){const event=PR.events.shift();PR.playEventSound(event.type);if(event.type==='goal')PR.announce('Goal. '+PR.state.score.join(' to '));if(event.type==='final')PR.announce('Full time. '+PR.state.score.join(' to '));}
 PR.drawGame(PR.state,now/1000);PR.renderInterface();PR.frameCount++;requestAnimationFrame(PR.frame);
};
requestAnimationFrame(PR.frame);
