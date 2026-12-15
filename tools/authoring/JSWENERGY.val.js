// JSW Energy: write the derived valuation inputs into assumptions.json. JSWENERGY.ctx.js derives the EV/EBITDA multiple
// (own one-year-forward EV/EBITDA median since 1-Apr-2021 × the ten Power peers' five-year EV/EBITDA move, ex JSW
// Energy; bull/bear = 75th/25th percentile × move; nearest half-turn) and the P/E cross-check multiple (own forward
// P/E on EPS before one-offs × the five-year P/E move). It also sets the promoter-warrant deduction (treasury method:
// if the value per share is above the ₹525 strike, the 4.76 cr warrants convert and bring ₹1,875 cr). Multiples do not
// change EBITDA or EPS; the warrant line depends on the last model run, so run model → this → model until unchanged.
// Usage: node tools/authoring/JSWENERGY.val.js (also run by JSWENERGY.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'JSWENERGY', 'research', 'assumptions.json');

function syncVal() {
  for (const f of ['./JSWENERGY.ctx', './JSWENERGY.ctx2']) delete require.cache[require.resolve(f)];
  const X = require('./JSWENERGY.ctx');
  const { MULT, OWN, OWNW, sectorMv, PEMULT, PEOWN, SENSMV, n1, PSET, shortName, EVMV, pc1, pc2, NCI, QIP, WAR, warAdj, V, SC, shares, eqOf, ebSep } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const P = as.valuation.parts;
  const peers = PSET.map(s => `${shortName(s)} ${pc1(EVMV[s].mv)}`).join(', ');
  const why = `Own one-year-forward EV/EBITDA since 1-Apr-2021 (no trough or turnaround: EBITDA never fell below half its prior best; EV incl. minorities and outstanding warrants, less cash and investments; equity raised after a balance sheet counted with its cash; forward Screener operating EBITDA): median ${n1(OWN.med)}x (${OWN.n} weekly closes), × the nine other Power peers' five-year EV/EBITDA move (${peers}; median ${pc2(sectorMv)}) = ${n1(OWN.med * (1 + sectorMv / 100))}x → ${MULT.base}x (bull ${MULT.bull}x = 75th percentile ${n1(OWN.p75)}x × move; bear ${MULT.bear}x = 25th percentile ${n1(OWN.p25)}x × move). Structural break flagged (the 2023-2025 acquisitions tripled EBITDA; house practice: base on the rule, post-break window as a sensitivity): since Apr-2025 the median is ${n1(OWNW.post.med)}x (× same-window peer move ${pc2(SENSMV.post)} = ${X.half(OWNW.post.med * (1 + SENSMV.post / 100))}x).`;
  P.filter(p => p.seg).forEach(p => { p.multiple = { ...MULT }; p.note = why; });
  P.find(p => /minorities/.test(p.name)).adj = { base: -NCI, bull: -NCI, bear: -NCI };
  P.find(p => /QIP/.test(p.name)).adj = { base: QIP, bull: QIP, bear: QIP };
  // warrants: equity before the warrant line, per scenario, from the last model run
  const wp = P.find(p => /warrants/.test(p.name)), old = wp.adj || { base: 0, bull: 0, bear: 0 };
  const sotpPs = sc => (sc === 'base' ? V.blend.methods[0].value : SC[sc].blend.methods[0].value);
  const multOld = sc => (V.sotp.parts.find(p => p.mult > 0)?.mult); // base multiple used in the last run
  const eqPre = { base: eqOf(MULT.base * ebSep) };
  for (const sc of ['bull', 'bear']) eqPre[sc] = sotpPs(sc) * shares - old[sc];
  wp.adj = Object.fromEntries(Object.entries(eqPre).map(([sc, e]) => [sc, Math.round(warAdj(e))]));
  wp.note = `4.76 cr warrants issued to the promoter group on 21-Jan-2026 at ₹525 (25% paid; ₹${WAR.cashIn.toLocaleString('en-IN')} cr due on conversion, within 18 months). Treasury method: where equity value per share exceeds ₹525 the warrants convert, adding ₹${WAR.cashIn.toLocaleString('en-IN')} cr and 4.76 cr shares; the line is the resulting loss of value to existing shares (base multiple in the last run ${multOld('base')}x).`;
  const M0 = as.valuation.blend.methods;
  M0.find(m => m.key === 'sotp').why = `How the street values JSW Energy (EV/EBITDA on FY28E: Jefferies 15x; PL 12-15x, HDFC Securities 11-12x and MOFSL 9.5-12.5x by segment; ICICI Securities SoTP). Screener operating EBITDA by segment on Sep-28E × ${MULT.base}x, less net debt at Sep-27E and minorities at Mar-26 book (₹${NCI.toLocaleString('en-IN')} cr), plus the ₹${QIP.toLocaleString('en-IN')} cr QIP cash of May-2026 (after our Mar-26 base), less the promoter warrants (treasury method). ${why}`;
  const pe = M0.find(m => m.key === 'pe');
  pe.multiple = { ...PEMULT };
  pe.why = `Own one-year-forward P/E since 1-Apr-2021 on EPS to owners before one-offs (exceptional items and the ₹1,016 cr of FY26 deferred-tax assets recognised on past losses removed; our FY27E/FY28E for recent dates): median ${n1(PEOWN.med)}x (${PEOWN.n} weekly closes; range ${n1(PEOWN.min)}-${n1(PEOWN.max)}x), × the nine other Power peers' five-year P/E move (${pc2(SENSMV.pe5)}) = ${PEMULT.base}x Sep-28E EPS (bull ${PEMULT.bull}x = 75th percentile ${n1(PEOWN.p75)}x × move; bear ${PEMULT.bear}x = 25th percentile ${n1(PEOWN.p25)}x × move).`;
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`JSWENERGY.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}, warrants ${JSON.stringify(wp.adj)}. Re-run node src/model.js JSWENERGY, then node tools/authoring/JSWENERGY.js.`); }
  else console.log(`JSWENERGY.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}, warrants ${JSON.stringify(wp.adj)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
