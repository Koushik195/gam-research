// SHYAMMETL: write the derived EV/EBITDA and P/E multiples into assumptions.json. SHYAMMETL.ctx.js derives the EV/EBITDA
// multiple (own one-year-forward EV/EBITDA median from 1-Oct-2021 (IPO months skipped), no trough years, × the steel set's
// EV/EBITDA move vs five-year medians; bull = the larger of base and the own median; bear = 25th percentile × move;
// nearest half-turn) and the P/E cross-check multiple. Run twice if the multiples change (they do not move EBITDA or EPS).
// Usage: node tools/authoring/SHYAMMETL.val.js (also run by SHYAMMETL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'SHYAMMETL', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./SHYAMMETL.ctx')];
  const X = require('./SHYAMMETL.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, pc1, peTroughFy } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const why = `Own one-year-forward EV/EBITDA from 1-Oct-2021 (listed Jun-2021; IPO months skipped), ${OWN.n} weekly closes: EV = shares (25.51 cr, 27.91 cr after the Jan-2024 QIP) × price + borrowings − cash − investments + minorities at the latest published book; forward consolidated operating EBITDA (Screener; our FY27-28E for recent dates); no trough years. Median ${n1(OWN.med)}x × the steel set's move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Jindal Steel and Lloyds Metals excluded as distorted) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of as.valuation.parts.filter(p => p.seg || p.unalloc)) { p.multiple = { ...MULT }; if (p.seg) p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the brokers that disclose a method value Shyam (EV/EBITDA: JM Financial 7.5x FY28E, ICICI Securities 7.0x FY28E, Nuvama 6.5x FY27E, Jefferies ~10x FY27E). Consolidated EBITDA on Sep-28E × ${MULT.base}x (one multiple on all six product lines), plus net cash at Sep-27E, less minorities at book. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E from 1-Oct-2021, trough years left out (${peTroughFy.join(', ')}: forward EPS below half the best of the previous three): median ${n1(PEOWN.med)}x, × the same set's P/E move vs five-year medians (${pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`SHYAMMETL.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js SHYAMMETL, then node tools/authoring/SHYAMMETL.js.`); }
  else console.log(`SHYAMMETL.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
