import assert from 'node:assert/strict';
import {destinationPacks} from '../src/data/destinations/index.js';
import {tripDays,isDateString,relativeDayKey,migratePlan,buildTripTemplates,destinationToday} from '../src/features/tripDates.js';
assert.deepEqual(tripDays('2026-12-30',5),['2026-12-30','2026-12-31','2027-01-01','2027-01-02','2027-01-03']);
assert.deepEqual(tripDays('2028-02-28',3),['2028-02-28','2028-02-29','2028-03-01']);
assert.equal(isDateString('2026-02-30'),false);assert.equal(tripDays('2027-01-01',10).length,5);
assert.equal(relativeDayKey('Tue 14'),'day-2');assert.deepEqual(migratePlan({'Mon 13':['a'],'day-1':['b','a'],'Wed 15':['c']}),{'day-1':['a','b'],'day-3':['c']});
for(const d of Object.values(destinationPacks)){
 assert.equal(d.tripDates,undefined);assert.equal(d.trainJourney,undefined);
 assert.equal(d.dayTemplates.length,5);assert.equal(d.defaultSelectedDay,'day-1');
 assert.ok(isDateString(destinationToday(d.timezone)));
 const dates=tripDays('2027-01-09',3), templates=buildTripTemplates(d.dayTemplates,dates,'de');
 assert.deepEqual(templates.map(t=>t.date),dates);assert.deepEqual(templates.map(t=>t.day),['day-1','day-2','day-3']);
}
console.log('Release trip date verification passed (date rollover, leap day, duration, migrated plans, and both destination packs).');
