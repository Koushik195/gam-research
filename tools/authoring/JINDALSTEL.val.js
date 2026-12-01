// Jindal Steel: write the derived valuation inputs into assumptions.json. JINDALSTEL.ctx.js derives the EV/EBITDA
// multiple (own one-year-forward EV/EBITDA median since Apr-2021, no trough years, × the steel EV/EBITDA move vs
// five-year medians; bull = the larger of base and the own median; bear = 25th percentile × move; nearest half-turn)
// and the P/E cross-check multiple (same construction on EPS before exceptional items). The multiples do not change
// EPS or EBITDA, so one pass converges; the next `node src/model.js JINDALSTEL` carries them into the report and Excel.
// Usage: node tools/authoring/JINDALSTEL.val.js (also run by JINDALSTEL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JINDALSTEL', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./JINDALSTEL.ctx')];
  const X = require('./JINDALSTEL.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, peTroughFy, pc1 } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV less cash and investments at book; forward consolidated EBITDA; no trough years): median ${n1(OWN.med)}x, × the steel move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Lloyds Metals excluded as distorted, Jindal Steel itself out) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of P.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Indian steel (EV/EBITDA on FY28E). Consolidated EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E and minorities at book. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on EPS before exceptional items (Screener 'profit for PE'${peTroughFy.length ? `; ${peTroughFy.join(', ')} left out as trough years` : '; no trough years'}): median ${n1(PEOWN.med)}x, × the steel P/E move vs five-year medians (${pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`JINDALSTEL.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js JINDALSTEL, then node tools/authoring/JINDALSTEL.js.`); }
  else console.log(`JINDALSTEL.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
