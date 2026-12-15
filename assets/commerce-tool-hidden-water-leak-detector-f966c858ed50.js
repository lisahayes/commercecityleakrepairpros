
(function(){
 const e=id=>document.getElementById(id), text=(id,s)=>e(id).textContent=s;
 const fmt=(n,d=0)=>n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
 e('go').addEventListener('click',()=>{
  e('out').style.display='none';text('msg','');
  const num=id=>e(id).value===''?null:e(id).valueAsNumber;
  const a=num('read1'),b=num('read2'),h=num('hrs')??0,m=num('mins')??0,r=num('rate'),hours=h+m/60;
  if(![a,b,h,m].every(Number.isFinite)||a<0||b<0||h<0||m<0||m>=60||hours<=0){text('msg','Enter two nonnegative readings and a time greater than zero.');return;}
  if(b<a){text('msg','The second reading is lower. Check that both readings use the same units.');return;}
  if(b===a){text('msg','No measurable flow during this test. Intermittent water use can still go undetected.');return;}
  if(r!==null&&(!Number.isFinite(r)||r<0)){text('msg','Enter a nonnegative rate or leave the rate blank.');return;}
  const vol=(b-a)*(e('units').value==='cf'?7.48052:1),gph=vol/hours,day=gph*24,month=day*30;
  text('o-big',fmt(gph,2)+' gallons per hour');text('o-subs',fmt(day,1)+' gallons per day · '+fmt(month)+' gallons over 30 days at the same flow');
  text('o-cost',r===null?'No rate entered; showing volume only.':'About $'+fmt(month/1000*r,2)+' over 30 days at the rate entered, before fixed fees.');
  text('o-sev','This shows measured use, not the source. Check whether toilets, irrigation or other automatic equipment ran.');
  text('o-next','If the meter pit is leaking, contact the utility. For unexplained flow on private plumbing, ask a local professional to inspect it.');
  e('out').style.display='block';
 });
})();
