// Destination amounts are in the declared native currency. CHF conversion is an
// approximate planning rate, not a live exchange quote.
const CHF_TO_EUR_ESTIMATE = 1.04;
const round = value => Math.round(value * 100) / 100;
export const toEur = (amount, currency) => {
  if (currency === 'EUR') return round(amount);
  if (currency === 'CHF') return round(amount * CHF_TO_EUR_ESTIMATE);
  throw new Error(`Unsupported destination currency: ${currency}`);
};
export const euroLabel = value => `€${Number.isInteger(value) ? value : value.toFixed(2)}`;
export function formatCost(amount, currency) {
  const converted = euroLabel(toEur(amount, currency));
  return currency === 'CHF' ? `CHF ${amount} / ≈ ${converted}` : converted;
}
export function formatCostRange(range, currency) {
  const [min,max] = String(range).split(/[–-]/).map(v => Number(v.replace(/,/g,'')));
  if (max === undefined) return formatCost(min,currency);
  const euros = `${euroLabel(toEur(min,currency))}–${euroLabel(toEur(max,currency))}`;
  return currency === 'CHF' ? `CHF ${min}–${max} / ≈ ${euros}` : euros;
}
export function dayBudget(destination, activities, budgetEur) {
  const mealNative = (destination.dailyCosts?.lunch || 0) + (destination.dailyCosts?.snackBuffer || 0);
  const activityNative = activities.reduce((sum,a) => sum + (a.cost || 0),0);
  const totalEur = toEur(mealNative + activityNative,destination.currency);
  const remainingEur = round(budgetEur - totalEur);
  return {mealNative, activityNative, activityEur:toEur(activityNative,destination.currency), totalEur, remainingEur, overBudget:remainingEur < 0};
}
// Greedy ranked selection; never silently removes selected activities.
export function fitActivities(destination, ranked, budgetEur, {selected=[],limit=4}={}) {
  const chosen=[];
  const seen=new Set(selected.map(a=>a.id));
  if(dayBudget(destination,selected,budgetEur).overBudget) return chosen;
  for(const activity of ranked) {
    if(chosen.length>=limit) break;
    if(seen.has(activity.id)) continue;
    if(dayBudget(destination,[...selected,...chosen,activity],budgetEur).overBudget) continue;
    chosen.push(activity); seen.add(activity.id);
  }
  return chosen;
}
