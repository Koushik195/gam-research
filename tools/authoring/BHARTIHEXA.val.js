// Bharti Hexacom: write derived inputs into assumptions.json.
// (1) Drivers: mobile revenue = average customers × ARPU × 12 + other mobile revenue; homes = average customers × ARPU × 12;
//     eliminations from elimBuild. If they change, the model must be rebuilt before the multiples step (the ctx checks the build).
// (2) Multiples: BHARTIHEXA.ctx.js derives the EV/EBITDA multiple under the recently-listed rule (PLAYBOOK §7c): own
//     one-year-forward EV/EBITDA median over 1-Oct-2024 to 30-Sep-2026 (IPO re-rating months skipped; every weekly close +
//     the 30-Sep-2026 close) × the telecom set's trailing EV/EBITDA move against its own medians over the same window
//     (set from BHARTIARTL.ctx.js); bull = the larger of base and the own median; bear = own 25th percentile × move; nearest
//     half-turn. Same for the P/E cross-check. These do not change EPS or EBITDA, so one pass converges.
// Usage: node tools/authoring/BHARTIHEXA.val.js (also run by BHARTIHEXA.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'BHARTIHEXA', 'research', 'assumptions.json');
const r4 = v => Math.round(v * 1e4) / 1e4;

function buildOf(as) {
  const MB = as.mobileBuild, HB = as.homesBuild;
  return as.years.map((_, i) => ({ mobile: MB.avgSubsM[i] * MB.arpu[i] * 1.2 + MB.other[i], homes: HB.avgSubsK[i] * HB.arpu[i] * 12 / 1e4, elim: as.elimBuild[i] }));
}

function syncDrivers() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.segments);
  const b = buildOf(as);
  for (const s of as.segments) s.growth = b.map((r, i) => r4((r[s.key] / (i ? b[i - 1][s.key] : s.base) - 1) * 100));
  as.mobileBuild.revenue = b.map(r => Math.round(r.mobile)); as.homesBuild.revenue = b.map(r => Math.round(r.homes));
  const changed = JSON.stringify(as.segments) !== before;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`BHARTIHEXA.val drivers ${changed ? 'UPDATED (rebuild the model)' : 'unchanged'}: mobile ${as.mobileBuild.revenue.join(' / ')}, homes ${as.homesBuild.revenue.join(' / ')}`);
  return changed;
}

function syncVal() {
  if (syncDrivers()) { console.log('Run node src/model.js BHARTIHEXA, then this script again.'); return { changed: true }; }
  delete require.cache[require.resolve('./BHARTIHEXA.ctx')];
  const X = require('./BHARTIHEXA.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, pc1, WIN_TXT } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const why = `Listed 12-Apr-2024: own one-year-forward EV/EBITDA over ${WIN_TXT} (the six IPO re-rating months skipped; EV = 50 cr shares at each weekly close + net debt incl. leases at the latest published quarter-end; forward EBITDA = Screener basis, FY26 actual then our FY27E/FY28E): median ${n1(OWN.med)}x, × the telecom set's EV/EBITDA move against its own medians over the same window (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Vodafone Idea excluded as distorted) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of as.valuation.parts.filter(p => p.seg || p.unalloc)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Bharti Hexacom (EV/EBITDA on FY28E / Sep-28E). Screener-basis EBITDA on Sep-28E (segments less items Screener keeps below EBITDA) × ${MULT.base}x, less net debt incl. leases at Sep-27E. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E over ${WIN_TXT} (FY26 actual EPS, then our FY27E/FY28E): median ${n1(PEOWN.med)}x, × the telecom set's P/E move against its own medians over the same window (${pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`BHARTIHEXA.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js BHARTIHEXA, then node tools/authoring/BHARTIHEXA.js.`); }
  else console.log(`BHARTIHEXA.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal, syncDrivers, buildOf };
if (require.main === module) syncVal();
