// ACME Solar: write the derived valuation inputs into assumptions.json. ACMESOLAR.ctx.js derives the EV/EBITDA multiple
// (own one-year-forward EV/EBITDA median since 1-Jan-2025 × the ten Power names' EV/EBITDA move over the same window;
// bull/bear = 75th/25th percentile × move; nearest half-turn) and the P/E cross-check multiple (own forward P/E median
// since 1-Jan-2025 × the same-window P/E move). Multiples do not change EBITDA or EPS, so one pass converges; the next
// `node src/model.js ACMESOLAR` carries them in.
// Usage: node tools/authoring/ACMESOLAR.val.js (also run by ACMESOLAR.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ACMESOLAR', 'research', 'assumptions.json');

function syncVal() {
  for (const f of ['./ACMESOLAR.ctx', './ACMESOLAR.ctx2']) delete require.cache[require.resolve(f)];
  const X = require('./ACMESOLAR.ctx');
  const { MULT, OWN, OWNW, EVALT, sectorMv, peMv, PEMULT, PEOWN, SENSMV, n1, n0, SET, shortName, EVMV, pc1, pc2, CC, QIPNET, SHARES_PREQIP } = X;
  if (X.BASIS !== 'match') throw new Error('ACMESOLAR.val: the derivation text below describes the start-of-forward-year dating; rewrite it for BASIS ' + X.BASIS);
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const peers = SET.map(s => `${shortName(s)} ${pc1(EVMV[s].mv)}`).join(', ');
  const why = `Own one-year-forward EV/EBITDA since 1-Jan-2025 (listed 13-Nov-2024, IPO months skipped; no trough or turnaround; EV = market value on the shares in issue + net debt at the start of the forward year (borrowings incl. leases + minorities + capital creditors − cash − investments: Mar-25 and Mar-26 actual, Mar-27E from our model; QIP cash added from 4-Jun-2026), the same timing as the target (Sep-27E net debt against Sep-28E EBITDA); forward Screener operating EBITDA, FY26 actual then our FY27E/FY28E): median ${n1(OWN.med)}x (${OWN.n} weekly closes), × the ten Power names' EV/EBITDA move over the same window (${peers}; median ${pc2(sectorMv)}) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = 75th percentile ${n1(OWN.p75)}x × move; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move). Flagged for review: on the NTPCGREEN template's dating (net debt at the latest published balance sheet, ~12 months before the forward year starts) the median is ${n1(EVALT.other.med)}x, because ACME's net debt doubles inside that gap; that row is a sensitivity. Five-year outside-the-set factor (${pc2(SENSMV.ev5)}) and the renewables pair (${pc2(SENSMV.ren)}) are sensitivities.`;
  const op = P.find(p => p.seg === 're');
  op.multiple = { ...MULT }; op.note = why;
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values ACME Solar (EV/EBITDA less net debt: HSBC 11.7x core FY28E; Motilal Oswal 11x FY28E core + 6x merchant BESS; Antique 10.5x FY28E; HDFC Securities 9x FY28E; ICICI Securities 9x locked-in EBITDA; Nuvama n.d.; Dolat DCF). Screener operating EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E (incl. capital creditors, ₹${n0(CC[2026])} cr at Mar-26), plus the ₹${n0(QIPNET)} cr of June-2026 QIP cash. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since 1-Jan-2025 (house sampling: every fifth weekly close; market value on the shares in issue ÷ forward owners' profit, FY26 before the ₹130 cr derivative gain and the LPS catch-up, then our FY27E/FY28E less the QIP's interest saving for pre-QIP dates): median ${n1(PEOWN.med)}x (${PEOWN.n} points; 25th-75th percentile ${n1(PEOWN.p25)}-${n1(PEOWN.p75)}x) × the ten Power names' same-window P/E move (${pc2(peMv)}) = ${n1(PEOWN.med * (1 + peMv / 100))}x → ${PEMULT.base}x Sep-28E EPS (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x; half-turns). Five-year factor ${pc2(SENSMV.pe5)}, renewables pair ${pc2(SENSMV.renPe)}. FY26 EPS before one-offs ₹${(Math.round(X.EPSADJ.pat26 / SHARES_PREQIP * 100) / 100).toFixed(2)} on the pre-QIP count.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`ACMESOLAR.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js ACMESOLAR, then node tools/authoring/ACMESOLAR.js.`); }
  else console.log(`ACMESOLAR.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
