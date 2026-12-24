// INOXWIND: write the derived multiples into assumptions.json. INOXWIND.ctx.js derives the P/E multiple (own one-year-forward P/E
// median since the 1-Apr-2025 turnaround break on realised attributable EPS x the electrical-equipment / capital-goods peers' same-window move,
// set per BHEL.ctx.js, nearest half-turn; bull = own median, bear = own 25th percentile x the move) and the EV/EBITDA cross-check
// multiple. The forward P/E uses our FY27E-FY29E EPS, which do not depend on the multiples, so one pass converges; the next
// `node src/model.js INOXWIND` carries them into the report.
// Usage: node tools/authoring/INOXWIND.val.js [--debug]  (also run by INOXWIND.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'INOXWIND', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./INOXWIND.ctx')];
  delete require.cache[require.resolve('./INOXWIND.ctx2')];
  const X = require('./INOXWIND.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const changed = !same(pe.multiple, X.MULT) || !same(ev.multiple, X.evMULT);
  if (changed) {
    pe.multiple = { ...X.MULT }; ev.multiple = { ...X.evMULT };
    pe.why = ev.why = 'Set by INOXWIND.val.js (derived; see the valuation chapter).';
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`INOXWIND.val: updated. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}. Re-run node src/model.js INOXWIND, then node tools/authoring/INOXWIND.js.`);
  } else console.log(`INOXWIND.val: unchanged. P/E ${JSON.stringify(X.MULT)}, EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return { changed, X };
}

module.exports = { syncMultiples };
if (require.main === module) {
  const { X } = syncMultiples();
  if (process.argv.includes('--debug')) {
    const r = o => JSON.stringify(o, (k, v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v));
    console.log('OWN', r(X.OWN), 'W', X.OWNW.med, 'w24', X.OWN24.med, 'w23', X.OWN23.med, 'r12', X.OWN12.med, 'post', r(X.OWNPOST), 'start', X.START, 'FM', X.FM.median, X.FM.troughYears);
    console.log('byFY', [2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${X.byFY(y).med}`).join(' '), 'now', X.n1(X.fwd27), X.n1(X.fwdNow), X.n1(X.sepNow), 'trail', X.n1(X.trailPe));
    console.log('dr5', r(X.dr5), '\nsector5', r(X.sector5), 'evMove', r(X.sectorEvS), 'S', r(X.drS), 'sectorS', r(X.sectorS), r(X.subsets));
    console.log('ALT', r(X.ALT), '\naltTp', r(X.altTp), '\nEV', r(X.EVS), r(X.evMULT), 'epsSep', r(X.epsSep), 'DCFALT', r(X.DCFALT), 'pre', r(X.OWNPRE));
    console.log('tp', X.V.tp, 'up', X.V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'n', X.nBuy, X.nHold, X.nSell, X.nNd, 'stMult', X.stMult, 'dcf', X.mv('dcf').value.toFixed(1), 'ev', X.mv('ev').value.toFixed(1));
  }
}
