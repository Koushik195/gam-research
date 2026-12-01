// Chennai Petroleum: write the derived SOTP inputs into assumptions.json. CHENNPETRO.ctx.js derives the EV/EBITDA multiple
// (own one-year-forward core EV/EBITDA median since Apr-2021, FY25 left out as a trough, × the OMC/refiner EV/EBITDA move vs
// five-year medians; bull = no move; bear = 25th percentile × move; nearest half-turn), the P/E cross-check multiple and the
// CBRPL bear write-down. Multiples do not change EPS or EBITDA, so one pass converges; the next `node src/model.js
// CHENNPETRO` carries them into the report and the Excel model. Usage: node tools/authoring/CHENNPETRO.val.js (also run by
// CHENNPETRO.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CHENNPETRO', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./CHENNPETRO.ctx')];
  const X = require('./CHENNPETRO.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n0, n1, USED, shortName, evMove, peTroughFy, evTroughFy, HFT } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts, r0 = v => Math.round(v);
  const why = `Own one-year-forward core EV/EBITDA since Apr-2021 (EV less cash, investments and CBRPL project assets; forward EBITDA; ${evTroughFy.join(', ')} left out as a trough): median ${n1(OWN.med)}x, × the OMC/refiner move vs five-year medians (${USED.map(s => `${shortName(s)} ${X.pc1(evMove[s])}`).join(', ')}; median ${X.pc1(sectorMv)}; HPCL excluded as distorted) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = no move; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const cb = P.find(p => /^CBRPL/.test(p.name));
  cb.adj = { base: 0, bull: 0, bear: r0(-(HFT - 334.54)) };
  cb.metricLabel = `Bear: CBRPL project assets written down from book ₹${n0(HFT)} cr to the ₹334.54 cr paid for ~663 acres of land`;
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values CPCL (Elara one-year-forward EV/EBITDA, 6.0x in its Oct-2025 note; YES Securities P/BV, 'implied 5.5x EV/EBITDA'). Refining EBITDA on Sep-28E × ${MULT.base}x plus net cash at Sep-27E (CBRPL project assets at book inside it). ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 (${peTroughFy.join(', ')} left out as a trough): median ${n1(PEOWN.med)}x, × the OMC/refiner P/E move vs five-year medians (${X.pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile ${n1(PEOWN.p25)}x × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`CHENNPETRO.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}, CBRPL bear ${cb.adj.bear}. Re-run node src/model.js CHENNPETRO, then node tools/authoring/CHENNPETRO.js.`); }
  else console.log(`CHENNPETRO.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
