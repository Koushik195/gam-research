// Adani Green Energy: write the derived valuation inputs into assumptions.json. ADANIGREEN.ctx.js derives the EV/EBITDA
// multiple (own one-year-forward EV/EBITDA median since 1-Apr-2021 × the ten Power peers' five-year EV/EBITDA move;
// bull/bear = 75th/25th percentile × move; nearest half-turn) and the P/E cross-check multiple (the ten peers' median P/E
// at the 30-Sep-2026 close; bull/bear 75th/25th percentile). Multiples do not change EBITDA or EPS, so one pass
// converges; the next `node src/model.js ADANIGREEN` carries them in.
// Usage: node tools/authoring/ADANIGREEN.val.js (also run by ADANIGREEN.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ADANIGREEN', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./ADANIGREEN.ctx')];
  const X = require('./ADANIGREEN.ctx');
  const { MULT, OWN, OWNW, sectorMv, PEMULT, peV, SENSMV, n1, SET, shortName, EVMV, pc1, pc2, NCI, PERP26 } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const peers = SET.map(s => `${shortName(s)} ${pc1(EVMV[s].mv)}`).join(', ');
  const why = `Own one-year-forward EV/EBITDA since 1-Apr-2021 (no trough or turnaround: EBITDA rose every year; EV incl. perpetual securities, minorities and outstanding warrants, less cash and investments; forward Screener operating EBITDA): median ${n1(OWN.med)}x (${OWN.n} weekly closes), × the ten Power peers' five-year EV/EBITDA move (${peers}; median ${pc2(sectorMv)}) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = 75th percentile ${n1(OWN.p75)}x × move; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move). Regime break flagged (house practice: base on the rule, post-break windows as sensitivities): since Feb-2023, after the short-seller report, the median is ${n1(OWNW.hb.med)}x (× same-window move ${pc2(SENSMV.hb)}); in the last 12 months ${n1(OWNW.ltm.med)}x.`;
  const op = P.find(p => p.seg === 're');
  op.multiple = { ...MULT }; op.note = why;
  P.find(p => /minorities/.test(p.name)).adj = { base: -NCI, bull: -NCI, bear: -NCI };
  P.find(p => /perpetual/.test(p.name)).adj = { base: -PERP26, bull: -PERP26, bear: -PERP26 };
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Adani Green (EV/EBITDA: Jefferies 20x and JM 18x Sep-28E EBITDA; Emkay EV/EBITDA; Bernstein DCF). Screener operating EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E, minorities at Mar-26 book (₹${NCI.toLocaleString('en-IN')} cr) and the promoter-held perpetual securities (₹${PERP26} cr). ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `AGEL's own P/E history is not meaningful (forward P/E 43-263x since Apr-2021; the Power set excludes it as distorted, P/E up to 1,074x), so the relative cross-check is P/E at the ten Power peers' median P/E at the 30-Sep-2026 close (${peV.map(n1).sort((a, b) => a - b).join(', ')}): ${PEMULT.base}x Sep-28E EPS (bull ${PEMULT.bull}x = 75th percentile; bear ${PEMULT.bear}x = 25th percentile). It shows what AGEL's equity earnings are worth at a utility multiple.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`ADANIGREEN.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js ADANIGREEN, then node tools/authoring/ADANIGREEN.js.`); }
  else console.log(`ADANIGREEN.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
