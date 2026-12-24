// FSL: write the derived multiples into assumptions.json (SONATSOFTW.val.js pattern). FSL.mult.js derives them from
// Firstsource's own one-year-forward P/E and EV/EBITDA since Apr-2021 (FY26 EPS before exceptional items) x the IT sector's
// five-year move (full nine-name set, since the company is outside it: P/E -31.30%, EV/EBITDA -34.60%), nearest half-turn;
// bull = 75th percentile x factor, bear = 25th. The history uses our FY27E-FY28E EPS and EBITDA, which do not depend on the
// multiples, so one pass converges; the next `node src/model.js FSL` carries them through.
// Usage: node tools/authoring/FSL.val.js   (also run by FSL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'FSL', 'research', 'assumptions.json');

function syncMultiples() {
  for (const key of Object.keys(require.cache)) if (/FSL\.mult/.test(key)) delete require.cache[key];
  const X = require('./FSL.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), f = x => x.toFixed(1), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(1)}%`;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  const S = X.SENS;
  pe.why = `How the street values Firstsource: a forward P/E (Emkay 16x Jun-28E, ICICI Direct 21x FY28E, Arihant 18x FY29E, Nomura and Nuvama 20x FY28E; BOB Capital a 25% premium to its benchmark P/E). Derived on the house rule for a company outside the IT set (PLAYBOOK 7c; INDGN's treatment): (1) its own median one-year-forward P/E since Apr-2021 is ${f(X.HB.med)}x on FY26 EPS before exceptional items (Rs${X.EPS26ADJ.toFixed(2)} vs Rs${X.EPS26.toFixed(2)} reported; ${X.HB.n} points; ${f(X.HR.med)}x on reported EPS; no trough years); (2) the nine IT peers trade a median ${Math.abs(X.REF.f5.pe).toFixed(2)}% below their own five-year medians at the 30-Sep-2026 close = ${f(X.HB.med)}x x ${X.K5.toFixed(3)} = ${f(X.HB.med * X.K5)}x, rounded to ${X.MULT.pe.base}x. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same factor. FLAG (1-Dec decision): the stock re-rated to 23-35x in FY24-FY25 and fell back in 2026; the window from 1-Apr-2024 (${f(X.HBRK.med)}x x its own factor ${p(X.FBRK.pe)}) gives ${S[4].m}x. Other rows, not the base: reported EPS ${S[1].m}x; healthcare-services/BPM set (${p(X.FHC.pe)}) ${S[2].m}x; mid-cap IT (${p(X.FMID.pe)}) ${S[3].m}x; last 12 months ${S[5].m}x; own move (${p(X.OWN.move)}) ${S[6].m}x; no factor ${S[7].m}x. Set by FSL.val.js.`;
  ev.why = `Cross-check; counts net debt (incl. leases). ${X.MULT.ev.base}x = Firstsource's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since Apr-2021 (EV at each house point on that year's diluted shares and the latest March Screener net debt incl. leases; next full year's EBITDA) x (1 ${X.REF.f5.ev < 0 ? '-' : '+'} ${Math.abs(X.REF.f5.ev).toFixed(2)}%), the nine peers' five-year EV/EBITDA move, nearest half-turn (bull/bear: 75th/25th percentile, ${f(X.HEV.p75)}x / ${f(X.HEV.p25)}x, x move); less Sep-28E net debt. Window from 1-Apr-2024: ${f(X.HEVB.med)}x. Set by FSL.val.js.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`FSL.val: ${changed ? 'updated (re-run node src/model.js FSL, then node tools/authoring/FSL.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
