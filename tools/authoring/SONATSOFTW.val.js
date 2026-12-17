// SONATSOFTW: write the derived multiples into assumptions.json (TATAELXSI.val.js / ZENSARTECH.val.js pattern).
// SONATSOFTW.mult.js derives them from Sonata's own one-year-forward P/E and EV/EBITDA since Apr-2021 (EPS before
// exceptional items) x the IT sector's five-year move (full nine-name set, since the company is outside it: P/E -31.30%,
// EV/EBITDA -34.60%), nearest half-turn; bull = 75th percentile x factor, bear = 25th. The history uses our FY27E-FY28E EPS
// and EBITDA, which do not depend on the multiples, so one pass converges; the next `node src/model.js SONATSOFTW` carries
// them through.
// Usage: node tools/authoring/SONATSOFTW.val.js   (also run by SONATSOFTW.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'SONATSOFTW', 'research', 'assumptions.json');

function syncMultiples() {
  for (const key of Object.keys(require.cache)) if (/SONATSOFTW\.mult/.test(key)) delete require.cache[key];
  const X = require('./SONATSOFTW.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), f = x => x.toFixed(1), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(1)}%`;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  const S = X.SENS, T24 = X.TROUGH_ROWS.find(t => t.y === 'FY24');
  pe.why = `How the street values Sonata: a forward P/E on consolidated EPS (after Q1FY27: Emkay 14x Jun-28E, 7-Aug-2026; ICICI Direct 16x FY28E, 10-Aug-2026; Deven Choksey and IDBI Capital methods not seen). Derived on the house rule for a company outside the IT set (PLAYBOOK 7c): (1) its own median one-year-forward P/E since Apr-2021 is ${f(X.HB.med)}x on EPS before exceptional items (${X.HB.n} points; FY24 Rs${X.EPS24ADJ.toFixed(2)} vs Rs11.00 reported, FY26 Rs${X.EPS26ADJ.toFixed(2)} vs Rs${X.EPS26.toFixed(2)}; ${f(X.HR.med)}x on reported EPS; no trough years: the low, reported FY24, was ${Math.round(T24.ratioRep * 100)}% of the prior peak); (2) the nine IT peers trade a median ${Math.abs(X.REF.f5.pe).toFixed(2)}% below their own five-year medians at the 30-Sep-2026 close = ${f(X.HB.med)}x x ${X.K5.toFixed(3)} = ${f(X.HB.med * X.K5)}x, rounded to ${X.MULT.pe.base}x. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same factor. FLAG (1-Dec decision): the stock re-rated to 30-45x forward earnings in FY24-FY25 on the Quant acquisition and a growth pitch that has since stalled; the window from 1-Apr-2025 (${f(X.HBRK.med)}x x its own factor ${p(X.FBRK.pe)}) gives ${S[2].m}x. Other rows, not the base: reported EPS ${S[1].m}x; last six months ${S[3].m}x; mid-cap factor (${p(X.FMID.pe)}) ${S[4].m}x; Sonata's own move (${p(X.OWN.move)}) ${S[5].m}x; FY17-FY21 history ${S[6].m}x. Set by SONATSOFTW.val.js.`;
  ev.why = `Cross-check; counts net debt. ${X.MULT.ev.base}x = Sonata's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since Apr-2021 (EV at each house point on that year's shares and the latest March net debt incl. leases and the Quant deferred consideration; next full year's EBITDA) x (1 ${X.REF.f5.ev < 0 ? '-' : '+'} ${Math.abs(X.REF.f5.ev).toFixed(2)}%), the nine peers' five-year EV/EBITDA move, nearest half-turn (bull/bear: 75th/25th percentile, ${f(X.HEV.p75)}x / ${f(X.HEV.p25)}x, x move); plus Sep-28E net treasury. Window from 1-Apr-2025: ${f(X.HEVB.med)}x. Set by SONATSOFTW.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`SONATSOFTW.val: ${changed ? 'updated (re-run node src/model.js SONATSOFTW, then node tools/authoring/SONATSOFTW.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
