// Shree Cement: write derived inputs into assumptions.json.
// (1) Drivers: segment growth and margin from the build (volume × cement revenue per tonne + power sales; volume × EBITDA
//     per tonne). If they change, the model must be rebuilt before the multiples step (SHREECEM.ctx.js checks the build).
// (2) Multiples: SHREECEM.ctx.js derives the EV/EBITDA multiple (own one-year-forward EV/EBITDA median since Apr-2021,
//     trough years out, × the cement EV/EBITDA move vs five-year medians excluding Shree and including UltraTech;
//     bull = the larger of base and the own median; bear = 25th percentile × move; nearest half-turn) and the P/E
//     cross-check multiple. They do not change EPS or EBITDA, so one pass converges.
// Usage: node tools/authoring/SHREECEM.val.js (also run by SHREECEM.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'SHREECEM', 'research', 'assumptions.json');
const r4 = v => Math.round(v * 1e4) / 1e4;

function syncDrivers() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const seg = as.segments[0], cb = as.cementBuild, before = JSON.stringify(seg);
  const rev = cb.volume.map((v, i) => v * cb.nsr[i] / 10 + cb.power[i]), eb = cb.volume.map((v, i) => v * cb.ebitdaPerTonne[i] / 10);
  seg.growth = rev.map((r, i) => r4((r / (i ? rev[i - 1] : seg.base) - 1) * 100));
  seg.marginPct = eb.map((e, i) => r4(e / rev[i] * 100));
  cb.revenue = rev.map(Math.round); cb.ebitda = eb.map(Math.round);
  const changed = JSON.stringify(seg) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`SHREECEM.val drivers ${changed ? 'UPDATED (rebuild the model)' : 'unchanged'}: revenue ${cb.revenue.join(' / ')}, EBITDA ${cb.ebitda.join(' / ')}`);
  return changed;
}

function syncVal() {
  if (syncDrivers()) { console.log('Run node src/model.js SHREECEM, then this script again.'); return { changed: true }; }
  delete require.cache[require.resolve('./SHREECEM.ctx')];
  const X = require('./SHREECEM.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, peTroughFy, evTroughFy, pc1 } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const tr = evTroughFy.length ? `${evTroughFy.join(', ')} left out as a trough` : 'no trough year under the rule';
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV = market value + borrowings incl. leases + minorities − cash − investments at book; forward consolidated EBITDA; ${tr}): median ${n1(OWN.med)}x, × the cement move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Shree itself, Ambuja, ACC, Orient and India Cements excluded) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Indian cement (EV/EBITDA on FY28E). Consolidated EBITDA on Sep-28E × ${MULT.base}x, plus net cash at Sep-27E, less minorities at book. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on EPS to owners (${peTroughFy.length ? peTroughFy.join(', ') + ' left out as trough years' : 'no trough year'}): median ${n1(PEOWN.med)}x, × the cement P/E move vs five-year medians (${pc1(SENSMV.pe)}; Ramco and Nuvoco left out because their trailing EPS is trough-depressed): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`SHREECEM.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js SHREECEM, then node tools/authoring/SHREECEM.js.`); }
  else console.log(`SHREECEM.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal, syncDrivers };
if (require.main === module) syncVal();
