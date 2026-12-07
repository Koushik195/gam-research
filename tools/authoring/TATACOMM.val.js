// Tata Communications: write derived inputs into assumptions.json.
// (1) Revenue growth and EBITDA margin from the business-line build (TATACOMM.lines.js).
// (2) Payout: dividends of Rs17.5 / 19 / 24 a share leave in FY27E / FY28E / FY29E (FY26 final paid Jul-2026, then ~45% of the
//     prior year's EPS); the engine needs them as % of each year's PAT. PAT does not depend on the payout, so one pass converges.
// (3) Multiples: TATACOMM.ctx.js derives the EV/EBITDA multiple (own one-year-forward EV/EBITDA median since Apr-2021 × the
//     telecom set's EV/EBITDA move vs five-year medians; bull = the larger of base and the own median; bear = 25th percentile ×
//     move; nearest half-turn) and the P/E cross-check multiple (EPS before exceptional items).
// Usage: node tools/authoring/TATACOMM.val.js (also run by TATACOMM.js); then node src/model.js TATACOMM.
const fs = require('fs');
const path = require('path');
const { buildLines } = require('./TATACOMM.lines');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'TATACOMM', 'research', 'assumptions.json');
const DPS = [17.5, 19, 24];
const save = as => fs.writeFileSync(FILE, JSON.stringify(as, null, 1));

function syncDrivers() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify([as.revenueGrowth, as.ebitdaMargin, as.payout]);
  const BL = buildLines(as);
  as.revenueGrowth = BL.growth; as.ebitdaMargin = BL.margin;
  const mp = path.join(ROOT, 'data', 'models', 'TATACOMM.json');
  if (fs.existsSync(mp)) {
    const F = JSON.parse(fs.readFileSync(mp, 'utf8')).forecast.F;
    as.payout = F.pat.map((p, i) => Math.round(DPS[i] * F.shares / p * 1e4) / 100);
  }
  const changed = JSON.stringify([as.revenueGrowth, as.ebitdaMargin, as.payout]) !== before;
  if (changed) save(as);
  console.log(`TATACOMM.val drivers ${changed ? 'UPDATED (rebuild the model)' : 'unchanged'}: growth ${as.revenueGrowth.join(' / ')}%, margin ${as.ebitdaMargin.join(' / ')}%, payout ${as.payout.join(' / ')}%`);
  return changed;
}

function syncVal() {
  const dc = syncDrivers();
  if (dc) return { changed: true };
  delete require.cache[require.resolve('./TATACOMM.ctx')];
  const X = require('./TATACOMM.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, SET, shortName, evMove, pc1, k } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const M0 = as.valuation.blend.methods, ev = M0.find(m => m.key === 'ev'), pe = M0.find(m => m.key === 'pe');
  ev.multiple = { ...MULT };
  ev.why = `How the street values Tata Communications (MOSL 9x data Sep-28E EV/EBITDA; JM 10.5x data Sep-28E; Nuvama 9x core / 10x digital FY28E). Own one-year-forward consolidated EV/EBITDA since Apr-2021 (EV incl. lease liabilities, less cash and all investments; no trough year): median ${n1(OWN.med)}x, × the telecom EV/EBITDA move vs five-year medians (${SET.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Tata Comm itself and Vodafone Idea excluded) = ${n1(OWN.med * k)}x → ${MULT.base}x Sep-28E EBITDA, less net debt incl. leases at Sep-28E (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on EPS before exceptional items: median ${n1(PEOWN.med)}x, × the telecom P/E move (${pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) save(as);
  console.log(`TATACOMM.val: ${changed ? 'updated' : 'unchanged'}. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}${changed ? ' — re-run node src/model.js TATACOMM, then node tools/authoring/TATACOMM.js' : ''}`);
  return { changed };
}

module.exports = { syncVal, syncDrivers };
if (require.main === module) syncVal();
