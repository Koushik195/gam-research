// BALRAMCHIN: write the derived inputs into assumptions.json.
// Step 1 (segments): convert the operating build (assumptions.build) into the segment revenue growth and EBITDA margin the
//   engine uses (sugar, distillery, PLA, eliminations).
// Step 2 (finance cost): interest on the modelled debt path (BALRAMCHIN.ctx.js interestOn: 4.2% on average year-end
//   working-capital net debt, PLA term loans at 6.5% less the 5% subvention after commissioning, the old term loans, ₹2 cr
//   of other borrowing costs). Interest changes profit and so the debt path: iterate until unchanged.
// Step 3 (multiples): BALRAMCHIN.ctx2.js derives the EV/EBITDA multiple (primary: median one-year-forward EV/EBITDA since
//   1-Apr-2021 x the sugar set's five-year EV/EBITDA move, nearest half-turn; bull/bear = 75th/25th percentile x factor) and the
//   P/E cross-check the same way. The forward history uses our FY27E-28E numbers, so re-run after any forecast change.
// Usage: node tools/authoring/BALRAMCHIN.mult.js, then node src/model.js BALRAMCHIN (repeat until "unchanged").
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'BALRAMCHIN', 'research', 'assumptions.json');
const r3 = v => Math.round(v * 1000) / 1000, r1 = v => Math.round(v * 10) / 10;

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const m of ['./BALRAMCHIN.ctx', './BALRAMCHIN.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./BALRAMCHIN.ctx2');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  let segChanged = false;
  for (const seg of as.segments) {
    const B = X.BUILD[seg.key]; let prev = seg.base;
    const g = B.map(y => { const v = r3((y.rev / prev - 1) * 100); prev = y.rev; return v; });
    const mg = seg.key === 'elim' ? [0, 0, 0] : B.map(y => r3(y.e / y.rev * 100));
    if (JSON.stringify(seg.growth) !== JSON.stringify(g) || JSON.stringify(seg.marginPct) !== JSON.stringify(mg)) { seg.growth = g; seg.marginPct = mg; segChanged = true; }
  }
  const intNew = X.INT.map(t => r1(t.total)), intChanged = JSON.stringify(as.interest) !== JSON.stringify(intNew);
  if (intChanged) as.interest = intNew;
  const I = X.INT, D = X.DEBT;
  as._interestWhy = `Built on the modelled debt path, not plugged. FY26 finance cost ₹77.22 cr: short-term (working-capital) ₹70.13 cr, long-term ₹5.54 cr (₹40.63 cr more capitalised into the PLA project), other ₹1.55 cr. Working-capital interest = ${D.rWc}% on the average of year-end net debt excluding term loans (FY26: ₹70.13 cr on ₹1,658 cr; year-end balances are the seasonal peak of sugar-inventory loans): ₹${I.map(t => Math.round(t.wcInt)).join(' / ')} cr. PLA term loans (₹903 cr Mar-26, ₹1,086 cr Jun-26, ₹1,650 cr planned; repayable from Q3FY29 over 20 quarters) at ~${D.rPlaGross}% (FY26 capitalised interest ÷ average PLA loans) less the 5% UP interest subvention, expensed only after commissioning (Jan-Mar 2027 in FY27E): ₹${I.map(t => Math.round(t.plaInt)).join(' / ')} cr. Old term loans (₹97.5 cr, ₹89 cr repaid in FY27): ₹${I.map(t => n(t.tlInt)).join(' / ')} cr. Other borrowing costs ₹2 cr. Total ₹${intNew.join(' / ')} cr.`;
  const ev = as.valuation.blend.methods.find(m => m.key === 'ev'), pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const { n1, pc1, pc2, HB, HP, HPR, MULT, PEM, FWDFY, SET_EV, SET_PE, derate, DIAG, troughRows } = X;
  const fy23 = troughRows.find(t => t.fy === 'FY23');
  const evWhy = `How the street values Balrampur: of the brokers that disclose a method, Elara Capital (Buy ₹667, 12-Feb-2026: 11x FY28E EV/EBITDA for sugar and distillery, 15x for PLA) and JM Financial (Buy ₹645, 12-Nov-2025: sum of the parts on EV/EBITDA) use a sum of the parts built on EV/EBITDA, and HDFC Securities (Buy ₹622, 12-Jul-2026) uses 15.8x FY29E EV/EBITDA; DAM Capital (Buy ₹825, 1-Sep-2026) states no method in the summary we could read. Balrampur's own trading history exists only for the whole company, so we apply one EV/EBITDA multiple to group EBITDA on Sep-28E (half FY28E, half FY29E). ${MULT.base}x = Balrampur's ${n1(HB.med)}x median one-year-forward EV/EBITDA since 1-Apr-2021 (every weekly close plus the 30-Sep close, ${HB.n} points; EV = price x shares + Screener net debt from the last March balance sheet, Auxilo at book; the June-2026 issue from 3-Jun-2026; EBITDA = next full year's operating profit; by forward year ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}; no trough years on EBITDA: FY23's ₹522 cr was ${Math.round(fy23.ebRatio * 100)}% of the prior three-year peak; exceptional items sit below EBITDA) times the sugar set's five-year EV/EBITDA move (Triveni ${pc1(derate.TRIVENI.ev)}, Dalmia Bharat Sugar ${pc1(derate.DALMIASUG.ev)}, Dhampur Sugar ${pc1(derate.DHAMPURSUG.ev)}; median ${pc2(SET_EV)}, sector-factor.js; EID Parry, Shree Renuka and Bajaj Hindusthan excluded as distorted) = ${n1(X.derived)}x, rounded to the nearest half-turn. At 30-Sep-2026 sugar trades above its medians, so the factor is a re-rating; part of it reflects peers' trailing EBITDA at 68-79% of their three-year peaks (cycle-adjusted factor ${pc1(X.sectorEvCycle)}: ${X.SENS.cycle}x, a sensitivity row). No blend with Balrampur's own move (${pc1(X.fwdNowVsMed)}) and no growth uplift. Bull ${MULT.bull}x (75th percentile ${n1(HB.p75)}x x factor); bear ${MULT.bear}x (25th percentile ${n1(HB.p25)}x x factor). Net debt at Sep-28E is deducted.`;
  const peWhy = `Relative cross-check on earnings. Balrampur's median one-year-forward P/E since 1-Apr-2021 on EPS before exceptional items (FY24-25 Auxilo gains removed; same ${HP.n} weekly points; no trough years: FY23 EPS was ${Math.round(fy23.epsRatio * 100)}% of the prior peak) is ${n1(HP.med)}x (reported EPS: ${n1(HPR.med)}x, a sensitivity); times the sugar P/E move (${pc2(SET_PE)}: Dalmia Bharat Sugar, Dhampur Sugar, Bannari Amman, Avadh Sugar; Triveni excluded because its P/E median is distorted by the FY23 Triveni Turbine stake gain, set widened under the thin-peer rule) = ${n1(X.derivedPe)}x, rounded to ${PEM.base}x on Sep-28E EPS. Bull ${PEM.bull}x / bear ${PEM.bear}x (75th / 25th percentile x factor).`;
  const multChanged = !same(ev.multiple, MULT) || !same(pe.multiple, PEM) || ev.why !== evWhy || pe.why !== peWhy;
  if (multChanged) { ev.multiple = { ...MULT }; pe.multiple = { ...PEM }; ev.why = evWhy; pe.why = peWhy; }
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  const changed = segChanged || intChanged || multChanged;
  console.log(changed ? `BALRAMCHIN.mult: updated${segChanged ? ' segments' : ''}${intChanged ? ` interest ${JSON.stringify(intNew)}` : ''}${multChanged ? ` multiples EV ${JSON.stringify(MULT)} P/E ${JSON.stringify(PEM)}` : ''}. Re-run node src/model.js BALRAMCHIN, then this script again.` : `BALRAMCHIN.mult: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEM)}, interest ${JSON.stringify(intNew)}`);
  return { changed };
}
const n = v => (Math.round(v * 10) / 10).toFixed(1);

module.exports = { syncMult };
if (require.main === module) syncMult();
