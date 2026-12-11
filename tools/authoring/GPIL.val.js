// GPIL: write the derived EV/EBITDA and P/E multiples into assumptions.json. GPIL.ctx.js derives the EV/EBITDA multiple
// (own one-year-forward EV/EBITDA median since Apr-2021, no trough years, × the steel set's EV/EBITDA move vs five-year
// medians; bull = the larger of base and the own median; bear = 25th percentile × move; nearest half-turn) and the P/E
// cross-check multiple. Run twice if the multiples change (they do not move EBITDA or EPS).
// Usage: node tools/authoring/GPIL.val.js (also run by GPIL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'GPIL', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./GPIL.ctx')];
  const X = require('./GPIL.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, pc1 } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (${OWN.n} weekly closes; EV = issued shares × price + borrowings − cash − investments at the latest published book, buyback cash netted; forward consolidated operating EBITDA, Screener basis, our FY27-28E for recent dates; no trough years): median ${n1(OWN.med)}x, × the steel set's move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Jindal Steel and Lloyds Metals excluded as distorted) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of as.valuation.parts.filter(p => p.seg)) { p.multiple = { ...MULT }; p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How both brokers with a dated target value GPIL (EV/EBITDA: MNCL 8x Jun-28E, Aug-2026; YES Securities 7x FY28E, Dec-2025). Consolidated EBITDA on Sep-28E × ${MULT.base}x (one multiple on core, BESS and CRM), plus net cash at Sep-27E, less minorities at book. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on Screener EPS (no trough years): median ${n1(PEOWN.med)}x, × the same set's P/E move vs five-year medians (${pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`GPIL.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js GPIL, then node tools/authoring/GPIL.js.`); }
  else console.log(`GPIL.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
