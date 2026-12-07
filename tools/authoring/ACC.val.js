// ACC: write derived inputs into assumptions.json.
// (1) Drivers: segment growth and margin from the cement build (volume × revenue per tonne; volume × EBITDA per tonne), and the
//     FY27E payout that pays the ₹7.50 FY26 dividend (₹141 cr). If they change, the model must be rebuilt before the multiples step.
// (2) Multiples: ACC.ctx.js derives the EV/EBITDA multiple (own one-year-forward EV/EBITDA median since Apr-2021 × the cement
//     EV/EBITDA move vs five-year medians; bull = the larger of base and the own median; bear = 25th percentile × move; nearest
//     half-turn) and the P/E cross-check multiple. These do not change EPS or EBITDA, so one pass converges.
// Usage: node tools/authoring/ACC.val.js (also run by ACC.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ACC', 'research', 'assumptions.json');
const MODEL = path.join(__dirname, '..', '..', 'data', 'models', 'ACC.json');
const r4 = v => Math.round(v * 1e4) / 1e4;
const DPS26 = 7.5, SH = 18.7787263;

function syncDrivers() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const seg = as.segments[0], cb = as.cementBuild, before = JSON.stringify([seg, as.payout]);
  const rev = cb.volume.map((v, i) => v * cb.nsr[i] / 10), eb = cb.volume.map((v, i) => v * cb.ebitdaPerTonne[i] / 10);
  seg.growth = rev.map((r, i) => r4((r / (i ? rev[i - 1] : seg.base) - 1) * 100));
  seg.marginPct = eb.map((e, i) => r4(e / rev[i] * 100));
  cb.revenue = rev.map(Math.round); cb.ebitda = eb.map(Math.round);
  if (fs.existsSync(MODEL)) { // FY27E payout so that dividends paid = ₹7.50 × shares (the FY26 dividend, paid after the Jun-2026 AGM)
    const F = JSON.parse(fs.readFileSync(MODEL, 'utf8')).forecast?.F;
    if (F?.pat?.[0] > 0) as.payout[0] = Math.round(DPS26 * SH / F.pat[0] * 1000) / 10;
  }
  const changed = JSON.stringify([seg, as.payout]) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`ACC.val drivers ${changed ? 'UPDATED (rebuild the model)' : 'unchanged'}: revenue ${cb.revenue.join(' / ')}, EBITDA ${cb.ebitda.join(' / ')}, payout ${as.payout.join(' / ')}`);
  return changed;
}

function syncVal() {
  if (syncDrivers()) { console.log('Run node src/model.js ACC, then this script again.'); return { changed: true }; }
  delete require.cache[require.resolve('./ACC.ctx')];
  const X = require('./ACC.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, peTroughFy, evTroughFy, pc1 } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const tr = evTroughFy.length ? `${evTroughFy.join(', ')} left out as a trough` : `no trough year under the rule (CY2022 annualised was ${Math.round(X.ebTrough23 * 100)}% of CY2021)`;
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV incl. leases and minorities at book, less cash, bank deposits and investments; forward consolidated EBITDA, FY25 ex one-time grants; ${tr}): median ${n1(OWN.med)}x, × the cement move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; ACC itself, its merger partners Ambuja and Orient, and India Cements excluded, as in Ambuja's report) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move). Regime break (Adani control from Sep-2022) and the pending merger: the post-break window and the swap value (3.28 Ambuja shares) are shown as a sensitivity and a cross-check.`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Indian cement and ACC (EV/EBITDA on FY28E / Jun-28E; 5.5-8x for ACC). Consolidated EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E and minorities (₹4 cr) at book. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on EPS before one-offs (MOFSL adjusted EPS for history, our EPS for FY27E-28E; ${peTroughFy.length ? peTroughFy.join(', ') + ' left out as a trough (15-month FY23 EPS annualised below half of CY2021)' : 'no trough year'}): median ${n1(PEOWN.med)}x, × the cement P/E move vs five-year medians (${pc1(SENSMV.pe)}; Ramco and Nuvoco left out because their trailing EPS is trough-depressed): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`ACC.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js ACC, then node tools/authoring/ACC.js.`); }
  else console.log(`ACC.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal, syncDrivers };
if (require.main === module) syncVal();
