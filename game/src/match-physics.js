// Possession, travelled passes, swept ball substeps, keeper saves and match lifecycle.
PR.notify = function(s,message){s.notice=message;s.noticeTime=2.2;};
PR.addCharge = function(s,value){s.charge=PR.clamp(s.charge+value,0,100);};
PR.takePossession = function(s,p){
 const b=s.ball, previous=b.last===null?null:s.players[b.last];
 if(b.passFrom!==null&&b.passFrom!==p.id&&s.players[b.passFrom].team===p.team){
  s.stats.passes[p.team]++;if(p.team===s.human){s.combo++;s.comboTime=6;PR.addCharge(s,19+Math.min(12,s.combo*3));s.stats.maxCombo=Math.max(s.stats.maxCombo,s.combo);PR.notify(s,`LINK UP ×${s.combo} • ${p.name}`);s.active=p.id;} PR.emit('pass');
 }else if(previous&&previous.team!==p.team&&p.team===s.human){s.combo=0;}
 b.owner=p.id;b.last=p.id;b.passFrom=null;b.vx=b.vy=0;b.z=0;b.prism=0;p.decision=.18;p.protected=1.15;
};
PR.kickBall = function(s,p,kind='shot',target=null){
 const b=s.ball;if(b.owner!==p.id||p.cooldown>0||s.phase!=='play')return false;
 if(kind==='prism'&&(p.team!==s.human||s.charge<100)){PR.notify(s,'BUILD 100% CHARGE • PASS + POSSESS');return false;}
 const dir=p.team===0?1:-1;
 let v;
 if(kind==='pass'){
  const mates=s.players.filter(q=>q.team===p.team&&q.id!==p.id&&q.role!=='GK');
  if(!target)target=mates.sort((a,c)=>{const rank=q=>PR.dist(p,q)*.25-((q.x-p.x)*p.fx+(q.y-p.y)*p.fy)*.7;return rank(a)-rank(c);})[0];
  v=PR.unit(target.x+target.vx*.15-p.x,target.y+target.vy*.15-p.y);b.passFrom=p.id;
 }else{
  // Directional input bends the target, with gentle aim assist toward the mouth.
  const aim=target||{x:dir===1?1142:138,y:450+(Math.abs(p.fy)>.2?p.fy*52:PR.clamp((p.y-450)*-.16,-42,42))};
  v=PR.unit(aim.x-p.x,aim.y-p.y);b.passFrom=null;s.stats.shots[p.team]++;
 }
 const speed=kind==='pass'?480:kind==='prism'?1000:710;
 Object.assign(b,{owner:null,last:p.id,x:p.x+v.x*23,y:p.y+v.y*23,vx:v.x*speed,vy:v.y*speed,z:kind==='pass'?0:4,vz:kind==='pass'?0:kind==='prism'?125:95,lock:.055,prism:kind==='prism'?1.4:0});
 p.cooldown=.3;
 if(kind==='prism'){s.charge=0;s.stats.prism++;s.shake=12;s.flash=.16;PR.notify(s,'PRISM SHOT • BREAK THE SPECTRUM');PR.emit('prism');}else PR.emit('kick');
 return true;
};
PR.tackle = function(s,p){
 if(p.cooldown>0||s.phase!=='play')return false;
 p.tackle=.28;p.cooldown=.8;p.vx+=p.fx*170;p.vy+=p.fy*170;PR.emit('tackle');
 const b=s.ball;if(b.owner!==null){const q=s.players[b.owner];if(q.team!==p.team&&!(q.protected>0)&&PR.dist(p,q)<51){q.stun=.4;s.stats.tackles[p.team]++;PR.takePossession(s,p);if(p.team===s.human){PR.addCharge(s,24);PR.notify(s,'CLEAN STEAL • +24 CHARGE');}PR.burst(s,p.x,p.y,PR.clubs[p.team].color,16);return true;}}
 return false;
};
PR.switchPlayer = function(s){
 const b=s.ball;const current=s.active;
 if(b.owner!==null&&s.players[b.owner].team===s.human&&b.owner!==current){s.active=b.owner;return;}
 const list=s.players.filter(p=>p.team===s.human&&p.id!==current&&p.role!=='GK').sort((a,c)=>PR.dist(a,b)-PR.dist(c,b));s.active=list[0].id;
};
PR.movePlayer = function(p,dx,dy,sprint,dt){
 const u=PR.unit(dx,dy),moving=Math.hypot(dx,dy)>.1;
 const boosted=sprint&&p.stamina>.06&&moving;
 const speed=p.role==='GK'?195:boosted?282:190;
 p.stamina=PR.clamp(p.stamina+(boosted?-.24:.15)*dt,0,1);
 const blend=1-Math.exp(-13*dt);
 p.vx+=((moving?u.x*speed:0)-p.vx)*blend;p.vy+=((moving?u.y*speed:0)-p.vy)*blend;
 if(p.stun>0){p.vx*=.84;p.vy*=.84;}
 p.x=PR.clamp(p.x+p.vx*dt,162,1118);p.y=PR.clamp(p.y+p.vy*dt,242,658);
 if(moving){p.fx=u.x;p.fy=u.y;p.stride+=dt*(boosted?19:13);}
};
PR.resolvePlayers = function(s){
 const ps=s.players;
 for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){
  const a=ps[i],b=ps[j],d=PR.dist(a,b);if(d<25){const u=d<.01?{x:1,y:0}:PR.unit(b.x-a.x,b.y-a.y),push=(25-d)*.5;a.x-=u.x*push;a.y-=u.y*push;b.x+=u.x*push;b.y+=u.y*push;}
 }
 for(const p of ps){p.x=PR.clamp(p.x,162,1118);p.y=PR.clamp(p.y,242,658);}
};
PR.scoreGoal = function(s,team){
 s.score[team]++;s.lastGoal={team,prism:s.ball.prism>0,scorer:s.ball.last===null?'STREET CUP':s.players[s.ball.last].name};s.phase='goal';s.phaseTime=3.4;s.shake=16;s.flash=.24;
 s.ball.vx=s.ball.vy=0;s.ball.owner=null;s.combo=0;PR.burst(s,s.ball.x,450,PR.clubs[team].color,95,true);PR.emit('goal',{team});
};
PR.advanceBall = function(s,dt){
 const b=s.ball;b.lock=Math.max(0,b.lock-dt);b.prism=Math.max(0,b.prism-dt);
 if(b.owner!==null){const p=s.players[b.owner];b.x=p.x+p.fx*19;b.y=p.y+p.fy*19;b.z=1.5+Math.abs(Math.sin(p.stride))*1.5;s.stats.possession[p.team]+=dt;if(p.team===s.human)PR.addCharge(s,3.6*dt);return;}
 const steps=4,h=dt/steps;
 for(let k=0;k<steps;k++){
  b.x+=b.vx*h;b.y+=b.vy*h;b.z=Math.max(0,b.z+b.vz*h);b.vz-=360*h;if(b.z===0&&b.vz<0)b.vz=-b.vz*.36;
  const friction=Math.exp(-(b.z>1?.27:.78)*h);b.vx*=friction;b.vy*=friction;
  if(b.y<237||b.y>663){b.y=PR.clamp(b.y,237,663);b.vy*=-.8;PR.emit('bounce');}
  const inMouth=b.y>392&&b.y<508;
  if((b.x<143||b.x>1137)&&inMouth&&b.z<45){PR.scoreGoal(s,b.x>1137?0:1);return;}
  if(b.x<157||b.x>1123){if(!inMouth||b.z>=45){b.x=PR.clamp(b.x,157,1123);b.vx*=-.78;PR.emit('bounce');}}
  if(b.lock>0)continue;
  for(const p of s.players){
   const d=PR.dist(p,b),speed=Math.hypot(b.vx,b.vy),opposing=b.last!==null&&s.players[b.last].team!==p.team;
   if(p.role==='GK'&&d<30&&b.z<37&&opposing&&speed>210&&p.cooldown<=0){
    s.stats.saves[p.team]++;p.cooldown=.55;p.tackle=.32;b.vx=(p.team===0?1:-1)*Math.max(330,speed*.56);b.vy=(b.y-p.y)*15;b.vz=60;b.prism=0;b.lock=.18;b.passFrom=null;b.last=p.id;s.shake=4;PR.notify(s,`${p.name} • KEEPER SAVE`);PR.burst(s,b.x,b.y,'#ffd565',20);PR.emit('save');break;
   }
   if(d<23&&b.z<13&&p.cooldown<=0&&p.stun<=0){
    if(speed>470&&opposing&&p.role!=='GK'){const u=PR.unit(b.x-p.x,b.y-p.y);b.vx+=u.x*90;b.vy+=u.y*90;b.lock=.09;PR.burst(s,b.x,b.y,'#fff',6);break;}
    PR.takePossession(s,p);return;
   }
  }
 }
 if(Math.hypot(b.vx,b.vy)<4)b.vx=b.vy=0;
};
PR.stepMatch = function(s,dt,input={x:0,y:0,sprint:false}){
 if(s.phase==='paused'||s.phase==='end')return;
 s.elapsed+=dt;s.shake*=.9;s.flash=Math.max(0,s.flash-dt);s.noticeTime=Math.max(0,s.noticeTime-dt);
 PR.updateEffects(s,dt);
 if(s.phase==='goal'||s.phase==='kickoff'){
  s.phaseTime-=dt;if(s.phaseTime<=0){if(s.phase==='goal'){if(s.remaining<=0){PR.finishMatch(s);return;}PR.resetKickoff(s,1-s.lastGoal.team);}else{s.phase='play';PR.emit('whistle');}}return;
 }
 if(s.phase!=='play')return;
 s.remaining=Math.max(0,s.remaining-dt);
 if(s.remaining===0){PR.finishMatch(s);return;}
 if(s.comboTime>0)s.comboTime-=dt;else s.combo=0;
 for(const p of s.players){p.cooldown=Math.max(0,p.cooldown-dt);p.tackle=Math.max(0,p.tackle-dt);p.stun=Math.max(0,p.stun-dt);p.decision-=dt;p.protected=Math.max(0,(p.protected||0)-dt);}
 PR.updateTeamAI(s,dt,input);
 PR.resolvePlayers(s);PR.advanceBall(s,dt);
};
PR.finishMatch = function(s){s.phase='end';s.remaining=0;PR.burst(s,640,260,'#bfff57',100,true);PR.emit('final');};
