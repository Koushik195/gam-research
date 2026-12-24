// Paytm: write the derived P/E (primary) and EV/EBITDA (cross-check) multiples into assumptions.json. PAYTM.ctx.js derives them (own
// one-year-forward multiple median over the turnaround window, 1-Apr-2026 to 30-Sep-2026, on every weekly close, x the peers' move
// against their own medians over the same window; nearest half-turn; bull = no move, bear = 25th percentile x move). This script stores
// them, with the "why" text, so the engine and the Excel model carry the same target. The own-history series uses our forecasts, so run
// until "unchanged".
// Usage: node tools/authoring/PAYTM.val.js (also run by PAYTM.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'PAYTM', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./PAYTM.ctx')];
  const X = require('./PAYTM.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ev = as.valuation.blend.methods.find(m => m.key === 'ev'), pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const names = X.USEDPE.map(X.shortName).join(', ');
  const peWhy = `How the street values Paytm: of the four brokers whose method we could find, two use P/E (Macquarie 45x FY28E EPS; Motilal Oswal 20x FY32E profit discounted to FY28E), one EV/EBITDA (JM Financial 40x FY28E) and one a DCF (Emkay). House rule (PLAYBOOK §4/§7c, turnaround rule): Paytm lost money every year to FY25 and FY26 was its first full profit year, so the own window starts on 1-Apr-2026; its one-year-forward P/E on every weekly close from then to 30-Sep-2026 has a median of ${X.n1(X.PEW.med)}x (25th percentile ${X.n1(X.PEW.p25)}x, ${X.PEW.n} closes); the peers (${names}) trade ${X.pc1(X.secPe)} against their own P/E medians over the same window, so the base multiple is ${X.n1(X.PEW.med)}x × ${X.n2(X.kPe)} = ${X.peMULT.base}x to the nearest half-turn (bull ${X.peMULT.bull}x with no sector move; bear ${X.peMULT.bear}x = 25th percentile × move). Applied to Sep-28E EPS of ₹${X.n2(X.epsSep)}. Flag: the window straddles NPCI's 15-Sep-2026 UPI MDR notification (a regime break); the post-break multiple is a sensitivity row.`;
  const evWhy = `Cross-check: own forward EV/EBITDA median over the same window ${X.n1(X.EVW.med)}x × the EV/EBITDA move of the same peers (${X.pc1(X.secEv)}) = ${X.evMULT.base}x Sep-28E EBITDA of ₹${X.n0(X.ebitdaSep)} cr, plus own net cash at the target date.`;
  const same = (m, k) => ['base', 'bull', 'bear'].every(c => m.multiple?.[c] === k[c]);
  const changed = !same(ev, X.evMULT) || !same(pe, X.peMULT) || ev.why !== evWhy || pe.why !== peWhy;
  if (changed) {
    ev.multiple = { ...X.evMULT }; ev.why = evWhy;
    pe.multiple = { ...X.peMULT }; pe.why = peWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`PAYTM.val: updated. P/E ${JSON.stringify(X.peMULT)} EV ${JSON.stringify(X.evMULT)}. Re-run node src/model.js PAYTM, then node tools/authoring/PAYTM.js.`);
  } else console.log(`PAYTM.val: unchanged. P/E ${JSON.stringify(X.peMULT)} EV ${JSON.stringify(X.evMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
