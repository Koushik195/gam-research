// Indus Towers: write derived inputs into assumptions.json.
// (1) Payout: dividends of Rs14 / 15 / 16 a share leave in FY27E / FY28E / FY29E (the FY26 final paid in Aug-2026, then a
//     'steady and progressive' distribution); the engine needs them as % of each year's PAT. PAT does not depend on the
//     payout (other income is set directly), so one pass converges.
// (2) Multiples: INDUSTOWER.ctx.js derives the EV/EBITDA multiple (own one-year-forward EV/EBITDA median since Apr-2021 on
//     EBITDA before Vi provisions/write-backs, × the telecom set's EV/EBITDA move vs five-year medians; bull = the larger of
//     base and the own median; bear = 25th percentile × move; nearest half-turn) and the P/E cross-check multiple.
// Usage: node tools/authoring/INDUSTOWER.val.js (also run by INDUSTOWER.js); then node src/model.js INDUSTOWER.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'INDUSTOWER', 'research', 'assumptions.json');
const DPS = [14, 15, 16];

function syncPayout() {
  const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INDUSTOWER.json'), 'utf8')), F = M.forecast.F;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), before = JSON.stringify(as.payout);
  as.payout = F.pat.map((p, i) => Math.round(DPS[i] * F.shares / p * 1e4) / 100);
  const changed = JSON.stringify(as.payout) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`INDUSTOWER.val payout ${changed ? 'UPDATED (rebuild the model)' : 'unchanged'}: ${as.payout.join(' / ')}%`);
  return changed;
}

function syncVal() {
  const pc = syncPayout();
  delete require.cache[require.resolve('./INDUSTOWER.ctx')];
  const X = require('./INDUSTOWER.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, SET, shortName, evMove, pc1, k } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const M0 = as.valuation.blend.methods, ev = M0.find(m => m.key === 'ev'), pe = M0.find(m => m.key === 'pe');
  ev.multiple = { ...MULT };
  ev.why = `How the street values Indus (Nomura 7.5x FY28E EV/EBITDA; MOSL 6.4x Sep-28E pre-Ind AS). Own one-year-forward EV/EBITDA since Apr-2021 (EV incl. lease liabilities, less cash and investments; EBITDA before Vodafone Idea provisions and write-backs; no trough year): median ${n1(OWN.med)}x, × the telecom EV/EBITDA move vs five-year medians (${SET.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Indus itself and Vodafone Idea excluded) = ${n1(OWN.med * k)}x → ${MULT.base}x Sep-28E EBITDA, plus net cash incl. leases at Sep-28E (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on EPS before Vi provisions/write-backs: median ${n1(PEOWN.med)}x, × the telecom P/E move (${pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`INDUSTOWER.val: ${changed ? 'updated' : 'unchanged'}. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}${changed || pc ? ' — re-run node src/model.js INDUSTOWER, then node tools/authoring/INDUSTOWER.js' : ''}`);
  return { changed: changed || pc };
}

module.exports = { syncVal, syncPayout };
if (require.main === module) syncVal();
