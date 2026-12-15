
(function(){
function $(id){return document.getElementById(id);}
function fmt(n){return n<10?n.toFixed(2):(n<100?n.toFixed(1):Math.round(n).toLocaleString());}
function money(n){return '$'+Math.round(n).toLocaleString();}
function show(id,on){var e=$(id);if(e)e.style.display=on?'block':'none';}
function msg(t){var m=$('msg');if(m){m.textContent=t;}}

var ans={};
document.querySelectorAll('.tq').forEach(function(q){
  q.querySelectorAll('.qbtn').forEach(function(b){b.addEventListener('click',function(){
    var v=b.getAttribute('data-v');
    q.querySelectorAll('.qbtn').forEach(function(x){x.classList.remove('yes','no','unsure');});
    b.classList.add(v);
    ans[q.getAttribute('data-i')]=v==='yes'?parseInt(q.getAttribute('data-p')):0;
    var s=0;for(var k in ans)s+=ans[k];
    var bar=$('bar');bar.style.width=Math.min(100,s/21*100)+'%';
    bar.style.background=s<=2?'#15803d':s<=6?'#b7791f':s<=12?'#c2410c':'#b91c1c';
    $('bar-l').textContent='Score: '+s+' / 21';
  });});
});
$('go').addEventListener('click',function(){
  var n=Object.keys(ans).length;
  if(n<9){msg('Answer all nine questions first. You have answered '+n+'.');return;}
  msg('');var s=0;for(var k in ans)s+=ans[k];
  var c,t,p;
  if(s<=2){c='lv-low';t='Low risk';p='The strongest slab leak signs are not present. Run the <a href="/hidden-water-leak-detector/">meter test</a> and dye-test the toilets to rule out simpler causes.';}
  else if(s<=6){c='lv-mod';t='Moderate risk';p='Some signs are present. A slab leak cannot be ruled out. Pressure testing and thermal or acoustic work can confirm it without opening concrete.';}
  else if(s<=12){c='lv-high';t='High risk';p='Several strong signs are present. This pattern is consistent with an active slab leak. Have it located soon to keep the repair small.';}
  else{c='lv-sev';t='Very high risk';p='Strong signs of an active slab leak. If you hear water running with everything off, close the main valve and call.';}
  var r=$('o-res');r.className='box '+c;r.innerHTML='<h3>'+t+' (score '+s+' of 21)</h3><p>'+p+'</p><p>See <a href="/services/slab-leak-detection-repair/">slab leak detection</a> for what happens next.</p>';
  show('out',true);$('out').scrollIntoView({behavior:'smooth',block:'start'});
});
})();
