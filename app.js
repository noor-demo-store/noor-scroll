(function(){
  var story=document.getElementById('story'), bottle=document.getElementById('bottle');
  var bots=[].slice.call(document.querySelectorAll('.bot'));
  var chs=[document.getElementById('ch0'),document.getElementById('ch1'),document.getElementById('ch2')];
  var segs=[].slice.call(document.querySelectorAll('.progress i'));
  var hint=document.getElementById('hint');

  // each botanical: start offset (from the neck), end offset, rotation, depth factor
  var PLAN=[
    {x:-150,y:-210,r:-24,d:1.0},
    {x: 130,y:-250,r: 18,d:0.8},
    {x:-210,y: -70,r:-12,d:1.15},
    {x: 190,y: -120,r: 26,d:0.9},
    {x:  60,y:-300,r: -8,d:0.7}
  ];
  function clamp(v,a,b){return v<a?a:v>b?b:v}
  function smooth(e0,e1,x){var t=clamp((x-e0)/(e1-e0),0,1);return t*t*(3-2*t)}

  function paint(){
    var r=story.getBoundingClientRect();
    var total=r.height-window.innerHeight;
    var p=clamp(-r.top/(total||1),0,1);

    // bottle: grows and drifts up, then settles back slightly
    var g=smooth(0,0.55,p), back=smooth(0.7,1,p);
    var sc=1+0.22*g-0.10*back;
    var ty=(-6*g+14*back);
    bottle.style.transform='translate(-50%,-50%) translateY('+ty+'px) scale('+sc.toFixed(4)+')';

    // botanicals burst out of the neck between 0.25 and 0.8
    var e=smooth(0.22,0.80,p), fade=1-smooth(0.86,1,p);
    bots.forEach(function(el,i){
      var q=PLAN[i%PLAN.length];
      var k=smooth(0.22+i*0.03,0.80+i*0.03,p);
      var x=q.x*k, y=q.y*k;
      el.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+(q.r*k).toFixed(1)+'deg) scale('+(0.55+0.65*k).toFixed(3)+')';
      el.style.opacity=(k*fade*0.97).toFixed(3);
    });

    var bands=[[0.04,0.32],[0.36,0.64],[0.68,0.96]];
    for(var c=0;c<3;c++){
      chs[c].classList.toggle('on',p>=bands[c][0]&&p<=bands[c][1]);
      segs[c].classList.toggle('on',p>=bands[c][1]);
    }
    hint.style.opacity=p>0.04?0:.55;
  }
  addEventListener('scroll',paint,{passive:true}); addEventListener('resize',paint); paint();

  var msg='Hello NOOR, I would like to order:\n\n• Aurora — Eau de parfum, 50 ml × 1\n\n(sent from the demo page)';
  document.getElementById('wa').href='https://wa.me/201092869837?text='+encodeURIComponent(msg);
})();
