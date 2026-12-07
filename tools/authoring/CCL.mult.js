// CCL: write the derived inputs into assumptions.json.
// Step 0 (volume build): B2B segment growth = (1 + volume growth) x (1 + realisation change) − 1; B2B margin = B2B EBITDA (FY26
//   ₹712 cr x volume x EBITDA per kg) ÷ B2B revenue (assumptions.volumeBuild). Rounded to 0.01 so the engine reproduces the build.
// Step 1 (finance cost on the debt path): CCL.ctx.js builds finance cost from the engine's own net-debt path (8.0% on average
//   borrowings incl. leases, with Mar-26 cash and investments held flat, plus ₹6.5 cr of other borrowing costs). Finance cost changes
//   profit, cash and so net debt, so this step iterates with the model: run this script, then node src/model.js CCL, until "unchanged".
// Step 2 (multiples): CCL.ctx2.js derives the P/E multiple (primary: house forwardMedian since 1-Apr-2021 x the FMCG set's five-year
//   P/E move for names outside the set, nearest half-turn; bull/bear = 75th/25th percentile x the factor) and the EV/EBITDA
//   cross-check multiple the same way. The forward history uses our FY27E-28E numbers, so re-run after any change.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'CCL', 'research', 'assumptions.json');
const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;

function syncMult() {
  process.env.TP_NOCHECK = '1';
  for (const m of ['./CCL.ctx', './CCL.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./CCL.ctx2');
  delete process.env.TP_NOCHECK;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const { n0, n1, pc1, pc2, HB, HEV, MULT, EVM, FWDFY, IB, INT, rate26, PL6, troughRows } = X;
  // Step 0: volume build -> B2B segment
  const VBR = X.volBuild(as.volumeBuild), seg = as.segments.find(s => s.key === 'b2b');
  const g = VBR.map(r => r2(r.growth)), mg = VBR.map(r => r2(r.margin));
  const segChanged = JSON.stringify(seg.growth) !== JSON.stringify(g) || JSON.stringify(seg.marginPct) !== JSON.stringify(mg);
  if (segChanged) { seg.growth = g; seg.marginPct = mg; }
  // Step 1: finance cost
  const intNew = INT.map(r => r1(r.total));
  const intWhy = `Built on the debt path (CCL.ctx.js), not plugged. FY26 finance cost ₹${PL6.finance} cr = interest on borrowings ₹${PL6.interestOnBorrowings} cr (${n1(rate26)}% on average borrowings incl. leases of ₹${n0((X.debt25 + X.debt26) / 2)} cr; ~₹25-30 cr was capitalised in FY25 while Vietnam was being built, none in FY26) + other borrowing costs ₹${PL6.otherBorrowingCost} cr. Q1FY27 ₹28.7 cr (₹34 cr a year earlier) on gross debt of ₹1,268 cr; the CFO puts the cost of borrowing at 7-7.5%. Forecast: ${IB.rate}% on average borrowings incl. leases, where borrowings follow the model's own net debt with Mar-26 cash and investments of ₹${n0(X.CASH_HELD)} cr held flat: ₹${INT.map(r => n0(r.debt)).join(' / ')} cr at year-end (management: ~₹200 cr of term-loan repayment a year, gross ~₹1,000 cr and net ~₹800 cr in FY27); other borrowing costs ₹${IB.other} cr. Total ₹${intNew.map(n0).join(' / ')} cr.`;
  const intChanged = JSON.stringify(as.interest) !== JSON.stringify(intNew) || as._interestWhy !== intWhy;
  if (intChanged) { as.interest = intNew; as._interestWhy = intWhy; }
  // Step 2: multiples
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe'), ev = as.valuation.blend.methods.find(m => m.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const peWhy = `How the street values CCL: of the four notes standing on 30-Sep-2026 that disclose a method, two use P/E (Axis Securities 23x Jun'28E, Buy ₹1,425, 29-Jul-2026; IDBI Capital 25x FY28E, Hold ₹1,142, 28-Jul-2026), Choice uses a DCF that it cross-checks on P/E (Buy ₹1,420) and Keynote uses 21x FY27E EV/EBITDA (Buy ₹1,269, 14-May-2026). We apply P/E to Sep-28E EPS (½ FY28E + ½ FY29E). ${MULT.base}x = CCL's ${n1(HB.med)}x median one-year-forward P/E since 1-Apr-2021 (house forwardMedian: every 5th weekly close, ${HB.n} points, Screener reported EPS and our FY27E-28E for the latest dates; 25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; by forward year ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}; no trough years: forward EPS was never below half its prior three-year peak, the lowest ratio being ${Math.min(...troughRows.map(t => t.ratio)).toFixed(2)}x in FY24) times the FMCG set's five-year P/E move for names outside the set (${pc2(X.SET_PE)}, PLAYBOOK §7c; our reproduction ${pc2(X.sectorPe)}; there is no listed instant-coffee peer with a usable history, and Tata Consumer's move of ${pc1(X.tataMove.pe)} is a sensitivity row) = ${n1(X.derived)}x, rounded to the nearest half-turn. Exceptional items are immaterial (₹1 cr in FY26, nil before). Post-2023 windows with the peers' same-window moves are sensitivity rows (since Apr-2024: ${n1(X.HW.apr24.med)}x x ${pc1(X.WMOVE.apr24)} = ${X.SENS.apr24}x). No blend with CCL's own move and no growth uplift. Bull ${MULT.bull}x (75th percentile ${n1(HB.p75)}x x factor); bear ${MULT.bear}x (25th percentile ${n1(HB.p25)}x x factor).`;
  const evWhy = `Relative cross-check on enterprise value (Keynote's method). CCL's median one-year-forward EV/EBITDA since 1-Apr-2021 is ${n1(HEV.med)}x (same ${HEV.n} weekly points; EV = price x 13.35 cr shares + net debt incl. leases from the last published balance sheet; EBITDA before other income, the next full year's; no trough years) times the FMCG set's five-year EV/EBITDA move (${pc2(X.SET_EV)}; reproduction ${pc2(X.sectorEv)}) = ${n1(X.derivedEv)}x, rounded to ${EVM.base}x and applied to Sep-28E EBITDA less Sep-28E net debt. Bull ${EVM.bull}x / bear ${EVM.bear}x (75th / 25th percentile x factor).`;
  const multChanged = !same(pe.multiple, MULT) || !same(ev.multiple, EVM) || pe.why !== peWhy || ev.why !== evWhy;
  if (multChanged) { pe.multiple = { ...MULT }; ev.multiple = { ...EVM }; pe.why = peWhy; ev.why = evWhy; }
  if (segChanged || intChanged || multChanged) {
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`CCL.mult: updated${segChanged ? ` B2B growth ${JSON.stringify(g)} margin ${JSON.stringify(mg)}` : ''}${intChanged ? ` finance cost ${JSON.stringify(intNew)}` : ''}${multChanged ? ` multiples: P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(EVM)}` : ''}. Re-run node src/model.js CCL, then this script again.`);
  } else console.log(`CCL.mult: unchanged. B2B ${JSON.stringify(g)} / ${JSON.stringify(mg)}; finance cost ${JSON.stringify(as.interest)}; P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(EVM)}`);
  return { changed: segChanged || intChanged || multChanged };
}

module.exports = { syncMult };
if (require.main === module) syncMult();
