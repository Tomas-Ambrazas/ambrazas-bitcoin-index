let date='';
async function render(){
 const num=document.querySelector('strong'),bar=document.querySelector('meter'),info=document.querySelector('small');
 if(document.hidden||date===new Date().toISOString().slice(0,10))return;
 try{
 const r=await fetch('https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=86400',{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:AbortSignal.timeout(12000)});
 if(!r.ok)throw Error();
 const v=indexSeries(await r.json()).at(-1);
 num.textContent=v.score+'/100';bar.value=v.score;bar.hidden=false;
 info.textContent=v.date+' UTC · Coinbase';date=new Date().toISOString().slice(0,10);
 }catch{num.textContent='—';bar.hidden=true;info.textContent=document.documentElement.lang==='lt'?'Duomenų nėra. ':'Data unavailable. '}
}
render();document.addEventListener('visibilitychange',render);setInterval(render,300000);
