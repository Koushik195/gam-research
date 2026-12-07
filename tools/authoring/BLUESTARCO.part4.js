// Blue Star report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./BLUESTARCO.ctx');
const { C, D, F, A, b, Q1, FY26, G, n0, n1, n2, pc, ttmOI, ttmOIex, withEps, epsCagr, epsAdj } = X;
const OI = C.otherIncomeFy26, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +13%, EBITDA −13%, profit −15%; the room-AC margin fell to 2.9%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Revenue', n0(Q1.revenue), `+${n1(Q1.revenueYoY)}%`, 'Projects and room ACs grew; commercial refrigeration fell ~15%'],
      ['EMP & Commercial AC', n0(Q1.empRev), `+${n1(Q1.empYoY)}%`, `EBIT ${n1(Q1.empMargin)}% vs ${n1(Q1.empMarginLastYear)}%: project mix and input costs`],
      ['Unitary Products', n0(Q1.upRev), `+${n1(Q1.upYoY)}%`, `EBIT ${n1(Q1.upMargin)}% vs ${n1(Q1.upMarginLastYear)}%: room ACs +${Q1.racValueGrowth}% in value (+${Q1.racVolumeGrowth}% volume) vs industry +${Q1.industryValueGrowth}%; ~${Q1.costPassedPct}% of a ~${Q1.costNeededPct}% cost rise passed on`],
      ['Prof. Electronics', n0(Q1.peRev), `${n1(Q1.peYoY)}%`, `EBIT ${n1(Q1.peMargin)}%`],
      ['EBITDA', n0(Q1.ebitda), '−12.5%', `Margin ${n1(Q1.ebitdaMargin)}% vs ${n1(Q1.ebitdaMarginLastYear)}%; 29-37% below brokers' estimates`],
      ['Net profit', n0(Q1.pat), '−15%', `EPS ₹${n2(Q1.eps)} vs ₹${n2(Q1.epsLastYear)}; depreciation ₹57 cr (+39%)`],
      ['Order book / net cash', `${n0(Q1.orderBook)} / ${n0(Q1.netCash)}`, `+${n1(Q1.orderBookYoY)}% / –`, `Segment 1 order inflow ₹${n0(Q1.orderInflowS1)} cr (+${Q1.orderInflowS1YoY}%), ~₹1,500 cr data centres; net cash ₹${n0(Q1.netCash)} cr vs ₹${n0(Q1.netCashLastYear)} cr`],
    ], source: 'Q1FY27 presentation (7-Aug-2026) and call transcript (filed 13-Aug-2026); Emkay and Motilal Oswal (7-Aug-2026)' } },
    { p: `**FY26 in one paragraph.** ${rup(FY26.why)}` },
    { exhibit: { type: 'table', title: 'What management has said', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['Unitary margin', rup(G.segment2Fy27), 'We model EBIT 6.5% for FY27E (EBITDA {{as.segments.1.marginPct.0|pct}}): guidance, not the hope of 7-7.5%'],
      ['Projects margin', rup(G.segment1), 'We model EBIT ~7.0-7.3%, the top of the range'],
      ['Data centres', rup(G.dataCentre), 'Inside our Segment 1 growth of +{{as.segments.0.growth.0|pct0}} / +{{as.segments.0.growth.1|pct0}} / +{{as.segments.0.growth.2|pct0}}'],
      ['Size ambition', rup(G.revenueAmbition), `Implies ~17% a year to FY29; we model ₹{{F.sales.2|num}} cr`],
      ['Room-AC market', rup(G.rac), 'Plausible for volumes; says nothing about margins'],
      ['Capex', rup(G.capex), 'We model ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr'],
    ], source: 'Q4FY26 call (7-May-2026) and Q1FY27 call (7-Aug-2026)' } },
    { callout: '**So what:** the MD called Q1 "a four-test-match series" with the first match lost. The problem is not demand (room-AC volumes grew 18%) but price: when a late summer left stock in the trade and rivals sold older, cheaper models, Blue Star defended share and gave up margin. Q2 and Q3 face easy comparisons (Unitary EBIT 6.2% and 8.5% last year); the test is whether prices hold into summer 2027.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Clean accounts; watch working capital and the one-offs in FY23 and FY26',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit', `${C.management.auditor}; unmodified opinion on the FY26 accounts`, 'Green'],
      ['Cash conversion', 'Cash from operations ₹1,815 cr over FY21-FY26 against net profit of ₹2,202 cr (82%); FY26 only ₹154 cr as receivables and inventory rose', 'Amber'],
      ['One-offs', `FY23: ₹170.81 cr gain on land sale (EPS ₹20.8 reported, ~₹${n1(epsAdj[2023])} before it). FY26: ₹38.8 cr Labour-Code charge (EPS ₹25.7 reported, ~₹${n1(epsAdj[2026])} before it). Screener puts both inside other income`, 'Amber (adjusted)'],
      ['Other income', `₹${n1(OI.total)} cr in FY26 (₹${n0(OI.fy25Total)} cr in FY25): mutual-fund gains ₹${n1(OI.mfSaleGain + OI.fvGain)} cr, interest ₹${n1(OI.bankDeposits + OI.otherInterest)} cr, grants ₹${n1(OI.govtGrant)} cr, bill discounting and tax refunds ₹${n1(OI.others)} cr. Year to Jun-2026 ₹${n0(ttmOI)} cr on Screener (₹${n0(ttmOIex)} cr before the Labour-Code entries). We forecast ₹{{F.otherIncome.0|num}} cr for FY27E`, 'Green'],
      ['Segment reporting', 'Segment result is after depreciation (EBIT); segment depreciation is disclosed yearly, so segment EBITDA can be rebuilt', 'Green'],
      ['Contingent liabilities', `₹${n0(C.contingent.totalMar26)} cr (5% of net worth), mostly income tax; separately the WJT claim of ~₹462 cr in ICC arbitration (Oman), unprovided`, 'Amber'],
      ['Share-based pay', `ESOP 2024 cost ₹${n1(FY26.esopCost)} cr in FY26`, 'Green'],
    ], source: 'AR FY24 (note 35); AR FY26 (notes 29, 38, 40); Q3FY26 and Q4FY26 calls; Screener.in' } },
    { callout: '**Accounting flag: GREEN.** Nothing suggests reported profit is unreliable. Two practical points: use EPS before one-offs when comparing years (FY23 is flattered by a third), and treat the projects\' receivables and contract assets (₹2,863 cr at Mar-2026) as the main balance-sheet risk.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Advani family (promoter group) holds ${n2(OH.promoter)}%. At Jun-2026 foreign funds held ${n2(OH.fii)}%, Indian institutions ${n2(OH.dii)}% (mutual funds ${n2(OH.mutualFunds)}%) and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(1)} lakh holders. ${OH.trend} We could not find a dated list of named institutional holders for Jun-2026 (see data gaps).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Jun-2025', 'Dec-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoters (Advani family)', '36.48', '36.48', '36.48', '36.49'], ['Foreign institutions', '16.21', '14.66', '13.80', '12.75'], ['Domestic institutions', '23.37', '26.76', '27.78', '28.24'], ['Public and others', '23.92', '22.09', '21.93', '22.50'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
  { callout: '**So what:** a 36.5% family stake with a 63.5% free float means no supply overhang. The shift from foreign to Indian funds over the past year is the market\'s marginal buyer changing, not a governance signal.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professional, family-led board with a long clean record',
  blocks: [
    { p: `Chairman & Managing Director: ${C.management.chairmanMd}. Managing Director: ${C.management.md}. Executive Director: ${C.management.ed}. Group CFO: ${C.management.cfo}. Chairmen Emeriti: ${C.management.emeriti}. Board: ${C.management.board}. Auditor: ${C.management.auditor}.` },
    { verdicts: [
      ['Audit and accounts', 'Strong', 'Deloitte; unmodified opinion; one-offs disclosed as exceptional items', 'No accounting red flags.'],
      ['Board', 'Strong', 'Professional MD (B Thiagarajan) alongside the family Chairman; majority non-executive board', 'Balanced.'],
      ['Capital allocation', 'Moderate', 'Capex matched cash flow; ₹1,000 cr QIP in 2023 at ₹770 (half today\'s price); payout ~30-35%', 'Growth-first; little free cash returned.'],
      ['Related parties', 'Strong', 'No foreign parent royalty; subsidiaries wholly owned or small JVs', 'Clean structure.'],
      ['Disclosure', 'Moderate', 'Quarterly segment revenue and EBIT, order book and inflow; no room-AC, data-centre or export revenue in rupees each quarter', 'Adequate; the growth engines are only partly visible.'],
      ['Candour', 'Strong', 'Management called Q1 "disappointing" and explained it in detail', 'Credible.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY24, AR FY26; Q1FY27 presentation and call' },
  ],
};

const col = s => `${s.broker} (${s.date.slice(5, 7)}/${s.date.slice(2, 4)})`;
const loE = Math.min(...withEps.map(s => s.eps.FY28E)), hiE = Math.max(...withEps.map(s => s.eps.FY28E));
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; below every broker for FY28',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr (Q1FY27 ran at ₹57 cr a quarter); interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr; tax {{as.taxRate.0|pct0}}. EPS grows ~${Math.round(epsCagr)}% a year over FY26-29E from a weak base; against FY25's ₹${n2(A.eps[b - 1])}, FY27E EPS is still lower.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (actuals incl. exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash and investments (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['Revenue FY27E (₹ cr)', '{{F.sales.0|num}}', ...withEps.map(s => n0(s.revenue.FY27E))],
      ['Revenue FY28E (₹ cr)', '{{F.sales.1|num}}', ...withEps.map(s => n0(s.revenue.FY28E))],
      ['EBITDA margin FY27E', '{{F.ebitdaMargin.0|pct}}', ...withEps.map(s => n1(s.margin.FY27E) + '%')],
      ['EBITDA margin FY28E', '{{F.ebitdaMargin.1|pct}}', ...withEps.map(s => n1(s.margin.FY28E) + '%')],
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n2(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n2(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'Emkay, BOBCAPS, Motilal Oswal (7-Aug-2026) and PL Capital (8-Aug-2026), reports read. Revenue and margins as published (₹ bn converted).' } },
    { callout: `**Why we are below the street for FY28.** Brokers' FY28E EPS runs from ₹${n1(loE)} to ₹${n1(hiE)}; ours is ₹${n2(F.eps[1])}. Revenue is in line. The gap is margin: we assume ${n1(F.ebitdaMargin[1])}% EBITDA in FY28E against 7.3-7.7%, because we take Unitary EBIT back to 7.5%, not the 8%+ of FY23-FY26, after Q1FY27 showed how fast competition erodes it; and depreciation of ₹${n0(F.dep[1])} cr follows Q1's run-rate. A one-point miss in FY28 EBITDA margin moves EPS by ~₹${n1(F.sales[1] * 0.01 * 0.75 / F.shares)}.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
