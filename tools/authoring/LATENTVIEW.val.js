// LATENTVIEW: write the derived multiples into assumptions.json (IKS / SAGILITY / INDGN.val.js pattern). LATENTVIEW.mult.js
// derives them from Latent View's own one-year-forward P/E and EV/EBITDA since 23-May-2022 (six months after the 23-Nov-2021
// listing) x the nine-name IT sector's move over the same window, nearest half-turn; bull = 75th percentile x move, bear =
// 25th. The history uses our FY27E/FY28E EPS and EBITDA, which do not depend on the multiples, so one pass converges; the next
// `node src/model.js LATENTVIEW` carries them through. Usage: node tools/authoring/LATENTVIEW.val.js (also run by LATENTVIEW.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'LATENTVIEW', 'research', 'assumptions.json');

function syncMultiples() {
  for (const k of Object.keys(require.cache)) if (/LATENTVIEW\.mult/.test(k)) delete require.cache[k];
  const X = require('./LATENTVIEW.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), dcf = ms.find(m => m.key === 'dcf'), f = x => x.toFixed(1), s = key => X.SENS.find(r => r.k.includes(key)).m;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.why = `How every broker we found values Latent View: P/E on FY28E EPS (ICICI Direct 26x, Prabhudas Lilladher 25x, both 3-Aug-2026; ICICI Securities P/E on FY28E). ${X.MULT.pe.base}x = Latent View's own ${f(X.HB.med)}x median one-year-forward P/E since 23-May-2022 (weekly closes from six months after the 23-Nov-2021 listing, skipping the IPO months; EPS attributable to owners; ${X.HB.n} points; no trough years) x (1 ${X.FW.pe.toFixed(1)}%), the nine IT peers' median move against their own medians over the same window at 30-Sep-2026 (Latent View sits outside the set, so the full set's median), nearest half-turn. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = its 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same move. FLAGGED (1-Dec regime-break rule): the stock's own multiple broke down in January-March 2026 and its trailing P/E is ${Math.abs(X.OWN_TRAIL.move).toFixed(0)}% below its own median, far more than the peers' ${Math.abs(X.FW.pe).toFixed(0)}%; windows that start after the break give ${s('1-Apr-2025')}x (from 1-Apr-2025), ${s('12 months')}x (last 12 months) and ${s('post-break')}x (from 13-Feb-2026). Other sensitivities: five-year factor (${X.F5.pe.toFixed(1)}%) ${s('Five-year')}x; mid-cap IT factor (${X.FMID.pe.toFixed(1)}%) ${s('Mid-cap')}x. Set by LATENTVIEW.val.js.`;
  ev.why = `Cross-check. ${X.MULT.ev.base}x = Latent View's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since 23-May-2022 (Screener-basis net debt: leases as debt, cash and investments netted) x (1 ${X.FW.ev.toFixed(1)}%), the peers' EV/EBITDA move over the same window, nearest half-turn (bull/bear: 75th/25th percentile x move); plus Sep-28E net cash. Set by LATENTVIEW.val.js.`;
  dcf.why = 'Tests whether cash flows support the price: 15-year FCFF, Ke 13.1% (rf 6.5%, beta 1.1, ERP 6%), terminal growth 5%, margin held at 21%, rolled forward six months. Cross-check only.';
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`LATENTVIEW.val: ${changed ? 'updated (re-run node src/model.js LATENTVIEW, then node tools/authoring/LATENTVIEW.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
