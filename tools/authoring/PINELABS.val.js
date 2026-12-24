// Pine Labs: write the derived EV/EBITDA and P/E multiples into assumptions.json. PINELABS.ctx.js derives them (own one-year-forward
// multiple median over the recently-listed window, 14-May-2026 to 30-Sep-2026, on every daily close, x the peers' move against their
// own medians over the same window; nearest half-turn; bull = no move, bear = 25th percentile x move). This script stores them, with
// the "why" text, so the engine and the Excel model carry the same target. Forward EBITDA and EPS do not depend on the multiple, but
// the own-history series uses our forecasts, so run until "unchanged".
// Usage: node tools/authoring/PINELABS.val.js (also run by PINELABS.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'PINELABS', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./PINELABS.ctx')];
  const X = require('./PINELABS.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ev = as.valuation.blend.methods.find(m => m.key === 'ev'), pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const names = X.USED.map(X.shortName).join(', ');
  const evWhy = `How the street values Pine Labs: an enterprise multiple on FY28E/Sep-28E (MOSL 25x FY28E EV/EBITDA, Morgan Stanley 28x FY28E EV/EBITDA, Jefferies 24x Sep-28E EV/EBIT; Emkay and ICICI Securities use a DCF). House rule (PLAYBOOK §4/§7c, recently-listed rule): own one-year-forward EV/EBITDA (reported EBITDA, after the ESOP charge) on every daily close from 14-May-2026 (six months after listing) to 30-Sep-2026 has a median of ${X.n1(X.EVW.med)}x (25th percentile ${X.n1(X.EVW.p25)}x, ${X.EVW.n} daily closes; ${X.EVWk.n} weekly closes would give ${X.n1(X.EVWk.med)}x); the peers (${names}) trade ${X.pc1(X.secEv)} against their own medians over the same window, so the base multiple is ${X.n1(X.EVW.med)}x × ${X.n2(X.kEv)} = ${X.evMULT.base}x to the nearest half-turn (bull ${X.evMULT.bull}x with no sector move; bear ${X.evMULT.bear}x = 25th percentile × move). Applied to Sep-28E EBITDA of ₹${X.n0(X.ebitdaSep)} cr plus net cash at the target date.`;
  const peWhy = `Cross-check: own forward P/E median over the same window ${X.n1(X.PEW.med)}x × the P/E move of ${X.USEDPE.map(X.shortName).join(', ')} (${X.pc1(X.secPe)}; Paytm excluded, P/E above 100x) = ${X.peMULT.base}x Sep-28E EPS of ₹${X.n2(X.epsSep)}.`;
  const same = (m, k) => ['base', 'bull', 'bear'].every(c => m.multiple?.[c] === k[c]);
  const changed = !same(ev, X.evMULT) || !same(pe, X.peMULT) || ev.why !== evWhy || pe.why !== peWhy;
  if (changed) {
    ev.multiple = { ...X.evMULT }; ev.why = evWhy;
    pe.multiple = { ...X.peMULT }; pe.why = peWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`PINELABS.val: updated. EV ${JSON.stringify(X.evMULT)} P/E ${JSON.stringify(X.peMULT)}. Re-run node src/model.js PINELABS, then node tools/authoring/PINELABS.js.`);
  } else console.log(`PINELABS.val: unchanged. EV ${JSON.stringify(X.evMULT)} P/E ${JSON.stringify(X.peMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
