// Adani Power: write the derived valuation inputs into assumptions.json. ADANIPOWER.ctx.js derives the EV/EBITDA
// multiple (own one-year-forward EV/EBITDA median from 1-Apr-2024, the turnaround window, × the ten Power peers' EV/EBITDA
// move over the same window; bull/bear = 75th/25th percentile × move; nearest half-turn), the 24% JPVL stake at the
// 30-Sep-2026 close (base less 20%, bull at market, bear less 30%) and the P/E cross-check multiple. Multiples and
// adjustments do not change EBITDA or EPS, so one pass converges; the next `node src/model.js ADANIPOWER` carries them in.
// Usage: node tools/authoring/ADANIPOWER.val.js (also run by ADANIPOWER.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ADANIPOWER', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./ADANIPOWER.ctx')];
  const X = require('./ADANIPOWER.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, JPVL, JPADJ, n0, n1, n2, SET, shortName, EVMV, pc1 } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const peers = SET.map(s => `${shortName(s)} ${pc1(EVMV[s].mv)}`).join(', ');
  const why = `Own one-year-forward EV/EBITDA from 1-Apr-2024 (turnaround rule: FY24 was the first full year at the new earnings level after Godda started; EV incl. perpetual securities and minorities, less cash and investments; forward continuing operating EBITDA): median ${n1(OWN.med)}x (${OWN.n} weekly closes), × the ten Power peers' EV/EBITDA move over the same window (${peers}; median ${pc1(sectorMv)}) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = 75th percentile ${n1(OWN.p75)}x × move; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  const op = P.find(p => p.seg === 'power');
  op.multiple = { ...MULT }; op.note = why;
  const jp = P.find(p => /JPVL/.test(p.name));
  jp.adj = { ...JPADJ };
  jp.metricLabel = `${n2(JPVL.sh)} cr JPVL shares × ₹${JPVL.px.toFixed(2)} = ₹${n0(JPVL.mv)} cr at the 30-Sep-2026 close; less 20% (bull 0%, bear 30%). Bought for ₹${n0(JPVL.cost)} cr in Q1FY27; the payment is inside our FY27E capex and net debt`;
  jp.note = 'Associate (24%), not consolidated, so its EBITDA and debt are outside ours. PLAYBOOK §7c: listed stakes in an operating company at the 30-Sep-2026 market value less 20%. The 11.49% of Prayagraj Power (unlisted, bought with Churk for ₹1,200 cr) is given no separate value.';
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Adani Power (EV/EBITDA: JM and PL 18x Sep-28E, MOFSL 16x FY29E). Continuing operating EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E and minorities, plus the 24% JPVL stake at market less 20%. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E from 1-Apr-2024 on EPS to owners before prior-period items: median ${n1(PEOWN.med)}x, × the ten peers' P/E move over the same window (${pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS (bull ${PEMULT.bull}x = 75th percentile × move; bear ${PEMULT.bear}x = 25th percentile × move).`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`ADANIPOWER.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}, JPVL ${JSON.stringify(jp.adj)}. Re-run node src/model.js ADANIPOWER, then node tools/authoring/ADANIPOWER.js.`); }
  else console.log(`ADANIPOWER.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
