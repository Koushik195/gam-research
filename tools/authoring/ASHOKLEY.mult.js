// Ashok Leyland (ASHOKLEY): write the derived multiples into assumptions.json. ASHOKLEY.ctx.js derives them (house rule:
// own one-year-forward EV/EBITDA of the standalone business since the turnaround break (1-Apr-2023) x the auto-OEM peers'
// EV/EBITDA move over the same window, nearest half-turn; the SOTP adds HLF at its listed-proxy value less 20%, less the
// Switch UK debt AL guarantees and the remaining OHM losses, carried as an implied multiple of each case's Sep-28E EBITDA;
// P/E cross-check the same way on forward P/E). The implied multiples depend on scenario EBITDA, so run until "unchanged".
// Usage: node tools/authoring/ASHOKLEY.mult.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ASHOKLEY', 'research', 'assumptions.json');

function syncMult() {
  delete require.cache[require.resolve('./ASHOKLEY.ctx')];
  const X = require('./ASHOKLEY.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ms = as.valuation.blend.methods, ev = ms.find(m => m.key === 'ev'), pe = ms.find(m => m.key === 'pe');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const evWhy = `How the street values Ashok Leyland: a sum of the parts with the standalone business on FY28E/Sep-28E EV/EBITDA (12-15x; 7 of 11 brokers with a disclosed method) plus Hinduja Leyland Finance (Rs10-17 a share) and net cash. Operating multiple ${X.MULT.base}x (bull ${X.MULT.bull}x, bear ${X.MULT.bear}x) derived in ASHOKLEY.ctx.js: own one-year-forward EV/EBITDA median since the turnaround break (1-Apr-2023 to 30-Sep-2026, ${X.EVS.n} weekly closes: ${X.n1(X.EVS.med)}x) x the auto-OEM peers' EV/EBITDA move against their own medians over the same window (${X.pc1(X.secEv)}). The engine has no SOTP for a volume model, so the SOTP is carried as an implied multiple: operating multiple + (HLF at the NDL Ventures listed proxy less 20%, Rs${X.n0(X.HLF_VAL)} cr, minus its Rs${X.n0(X.HLF_BOOK)} cr cost already in treasury; minus the Rs${X.n0(X.OPT)} cr Switch UK debt AL guarantees and is repaying; minus Rs${X.n0(X.OHM_PV)} cr of OHM losses to breakeven = Rs${X.n0(X.UPLIFT)} cr) / Sep-28E EBITDA; treasury (net cash plus other subsidiaries at cost) is added by the engine. Written by ASHOKLEY.mult.js.`;
  const peWhy = `Cross-check: own one-year-forward P/E median since the turnaround break (${X.n1(X.PES.med)}x) x the auto-OEM peers' P/E move over the same window (${X.pc1(X.secPe)}), nearest half-turn, on standalone Sep-28E EPS. HLF and the subsidiaries are not added (standalone EPS carries no HLF profit; the historical P/E already reflects them in the price). Written by ASHOKLEY.mult.js.`;
  const changed = !same(ev.multiple, X.IMPL) || !same(pe.multiple, X.PEM) || ev.why !== evWhy || pe.why !== peWhy;
  if (changed) {
    ev.multiple = X.IMPL; pe.multiple = X.PEM; ev.why = evWhy; pe.why = peWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`ASHOKLEY.mult: updated. EV/EBITDA operating ${JSON.stringify(X.MULT)}, implied SOTP ${JSON.stringify(X.IMPL)}, P/E ${JSON.stringify(X.PEM)}. Re-run node src/model.js ASHOKLEY, then this script.`);
  } else console.log(`ASHOKLEY.mult: unchanged. Operating ${X.MULT.base}x (implied ${X.IMPL.base}x), P/E ${X.PEM.base}x; target ₹${X.V.tp} (${X.V.upside.toFixed(1)}%)`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
