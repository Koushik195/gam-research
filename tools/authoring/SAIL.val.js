// SAIL: write the derived EV/EBITDA and P/E multiples into assumptions.json. SAIL.ctx.js derives the EV/EBITDA multiple
// (own one-year-forward EV/EBITDA median since Apr-2021, trough years out, × the steel EV/EBITDA move vs five-year medians;
// bull = the larger of base and the own median; bear = 25th percentile × move; nearest half-turn) and the P/E cross-check
// multiple. The multiples do not change EPS or EBITDA, so one pass converges; the next `node src/model.js SAIL` carries them
// into the report and Excel.
// Usage: node tools/authoring/SAIL.val.js (also run by SAIL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'SAIL', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./SAIL.ctx')];
  const X = require('./SAIL.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, peTroughFy, evTroughFy, pc1 } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV incl. lease liabilities, less cash and investments at book; forward consolidated EBITDA; ${evTroughFy.join(', ')} left out as a trough): median ${n1(OWN.med)}x, × the steel move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; SAIL itself, Jindal Steel and Lloyds Metals excluded) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values SAIL (EV/EBITDA, 5.5-7.5x FY28E / Jun-28E). Consolidated EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E including lease liabilities. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on reported EPS (${peTroughFy.join(', ')} left out as trough years): median ${n1(PEOWN.med)}x, × the steel P/E move vs five-year medians (${pc1(SENSMV.pe)}; JSW Steel left out because its trailing EPS includes the BPSL gain): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`SAIL.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js SAIL, then node tools/authoring/SAIL.js.`); }
  else console.log(`SAIL.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
