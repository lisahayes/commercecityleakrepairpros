
(function(){
function $(id){return document.getElementById(id);}
function fmt(n){return n<10?n.toFixed(2):(n<100?n.toFixed(1):Math.round(n).toLocaleString());}
function money(n){return '$'+Math.round(n).toLocaleString();}
function show(id,on){var e=$(id);if(e)e.style.display=on?'block':'none';}
function msg(t){var m=$('msg');if(m){m.textContent=t;}}

var type='drip';
document.querySelectorAll('.chip').forEach(function(b){b.addEventListener('click',function(){
  type=b.getAttribute('data-t');
  document.querySelectorAll('.chip').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false');});
  b.classList.add('on');b.setAttribute('aria-pressed','true');
  show('t2-drip-x',type==='drip');show('t2-toilet-x',type==='toilet');show('t2-rate-x',type==='trickle'||type==='irrigation');show('t2-irr',type==='irrigation');
  if(type==='irrigation'){$('gph').value='60';$('gph-l').textContent='Irrigation leak rate (gallons per hour)';}
  if(type==='trickle'){$('gph').value='1';$('gph-l').textContent='Trickle rate (gallons per hour)';}
});});
function tiered(yr){
  var tiers=[[11999,6.40],[17999,6.76],[29999,8.28],[45999,12.46],[Infinity,18.36]];
  var base=7000,tot=base+yr/12,cost=0,prev=0;
  for(var i=0;i<tiers.length;i++){var lim=tiers[i][0];var inb=Math.min(tot,lim)-Math.max(prev,base);if(inb>0)cost+=inb/1000*tiers[i][1];prev=lim;if(tot<=lim)break;}
  return cost*12;
}
$('go').addEventListener('click',function(){
  var gpd;
  if(type==='drip'){gpd=(parseFloat($('drips').value)||60)*1440/15140;}
  else if(type==='toilet'){gpd=parseFloat($('tgpd').value)||480;}
  else{gpd=(parseFloat($('gph').value)||1)*24;}
  gpd*=Math.max(1,parseInt($('fix').value)||1);
  var mo=gpd*30.44,yr=gpd*365,big=type==='irrigation'||mo>8000;
  var cy=big?tiered(yr):yr/1000*6.40;
  show('out',true);show('t2-tier',big);show('t2-winter',$('winter').value==='yes');
  $('o-big').textContent=money(cy/12)+' per month';
  $('o-subs').innerHTML='<span>'+fmt(gpd)+' gal/day</span><span>'+fmt(mo)+' gal/month</span><span>'+fmt(yr)+' gal/year</span>';
  $('o-cost').textContent='About '+money(cy)+' a year in water.';
  $('o-eq').textContent='That is roughly '+Math.round(yr/50).toLocaleString()+' bathtubs of water a year.';
  $('out').scrollIntoView({behavior:'smooth',block:'start'});
});
$('copy').addEventListener('click',function(){var t=$('embed-code').textContent;var b=this;
 if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){b.textContent='Copied';});}else{b.textContent='Select the code and copy it';}});
})();
