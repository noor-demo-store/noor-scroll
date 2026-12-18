(function(){
  var N = 96, COLS = 6, ROWS = 4, PER = COLS*ROWS, SHEETS = 4;
  var frame = document.getElementById('frame');
  var layers = [];
  for (var s=0;s<SHEETS;s++){
    var d = document.createElement('div');
    d.style.backgroundImage = "url('sheet"+s+".jpg')";
    frame.appendChild(d); layers.push(d);
  }
  // preload
  for (var s2=0;s2<SHEETS;s2++){ var im=new Image(); im.src='sheet'+s2+'.jpg'; }

  var segs = [document.getElementById('seg1'),document.getElementById('seg2'),document.getElementById('seg3')];
  var chs  = [document.getElementById('ch0'),document.getElementById('ch1'),document.getElementById('ch2')];
  var hint = document.getElementById('hint');
  var story = document.getElementById('story');

  function clamp(v,a,b){return v<a?a:v>b?b:v}
  function smooth(e0,e1,x){var t=clamp((x-e0)/(e1-e0),0,1);return t*t*(3-2*t)}

  var last = -1;
  function paint(){
    var r = story.getBoundingClientRect();
    var total = r.height - window.innerHeight;
    var p = clamp(-r.top / (total||1), 0, 1);
    var idx = Math.round(p*(N-1));
    if (idx !== last){
      last = idx;
      var sheet = Math.floor(idx/PER);
      var k = idx % PER;
      var col = k % COLS, row = Math.floor(k/COLS);
      for (var i=0;i<layers.length;i++){
        layers[i].classList.toggle('on', i===sheet);
        if (i===sheet){
          layers[i].style.backgroundPosition = (col/(COLS-1)*100)+'% '+(row/(ROWS-1)*100)+'%';
        }
      }
    }
    // chapters
    var bands = [[0.02,0.30],[0.34,0.62],[0.66,0.94]];
    for (var c=0;c<3;c++){
      var on = p>=bands[c][0] && p<=bands[c][1];
      chs[c].classList.toggle('on', on);
      segs[c].classList.toggle('on', p>=bands[c][1]);
    }
    hint.style.opacity = p>0.04 ? 0 : .55;
  }
  window.addEventListener('scroll', paint, {passive:true});
  window.addEventListener('resize', paint);
  paint();

  // WhatsApp order
  var NUM = '201092869837';
  var msg = 'Hello NOOR, I would like to order:\n• Aurora — Eau de parfum 50 ml × 1\nTotal: on request\n(sent from the demo page)';
  document.getElementById('wa').href = 'https://wa.me/'+NUM+'?text='+encodeURIComponent(msg);
})();
