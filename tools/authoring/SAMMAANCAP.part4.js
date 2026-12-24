// Sammaan Capital report, part 4: funding and liquidity, capital and the IHC warrants, the ROA → ROE tree.
const X = require('./SAMMAANCAP.ctx');
const { C, F, AS, fin, fi, n0, n1, n2, pc, Q1, AK, pbMult, bvSep28, NOWARR, V, cof10 } = X;
const sh = C.shares;

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Funding: AA+ again, but still paying ~10% for money; the plan needs AAA',
  blocks: [
    { p: `Sammaan has no deposits. Borrowings of ₹${n0(Q1.borrowings)} cr in Jun-2026 were ₹${n0(Q1.debtSecurities)} cr of bonds (debt securities), ₹${n0(Q1.otherBorrowings)} cr of bank and other borrowings, ₹${n0(Q1.subDebt)} cr of subordinated debt and ₹${n0(Q1.leases)} cr of leases. After the 2018-19 NBFC funding crisis it shrank the balance sheet to repay debt, and paid for that with a high cost of funds. IHC's money changed the rating: CRISIL moved it to AA+/Stable from AA (9-Apr-2026), CARE and ICRA followed in May, and Brickwork rates it AAA; S&P rates it BB- internationally. The company says private and foreign banks have given "fresh sanctions" after a multi-year gap.` },
    { pair: [
      { type: 'column', title: 'Stock cost of funds: the company\'s path', unit: 'Stock cost of funds (%); FY27-FY30 company projection', x: ['Q2FY26', 'Q4FY26', 'Q1FY27', 'FY27P', 'FY28P', 'FY29P', 'FY30P'], series: [{ name: 'Cost of funds', values: [10.9, 10.4, 10.0, 9.3, 8.9, 8.0, 7.8], fmt: 'pct' }], labels: 'all', min: 0, max: 12, highlight: 'Q1FY27', source: 'Q1FY27 earnings update p5 (13-Aug-2026)' },
      { type: 'column', title: 'Borrowings by type, Jun-2026', unit: '₹ crore', x: ['Bonds (debt securities)', 'Bank and other borrowings', 'Subordinated debt', 'Leases'], series: [{ name: '₹ cr', values: [Q1.debtSecurities, Q1.otherBorrowings, Q1.subDebt, Q1.leases].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Q1FY27 earnings update, balance sheet' },
    ] },
    { p: `**Liquidity is not the problem.** In Jun-2026 Sammaan held ₹${n0(Q1.cash + Q1.bankBalances)} cr of cash and bank balances and ₹${n0(Q1.investments)} cr of investments against ₹${n0(Q1.borrowings)} cr of borrowings; its guardrail is liquidity at the higher of six months' repayments or 10-15% of borrowings. The problem is the price of that safety: idle money funded at ~10% is the main reason the margin is negative today.` },
    { callout: `**Our view:** the company's plan has the stock cost of funds falling to ~8.0% by FY29 and assumes AAA by FY28. We go a year slower ({{F.costOfFunds.0|pct}} / {{F.costOfFunds.1|pct}} / {{F.costOfFunds.2|pct}} on our basis) because AAA is a target, not a decision, and Sammaan has refinanced at AA+ for only five months. Each 10bp on FY28E average borrowings is ~${n1(cof10)}% of FY28E profit: funding is the single biggest lever in this model.` },
  ],
};

const rows = [
  ['Book value per share, Sep-28E (₹)', n1(NOWARR.bvSep28), n1(bvSep28), pc((bvSep28 / NOWARR.bvSep28 - 1) * 100)],
  ['ROE, FY28E (%)', n1(NOWARR.roe28), n1(F.roe[1]), `${n1(F.roe[1] - NOWARR.roe28)}pp`],
  ['EPS, FY28E (₹)', n2(NOWARR.eps28), n2(F.eps[1]), pc((F.eps[1] / NOWARR.eps28 - 1) * 100)],
  ['Shares, FY28E (crore)', n1(X.FN.sharesOut[1]), n1(F.sharesOut[1]), pc((F.sharesOut[1] / X.FN.sharesOut[1] - 1) * 100)],
  [`Value at our ${pbMult}x Sep-28E book (₹)`, n0(NOWARR.tp), n0(V.tp), pc((V.tp / NOWARR.tp - 1) * 100)],
];
const capital = {
  id: 'capital', nav: 'Capital & the IHC warrants', kicker: 'Capital', title: 'Capital: ample today, and the warrants add ₹3,200 cr at ₹139 a share, below book',
  blocks: [
    { p: `Capital adequacy was ${Q1.crar}% in Jun-2026 (guardrail: above 20%), down from ${AK.FY25.crar}% at Mar-2025 after the Q4FY26 loss. The Mar-2025 figure is itself contested: the FY26 annual report says the standalone CRAR of 29.52% was assessed at 24.73% after RBI inspection observations. Net worth was ₹${n0(Q1.netWorth)} cr, gearing ${Q1.gearing}x (company basis, net of cash) against a 3.5-4x cap, so the balance sheet can roughly double before capital binds.` },
    { p: `**The IHC money.** Avenir Investment RSC (an IHC vehicle) subscribed for 33.0 cr shares at ₹139 (₹4,587 cr) and for warrants at the same price: Tranche I ${n2(sh.warrantsTrancheI)} cr, to be exercised within 26 weeks of the open offer closing, and Tranche II ${n1(sh.warrantsTrancheII)} cr, within 18 months of allotment. 25% was paid upfront (₹${n0(sh.warrantUpfrontReceived)} cr); ₹${n0(sh.warrantBalance)} cr is due on exercise. We assume both tranches are exercised (FY27E ₹${n0(AS.capitalRaise[0])} cr, FY28E ₹${n0(AS.capitalRaise[1])} cr), as the company's projections do. At ₹139 against Jun-2026 book of ~₹165, every share issued lowers book per share.` },
    { exhibit: { type: 'table', title: 'What exercising the warrants does (base case includes it)', head: ['', 'Without exercise', 'Base case (exercised)', 'Change'], rows, source: 'GAM Research (same engine, warrant exercise removed). Issuing below book lowers book per share and, with AUM growth held the same, profit per share.' } },
    { callout: `**Why it matters:** this is the opposite of the usual NBFC raise. Issued at ~0.85x book, the warrants cut Sep-28E book per share by ~${n0((1 - bvSep28 / NOWARR.bvSep28) * 100)}%, so our target would be ₹${n0(NOWARR.tp)} without them. We keep them in because they are contracted and the projections need the money: on our forecast equity ÷ AUM falls to {{F.equityToAum.2|pct}} by FY29E even with them.` },
    { pair: [
      { type: 'column', title: 'Capital adequacy: from 35% to 20% in a year', unit: 'CRAR (%), March; Jun-26 latest', x: ['Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'CRAR', values: [AK.FY22.crar, AK.FY23.crar, AK.FY24.crar, AK.FY25.crar, AK.FY26.crar, Q1.crar], fmt: 'pct' }], labels: 'all', min: 0, max: 40, highlight: 'Jun-26', source: 'Earnings updates (consolidated). Mar-25 standalone 29.52%, 24.73% after RBI inspection (AR FY26)' },
      { type: 'line', title: 'Leverage rises as the book grows', unit: 'AUM ÷ net worth (x)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'AUM ÷ equity', ref: 'fin.leverage', fmt: 'n2' }], labels: 'all', min: 0, max: 6, source: 'Company, Screener.in; GAM estimates (incl. warrant exercise)' },
    ] },
  ],
};

const cols = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const r2 = v => (v == null ? '–' : (Math.round(v * 100) / 100).toFixed(2));
const lineOf = (name, fn, hl) => ({ hl, cells: [hl ? `**${name}**` : name, ...cols.map(i => { const v = fn(i); return hl ? `**${r2(v)}**` : r2(v); })] });
const t = i => (fin.taxRate[i] ?? 25) / 100;
const pre = i => fin.ppopPct[i] - fin.creditCost[i];
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: ~1% on assets at 3-4x leverage gives 4-5%, a third of the cost of equity',
  blocks: [
    { p: 'A lender\'s ROE is its return on assets times leverage. Even before the loss years, Sammaan earned only ~1.6-1.8% on AUM with AUM at 3.5-4x equity, an ROE of ~6.5%. In our forecast, interest income barely covers interest cost in FY27E, recoveries on the written-off pool hold profit up, and ROA on AUM stays near 1-1.5%. With leverage of 3-4x, ROE is 4-5% to FY29E against a cost of equity of ~15%. The company\'s plan (ROE 13.5% in FY28, 16.9% in FY29) needs margin and leverage both to rise much faster than we assume.' },
    { exhibit: { type: 'table', title: 'ROA tree, % of average AUM', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      lineOf('Interest income (yield)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expense', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= Net interest margin', i => fin.nim[i], true),
      lineOf('+ Fees, loan-sale and fair-value gains', i => fin.feePct[i]),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('= Pre-provision profit', i => fin.ppopPct[i], true),
      lineOf('− Credit cost', i => fin.creditCost[i]),
      lineOf('− Tax on the above (approx.)', i => pre(i) * t(i)),
      lineOf('± Recoveries, other income and exceptional items, after tax', i => fin.roaAum[i] - pre(i) * (1 - t(i))),
      lineOf('= ROA on AUM', i => fin.roaAum[i], true),
      lineOf('× Average AUM ÷ average equity (x)', i => fin.roe[i] / fin.roaAum[i]),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: 'Annual Reports FY24-FY26, Screener.in; GAM estimates. FY26 includes the ₹6,499 cr exceptional loss on the legacy pool in the "recoveries and exceptional" row; FY27E-FY29E that row is our recoveries on the provided pool.' } },
    { callout: `**What would change it:** at our FY29E yield, every 1pp off the cost of funds adds ~0.6pp to ROA on AUM and ~2.5pp to ROE. The company's 16.9% FY29 ROE is achievable only with its funding path (AAA, ~8%), its growth and a credit cost near ours, all at once. We model ROE of {{F.roe.2|pct}} in FY29E; the bull case ({{scen.bull.roe.2|pct}}) is closer to what the share price needs.` },
  ],
};

module.exports = { funding, capital, roaTree, ...require('./SAMMAANCAP.part4b') };
