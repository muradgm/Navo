const DAY_MS = 86400000;
export const MAX_TRIP_DAYS = 5;
export function destinationToday(timeZone) {
  const parts = new Intl.DateTimeFormat('en-CA', {timeZone, year:'numeric', month:'2-digit', day:'2-digit'}).formatToParts(new Date());
  const part = name => parts.find(x=>x.type===name)?.value;
  return `${part('year')}-${part('month')}-${part('day')}`;
}
export function isDateString(value) {
  if(typeof value !== 'string'||!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const ms=Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(ms)&&new Date(ms).toISOString().slice(0,10)===value;
}
export function tripDays(start, length) {
  if(!isDateString(start)) throw new Error('Invalid trip start');
  const count=Number.isInteger(length)?Math.max(1,Math.min(MAX_TRIP_DAYS,length)):MAX_TRIP_DAYS;
  const ms=Date.parse(`${start}T00:00:00Z`);
  return Array.from({length:count},(_,index)=>new Date(ms+index*DAY_MS).toISOString().slice(0,10));
}
export function displayDate(date, lang) {
  return new Intl.DateTimeFormat(lang==='de'?'de-DE':'en-GB',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'}).format(new Date(`${date}T00:00:00Z`));
}
// Migrate the original relative Monday–Friday slots without retaining fixed dates.
export function relativeDayKey(value) {
  if(typeof value!=='string') return 'day-1';
  if(/^day-[1-5]$/.test(value)) return value;
  const position=['Mon','Tue','Wed','Thu','Fri'].indexOf(value.slice(0,3));
  return `day-${position<0?1:position+1}`;
}
export function migratePlan(plan) {
  const result={};
  for(const [key,ids] of Object.entries(plan||{})) {
    if(!Array.isArray(ids)) continue;
    const relative=relativeDayKey(key);
    result[relative]=[...new Set([...(result[relative]||[]),...ids])];
  }
  return result;
}
export function buildTripTemplates(templates, dates, lang) {
  return dates.map((date,index)=>({...templates[index],day:`day-${index+1}`,date,label:displayDate(date,lang)}));
}
