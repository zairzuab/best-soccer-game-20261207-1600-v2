// All audio synthesized locally; no sound files or network. Unlocked by a user gesture.
PR.audio = {ctx:null,muted:false};
PR.unlockAudio = function(){if(!PR.audio.ctx){try{PR.audio.ctx=new (window.AudioContext||window.webkitAudioContext)();}catch{}}if(PR.audio.ctx?.state==='suspended')PR.audio.ctx.resume();};
PR.tone = function(freq,length,type='sine',volume=.08,delay=0,end=null){
 const a=PR.audio;if(!a.ctx||a.muted)return;const c=a.ctx,t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);if(end)o.frequency.exponentialRampToValueAtTime(end,t+length);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(volume,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+length);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+length+.01);
};
PR.playEventSound = function(type){
 if(type==='kick')PR.tone(150,.12,'sine',.14,0,50);
 if(type==='pass')PR.tone(620,.09,'sine',.05);
 if(type==='tackle'||type==='bounce')PR.tone(80,.07,'triangle',.06);
 if(type==='save'){PR.tone(230,.18,'triangle',.13,0,90);PR.tone(900,.13,'sine',.06);}
 if(type==='prism'){[180,360,540,1080].forEach((n,i)=>PR.tone(n,.42,'sawtooth',.045,i*.035,n*2));}
 if(type==='whistle'||type==='final'){PR.tone(1750,.22,'sine',.055);PR.tone(1880,.24,'sine',.04,.2);}
 if(type==='goal'){[262,330,392,523,659,784].forEach((n,i)=>PR.tone(n,.5,'triangle',.1,i*.075));for(let i=0;i<12;i++)PR.tone(80+i*47,.65,'sawtooth',.012,i*.04);}
};
