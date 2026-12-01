// Tata Steel: write the derived SOTP inputs into assumptions.json. TATASTEEL.ctx.js derives the EV/EBITDA multiple (own
// one-year-forward EV/EBITDA median since Apr-2021 on India-equivalent EBITDA, i.e. ex-Europe EBITDA + the street's
// Europe/India multiple ratio × Europe EBITDA; trough years out; × the steel EV/EBITDA move vs five-year medians; bull = no
// move if that is lower; bear = 25th percentile × move; nearest half-turn), the Netherlands multiple (the same × the street's
// Europe/India ratio), the UK's present value of losses to breakeven and the P/E cross-check multiple. Multiples do not
// change EBITDA or EPS; the UK value uses the DCF rate, which does not depend on them, so one pass converges. The next
// `node src/model.js TATASTEEL` carries them into the report and Excel. Usage: node tools/authoring/TATASTEEL.val.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'TATASTEEL', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./TATASTEEL.ctx')];
  const X = require('./TATASTEEL.ctx');
  const { MULT, NLMULT, OWN, R, RAT, sectorMv, PEMULT, PEOWN, SENSMV, UKADJ, n0, n1, USED, shortName, evMove, peTroughFy, evTroughFy, pc1, ukPath } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const why = `Own one-year-forward EV/EBITDA since Apr-2021 on India-equivalent EBITDA (ex-Europe EBITDA + ${n1(R * 100)}% of Europe's, the street's median Europe/India multiple ratio; EV less investments at book; ${evTroughFy.join(', ')} left out as troughs): median ${n1(OWN.med)}x, × the steel move vs five-year medians (${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}; Tata Steel itself, Jindal Steel and Lloyds Metals excluded) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move).`;
  for (const p of P.filter(p => p.seg === 'india' || p.seg === 'oth' || p.unalloc)) { p.multiple = { ...MULT }; p.note = why; }
  const nl = P.find(p => p.seg === 'nl'), uk = P.find(p => p.seg === 'uk');
  nl.multiple = { ...NLMULT };
  nl.metricLabel = `Sep-28E EBITDA × ${NLMULT.base}x (India ${MULT.base}x × ${n1(R * 100)}%)`;
  nl.note = `The street values Europe at ${n1(Math.min(...RAT.map(x => x.r)) * 100)}-${n1(Math.max(...RAT.map(x => x.r)) * 100)}% of its India multiple (median ${n1(R * 100)}%: ${RAT.map(x => `${x.broker.split(' (')[0]} ${n1(x.r * 100)}%`).join(', ')}); the same ratio is inside our own-multiple derivation, so the Netherlands is not counted twice.`;
  uk.multiple = { base: 0, bull: 0, bear: 0 };
  uk.adj = { ...UKADJ };
  uk.metricLabel = `No multiple on losses (PLAYBOOK §7c): present value at ${n1(X.wacc)}% of UK EBITDA losses from Oct-2027 until the EAF (H2 FY28E ₹${n0(-ukPath(0)[0])} cr, then breakeven); bear: −₹${n0(-ukPath(-2)[1])} cr a year to FY30E; bull: nil`;
  uk.note = 'Port Talbot runs at a loss as a rolling mill until its ~3 MTPA EAF (delayed ~12 months by the grid connection); we give no value to post-EAF profits and none to the remaining EAF spend beyond our capex forecast.';
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values Tata Steel (sum of the parts on EV/EBITDA, FY28E): India, Others and the unallocated bridge on Sep-28E EBITDA × ${MULT.base}x, the Netherlands × ${NLMULT.base}x, the UK at the present value of its losses to breakeven, less net debt at Sep-27E and minorities. ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since Apr-2021 on EPS to owners (${peTroughFy.join(', ')} left out as trough years): median ${n1(PEOWN.med)}x, × the steel P/E move vs five-year medians (${pc1(SENSMV.pe)}): ${PEMULT.base}x Sep-28E EPS. Bear = 25th percentile × move.`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`TATASTEEL.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, NL ${JSON.stringify(NLMULT)}, UK ${JSON.stringify(UKADJ)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js TATASTEEL, then node tools/authoring/TATASTEEL.js.`); }
  else console.log(`TATASTEEL.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, NL ${JSON.stringify(NLMULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
