// TATAELXSI: write the derived multiples into assumptions.json (TATATECH.val.js pattern). TATAELXSI.mult.js derives them from
// Tata Elxsi's own one-year-forward P/E and EV/EBITDA since Apr-2021 x the IT sector's five-year move (full nine-name set,
// since the company is outside it: P/E -31.30%, EV/EBITDA -34.60%), nearest half-turn; bull = 75th percentile x factor,
// bear = 25th. The history uses our FY27E-FY28E EPS and EBITDA, which do not depend on the multiples, so one pass converges;
// the next `node src/model.js TATAELXSI` carries them through.
// Usage: node tools/authoring/TATAELXSI.val.js   (also run by TATAELXSI.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'TATAELXSI', 'research', 'assumptions.json');

function syncMultiples() {
  for (const key of Object.keys(require.cache)) if (/TATAELXSI\.mult/.test(key)) delete require.cache[key];
  const X = require('./TATAELXSI.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), f = x => x.toFixed(1), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(1)}%`;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  const S = X.SENS;
  pe.why = `How the street values Tata Elxsi: P/E on FY28E or one year forward (Jul/Aug-2026, after Q1FY27: Prabhudas Lilladher 23x FY28E, Motilal Oswal 21x FY28E, ICICI Securities 22x one-year-forward; Choice's Rs3,150 is 22x its FY28E EPS; Kotak and JPMorgan do not disclose). Derived on the house rule for a company outside the IT set (PLAYBOOK 7c): (1) its own median one-year-forward P/E since Apr-2021 is ${f(X.HB.med)}x on EPS before the FY26 Labour Codes charge (${X.HB.n} points; ${f(X.HR.med)}x on reported EPS; no trough years: FY26 EPS before the charge was ${Math.round(X.TROUGH_ROWS[2].ratio * 100)}% of the FY24 peak); (2) the nine IT peers trade a median ${Math.abs(X.REF.f5.pe).toFixed(2)}% below their own five-year medians at the 30-Sep-2026 close = ${f(X.HB.med)}x x ${X.K5.toFixed(3)} = ${f(X.HB.med * X.K5)}x, rounded to ${X.MULT.pe.base}x. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same factor. FLAG (1-Dec decision): regime break. Forward P/E was ${f(X.PRE.med)}x (median) in FY17-FY21, ${f(X.MID.med)}x from Apr-2021 to Mar-2025 and has de-rated since the Q4FY25 results; the post-break window from 1-Apr-2025 (${f(X.HBRK.med)}x x its own factor ${p(X.FBRK.pe)}) gives ${S[2].m}x. Other rows, not the base: last six months ${S[3].m}x; ER&D factor (${p(X.FERD.pe)}) ${S[4].m}x; Tata Elxsi's own move (${p(X.OWN.move)}) ${S[5].m}x; pre-re-rating history ${S[6].m}x. Set by TATAELXSI.val.js.`;
  ev.why = `Cross-check; counts net cash. ${X.MULT.ev.base}x = Tata Elxsi's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since Apr-2021 (EV at each house point on that year's shares and the latest March net cash incl. long-term bank deposits; next full year's EBITDA) x (1 ${X.REF.f5.ev < 0 ? '-' : '+'} ${Math.abs(X.REF.f5.ev).toFixed(2)}%), the nine peers' five-year EV/EBITDA move, nearest half-turn (bull/bear: 75th/25th percentile, ${f(X.HEV.p75)}x / ${f(X.HEV.p25)}x, x move); plus Sep-28E net treasury. Same regime-break flag as P/E (post-break median ${f(X.HEVB.med)}x). Set by TATAELXSI.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`TATAELXSI.val: ${changed ? 'updated (re-run node src/model.js TATAELXSI, then node tools/authoring/TATAELXSI.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
