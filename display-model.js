(function(root,factory){if(typeof module==='object')module.exports=factory();else root.FlowDisplay=factory()})(globalThis,()=>{
const KEY='flowtube-display-v1';
function snapshot(s,o,running,E,now=Date.now()){
 const rec=o.guided&&s.phase==='Approaching'?E.recommend(s):-1;
 return {version:1,mode:s.liveTrial?'live':'research',liveWaiting:!!s.liveWaiting,updated:now,station:E.stations[s.station],phase:s.phase,eta:s.eta,running,guided:o.guided,rec,capacity:E.CAP,cars:Array.from({length:6},(_,i)=>s.sensors[i]?.count??null),zones:[...s.zones]};
}
function valid(s,now=Date.now()){return !!(s&&s.version===1&&Number.isFinite(s.updated)&&now-s.updated<6000&&now>=s.updated&&Array.isArray(s.cars)&&s.cars.length===6&&Array.isArray(s.zones)&&s.zones.length===6&&s.capacity>0)}
function message(s){if(s.liveWaiting)return ['Waiting for fresh TfL prediction','No live guidance until a fresh matching prediction is available.'];if(!s.running)return ['Simulation paused','Waiting for the operator to resume.'];if(s.phase==='Complete')return ['Journey complete','Restart the experiment in the control room.'];if(s.phase!=='Approaching')return ['Allow passengers to exit first','No new waiting-zone recommendation during boarding or departure.'];if(!s.guided)return ['Guidance disabled','No recommended waiting zone.'];if(s.rec<0||s.rec>5||s.cars[s.rec]===null)return ['No suitable zone available','Follow station staff instructions in a real station.'];return ['Wait at Zone '+ 'ABCDEF'[s.rec],'Carriage '+(s.rec+1)+' · Suggested waiting area'];}
return {KEY,snapshot,valid,message};});
