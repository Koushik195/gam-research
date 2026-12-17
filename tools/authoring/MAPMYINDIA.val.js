// MAPMYINDIA: write the derived multiples into assumptions.json (INDGN / IKS.val.js pattern). MAPMYINDIA.mult.js derives them
// from the stock's own one-year-forward P/E and EV/EBITDA since 21-Jun-2022 (six months after the 21-Dec-2021 listing) x the
// nine-name IT sector's move over the same window, nearest half-turn; bull = 75th percentile x move, bear = 25th. The history
// uses our FY27E/FY28E EPS and EBITDA, which do not depend on the multiples, so one pass converges; the next
// `node src/model.js MAPMYINDIA` carries them through. Usage: node tools/authoring/MAPMYINDIA.val.js (also run by MAPMYINDIA.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'MAPMYINDIA', 'research', 'assumptions.json');

function syncMultiples() {
  for (const k of Object.keys(require.cache)) if (/MAPMYINDIA\.mult/.test(k)) delete require.cache[k];
  const X = require('./MAPMYINDIA.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pe = ms.find(m => m.key === 'pe'), ev = ms.find(m => m.key === 'ev'), dcf = ms.find(m => m.key === 'dcf'), f = x => x.toFixed(1), s = key => X.SENS.find(r => r.k.includes(key)).m;
  pe.multiple = { ...X.MULT.pe }; ev.multiple = { ...X.MULT.ev };
  pe.why = `How the brokers that disclose a method value MapmyIndia: P/E (JM Financial 22x FY28E, 5-Aug-2026; Arihant 34x FY29E, 5-Jun-2026). ${X.MULT.pe.base}x = the stock's own ${f(X.HB.med)}x median one-year-forward P/E since 21-Jun-2022 (weekly closes from six months after the 21-Dec-2021 listing, skipping the IPO months; reported EPS; ${X.HB.n} points; no trough years) x (1 ${X.FW.pe.toFixed(1)}%), the nine IT peers' median move against their own medians over the same window at 30-Sep-2026 (MapmyIndia sits outside the set, so the full set's median), nearest half-turn. Bull ${X.MULT.pe.bull}x / bear ${X.MULT.pe.bear}x = its 75th / 25th percentile (${f(X.HB.p75)}x / ${f(X.HB.p25)}x) x the same move. FLAGGED regime break: growth stalled in FY26 and the stock's own multiple fell ${Math.abs(X.OWN_MOVE).toFixed(0)}% against its median, far more than the peers' ${Math.abs(X.FW.pe).toFixed(0)}%; windows after the break give ${s('1-Apr-2025')}x (from Apr-2025), ${s('last 12 months')}x (last 12 months) and ${s('13-Feb-2026')}x (from the Q3FY26 result). Other rows: five-year IT factor ${s('Five-year')}x; auto-tech/software-product factor ${s('Auto-tech')}x. Set by MAPMYINDIA.val.js.`;
  ev.why = `Cross-check. ${X.MULT.ev.base}x = the stock's own ${f(X.HEV.med)}x median one-year-forward EV/EBITDA since 21-Jun-2022 (Screener-basis net cash) x (1 ${X.FW.ev.toFixed(1)}%), the peers' EV/EBITDA move over the same window, nearest half-turn (bull/bear: 75th/25th percentile x move); plus Sep-28E net cash. Set by MAPMYINDIA.val.js.`;
  dcf.why = `Tests whether cash flows support the price: 15-year FCFF, Ke ${(as.dcf.rf + as.dcf.beta * as.dcf.erp).toFixed(1)}% (rf ${as.dcf.rf}%, beta ${as.dcf.beta}, ERP ${as.dcf.erp}%), terminal growth ${as.dcf.terminalGrowth}%, margin fading to ${as.dcf.fadeMarginTo}%, rolled forward six months. Cross-check only.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`MAPMYINDIA.val: ${changed ? 'updated (re-run node src/model.js MAPMYINDIA, then node tools/authoring/MAPMYINDIA.js)' : 'unchanged'}. P/E ${JSON.stringify(X.MULT.pe)}, EV/EBITDA ${JSON.stringify(X.MULT.ev)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
