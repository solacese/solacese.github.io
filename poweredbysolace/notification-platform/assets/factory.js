(function(){
  var $=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var pan={1:144,2:481,3:481,4:820};
  function fit(){$('.stage').forEach(function(s){var i=s.querySelector('.stage__in'),w=s.clientWidth,k=w/s.firstElementChild.offsetWidth;
    if(s.hasAttribute('data-pan')&&innerWidth<=1000){k=s.clientHeight/540;var x=Math.min(0,Math.max(w-960*k,w/2-pan[s.dataset.s||1]*k));i.style.transform='translateX('+x+'px) scale('+k+')'}
    else i.style.transform='scale('+k+')'})}
  
  var dots=$('.progress__dot'),secs=$('[data-sec]'),fill=document.querySelector('.progress__fill'),bar=document.querySelector('.nav__bar i');
  function tick(){
    $('.track').forEach(function(t){var n=+getComputedStyle(t).getPropertyValue('--n'),r=t.getBoundingClientRect(),p=Math.min(.999,Math.max(0,-r.top/(r.height-innerHeight))),s=Math.floor(p*n)+1;
      var st=t.querySelector('.stage');
      /* start a screen's sequence only once it is in view, and let it replay */
      if(r.top>innerHeight*.55){delete st.dataset.s;$('.step',t).forEach(function(e,i){e.classList.toggle('is-on',i===0)});return}
      var m=t.dataset.states,v=m?m.split(',')[s-1]:s;if(st.dataset.s!=v){st.dataset.s=v;$('.step',t).forEach(function(e,i){e.classList.toggle('is-on',i===s-1)});fit()}});
    var a=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<innerHeight*.5)a=i});
    dots.forEach(function(d,i){d.classList.toggle('is-active',i===a);d.classList.toggle('is-past',i<a)});
    fill.style.transform='scaleY('+a/(dots.length-1)+')';document.querySelector('.progress').classList.toggle('is-dark',secs[a].id==='stack');
    bar.style.transform='scaleX('+scrollY/(document.documentElement.scrollHeight-innerHeight)+')'}
  addEventListener('scroll',tick,{passive:true});addEventListener('resize',function(){fit();tick()});
  var h=document.getElementById('stageHero'),ph=0,hold=[3400,3200,3000,3200];
  function next(){h.dataset.p=ph+1;var d=hold[ph];ph=(ph+1)%4;setTimeout(next,d)}
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)next();
  fit();tick();
})();
