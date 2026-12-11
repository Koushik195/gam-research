// ACE report, part 4: Q1FY27, earnings quality, ownership, governance, forecasts vs street.
const X = require('./ACE.ctx');
const { C, D, F, A, n0, n1, b, SQ, QL, Q1, FY26, epsCagr, epsCore, eps26 } = X;
const MG = C.management, OI = FY26.otherIncomeNote, T = FY26.treasury;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: best-ever first quarter, revenue +20.5%, profit +22%; guidance withheld',
  blocks: [
    { p: `Revenue ₹${n1(Q1.revenue)} cr (+${n1((Q1.revenue / Q1.revenuePrior - 1) * 100)}%), EBITDA on Screener's basis ₹${SQ.at(-1).ebitda} cr (${SQ.at(-1).opm}% vs ${SQ.at(-5).opm}%), company EBITDA including other income ₹${n1(Q1.ebitdaCo)} cr (${Q1.ebitdaCoMargin}%), other income ₹55 cr (a mark-to-market recovery after −₹6 cr in Q4FY26), depreciation ₹${n1(Q1.dep)} cr, finance cost ₹${n1(Q1.finance)} cr, PBT ₹${n1(Q1.pbt)} cr (+24%), tax ₹${n1(Q1.tax)} cr, PAT ₹${n1(Q1.pat)} cr (+22%), EPS ₹${Q1.eps}. CMCE revenue ₹${n1(Q1.cmceRev)} cr (+22%) on ${n0(Q1.volCmce)} units (+17%); agri ₹${n1(Q1.agriRev)} cr. Gross margin fell ~140 bp on steel (+~20%). Exports ~3% and defence ~5% of revenue.` },
    { exhibit: { type: 'table', title: 'What management said (Q4FY26 call, 21-May-2026; Q1FY27 call, 21-Jul-2026)', head: ['Topic', 'Comment'], wide: [1], rows: C.guidance.map(([t, c]) => [t, c]), source: 'Transcripts as cited' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: Q4 is the peak, Q1-Q2 the trough', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly net profit: ₹84-119 cr for nine quarters', unit: 'Net profit (₹ crore)', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean operations, a treasury that adds noise',
  blocks: [
    { p: `Cash from operations was ₹${n0(A.cfo[b])} cr in FY26 (${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit) and ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr over FY22-26 against ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr of profit. **Other income** of ₹${n1(OI.total)} cr in FY26 was interest ₹${n1(OI.interest)} cr, fair-value gains on funds ₹${n1(OI.fvtplGains)} cr, dividends ₹${n1(OI.dividend)} cr and rent, asset sales and other items ₹${n1(OI.rent + OI.assetSaleGain + OI.misc)} cr (AR FY26 note 23): ~${Math.round(OI.total / FY26.pbt * 100)}% of pre-tax profit, and about 40% of it mark-to-market. The fund book is not plain cash: alternative investment funds ₹${n0(T.aif)} cr (Level-2 fair value, up from ₹${n0(T.aifFY25)} cr), listed equity ₹${n0(T.equity)} cr and portfolio-management schemes ₹${n0(T.pms)} cr. Other income swung from −₹6 cr in Q4FY26 to ₹55 cr in Q1FY27 on markets alone. **Exceptional items** are small (EPS before them ₹${n1(epsCore[2025])} in FY25, ₹${n1(epsCore[2026])} in FY26).` },
    { p: `**Judgement areas.** Expected-credit-loss provisions on receivables (₹${n1(FY26.impairmentFinAssets)} cr in FY26), warranty provisions and inventory valuation. A central-excise classification dispute (₹70 cr with interest and penalty at Mar-2025) no longer appears in FY26's contingent liabilities; income-tax claims are ₹7 cr. The KATO JV (ACE's ₹100 cr contribution in kind) will need a fair-value judgement in FY27. Auditor: ${FY26.auditor}.` },
    { callout: '**Accounting flag: AMBER.** The operating accounts are clean and cash-backed. The flag is for the treasury: ~20% of pre-tax profit comes from a ₹1,370 cr portfolio a third of which is in alternative investment funds, valued on Level-2 inputs and marked to market each quarter. We value earnings with it at a 7.5% yield; a bad year for markets would cut EPS by several rupees.' },
  ],
};

const OW = D.ownership;
const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the promoter group held ${OW.categoriesPct.promoter}%, foreign investors ${OW.categoriesPct.fii}%, domestic institutions ${OW.categoriesPct.dii}% and the public ${OW.categoriesPct.public}% across ${n0(OW.shareholders)} shareholders; no pledges. ${OW.change}.` },
    { exhibit: { type: 'table', title: 'Named holders', head: ['Holder', '% of shares', 'As of / source'], wide: [0], rows: OW.named.map(([h, p, s]) => [h, p.toFixed(2) + '%', s]), source: 'AR FY26 note on share capital (holders above 5%, Mar-2026); Jun-2026 categories from the BSE shareholding pattern' } },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a founder-led family company; capable, with capital-allocation questions',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Founder Vijay Agarwal 28.76%, Mona Agarwal 24.65%, Sorab Agarwal 6.15%, Surbhi Garg 5.82% (Mar-2026); no pledges', 'Aligned'],
      ['Management', `${MG.cmd}; ${MG.wtd}; ${MG.cfo}; ${MG.president}`, 'Family-run; candid calls'],
      ['Board pay', MG.pay, 'Reasonable'],
      ['Track record', 'Revenue x2.7 and margin +6 points FY21-25; held 15% through FY26\'s volume fall; withheld FY27 guidance (a cautious style)', 'Good'],
      ['Capital allocation', '~6% payout; ₹450 cr in alternative investment funds; AGM approval sought to invest in equities and commodities; acquisitions flagged as the main growth lever', '**Watch**'],
      ['Promoter selling', 'Mona Agarwal (1.09%) and Sorab Agarwal (0.25%) sold in FY25, near the peak', 'Minor'],
      ['Audit and credit', `${FY26.auditor}; ${FY26.credit}`, 'Strong'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls' } },
    { callout: '**Governance flag: AMBER.** Nothing in the accounts troubles us and the family has built a dominant franchise. The amber is for capital allocation: a growing treasury run partly through alternative funds and equities, a token payout, and an appetite for acquisitions outside the core, all decided by a family that holds two-thirds of the shares.' },
  ],
};

const SB = X.latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: 12-14% growth at a flat 15% margin, a little below the street',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (consolidated)', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${n1(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Depreciation', n0(A.dep[b]), '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}'],
      ['Other income', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers standing on 30-Sep-2026 (₹)', head: ['Source', 'FY27E', 'FY28E', 'GAM vs broker FY28E'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date.slice(8)}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][+s.date.slice(5, 7) - 1]})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM**', `**${n1(F.eps[0])}**`, `**${n1(F.eps[1])}**`, ''] },
    ], source: 'Broker notes as dated; FundsIndia does not state EPS (30x on ₹1,282 implies ~₹42.7 FY28E)' } },
    { p: `Why: (1) revenue {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}}, built by segment (CMCE +17% / +14% / +13%; agri +2-5%; a token EPC line); (2) a Screener-basis EBITDA margin of {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, management's 15-16% range; (3) other income at a 7.5% yield on net cash plus ~₹8 cr of rent and sundries; (4) a 25.5% tax rate. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n1(eps26)}. Our FY28E is close to ICICI Direct's and ~7-13% below Asit C. Mehta's and PESB's, which assume a higher margin.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
