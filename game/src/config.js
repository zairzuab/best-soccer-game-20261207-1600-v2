// Original street-cup rules and identities. Logical canvas: 1280 × 800.
window.PR = {};
PR.field = {left:150,right:1130,top:230,bottom:670,cy:450,goalTop:386,goalBottom:514};
PR.colors = ['#52efff','#ff55b5','#bfff57','#ffd565','#9b72ff'];
PR.clubs = [{name:'VOLT CITY',short:'VLT',color:'#52efff',dark:'#123850',motto:'LIGHT UP THE BLOCK',names:['LOCK','RIO','NOVA','ZED','KAI']},{name:'PULSE UNITED',short:'PLS',color:'#ff55b5',dark:'#52213f',motto:'OWN THE NIGHT',names:['VAULT','AXEL','LUX','BLAZE','MIKA']}];
PR.clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
PR.dist = (a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
PR.unit = (x,y)=>{const n=Math.hypot(x,y)||1;return {x:x/n,y:y/n};};
PR.keys = new Set();
PR.events = [];
PR.emit = (type,data={})=>{PR.events.push({type,...data});};
PR.makeMatch = function(human=0){
 const s={phase:'kickoff',phaseTime:2.4,remaining:120,elapsed:0,human,active:human*5+4,score:[0,0],charge:0,combo:0,comboTime:0,shake:0,flash:0,notice:'STREET CUP • FIRST TOUCH',noticeTime:3,lastGoal:null,particles:[],trail:[],stats:{shots:[0,0],passes:[0,0],saves:[0,0],tackles:[0,0],possession:[0,0],prism:0,maxCombo:0},players:[],ball:{x:640,y:450,vx:0,vy:0,z:0,vz:0,owner:null,last:null,lock:0,prism:0,passFrom:null}};
 for(let t=0;t<2;t++)for(let i=0;i<5;i++)s.players.push({id:t*5+i,team:t,role:i===0?'GK':'OUT',number:[1,4,7,9,10][i],name:PR.clubs[t].names[i],x:0,y:0,vx:0,vy:0,fx:t===0?1:-1,fy:0,stamina:1,cooldown:0,tackle:0,stun:0,decision:.5+i*.19,stride:i});
 PR.resetKickoff(s,0);return s;
};
PR.resetKickoff = function(s,team){
 const spots=[[40,220],[240,135],[300,325],[405,80],[467,220]];
 for(const p of s.players){const a=spots[p.id%5];p.x=p.team===0?150+a[0]:1130-a[0];p.y=230+a[1];p.vx=p.vy=0;p.cooldown=.2;p.stun=0;}
 const p=s.players[team*5+4];p.x=team===0?619:661;p.y=450;
 Object.assign(s.ball,{x:640,y:450,vx:0,vy:0,z:0,vz:0,owner:p.id,last:p.id,lock:0,prism:0,passFrom:null});
 s.trail=[];s.phase='kickoff';s.phaseTime=2.1;s.active=s.human*5+4;s.combo=0;
};
