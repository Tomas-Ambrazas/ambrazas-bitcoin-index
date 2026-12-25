function indexSeries(rows, now=Date.now()){
  const day=86400, last=Math.floor(now/86400000)*day-day;
  const prices=new Map(rows.map(r=>[r[0],r[4]]));
  const values=Array.from({length:229},(_,i)=>prices.get(last-(228-i)*day));
  if(values.some(x=>!Number.isFinite(x)||x<=0)) throw Error('Missing candle');
  function position(v){
    const lo=Math.min(...v),hi=Math.max(...v);
    return hi===lo?50:100*(v.at(-1)-lo)/(hi-lo);
  }
  return values.slice(199).map((_,i)=>{
    const history=values.slice(i,i+200);
    const short=position(history.slice(-90)),long=position(history);
    return {date:new Date((last-(29-i)*day)*1000).toISOString().slice(0,10),
      short:Math.round(short),long:Math.round(long),score:Math.round((short+long)/2)};
  });
}
if(typeof module!=='undefined') module.exports=indexSeries;
