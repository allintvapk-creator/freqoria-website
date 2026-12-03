
(function(){
  document.documentElement.classList.remove('no-js');
  var head=document.querySelector('header.top');
  function onScroll(){if(head)head.classList.toggle('solid',window.scrollY>40)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els=document.querySelectorAll('.reveal');
  if(reduce||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')})}
  else{var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});els.forEach(function(e){io.observe(e)})}
  document.addEventListener('click',function(ev){var d=document.querySelector('details.langs[open]');if(d&&!d.contains(ev.target))d.removeAttribute('open')});
  // Golden halo behind the meditating person (same composition as the app's Premium screen).
  var c=document.querySelector('canvas.halo');if(!c)return;var g=c.getContext('2d'),W,H,dpr,t0=performance.now(),run=true;
  function size(){dpr=Math.min(window.devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0)}
  size();window.addEventListener('resize',size);
  var rnd=[];for(var i=0;i<34;i++)rnd.push([Math.random()*6.283,0.6+Math.random()*0.95,0.006+Math.random()*0.012,Math.random()*6.283]);
  function draw(now){var t=(now-t0)/1000;g.clearRect(0,0,W,H);
    var cx=W*0.459,cy=H*0.46,r=W*0.26;
    var gr=g.createRadialGradient(cx,cy,0,cx,cy,r*1.6);gr.addColorStop(0,'rgba(255,196,110,.55)');gr.addColorStop(.45,'rgba(200,167,106,.22)');gr.addColorStop(1,'rgba(200,167,106,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,r*1.6,0,6.283);g.fill();
    var rings=[[.62,.9,0,6.283],[.86,.75,-.6,4.6],[1.1,.5,2.2,4.0],[1.32,.3,-2.4,3.2]];
    rings.forEach(function(q,i){var a=q[1]*(0.85+0.15*Math.sin(t*0.8+i)),rot=reduce?0:t*0.05*(i%2?-1:1);
      g.lineWidth=Math.max(1,r*0.012);g.strokeStyle='rgba(232,209,155,'+a+')';g.shadowColor='rgba(255,196,110,.7)';g.shadowBlur=r*0.06;
      g.beginPath();g.arc(cx,cy,r*q[0],q[2]+rot,q[2]+q[3]+rot);g.stroke()});
    g.shadowBlur=0;
    var n=23,sp=r*0.055,base=cy-r*0.05;
    for(var k=-n;k<=n;k++){var x=cx+k*sp,env=Math.exp(-Math.pow(k/(n*0.45),2)),h=r*(0.18+1.05*env*(0.55+0.45*Math.abs(Math.sin(k*1.7+(reduce?0:t*1.3)))));
      var lg=g.createLinearGradient(x,base,x,base-h);lg.addColorStop(0,'rgba(255,196,110,0)');lg.addColorStop(1,'rgba(255,241,214,'+(0.85*(0.35+env)).toFixed(3)+')');
      g.strokeStyle=lg;g.lineWidth=Math.max(1,r*0.016);g.lineCap='round';g.beginPath();g.moveTo(x,base);g.lineTo(x,base-h);g.stroke()}
    [[.22,0,.9],[.15,1.9,.6]].forEach(function(w){g.beginPath();for(var x=cx-r*2.2;x<=cx+r*2.2;x+=2){var u=(x-cx)/(r*2.2),y=cy+r*0.1+Math.sin(u*9+w[1]+(reduce?0:t*0.9))*r*w[0]*Math.exp(-u*u*2.5);if(x===cx-r*2.2)g.moveTo(x,y);else g.lineTo(x,y)}
      var lg=g.createLinearGradient(cx-r*2.2,0,cx+r*2.2,0);lg.addColorStop(0,'rgba(232,209,155,0)');lg.addColorStop(.5,'rgba(232,209,155,'+w[2]+')');lg.addColorStop(1,'rgba(232,209,155,0)');
      g.strokeStyle=lg;g.lineWidth=Math.max(1,r*0.01);g.shadowColor='rgba(255,196,110,.8)';g.shadowBlur=r*0.04;g.stroke();g.shadowBlur=0});
    rnd.forEach(function(s){var d=r*s[1],x=cx+Math.cos(s[0])*d,y=cy+Math.sin(s[0])*d*0.9,a=0.35+0.5*Math.abs(Math.sin((reduce?0:t)*0.9+s[3]));g.fillStyle='rgba(255,241,214,'+a.toFixed(2)+')';g.beginPath();g.arc(x,y,r*s[2],0,6.283);g.fill()});
    if(run&&!reduce)requestAnimationFrame(draw)}
  requestAnimationFrame(draw);
  document.addEventListener('visibilitychange',function(){var was=run;run=!document.hidden;if(run&&!was&&!reduce)requestAnimationFrame(draw)});
})();
