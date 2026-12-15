// INDGN: write the derived multiples into assumptions.json (IKS / SAGILITY.val.js pattern). INDGN.mult.js derives them from
// Indegene's own one-year-forward P/E and EV/EBITDA since 13-Nov-2024 (six months after the 13-May-2024 listing) x the nine-name
// IT sector's move over the same window, nearest half-turn; bull = 75th percentile x move, bear = 25th. The history uses our
// FY27E/FY28E EPS and EBITDA, which do not depend on the multiples, so one pass converges; the next `node src/model.js INDGN`
// carries them through. Usage: node tools/authoring/INDGN.val.js   (also run by INDGN.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'INDGN', 'research', 'assumptions.json');

function syncMultiples() {
  for (const k of Object.keys(require.cache)) if (/INDGN\.mult/.test(k)) delete require.cache[k];
  const X = require('./INDGN.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), dcf = ms.find(m => m.key === 'dcf'), f = x => x.toFixed(1), s = key => X.SENS.find(r => r.k.startsWith(key)).m;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.why = `How the brokers that disclose a method value Indegene: P/E on FY28E or one-year-forward EPS (Motilal Oswal 25x FY28E, 24-Sep-2026; MNCL 25x Jun-28E, 3-Aug-2026; Axis's DCF target is ~26x its FY28E EPS). ${X.MULT.pe.base}x = Indegene's own ${f(X.HB.med)}x median one-year-forward P/E since 13-Nov-2024 (weekly closes from six months after the 13-May-2024 listing, skipping the IPO months and lock-ins; reported EPS; ${X.HB.n} points; no trough years) x (1 ${X.FW.pe.toFixed(1)}%), the nine IT peers' median move against their own medians over the same window at 30-Sep-2026 (Indegene sits outside the set, so the full set's median, as for IKS Health and Sagility), nearest half-turn. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = its 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same move. Sensitivities: five-year factor (${X.F5.pe.toFixed(1)}%) ${s('Five-year')}x; healthcare services/BPM factor (${X.FHC.pe.toFixed(1)}%) ${s('Healthcare')}x; mid-cap IT factor (${X.FMID.pe.toFixed(1)}%) ${s('Mid-cap')}x; 12-month window ${s('12-month')}x; post-break window ${s('Post-break')}x. Set by INDGN.val.js.`;
  ev.why = `Cross-check. ${X.MULT.ev.base}x = Indegene's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since 13-Nov-2024 (Screener-basis net debt: leases as debt, cash and mutual funds netted) x (1 ${X.FW.ev.toFixed(1)}%), the peers' EV/EBITDA move over the same window, nearest half-turn (bull/bear: 75th/25th percentile x move); plus Sep-28E net cash (after earn-outs). Set by INDGN.val.js.`;
  dcf.why = 'Tests whether cash flows support the price: 15-year FCFF, Ke 12.5% (rf 6.5%, beta 1.0, ERP 6%), terminal growth 5%, margin held near 19%, rolled forward six months. Cross-check only.';
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`INDGN.val: ${changed ? 'updated (re-run node src/model.js INDGN, then node tools/authoring/INDGN.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
