// Jaiprakash Power Ventures: write the derived valuation inputs into assumptions.json. JPPOWER.mult.js derives the
// EV/EBITDA multiple (own one-year-forward EV/EBITDA median from 1-Apr-2024, the turnaround window, × the ten Power names'
// EV/EBITDA move over the same window; bull/bear = 75th/25th percentile × move; nearest half-turn) and the P/E
// cross-check multiple (same window, EPS before exceptional items, trough years FY23/FY26 left out, same-window P/E move).
// Multiples do not change EBITDA or EPS, so one pass converges; the next `node src/model.js JPPOWER` carries them in.
// Usage: node tools/authoring/JPPOWER.val.js (also run by JPPOWER.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JPPOWER', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./JPPOWER.mult')];
  const X = require('./JPPOWER.mult');
  const { MULT, OWN, FAC, PEMULT, PEOWN, EVMV, SET, peTroughs, k } = X;
  const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
  const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const peers = SET.map(s => `${s} ${pc1(EVMV[s].mv)}`).join(', ');
  const why = `Own one-year-forward EV/EBITDA from 1-Apr-2024 (turnaround rule: EPS near zero in FY22-FY23, ₹2.05 before exceptional items in FY24, the first full year at the new level; EV = market value of 685.35 cr shares + borrowings + the ₹3,806 cr CCCPs − cash − investments at the latest published March balance sheet; forward operating EBITDA before other income): median ${n1(OWN.med)}x (${OWN.n} weekly closes), × the ten Power names' EV/EBITDA move over the same window (${peers}; median ${pc1(FAC.ev)}) = ${n1(OWN.med * k)}x → ${MULT.base}x (bull ${MULT.bull}x = 75th percentile ${n1(OWN.p75)}x × move; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  const P = as.valuation.parts;
  const op = P.find(p => p.seg === 'power');
  op.multiple = { ...MULT }; op.note = why;
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `No broker has covered the stock since 2015, so the method is the house method for private thermal producers (Adani Power, Nava): operating EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E, the ₹3,806 cr CCCPs (a fixed-rupee claim) and the ₹511 cr NARCL settlement. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E from 1-Apr-2024 on EPS before exceptional items (685.35 cr shares; trough forward years ${peTroughs.join(' and ')} left out): median ${n1(PEOWN.med)}x, × the ten names' P/E move over the same window (${pc1(FAC.pe)}): ${PEMULT.base}x Sep-28E EPS (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x).`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`JPPOWER.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js JPPOWER, then node tools/authoring/JPPOWER.js.`); }
  else console.log(`JPPOWER.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
