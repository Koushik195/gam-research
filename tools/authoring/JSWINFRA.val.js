// JSW Infrastructure: write derived inputs into assumptions.json.
// (1) FY27E payout = the FY26 dividend (Rs0.90 a share on 233.0 cr post-QIP shares, ~Rs210 cr, paid in FY27) as a share of
//     our FY27E profit, so that the cash leaves in FY27. A second pass converges.
// (2) Multiples: JSWINFRA.ctx.js derives the EV/EBITDA multiple (own one-year-forward EV/EBITDA median from 1-Jun-2024,
//     QIP-neutral, no trough year, x the infrastructure-asset set's EV/EBITDA move over the same window; bull = the larger of
//     base and the own median; bear = 25th percentile x move; nearest half-turn) and the P/E cross-check multiple.
// Usage: node tools/authoring/JSWINFRA.val.js (also run by JSWINFRA.js). Rebuild the model after a change.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JSWINFRA', 'research', 'assumptions.json');
const MODEL = path.join(__dirname, '..', '..', 'data', 'models', 'JSWINFRA.json');
const r2 = v => Math.round(v * 100) / 100;
const DIV_FY26 = 0.90 * 233.0; // Rs crore

function syncPayout() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const F = JSON.parse(fs.readFileSync(MODEL, 'utf8')).forecast.F;
  const want = r2(DIV_FY26 / F.pat[0] * 100);
  if (Math.abs(as.payout[0] - want) < 0.02) return false;
  as.payout[0] = want;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`JSWINFRA.val payout FY27E set to ${want}% (Rs${Math.round(DIV_FY26)} cr on FY27E profit Rs${Math.round(F.pat[0])} cr): rebuild the model`);
  return true;
}

function syncVal() {
  if (syncPayout()) return { changed: true };
  delete require.cache[require.resolve('./JSWINFRA.ctx')];
  delete require.cache[require.resolve('./JSWINFRA.ctx2')];
  const X = require('./JSWINFRA.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, n0, USED, shortName, evMove, evTroughFy, pc2, NCI, QIP_CASH } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const tr = evTroughFy.length ? `${evTroughFy.join(', ')} left out as a trough` : 'no trough year under the rule';
  const why = `Own one-year-forward EV/EBITDA from 1-Jun-2024 (IPO months skipped; EV incl. leases and minorities, less cash and investments at the latest March balance sheet; QIP shares and cash in from 26-Jun-2026; ${tr}): median ${n1(OWN.med)}x, x the infrastructure-asset set's EV/EBITDA move over the same window (${USED.map(s => `${shortName(s)} ${n1(evMove[s])}%`).join(', ')}; median ${pc2(sectorMv)}; set from ADANIPORTS.ctx.js, all 13 names as JSW Infrastructure is outside it) = ${n1(OWN.med * (1 + sectorMv / 100))}x -> ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x x move).`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = 'One consolidated multiple on both segments (the street applies one multiple). ' + why; }
  const mi = P.find(p => /minorities/.test(p.name)); mi.adj = { base: -NCI, bull: -NCI, bear: -NCI };
  const qp = P.find(p => /QIP/.test(p.name)); qp.adj = { base: QIP_CASH, bull: QIP_CASH, bear: QIP_CASH };
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values JSW Infrastructure (EV/EBITDA on FY28E or one-year-forward EBITDA; four of the five notes that disclose a method). Consolidated EBITDA on Sep-28E x ${MULT.base}x, less net debt at Sep-27E, plus the Rs${n0(QIP_CASH)} cr QIP cash, less minorities at book (Rs${n0(NCI)} cr). ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E from 1-Jun-2024 (market value / next full year's profit to owners, QIP-neutral): median ${n1(PEOWN.med)}x, x the set's P/E move over the same window (${pc2(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile x move.`;
  M0.find(m => m.key === 'dcf').why = 'FCFF FY28-37E discounted at ~12.2% (beta 0.95), terminal growth 6%. Cross-check only: the engine nets the Mar-26 balance sheet, so the Rs6,555 cr QIP cash (~Rs28 a share) is not in the DCF value, and capex fades to a share of sales.';
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`JSWINFRA.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js JSWINFRA, then node tools/authoring/JSWINFRA.js.`); }
  else console.log(`JSWINFRA.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal, syncPayout };
if (require.main === module) syncVal();
