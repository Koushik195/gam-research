// DCMSHRIRAM: write the derived valuation inputs into assumptions.json (group EV/EBITDA multiple on every segment part and the
// unallocated line, MAT-credit value, P/E cross-check multiple, and the 'why' texts). The forward history uses our FY27E-28E
// numbers, so re-run after any forecast change. Usage: node tools/authoring/DCMSHRIRAM.mult.js, then node src/model.js DCMSHRIRAM
// (repeat until "unchanged").
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'DCMSHRIRAM', 'research', 'assumptions.json');

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const m of ['./DCMSHRIRAM.ctx', './DCMSHRIRAM.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./DCMSHRIRAM.ctx2');
  delete process.env.TP_NOCHECK;
  const { n1, pc1, pc2, HB, HP, HPR, FMH, MULT, PEM, FWDFY, SET_EV, SET_PE, MOVES, SETS, MAT, troughRows, shortName, FAC } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const fy24 = troughRows.find(t => t.fy === 'FY24');
  const setTxt = m => SETS.base.map(s => `${shortName(s)} ${pc1(MOVES[s][m])}`).join(', ');
  for (const p of as.valuation.parts) if (p.multiple) p.multiple = { ...MULT };
  const mat = as.valuation.parts.find(p => /MAT/.test(p.name)); mat.adj = { base: MAT.pv, bull: MAT.pv, bear: MAT.pv };
  const ev = as.valuation.blend.methods.find(m => m.key === 'sotp'), pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  ev.why = `No sell-side note on DCM Shriram dated in the 18 months to 30-Sep-2026 could be found; the last dated method (Ventura, Aug-2023) is EV/EBITDA on the whole group. The company's own trading history exists only for the group, so we apply one EV/EBITDA multiple to Sep-28E EBITDA (½ FY28E + ½ FY29E), segment by segment, less net debt at Sep-27E. ${MULT.base}x = DCM Shriram's ${n1(HB.med)}x median one-year-forward EV/EBITDA since 1-Apr-2021 (every weekly close plus the 30-Sep close, ${HB.n} points; EV = price x 15.594 cr shares + Screener net debt of the last March balance sheet; EBITDA = Screener operating profit of the next full year, GAM FY27E-28E; by forward year ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}; no trough years on EBITDA: FY24's ₹991 cr was ${Math.round(fy24.ebRatio * 100)}% of FY22's ₹1,796 cr, above the 50% line) x the chemicals set's five-year EV/EBITDA move (${setTxt('ev')}; median ${pc2(SET_EV)}; the set of the published GRASIM report less DCM Shriram; Chemplast Sanmar excluded as distorted) = ${n1(X.derived)}x, nearest half-turn. No blend with DCM Shriram's own move and no growth adjustment. Bull ${MULT.bull}x / bear ${MULT.bear}x = 75th / 25th percentile (${n1(HB.p75)}x / ${n1(HB.p25)}x) x the same factor. Plus the ₹376 cr MAT credit at present value (₹${MAT.pv} cr), less the DNV minority (₹21 cr).`;
  pe.multiple = { ...PEM };
  pe.why = `Relative cross-check on earnings. Median one-year-forward P/E since 1-Apr-2021 on EPS before one-offs (FY26 ₹40.55, not the reported ₹54.73 that includes the ₹239 cr deferred-tax credit): ${n1(HP.med)}x on ${HP.n} weekly points, FY24 left out under the house trough rule (FY24 EPS ₹28.67 = ${Math.round(fy24.epsRatio * 100)}% of FY22's ₹68.45). On reported EPS ${n1(HPR.med)}x (house forwardMedian, every fifth week: ${n1(FMH.median)}x). x the chemicals set's P/E move (${pc2(SET_PE)}, same five names) = ${n1(X.derivedPe)}x → ${PEM.base}x on Sep-28E EPS. Caveat: the history was earned at a 34-36% tax rate; forecasts are at 25.17% (section 115BAA), which flatters this cross-check by ~15%.`;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  const changed = before !== JSON.stringify(as.valuation);
  console.log(changed ? `DCMSHRIRAM.mult: updated EV ${JSON.stringify(MULT)} P/E ${JSON.stringify(PEM)} MAT ${MAT.pv}. Re-run node src/model.js DCMSHRIRAM, then this script again.` : `DCMSHRIRAM.mult: unchanged. EV ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEM)}, MAT ${MAT.pv}`);
  return { changed };
}
module.exports = { syncMult };
if (require.main === module) syncMult();
