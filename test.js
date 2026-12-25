const index=require('./app/score'), assert=require('node:assert/strict');
const day=86400000,now=day*230;
const rows=Array.from({length:229},(_,i)=>[(i+1)*86400,0,0,0,i+1]);
assert.equal(index(rows,now).at(-1).score,100);
assert.equal(index(rows.map(r=>[r[0],0,0,0,230-r[4]]),now).at(-1).score,0);
assert.equal(index(rows.map(r=>[r[0],0,0,0,1]),now).at(-1).score,50);
assert.throws(()=>index(rows.slice(1),now));
assert.deepEqual(index(rows,now),index([...rows,[230*86400,0,0,0,1]].reverse(),now));
assert.equal(index(rows,now).length,30);
