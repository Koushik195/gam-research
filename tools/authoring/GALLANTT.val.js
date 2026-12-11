// GALLANTT: write the derived EV/EBITDA and P/E multiples into assumptions.json. GALLANTT.ctx.js derives the EV/EBITDA
// multiple (own one-year-forward EV/EBITDA median from 1-Apr-2021, no trough years, × the steel set's EV/EBITDA move vs
// five-year medians; bull = the larger of base and the own median; bear = 25th percentile × move; nearest half-turn) and
// the P/E cross-check multiple. Run twice if the multiples change (they do not move EBITDA or EPS).
// Usage: node tools/authoring/GALLANTT.val.js (also run by GALLANTT.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'GALLANTT', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./GALLANTT.ctx')];
  const X = require('./GALLANTT.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, pc1, peTroughFy, POST, POSTMULT } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const why = `Own one-year-forward EV/EBITDA from 1-Apr-2021, ${OWN.n} weekly closes: EV = 24.13 cr shares × price + borrowings − cash − investments (and ICDs from the Mar-26 book) at the latest published book; forward operating EBITDA (Screener; merged FY21 from AR FY22; our FY27-28E for recent dates); no trough years. Median ${n1(OWN.med)}x × the steel set's move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Jindal Steel and Lloyds Metals excluded as distorted) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move). Regime break flagged: since 1-Jan-2024 the median is ${n1(POST.med)}x (× same-window move ${pc1(SENSMV.brk)} → ${POSTMULT}x), a sensitivity row only.`;
  const part = as.valuation.parts.find(p => p.seg === 'steel');
  part.multiple = { ...MULT }; part.note = why;
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Indian steel (EV/EBITDA on FY28E: JSW Steel and Shyam Metalics brokers 6.5-10x); Gallantt itself has no dated broker coverage. Operating EBITDA on Sep-28E × ${MULT.base}x plus net cash at Sep-27E (ICDs at book). ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E from 1-Apr-2021 (FY22 EPS on the post-merger 24.13 cr shares), ${peTroughFy.length ? `trough years left out (${peTroughFy.join(', ')})` : 'no trough years'}: median ${n1(PEOWN.med)}x, × the same set's P/E move vs five-year medians (${pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bull = the larger of that and the own median; bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`GALLANTT.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js GALLANTT, then node tools/authoring/GALLANTT.js.`); }
  else console.log(`GALLANTT.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
