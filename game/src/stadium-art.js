// Procedural festival architecture, crowd waves, hardcourt markings and broadcast furniture.
PR.canvas=document.getElementById('stadium');PR.ctx=PR.canvas.getContext('2d');PR.canvas.width=1280;PR.canvas.height=800;
PR.rect=function(x,y,w,h,color,r=0){const c=PR.ctx;c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();};
PR.line=function(x,y,a,b,color,width=1){const c=PR.ctx;c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();};
PR.text=function(str,x,y,size=14,color='#fff',align='left',weight=700){const c=PR.ctx;c.fillStyle=color;c.font=`${weight} ${size}px Arial`;c.textAlign=align;c.textBaseline='middle';c.fillText(str,x,y);};
PR.poly=function(points,fill,stroke=null,width=1){const c=PR.ctx;c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}};
PR.crest=function(x,y,team,size=24){const color=PR.clubs[team].color;PR.poly([[x-size*.65,y-size*.7],[x+size*.65,y-size*.7],[x+size*.55,y+size*.3],[x,y+size*.8],[x-size*.55,y+size*.3]],'#121c39',color,2);PR.poly([[x+3,y-size*.5],[x-8,y+2],[x,y+2],[x-3,y+size*.5],[x+9,y-3],[x+1,y-3]],color);};
PR.drawStadium=function(s,time){
 const c=PR.ctx;
 let bg=c.createLinearGradient(0,0,1280,800);bg.addColorStop(0,'#11132e');bg.addColorStop(.5,'#272044');bg.addColorStop(1,'#101b32');PR.rect(0,0,1280,800,bg);
 // Angular roof and illuminated structural ribs.
 PR.poly([[0,114],[1280,114],[1216,192],[64,192]],'#0d1328');
 for(let i=0;i<15;i++){const x=i*92;PR.poly([[x,116],[x+18,116],[x+55,197],[x+48,197]],'#344061');PR.line(x+22,119,x+54,186,i%2?'#fc56b5':'#62e8ff',2);}
 // Deep crowd tiers: distinct heads, shirts and moving raised arms.
 PR.rect(63,140,1154,73,'#1b2442',8);
 for(let row=0;row<4;row++)for(let col=0;col<95;col++){
  const x=74+col*12+(row%2)*4,y=151+row*15,seed=(col*7+row*13)%17;
  const jump=Math.sin(time*(s.phase==='goal'?12:3)+col*.6+row)> .5?3:0;
  PR.rect(x,y-jump,7,7,seed%4===0?'#edb999':'#8b9eb7',3);PR.rect(x-1,y+6-jump,9,7,PR.colors[seed%5],2);
  if(jump)PR.line(x-3,y+7,x-5,y-2,PR.colors[seed%5],2);
 }
 for(let row=0;row<2;row++)for(let col=0;col<82;col++){
  const x=100+col*13.3,y=706+row*17,bounce=Math.sin(time*4+col*.9)>0?2:0;
  PR.rect(x,y-bounce,7,6,'#ba91a8',3);PR.rect(x-2,y+5-bounce,11,9,PR.colors[(col+row*2)%5],2);
 }
 // Side terraces, poles, flags, floodlight housings.
 for(const side of [0,1]){
  const x=side?1200:20;
  for(let j=0;j<14;j++){PR.rect(x+4,237+j*30,45,22,'#272a4e',3);for(let k=0;k<4;k++)PR.rect(x+7+k*10,242+j*30+Math.sin(time*3+j)*2,6,10,PR.colors[(j+k)%5],2);}
  PR.line(x+24,228,x+24,180,'#9faac3',3);PR.poly([[x+24,180],[x+62,185+Math.sin(time*3)*4],[x+24,201]],side?'#ff55b5':'#52efff');
 }
 for(const x of [95,1185]){
  PR.line(x,110,x,280,'#5a6581',6);PR.rect(x-39,120,78,28,'#45516c',4);
  for(let i=0;i<6;i++)PR.rect(x-33+i*12,125,8,16,'#e4fbff',2);
  let light=c.createLinearGradient(x,150,x,510);light.addColorStop(0,'#a5ddff16');light.addColorStop(1,'#a5ddff00');PR.poly([[x-30,151],[x+30,151],[x+180,625],[x-180,625]],light);
 }
 // LED ring and stadium bowl.
 PR.rect(109,212,1062,474,'#090e26',14);PR.rect(122,221,1036,458,'#3e3967',9);
 PR.rect(146,226,988,448,'#8b7cc0',4);
 let court=c.createLinearGradient(150,230,1130,670);court.addColorStop(0,'#30395d');court.addColorStop(.5,'#3c3765');court.addColorStop(1,'#51325c');PR.rect(150,230,980,440,court);
 // Broad offset graphic lanes and subtle concrete grain without visual noise.
 for(let i=0;i<10;i++)PR.rect(150+i*98,230,49,440,i%2?'#ffffff03':'#070c2510');
 c.save();c.beginPath();c.rect(150,230,980,440);c.clip();
 PR.poly([[150,230],[410,230],[655,670],[400,670]],'#57e7ff06');PR.poly([[880,230],[1040,230],[775,670],[600,670]],'#fc61a00a');
 for(let i=0;i<100;i++){let x=160+(i*137)%960,y=239+(i*71)%420;PR.line(x,y,x+3,y,'#e0dfff0b');}
 c.restore();
 c.strokeStyle='#d7e5f1aa';c.lineWidth=2;c.strokeRect(151,231,978,438);
 PR.line(640,231,640,669,'#e1edf0aa',2);
 c.beginPath();c.ellipse(640,450,71,71,0,0,Math.PI*2);c.stroke();
 for(const side of [0,1]){const x=side?1003:151;c.strokeRect(x,326,126,248);c.strokeRect(side?1083:151,386,46,128);c.beginPath();c.arc(side?1031:249,450,3,0,7);c.fillStyle='#f5edff';c.fill();}
 c.beginPath();c.arc(640,450,4,0,7);c.fill();
 for(const [x,y] of [[151,231],[1129,231],[151,669],[1129,669]]){PR.line(x,y,x+(x<640?18:-18),y+(y<450?18:-18),'#f4f1ff77',1);}
 // Center medallion, deliberately below the players.
 c.save();c.globalAlpha=.12;PR.poly([[640,415],[667,449],[640,485],[613,449]],null,'#fff',8);c.restore();
 for(const side of [0,1])PR.drawGoal(side,time);
 for(let i=0;i<9;i++){
  const x=140+i*112,color=PR.colors[i%5];PR.rect(x,199,105,15,'#11172f',1);PR.text(i%3===0?'STREET / CUP':i%3===1?'PRISM ENERGY':'PLAY LOUD',x+52,207,9,color,'center');PR.line(x,215,x+105,215,color,2);
  PR.rect(x,687,105,14,'#0e1732');PR.text(i%2?'NO LIMITS. JUST FOOTBALL.':'PRISM RIVALS / 26',x+52,694,7,color,'center');
 }
 // Painted technical strips with arrows and team identity.
 PR.text('VOLT / DISTRICT 04',280,650,10,'#81e9fa66','center');PR.text('PULSE / NIGHT DIVISION',1004,650,10,'#fc85c377','center');
 PR.text('FESTIVAL GROUNDS',640,756,10,'#6d7ea5','center');
};
PR.drawGoal=function(side,time){
 const x=side?1130:113,front=side?1130:150,col=side?'#ff65bc':'#6bf3ff';
 PR.rect(x,381,37,139,'#131c32');
 for(let j=0;j<=8;j++)PR.line(x,386+j*16,x+37,386+j*16,'#b6d9f144');
 for(let i=0;i<=4;i++)PR.line(x+i*9,386,x+i*9,514,'#b6d9f144');
 PR.line(front,385,front,515,col,5);PR.line(x,383,x+37,383,col,3);PR.line(x,517,x+37,517,col,3);
 PR.poly([[x,383],[x+37,383],[x+33,373],[x+4,373]],'#8ba8cb33',col,1);
};
PR.drawBroadcast=function(s,time){
 const c=PR.ctx;
 PR.rect(0,0,1280,108,'#0b1127');PR.line(0,107,1280,107,'#53618c',1);
 PR.text('PRISM',29,33,26,'#f6fbff','left',900);PR.text('RIVALS',29,58,26,'#6cedff','left',900);PR.text('S T R E E T  C U P',30,85,9,'#b1bdd4');
 PR.rect(211,19,855,72,'#1b2444',8);PR.rect(211,19,7,72,'#55edff');PR.rect(1059,19,7,72,'#ff55b5');
 PR.crest(251,53,0,25);PR.text('VOLT CITY',291,46,23,'#d9fbff','left',900);PR.text(s.human===0?'YOU / HOME':'CPU / HOME',292,71,10,'#6abecf');
 PR.text(String(s.score[0]),525,52,48,'#fff','center',900);PR.text('—',568,52,23,'#6c7b9c','center');PR.text(String(s.score[1]),612,52,48,'#fff','center',900);
 PR.rect(653,29,112,50,'#090f25',5);const sec=Math.ceil(s.remaining);PR.text(`${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`,709,49,26,'#d7ff73','center',900);PR.text(s.phase==='end'?'FULL TIME':'120 SEC / CUP FINAL',709,68,8,'#b0bdd5','center');
 PR.text('PULSE UNITED',803,46,22,'#ffe1f2','left',900);PR.text(s.human===1?'YOU / AWAY':'CPU / AWAY',804,71,10,'#df92ba');PR.crest(1026,53,1,25);
 PR.rect(1094,23,151,28,'#25304a',3);PR.text('●  LIVE / COURT 07',1169,37,10,'#bfff57','center');PR.text('MIDNIGHT SERIES',1169,69,10,'#b0bcd7','center');PR.text('05  /  FIVE-A-SIDE',1169,86,9,'#65789b','center');
 // Lower broadcast dock remains outside the court.
 PR.rect(30,761,1220,4,'#344364');
 const p=s.players[s.active],club=PR.clubs[s.human];PR.crest(58,725,s.human,21);PR.text(`${p.number}  ${p.name}`,91,720,21,club.color,'left',900);PR.text('CONTROLLED / '+(p.role==='GK'?'KEEPER':'PLAYMAKER'),91,741,9,'#a6b6d4');
 PR.rect(246,713,106,8,'#18203a',4);PR.rect(246,713,106*p.stamina,8,p.stamina>.2?'#beff58':'#ff897a',4);PR.text('SPRINT',246,738,9,'#a4b0cb');
 PR.text('PRISM CHARGE',391,716,11,'#d3dbef');PR.text(`${Math.floor(s.charge)}%`,716,716,14,s.charge>=100?'#c5ff67':'#70eaff','right');
 PR.rect(390,732,326,15,'#0a1128',3);let g=c.createLinearGradient(390,0,716,0);g.addColorStop(0,'#58edff');g.addColorStop(.5,'#a172ff');g.addColorStop(1,'#ff64ba');PR.rect(393,735,320*s.charge/100,9,g,2);for(let i=1;i<10;i++)PR.line(393+i*32,734,393+i*32,745,'#10162c',2);
 PR.text(s.charge>=100?'L  /  PRISM SHOT READY':'PASS + POSSESS + TACKLE',550,752,8,s.charge>=100?'#c6ff68':'#9ba9c9','center');
 PR.text(s.combo>0?`×${s.combo} COMBO`:'LINK. CHARGE. STRIKE.',771,725,s.combo>0?24:12,s.combo>0?'#cbff6f':'#c1cbe1','left',900);
 PR.text('ESC  PAUSE',1199,723,11,'#d5dded','right');PR.text('Q  SWITCH',1199,743,10,'#91a0bd','right');
 PR.text('WASD / ARROWS  MOVE      SHIFT  SPRINT      SPACE  SHOOT      J  PASS      K  TACKLE      Q  SWITCH      L  PRISM SHOT',640,784,11,'#a4b3ce','center');
 if(s.noticeTime>0&&s.phase==='play'){PR.rect(439,118,402,28,'#0b152bdc',3);PR.text(s.notice,640,132,11,'#d7ff7b','center',900);}
};
