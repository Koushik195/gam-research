// CIE Automotive India report, part 4: H1 CY26 and the outlook, earnings quality, ownership and the parent, governance,
// and our forecasts against the street.
const X = require('./CIEINDIA.ctx');
const { C, D, F, AS, H1, ST, n0, n1, n2, price, oiTreasury } = X;
const RP = D.relatedParty, OH = D.ownership;
const bk = n => ST.find(s => s.broker === n);
const MO = bk('Motilal Oswal'), AR = bk('Arihant Capital'), ID = bk('ICICI Direct');

const h1 = {
  id: 'h1', nav: 'H1 CY26 and the outlook', kicker: 'Latest results', title: 'H1 CY26: revenue +13%, net profit +18%; Q2 margin dipped on West Asia costs',
  blocks: [
    { exhibit: { type: 'table', title: 'Recent results (₹ crore, Screener basis)', head: ['', 'Q2CY25', 'Q1CY26', 'Q2CY26', 'H1 CY25', 'H1 CY26', 'H1 growth'], rows: [
      ['Revenue', '2,369', '2,612', '2,621', '4,642', n0(H1.sales), '+12.7%'],
      ['EBITDA (before other income)', '337', '402', '390', '672', n0(H1.ebitda), '+17.9%'],
      ['  margin', '14.2%', '15.4%', '14.9%', '14.5%', `${n1(H1.ebitda / H1.sales * 100)}%`, '+0.6pp'],
      ['Other income', '23', '31', '31', '60', n0(H1.oi), ''],
      ['Net profit', '204', '249', '236', '410', n0(H1.pat), '+18.3%'],
      ['EPS (₹)', '5.37', '6.57', '6.21', '10.81', n2(6.57 + 6.21), '+18.2%'],
    ], source: 'Screener.in quarterly results (Q2CY26 = Apr-Jun 2026, results of 23-Jul-2026)' } },
    { p: 'Q1CY26 (Jan-Mar) was strong on both sides: India +15% and Europe back to a 15.7% margin. Q2CY26 was softer: India +13% against a market up ~16.5%, and an ~80bp India margin hit from energy, gas and consumables costs linked to the West Asia conflict, which management expects to recover from customers over two quarters. Europe\'s 15.9% margin and a 6% fall in euro sales showed that the restructuring has worked but the market has not turned. The stock fell ~13% in the days after the results; on the call investors pressed management on growth lagging peers.' },
    { exhibit: { type: 'table', title: 'What management said (Q2CY26 call, 23-Jul-2026); the company gives no numerical guidance', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['India growth', 'Aims to grow 12-15% a year; Q2 behind the market because of two-wheeler aluminium exits, flat exports and weak Hyundai volumes.'],
      ['India margin', 'West Asia-linked cost increases (~80bp in Q2) to be passed on over two quarters.'],
      ['Europe', 'Market expected to fall 2-3% in CY26 and similar in CY27; margins to stay above 15%; Mexico down ~20% in Q2 after GKN\'s ownership change.'],
      ['Capex', 'H1 ~₹210 cr; H2 "significantly higher": forging presses, iron-casting export line, gears, composites, robotic stamping, two or three greenfield projects under study.'],
      ['Acquisitions', 'Looked at, but valuations of Indian targets are too high; plastics deprioritised, magnetic products held flat.'],
    ], source: 'Q2CY26 earnings call transcript (23-Jul-2026)' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean underneath, but read past the German one-offs, the grants and the year-end factoring',
  blocks: [
    { exhibit: { type: 'table', title: 'Reported vs recurring profit (₹ crore)', head: ['', 'CY21', 'CY22', 'CY23', 'CY24', 'CY25'], rows: [
      ['Reported net profit', '393', '−136', '1,125', '828', '828'],
      ['Recurring PAT (continuing, before exceptional items)', ...C.annualKpis.slice(1).map(k => n0(k.recurringPat))],
      ['EPS before one-offs (₹)', ...C.annualKpis.slice(1).map(k => n2(k.cleanEps))],
      ['Main differences', 'German loss, CY21 deferred tax', 'German write-down ₹923 cr', 'German sale gain ₹327 cr', 'Discontinued ₹7 cr', 'Discontinued ₹5 cr'],
    ], source: 'Screener.in; Q4CY25 investor presentation (recurring PAT); AR CY22-CY25 discontinued-operations notes' } },
    { exhibit: { type: 'table', title: 'Other income, CY25 (₹ crore): what is in the ₹109 cr', head: ['Item', 'CY25', 'CY24', 'Comment'], wide: [3], rows: [
      ['Fair-value gains on mutual funds', '48.0', '42.0', 'Treasury: our 4.2% yield on net cash'],
      ['Interest (deposits, cash-pool loans to CIE group)', '17.1', '16.1', 'Cash-pool loans ₹522 cr (Dec-25) → ₹865 cr (Jun-26)'],
      ['Government grants (Maharashtra PSI 2013 and others)', '34.3', '75.0', 'Of which CACIL eligibility catch-ups ₹23.3 cr / ₹65.9 cr; in other operating income from CY26'],
      ['Asset sales and miscellaneous', '1.9', '6.6', ''],
      ['Share of associates (solar SPVs) + discontinued operations', '7.5', '~10', 'German sale receivable interest ₹5.2 cr in CY25'],
    ], source: 'AR CY25 note 27B and segment/discontinued notes; Screener.in' } },
    { p: `Three things to watch. **Grants:** the company counts Maharashtra incentive grants as recurring; they added ₹75 cr to CY24 profit before tax and ₹34 cr to CY25, which flatters CY24 and makes CY25's flat recurring PAT look weaker than the business (ex-grants, recurring PAT rose ~4%). **Factoring:** ₹478 cr of receivables were sold without recourse at Dec-25 (₹420 cr at Dec-24), so December receivables (24 days) and cash flow look better than the average of the year; receivables more than doubled to ₹1,341 cr by Jun-26. **Other income in our model:** ₹${n0(F.otherIncome[0])} cr in CY26E (treasury ₹${n0(oiTreasury[0])} cr + ₹${AS.otherIncome[0]} cr of sourced items), against ₹${H1.oi} cr in H1 CY26.` },
    { callout: '**Our view:** accounting is conservative and audited by B S R & Co. (KPMG network). The issues are presentation, not substance: the German sale is finished, the grants are real cash from the state, and factoring is common in the sector. We flag accounting AMBER only because of the cash pool and the year-end working-capital timing.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `CIE Automotive S.A. owns ${OH.categories.promoters}% through Participaciones Internacionales Autometal Dos (PIA2), unchanged for years. Indian funds held ${OH.categories.dii}% at Jun-2026 (16% in Dec-2023), foreign funds ${OH.categories.fii}% and the public ${OH.categories.public}%. ${OH.note}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Money flows with the parent and Mahindra, CY25 (₹ crore)', head: ['Flow', '₹ crore', 'What it is'], wide: [2], rows: [
    ['Dividend paid to PIA2 (CIE)', n1(RP.cy25.dividendToPIA2), '₹7 a share for CY24; 65.7% of the ₹266 cr paid'],
    ['Loans given into the CIE S.A. cash pool (gross, in the year)', n1(RP.cy25.loansGivenToCieSA), 'Up to €250m a year each way, at most €50m outstanding, 3.8-4.2%'],
    ['Loans taken from the CIE S.A. cash pool (gross)', n1(RP.cy25.loansTakenFromCieSA), 'Short-term sweeps by CIE Galfor (Spain)'],
    ['Interest received / paid on the pool', `${n1(RP.cy25.interestReceivedFromCieSA)} / ${n1(RP.cy25.interestPaidToCieSA)}`, 'Roughly nets out'],
    ['Loans to PIA2 and to CIE Automotive de Mexico', `${n1(RP.cy25.loanToPIA2)} / ${n1(RP.cy25.loanToCieMexico)}`, 'Group companies outside CIE India'],
    ['Services bought from CIE S.A.', n1(RP.cy25.servicesFromCieSA), 'Services charged by the parent (related-party note)'],
    ['Sales to Mahindra & Mahindra', n0(RP.cy25.salesToMM), '~32% of India sales'],
    ['Steel and parts bought from Mahindra Auto Steel / Mahindra Accelo', `${n1(RP.cy25.purchasesMahindraAutoSteel)} / ${n1(RP.cy25.purchasesMahindraAccelo)}`, 'Steel service centres'],
  ], source: 'AR CY25 related-party note; shareholder approvals for material related-party transactions' } },
  { callout: `**Our read:** a 65.7% parent that runs the business well, takes ~₹175 cr a year in dividends and uses CIE India's cash in its own treasury. Loans to related parties rose from ₹${RP.loansToRelatedParties['Dec-24']} cr (Dec-24) to ₹${RP.loansToRelatedParties['Dec-25']} cr (Dec-25) and ₹${RP.loansToRelatedParties['Jun-26']} cr (Jun-26): the H1 CY26 increase alone (₹343 cr) equals ~70% of H1 net profit. The terms are approved by minority shareholders and the rate is market-linked, but the money earns ~4% and is exposed to the parent's credit.` },
] });

const governance = {
  id: 'governance', nav: 'Governance', kicker: 'Governance', title: 'Governance: run from Bilbao, chaired by a Mahindra veteran, with one real issue (the cash pool)',
  blocks: [
    { exhibit: { type: 'table', title: 'Who runs it', head: ['Role', 'Person'], wide: [1], rows: Object.entries(C.management).map(([kk, v]) => [{ ceo: 'Chief executive (calls)', edCeo: 'Executive Director and CEO (statutory)', cfo: 'Chief financial officer', strategy: 'Strategy', chair: 'Chairman' }[kk] || kk, v]).concat([['Auditor', C.auditors.statutory]]), source: 'AR CY25; Q2CY26 call transcript' } },
    { p: 'Positives: a conservative dividend and capex policy, audited by a Big Four network firm, and a clean record since the 2014 combination. Negatives: decisions are taken in Spain; the company gives no guidance; the cash pool means a minority-owned Indian company lends to its parent; and related-party dealings with the parent (services, the pool) and with Mahindra group companies (sales, steel) are large and recurring.' },
  ],
};

const fc = (s, y) => (s && s.eps && s.eps[y] != null ? n1(s.eps[y]) : '–');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for CY26-28E, in line with the street',
  blocks: [
    { p: `We build revenue from India and Europe (incl. Mexico) segment revenue, apply margins before other income (India 15.6-16.0%, Europe 14.2-14.8%), depreciate a gross block of ~₹9,700 cr (incl. ~₹3,000 cr of goodwill) at ${AS.depRateOnGrossBlock}% with capex of ₹${AS.capex.join(' / ')} cr, take interest of ₹${AS.interest.join(' / ')} cr, other income as above and tax of ${AS.taxRate[0]}%. CY26E uses H1 CY26 actuals. EPS is on 37.94 cr shares. Every assumption is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'CY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. CY22-CY23 reported profit includes the German write-down and sale gain.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'CY26E', 'CY27E', 'CY28E'], rows: [
      ['EPS (₹), GAM', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}'],
      ['EPS (₹), Motilal Oswal (23-Jul-26)', fc(MO, 'CY26E'), fc(MO, 'CY27E'), '–'],
      ['EPS (₹), ICICI Direct (27-Apr-26)', fc(ID, 'CY26E'), fc(ID, 'CY27E'), '–'],
      ['EPS (₹), Arihant (24-Jul-26)', fc(AR, 'CY26E'), fc(AR, 'CY27E'), fc(AR, 'CY28E')],
      ['Revenue (₹ cr), GAM', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['Revenue (₹ cr), Motilal Oswal / Arihant', `${n0(MO.revenue.CY26E)} / ${n0(AR.revenue.CY26E)}`, `${n0(MO.revenue.CY27E)} / ${n0(AR.revenue.CY27E)}`, `– / ${n0(AR.revenue.CY28E)}`],
      ['EBITDA margin, GAM', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['EBITDA margin, Motilal Oswal / Arihant', `${MO.ebitdaMargin.CY26E}% / ${AR.ebitdaMargin.CY26E}%`, `${MO.ebitdaMargin.CY27E}% / ${AR.ebitdaMargin.CY27E}%`, `– / ${AR.ebitdaMargin.CY28E}%`],
    ], source: 'Motilal Oswal (Morning India, 24-Jul-2026), ICICI Direct (27-Apr-2026), Arihant Capital (24-Jul-2026); brokers\' margins may include other operating income' } },
    { callout: `Our CY26E EPS (₹${n1(F.eps[0])}) is ~${Math.abs(Math.round((F.eps[0] / MO.eps.CY26E - 1) * 100))}% below Motilal Oswal's and ICICI Direct's ₹${n1(MO.eps.CY26E)} because we assume H2 net profit grows ~10% (H1: +18%) as the Europe restructuring base effect and the euro tailwind fade. For CY27E we are close to the street (₹${n1(F.eps[1])} vs ₹${n1(MO.eps.CY27E)}-${n1(AR.eps.CY27E)}). Arihant is the most bullish (margins rising to ~17%). The gap between us and the street is in the multiple, not the earnings.` },
  ],
};

module.exports = { h1, quality, ownership, governance, forecasts };
