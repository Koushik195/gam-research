// UBL: keep assumptions.json in sync with (1) the interest build and (2) the derived multiples.
// (1) Interest = 7.4% (FY26 finance cost Rs71.7 cr / average gross debt incl. leases Rs968 cr) x average gross debt, where
//     gross debt = model net debt + Rs572 cr of cash and bank balances kept (Mar-26 level). The engine does not link interest
//     to debt, so this file iterates it (PLAYBOOK §7 engine limit).
// (2) UBL.mult.js derives the multiples: own forward median since Apr-2021 (EPS before exceptional items) x FMCG factor for
//     names outside the set (-28.3% P/E, -27.9% EV/EBITDA), nearest half-turn; bull/bear = 75th/25th percentile x factor.
//     The FY27E/FY28E EPS feed the forward history, so after a forecast change run:
//     node src/model.js UBL; node tools/authoring/UBL.val.js (repeat until 'in sync').
// Usage: node tools/authoring/UBL.val.js [--check]
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const AF = path.join(ROOT, 'data', 'raw', 'UBL', 'research', 'assumptions.json');
const MF = path.join(ROOT, 'data', 'models', 'UBL.json');
const RATE = 7.4, CASH_KEPT = 572, ND26 = 744.6; // Screener Mar-26: borrowings 1,175 + leases 141 - cash and bank 572 (UBL.mult.js ND[2026])

function interestBuild(M) {
  const T = [-ND26, ...M.forecast.F.treasury];
  return M.forecast.F.years.map((_, i) => { const avgNd = (-T[i] - T[i + 1]) / 2; return { avgNd, gross: avgNd + CASH_KEPT, interest: Math.round((avgNd + CASH_KEPT) * RATE / 100) }; });
}

function sync({ check = false } = {}) {
  const as = JSON.parse(fs.readFileSync(AF, 'utf8')), before = JSON.stringify(as);
  const M = JSON.parse(fs.readFileSync(MF, 'utf8'));
  const IB = interestBuild(M);
  const drift = IB.map((r, i) => Math.abs(r.interest - as.interest[i]));
  if (Math.max(...drift) > 1) as.interest = IB.map(r => r.interest);
  for (const k of Object.keys(require.cache)) if (/UBL\.mult/.test(k)) delete require.cache[k];
  const X = require('./UBL.mult');
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.name = 'P/E'; ev.name = 'EV/EBITDA';
  pe.why = `How the street values UBL: P/E (Motilal Oswal Neutral Rs1,400 = 50x Mar-28E EPS, 5-Aug-2026; Equirus Reduce Rs1,424 = 48x Jun-28E EPS, 5-May-2026; an unnamed Buy at 60x FY28E, Business Standard 14-Sep-2026; JPMorgan, Kotak and ICICI Securities do not disclose a method in what we could read). ${X.MULT.pe.base}x = UBL's own ${X.HB.med.toFixed(1)}x median one-year-forward P/E since Apr-2021 (every 5th weekly close, ${X.HB.n} points; EPS before exceptional items; trough rule: no forward year in the window qualifies - FY21 (COVID) is a trough year but never a forward year here, FY23 is 76% of FY20) x (1 - 28.3%), the FMCG set's median move against its five-year medians at 30-Sep-2026 (the alcobev set excluding UBL is only UNITDSPR and RADICO, below three, so the FMCG factor for names outside the set applies), nearest half-turn. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = 75th / 25th percentile (${X.HB.p75}x / ${X.HB.p25}x) x the same factor. No blend with UBL's own move, no growth adjustment.`;
  ev.why = `Cross-check. ${X.MULT.ev.base}x = own ${X.HEV.med.toFixed(1)}x median one-year-forward EV/EBITDA since Apr-2021 (EV = market value + net debt at the latest March; EBITDA excl. other income; no trough years) x (1 - 27.9%), nearest half-turn (bull/bear: 75th/25th percentile x factor), on Sep-28E EBITDA, less net debt at the target date.`;
  const changed = JSON.stringify(as) !== before;
  if (changed && !check) fs.writeFileSync(AF, JSON.stringify(as, null, 1));
  const msg = changed ? (check ? 'OUT OF SYNC' : 'updated: rebuild with node src/model.js UBL and run again') : 'in sync';
  console.log(`UBL.val: ${msg}. interest ${as.interest} (build ${IB.map(r => r.interest)}) | P/E ${JSON.stringify(X.MULT.pe)} (median ${X.HB.med}) | EV ${JSON.stringify(X.MULT.ev)} (median ${X.HEV.med})`);
  return { changed, IB };
}

module.exports = { sync, interestBuild, RATE, CASH_KEPT, ND26 };
if (require.main === module) sync({ check: process.argv.includes('--check') });
