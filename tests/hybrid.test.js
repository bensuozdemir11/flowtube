const {test}=require('node:test'),assert=require('node:assert/strict'),H=require('../hybrid-model'),E=require('../engine');
const now=Date.parse('2026-12-01T12:00:00Z');const a={lineId:'piccadilly',stationName:'Green Park Underground Station',platformName:'Eastbound - Platform 2',vehicleId:'337',expectedArrival:new Date(now+42000).toISOString()};
test('eastbound station selection and vehicle lock',()=>{assert.equal(H.select([ {...a,platformName:'Westbound'},a],'Green Park',now),a);assert.equal(H.select([a],'Green Park',now,'other'),null)});
test('prediction countdown and staleness',()=>{assert.equal(H.eta(a,now),42);assert.equal(H.eta(a,now+50000),0);assert.equal(H.fresh(now,now+66000),false)});
test('live guidance respects time and unavailable feed',()=>{let s=E.make();E.step(s);s.liveTrial=true;s.eta=4;assert.equal(E.recommend(s),-1);s.eta=45;s.liveWaiting=true;assert.equal(E.recommend(s),-1)});
test('live trial ends at selected station',()=>{let s=E.make();s.station=3;s.liveTrial=true;s.phase='Departing';s.eta=1;E.step(s);assert.equal(s.phase,'Complete');assert.equal(s.station,3)});
