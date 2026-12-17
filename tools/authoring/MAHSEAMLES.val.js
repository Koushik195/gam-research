// Maharashtra Seamless: write the derived multiples into assumptions.json. MAHSEAMLES.ctx.js derives the EV/EBITDA multiple
// (own one-year-forward EV/EBITDA median since Apr-2021 x the five-year EV/EBITDA move of the six steel-pipe peers, nearest
// half-turn; bull = the higher of base and the own median, bear = 25th percentile x the move) and the P/E cross-check multiple
// (house forwardMedian x the peers' P/E move). The own forward multiples use our FY27-29E EBITDA/EPS, which do not depend on
// the multiples, so one pass converges; the next `node src/model.js MAHSEAMLES` carries them into the report.
// Usage: node tools/authoring/MAHSEAMLES.val.js (also run by MAHSEAMLES.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'MAHSEAMLES', 'research', 'assumptions.json');

function syncMultiples() {
  for (const m of ['./MAHSEAMLES.ctx', './MAHSEAMLES.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./MAHSEAMLES.ctx');
  const { n1, pc1, EVS, FM, PES, evSector, peSector, evMULT, peMULT, USED, ev5, dr5, shortName, kEv, kPe } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const part = as.valuation.parts[0], pe = as.valuation.blend.methods.find(m => m.key === 'pe'), prim = as.valuation.blend.methods.find(m => m.key === 'sotp');
  const same = (a, c) => ['base', 'bull', 'bear'].every(k => a?.[k] === c[k]);
  const changed = !same(part.multiple, evMULT) || !same(pe.multiple, peMULT);
  const evList = USED.map(s => `${shortName(s)} ${pc1(ev5[s])}`).join(', '), peList = USED.map(s => `${shortName(s)} ${pc1(dr5[s])}`).join(', ');
  const note = `Own one-year-forward EV/EBITDA since Apr-2021 (EV = price x 13.39 cr shares less Screener cash and investments net of borrowings at the last published year-end; forward Screener operating EBITDA, our FY27-29E for recent dates; no trough year under the rule): median ${n1(EVS.med)}x, x the steel-pipe peers' EV/EBITDA move vs five-year medians (${evList}; median ${pc1(evSector)}; Maharashtra Seamless itself and Jindal Saw, trough-distorted, excluded) = ${n1(EVS.med * kEv)}x -> ${evMULT.base}x (bull ${evMULT.bull}x; bear ${evMULT.bear}x = 25th percentile ${n1(EVS.p25)}x x move).`;
  part.note = note;
  prim.why = `No broker note dated up to 30-Sep-2026 discloses a method (coverage has lapsed), so the method is ours: operations on EV/EBITDA plus the treasury at book. Reasons: the last disclosed street method was an SOTP (ICICI Securities, 2016); brokers value the closest covered peer, Jindal Saw, on EV/EBITDA; and net treasury is ~39% of market value with mark-to-market income, which a P/E would capitalise. ${note}`;
  pe.why = `Cross-check (the method the pipes peer set's lead report, Welspun Corp, uses): house forwardMedian (one-year-forward P/E since Apr-2021 on reported EPS; no trough year): ${n1(FM.median)}x, x the peers' P/E move vs five-year medians (${peList}; median ${pc1(peSector)}) = ${n1(FM.median * kPe)}x -> ${peMULT.base}x Sep-28E EPS. Bear = 25th percentile ${n1(PES.p25)}x x move. A P/E values each rupee of treasury at well under a rupee, so it reads low.`;
  if (changed) { part.multiple = { ...evMULT }; pe.multiple = { ...peMULT }; }
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`MAHSEAMLES.val: ${changed ? 'updated' : 'unchanged'}. EV/EBITDA ${JSON.stringify(evMULT)}, P/E ${JSON.stringify(peMULT)}${changed ? '. Re-run node src/model.js MAHSEAMLES, then node tools/authoring/MAHSEAMLES.js.' : ''}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
