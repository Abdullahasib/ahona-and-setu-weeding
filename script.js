const revealBtn=document.getElementById('revealBtn');
const dateReveal=document.getElementById('dateReveal');
const scratchCard=document.getElementById('scratchCard');
const scratchCanvas=document.getElementById('scratchCanvas');
const scratchContext=scratchCanvas.getContext('2d',{willReadFrequently:true});
let scratching=false, lastScratchCheck=0, revealed=false;
function paintScratchSurface(){
  const rect=scratchCard.getBoundingClientRect();
  const ratio=Math.min(window.devicePixelRatio||1,2);
  scratchCanvas.width=Math.round(rect.width*ratio);
  scratchCanvas.height=Math.round(rect.height*ratio);
  scratchCanvas.style.width=rect.width+'px';
  scratchCanvas.style.height=rect.height+'px';
  scratchContext.setTransform(ratio,0,0,ratio,0,0);
  const gradient=scratchContext.createLinearGradient(0,0,rect.width,rect.height);
  gradient.addColorStop(0,'#7a3048');gradient.addColorStop(.5,'#592034');gradient.addColorStop(1,'#3d1423');
  scratchContext.globalCompositeOperation='source-over';
  scratchContext.fillStyle=gradient;scratchContext.fillRect(0,0,rect.width,rect.height);
  scratchContext.strokeStyle='rgba(228,189,123,.75)';scratchContext.lineWidth=1;
  scratchContext.strokeRect(9,9,rect.width-18,rect.height-18);
  scratchContext.textAlign='center';scratchContext.fillStyle='#f1d5a4';
  scratchContext.font='28px Georgia';scratchContext.fillText('♡',rect.width/2,rect.height/2-7);
  scratchContext.font='600 10px Arial';scratchContext.letterSpacing='2px';
  scratchContext.fillText('SCRATCH TO REVEAL',rect.width/2,rect.height/2+23);
  scratchContext.font='11px Georgia';scratchContext.fillStyle='rgba(255,239,220,.8)';
  scratchContext.fillText('A little surprise awaits',rect.width/2,rect.height/2+43);
}
function finishReveal(){
  if(revealed)return;revealed=true;scratchCard.classList.add('revealed');
  dateReveal.classList.add('show');revealBtn.setAttribute('aria-expanded','true');
  revealBtn.textContent='♥  The date is revealed';
  if(navigator.vibrate)navigator.vibrate(25);
}
function scratchAt(event){
  if(revealed)return;
  const rect=scratchCanvas.getBoundingClientRect();
  const x=event.clientX-rect.left,y=event.clientY-rect.top;
  scratchContext.globalCompositeOperation='destination-out';
  scratchContext.beginPath();scratchContext.arc(x,y,22,0,Math.PI*2);scratchContext.fill();
  const now=Date.now();
  if(now-lastScratchCheck>220){lastScratchCheck=now;
    try{const pixels=scratchContext.getImageData(0,0,scratchCanvas.width,scratchCanvas.height).data;let clear=0,total=0;
      for(let i=3;i<pixels.length;i+=32){total++;if(pixels[i]<80)clear++;}
      if(total&&clear/total>.34)finishReveal();
    }catch(e){}
  }
}
scratchCanvas.addEventListener('pointerdown',event=>{if(revealed)return;scratching=true;scratchCanvas.setPointerCapture(event.pointerId);scratchAt(event);});
scratchCanvas.addEventListener('pointermove',event=>{if(scratching)scratchAt(event);});
['pointerup','pointercancel','lostpointercapture'].forEach(type=>scratchCanvas.addEventListener(type,()=>{scratching=false;}));
scratchCanvas.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();finishReveal();}});
revealBtn.addEventListener('click',finishReveal);
revealBtn.setAttribute('aria-expanded','false');
paintScratchSurface();
window.addEventListener('resize',()=>{if(!revealed)paintScratchSurface();},{passive:true});

const weddingDate=new Date('2027-02-05T19:00:00+06:00').getTime();
const countdown=document.getElementById('countdown');
const labels=['Days','Hours','Minutes','Seconds'];
function tick(){
  const diff=weddingDate-Date.now();
  if(diff<=0){countdown.innerHTML='<p>Today is the day! Let the celebration begin. ♡</p>';return false;}
  const vals=[Math.floor(diff/86400000),Math.floor(diff%86400000/3600000),Math.floor(diff%3600000/60000),Math.floor(diff%60000/1000)];
  countdown.innerHTML=vals.map((v,i)=>'<div><b>'+String(v).padStart(2,'0')+'</b><span>'+labels[i]+'</span></div>').join('');
  return true;
}
if(tick()) setInterval(()=>{if(!tick()) return;},1000);

// Reveal sections as they enter the viewport; fall back to visible content on older browsers.
document.documentElement.classList.add('js-ready');
const revealTargets=document.querySelectorAll('.section,.closing,footer');
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target);}
    });
  },{threshold:0.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(el=>observer.observe(el));
}else{
  revealTargets.forEach(el=>el.classList.add('in-view'));
}

document.getElementById('calendarBtn').addEventListener('click',()=>{
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ahona and Setu//Wedding//EN','BEGIN:VEVENT','UID:ahona-setu-wedding-20270205@example.com','DTSTAMP:20261230T000000Z','DTSTART:20270205T130000Z','DTEND:20270205T160000Z','SUMMARY:Wedding of Ahona & Setu','LOCATION:Police Convention Hall, 37/3/B New Eskaton Garden Road, Ramna, Dhaka','DESCRIPTION:With the blessings of Allah, join us to celebrate Ahona and Setu.','END:VEVENT','END:VCALENDAR'].join('\\r\\n');
  const blob=new Blob([ics],{type:'text/calendar;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download='Ahona-and-Setu-Wedding.ics';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
});


// Subtle drifting petals add atmosphere without blocking taps or scrolling.
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const petals=document.createElement('div');
  petals.className='ambient-petals';
  petals.setAttribute('aria-hidden','true');
  ['✧','❀','·','✿','❀','·'].forEach(symbol=>{
    const petal=document.createElement('span');
    petal.className='ambient-petal';
    petal.textContent=symbol;
    petals.appendChild(petal);
  });
  document.body.appendChild(petals);
}

// Animate the timeline rule when its section becomes visible.
const timeline=document.querySelector('.timeline');
if(timeline && 'IntersectionObserver' in window){
  const timelineObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        timeline.classList.add('in-view');
        timelineObserver.disconnect();
      }
    });
  },{threshold:0.25});
  timelineObserver.observe(timeline);
}



// The grand entrance opens automatically; the button remains as an accessible skip/open control.
const invitationGate=document.getElementById('invitationGate');
const openInvitation=document.getElementById('openInvitation');
let invitationOpened=false;
function openTheInvitation(){
  if(!invitationGate||invitationOpened)return;
  invitationOpened=true;
  invitationGate.classList.add('is-opening');
  window.setTimeout(()=>invitationGate.remove(),1900);
}
openInvitation.addEventListener('click',openTheInvitation);
invitationGate.addEventListener('keydown',event=>{
  if(event.key==='Escape'){openTheInvitation();}
});
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.setTimeout(openTheInvitation,reducedMotion?100:850);


// Wedding soundtrack: attempt autoplay on page load; browsers may require a visitor gesture.
const weddingMusic=document.getElementById('weddingMusic');
const musicToggle=document.getElementById('musicToggle');
if(weddingMusic&&musicToggle){
  weddingMusic.volume=0.42;
  function syncMusicButton(){
    const playing=!weddingMusic.paused;
    musicToggle.setAttribute('aria-pressed',String(playing));
    musicToggle.setAttribute('aria-label',playing?'Pause wedding music':'Play wedding music');
    musicToggle.querySelector('span').textContent=playing?'Music on':'Music off';
  }
  async function startWeddingMusic(){
    try{await weddingMusic.play();}catch(error){/* The visitor can retry with the music button. */}
    syncMusicButton();
  }
  musicToggle.addEventListener('click',async()=>{
    if(weddingMusic.paused){await startWeddingMusic();}
    else{weddingMusic.pause();syncMusicButton();}
  });
  // Try immediately on page load. If the browser blocks audible autoplay,
  // the invitation button or music control will start playback on the visitor's first tap.
  startWeddingMusic();
  if(openInvitation){openInvitation.addEventListener('click',startWeddingMusic,{once:true});}
  weddingMusic.addEventListener('play',syncMusicButton);
  weddingMusic.addEventListener('pause',syncMusicButton);
}
