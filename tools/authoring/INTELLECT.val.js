// INTELLECT: write the derived multiples into assumptions.json (KPITTECH.val.js pattern). INTELLECT.mult.js derives them from
// Intellect's own one-year-forward P/E and EV/EBITDA since Apr-2021 x the IT sector's five-year move (full nine-name set,
// since the company is outside it: P/E -31.30%, EV/EBITDA -34.60%), nearest half-turn; bull = 75th percentile x factor,
// bear = 25th. The history uses our FY27E-FY28E EPS and EBITDA, which do not depend on the multiples, so one pass converges;
// the next `node src/model.js INTELLECT` carries them through.
// Usage: node tools/authoring/INTELLECT.val.js   (also run by INTELLECT.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'INTELLECT', 'research', 'assumptions.json');

function syncMultiples() {
  for (const key of Object.keys(require.cache)) if (/INTELLECT\.mult/.test(key)) delete require.cache[key];
  const X = require('./INTELLECT.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), f = x => x.toFixed(1), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(1)}%`;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  const S = X.SENS, T23 = X.TROUGH_ROWS.find(t => t.y === 'FY23');
  pe.why = `How the street values Intellect: P/E on FY28E EPS (Q1FY27 notes: Choice Institutional Equities 22x, 1-Aug-2026; Mirae Asset Sharekhan 25x, 4-Aug-2026; neither adjusts for capitalised development). Derived on the house rule for a company outside the IT set (PLAYBOOK 7c): (1) its own median one-year-forward P/E since Apr-2021 is ${f(X.HB.med)}x on EPS before the FY26 Labour Codes charge (${X.HB.n} points; ${f(X.HR.med)}x on reported EPS); no trough years (FY23 EPS, the weakest in the window, is ${Math.round(T23.ratio * 100)}% of FY22's Rs${T23.peak.toFixed(2)}, above the 50% line) and no turnaround inside the window (the FY20-FY21 recovery came before it); (2) the nine IT peers trade a median ${Math.abs(X.REF.f5.pe).toFixed(2)}% below their own five-year medians at the 30-Sep-2026 close = ${f(X.HB.med)}x x ${X.K5.toFixed(3)} = ${f(X.HB.med * X.K5)}x, rounded to ${X.MULT.pe.base}x. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same factor. FLAG (1-Dec decision): forward P/E has sat near 20x since the Q3FY26 results in Feb-2026 (${f(X.MID.med)}x median before); the post-break window (${f(X.HBRK.med)}x x its own factor ${p(X.FBRK.pe)}) gives ${S[3].m}x. Other rows, not the base: development expensed ${S[2].m}x; Oracle Financial Services' own move (${p(X.OFSSR.move)}) ${S[4].m}x; OFSS and Newgen median (${p(X.FBS.pe)}) ${S[5].m}x; Intellect's own move (${p(X.OWN.move)}) ${S[6].m}x. Set by INTELLECT.val.js.`;
  ev.why = `Cross-check; counts net treasury. ${X.MULT.ev.base}x = Intellect's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since Apr-2021 (EV at each house point on that year's shares and the latest March net cash, using the company's cash position incl. non-current deposits for Mar-25 and Mar-26; next full year's EBITDA on Screener's basis, which leaves out the Rs160-200 cr a year of capitalised development) x (1 ${X.REF.f5.ev < 0 ? '-' : '+'} ${Math.abs(X.REF.f5.ev).toFixed(2)}%), the nine peers' five-year EV/EBITDA move, nearest half-turn (bull/bear: 75th/25th percentile, ${f(X.HEV.p75)}x / ${f(X.HEV.p25)}x, x move); plus Sep-28E net treasury. Same regime-break flag as P/E (post-break median ${f(X.HEVB.med)}x). Set by INTELLECT.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`INTELLECT.val: ${changed ? 'updated (re-run node src/model.js INTELLECT, then node tools/authoring/INTELLECT.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
