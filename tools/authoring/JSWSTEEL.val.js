// JSW Steel: write the derived SOTP inputs into assumptions.json. JSWSTEEL.ctx.js derives the EV/EBITDA multiple (own
// one-year-forward EV/EBITDA median since Apr-2021, trough years out, × the steel EV/EBITDA move vs five-year medians;
// bull = no move; bear = 25th percentile × move; nearest half-turn), the JSW JFE JV stake (50% at JFE's price; base less
// 20%, bull at the price, bear at 50% of the JV's book net assets), the JSW Energy stake at the 30-Sep-2026 close (base
// less 20%, bull at market, bear less 30%) and the P/E cross-check multiple. The multiples and adjustments do not change
// EPS or EBITDA, so one pass converges; the next `node src/model.js JSWSTEEL` carries them into the report and Excel.
// Usage: node tools/authoring/JSWSTEEL.val.js (also run by JSWSTEEL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JSWSTEEL', 'research', 'assumptions.json');
const CL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const JSWE = { name: 'JSW Energy', sym: 'JSWENERGY', shares: 10.16055, book: 4792 }; // AR FY26 consolidated note 11: 101,605,500 shares, FVOCI ₹4,792 cr

function syncVal() {
  delete require.cache[require.resolve('./JSWSTEEL.ctx')];
  const X = require('./JSWSTEEL.ctx');
  const { MULT, OWN, sectorMv, PEMULT, PEOWN, SENSMV, JV, JVADJ, n0, n1, USED, shortName, evMove, peTroughFy, evTroughFy, pc1 } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts, r0 = v => Math.round(v);
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 (EV less investments at book and, from 27-Mar-2026, the JFE JV stake; forward consolidated EBITDA, with BPSL added back before the JV; ${evTroughFy.join(', ')} left out as a trough): median ${n1(OWN.med)}x, × the steel move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Jindal Steel and Lloyds Metals excluded as distorted) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of P.filter(p => p.seg || p.unalloc)) { p.multiple = { ...MULT }; p.note = why; }
  const jv = P.find(p => /JFE Steel JV/.test(p.name)), st = P.find(p => /JSW Energy/.test(p.name));
  jv.adj = { ...JVADJ };
  jv.metricLabel = `JFE paid ₹7,875 cr for 25% (Mar-2026) and ₹7,875 cr for another 25% (Jun-2026): ₹${n0(JV.value)} cr for 50%, ₹${n0(JV.price100)} cr for 100%. JSW owns 82.65% of Piombino Steel, which holds the other 50%: look-through 41.3% = ₹${n0(JV.ours)} cr; less 20% (bull at the price; bear at 41.3% of the JV's Mar-26 book net assets, ₹${n0(JV.bookNet)} cr). Carried at nil in JSW's books`;
  jv.note = 'Unconsolidated since 27-Mar-2026, so neither its EBITDA nor its ~₹25,000 cr of debt is in our consolidated numbers. PLAYBOOK §7c holding discount of 20% for a stake in an operating company.';
  const mvE = JSWE.shares * CL[JSWE.sym];
  st.adj = { base: r0(mvE * 0.8 - JSWE.book), bull: r0(mvE - JSWE.book), bear: r0(mvE * 0.7 - JSWE.book) };
  st.metricLabel = `${n1(JSWE.shares)} cr JSW Energy shares × ₹${CL[JSWE.sym].toFixed(2)} = ₹${n0(mvE)} cr at the 30-Sep-2026 close; less 20% (bull 0%, bear 30%), minus Mar-26 fair value ₹${n0(JSWE.book)} cr already inside net debt`;
  st.note = 'PLAYBOOK §7c: listed stakes in an operating company at the 30-Sep-2026 market value less 20% (BAJAJ-AUTO / M&M precedent).';
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Indian steel (EV/EBITDA on FY28E). Consolidated adjusted EBITDA on Sep-28E × ${MULT.base}x, less net debt at Sep-27E and minorities, plus 50% of the JSW JFE JV at JFE's price less 20% and the JSW Energy stake at market less 20%. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on EPS to owners (FY26 before the BPSL gain; ${peTroughFy.join(', ')} left out as trough years): median ${n1(PEOWN.med)}x, × the steel P/E move vs five-year medians (${pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`JSWSTEEL.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}, JV ${JSON.stringify(jv.adj)}, JSW Energy ${JSON.stringify(st.adj)}. Re-run node src/model.js JSWSTEEL, then node tools/authoring/JSWSTEEL.js.`); }
  else console.log(`JSWSTEEL.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal, JSWE };
if (require.main === module) syncVal();
