// NTPC Green Energy: write the derived valuation inputs into assumptions.json. NTPCGREEN.ctx.js derives the EV/EBITDA
// multiple (own one-year-forward EV/EBITDA median since 1-Jan-2025 × the ten Power names' EV/EBITDA move over the same
// window; bull/bear = 75th/25th percentile × move; nearest half-turn) and the P/E cross-check multiple (own forward P/E
// median since 1-Jan-2025 × the same-window P/E move). Multiples do not change EBITDA or EPS, so one pass converges;
// the next `node src/model.js NTPCGREEN` carries them in.
// Usage: node tools/authoring/NTPCGREEN.val.js (also run by NTPCGREEN.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NTPCGREEN', 'research', 'assumptions.json');

function syncVal() {
  for (const f of ['./NTPCGREEN.ctx', './NTPCGREEN.ctx2']) delete require.cache[require.resolve(f)];
  const X = require('./NTPCGREEN.ctx');
  const { MULT, OWN, OWNW, sectorMv, peMv, PEMULT, PEOWN, SENSMV, n1, SET, shortName, EVMV, pc1, pc2, NCI, CC } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const peers = SET.map(s => `${shortName(s)} ${pc1(EVMV[s].mv)}`).join(', ');
  const why = `Own one-year-forward EV/EBITDA since 1-Jan-2025 (listed 27-Nov-2024, IPO months skipped; no trough or turnaround; EV = market value + borrowings incl. leases + minorities + capital creditors − cash − JV equity; forward Screener operating EBITDA, FY26 actual then our FY27E/FY28E): median ${n1(OWN.med)}x (${OWN.n} weekly closes), × the ten Power names' EV/EBITDA move over the same window (${peers}; median ${pc2(sectorMv)}) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = 75th percentile ${n1(OWN.p75)}x × move; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move). De-rating flagged: the multiple has fallen every quarter since listing; since Oct-2025 the median is ${n1(OWNW.ltm.med)}x and since Jun-2026 (FY28 forward) ${n1(OWNW.f28.med)}x (sensitivity rows). Five-year outside-the-set factor (${pc2(SENSMV.ev5)}) and the renewables pair (${pc2(SENSMV.ren)}) are sensitivities.`;
  const op = P.find(p => p.seg === 're');
  op.multiple = { ...MULT }; op.note = why;
  P.find(p => /minorities/.test(p.name)).adj = { base: -NCI, bull: -NCI, bear: -NCI };
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values NTPC Green (EV/EBITDA: HDFC Securities 14.5x FY29E EBITDA discounted to Mar-28; ICICI Securities 16x on the asset base; Centrum, Ambit and IIFL do not disclose a method). Screener operating EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E (incl. ₹${CC[2026].toLocaleString('en-IN')} cr of capital creditors at Mar-26; JV equity at book) and minorities at Mar-26 book (₹${NCI} cr). ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since 1-Jan-2025 (house forwardMedian: every fifth weekly close; owners' EPS on 842.63 cr shares, then our FY27E/FY28E): median ${n1(PEOWN.med)}x (${PEOWN.n} points; 25th-75th percentile ${n1(PEOWN.p25)}-${n1(PEOWN.p75)}x) × the ten Power names' same-window P/E move (${pc2(peMv)}) = ${n1(PEOWN.med * (1 + peMv / 100))}x → ${PEMULT.base}x Sep-28E EPS (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x; half-turns). Shows what the market has paid for NGEL's thin current earnings; five-year factor ${pc2(SENSMV.pe5)}, renewables pair ${pc2(SENSMV.renPe)}.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`NTPCGREEN.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js NTPCGREEN, then node tools/authoring/NTPCGREEN.js.`); }
  else console.log(`NTPCGREEN.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
