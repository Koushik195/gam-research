// AFFLE: write the derived multiples into assumptions.json (TATAELXSI.val.js pattern). AFFLE.mult.js derives them from
// Affle's own one-year-forward P/E and EV/EBITDA since Apr-2021 x the IT sector's five-year move (full nine-name set, since
// the company is outside it: P/E -31.30%, EV/EBITDA -34.60%), nearest half-turn; bull = 75th percentile x factor, bear =
// 25th. The history uses our FY27E-FY28E EPS and EBITDA, which do not depend on the multiples, so one pass converges; the
// next `node src/model.js AFFLE` carries them through.
// Usage: node tools/authoring/AFFLE.val.js   (also run by AFFLE.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'AFFLE', 'research', 'assumptions.json');

function syncMultiples() {
  for (const key of Object.keys(require.cache)) if (/AFFLE\.mult/.test(key)) delete require.cache[key];
  const X = require('./AFFLE.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), f = x => x.toFixed(1), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(1)}%`;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  const S = X.SENS;
  pe.why = `How the street values Affle: P/E on FY28E (ICICI Securities 40x, 10-Aug-2026; Mirae Asset Sharekhan 45x, 3-Feb-2026; Axis used 41x in Nov-2025; Keynote, Axis and Anand Rathi targets do not show a method in what we could read). Derived on the house rule for a company outside the IT set (PLAYBOOK 7c): (1) its own median one-year-forward P/E since Apr-2021 is ${f(X.HB.med)}x (${X.HB.n} points; no exceptional items, so reported EPS is the base; no trough years: EPS rose every year); (2) the nine IT peers trade a median ${Math.abs(X.REF.f5.pe).toFixed(2)}% below their own five-year medians at the 30-Sep-2026 close = ${f(X.HB.med)}x x ${X.K5.toFixed(3)} = ${f(X.HB.med * X.K5)}x, rounded to ${X.MULT.pe.base}x. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same factor. FLAG (1-Dec decision): regime break. Forward P/E was ${f(X.PRE.med)}x (median) from listing to Mar-2021, ${f(X.MID.med)}x from Apr-2021 to Jun-2022 (the post-Covid ad-tech peak) and ${f(X.HBRK.med)}x since; the post-bubble window from 1-Jul-2022 x its own factor ${p(X.FBRK.pe)} gives ${S[1].m}x. Internet/platform factor (Info Edge, IndiaMART, Just Dial, Matrimony.com: ${p(X.FINT.pe)}) gives ${S[2].m}x: same rating; a method-review item. Other rows, not the base: last six months ${S[3].m}x; Affle's own move (${p(X.OWN.move)}) ${S[4].m}x; pre-window history ${S[5].m}x. Set by AFFLE.val.js.`;
  ev.why = `Cross-check; counts net cash. ${X.MULT.ev.base}x = Affle's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since Apr-2021 (EV at each house point on that year's shares and the latest March net cash, incl. >12-month deposits at Mar-2026; next full year's EBITDA) x (1 ${X.REF.f5.ev < 0 ? '-' : '+'} ${Math.abs(X.REF.f5.ev).toFixed(2)}%), the nine peers' five-year EV/EBITDA move, nearest half-turn (bull/bear: 75th/25th percentile, ${f(X.HEV.p75)}x / ${f(X.HEV.p25)}x, x move); plus Sep-28E net treasury (excludes the Rs275 cr of upfront warrant money: engine limit). Same regime-break flag as P/E (post-bubble median ${f(X.HEVB.med)}x). Set by AFFLE.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`AFFLE.val: ${changed ? 'updated (re-run node src/model.js AFFLE, then node tools/authoring/AFFLE.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
