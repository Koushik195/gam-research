// NMDC Steel: write the derived EV/EBITDA multiple and the peers' house multiple into assumptions.json. NSLNISP.ctx.js
// derives the primary multiple (own one-year-forward EV/EBITDA median since 1-Apr-2024, loss years out, on adjusted EV ×
// the steel peers' move against their medians over the same window; bull = own median; bear = 25th percentile × move;
// nearest half-turn) and the cross-check multiple (median of the multiples our house rule gives the six steel names).
// The own multiple uses our FY27E/FY28E EBITDA for recent dates, which the multiples do not change, so one pass converges;
// the next `node src/model.js NSLNISP` carries them into the report and Excel.
// Usage: node tools/authoring/NSLNISP.val.js (also run by NSLNISP.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NSLNISP', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./NSLNISP.ctx')];
  const X = require('./NSLNISP.ctx');
  const { MULT, OWN, sectorMv, PEERMULT, HOUSE, n1, USED, shortName, evMove, evTroughFy, pc1 } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const why = `Own one-year-forward EV/EBITDA since 1-Apr-2024 (EV = market value + bank debt − cash + dues to NMDC − deferred tax asset; forward ${evTroughFy.join(' and ')} were loss years and are left out): median ${n1(OWN.med)}x, × the steel peers' move against their medians over the same window (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Jindal Steel and Lloyds Metals excluded) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = own median; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of as.valuation.parts.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values steel (EV/EBITDA on FY28E); no broker covers NMDC Steel. EBITDA on Sep-28E × ${MULT.base}x, less adjusted net debt at Sep-27E (dues to NMDC counted as debt, deferred tax asset as a cash-like asset). ${why}`;
  const pe = M0.find(m => m.key === 'peer');
  pe.multiple = { ...PEERMULT };
  pe.why = `Relative cross-check: NMDC Steel at the multiples our house rule gives the listed steel names (${Object.entries(HOUSE).map(([s, x]) => `${shortName(s)} ${x}x`).join(', ')}): median ${PEERMULT.base}x Sep-28E EBITDA (bull ${PEERMULT.bull}x, the highest; bear ${PEERMULT.bear}x, SAIL's, the other state-owned steelmaker), less adjusted net debt. P/E is not usable: losses to FY25 and EPS of ₹0.2 in FY26.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`NSLNISP.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, peers ${JSON.stringify(PEERMULT)}. Re-run node src/model.js NSLNISP, then node tools/authoring/NSLNISP.js.`); }
  else console.log(`NSLNISP.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, peers ${JSON.stringify(PEERMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
