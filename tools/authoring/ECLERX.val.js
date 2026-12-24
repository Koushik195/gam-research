// ECLERX: write the derived multiples into assumptions.json (FSL.val.js / SONATSOFTW.val.js pattern). ECLERX.mult.js derives
// them from eClerx's own one-year-forward P/E and EV/EBITDA since Apr-2021 x the IT sector's five-year move (full nine-name
// set, since the company is outside it: P/E -31.30%, EV/EBITDA -34.60%), nearest half-turn; bull = 75th percentile x factor,
// bear = 25th. The history uses our FY27E-FY28E EPS and EBITDA, which do not depend on the multiples, so one pass converges;
// the next `node src/model.js ECLERX` carries them through. Usage: node tools/authoring/ECLERX.val.js (also run by ECLERX.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ECLERX', 'research', 'assumptions.json');

function syncMultiples() {
  for (const key of Object.keys(require.cache)) if (/ECLERX\.mult/.test(key)) delete require.cache[key];
  const X = require('./ECLERX.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), f = x => x.toFixed(1), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(1)}%`;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  const S = X.SENS;
  pe.why = `How the street values eClerx: a forward P/E (Emkay Reduce 16x Jun-28E; BOB Capital Markets Hold 17.6x; both 7-Aug-2026). Derived on the house rule for a company outside the IT set (PLAYBOOK 7c; INDGN / FSL treatment): (1) its own median one-year-forward P/E since Apr-2021 is ${f(X.HB.med)}x (${X.HB.n} points; no trough years; no exceptional items); (2) the nine IT peers trade a median ${Math.abs(X.REF.f5.pe).toFixed(2)}% below their own five-year medians at the 30-Sep-2026 close = ${f(X.HB.med)}x x ${X.K5.toFixed(3)} = ${f(X.HB.med * X.K5)}x, rounded to ${X.MULT.pe.base}x. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same factor. FLAG (1-Dec decision): eClerx never had the IT sector's 2021-22 bubble multiple (it re-rated from 8x in Apr-2021) and its own trailing P/E is ${p(X.OWN.move)} against its five-year median while the IT set is ${p(X.REF.f5.pe)}: the rule applies another industry's de-rating to a stock that did not share it (the REDINGTON question). Rows, not the base: BPM set (${p(X.FHC.pe)}) ${S[1].m}x; mid-cap IT (${p(X.FMID.pe)}) ${S[2].m}x; from 1-Apr-2024 ${S[3].m}x; last 12 months ${S[4].m}x; since the Feb-2026 AI sell-off ${S[5].m}x; own move ${S[6].m}x; no factor ${S[7].m}x. Set by ECLERX.val.js.`;
  ev.why = `Cross-check; counts net cash. ${X.MULT.ev.base}x = eClerx's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since Apr-2021 (EV at each house point on that year's shares and the latest March Screener net debt incl. leases; next full year's EBITDA) x (1 - ${Math.abs(X.REF.f5.ev).toFixed(2)}%), the nine peers' five-year EV/EBITDA move, nearest half-turn (bull/bear: 75th/25th percentile, ${f(X.HEV.p75)}x / ${f(X.HEV.p25)}x, x move); plus Sep-28E net cash. Window from 1-Apr-2024: ${f(X.HEVB.med)}x. Set by ECLERX.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`ECLERX.val: ${changed ? 'updated (re-run node src/model.js ECLERX, then node tools/authoring/ECLERX.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
