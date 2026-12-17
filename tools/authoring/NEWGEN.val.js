// NEWGEN: write the derived multiples into assumptions.json (KPITTECH.val.js / INTELLECT.val.js pattern). NEWGEN.mult.js derives
// them from Newgen's own one-year-forward P/E and EV/EBITDA since Apr-2021 x the IT sector's five-year move (full nine-name
// set, since the company is outside it: P/E -31.30%, EV/EBITDA -34.60%), nearest half-turn; bull = 75th percentile x factor,
// bear = 25th. The history uses our FY27E-FY28E EPS and EBITDA, which do not depend on the multiples, so one pass converges;
// the next `node src/model.js NEWGEN` carries them through.
// Usage: node tools/authoring/NEWGEN.val.js   (also run by NEWGEN.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NEWGEN', 'research', 'assumptions.json');

function syncMultiples() {
  for (const key of Object.keys(require.cache)) if (/NEWGEN\.mult/.test(key)) delete require.cache[key];
  const X = require('./NEWGEN.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), f = x => x.toFixed(1), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(1)}%`;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  const S = X.SENS;
  pe.why = `How the street values Newgen: P/E on FY28E EPS (ICICI Direct 21x, 17-Jul-2026; the only broker whose method we could read; the other targets, bar UBS's Rs1,125, imply 19-22x on ICICI Direct's FY28E EPS). Derived on the house rule for a company outside the IT set (PLAYBOOK 7c): (1) its own median one-year-forward P/E since Apr-2021 is ${f(X.HB.med)}x on EPS before the FY26 exceptional items (${X.HB.n} points; ${f(X.HR.med)}x on reported EPS); no trough years (EPS rose every year from FY21 to FY25) and no turnaround; (2) the nine IT peers trade a median ${Math.abs(X.REF.f5.pe).toFixed(2)}% below their own five-year medians at the 30-Sep-2026 close = ${f(X.HB.med)}x x ${X.K5.toFixed(3)} = ${f(X.HB.med * X.K5)}x, rounded to ${X.MULT.pe.base}x. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same factor. FLAG (1-Dec decision): the window holds two regimes, ${f(X.HPRE.med)}x before the re-rating (to Jun-2023) and ${f(X.HPOST.med)}x after it; forward P/E has sat at 18-20x since the Q3FY26 results in Jan-2026. The post-break window (${f(X.HBRK.med)}x x its own factor ${p(X.FBRK.pe)}) gives ${S[2].m}x and the last twelve months (${f(X.HL12.med)}x x ${p(X.FL12.pe)}) ${S[3].m}x. Other rows, not the base: pre-re-rating median ${S[4].m}x; re-rated period ${S[5].m}x; product-peer factor (OFSS, Intellect: ${p(X.FPROD.pe)}) ${S[6].m}x; Newgen's own move (${p(X.OWN.move)}) ${S[7].m}x. Set by NEWGEN.val.js.`;
  ev.why = `Cross-check; counts net treasury. ${X.MULT.ev.base}x = Newgen's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since Apr-2021 (EV at each house point on that year's shares and the latest March net cash, incl. non-current deposits for Mar-25 and Mar-26; next full year's EBITDA on Screener's basis) x (1 ${X.REF.f5.ev < 0 ? '-' : '+'} ${Math.abs(X.REF.f5.ev).toFixed(2)}%), the nine peers' five-year EV/EBITDA move, nearest half-turn (bull/bear: 75th/25th percentile, ${f(X.HEV.p75)}x / ${f(X.HEV.p25)}x, x move); plus Sep-28E net treasury. Same regime-break flag as P/E (post-break median ${f(X.HEVB.med)}x). Set by NEWGEN.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`NEWGEN.val: ${changed ? 'updated (re-run node src/model.js NEWGEN, then node tools/authoring/NEWGEN.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
