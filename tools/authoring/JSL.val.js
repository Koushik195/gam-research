// JSL: write the derived EV/EBITDA and P/E multiples into assumptions.json. JSL.ctx.js derives the EV/EBITDA multiple
// (own one-year-forward EV/EBITDA median since Apr-2021, no trough years, × the steel EV/EBITDA move vs five-year medians;
// bull = the larger of base and the own median; bear = 25th percentile × move; nearest half-turn) and the P/E cross-check
// multiple. The multiples do not change EPS or EBITDA, so one pass converges; the next `node src/model.js JSL` carries them
// into the report and Excel.
// Usage: node tools/authoring/JSL.val.js (also run by JSL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JSL', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./JSL.ctx')];
  const X = require('./JSL.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, pc1, POST, POSTMULT } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV = post-merger shares × price + borrowings − cash − investments at book; forward consolidated EBITDA; no trough years): median ${n1(OWN.med)}x, × the steel move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Jindal Stainless itself, Jindal Steel and Lloyds Metals excluded) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move). Post-merger window since Apr-2023 (sensitivity): ${n1(POST.med)}x × same-window move ${pc1(SENSMV.post)} → ${POSTMULT}x.`;
  for (const p of as.valuation.parts.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Jindal Stainless (EV/EBITDA, 9-11x FY28E / Mar-28E). Consolidated EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 (FY22 EPS restated for the merger, ₹38.70; no trough years): median ${n1(PEOWN.med)}x, × the steel P/E move vs five-year medians (${pc1(SENSMV.pe)}: Tata Steel and SAIL; JSW Steel left out because its trailing EPS includes the BPSL gain): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`JSL.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js JSL, then node tools/authoring/JSL.js.`); }
  else console.log(`JSL.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
