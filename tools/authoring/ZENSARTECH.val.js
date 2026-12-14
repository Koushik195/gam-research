// ZENSARTECH: write the derived multiples into assumptions.json (TATAELXSI.val.js pattern). ZENSARTECH.mult.js derives them
// from Zensar's own one-year-forward P/E and EV/EBITDA since Apr-2021 x the IT sector's five-year move (full nine-name set,
// since the company is outside it: P/E -31.30%, EV/EBITDA -34.60%), nearest half-turn; bull = 75th percentile x factor,
// bear = 25th. The history uses our FY27E-FY28E EPS and EBITDA, which do not depend on the multiples, so one pass converges;
// the next `node src/model.js ZENSARTECH` carries them through.
// Usage: node tools/authoring/ZENSARTECH.val.js   (also run by ZENSARTECH.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ZENSARTECH', 'research', 'assumptions.json');

function syncMultiples() {
  for (const key of Object.keys(require.cache)) if (/ZENSARTECH\.mult/.test(key)) delete require.cache[key];
  const X = require('./ZENSARTECH.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), f = x => x.toFixed(1), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(1)}%`;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  const S = X.SENS, T23 = X.TROUGH_ROWS.find(t => t.y === 'FY23');
  pe.why = `How the street values Zensar: P/E on FY28E EPS (after Q1FY27, 30-Jul-2026: BOB Capital Markets 11.3x, Motilal Oswal 16x, Choice 14x; IDBI Capital, Antique and Axis methods not seen). Derived on the house rule for a company outside the IT set (PLAYBOOK 7c): (1) its own median one-year-forward P/E since Apr-2021 is ${f(X.HB.med)}x on reported EPS (${X.HB.n} points; the FY26 Labour Codes charge is 2.4% of EPS, not material, and restating for it leaves ${f(X.HA.med)}x; no trough years: the low, FY23 EPS of Rs${T23.eps.toFixed(2)}, was ${Math.round(T23.ratio * 100)}% of FY22's); (2) the nine IT peers trade a median ${Math.abs(X.REF.f5.pe).toFixed(2)}% below their own five-year medians at the 30-Sep-2026 close = ${f(X.HB.med)}x x ${X.K5.toFixed(3)} = ${f(X.HB.med * X.K5)}x, rounded to ${X.MULT.pe.base}x. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same factor. FLAG (1-Dec decision): earnings regime break - EPS doubled in FY24 after the CEO change (23-Jan-2023), so FY22-dated points (27x on depressed FY23 EPS) and FY23-dated points (8.4x on the doubled FY24 EPS) offset; the post-reset window from 1-Apr-2023 (${f(X.HBRK.med)}x x its own factor ${p(X.FBRK.pe)}) gives ${S[2].m}x. Other rows, not the base: last six months ${S[3].m}x; mid-cap factor (${p(X.FMID.pe)}) ${S[4].m}x; Zensar's own move (${p(X.OWN.move)}) ${S[5].m}x; FY17-FY21 history ${S[6].m}x. Set by ZENSARTECH.val.js.`;
  ev.why = `Cross-check; counts net cash. ${X.MULT.ev.base}x = Zensar's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since Apr-2021 (EV at each house point on that year's shares and the latest March net cash incl. long-term bank deposits; next full year's EBITDA) x (1 ${X.REF.f5.ev < 0 ? '-' : '+'} ${Math.abs(X.REF.f5.ev).toFixed(2)}%), the nine peers' five-year EV/EBITDA move, nearest half-turn (bull/bear: 75th/25th percentile, ${f(X.HEV.p75)}x / ${f(X.HEV.p25)}x, x move); plus Sep-28E net treasury. Same regime-break flag as P/E (post-reset median ${f(X.HEVB.med)}x). Set by ZENSARTECH.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`ZENSARTECH.val: ${changed ? 'updated (re-run node src/model.js ZENSARTECH, then node tools/authoring/ZENSARTECH.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
