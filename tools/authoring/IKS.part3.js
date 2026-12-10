// IKS report, part 3: latest quarter and guidance (with an EBITDA bridge to FY28E) and earnings quality. As of 30-Sep-2026.
const X = require('./IKS.ctx');
const { C, Q1, Y26, A, F, b, n0, n1, BUILD, ai } = X;
const Q4 = Q1.q4Fy26, Q0 = Q1.q1Fy26;
const legFx = BUILD[1].legEb - (A.ebitda[b] - Y26.fxGainCr), tbRun = BUILD[1].tbInr * X.UB.truBridgeMarginPct[0] / 100;

const guidance = {
  id: 'quarter', nav: 'Latest quarter & guidance', kicker: 'Q1FY27 and guidance', title: `Q1FY27: +${n1(Q1.usdYoYPct)}% in dollars and a 35% underlying margin; TruBridge reset to US$300 m`,
  blocks: [
    { p: `**The quarter (Apr-Jun 2026, before TruBridge).** Revenue US$${Q1.usdRevenueM} m, +${n1(Q1.usdYoYPct)}% YoY and +${n1(Q1.usdQoQPct)}% QoQ in dollars; ₹${n0(Q1.revenueCr)} cr, +${n1(Q1.inrYoYPct)}% YoY. EBITDA ₹${n1(Q1.ebitdaCr)} cr (${n1(Q1.ebitdaPct)}%) after ~₹${Q1.acquisitionCostsCr} cr of TruBridge deal costs and with currency gains of only ₹${n1(Q1.fxGainCr)} cr (₹${n1(Q1.fxGainQ4Cr)} cr in Q4); adjusted for both, ${n1(Q1.adjEbitdaPct)}%, the same as Q4. ESOP cost was ₹${n1(Q1.esopCr)} cr (₹8.9 cr a year earlier). Tax rose to ${n1(Q1.taxPct)}% as an SEZ unit moved to a lower exemption, and the 48%-owned WWMG associate lost ₹${n1(-Q1.associateCr)} cr. PAT ₹${n1(Q1.patCr)} cr (+${n1((Q1.patCr / Q0.patCr - 1) * 100)}% YoY), EPS ₹${Q1.eps}. IKS also paid a client ₹${n0(Q1.upfrontCustomerPaymentCr)} cr upfront as a guarantee of the value of a new contract; net debt (before leases) was ₹${n1(Q1.netDebtCr)} cr at Jun-26.` },
    { exhibit: { type: 'table', title: 'Quarterly snapshot (company figures, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue (US$ m)', Q0.usdRevenueM, Q4.usdRevenueM, Q1.usdRevenueM, `+${n1(Q1.usdYoYPct)}%`],
      ['Revenue', n1(Q0.revenueCr), n1(Q4.revenueCr), n1(Q1.revenueCr), `+${n1(Q1.inrYoYPct)}%`],
      ['Implied rupee per US$ (revenue ÷ US$ revenue)', n1(Q0.revenueCr / Q0.usdRevenueM * 10), n1(Q4.revenueCr / Q4.usdRevenueM * 10), n1(Q1.revenueCr / Q1.usdRevenueM * 10), '–'],
      ['EBITDA (after ESOP, incl. FX)', n1(Q0.ebitdaCr), n1(Q4.ebitdaCr), n1(Q1.ebitdaCr), `+${n1((Q1.ebitdaCr / Q0.ebitdaCr - 1) * 100)}%`],
      ['EBITDA margin', `${n1(Q0.ebitdaCr / Q0.revenueCr * 100)}%`, `${n1(Q4.ebitdaPct)}%`, `${n1(Q1.ebitdaPct)}%`, '–'],
      ['PAT', n1(Q0.patCr), n1(Q4.patCr), n1(Q1.patCr), `+${n1((Q1.patCr / Q0.patCr - 1) * 100)}%`],
      ['Top-5 client share', `${Q1.top5Q1Fy26Pct}%`, '41.5%', `${Q1.top5Pct}%`, '–'],
    ], source: 'IKS Q1FY27 presentation. The implied rupee rate is below spot (~₹94.9 in Q1FY27) because hedging losses are recycled into revenue.' } },
    { exhibit: { type: 'table', title: 'What management has said (to 30-Sep-2026)', head: ['Date', 'Statement', 'Our read'], wide: [1, 2], rows: [
      ['24-Apr-2026 (deal call)', 'TruBridge accretive by ~US$5 m PAT in year one before synergies; combined margin 26-27% at first, back to early-to-mid 30s in a couple of years; leverage a little over 3x; ~US$36 m of interest', 'Built into our FY27-29E'],
      ['6-Aug-2026 (Q1 call)', 'Legacy growth aspiration 12%+ in constant currency; no TruBridge growth outlook', 'We use 12% / 11.5% for FY28-29E'],
      ['6-Aug-2026', 'TruBridge steady state ~US$300 m revenue, ~US$68 m EBITDA', 'Our FY28E: US$300 m, 25% margin (synergies starting)'],
      ['6-Aug-2026', 'Integration costs in Q2 "in a similar range" (~₹20 cr); legacy tax 22-23%; combined tax rate with Q2', 'We take ₹40 cr of FY27 deal costs and 23-24% tax'],
      ['6-Aug-2026', 'FY30 "True North": EBITDA ₹3,000 cr+, no dilution beyond ESOPs, net debt back to ~₹300 cr', `We reach ₹${n0(F.ebitda[2])} cr EBITDA in FY29E; net debt ~₹${n0(X.netDebtExLeases[2])} cr (before leases) at Mar-29E`],
    ], source: 'Deal call transcript (filed 29-Apr-2026), Q1FY27 call transcript' } },
    { pair: [
      { type: 'waterfall', title: `EBITDA bridge: FY26 ₹${n0(A.ebitda[b])} cr to FY28E ₹${n0(F.ebitda[1])} cr`, unit: '₹ crore', x: ['FY26', 'No FY26 FX gains', 'Legacy growth', 'TruBridge at ~22.5%', 'TruBridge synergies', 'FY28E'], series: [{ name: '₹ cr', values: [A.ebitda[b], -Y26.fxGainCr, legFx, tbRun, BUILD[1].tbEb - tbRun, F.ebitda[1]].map(Math.round), fmt: 'num' }], fmt: 'num', totalFmt: 'num', source: 'Screener.in (FY26), AR FY26 (FX gains), GAM estimates' },
      { type: 'column', title: `Quarterly net profit (₹ crore): ₹${n0(X.Q.pat[0])} cr to ₹${n0(X.Q.pat.at(-1))} cr`, unit: 'Net profit (₹ crore)', x: X.Q.labels, series: [{ name: 'Net profit', values: X.Q.pat, fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated; Q1FY27 after ~₹20 cr of deal costs)' },
    ] },
  ],
};

const cfoE = A.cfo.map((c, i) => Math.round(c / A.ebitda[i] * 100)), yrs = A.labels;
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Clean books in the main, but FX gains, an upfront client payment and rising receivable losses deserve watching',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checklist', head: ['Item', 'What we found', 'Our treatment'], wide: [1, 2], rows: [
      ['Currency gains', `₹${n1(Y26.fxGainCr)} cr in FY26 EBITDA (~${n0(Y26.fxGainCr / A.pbt[b] * 100)}% of PBT; ₹${n1(Q1.fxGainQ4Cr)} cr in Q4 alone); hedge losses of ₹${n1(-Y26.hedgeOciCr)} cr sat in OCI and are now recycled into revenue`, 'No FX gains forecast; effective rupee rate below spot for legacy revenue'],
      ['Upfront payment to a client (Q1FY27)', `₹${n0(Q1.upfrontCustomerPaymentCr)} cr guarantee of contract value; IKS shows operating and free cash flow "adjusted" for it`, 'Treated as an investment outflow (in FY27E capex), not ignored'],
      ['Receivables', `Debtor days ${require('./IKS').RR('Debtor Days').at(-1)} (Screener, FY26); 74.9 days in the AR; loss allowance ₹${n1(Y26.receivableLossAllowanceCr)} cr vs ₹1.6 cr in FY25`, 'Working capital held at FY26\'s 26% of revenue'],
      ['Tax rate', `FY26 ${n1(Y26.etrPct)}%; Q1FY27 ${n1(Q1.taxPct)}%`, '23% FY27E, 24% FY28-29E'],
      ['"Adjusted PAT"', `The company adds back amortisation of acquired intangibles (₹${n1(Q1.intangibleAmortisationCr)} cr in Q1): adjusted PAT ₹${n1(Q1.adjPatCr)} cr vs reported ₹${n1(Q1.patCr)} cr`, 'We use reported profit'],
      ['ESOP cost', `₹${n1(Y26.esopCr)} cr in FY26; ₹${n1(Q1.esopCr)} cr in Q1FY27 (2.5x a year earlier)`, 'Kept in EBITDA (as the company reports)'],
      ['Associate and related party', 'WWMG MSO (48%): losses of ₹9.2 cr in FY26 and ~₹5 cr a quarter now; it is also a client (₹34.2 cr of service income) and IKS has extended ~₹50 cr of other financial assets to it', 'Loss kept in EBITDA (Screener basis); flagged'],
      ['One-offs in the base', `FY25 other income included a ₹${n1(C.aquity.dapReversalFy25Cr)} cr earn-out reversal; FY26 finance cost a ₹${n1(Y26.debtWriteOffCr)} cr write-off of loan costs; Q4FY26 and Q1FY27 ₹45 cr of deal costs`, 'Not in forecasts beyond FY27\'s ₹40 cr deal costs'],
      ['TruBridge accounts', '2023-24 restated (revenue timing, contract costs, capitalised software); revenue reset on consolidation', 'Revenue taken at management\'s reset level; no growth until FY29E'],
    ], source: 'AR FY26, Q1FY27 presentation and call, TruBridge filings as quoted on the deal call' } },
    { pair: [
      { type: 'line', title: 'Cash from operations / EBITDA: 62% in FY26', unit: '% (Screener basis; CFO is after tax)', x: yrs, series: [{ name: 'CFO / EBITDA', values: cfoE, fmt: 'pct0' }], labels: 'all', min: 0, max: 110, source: 'Screener.in' },
      { type: 'column', title: 'Cash from operations vs net profit', unit: '₹ crore', x: yrs, series: [{ name: 'Cash from operations', values: A.cfo, fmt: 'num' }, { name: 'Net profit', values: A.pat, fmt: 'num' }], labels: 'none', source: 'Screener.in' },
    ] },
    { callout: '**Our view:** nothing here suggests aggressive accounting at IKS itself; the auditor (Price Waterhouse) gave a clean opinion and cash conversion has improved (operating cash ~93% of profit in FY26). But three habits deserve a discount: leaning on FX gains in a strong-dollar year, presenting cash flow "adjusted" for a ₹143 cr client payment, and an "adjusted PAT" that adds back acquisition amortisation, which will rise sharply once the TruBridge purchase-price allocation is booked. We use reported numbers throughout.' },
  ],
};

module.exports = { guidance, quality };
