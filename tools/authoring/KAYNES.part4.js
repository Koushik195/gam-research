// Kaynes Technology report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./KAYNES.ctx');
const { C, D, F, A, b, Q1, FY26, n0, n1, n2, pc, ttmOI, withEps, epsCagr } = X;
const G = C.guidance, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +40%, profit −24%; core EMS strong, metering cut, margins squeezed',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, as reported on 7-Aug-2026)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Revenue from operations', n1(Q1.revenue), `+${n1(Q1.revenueYoY)}%`, `Standalone EMS ₹${Q1.emsStandalone} cr (₹${Q1.emsStandalonePrev} cr), overseas ₹${Q1.overseas} cr (₹${Q1.overseasPrev} cr), metering ₹${Q1.metering} cr (₹${Q1.meteringPrev} cr)`],
      ['Gross margin', `${n1(Q1.grossMarginPct)}%`, `vs ${n1(Q1.grossMarginPrev)}%`, 'Component inflation, ~11% weaker rupee, pass-through lags a quarter'],
      ['EBITDA (excl. other income)', n1(Q1.ebitda), '+31%', `Margin ${n1(Q1.ebitdaMargin)}% (${n1(Q1.ebitdaMarginPrev)}%); other expenses fell as metering installation slowed`],
      ['Depreciation and amortisation', n1(Q1.dep), '+137%', 'Acquired order books now amortised quarterly; new plants'],
      ['Other income', n1(Q1.otherIncome), '−47%', 'QIP cash spent on OSAT and PCB'],
      ['Profit before tax', n1(Q1.pbt), `${n1(Q1.pbtYoY)}%`, `Finance cost ₹${n1(Q1.interest)} cr (+31%)`],
      ['Net profit', n1(Q1.pat), `${n1(Q1.patYoY)}%`, `Tax ${n1(Q1.taxRate)}%; EPS ₹${n2(Q1.eps)}`],
      ['Order book (Jun-2026)', n0(Q1.orderBook), '+20%', `Inflow ~₹${n0(Q1.orderInflow)} cr in the quarter`],
      ['Working capital and cash', `${Q1.nwcDaysTtm} days`, '', `Receivables ₹${n0(Q1.receivables)} cr (metering ₹${n0(Q1.receivablesMetering)} cr); operating cash flow −₹${-Q1.cfo} cr; capex ~₹${Q1.capex} cr`],
    ], source: 'Q1FY27 results (7-Aug-2026); Q1FY27 presentation p18-22; Q1FY27 call (8-Aug-2026)' } },
    { p: `**FY26 in one paragraph.** Revenue ₹${n0(FY26.revenue)} cr (+${n1(FY26.revenueYoY)}%), EBITDA ₹${n0(FY26.ebitda)} cr (${n1(FY26.ebitdaMargin)}%), net profit ₹${n0(FY26.pat)} cr, basic EPS ₹${n2(FY26.eps)} (+20%). ${rup(FY26.guidanceMiss)}. Management blamed two delayed government metering projects, the West Asia conflict and a ~90% cut in orders from its largest EV two-wheeler client. Standalone EMS, it said, generated ~₹250 cr of operating cash and cut its working-capital days from 83 (FY24) to 53 (FY26).` },
    { exhibit: { type: 'table', title: 'What management has said (14-May and 8-Aug-2026)', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['Growth', rup(G.growth), 'Revenue +{{F.salesGrowth.0|pct0}} / +{{F.salesGrowth.1|pct0}} / +{{F.salesGrowth.2|pct0}} (FY27-29E)'],
      ['Margin', rup(G.margin), 'EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}'],
      ['OSAT and PCB', rup(G.newBusinesses), 'We assume less than guided'],
      ['Metering', rup(G.metering), 'Down 12% and 10% in FY27-28E'],
      ['Cash', rup(G.cash), 'The engine holds working capital at FY26\'s share of sales: we do not bank the turnaround'],
      ['Capex', rup(G.capex), 'Capex ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr (FY27E includes ₹428 cr of advances capitalised; net of subsidy receipts)'],
    ], source: 'Q4FY26 call (14-May-2026); Q1FY27 call (8-Aug-2026)' } },
    { callout: '**So what:** management has stopped giving numbers it cannot control, after missing FY26 badly. The quarter showed what the company says it is: a strong EMS business carrying a cash-hungry metering arm and two start-ups. The next two quarters decide whether the cash promise ("positive by FY27-end") is believable; we do not assume it.' },
  ],
};

const CT = C.contingent;
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER. Clean opinion, but disclosure errors, discounted bills and a new auditor',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit', rup(C.management.auditor), 'Amber'],
      ['Disclosure', 'Kotak report (Dec-2025) on the Iskraemeco purchase-price allocation, related-party notes and cash flow; company admitted "errors in reporting of disclosure in notes to accounts"; netting of Iskraemeco\'s ₹52 cr capital reserve against Sensonic\'s ₹51 cr goodwill', 'Red'],
      ['Acquired intangibles', '₹115 cr of Iskraemeco customer contracts and ~₹320 cr in total from Iskraemeco and August Electronics; amortisation booked once a year until FY26 (₹32 cr in Q4FY26), quarterly from FY27', 'Amber'],
      ['Cash conversion', `Operating cash flow −₹42 cr (FY23), ₹88 cr (FY24), −₹82 cr (FY25), −₹${n0(-FY26.cfo)} cr (FY26), −₹${-Q1.cfo} cr (Q1FY27)`, 'Red'],
      ['Off-balance-sheet funding', `Bills discounted with banks ₹${n0(CT.billsDiscountedCr)} cr at Mar-2026 (₹${n0(CT.billsDiscountedPrevCr)} cr a year earlier); securitisation of metering receivables started`, 'Amber'],
      ['Other income', `₹157 cr in FY26 (30% of PBT), of which ₹100 cr bank interest on QIP cash; year to Jun-2026 ~₹${n0(ttmOI)} cr; we forecast ₹{{F.otherIncome.0|num}} cr in FY27E`, 'Amber'],
      ['Tax', `${n1(Q1.taxRate)}% in Q1FY27 (27.8% in FY26): start-up losses and amortisation cannot be offset`, 'Amber'],
      ['Contingencies', `Tax claims ₹${n1(CT.taxCr)} cr; NCLT claim on Gridcrest ₹${n0(CT.nclt)} cr; corporate guarantees to subsidiaries ₹${n0(CT.corporateGuaranteeCr)} cr; capital commitments ₹${n0(CT.capitalCommitmentsCr)} cr`, 'Amber'],
    ], source: 'AR FY26 (auditor\'s report; notes 6, 22, 29; business-combination note); Dec-2025 business update call; Q4FY26 and Q1FY27 calls' } },
    { callout: '**Accounting flag: AMBER, with a RED governance flag on the cover.** We found nothing that says the profits are not real, and the FY26 audit opinion was unmodified. But the disclosures have needed correcting, acquired intangibles and capital reserves were netted in a way that obscured them, cash conversion has been poor for four years, and more receivables are being sold to banks. A change of auditor to a larger firm (Walker Chandiok, from FY27) is the right step; its first review will matter.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (Ramesh Kunhikannan, Executive Vice Chairman, 53.43%, and Savitha Ramesh, Chairperson) held ${n2(OH.promoter)}%, foreign portfolio investors ${n2(OH.fii)}%, Indian institutions ${n2(OH.dii)}% (mutual funds ${n2(OH.mf)}%) and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(2)} lakh holders. ${rup(OH.trend)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Named holders above 1% (30-Jun-2026)', head: ['Holder', '% of shares'], rows: OH.named.map(r => [r[0], n2(r[1])]), source: 'Shareholding pattern at 30-Jun-2026 (company website, Regulation 46)' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: founder-led, a much stronger board, but a year of missed promises and disclosure errors',
  blocks: [
    { p: `Chairperson: ${rup(C.management.chair)}. Executive Vice Chairman: ${rup(C.management.evc)}. MD: ${rup(C.management.md)}. CFO: ${rup(C.management.cfo)}. Company Secretary: ${rup(C.management.cs)}. ${rup(C.management.board)}.` },
    { verdicts: [
      ['Audit and accounts', 'Watch', 'K.P. Rao & Co (unmodified, FY26); disclosure errors acknowledged Dec-2025; Walker Chandiok from FY27', 'Improving, unproven.'],
      ['Guidance and credibility', 'Poor', 'FY26 revenue guidance ₹4,500 cr → ₹4,000-4,100 cr → ₹3,626 cr actual; "near neutral" OCF → −₹600 cr; OSAT/PCB first-year targets cut twice', 'The market no longer takes guidance at face value; nor do we.'],
      ['Capital allocation', 'Moderate', '₹3,000 cr of QIPs in 18 months; Iskraemeco at ₹43 cr turned into a ₹1,300 cr receivable; OSAT heavily subsidised', 'Bold bets; one has gone wrong on cash.'],
      ['Promoter behaviour', 'Good', 'No pledge; holding diluted only by issues (63.6% to 53.5%); no selling', 'Aligned.'],
      ['Board', 'Improved', 'New independent directors from TVS Motor, BEL and ISRO (FY26-27)', 'Better oversight capacity.'],
      ['Disclosure', 'Improving', 'Business-line split, receivables and cash bridge now given on calls; rolling 12-month metrics promised', 'A response to the criticism.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Dec-2025, Q4FY26 and Q1FY27 calls; ICICI Direct (18-May-2026); shareholding patterns' },
  ],
};

const col = s => `${s.broker} (${s.date.slice(8, 10)}/${s.date.slice(5, 7)})`;
const fmt = (v, f) => (v == null ? 'n.d.' : f(v));
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; 25-50% below the street on FY28E',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr; interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr; tax {{as.taxRate.0|pct}} / {{as.taxRate.1|pct}} / {{as.taxRate.2|pct}}. EPS falls in FY27E (other income down ~₹100 cr, depreciation up ~₹70 cr, tax up) and then grows ~${Math.round((Math.pow(F.eps[2] / F.eps[0], 0.5) - 1) * 100)}% a year; FY26-29E EPS CAGR ~${Math.round(epsCagr)}%. Shares 6.70 cr; no dividend.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates. Forecast working capital is held at FY26\'s share of sales (engine; capital advances excluded), which is ~57% of sales: free cash flow stays negative and net debt rises unless the metering receivables are collected.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n1(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n1(s.eps.FY28E))],
      ['Revenue FY28E (₹ cr)', '{{F.sales.1|num}}', ...withEps.map(s => fmt(s.revenue?.FY28E, n0))],
      ['EBITDA margin FY28E', '{{F.ebitdaMargin.1|pct}}', ...withEps.map(s => fmt(s.margin?.FY28E, v => n1(v) + '%'))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'Motilal Oswal (8-Aug-2026), PL (10-Aug-2026) and ICICI Direct (11-Aug-2026) reports read.' } },
    { callout: '**Where we differ.** We are below every broker we read. Three reasons: (1) revenue: we shrink metering and give OSAT/PCB less than half of what management targets, so FY28E revenue is 11-17% below the street; (2) margin: we assume start-up losses and a slower pass-through of component costs; (3) below EBITDA: higher depreciation (acquired intangibles now amortised every quarter), more interest (working capital) and a tax rate above 30% in FY27E. Motilal Oswal\'s FY28E EPS of ₹125.5 needs everything to go right at once.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
