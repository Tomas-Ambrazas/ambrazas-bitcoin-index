const el=id=>document.getElementById(id);
if(location.protocol==='chrome-extension:') document.body.classList.add('popup');
else if('serviceWorker' in navigator && location.protocol!=='file:') navigator.serviceWorker.register('./sw.js').catch(()=>{});
async function load(){
  el('refresh').disabled=true;
  el('status').textContent='Gaunami BTC duomenys…';
  el('panel').hidden=true;
  el('copy').hidden=true;
  el('share').textContent='Kopijuoti rezultatą';
  try{
    const r=await fetch('https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=86400',{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)});
    if(!r.ok)throw Error();
    const s=indexSeries(await r.json()),v=s.at(-1),d=v.score-s.at(-8).score;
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
    el('panel').hidden=false;
    el('share').onclick=async()=>{
      const msg=v.date+' UTC · Ambrazas Bitcoin Index v0.1 — '+v.score+'/100. Tomas Ambrazas · https://ambrazas.lt/';
      try{await navigator.clipboard.writeText(msg);el('share').textContent='Nukopijuota'}
      catch{el('copy').value=msg;el('copy').hidden=false;el('copy').select()}
    };
  }catch{el('status').textContent='Nepavyko gauti visų 229 dienų duomenų. Patikrink ryšį ir spausk „Atnaujinti“.'}
  finally{el('refresh').disabled=false}
}
el('refresh').onclick=load;
load();
