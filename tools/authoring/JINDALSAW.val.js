// Jindal Saw: write the derived multiples into assumptions.json. JINDALSAW.ctx.js derives the EV/EBITDA multiple (own one-year-
// forward EV/EBITDA median since Apr-2021 x the five-year EV/EBITDA move of the seven steel-pipe peers, nearest half-turn; bull =
// the higher of base and the own median, bear = 25th percentile x the move) and the P/E cross-check multiple (house
// forwardMedian x the peers' P/E move). The own forward multiples use our FY27-29E EBITDA/EPS, which do not depend on the
// multiples, so one pass converges; the next `node src/model.js JINDALSAW` carries them into the report.
// Usage: node tools/authoring/JINDALSAW.val.js (also run by JINDALSAW.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JINDALSAW', 'research', 'assumptions.json');

function syncMultiples() {
  for (const m of ['./JINDALSAW.ctx', './JINDALSAW.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./JINDALSAW.ctx');
  const { n1, pc1, EVS, FM, PES, evSector, peSector, evMULT, peMULT, USED, ev5, dr5, shortName, kEv, kPe } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const part = as.valuation.parts[0], pe = as.valuation.blend.methods.find(m => m.key === 'pe'), prim = as.valuation.blend.methods.find(m => m.key === 'sotp');
  const same = (a, c) => ['base', 'bull', 'bear'].every(k => a?.[k] === c[k]);
  const changed = !same(part.multiple, evMULT) || !same(pe.multiple, peMULT);
  const evList = USED.map(s => `${shortName(s)} ${pc1(ev5[s])}`).join(', '), peList = USED.map(s => `${shortName(s)} ${pc1(dr5[s])}`).join(', ');
  const note = `Own one-year-forward EV/EBITDA since Apr-2021 (EV = price x 63.95 cr shares + Screener borrowings less cash and investments at the last published year-end; forward Screener operating EBITDA, our FY27-29E for recent dates; no trough year under the rule): median ${n1(EVS.med)}x, x the steel-pipe peers' EV/EBITDA move vs five-year medians (${evList}; median ${pc1(evSector)}; Jindal Saw itself excluded) = ${n1(EVS.med * kEv)}x -> ${evMULT.base}x (bull ${evMULT.bull}x; bear ${evMULT.bear}x = 25th percentile ${n1(EVS.p25)}x x move).`;
  part.note = note;
  part.metricLabel = 'Sep-28E operating EBITDA (½ FY28E + ½ FY29E) × EV/EBITDA';
  prim.why = `How the street values Jindal Saw: Elara 6.5x FY28E EV/EBITDA (28-Apr-2026); Sushil Finance 3.5x EV/EBITDA with 8x P/E (Dec-2025); Arihant uses a DCF. Consolidated operating EBITDA on Sep-28E x ${evMULT.base}x, less net debt at Sep-27E (all Screener borrowings incl. leases) and positive minorities at book. ${note}`;
  pe.why = `Cross-check: house forwardMedian (one-year-forward P/E since Apr-2021 on reported EPS to owners; FY27 dates left out as a trough): ${n1(FM.median)}x, x the peers' P/E move vs five-year medians (${peList}; median ${pc1(peSector)}) = ${n1(FM.median * kPe)}x -> ${peMULT.base}x Sep-28E EPS. Bear = 25th percentile ${n1(PES.p25)}x x move.`;
  if (changed) { part.multiple = { ...evMULT }; pe.multiple = { ...peMULT }; }
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`JINDALSAW.val: ${changed ? 'updated' : 'unchanged'}. EV/EBITDA ${JSON.stringify(evMULT)}, P/E ${JSON.stringify(peMULT)}${changed ? '. Re-run node src/model.js JINDALSAW, then node tools/authoring/JINDALSAW.js.' : ''}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
