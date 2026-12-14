// BSOFT: write the derived multiples into assumptions.json (TATAELXSI.val.js pattern). BSOFT.mult.js derives them from
// Birlasoft's own one-year-forward P/E and EV/EBITDA since Apr-2021 x the IT sector's five-year move (full nine-name set,
// since the company is outside it: P/E -31.30%, EV/EBITDA -34.60%), nearest half-turn; bull = 75th percentile x factor,
// bear = 25th. The history uses our FY27E-FY28E EPS and EBITDA, which do not depend on the multiples, so one pass converges;
// the next `node src/model.js BSOFT` carries them through.
// Usage: node tools/authoring/BSOFT.val.js   (also run by BSOFT.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'BSOFT', 'research', 'assumptions.json');

function syncMultiples() {
  for (const key of Object.keys(require.cache)) if (/BSOFT\.mult/.test(key)) delete require.cache[key];
  const X = require('./BSOFT.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), dcf = ms.find(m => m.key === 'dcf');
  const f = x => x.toFixed(1), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(1)}%`, S = X.SENS, T = X.TROUGH_ROWS;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.why = `How the street values Birlasoft: P/E (all four brokers that disclose a method, Jul/Aug-2026 after Q1FY27: Emkay 14x Jun-28E, ICICI Direct 12x FY28E, BOB Capital 10.6x, Arihant 11.5x FY29E; IDBI Capital does not disclose). Derived on the house rule for a company outside the IT set (PLAYBOOK 7c): (1) its own median one-year-forward P/E since Apr-2021 is ${f(X.HB.med)}x on EPS before one-offs (FY23 before the Invacare provision, FY26 company-adjusted; ${X.HB.n} points; ${f(X.HR.med)}x on reported EPS; no trough years: the lowest ratio is FY25 at ${Math.round(T[2].ratio * 100)}% of the FY24 peak; no turnaround case); (2) the nine IT peers trade a median ${Math.abs(X.REF.f5.pe).toFixed(2)}% below their own five-year medians at the 30-Sep-2026 close = ${f(X.HB.med)}x x ${X.K5.toFixed(3)} = ${f(X.HB.med * X.K5)}x, rounded to ${X.MULT.pe.base}x on Sep-28E EPS. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same factor. FLAG (1-Dec decision): possible regime break. Forward P/E ran at ${f(X.HPRE.med)}x (median) from Apr-2021 to Mar-2025 and ${f(X.HBRK.med)}x since 1-Apr-2025, as revenue started to shrink; that post-break window x its own factor (${p(X.FBRK.pe)}) gives ${S[3].m}x. Other rows, not the base: reported EPS ${S[1].m}x; mid-cap factor (${p(X.FMID.pe)}) ${S[2].m}x; last six months ${S[4].m}x; Birlasoft's own move (${p(X.OWN.move)}) ${S[5].m}x. Set by BSOFT.val.js.`;
  ev.why = `Cross-check; counts net cash. ${X.MULT.ev.base}x = Birlasoft's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since Apr-2021 (EV at each house point on that year's shares and the latest March net cash; next full year's EBITDA, FY23 before the Invacare provision) x (1 ${X.REF.f5.ev < 0 ? '-' : '+'} ${Math.abs(X.REF.f5.ev).toFixed(2)}%), the nine peers' five-year EV/EBITDA move, nearest half-turn (bull/bear: 75th/25th percentile, ${f(X.HEV.p75)}x / ${f(X.HEV.p25)}x, x move); plus Sep-28E net treasury. Same regime-break flag as P/E (post-break median ${f(X.HEVB.med)}x). Set by BSOFT.val.js.`;
  dcf.why = `Tests whether cash flows support the price: 15-year FCFF, Ke ${(as.dcf.rf + as.dcf.beta * as.dcf.erp).toFixed(1)}%, terminal growth ${as.dcf.terminalGrowth}%, plus net cash at end-FY27E.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`BSOFT.val: ${changed ? 'updated (re-run node src/model.js BSOFT, then node tools/authoring/BSOFT.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
