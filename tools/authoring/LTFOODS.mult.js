// LTFOODS: write the derived inputs into assumptions.json.
// Step 1 (finance cost on the debt path): LTFOODS.ctx.js builds finance cost from the engine's own net-debt path (working-capital
//   loans at 8.0% on average borrowings excluding leases, supplier funding / bill discounting at 0.35% of revenue, leases at 5.1%
//   on the Mar-26 lease liability, ₹9 cr of other borrowing cost). Finance cost changes profit, cash and so net debt, so this
//   step iterates with the model: run this script, then node src/model.js LTFOODS, until it prints "unchanged".
// Step 2 (multiples): LTFOODS.ctx2.js derives the P/E multiple (primary: house forwardMedian since 1-Apr-2021 x the FMCG set's
//   five-year P/E move for names outside the set, nearest half-turn; bull/bear = 75th/25th percentile x the factor) and the
//   EV/EBITDA cross-check multiple the same way. The forward history uses our FY27E-28E numbers, so re-run after any change.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'LTFOODS', 'research', 'assumptions.json');
const r1 = v => Math.round(v * 10) / 10;

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const m of ['./LTFOODS.ctx', './LTFOODS.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./LTFOODS.ctx2');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const { n0, n1, pc1, pc2, HB, HEV, MULT, EVM, FWDFY, IB, INT, wcRate26, leaseRate26, FC6, troughRows } = X;
  // Step 1: finance cost
  const intNew = INT.map(r => r1(r.total));
  const intWhy = `Built on the debt path (LTFOODS.ctx.js), not plugged. FY26 finance cost ₹${FC6.total} cr = working-capital loans ₹${FC6.wcLoans} cr + term loans ₹${FC6.termLoans} cr (${n1(wcRate26)}% on average borrowings excluding leases of ₹${n0((X.wcDebt25 + X.wcDebt26) / 2)} cr), bill discounting and factoring ₹${FC6.billDiscounting} cr (new in FY26: supplier-funding arrangements), lease interest ₹${FC6.leaseInterest} cr (${n1(leaseRate26)}% of average lease liabilities), other borrowing cost and statutory interest ₹${(FC6.otherBorrowingCost + FC6.statutory).toFixed(2)} cr. Quarterly ₹28 cr (Q1FY26) → ₹40 cr (Q4FY26, Q1FY27). Forecast: ${IB.wcRate}% on average borrowings excluding leases, where borrowings follow the model's own net debt (Mar-26 cash, deposits and investments of ₹${n0(X.CASH_HELD)} cr and leases of ₹${n0(X.LEASES)} cr held flat): ₹${INT.map(r => n0(r.wcDebt)).join(' / ')} cr at year-end; supplier funding at ${IB.sfPctSales}% of revenue (Q1FY27 run-rate, ~₹11 cr a quarter); leases ${IB.leaseRate}% of ₹${n0(X.LEASES)} cr; other ₹${IB.other} cr. Total ₹${intNew.map(n0).join(' / ')} cr.`;
  const intChanged = JSON.stringify(as.interest) !== JSON.stringify(intNew) || as._interestWhy !== intWhy;
  if (intChanged) { as.interest = intNew; as._interestWhy = intWhy; }
  // Step 2: multiples
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const peWhy = `How the street values LT Foods: both brokers with notes standing on 30-Sep-2026 use P/E on FY28E earnings, 17x (Motilal Oswal, Buy ₹520, 1-Aug-2026; Geojit, Buy ₹514, 19-Aug-2026). We apply P/E to Sep-28E EPS (½ FY28E + ½ FY29E). ${MULT.base}x = LT Foods' ${n1(HB.med)}x median one-year-forward P/E since 1-Apr-2021 (house forwardMedian: every 5th weekly close, ${HB.n} points, Screener reported EPS and our FY27E-28E for the latest dates; 25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; by forward year ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}; no trough years: forward EPS was never below half its prior three-year peak, the lowest ratio being ${Math.min(...troughRows.map(t => t.ratio)).toFixed(2)}x) times the FMCG set's five-year P/E move for names outside the set (${pc2(X.SET_PE)}, PLAYBOOK §7c; our reproduction ${pc2(X.sectorPe)}; KRBL, the only listed basmati peer, is one name and its move of ${pc1(X.krblMove.pe)} is a sensitivity row) = ${n1(X.derived)}x, rounded to the nearest half-turn. Exceptional items are immaterial (below 1.5% of profit in every year since FY21; the ex-exceptional median is also ${n1(X.HEX.med)}x). The stock re-rated from ~6x (FY23-24 forward years) to ~19x (FY26-27E) in 2023-24: under the house rule the base stays on the five-year rule, and the post-break windows with the peers' same-window moves are sensitivity rows (since Apr-2024: ${n1(X.HW.apr24.med)}x x ${pc1(X.WMOVE.apr24)} = ${X.SENS.apr24}x). No blend with LT Foods' own move and no growth uplift. Bull ${MULT.bull}x (75th percentile ${n1(HB.p75)}x x factor); bear ${MULT.bear}x (25th percentile ${n1(HB.p25)}x x factor).`;
  const evWhy = `Relative cross-check on enterprise value. LT Foods' median one-year-forward EV/EBITDA since 1-Apr-2021 is ${n1(HEV.med)}x (same ${HEV.n} weekly points; EV = price x shares in issue + net debt incl. leases from the last published balance sheet; EBITDA before other income, the next full year's; no trough years) times the FMCG set's five-year EV/EBITDA move (${pc2(X.SET_EV)}; reproduction ${pc2(X.sectorEv)}) = ${n1(X.derivedEv)}x, rounded to ${EVM.base}x and applied to Sep-28E EBITDA less Sep-28E net debt. Bull ${EVM.bull}x / bear ${EVM.bear}x (75th / 25th percentile x factor).`;
  const multChanged = !same(pe.multiple, MULT) || !same(ev.multiple, EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (multChanged) { pe.multiple = { ...MULT }; ev.multiple = { ...EVM }; pe.why = peWhy; ev.why = evWhy; }
  if (intChanged || multChanged) {
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`LTFOODS.mult: updated${intChanged ? ` finance cost ${JSON.stringify(intNew)}` : ''}${multChanged ? ` multiples: P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(EVM)}` : ''}. Re-run node src/model.js LTFOODS, then this script again.`);
  } else console.log(`LTFOODS.mult: unchanged. Finance cost ${JSON.stringify(as.interest)}; P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(EVM)}`);
  return { changed: intChanged || multChanged };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
