(function(root,factory){if(typeof module==='object')module.exports=factory();else root.FlowHybrid=factory()})(globalThis,()=>{
const MAX_AGE=65000;
function select(rows,station,now=Date.now(),vehicle=null){return rows.filter(a=>a&&a.lineId==='piccadilly'&&[station,station+' Underground Station'].includes(a.stationName)&&/eastbound/i.test(a.platformName||'')&&a.vehicleId&&(!vehicle||a.vehicleId===vehicle)&&Number.isFinite(Date.parse(a.expectedArrival))&&Date.parse(a.expectedArrival)>now-5000&&Date.parse(a.expectedArrival)<now+20*60000).sort((a,b)=>Date.parse(a.expectedArrival)-Date.parse(b.expectedArrival))[0]||null}
function eta(prediction,now=Date.now()){return Math.max(0,Math.ceil((Date.parse(prediction.expectedArrival)-now)/1000))}
function fresh(received,now=Date.now()){return Number.isFinite(received)&&now>=received&&now-received<=MAX_AGE}
return {select,eta,fresh,MAX_AGE};});
