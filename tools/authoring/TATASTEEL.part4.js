// Tata Steel report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./TATASTEEL.ctx');
const { C, D, F, SQ, ST, n0, n1, bld, euF, MULT } = X;
const QC = C.q1fy27, CALL = C.q1call, sq = q => SQ.find(r => r.q === q);
const qr = (k, f = n0) => ['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => f(sq(q)[k]));

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: India at ₹19,162 a tonne, the Netherlands at ~zero, the UK loss halved`,
  blocks: [
    { p: `In the Jun-2026 quarter consolidated revenue was ₹${n0(QC.revenue)} cr (+14% YoY) and EBITDA ₹${n0(QC.ebitda)} cr (+25% YoY; ₹${n0(QC.ebitdaPerT)} a tonne). India delivered ${QC.india.deliveriesMt} Mt (+9% YoY; maintenance shutdowns at Meramandali and Kalinganagar) and earned ₹${n0(QC.india.ebitda)} cr, ₹${n0(QC.india.ebitdaPerT)} a tonne, as realisations rose ₹${n0(QC.india.realisationQoQ)} a tonne QoQ. The Netherlands earned €${QC.nl.ebitdaEurM}m with the Direct Sheet Plant shut; the UK lost £${-QC.uk.ebitdaGbpM}m (−£48m in Q4). The West Asia war added ~₹1,200 cr of unplanned costs. Profit after tax was ₹${n0(QC.pat)} cr after ₹${QC.exceptional} cr of exceptional items (employee separation in India, UK redundancy). Capex ₹${n0(QC.capex)} cr; working capital built up, and net debt rose to ₹${n0(QC.netDebt)} cr (2.3x).` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Consolidated revenue', ...qr('sales')], ['Consolidated EBITDA (company)', ...qr('coEbitda')], ['Consolidated deliveries (Mt)', ...qr('consDelMt', v => v.toFixed(2))],
      ['Standalone EBITDA', ...qr('saEbitda')], ['Standalone EBITDA per tonne (₹)', ...qr('saEbitdaPerT')], ['Netherlands EBITDA', ...qr('nlEbitda')], ['UK EBITDA', ...qr('ukEbitda')],
      ['NINL, Thailand, others, eliminations', ...qr('restEbitda')],
      ['Net debt, company basis', '–', '80,144', n0(QC.netDebt)],
    ], source: 'Q1FY27 press release and presentation (30-Jul-2026) p.2, 25, 27, 31-33' } },
    { exhibit: { type: 'table', title: 'What management said on 31-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Prices', CALL.prices], ['Costs', CALL.costs], ['Netherlands', CALL.netherlands], ['UK', CALL.uk], ['India projects', CALL.india], ['Debt', CALL.debt],
    ], source: 'Q1FY27 earnings call transcript (31-Jul-2026, tatasteel.com)' } },
    { callout: `**What we take from it:** Q2 India EBITDA per tonne should fall from Q1's level but rupee EBITDA can hold on volume; we assume ~₹16,400 a tonne for Q2-Q4 and ₹${n0(bld[0].ept)} for FY27E on ${n1(bld[0].vol)} Mt (guidance implies ~24.5 Mt; Q1's shutdowns make that a stretch). Europe: ₹${n0(euF[0])} cr of EBITDA in FY27E (Netherlands ₹2,000 cr, UK −₹650 cr). Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: recurring "exceptional" items, a going-concern note in the Netherlands, and Screener\'s definitions',
  blocks: [
    { p: 'The accounts are unqualified, but four things need adjusting. (1) **Exceptional items recur**: ₹855 cr in FY25, ₹1,032 cr in FY26 and ₹345 cr in Q1FY27 (employee separation schemes in India, restructuring in the Netherlands and UK, offset by asset sales); FY24 carried ₹5,093 cr for the UK closure and impairment. (2) **Screener moves items**: its operating profit is ~₹400-1,150 cr below the company\'s EBITDA (non-finance operating income moved to other income) and it adds exceptional items to other income. (3) **TSN\'s going-concern uncertainty**: the FY26 accounts of Tata Steel Netherlands carry a material uncertainty after the regulator\'s April letter. (4) **Accelerated depreciation** of ~₹1,200 cr a year on mining assets whose leases end in 2030 depresses reported profit without touching cash.' },
    { exhibit: { type: 'table', title: 'From company EBITDA to our basis (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Company EBITDA (segment total)', '34,848', 'India 34,979; Netherlands 2,722; UK −2,569; Others −284'],
      ['Less: non-finance operating income moved by Screener', '−496', 'Our "unallocated" line; added back in other income'],
      { hl: true, cells: ['**Screener operating profit (our EBITDA basis)**', '**34,352**', 'Used for history, forecasts and multiples'] },
      ['Profit after tax (Screener, before minorities)', '10,886', 'After ₹1,032 cr of exceptional items'],
      ['Profit to owners', '10,794', 'TATASTEEL.patch.js; EPS ₹8.65 on 1,247 cr shares'],
    ], source: 'AR FY26 note 43 and P&L; Q4FY26 presentation; Screener.in schedules; GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items, although Tata Steel books some almost every year (₹350-1,000 cr), so reported profit will likely be lower than ours; our P/E history uses Screener\'s reported EPS to owners (troughs out). The bigger accounting risk is a Netherlands impairment or closure provision if the coke-plant timeline is forced: we flag it, we do not model it.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `Tata Sons owns ${OH.named[0][1]}% (promoter group ${CT.promoters}% at Jun-2026), unchanged for years; it received ₹1,285 cr of dividends from Tata Steel in FY26. Indian institutions own ${CT.dii}% (LIC ${OH.named[1][1]}% at Mar-2026, down from 7.81%), foreign investors ${CT.fii}% and about ${n0(OH.shareholders / 1e5)} lakh individuals most of the rest (${CT.public}%). The shareholder base is very broad and retail-heavy for a cyclical stock.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', (CT.public + CT.government).toFixed(2) + '%']], source: 'BSE shareholding pattern via Screener.in (Jun-2026); named holders from AR FY26 (31-Mar-2026).' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a Tata-group board, candid disclosure, and a long habit of funding Europe',
  blocks: [
    { p: `Chairman: ${C.management.chairman}. CEO & MD: ${C.management.ceo.split(',')[0]}; ED & CFO: ${C.management.cfo.split(',')[0]}. The same team has run the company through the FY21-22 deleveraging, the subsidiary mergers and the UK restructuring.` },
    { verdicts: D.governance.map(([a, b, v]) => [a, v, b, v === 'Good' ? 'Supports the case' : v === 'Mixed' ? 'The main governance question' : 'Monitor']), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 materials' },
  ],
};

const STB = ST.filter(s => s.ebitda);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E`,
  blocks: [
    { p: `We forecast four segments: India (deliveries × revenue and EBITDA per tonne), Netherlands and UK (revenue and margin), and Others; less ₹500 cr a year to reach Screener's EBITDA basis. Capex ₹${F.capex.map(n0).join(' / ')} cr; depreciation at 4.4% of gross block (~₹14,700 cr in FY27E, as in Q1); other income ₹1,600-1,700 cr; finance cost ₹7,100-7,200 cr; tax 29-30% (UK losses get no credit); payout 40%. EBITDA ₹${F.ebitda.map(n0).join(' / ')} cr: flat after FY27E, because India's spread eases while Europe recovers.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street: consolidated EBITDA (₹ crore; estimates standing on 30-Sep-2026)', head: ['', 'FY27E', 'FY28E', 'FY28E India EBITDA/t (₹)'], rows: [
      { hl: true, cells: ['**GAM Research**', `**${n0(F.ebitda[0])}**`, `**${n0(F.ebitda[1])}**`, `**${n0(bld[1].ept)}**`] },
      ...STB.map(s => [`${s.broker.split(' (')[0]} (${s.date.slice(8)}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][+s.date.slice(5, 7) - 1]})`, n0(s.ebitda.FY27E), n0(s.ebitda.FY28E), (s.thesis.match(/₹([\d,]+) \/ ([\d,]+) per tonne/) || [])[2] || '–']),
    ], source: 'Broker notes as cited in the street table (their EBITDA bases differ slightly: company vs Screener); GAM Research' } },
    { callout: `**Where we differ:** our FY27E EBITDA (₹${n0(F.ebitda[0])} cr) is inside the street's ₹40,300-45,700 cr; our FY28E (₹${n0(F.ebitda[1])} cr) is below every broker we have (₹43,800-52,500 cr) because we expect a slower European recovery, add only ~1 Mt of India volume in FY28E and put India's EBITDA per tonne at ₹15,500 (brokers ₹15,400-19,400: MOSL and Emkay close to us, BOB and ICICI Direct well above). Our India multiple (${MULT.base}x) sits inside the street's 6.5-8.5x.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
