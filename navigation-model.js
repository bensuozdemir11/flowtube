(function(root,factory){if(typeof module==='object')module.exports=factory();else root.FlowNavigation=factory()})(globalThis,()=>{
const stations=['South Kensington','Knightsbridge','Hyde Park Corner','Green Park','Piccadilly Circus','Leicester Square','Covent Garden','Holborn'];
function recommend(s,mode,origin,exit){
 if(!s||!s.running||!s.guided||s.liveWaiting||s.phase!=='Approaching'||!Number.isFinite(s.eta)||s.eta<=5)return null;
 const candidates=s.cars.map((n,i)=>{if(!Number.isFinite(n)||n<0||!Number.isFinite(s.zones[i])||s.zones[i]<0)return null;const walking=Math.abs(i-origin)*5;const transfer=Math.abs(i-exit)*8;const projected=(n+s.zones[i])/s.capacity; if(walking+5>s.eta||projected>=1)return null;const score=mode==='fast'?transfer+walking*.1+projected*.01:mode==='comfort'?projected+walking*.001:projected*.7+(transfer/40)*.2+(walking/25)*.1;return {i,walking,transfer,projected,score};}).filter(Boolean).sort((a,b)=>a.score-b.score||a.i-b.i);return candidates[0]||null;
}return {stations,recommend};});
