// Shree Cement report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./SHREECEM.ctx');
const { C, D, F, SG, n0, n1, bld, ebSep, MULT } = X;
const QC = C.q1fy27, CALL = QC.call;
const sq = q => SG.quarterly.find(r => r.q === q);

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: volume +15%, EBITDA ₹${n0(QC.ebitdaScreener)} cr; the fuel shock cut EBITDA per tonne to ₹${n0(QC.ebitdaPerT)}`,
  blocks: [
    { p: `In the Jun-2026 quarter Shree sold ${n1(QC.consolVolume)} MT consolidated (${n1(QC.consolVolumeLY)} MT a year earlier; India ${n1(QC.standaloneVolume)} MT, +17%), at 62% utilisation in India. Revenue rose 18% to ₹${n0(QC.revenue)} cr; EBITDA was ₹${n0(QC.ebitdaScreener)} cr (−5%), ₹${n0(QC.ebitdaPerT)} a tonne against ₹1,339, because contracted petcoke and Omani gypsum did not arrive after the West Asia war began: Shree burned high-ash domestic coal (petcoke 9% of fuel, from 54%), fuel cost rose to ₹1.95 per kcal from ₹1.82, the clinker factor fell from 1.58 to 1.50, and Shree had to sell more ordinary cement to bulk buyers (trade share 62% from 71%). UAE sales nearly stopped in April-May. Profit to owners was ₹${n0(QC.patOwners)} cr (EPS ₹${QC.eps}), down 18%.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Sales volume (MT)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n1(sq(q).salesMt))],
      ['Revenue (₹ cr)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).sales))],
      ['EBITDA, Screener basis (₹ cr)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).screenerEbitda))],
      ['EBITDA per tonne (₹)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).ebitdaPerT))],
      ['Revenue per tonne incl. power (₹)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).revPerT))],
      ['Net profit to owners (₹ cr)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).patOwners))],
    ], source: 'Screener.in (consolidated, Profit for EPS); consolidated volumes from the Q1FY27 call (31-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management said on 31-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Demand', CALL.demand], ['Prices', CALL.prices], ['Costs', CALL.costs], ['Capacity', CALL.capacity], ['Balance sheet', CALL.balance], ['Other', CALL.other],
    ], source: 'Q1FY27 earnings call transcript (31-Jul-2026, filed 6-Aug-2026)' } },
    { callout: `**What happened after the call (to 30-Sep):** industry volumes rose 13.1% in July and 12.5% in August (ICRA), and ICRA cut its FY27 demand forecast to 6-7% on 30-Sep. Prices were flat at ~₹349 a bag in August (Centrum, 27-Aug-2026). Crisil reaffirmed AAA/Stable on 24-Sep-2026, expecting FY27 EBITDA per tonne to moderate and recover to ~₹1,100 over the medium term. The share price fell from ~₹26,000 at the results to ₹22,345 on 30-Sep-2026. We assume FY27E EBITDA of ₹${n0(bld[0].ebitda)} cr on ${n1(bld[0].vol)} MT (₹${n0(bld[0].ept)}/t). Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean, conservative depreciation; small one-offs; the UAE is a black box',
  blocks: [
    { p: 'Five things to watch. (1) **Depreciation is conservative**: Shree uses the written-down-value method in India (subsidiaries straight line), so new plants carry a heavy early charge (₹3,007 cr in FY25, 76% of EBITDA) and reported profit understates cash earnings when capex is high; peers mostly use straight line, so P/E comparisons flatter them. (2) **One-offs are small**: Screener\'s exceptional items were +₹5 cr (FY25) and +₹37 cr (FY26) after tax; FY26 other operating revenue includes ₹124 cr of provisions written back (management excludes ₹80 cr of one-time items from its ₹4,222 cr standalone operating EBITDA). (3) **Incentives**: state incentives of ₹121-192 cr a year sit in revenue, and ₹317.54 cr of a disputed Rajasthan subsidy is booked but not received. (4) **Power**: merchant power sales (₹955 cr) are in revenue with no segment profit disclosed. (5) **UAE**: management withholds the subsidiary\'s EBITDA while asking investors to use consolidated numbers.' },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Consolidated EBITDA as reported (incl. other income)', '5,299', 'AR FY26 consolidated P&L'],
      ['Less: other income', '−661', 'Treasury income'],
      { hl: true, cells: ['**EBITDA, Screener basis (consolidated)**', `**${n0(X.A26.screenerEbitda)}**`, 'Our EBITDA line'] },
      ['Standalone operating EBITDA (company, ex one-offs)', '4,222', 'Q4FY26 call (₹1,161/t on 36.4 MT of cement)'],
      ['Net profit before / after minorities', '1,749 / 1,744', 'Union Cement minority ₹5 cr'],
      ['EPS (₹)', '483.24', '3.608 cr shares'],
    ], source: 'AR FY26 (consolidated statements); Q4FY26 call; Screener.in; GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items; our P/E history uses reported EPS to owners (one-offs are small). We do not deduct contingent liabilities or add the disputed subsidy; the CCI case (₹416 cr in total) is a risk, not a base case.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Bangur promoter group owned ${CT.promoters}% at Jun-2026, through investment companies (Shree Capital Services 24.90%, Digvijay Finlease 11.74%, FLT 9.98%, Mannakrishna Investments 5.66%) and family trusts. Indian institutions held ${CT.dii}% (up from 14.65% a year earlier) and foreign investors ${CT.fii}% (down from 10.07%). Retail and others hold ~${n1(CT.public + CT.government)}%, across only ${n0(CT.shareholders)} shareholders: at ₹22,345 a share Shree is one of the highest-priced stocks in India. The free float is ~37%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', n1(CT.public + CT.government) + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a frugal, engineering-led family company with a clean record; disclosure is the weak spot',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Execution and capital allocation', 'Good', 'Builds capacity fast and cheaply; no debt-funded growth for 15 years; no overpriced acquisitions.', 'Delivers what it builds.'],
      ['Capital efficiency', 'Weak', 'Utilisation ~60-65%; ~₹10,000 cr of treasury; ROE 5.6-12.1% FY23-26.', 'Shareholders carry idle capital.'],
      ['Control and minority interests', 'Moderate', 'Family holds 62.6% through investment companies; no pledges; small related-party flows (AR FY26 note 41).', 'Aligned, but minorities have little say.'],
      ['Board', 'Good', '~57% independent (Crisil); professional MD from Holcim; family chair and vice chair.', 'Standard for a family company.'],
      ['Disclosure', 'Weak', D.governance.disclosure, 'Consolidated numbers cannot be split.'],
      ['Political contributions', 'Watch', '₹38 cr in FY25, none in FY26 (AR FY26 note 33).', 'Legal; worth noting.'],
      ['Dividends', 'Moderate', 'Payout 28-35% (₹110 for FY25, ₹150 for FY26), well below what the cash pile allows.', 'Room to return more.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Crisil (24-Sep-2026); Q4FY26 and Q1FY27 calls' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n0(F.eps[0])} in FY27E, ₹${n0(F.eps[1])} in FY28E, ₹${n0(F.eps[2])} in FY29E`,
  blocks: [
    { p: `We forecast one consolidated business: volume × cement revenue per tonne plus power sales, and volume × EBITDA per tonne (Screener basis). Capex ₹${X.AS.capex.map(n0).join(' / ')} cr; depreciation at ${X.AS.depRateOnGrossBlock}% of gross block (written-down value; ₹2,400-2,500 cr guided for FY27 standalone); other income from a ${X.AS.treasuryYield[0]}% yield on net cash plus ₹${X.AS.otherIncome[0]} cr; finance cost ₹${X.AS.interest[0]} cr; tax ${X.AS.taxRate.join(' / ')}%; payout ${X.AS.payout[0]}%. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: D.street.estHead, rows: D.street.estRows.map(r => r.map(c => (c === '@GAM_EB27' ? n0(bld[0].ebitda) : c === '@GAM_EB28' ? n0(bld[1].ebitda) : c === '@GAM_EPS27' ? n0(F.eps[0]) : c === '@GAM_EPS28' ? n0(F.eps[1]) : c === '@GAM_EPT28' ? n0(bld[1].ept) + ' (consol.)' : c === '@GAM_MULT' ? MULT.base + 'x Sep-28E' : c))), source: 'Broker notes as cited in the street table; GAM Research. PL is consolidated; BOBCAPS, ICICI Securities, Emkay and Choice publish standalone (India) estimates, which exclude the UAE.' } },
    { callout: D.street.estCallout.replace('@EBSEP', n0(ebSep)).replace('@MULT', MULT.base) },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
