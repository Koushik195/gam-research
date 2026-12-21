// IRFC report, part 4: funding (bonds, 54EC, ECBs and hedging), capital and leverage, the ROA -> ROE tree and the
// tax shield.
const X = require('./IRFC.ctx');
const { C, F, F26, FU, SG, n0, n1, n2, pc, T, taxTp, taxEps28, pbMult, bvSep28, V } = X;
const BM = SG.kpiBlocks.find(k => /Funding by instrument/.test(k.title)), CC = FU.concentrationCr;
const AK26 = C.annualKpis.find(k => k.fy === 'FY26'), AK25 = C.annualKpis.find(k => k.fy === 'FY25');

const funding = {
  id: 'funding', nav: 'Funding', kicker: 'Funding', title: 'Funding: AAA bonds and bank loans at a 6.55% average cost; foreign-currency risk is hedged or passed on',
  blocks: [
    { p: `IRFC borrowed ₹${n0(F26.borrowings)} cr at Mar-2026. It raised ₹${n0(FU.raisedFy26)} cr in FY26: taxable bonds ₹${n0(FU.raisedMix.taxableBonds)} cr, rupee term loans ₹${n0(FU.raisedMix.rupeeTermLoans)} cr, 54EC capital-gains bonds ₹${n0(FU.raisedMix.bonds54EC)} cr and external commercial borrowings (ECBs) ₹${n0(FU.raisedMix.ecb)} cr, and used part of it to prepay ₹${n0(FU.prepaidHighCostLoans)} cr of expensive term loans. Its weighted average cost of borrowing was ${AK26.costOfFunds}%. Domestic ratings are AAA (CRISIL, ICRA, CARE); international ratings are at the sovereign ceiling (Moody's Baa3, S&P and Fitch BBB−).` },
    { pair: [
      { type: 'stacked', title: 'Funding mix: bonds half; bank loans replaced ECBs in FY26', unit: '% of total liabilities at March', x: ['Mar-25', 'Mar-26'], series: BM.rows.map(r => ({ name: r.name, values: [r.values.FY25, r.values.FY26], fmt: 'pct' })), labels: 'none', grey: true, source: 'AR FY2025-26 funding-concentration disclosure (by instrument). FY26 ECBs fell from ₹68,506 cr to ₹26,030 cr while bank loans rose; the AR does not explain the shift.' },
      { type: 'hbar', title: 'FY26 borrowing: term loans and bonds did most of it', unit: '₹ crore raised in FY26', x: ['Rupee term loans', 'Taxable bonds', 'ECBs', '54EC bonds'], series: [{ name: 'Raised', values: [FU.raisedMix.rupeeTermLoans, FU.raisedMix.taxableBonds, FU.raisedMix.ecb, FU.raisedMix.bonds54EC], fmt: 'num' }], labels: 'all', source: 'AR FY2025-26 directors\' report' },
    ] },
    { exhibit: { type: 'table', title: 'Funding sources and their quirks', head: ['Source', 'Size / cost', 'What to know'], wide: [1, 2], rows: [
      ['Domestic bonds', `₹${n0(CC.FY26.ncd)} cr (secured ₹${n0(FU.bondsOutstanding.securedDomestic)} cr, unsecured ₹${n0(FU.bondsOutstanding.unsecured)} cr, 54EC, zero-coupon)`, 'Mostly long-dated and fixed-rate, which suits 15-year lease recoveries. A maiden 10-year zero-coupon bond in FY26.'],
      ['54EC capital-gains bonds', `₹${n0(FU.bondsOutstanding.bonds54EC)} cr outstanding; ~5.25%`, 'Tax-saving bonds for sellers of property and other long-term assets (5-year lock-in); IRFC has ~28% of the market, competing with PFC, REC and others. Cheap but capped at ₹50 lakh per investor a year.'],
      ['Bank term loans (rupee and FCNR)', `₹${n0(CC.FY26.bankTermLoansInclFcnr)} cr (₹${n0(CC.FY25.bankTermLoansInclFcnr)} cr a year earlier)`, 'Mostly floating rate. IRFC prepaid ₹19,092 cr of costly loans in FY26 and borrowed ₹23,950 cr of new rupee loans; foreign-currency (FCNR) loans from Indian banks are included here.'],
      ['ECBs (mostly yen)', `₹${n0(CC.FY26.ecb)} cr (₹${n0(CC.FY25.ecb)} cr a year earlier; the shift into bank loans is not explained in the AR); $300 mn and $400 mn loans, a JPY 130 bn green loan; bids opened for $1.1 bn`, 'For MoR funding, FX and hedging costs are passed to the MoR (₹1,507 cr of hedging cost recovered in FY26, refundable). For non-MoR loans they are fully hedged (all-in below 6%). Target 30-35% of borrowings.'],
    ], source: 'AR FY2025-26 (notes 15-17, MD&A); IP Mar-2025; Q4FY26 and Q1FY27 calls' } },
    { p: '**Hedging and the profit line.** Hedged ECBs still move other comprehensive income: Q4FY26 OCI was −₹190 cr (cash-flow hedge reserve on non-MoR ECBs), which reverses over the loan life. Unhedged gaps show up in other income: a ₹7 cr FX loss in Q4FY26 and a ₹130 cr FX gain in Q1FY27 on yen raised for a metro loan before it was disbursed. We treat both as one-offs and forecast no FX gains.' },
    { callout: '**Our view:** funding is IRFC\'s real advantage: it borrows like the sovereign, and the cost-plus lease passes most rate and currency risk to the MoR. The ECB push lowers cost but adds hedging noise to quarterly profit; the CMD\'s 30-35% ECB target (ECBs were 5.7% of liabilities at Mar-2026, plus foreign-currency bank loans) would multiply it.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital and leverage', kicker: 'Capital', title: `Capital: CRAR ${AK26.crar}%, falling fast from ${AK25.crar}% as risk-weighted loans grow, but still seven times the 15% minimum`,
  blocks: [
    { p: `IRFC's capital adequacy ratio (CRAR) was ${AK25.crar}% at Mar-2025 and ${AK26.crar}% at Mar-2026 (Tier 1 ${AK26.tier1}%). The fall is not a weakness: MoR assets carry no risk weight, so before IRFC 2.0 almost nothing counted; the new loans carry 100%, and risk-weighted assets rose from ₹7,825 cr to ₹51,268 cr in a year. Capital is not a constraint: even if the whole non-MoR book reached 40% of AUM (~₹2 lakh cr), CRAR would still be above 25%. Leverage is high in plain terms (borrowings ${n1(F26.debtEquity)}x equity at Mar-2026, ${n2(C.q1fy27.debtEquity)}x at Jun-2026) and falls in our forecast to {{F.debtEquity.2|n2}}x by FY29E because profit outgrows the book.` },
    { pair: [
      { type: 'line', title: 'Equity ÷ AUM rises as the book stalls', unit: 'Net worth ÷ AUM (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Equity ÷ AUM', ref: 'fin.equityToAum', fmt: 'pct' }], labels: 'all', min: 0, max: 16, source: 'Screener.in, company; GAM estimates' },
      { type: 'column', title: 'Dividends: payout up from ~30% to 39% in FY26', unit: 'Dividend per share (₹)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'DPS', ref: 'fin.dps', fmt: 'n2' }], labels: 'all', source: 'Company; GAM estimates (40% payout)' },
    ] },
    { p: 'Dividends follow the government\'s CPSE guideline (at least 30% of profit or 4% of net worth, whichever is higher). IRFC paid ₹2.10 a share for FY26 (two interims of ₹1.05; 39% payout) vs ₹1.60 for FY25 (32%). At ₹79.28 that is a 2.6% yield. We assume 40%; a higher payout would lower book growth and lift ROE slightly, with little effect on value.' },
  ],
};

const roaTree = {
  id: 'roatree', nav: 'ROA to ROE', kicker: 'Returns', title: 'ROA 1.4%, leverage 8.5x, ROE 12-13%: a low-margin, low-risk, high-leverage model',
  blocks: [
    { exhibit: { type: 'table', title: 'From margin to ROE (% of average AUM unless stated)', x: 'fin.labels', from: 'FY25', to: 'FY29E', rowsRef: [
      { name: 'Income (lease + interest)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Net interest margin', ref: 'fin.nim', fmt: 'pct', hl: true },
      { name: 'Operating costs', ref: 'fin.opexPct', fmt: 'n2' },
      { name: 'Credit cost', ref: 'fin.creditCost', fmt: 'n2' }, { name: 'Tax rate (%)', ref: 'fin.taxRate', fmt: 'pct' },
      { name: 'ROA on AUM', ref: 'fin.roaAum', fmt: 'pct', hl: true }, { name: 'AUM ÷ equity (x)', ref: 'fin.leverage', fmt: 'n2' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Screener.in, company; GAM estimates' } },
    { p: `Every line except the margin is close to zero: costs are 0.04% of AUM (₹200 cr on a ₹4.8 lakh cr book, 71% of it CSR), credit cost 0.03%, tax nil. So ROA ≈ NIM ≈ 1.4-1.6%, and ROE is ROA times leverage. Leverage falls by ~0.4x a year in our forecast, which offsets most of the NIM gain: ROE stays at {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}. That is about equal to our ${n1(V.ke)}% cost of equity, which is why the intrinsic cross-checks value IRFC at about 1x book.` },
    { h: 'The tax shield: worth a quarter of earnings, temporary' },
    { p: `IRFC pays no income tax. It opted for section 115BAA (22% + surcharge, ~25.2% effective) from FY2019-20, which takes it out of the minimum alternate tax, and its taxable income is nil because tax depreciation on the rolling stock it owns and leases exceeds its profit. The CMD expects this to last "5 to 7 years" (Q4FY26 call), until the depreciation pool runs out, and says it can be renewed only by new rolling-stock leases. If IRFC paid full tax from FY27, EPS would be ~${n0(T * 100)}% lower (FY28E ₹${n2(taxEps28)} vs {{F.eps.1|n2}}) and ROE ~9.3%. On our P/B method the effect on the target is smaller (₹${n0(taxTp)} vs {{dcf.tp|inr}}), because only 2.5 years of retained profit would be lost; on any earnings-based method it would be a quarter.` },
    { callout: '**So what:** the 12-13% ROE is flattered by zero tax and earned on thin margins with high leverage. Sustainable ROE after the tax shield ends is nearer 10%, below the cost of equity, unless the new lending lifts NIM well above 2%.' },
  ],
};

module.exports = { funding, capital, roaTree };
