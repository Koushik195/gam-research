// IREDA report, part 4: funding (bank loans, bonds, foreign borrowing and hedging, 54EC, tax-free and capital bonds),
// capital (CRAR, the QIP and the government's dilution cap) and the ROA-to-ROE tree. Government ownership, moat, outlook
// and earnings quality are in part4b.
const X = require('./IREDA.ctx');
const { F, FU, CAP, C, n0, n1, n2, price, shares, bvSep28, Q1 } = X;
const MX = FU.mixMar26PctOfLiabilities.slice().sort((a, c) => c[1] - a[1]);
const J = FU['Jun-26'], R26 = FU.raisedFY26, R25 = FU.raisedFY25;

const funding = {
  id: 'funding', nav: 'Funding', kicker: 'Funding', title: 'Funding: AAA-rated, half bank loans, a third bonds, and ₹11,300 cr of foreign money that is 83% hedged',
  blocks: [
    { p: `IREDA borrowed ₹${n0(FU.borrowingsCr['Jun-26'])} cr at Jun-2026. Banks have become the main source: in FY26 IREDA raised ₹${n0(R26.total)} cr, of which ₹${n0(R26.bankTermLoans)} cr was bank term loans and only ₹${n0(R26.taxableBonds)} cr taxable bonds, the reverse of FY25 (₹${n0(R25.bankTermLoans)} cr loans, ₹${n0(R25.taxableBonds)} cr bonds), because banks priced off falling MCLRs were cheaper than bonds. The largest lenders are public-sector banks (PNB ₹8,456 cr, Bank of Maharashtra ₹5,167 cr, Bank of Baroda ₹5,000 cr) and two multilaterals (JICA ₹2,903 cr, EIB ₹2,588 cr). Borrowing is concentrated: 33 counterparties provide 85% of liabilities. Ratings are AAA (Stable) from five domestic agencies and BBB (Stable) from S&P, upgraded from BBB−.` },
    { pair: [
      { type: 'hbar', title: 'Borrowings by instrument, Mar-2026', unit: '₹ \'000 crore', x: MX.map(r => r[0]), series: [{ name: 'Outstanding', values: MX.map(r => Math.round(r[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY26 (significant-counterparty and instrument disclosures)' },
      { type: 'column', title: 'FY26: banks instead of bonds', unit: 'Money raised in the year (₹ \'000 crore)', x: ['FY25', 'FY26'], series: [{ name: 'Bank term loans', values: [R25.bankTermLoans, R26.bankTermLoans].map(v => Math.round(v / 100) / 10), fmt: 'n1' }, { name: 'Taxable bonds', values: [R25.taxableBonds, R26.taxableBonds].map(v => Math.round(v / 100) / 10), fmt: 'n1' }, { name: 'Perpetual / subordinated', values: [R25.pdi + R25.subDebt, R26.pdi].map(v => Math.round(v / 100) / 10), fmt: 'n1' }, { name: 'Foreign', values: [R25.foreign, R26.foreign].map(v => Math.round(v / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY25, AR FY26' },
    ] },
    { exhibit: { type: 'table', title: 'The parts of the funding that matter', head: ['Item', 'Size', 'Why it matters'], wide: [2], rows: [
      ['Foreign borrowing (multilateral lines such as JICA and EIB; yen ECBs)', `₹${n0(J.foreign)} cr (Jun-26), ${J.hedgedPct}% hedged (77% at Mar-26)`, `Unhedged ₹${n0(J.foreignUnhedged)} cr; translation losses ₹${n0(C.fy26.fxLoss)} cr in FY26 sit in operating costs. A JPY 26 bn SBI Tokyo ECB (FY26) and a JPY 28 bn SMBC facility were added.`],
      ['54EC capital-gains bonds', 'Notified Jul-2025; amount not disclosed', 'Investors who sell property can defer capital-gains tax by buying them: a cheap, sticky retail source alongside REC, PFC, NHAI and IRFC.'],
      ['Tax-free bonds (legacy)', '₹2,056 cr', 'Cheap long-dated money raised in earlier years; runs off.'],
      ['Perpetual and subordinated bonds', `₹${n0(FU.pdiOutstanding)} cr perpetual; ₹${n0(FU.subDebtOutstanding)} cr subordinated`, 'Count as Tier 1 / Tier 2 capital; dearer than senior bonds.'],
      ['Undrawn bank lines', `₹${n0(FU.unutilisedLines)} cr`, 'IREDA holds little cash (₹1,634 cr of cash and investments at Mar-26) and relies on these lines and bond access.'],
    ], source: 'AR FY26; Q1FY27 presentation; CBDT notification (Jul-2025)' } },
    { callout: '**So what:** funding is cheap and reliable, and more of it now reprices with bank rates. If the RBI raises rates, IREDA\'s cost of funds rises within a quarter or two; its loans reprice too (they are floating), but with a lag and at the board\'s discretion. Foreign-currency risk is mostly hedged; the unhedged ₹1,940 cr could cost ~₹20 cr for each 1% fall in the rupee.' },
  ],
};

// CRAR path at constant risk weights (capital grows with net worth, risk assets with loans) and the QIP arithmetic
const crar = i => CAP.crar['Mar-26'] * (F.netWorth[i] / C.fy26.netWorth) / (F.aum[i] / 93069), tier1 = i => 18.41 * (F.netWorth[i] / C.fy26.netWorth) / (F.aum[i] / 93069);
const goi = shares * CAP.goiStakePct / 100, maxNew = goi / 0.68 - shares, qPx = 110, qAmt = Math.round(maxNew * qPx / 50) * 50;
const bvQ = ((F.netWorth[1] + qAmt) / (shares + qAmt / qPx) + (F.netWorth[2] + qAmt) / (shares + qAmt / qPx)) / 2;
const capital = {
  id: 'capital', nav: 'Capital & the QIP', kicker: 'Capital', title: `Capital: CRAR ${CAP.crar['Jun-26']}%, enough for our growth without new equity; a QIP is approved but capped by the government's own stake`,
  blocks: [
    { p: `IREDA's capital adequacy was ${CAP.crar['Mar-26']}% at Mar-2026 (Tier 1 18.41%) and ${CAP.crar['Jun-26']}% at Jun-2026, against a 15% minimum. It has been topped up three times in five years: the government's ₹1,500 cr in FY22, the IPO's ₹1,290 cr in FY24 and the ₹2,006 cr QIP in June 2025 (at ₹165, about four times book value at the time). The RBI helped too: lower risk weights on high-quality operational infrastructure loans (from 1-Jan-2026) added 1.83pp at Mar-2026. In February 2026 the board approved another QIP of up to ₹2,994 cr, and shareholders approved it in March. It had not been launched by 30-Sep-2026.` },
    { exhibit: { type: 'table', title: 'Capital: history and our path without new equity', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['CRAR (%)', '18.82', '20.11', '17.77', '20.59', '20.30', n1(crar(0)), n1(crar(1)), n1(crar(2))],
      ['Tier 1 (%)', '', '', '', '18.41', '', n1(tier1(0)), n1(tier1(1)), n1(tier1(2))],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.8|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}', n2(Q1.debtEquity), '{{F.debtEquity.0|n2}}', '{{F.debtEquity.1|n2}}', '{{F.debtEquity.2|n2}}'],
    ], source: 'Company presentations and annual reports; GAM estimates (CRAR scaled by net-worth growth ÷ loan growth at constant risk weights)' } },
    { p: `**The QIP and the government's cap.** The government owns ${CAP.goiStakePct}% (${n1(goi)} cr shares) and has capped its dilution in this issue at 3.76pp, i.e. a stake of at least 68%. That allows at most ~${n1(maxNew)} cr new shares. At ₹${qPx} (just below the 30-Sep price) that is ~₹${n0(qAmt)} cr, a little over half the approved size; raising the full ₹2,994 cr would need a price of ~₹${n0(2994 / maxNew)}. A ~₹${n0(qAmt)} cr issue at ₹${qPx} (1.8x FY28E book) would add ~₹${n1(bvQ - bvSep28)} to Sep-28E book per share (${n1((bvQ / bvSep28 - 1) * 100)}%) and cut FY28E ROE by ~1pp. We leave it out of the base case: our growth does not need it (CRAR stays above 19%), and its size and timing depend on the share price.` },
    { callout: '**So what:** capital is not a constraint at 12-16% growth. It would be at the street\'s 25%: CRAR would fall towards ~18% by FY28E and below 17% by FY29E without the QIP, which is why HDFC Securities builds in a raise. The cap means IREDA cannot raise much equity at today\'s price without the government accepting a lower stake or selling some of its own shares.' },
  ],
};

const roaTree = {
  id: 'roaTree', nav: 'ROA to ROE', kicker: 'Returns', title: 'From ROA to ROE: ~2% on assets × ~7x leverage = ~14-15%',
  blocks: [
    { exhibit: { type: 'table', title: 'Return tree (% of average loans unless stated)', x: 'fin.labels', from: 'FY23', to: 'FY29E', rowsRef: [
      { name: 'Interest income', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Net interest income (NIM)', ref: 'fin.nim', fmt: 'pct' },
      { name: '+ Fees & other income', ref: 'fin.feePct', fmt: 'pct' }, { name: '− Operating costs', ref: 'fin.opexPct', fmt: 'pct' },
      { name: '= Pre-provision profit', ref: 'fin.ppopPct', fmt: 'pct', hl: true }, { name: '− Credit cost', ref: 'fin.creditCost', fmt: 'n2' },
      { name: '= Return on average loans (after tax)', ref: 'fin.roaAum', fmt: 'pct', hl: true }, { name: 'Assets ÷ equity (x, year-end)', ref: 'fin.assetsToEquity', fmt: 'n2' },
      { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates' } },
    { callout: `**Read it this way:** IREDA's pre-provision return (~3.3-3.6% of loans) is set by a spread it cannot widen much and costs it cannot cut much further. Tax takes ~20% (the special-reserve deduction keeps it below 25%). Leverage of ~7x turns ~2% after tax into ~14-15%. ROE therefore depends on two things: credit cost (each 0.1pp ≈ 0.6pp of ROE) and how much equity it holds (a QIP lowers ROE). We forecast {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}, around our ${n1(X.ke)}% cost of equity.` },
  ],
};

module.exports = { funding, capital, roaTree, ...require('./IREDA.part4b') };
