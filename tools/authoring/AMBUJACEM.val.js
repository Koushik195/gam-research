// Ambuja Cements: write derived inputs into assumptions.json.
// (1) Drivers: segment growth and margin from the cement build (volume × revenue per tonne; volume × EBITDA per tonne), and the
//     FY27E payout that pays the ₹2 FY26 dividend (₹497 cr). If they change, the model must be rebuilt before the multiples step.
// (2) Multiples: AMBUJACEM.ctx.js derives the EV/EBITDA multiple (own one-year-forward EV/EBITDA median since Apr-2021 × the cement
//     EV/EBITDA move vs five-year medians; bull = the larger of base and the own median; bear = 25th percentile × move; nearest
//     half-turn) and the P/E cross-check multiple. These do not change EPS or EBITDA, so one pass converges.
// Usage: node tools/authoring/AMBUJACEM.val.js (also run by AMBUJACEM.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'AMBUJACEM', 'research', 'assumptions.json');
const MODEL = path.join(__dirname, '..', '..', 'data', 'models', 'AMBUJACEM.json');
const r4 = v => Math.round(v * 1e4) / 1e4;
const DPS26 = 2, SH = 248.4817186;

function syncDrivers() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const seg = as.segments[0], cb = as.cementBuild, before = JSON.stringify([seg, as.payout]);
  const rev = cb.volume.map((v, i) => v * cb.nsr[i] / 10), eb = cb.volume.map((v, i) => v * cb.ebitdaPerTonne[i] / 10);
  seg.growth = rev.map((r, i) => r4((r / (i ? rev[i - 1] : seg.base) - 1) * 100));
  seg.marginPct = eb.map((e, i) => r4(e / rev[i] * 100));
  cb.revenue = rev.map(Math.round); cb.ebitda = eb.map(Math.round);
  if (fs.existsSync(MODEL)) { // FY27E payout so that dividends paid = ₹2 × shares (the FY26 dividend, paid Jul-2026)
    const F = JSON.parse(fs.readFileSync(MODEL, 'utf8')).forecast?.F;
    if (F?.pat?.[0] > 0) as.payout[0] = Math.round(DPS26 * SH / F.pat[0] * 1000) / 10;
  }
  const changed = JSON.stringify([seg, as.payout]) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`AMBUJACEM.val drivers ${changed ? 'UPDATED (rebuild the model)' : 'unchanged'}: revenue ${cb.revenue.join(' / ')}, EBITDA ${cb.ebitda.join(' / ')}, payout ${as.payout.join(' / ')}`);
  return changed;
}

function syncVal() {
  if (syncDrivers()) { console.log('Run node src/model.js AMBUJACEM, then this script again.'); return { changed: true }; }
  delete require.cache[require.resolve('./AMBUJACEM.ctx')];
  const X = require('./AMBUJACEM.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, peTroughFy, evTroughFy, pc1 } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const tr = evTroughFy.length ? `${evTroughFy.join(', ')} left out as a trough` : 'no trough year under the rule';
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV incl. leases, minorities at book and outstanding promoter warrants, less cash and investments; forward consolidated EBITDA, FY25 normalised; ${tr}): median ${n1(OWN.med)}x, × the cement move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Ambuja itself, its subsidiaries ACC and Orient, and India Cements excluded) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move). Regime break (Adani control from Sep-2022): the post-break window is a sensitivity row.`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const wc = P.find(p => /working-capital/.test(p.name));
  wc.adj = { base: -X.WC_FIX, bull: -X.WC_FIX, bear: -X.WC_FIX };
  wc.metricLabel = `Screener files minorities (₹${X.n0(X.NCI)} cr, ${n1(X.NCI_PCT * 100)}% of FY26 revenue) inside other liabilities, so the engine's working capital is ${n1(X.F.owcPct)}% of revenue instead of ~${n1(X.owcPctTrue)}% and revenue growth releases cash that does not exist: ₹${X.n0(X.WC_FIX)} cr by Sep-27E (½ Mar-27E + ½ Mar-28E), reversed here`;
  wc.note = 'Engine workaround (no minority-interest line). Same in all scenarios because revenue is the same.';
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Indian cement (EV/EBITDA on FY28E; 14-16x for Ambuja). Consolidated EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E and minorities (ACC, Orient) at book. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on EPS to owners before one-offs (MOFSL adjusted EPS for history, our EPS for FY27E-28E; ${peTroughFy.length ? peTroughFy.join(', ') + ' left out as trough years' : 'no trough year'}): median ${n1(PEOWN.med)}x, × the cement P/E move vs five-year medians (${pc1(SENSMV.pe)}; Ramco and Nuvoco left out because their trailing EPS is trough-depressed): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`AMBUJACEM.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js AMBUJACEM, then node tools/authoring/AMBUJACEM.js.`); }
  else console.log(`AMBUJACEM.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal, syncDrivers };
if (require.main === module) syncVal();
