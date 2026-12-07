// Screen flow and keyboard-accessible custom panels; no remote assets or storage dependency.
PR.ui=document.getElementById('interface');PR.screen='menu';PR.selection=0;PR.uiKey='';
PR.controlGuide=()=>`<div class="controls"><span><kbd>WASD / ↑↓←→</kbd> Move</span><span><kbd>SHIFT</kbd> Sprint / stamina</span><span><kbd>SPACE</kbd> Shoot / directional aim</span><span><kbd>J</kbd> Pass to teammate</span><span><kbd>K</kbd> Tackle / steal</span><span><kbd>Q</kbd> Switch player</span><span><kbd>L</kbd> PRISM SHOT at 100%</span><span><kbd>ESC</kbd> Pause / resume</span></div>`;
PR.announce=function(text){document.getElementById('announcement').textContent=text;};
PR.startMatch=function(){PR.state=PR.makeMatch(PR.selection);PR.screen='match';PR.keys.clear();PR.uiKey='';PR.unlockAudio();PR.announce('Kickoff. '+PR.clubs[PR.selection].name+'. Attack '+(PR.selection===0?'right':'left')+'.');};
PR.pauseMatch=function(){const s=PR.state;if(PR.screen!=='match'||s.phase==='end')return;if(s.phase==='paused'){s.phase=s.resumePhase;PR.keys.clear();}else{s.resumePhase=s.phase;s.phase='paused';PR.keys.clear();}PR.uiKey='';};
PR.renderInterface=function(){
 const s=PR.state,key=PR.screen+':'+s.phase+':'+PR.selection+':'+(s.lastGoal?.scorer||'')+':'+s.score.join('-');if(key===PR.uiKey)return;PR.uiKey=key;
 if(PR.screen==='menu'){
  PR.ui.innerHTML=`<section class="menu"><div class="eyebrow">MIDNIGHT SERIES / ORIGINAL ARCADE FOOTBALL</div><h1>PRISM<br><em>RIVALS</em></h1><div class="subtitle">STREET CUP</div><p class="tagline">Fast arcade football.<br>Big colors. Bigger moments.</p><div class="actions"><button data-action="setup">PLAY STREET CUP ↗</button></div><div class="menu-note">5V5 • TWO MINUTES • ONE ELECTRIC FINAL</div></section>`;
 }else if(PR.screen==='setup'){
  PR.ui.innerHTML=`<div class="overlay"><section class="panel"><div class="eyebrow">PICK YOUR SIDE / STREET CUP FINAL</div><h1>WHO OWNS THE NIGHT?</h1><div class="team-grid">${PR.clubs.map((t,i)=>`<button class="team-choice ${PR.selection===i?'selected':''}" data-team="${i}">${t.name}<small>${t.motto}<br><br>ATTACK ${i===0?'RIGHT →':'← LEFT'}</small></button>`).join('')}</div>${PR.controlGuide()}<p>Link passes, keep possession and win tackles to build charge.<br>At 100%, press L to unleash a saveable PRISM SHOT.</p><div class="actions"><button data-action="kickoff">KICK OFF ↗</button><button class="secondary" data-action="menu">BACK</button></div></section></div>`;
 }else if(s.phase==='paused'){
  PR.ui.innerHTML=`<div class="overlay"><section class="panel"><div class="eyebrow">TIMEOUT / THE NIGHT CAN WAIT</div><h1>TAKE A BREATHER.</h1>${PR.controlGuide()}<p>Pass chains build COMBO. Sprint uses stamina; release Shift to recover. L fires PRISM SHOT when charge is full. Your team attacks ${s.human===0?'right':'left'}.</p><div class="actions"><button data-action="resume">RESUME ↗</button><button class="secondary" data-action="rematch">RESTART</button><button class="secondary" data-action="menu">MENU</button></div></section></div>`;
 }else if(s.phase==='end'){
  const winner=s.score[0]===s.score[1]?-1:s.score[0]>s.score[1]?0:1;
  const total=s.stats.possession.reduce((a,b)=>a+b,0)||1,pos=Math.round(s.stats.possession[0]/total*100);
  PR.ui.innerHTML=`<div class="overlay final-overlay"><section class="panel results"><div class="eyebrow">FULL TIME / MIDNIGHT STREET CUP</div><h1>${winner<0?'HONORS SHARED.':PR.clubs[winner].name+' WINS.'}</h1><div class="result-score"><span style="color:#52efff">${s.score[0]}</span> : <span style="color:#ff55b5">${s.score[1]}</span></div><div class="result-statistics"><div class="stat"><b>VOLT CITY</b><span>MATCH STATS</span><b style="color:#ff55b5">PULSE UNITED</b></div>${[['SHOTS',s.stats.shots],['COMPLETED PASSES',s.stats.passes],['KEEPER SAVES',s.stats.saves],['TACKLES WON',s.stats.tackles],['POSSESSION %',[pos,100-pos]]].map(([name,v])=>`<div class="stat"><b>${v[0]}</b><span>${name}</span><b style="color:#ff7cc5">${v[1]}</b></div>`).join('')}<div class="stat"><span>YOUR BEST COMBO</span><b>×${s.stats.maxCombo}</b><span>PRISM SHOTS</span><b>${s.stats.prism}</b></div></div><div class="actions"><button data-action="rematch">REMATCH ↗</button><button class="secondary" data-action="menu">MAIN MENU</button></div></section></div>`;
 }else if(s.phase==='goal'){
  PR.ui.innerHTML=`<div class="goal-title"><p>${PR.clubs[s.lastGoal.team].name} / ${s.lastGoal.scorer}</p><h1>${s.lastGoal.prism?'PRISM GOAL!':'GOOOAL!'}</h1><p>${s.score[0]} — ${s.score[1]} • THE BLOCK GOES WILD</p></div>`;
 }else if(s.phase==='kickoff'){
  PR.ui.innerHTML=`<div class="kickoff"><small>STREET CUP / MAKE YOUR MOMENT</small><strong>KICKOFF</strong><small>${PR.clubs[s.human].name} • ATTACK ${s.human===0?'RIGHT →':'← LEFT'}</small></div>`;
 }else PR.ui.innerHTML='';
};
PR.ui.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;PR.unlockAudio();
 if(b.dataset.team!==undefined){PR.selection=Number(b.dataset.team);PR.uiKey='';return;}
 switch(b.dataset.action){case 'setup':PR.screen='setup';break;case 'kickoff':case 'rematch':PR.startMatch();break;case 'resume':PR.pauseMatch();break;case 'menu':PR.screen='menu';PR.keys.clear();break;}PR.uiKey='';
});
