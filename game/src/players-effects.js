// Numbered vector athletes, elevated ball, spectrum trails and bounded celebration particles.
PR.burst=function(s,x,y,color,count,confetti=false){for(let i=0;i<count;i++){const a=i*2.39996,v=confetti?100+(i*37)%350:45+(i*29)%180;s.particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(confetti?150:0),life:confetti?3.3: .6+(i%5)*.08,max:confetti?3.3:1,color:confetti?PR.colors[i%5]:color,confetti,angle:a});}if(s.particles.length>350)s.particles.splice(0,s.particles.length-350);};
PR.updateEffects=function(s,dt){
 for(const p of s.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.confetti?180:60)*dt;p.vx*=.99;p.life-=dt;p.angle+=dt*5;}s.particles=s.particles.filter(p=>p.life>0);
 if(s.phase==='play'&&s.ball.owner===null&&Math.hypot(s.ball.vx,s.ball.vy)>160)s.trail.unshift({x:s.ball.x,y:s.ball.y-s.ball.z,z:s.ball.z,prism:s.ball.prism>0,life:.48});
 for(const t of s.trail)t.life-=dt;s.trail=s.trail.filter(t=>t.life>0).slice(0,32);
};
PR.drawAthlete=function(p,s,time){
 const c=PR.ctx,col=PR.clubs[p.team].color,active=p.id===s.active;
 const speed=Math.hypot(p.vx,p.vy),step=speed>10?Math.sin(p.stride)*5:0;
 c.fillStyle='#070b235f';c.beginPath();c.ellipse(p.x+3,p.y+4,17,8,0,0,7);c.fill();
 if(active){c.strokeStyle='#cbff63';c.lineWidth=2;c.beginPath();c.ellipse(p.x,p.y+3,22,11,0,0,7);c.stroke();PR.poly([[p.x-6,p.y-43],[p.x+6,p.y-43],[p.x,p.y-36]],'#caff62');}
 if(p.tackle>0){c.strokeStyle=col+'88';c.lineWidth=3;c.beginPath();c.arc(p.x,p.y,28,0,Math.PI*1.6);c.stroke();}
 c.save();c.translate(p.x,p.y);c.rotate(p.tackle>0?p.fx*.35:0);
 // Boots, long socks and shorts form a readable running silhouette.
 PR.line(-6,-1,-7+step,7,'#d6eaff',5);PR.line(6,-1,7-step,7,'#d6eaff',5);PR.rect(-12+step,5,9,4,'#11172d',2);PR.rect(3-step,5,9,4,'#11172d',2);
 PR.rect(-10,-11,20,12,'#11182e',2);
 PR.poly([[-10,-27],[-17,-22],[-14,-13],[-9,-16],[-9,-8],[9,-8],[9,-16],[14,-13],[17,-22],[10,-27]],p.role==='GK'?'#ffd05e':col,'#f5f7ff70',1);
 PR.poly([[-6,-27],[0,-20],[7,-27]],'#ffffff77');PR.rect(-9,-16,18,3,p.team===0?'#13324a':'#56243f');
 PR.line(-15,-17,-18-step*.4,-9,'#e9ac8c',4);PR.line(15,-17,18+step*.4,-9,'#e9ac8c',4);
 if(p.role==='GK'){PR.rect(-22-step*.4,-12,8,7,'#e9fdff',2);PR.rect(14+step*.4,-12,8,7,'#e9fdff',2);}
 PR.rect(-6,-35,12,12,['#f2bf98','#b9795e','#dca685','#885d52','#f1ba8f'][p.id%5],5);
 PR.poly([[-7,-31],[-6,-38],[2,-40],[8,-35],[7,-31],[2,-34]],p.id%3===0?'#f0d177':'#17172a');
 PR.text(String(p.number),0,-19,10,'#101b33','center',900);c.restore();
 if(active){PR.rect(p.x-31,p.y+18,62,17,'#0b142be6',3);PR.text(p.name,p.x,p.y+27,10,'#caff64','center',900);}
 else PR.text(p.name,p.x,p.y-44,8,col,'center');
};
PR.drawBallEffects=function(s,time){
 const c=PR.ctx,b=s.ball;
 for(let i=s.trail.length-1;i>=0;i--){const t=s.trail[i];c.globalAlpha=t.life/.48*.65;c.fillStyle=t.prism?PR.colors[i%5]:'#e8eeff';c.beginPath();c.arc(t.x,t.y,t.prism?Math.max(2,9-i*.18):3,0,7);c.fill();if(t.prism){c.strokeStyle=PR.colors[(i+2)%5];c.lineWidth=2;c.beginPath();c.arc(t.x,t.y,14+i*.15,time+i*.3,time+i*.3+2);c.stroke();}}c.globalAlpha=1;
 c.fillStyle='#06092188';c.beginPath();c.ellipse(b.x+3,b.y+4,9+b.z*.08,4,0,0,7);c.fill();
 const x=b.x,y=b.y-b.z;
 if(b.prism>0){c.shadowBlur=24;c.shadowColor='#75ffff';}
 c.fillStyle='#fbfcff';c.strokeStyle=b.prism>0?'#e9ff93':'#10172d';c.lineWidth=2;c.beginPath();c.arc(x,y,7,0,7);c.fill();c.stroke();c.shadowBlur=0;
 PR.poly([[x,y-4],[x+4,y-1],[x+2,y+3],[x-2,y+3],[x-4,y-1]],'#253552');PR.line(x-5,y-5,x-2,y-2,'#677a96',1);PR.line(x+5,y+4,x+2,y+2,'#677a96',1);
 // White ball locator is subtle but keeps it readable against either team.
 c.strokeStyle='#ffffff55';c.lineWidth=1;c.beginPath();c.arc(x,y,11,0,7);c.stroke();
 for(const p of s.particles){c.globalAlpha=Math.min(1,p.life);c.save();c.translate(p.x,p.y);c.rotate(p.angle);PR.rect(-3,-2,p.confetti?8:4,p.confetti?3:4,p.color);c.restore();}c.globalAlpha=1;
};
PR.drawGame=function(s,time){
 const c=PR.ctx;c.save();if(s.shake>.2)c.translate(Math.sin(time*83)*s.shake*.25,Math.cos(time*71)*s.shake*.2);
 PR.drawStadium(s,time);for(const p of [...s.players].sort((a,b)=>a.y-b.y))PR.drawAthlete(p,s,time);PR.drawBallEffects(s,time);c.restore();PR.drawBroadcast(s,time);
 if(s.flash>0){c.globalAlpha=s.flash*.8;PR.rect(0,108,1280,602,'#e1ffff');c.globalAlpha=1;}
};
