// IGIL: write the derived multiples into assumptions.json (INDGN.val.js pattern). IGIL.mult.js derives them from IGI's own
// one-year-forward P/E and EV/EBITDA since 20-Jun-2025 (six months after the 20-Dec-2024 listing) x the consumer/jewellery set's
// move over the same window (TITAN.ctx.js set), nearest half-turn; bull = 75th percentile x move, bear = 25th. The history uses
// our FY27E/FY28E EPS and EBITDA, which do not depend on the multiples, so one pass converges; the next `node src/model.js IGIL`
// carries them through. Usage: node tools/authoring/IGIL.val.js   (also run by IGIL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'IGIL', 'research', 'assumptions.json');

function syncMultiples() {
  for (const k of Object.keys(require.cache)) if (/IGIL\.mult/.test(k)) delete require.cache[k];
  const X = require('./IGIL.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), dcf = ms.find(m => m.key === 'dcf'), f = x => x.toFixed(1), s = key => X.SENS.find(r => r.k.startsWith(key)).m;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.why = `P/E on one-year-forward earnings is how Indian brokers value listed services franchises; none of the IGI notes we could see states another method. ${X.MULT.pe.base}x = IGI's own ${f(X.HB.med)}x median one-year-forward P/E since 20-Jun-2025 (weekly closes from six months after the 20-Dec-2024 listing; ${X.HB.n} points; no trough years) x (1 ${X.FW.pe.toFixed(1)}%), the median move of the consumer/jewellery set (Titan, Kalyan, DMart, Trent, Metro Brands, Bata, Page; TITAN.ctx.js) against their own medians over the same window at 30-Sep-2026, nearest half-turn (thin-peer rule: no listed certification lab). Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = its 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same move. Sensitivities: jewellers only (${X.FJEW.pe.toFixed(1)}%) ${s('Jewellers')}x; capital-market set (${X.FCAP.pe.toFixed(1)}%) ${s('Capital-market')}x; rating agencies (${X.FRAT.pe.toFixed(1)}%) ${s('Credit-rating')}x; IPO months included ${s('IPO months')}x; no factor ${s('No sector')}x. Set by IGIL.val.js.`;
  ev.why = `Cross-check. ${X.MULT.ev.base}x = IGI's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since 20-Jun-2025 (net cash incl. all bank deposits, leases as debt) x (1 ${X.FW.ev.toFixed(1)}%), the set's EV/EBITDA move over the same window, nearest half-turn (bull/bear: 75th/25th percentile x move); plus Sep-28E net cash. Set by IGIL.val.js.`;
  dcf.why = 'Tests whether cash flows support the price: 15-year FCFF, Ke 12.5% (rf 6.5%, beta 1.0, ERP 6%), terminal growth 6%, margin fading to 58%, rolled forward six months. Cross-check only.';
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`IGIL.val: ${changed ? 'updated (re-run node src/model.js IGIL, then node tools/authoring/IGIL.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
