
(function(){
function $(id){return document.getElementById(id);}
function fmt(n){return n<10?n.toFixed(2):(n<100?n.toFixed(1):Math.round(n).toLocaleString());}
function money(n){return '$'+Math.round(n).toLocaleString();}
function show(id,on){var e=$(id);if(e)e.style.display=on?'block':'none';}
function msg(t){var m=$('msg');if(m){m.textContent=t;}}

fetch('https://api.open-meteo.com/v1/forecast?latitude=39.8083&longitude=-104.9339&daily=temperature_2m_min,wind_speed_10m_max&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FDenver&forecast_days=1')
 .then(function(r){return r.json();}).then(function(d){
  if(d&&d.daily&&d.daily.temperature_2m_min){var t=Math.round(d.daily.temperature_2m_min[0]),w=Math.round(d.daily.wind_speed_10m_max[0]||0);
   $('temp').value=t;$('wind').value=w;var x=$('wx');x.textContent='Live forecast for Commerce City: tonight\'s low '+t+'°F, wind up to '+w+' mph. You can change these numbers.';x.style.display='block';}
 }).catch(function(){});
$('go').addEventListener('click',function(){
  var t=parseFloat($('temp').value),w=parseFloat($('wind').value)||0,loc=$('loc').value,ins=$('insul').value,dr=$('drip').value;
  if(isNaN(t)){msg('Enter the overnight low.');return;}
  msg('');var r=t>32?0:t>=28?1:t>=20?2:3;
  var exp=(loc!=='interior');
  if(exp&&ins==='no'&&r<4)r++;
  if(w>=10&&(loc==='outdoor'||loc==='exterior')&&r<4)r++;
  if(dr==='yes'&&r>0)r--;
  r=Math.max(0,Math.min(4,r));
  var L=[['lv-none','No meaningful freeze risk','Pipes should be fine tonight at this low.'],
         ['lv-low','Low freeze risk','Mainly a risk for exposed outdoor pipes. Disconnect and drain garden hoses.'],
         ['lv-mod','Moderate freeze risk','Pipes in unheated or exposed spots can freeze overnight.'],
         ['lv-high','High freeze risk','Exposed or uninsulated pipes can freeze within hours. Take action tonight.'],
         ['lv-sev','Severe freeze risk','Exposed pipes can freeze quickly. Act now.']][r];
  var o=$('o-res');o.className='box '+L[0];o.innerHTML='<h3>'+L[1]+'</h3><p>'+L[2]+'</p>';
  var it=[];
  if(r>=2){it.push('Let at-risk cold-water faucets drip slowly.');it.push('Open cabinet doors under sinks on exterior walls.');it.push('Keep the thermostat at 55°F or higher overnight.');}
  if(loc==='outdoor'||loc==='exterior'||r>=1)it.push('Disconnect garden hoses from outdoor faucets.');
  if(loc==='crawl')it.push('Close crawl space vents and check pipe insulation.');
  if(it.length===0)it.push('No special steps needed tonight.');
  $('t4-list').innerHTML='<h3>What to do tonight</h3><ul>'+it.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>';
  show('out',true);show('t4-list',true);show('t4-burst',r>=3);
  $('out').scrollIntoView({behavior:'smooth',block:'start'});
});
})();
