// Mangalore Refinery & Petrochemicals: write the derived EV/EBITDA inputs into assumptions.json. MRPL.ctx.js derives the
// multiple (own one-year-forward core EV/EBITDA median since Apr-2021, trough years out, × the OMC/refiner EV/EBITDA move vs
// five-year medians; bull = no move; bear = 25th percentile × move; nearest half-turn) and the P/E cross-check. The
// multiples do not change EPS or EBITDA, so one pass converges; the next `node src/model.js MRPL` carries them into the
// report and the Excel model. Usage: node tools/authoring/MRPL.val.js (also run by MRPL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'MRPL', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./MRPL.ctx')];
  const X = require('./MRPL.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, peTroughFy, evTroughFy, TAX1 } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const why = `Own one-year-forward core EV/EBITDA since Apr-2021 (EV less investments at book; forward consolidated EBITDA; ${evTroughFy.join(', ')} left out as a trough): median ${n1(OWN.med)}x, × the OMC/refiner move vs five-year medians (${USED.map(s => `${shortName(s)} ${X.pc1(evMove[s])}`).join(', ')}; median ${X.pc1(sectorMv)}; HPCL excluded as distorted, MRPL itself not in the set) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = no move; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  const ref = P.find(p => p.seg === 'ref'); ref.multiple = { ...MULT }; ref.note = why;
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values MRPL (PL 6.0x FY28E, HDFC Securities 5.0x FY28E, Elara 6.7x one-year-forward EV/EBITDA, each less net debt). Sep-28E EBITDA × ${MULT.base}x, less net debt at Sep-27E. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on EPS before FY26's ₹${Math.round(TAX1)} cr deferred-tax one-off (${peTroughFy.join(', ')} left out as a trough): median ${n1(PEOWN.med)}x, × the OMC/refiner P/E move vs five-year medians (${X.pc1(SENSMV.pe)}, a re-rating because peers' trailing earnings fell): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile ${n1(PEOWN.p25)}x × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`MRPL.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js MRPL, then node tools/authoring/MRPL.js.`); }
  else console.log(`MRPL.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
