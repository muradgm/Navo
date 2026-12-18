import assert from 'node:assert/strict';
import { destinationPacks } from '../src/data/destinations/index.js';
import { buildTodayDecision } from '../src/features/todayDecisionEngine.js';
import { toEur, formatCost, dayBudget, fitActivities } from '../src/features/budget.js';
const {basel,barcelona}=destinationPacks;
assert.equal(basel.currency,'CHF'); assert.equal(barcelona.currency,'EUR');
assert.equal(toEur(80,barcelona.currency),80); assert.equal(toEur(80,basel.currency),83.2);
assert.equal(formatCost(80,'EUR'),'€80'); assert.equal(formatCost(80,'CHF'),'CHF 80 / ≈ €83.20');
let paid=barcelona.activities.filter(a=>a.cost>30).slice(0,6);
const selected=paid.map(x=>x.id);
let decision=buildTodayDecision(barcelona,{budgetEur:60,selectedIds:selected});
assert.deepEqual(new Set(decision.primaryPlan.map(x=>x.activity.id)),new Set(selected));
assert.equal(decision.budget.overBudget,true); assert.ok(decision.riskFlags.some(x=>x.includes('budget')));
assert.equal(decision.budget.totalEur,dayBudget(barcelona,paid,60).totalEur);
for (const d of Object.values(destinationPacks)) {
 for (const budget of [0,20,60,80,100,120,160,220]) {
  for(const weather of ['normal','rainy','hot','cold']) {
   const r=buildTodayDecision(d,{budgetEur:budget,weather});
   assert.ok(!r.primaryPlan.length||!r.budget.overBudget,`${d.id} ${budget} ${weather}: over-budget auto plan`);
   if(r.budget.overBudget) assert.ok(r.riskFlags.length);
  }
 }
 const candidates=d.activities.filter(a=>a.cost>0);
 const result=fitActivities(d,candidates,120,{selected:[candidates[0]],limit:5});
 assert.ok(!result.some(a=>a.id===candidates[0].id));
 if(result.length) assert.equal(dayBudget(d,[candidates[0],...result],120).overBudget,false);
}
console.log('Release budget verification passed (64 auto-plan scenarios; selected preservation; currencies; preference budget).');
