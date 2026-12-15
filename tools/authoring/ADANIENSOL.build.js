// Adani Energy Solutions: turn the bottom-up segment build (assumptions.json segBuild) into the engine's segment
// growth / margin inputs, and set the capex line so that capex + the working-capital build equals the guided spend.
// Why the capex step: the engine holds operating working capital at FY26's share of revenue (~69%), and most of
// AESL's working capital is SCA financial assets (transmission and smart-meter construction booked as receivables,
// not fixed assets). Booking the full guided capex as well would count that construction twice.
// Idempotent: run before `node src/model.js ADANIENSOL` (ADANIENSOL.js runs it through ADANIENSOL.val.js).
// Usage: node tools/authoring/ADANIENSOL.build.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'ADANIENSOL', 'research', 'assumptions.json');
const r4 = v => Math.round(v * 10000) / 10000;

function segPaths(B) {
  const t = B.trans, s = B.sm;
  return {
    trans: { rev: t.opRev.map((v, i) => v + t.scaRev[i]), eb: t.opRev.map((v, i) => v * t.opMarginPct / 100 + t.scaRev[i] * t.scaMarginPct / 100 - t.csr[i]) },
    dist: { rev: B.dist.rev, eb: B.dist.ebitda },
    sm: { rev: s.opRev.map((v, i) => v + s.scaRev[i]), eb: s.opRev.map((v, i) => v * s.opMarginPct / 100 + s.scaRev[i] * s.scaMarginPct / 100) },
    esp: { rev: B.esp.rev, eb: B.esp.ebitda },
    oth: { rev: B.oth.rev, eb: B.oth.rev.map(v => v * B.oth.marginPct / 100) },
  };
}

// FY26 operating working capital as the engine computes it: (other assets − cash) − other liabilities, ÷ sales
function owcPct26() {
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ADANIENSOL', 'screener.json'), 'utf8'));
  const bs = S.tables['balance-sheet'], pl = S.tables['profit-loss'];
  const j = bs.periods.indexOf('Mar 2026'), k = pl.periods.indexOf('Mar 2026');
  const cash = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents']['Mar 2026'];
  return ((bs.rows['Other Assets'][j] - cash) - bs.rows['Other Liabilities'][j]) / pl.rows.Sales[k] * 100;
}

function build() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify([as.segments, as.capex]);
  const P = segPaths(as.segBuild);
  let sales26 = 0;
  for (const sg of as.segments) {
    const p = P[sg.key];
    sales26 += sg.base;
    sg.growth = p.rev.map((v, i) => r4((v / (i ? p.rev[i - 1] : sg.base) - 1) * 100));
    sg.revPct = [100, 100, 100];
    sg.marginPct = p.eb.map((e, i) => r4(e / p.rev[i] * 100));
  }
  const owc = owcPct26() / 100;
  const sales = [0, 1, 2].map(i => Object.values(P).reduce((s, p) => s + p.rev[i], 0));
  const dOwc = sales.map((v, i) => owc * (v - (i ? sales[i - 1] : sales26)));
  as.capex = as.capexGuided.map((g, i) => Math.round(g - dOwc[i]));
  as._capexBuild = { owcPctFY26: Math.round(owc * 1000) / 10, sales: sales.map(Math.round), owcBuild: dOwc.map(Math.round), guided: as.capexGuided, capex: as.capex };
  const changed = JSON.stringify([as.segments, as.capex]) !== before;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`ADANIENSOL.build: ${changed ? 'updated' : 'unchanged'}. Sales ${sales.map(Math.round).join('/')}; EBITDA ${[0, 1, 2].map(i => Math.round(Object.values(P).reduce((s, p) => s + p.eb[i], 0))).join('/')}; OWC ${(owc * 100).toFixed(1)}% → build ${dOwc.map(Math.round).join('/')}; capex ${as.capex.join('/')}`);
  return { changed, P };
}

module.exports = { build, segPaths };
if (require.main === module) build();
