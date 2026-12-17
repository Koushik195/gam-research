// Welspun Living: write derived inputs into assumptions.json.
// (1) Drivers: segment growth from the business-line build (sum of the four business lines × (1 + other operating
//     income %)). If they change, the model must be rebuilt before the multiples step (WELSPUNLIV.ctx.js checks it).
// (2) Multiples: WELSPUNLIV.ctx.js derives the EV/EBITDA multiple (own one-year-forward EV/EBITDA median since Apr-2021,
//     trough years out under the rule, × the textile set's EV/EBITDA move vs five-year medians, Welspun Living itself
//     excluded; bull = the larger of base and the own median; bear = 25th percentile × move; nearest half-turn) and the
//     P/E cross-check multiple. These do not change EPS or EBITDA, so one pass converges.
// Usage: node tools/authoring/WELSPUNLIV.val.js (also run by WELSPUNLIV.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'WELSPUNLIV', 'research', 'assumptions.json');
const r4 = v => Math.round(v * 1e4) / 1e4;

function buildOf(lb) {
  return [0, 1, 2].map(i => {
    const lines = lb.lines.map(l => ({ key: l.key, name: l.name, v: l.growth.slice(0, i + 1).reduce((s, g) => s * (1 + g / 100), l.fy26) }));
    const sum = lines.reduce((s, l) => s + l.v, 0), other = sum * lb.otherPct[i] / 100;
    return { lines, sum, other, rev: sum + other };
  });
}

function syncDrivers() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const seg = as.segments[0], lb = as.lineBuild, before = JSON.stringify(seg);
  const b = buildOf(lb);
  seg.growth = b.map((r, i) => r4((r.rev / (i ? b[i - 1].rev : seg.base) - 1) * 100));
  lb.revenue = b.map(r => Math.round(r.rev));
  const changed = JSON.stringify(seg) !== before;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`WELSPUNLIV.val drivers ${changed ? 'UPDATED (rebuild the model)' : 'unchanged'}: revenue ${lb.revenue.join(' / ')}`);
  return changed;
}

function syncVal() {
  if (syncDrivers()) { console.log('Run node src/model.js WELSPUNLIV, then this script again.'); return { changed: true }; }
  for (const m of ['./WELSPUNLIV.ctx', './WELSPUNLIV.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./WELSPUNLIV.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, n2, USED, shortName, evMove, peTroughFy, evTroughFy, pc1, RAWMULT } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const tr = evTroughFy.length ? `${evTroughFy.join(', ')} left out as a trough` : 'no year is a trough under the rule: FY23 and FY26 EBITDA were 55% and 58% of the prior three-year peak, just above the 50% line';
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV = market value on the share count of the day + net debt incl. leases on Screener's basis + minorities at book; forward EBITDA before other income; ${tr}): median ${n2(OWN.med)}x, × the textile set's move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Welspun Living itself, RSWM and Indo Rama excluded) = ${n2(RAWMULT)}x → ${MULT.base}x (bull ${MULT.bull}x; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of as.valuation.parts.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Welspun Living: MOFSL 12x FY28E EV/EBITDA, Jefferies 14x one-year-forward EV/EBITDA (Arihant uses P/E, our cross-check). Sep-28E EBITDA × ${MULT.base}x, less net debt incl. leases at Sep-27E and minorities at book. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Cross-check: own one-year-forward P/E since Apr-2021 on EPS to owners (${peTroughFy.length ? peTroughFy.join(', ') + ' left out as trough years' : 'no trough year'}): median ${n1(PEOWN.med)}x, × the textile set's P/E move vs five-year medians (${pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`WELSPUNLIV.val: updated. EV/EBITDA ${JSON.stringify(MULT)} (raw ${n2(RAWMULT)}), P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js WELSPUNLIV, then node tools/authoring/WELSPUNLIV.js.`); }
  else console.log(`WELSPUNLIV.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)} (raw ${n2(RAWMULT)}), P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal, syncDrivers, buildOf };
if (require.main === module) syncVal();
