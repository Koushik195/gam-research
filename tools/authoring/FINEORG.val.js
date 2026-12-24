// Fine Organic: write the derived multiples into assumptions.json.
// FINEORG.ctx.js derives the P/E multiple (own one-year-forward P/E median since Apr-2021 x the five-year move of the
// specialty-chemicals peer set, nearest half-turn; bull = the higher of base and the own median; bear = 25th percentile x the
// move) and the EV/EBITDA cross-check multiple. Rerun after model builds (one pass converges unless EPS moves).
// Usage: node tools/authoring/FINEORG.val.js   (also run by FINEORG.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'FINEORG', 'research', 'assumptions.json');

function syncMultiples() {
  for (const m of ['./FINEORG.ctx', './FINEORG.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./FINEORG.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const peWhy = `How the street values Fine Organic: all three post-Q1FY27 notes use P/E on FY28E EPS (Prabhudas Lilladher 35x, Anand Rathi 35x, Motilal Oswal 28x). Multiple derived in tools/authoring/FINEORG.ctx.js: own one-year-forward P/E median since Apr-2021 (house forwardMedian, ${X.OWN.n} points; no trough years) ${X.n1(X.OWN.med)}x x the five-year P/E move of the specialty-chemicals peer set (SRF, Navin Fluorine, PI Industries, Deepak Nitrite, Vinati Organics, Clean Science; Aarti, Gujarat Fluorochemicals and Atul excluded as trough-distorted, as in the JUBLINGREA report) ${X.pc1(X.sector)} = ${X.n1(X.OWN.med * X.k)}x, nearest half-turn. Bull = the higher of the base and the own median; bear = 25th percentile (${X.n1(X.OWN.p25)}x) x the move. Written by FINEORG.val.js.`;
  const evWhy = `Cross-check: own one-year-forward EV/EBITDA median since Apr-2021 (${X.n1(X.EVS.med)}x; EV at each sampled close with the last reported net cash) x the same peers' five-year EV/EBITDA move (${X.pc1(X.sectorEv)}), nearest half-turn, on Sep-28E EBITDA plus net cash. Bull = higher of base and own median; bear = 25th percentile x the move.`;
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT) || pe.why !== peWhy || ev.why !== evWhy;
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT }; pe.why = peWhy; ev.why = evWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`FINEORG.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js FINEORG, then node tools/authoring/FINEORG.js.`);
  } else console.log(`FINEORG.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
