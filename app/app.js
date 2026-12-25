const el=id=>document.getElementById(id);
if(location.protocol==='chrome-extension:') document.body.classList.add('popup');
else if('serviceWorker' in navigator && location.protocol!=='file:') navigator.serviceWorker.register('./sw.js').catch(()=>{});
let checked='';
async function load(){
  if(el('refresh').disabled)return;
  const today=new Date().toISOString().slice(0,10);
  el('refresh').disabled=true;
  el('status').textContent='Gaunami BTC duomenys…';
  el('panel').hidden=true;
  el('copy').hidden=true;
  el('share').textContent='Kopijuoti rezultatą';
  try{
    const r=await fetch('https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=86400',{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)});
    if(!r.ok)throw Error();
    const rows=await r.json();const s=indexSeries(rows),v=s.at(-1),d=v.score-s.at(-8).score;
    for(const k of ['date','short','long'])el(k).textContent=v[k];
    el('num').textContent=v.score;
    el('change').textContent=(d>0?'+':'')+d+' p.';
    el('marker').style.left=v.score+'%';
    el('level').textContent=v.score<25?'Apatinė dalis':v.score<75?'Vidurinė dalis':'Viršutinė dalis';
    const path=s.map((x,i)=>(i?'L':'M')+(1+i*338/29)+' '+(82-x.score*.78)).join(' ');
    el('line').setAttribute('d',path);
    el('area').setAttribute('d',path+' L339 82H1Z');
    el('range').textContent=s[0].date.slice(5)+' – '+v.date.slice(5);
    el('status').textContent='Paskutinės užbaigtos dienos duomenys · UTC';
    const day=Date.parse(v.date)/1000,prices=new Map(rows.map(x=>[x[0],x[4]]));
    const high=Math.max(...Array.from({length:200},(_,i)=>prices.get(day-i*86400)));
    el('draw').textContent='Pokytis nuo aukščiausios 200 d. uždarymo kainos · '+(100*(prices.get(day)/high-1)).toLocaleString('lt',{maximumFractionDigits:1})+' %';
    checked=today;el('panel').hidden=false;
    el('share').onclick=async()=>{
      const msg=v.date+' UTC · Ambrazas Bitcoin Index v0.1 — '+v.score+'/100. Tomas Ambrazas · https://ambrazas.lt/bitcoin/';
      try{await navigator.clipboard.writeText(msg);el('share').textContent='Nukopijuota'}
      catch{el('copy').value=msg;el('copy').hidden=false;el('copy').select()}
    };
  }catch{el('status').textContent='Nepavyko gauti visų 229 dienų duomenų. Patikrink ryšį ir spausk „Atnaujinti“.'}
  finally{el('refresh').disabled=false}
}
el('refresh').onclick=load;
load();
function rollover(){if(!document.hidden && checked!==new Date().toISOString().slice(0,10))load()}
document.addEventListener('visibilitychange',rollover);
setInterval(rollover,300000);
