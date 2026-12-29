const revealBtn=document.getElementById('revealBtn');
const dateReveal=document.getElementById('dateReveal');
revealBtn.addEventListener('click',()=>{
  dateReveal.classList.add('show');
  revealBtn.querySelector('span').textContent='♥';
  revealBtn.querySelector('small').textContent='OUR SPECIAL DAY';
  revealBtn.setAttribute('aria-expanded','true');
});
revealBtn.setAttribute('aria-expanded','false');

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
