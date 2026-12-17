// MAPMYINDIA report, part 3: latest quarter and guidance; earnings quality (accounting flag). As of 30-Sep-2026.
const X = require('./MAPMYINDIA.ctx');
const { C, SG, A, F, n0, n1, n2, Y26, Q1, EPSX, OI, OB, ai } = X;
const SA = SG.annual, SQ = SG.quarterly, OIx = Y26.otherIncome;
const treasInc = OIx.interestDeposits + OIx.interestInvestments + OIx.profitOnRedemption + OIx.fvtplGain + OIx.dividend;
const conv = [1, 2, 3].map(i => ({ y: SA.y[i], open: SA.openOrderBook[i - 1], bill: SA.billing[i], rev: SA.revenue[i] }));

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Q1.revenueYoYPct}%, all of it from IoT; management gives a margin floor, not a growth number`,
  blocks: [
    { p: `**The quarter (results and call, 4-Aug-2026).** Revenue ₹${n1(Q1.revenueCr)} cr (+${Q1.revenueYoYPct}% year on year, −3.7% on Q4), company EBITDA ₹${n1(Q1.ebitdaCr)} cr (margin ${Q1.ebitdaMarginPct}% vs ${Q1.ebitdaMarginYearAgoPct}% a year earlier), net profit ₹${n1(Q1.patCr)} cr (+${Q1.patYoYPct}%). Map-led revenue was ₹${n1(Q1.mapLedCr)} cr (+${Q1.mapLedYoYPct}%); IoT-led ₹${n1(Q1.iotLedCr)} cr (+${Q1.iotLedYoYPct}%), with hardware up from ₹${n1(Q1.iotHardwareYearAgoCr)} cr to ₹${n1(Q1.iotHardwareCr)} cr. By customer: automotive +${Q1.automotiveYoYPct}%, enterprise +${Q1.enterpriseYoYPct}%, government +${Q1.governmentYoYPct}% (seasonally its weakest quarter). JM Financial had expected ₹156 cr of revenue and a 45.2% margin and downgraded the stock to Reduce the next day.` },
    { p: `**The write-off.** ${Q1.writeOff} The gross amounts sit in different lines, so reported EBITDA is understated by ~₹4 cr and other income overstated by ~₹3.2 cr. We keep both as reported.` },
    { exhibit: { type: 'table', title: 'What management has said (and not said)', head: ['Topic', 'Wording', 'Source'], wide: [1], rows: C.guidance.map(g => [g.what, g.text, `${g.src === 'q1call' ? 'Q1FY27 call' : g.src === 'q4call' ? 'Q4FY26 call' : 'Q4FY26 presentation'}, ${X.sd(g.published)}`]), source: 'Company call transcripts and presentations' } },
    { pair: [
      { type: 'column', title: 'Billing has been 35-41% of the opening order book', unit: '₹ crore', x: conv.map(c => c.y), series: [{ name: 'Opening order book', values: conv.map(c => Math.round(c.open)), fmt: 'num' }, { name: 'Billing in the year', values: conv.map(c => Math.round(c.bill)), fmt: 'num' }, { name: 'Revenue', values: conv.map(c => Math.round(c.rev)), fmt: 'num' }], labels: 'all', source: 'Company (Q4FY26 presentation); FY24 billing from JM Financial\'s table' },
      { type: 'column', title: 'New orders: 63% fixed price in FY26, the rest volume projections', unit: '₹ crore', x: SA.y.slice(1), series: [{ name: 'Fixed price', values: SA.newOrdersFixed.slice(1), fmt: 'num' }, { name: 'Volume projections', values: SA.newOrdersVolume.slice(1), fmt: 'num' }], labels: 'all', source: 'Company (Q4FY26 presentation, slide 11)' },
    ] },
    { p: `**How we read the order book.** The open order book was ₹${n0(Y26.orderBookCr)} cr at Mar-26 (+17%), after ₹${n0(Y26.newOrdersCr)} cr of new orders and ₹${n0(Y26.billingCr)} cr of billing. The company says it converts over 3-4 years. Billing was ${n0(conv[1].bill / conv[1].open * 100)}% of the opening book in FY25 and ${n0(conv[2].bill / conv[2].open * 100)}% in FY26, and revenue ~90% of billing. The same ratios on ₹1,754 cr give ~₹553 cr of FY27E revenue, +17%: that is our forecast (₹${n0(F.sales[0])} cr). Consensus has ₹601 cr (+27%). Two cautions. First, ₹${n0(SA.newOrdersVolume[3])} cr of FY26's new orders are volume projections (per vehicle or per API call), not committed amounts; the car maker's 'time-shift' is what such projections look like when they miss. Second, the ₹1,000 cr revenue goal once set for FY28 is now, in the chairman's words, a question "of timing". Our FY28E is ₹${n0(F.sales[1])} cr.` },
    { callout: `**What we assume:** revenue +${X.BUILD.map(r => n1(r.growth)).join('% / +')}% in FY27-29E and a company-basis EBITDA margin of ${X.BUILD.map(r => n1(r.pctCo)).join('% / ')}%, just above management's "35% plus". We do not assume the 43-45% margins of the best quarters persist: they came with a product mix (little hardware) that the company's own growth plan is moving away from.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Accounting flag AMBER: clean audit, but a new auditor found two old errors, a quarter of profit is treasury income, and development costs are capitalised',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checklist', head: ['Test', 'Finding', 'View'], wide: [1], rows: [
      ['Audit opinion and auditor', `Unmodified. MSKA & Associates LLP audited FY26 for the first time; FY25 was audited by the previous auditors (AR FY26 note 50).`, 'Fine; note the change'],
      ['Prior-period corrections', `Note 45: for years the final dividend was booked in the year it was proposed rather than when shareholders approved it, and the ESOP reserve was not adjusted for options exercised or lapsed. Both were corrected in FY26 by restating equity. No effect on profit.`, 'AMBER: small, but basic errors that stood for years'],
      ['Other income', `₹${n1(Y26.otherIncomeCr)} cr in FY26 = ${n0(Y26.otherIncomeCr / Y26.pbtCr * 100)}% of pre-tax profit. Treasury income ₹${n1(treasInc)} cr, of which ₹${n1(OIx.profitOnRedemption + OIx.fvtplGain)} cr is gains on funds and investments (realised ₹${n1(OIx.profitOnRedemption)} cr, mark-to-market ₹${n1(OIx.fvtplGain)} cr), which can reverse.`, 'AMBER: value the business and the cash separately'],
      ['Capitalised development', `Map and software development is capitalised: intangible assets ₹52 cr plus ₹7.6 cr under development at Mar-26; depreciation and amortisation rose from ₹${n0(A.dep[ai('FY23')])} cr (FY23) to ₹${n0(A.dep[ai('FY26')])} cr (FY26). Capex was ${n0(A.capex[ai('FY26')] / A.sales[ai('FY26')] * 100)}% of revenue in FY26.`, 'Watch: EBITDA flatters; use EBIT and free cash flow too'],
      ['Cash conversion', `Operating cash was ${n0(A.cfo[ai('FY26')] / A.pat[ai('FY26')] * 100)}% of net profit in FY26 (${n0(A.cfo[ai('FY25')] / A.pat[ai('FY25')] * 100)}% in FY25); free cash flow ₹${n0(A.fcf[ai('FY26')])} cr against profit of ₹${n0(A.pat[ai('FY26')])} cr.`, 'AMBER: well below profit'],
      ['Receivables', `₹${n0(Y26.receivablesFy25Cr)} cr to ₹${n0(Y26.receivablesCr)} cr (+33%) on +2% revenue; ₹${n1(Y26.provisionReceivablesCr)} cr provided; government is the majority; ₹4 cr written off in Q1FY27.`, 'AMBER: the main risk in the accounts'],
      ['Tax', `Effective rate 29.1% in FY26 (28.2% in FY25), above the 25.2% statutory rate: joint-venture losses are not deductible, and FY26 had ₹${n1(Y26.earlierYearTaxCr)} cr of earlier-year tax.`, 'Conservative, if anything'],
      ['Minorities and related parties', 'Minority interest negligible. Purchases from two entities controlled by key managers or their relatives: ₹3.3 cr in FY26. Sales to the Indonesian joint venture ₹12.7 cr.', 'Small'],
      ['"Cash" definition', `The headline ₹${n0(Y26.cashCr.total)} cr includes ₹${n1(Y26.cashCr.strategic)} cr of start-up and strategic investments.`, 'Presentation point; we exclude them from yield'],
    ], source: 'AR FY26 (notes 5, 10, 24, 30, 45, 50; related-party note); Q1FY27 call; Screener.in' } },
    { pair: [
      { type: 'stacked', title: `EPS with and without treasury income: ₹${n2(EPSX[2].core)} of FY26's ₹${n2(EPSX[2].eps)} came from the business`, unit: '₹ per share', x: EPSX.map(e => e.y), series: [{ name: 'EPS before other income', values: EPSX.map(e => +e.core.toFixed(2)), fmt: 'n2' }, { name: 'Other income after tax', values: EPSX.map(e => +e.oi.toFixed(2)), fmt: 'n2' }], labels: 'all', source: 'Screener.in (FY24-26); GAM (FY27-29E). Other income after tax at each year\'s tax rate.' },
      { type: 'column', title: 'Cash from operations has run below net profit', unit: '₹ crore', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Net profit', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => A.pat[ai(y)]), fmt: 'num' }, { name: 'Cash from operations', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => A.cfo[ai(y)]), fmt: 'num' }, { name: 'Free cash flow', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => A.fcf[ai(y)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated)' },
    ] },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26', ...OI.map(o => o.y)], rows: [
      ['Average treasury, excl. strategic stakes', '~595', ...OI.map(o => n0(o.avg))],
      ['Treasury income', n1(treasInc), ...OI.map((o, i) => i ? n1(o.treas) : `${n1(o.treas)} (Q2-Q4)`)],
      ['  as % of average treasury', '~8%', ...OI.map(() => `${OB.yieldPct}%`)],
      ['Q1FY27 actual (incl. ₹3.2 cr write-back)', '–', n1(OI[0].q1), '–', '–'],
      ['Other items (FX, refunds)', n1(Y26.otherIncomeCr - treasInc), ...OI.map(o => n1(o.misc))],
      { hl: true, cells: ['**Other income**', `**${n1(Y26.otherIncomeCr)}**`, ...OI.map(o => `**${n1(o.total)}**`)] },
    ], source: 'AR FY26 note 24; Q1FY27 results; GAM. ' + X.ASJ._otherIncomeWhy } },
  ],
};

module.exports = { guidance, quality };
