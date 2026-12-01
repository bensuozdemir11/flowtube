const test=require('node:test'),assert=require('node:assert/strict'),E=require('../engine');
function run(o){let s=E.make();for(let i=0;i<600;i++){E.step(s,o);assert(s.cars.every(n=>n>=0&&n<=E.CAP));assert.equal(E.sum(s.zones),s.people.length);assert.equal(E.sum(s.cars),s.initial+s.boarded-s.alighted)}return s}
test('eight stations and conservation',()=>{let s=run({});assert.equal(s.phase,'Complete');assert.equal(s.history.length,8);assert.equal(s.arrivals,s.boarded+s.leftBehind)});
test('zero compliance equals baseline',()=>{let a=run({guided:true,adoption:0}),b=run({guided:false});assert.deepEqual(a.history,b.history)});
test('failed carriage excluded',()=>{let s=E.make();E.step(s,{failed:true});assert.equal(s.sensors[3].count,null);assert.notEqual(E.recommend(s),3)});
test('demand equal across guidance modes',()=>{let a=run({guided:true,demand:4}),b=run({guided:false,demand:4});assert.equal(a.arrivals,b.arrivals)});
test('stress capacity',()=>run({demand:7,failed:true}));
