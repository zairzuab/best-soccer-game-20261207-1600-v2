// Two coordinated teams: nearest press, passing lanes, defensive shape and shot prediction.
PR.updateTeamAI = function(s,dt,input){
 const b=s.ball,owner=b.owner===null?null:s.players[b.owner];
 const chasers=[0,1].map(t=>s.players.filter(p=>p.team===t&&p.role!=='GK').sort((a,c)=>PR.dist(a,b)-PR.dist(c,b))[0].id);
 for(const p of s.players){
  if(p.id===s.active){PR.movePlayer(p,input.x,input.y,input.sprint,dt);continue;}
  const dir=p.team===0?1:-1,ownGoal=p.team===0?185:1095,attack=owner&&owner.team===p.team;
  let tx=p.x,ty=p.y,sprint=false;
  if(p.role==='GK'){
   tx=ownGoal;let predicted=b.y;
   if(b.owner===null&&b.vx*dir< -90){const time=(ownGoal-b.x)/b.vx;predicted=b.y+b.vy*PR.clamp(time,0,.18);tx=ownGoal-dir*8;}
   ty=PR.clamp(predicted,393,507);
   if(b.owner===p.id){if(p.decision<=0)PR.kickBall(s,p,'pass',s.players[p.team*5+1]);}
   else if(b.owner===null&&PR.dist(p,b)<85&&Math.hypot(b.vx,b.vy)<180){tx=b.x;ty=b.y;}
  }else if(b.owner===p.id){
   tx=p.x+dir*160;ty=450+Math.sin(s.elapsed*.6+p.id)*50;
   const goalDistance=dir===1?1130-p.x:p.x-150;
   const threat=s.players.filter(q=>q.team!==p.team&&q.role!=='GK').sort((a,c)=>PR.dist(a,p)-PR.dist(c,p))[0];
   if(p.decision<=0){
    if(goalDistance<330&&Math.abs(p.y-450)<170){PR.kickBall(s,p,'shot',{x:dir===1?1144:136,y:450+Math.sin(s.elapsed*2+p.id)*49});p.decision=.8;}
    else if(PR.dist(threat,p)<100||p.x*dir>800*dir){const mates=s.players.filter(q=>q.team===p.team&&q.role!=='GK'&&q.id!==p.id);mates.sort((a,c)=>{const value=q=>dir*(q.x-p.x)-PR.dist(p,q)*.2;return value(c)-value(a);});PR.kickBall(s,p,'pass',mates[0]);p.decision=1;}
    else p.decision=.35;
   }
  }else if(p.id===chasers[p.team]&&!attack){
   tx=b.x+(owner?owner.vx*.12:b.vx*.14);ty=b.y+(owner?owner.vy*.12:b.vy*.14);sprint=PR.dist(p,b)>140;
   if(owner&&owner.team!==p.team&&PR.dist(p,owner)<43&&p.cooldown<=0&&p.decision<=0){PR.tackle(s,p);p.decision=.65;}
  }else{
   const lane=[0,-125,125,-78,92][p.id%5];
   if(attack){tx=PR.clamp(b.x+dir*([0,-165,35,150,80][p.id%5]),245,1035);ty=PR.clamp(450+lane+Math.sin(s.elapsed*.7+p.id)*22,272,628);}
   else{tx=PR.clamp(b.x-dir*180,310,970)+dir*(p.id%5===1?-90:0);ty=PR.clamp(b.y*.35+(450+lane)*.65,270,630);}
  }
  const dx=tx-p.x,dy=ty-p.y;if(Math.hypot(dx,dy)<7)PR.movePlayer(p,0,0,false,dt);else PR.movePlayer(p,dx,dy,sprint,dt);
 }
};
