// SARDAEN: write the derived EV/EBITDA and P/E multiples into assumptions.json. SARDAEN.ctx.js derives the EV/EBITDA
// multiple (own one-year-forward EV/EBITDA median since Apr-2021, no trough years, × the steel-plus-power EV/EBITDA move
// vs five-year medians; bull = the larger of base and the own median; bear = 25th percentile × move; nearest half-turn)
// and the P/E cross-check multiple. Run twice if the multiples change (they do not move EBITDA or EPS).
// Usage: node tools/authoring/SARDAEN.val.js (also run by SARDAEN.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'SARDAEN', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./SARDAEN.ctx')];
  const X = require('./SARDAEN.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, n1, USED, shortName, evMove, pc1, POST, POSTMULT } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV = 35.24 cr shares × price + borrowings − cash − investments at book; forward consolidated EBITDA, Screener basis; no trough years): median ${n1(OWN.med)}x, × the steel-plus-power move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Jindal Steel and Lloyds Metals excluded as distorted) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move). Regime break (SKS Power, Aug-2024): the window since Sep-2024 gives ${n1(POST.med)}x × same-window move ${pc1(SENSMV.post)} → ${POSTMULT}x (sensitivity only).`;
  for (const p of as.valuation.parts.filter(p => p.seg || p.unalloc)) { p.multiple = { ...MULT }; if (p.seg) p.note = why; }
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the one verifiable broker note values Sarda (HDFC Securities: 11x FY28E EV/EBITDA, consolidated). Consolidated EBITDA on Sep-28E × ${MULT.base}x, plus net cash at Sep-27E, less minorities. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 (no trough years): median ${n1(PEOWN.med)}x, × the same set's P/E move vs five-year medians (${pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`SARDAEN.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js SARDAEN, then node tools/authoring/SARDAEN.js.`); }
  else console.log(`SARDAEN.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
