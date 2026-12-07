// Tata Motors Ltd (TMCV): write the derived multiples into assumptions.json. TMCV.ctx.js derives them (house rule:
// own one-year-forward EV/EBITDA of the standalone operations since listing x the auto-OEM peers' EV/EBITDA move
// over the same window, nearest half-turn; the SOTP adds the Tata Capital stake at market less 20% and is carried
// as an implied multiple of each case's Sep-28E EBITDA; P/E cross-check the same way on forward P/E). The implied
// multiples depend on scenario EBITDA, so run until "unchanged". Usage: node tools/authoring/TMCV.mult.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'TMCV', 'research', 'assumptions.json');

function syncMult() {
  delete require.cache[require.resolve('./TMCV.ctx')];
  const X = require('./TMCV.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ms = as.valuation.blend.methods, ev = ms.find(m => m.key === 'ev'), pe = ms.find(m => m.key === 'pe');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const evWhy = `How the street values TMCV: a sum of the parts with the standalone business (incl. Tata Cummins) on FY28E/Sep-28E EV/EBITDA (12-14x), the Tata Capital stake separately and net cash. Operating multiple ${X.MULT.base}x (bull ${X.MULT.bull}x, bear ${X.MULT.bear}x) derived in TMCV.ctx.js: own one-year-forward EV/EBITDA median since listing (${X.n1(X.EVS.med)}x, 17-Nov-2025 to 30-Sep-2026, every close) x the auto-OEM peers' EV/EBITDA move against their medians over the same window (${X.pc1(X.secEv)}). The engine has no SOTP for a volume model, so the SOTP is carried as an implied multiple: operating multiple + (Tata Capital ${X.n1(X.TC_SH * 10)} mn shares at the 30-Sep close less 20%, minus their Rs${X.n0(X.TC_BOOK)} cr book value already in treasury = Rs${X.n0(X.TC_UPLIFT)} cr) / Sep-28E EBITDA; treasury (net cash with other strategic investments at book) is added by the engine. Iveco is not included (deal not closed at 30-Sep-2026; valued at cost). Written by TMCV.mult.js.`;
  const peWhy = `Cross-check: own one-year-forward P/E median since listing (${X.n1(X.PES.med)}x) x the auto-OEM peers' P/E move over the same window (${X.pc1(X.secPe)}), nearest half-turn. Includes the Tata Capital stake and net cash implicitly. Written by TMCV.mult.js.`;
  const changed = !same(ev.multiple, X.IMPL) || !same(pe.multiple, X.PEM) || ev.why !== evWhy || pe.why !== peWhy;
  if (changed) {
    ev.multiple = X.IMPL; pe.multiple = X.PEM; ev.why = evWhy; pe.why = peWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`TMCV.mult: updated. EV/EBITDA operating ${JSON.stringify(X.MULT)}, implied SOTP ${JSON.stringify(X.IMPL)}, P/E ${JSON.stringify(X.PEM)}. Re-run node src/model.js TMCV, then this script.`);
  } else console.log(`TMCV.mult: unchanged. Operating ${X.MULT.base}x (implied ${X.IMPL.base}x), P/E ${X.PEM.base}x; target ₹${X.V.tp} (${X.V.upside.toFixed(1)}%)`);
  return { changed };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
