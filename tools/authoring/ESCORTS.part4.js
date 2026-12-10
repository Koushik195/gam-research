// Escorts Kubota report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./ESCORTS.ctx');
const { C, D, F, EH, eh, Q1, n0, n1, medTp, epsSep, SG } = X;
const G = C.guidance, F26 = C.fy26, OW = D.ownership;

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: 'Q1FY27: revenue +28%, margin 11.1%, profit +27% before one-offs; guidance raised to mid-single digits',
  blocks: [
    { p: `In the Jun-2026 quarter consolidated revenue was ₹${n0(Q1.revenue)} cr (+${Q1.revenueYoY}%) on ${n0(Q1.tractors)} tractors (+${Q1.tractorsYoY}%; domestic +${Q1.domesticYoY}% vs the industry's +${Q1.industryYoY}%) and ${n0(Q1.ce)} construction machines (+${Q1.ceYoY}%). EBITDA rose 10% to ₹${n1(Q1.ebitda)} cr, but the margin fell to ${Q1.ebitdaMargin}% (${Q1.ebitdaMarginLY}% a year earlier) as material cost rose to ${Q1.materialPct}% of revenue (${Q1.materialPctLY}%). Other income of ₹${n1(Q1.otherIncome)} cr (+33%, incl. mark-to-market gains on debt funds) lifted profit to ₹${n1(Q1.pat)} cr (EPS ₹${Q1.eps}): +27% on Q1FY26 before its railway and land gains, but only +4.5% on the continuing figure reported a year ago.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Tractors', '30,591', '32,257', n0(Q1.tractors), `+${Q1.tractorsYoY}%`],
      ['Revenue', '2,500', '2,968', n0(Q1.revenue), `+${Q1.revenueYoY}%`],
      ['EBITDA (margin)', '321 (12.9%)', '381 (12.8%)', `${n0(Q1.ebitda)} (${Q1.ebitdaMargin}%)`, '+10%'],
      ['Other income', '156', '122', n0(Q1.otherIncome), '+33%'],
      ['Profit from continuing operations before exceptional items', n0(Q1.patLYexExc), '321', n1(Q1.pat), '+27%'],
      ['Reported profit (incl. railway sale and land gain)', '1,397', '321', n1(Q1.pat), '−72%'],
    ], source: 'Q1FY27 presentation pp.5-21 (consolidated); Q1FY26 tractors derived from the reported growth' } },
    { p: `What management said on 3-Aug-2026 and what followed by 30-Sep-2026: ${G.industry} ${G.costs} Exports flat in FY27. Capex ${G.capex.replace('FY27 ', '')} August volumes were 10,072 (+19.1%) and Apr-Aug ${n0(SG.fy27ToDate.tractors)} (+${SG.fy27ToDate.growthPct}%). The monsoon ended at 87% of normal.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, but FY26 reported profit was 43% one-off',
  blocks: [
    { p: `The accounts are unqualified (${C.governance.auditor}). Three things need care. (1) One-offs: FY26 profit of ₹${n0(F26.pat)} cr includes the after-tax gain on the railway sale (₹${n0(F26.discontinued.saleGainAT)} cr) and on Faridabad land sold to Sona (₹65 cr), less a ₹39 cr Labour Code charge; FY25 includes ~₹91 cr of tax one-offs (a change in tax rate and losses used on the amalgamation); FY23 a ₹53 cr loss on the Tadano JV. Screener puts the exceptional items and discontinued operations into "other income" (₹1,618 cr for FY26 vs ₹566 cr in the accounts). (2) Share count: the company's EPS excludes shares held by its welfare trusts; Screener's FY21-FY23 EPS includes them. (3) Other income is ~30% of pre-tax profit and includes ₹206 cr of fair-value gains on debt funds in FY26, which move with interest rates.` },
    { exhibit: { type: 'table', title: 'Reported vs recurring profit (consolidated, ₹ crore)', head: ['', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ['Reported net profit', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(eh(f).pat))],
      ['One-offs after tax', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => (eh(f).oneOffsAT ? n0(eh(f).oneOffsAT) : '–'))],
      { hl: true, cells: ['**Recurring net profit**', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => `**${n0(eh(f).exPat)}**`)] },
      ['Shares for EPS (crore, company basis)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => eh(f).shares.toFixed(2))],
      ['EPS reported / recurring (₹)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => `${n1(eh(f).eps)} / ${n1(eh(f).exEps)}`)],
      ['Memo: Screener EPS (₹)', '48.3', '97.4', '113.1', '214.0'],
    ], source: 'AR FY22-FY26 (EPS notes, exceptional items, note 43); Q4FY26 presentation p.15 (normalised PAT); GAM Research. FY24 includes the railway business (₹134 cr profit).' } },
    { callout: `**Our approach:** forecasts carry no exceptional items and no discontinued operations, and other income is built from treasury yield, not from the FY26 or Q1FY27 run-rate (which include mark-to-market gains). The engine divides by all 11.19 cr issued shares (Screener), ~1.7% more than the company's basic count (ESOP-trust shares), which makes our forecast EPS slightly conservative against the history.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Promoters hold ${OW.promoters}% (Jun-2026): Kubota Corporation ${OW.kubota}% and the Nanda family ${OW.nandaFamily}% (mainly through Har Parshad & Co, 9.59%); no pledge is reported. Indian institutions hold ${OW.diis}% (down from 12.2% in Dec-2025), foreign portfolio investors ${OW.fiis}% (up from 5.2% a year earlier), and ${n0(OW.shareholders)} retail and other holders ${OW.public}%; ${OW.others}% is non-promoter non-public (IEPF and trusts). The free float is only ~30%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [['Kubota Corporation (Japan)', '54.07%'], ['Nanda family and companies', '13.97%'], ['Domestic institutions', OW.diis + '%'], ['Foreign portfolio investors', OW.fiis + '%'], ['Retail and others', OW.public + '%'], ['Non-promoter non-public', OW.others + '%']], source: 'BSE shareholding pattern via Screener.in (Jun-2026); promoter split AR FY26 note 15(g). Named non-promoter holders not retrieved (gap).' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: two promoters, one with control; good disclosure; idle cash and parent dealings to watch',
  blocks: [
    { p: C.governance.board + ' Nikhil Nanda (grandson of the founder) is Chairman and MD; Kubota appoints the Deputy MD (Akira Kato since Aug-2025) and three directors. The company holds quarterly calls, publishes detailed presentations and normalises its own profit.' },
    { verdicts: [
      ['Audit and accounts', 'Strong', `${C.governance.auditor}; one-offs and discontinued operations clearly disclosed; normalised profit published.`, 'No accounting red flags.'],
      ['Board', 'Moderate', 'Six independents of thirteen; executive chair from the Nanda family; Kubota nominees.', 'Two promoters must agree on big decisions (e.g. buybacks).'],
      ['Related parties (Kubota)', 'Watch', C.governance.rpt, 'Transfer prices with the parent matter for margins.'],
      ['Pay', 'Watch', C.governance.pay, 'High relative to the company\'s size and returns.'],
      ['Disclosure', 'Good', 'Quarterly calls and presentations with segment, volume and share data.', 'Better than most mid-cap industrials.'],
      ['Capital allocation', 'Weak', 'Kubota\'s 2022 money ~70% unspent after four years; net cash ~₹9,800 cr; payout ~27% plus a one-off ₹18 special dividend.', 'Idle cash dilutes ROE to ~11%.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate governance report, Board\'s report, AGM notice); Q1FY27 call' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n0(F.eps[0])} in FY27E (flat), ₹${n0(F.eps[2])} by FY29E`,
  blocks: [
    { p: 'We forecast tractors × revenue per tractor, where revenue per tractor is built from four lines (tractors at a realisation per unit, non-tractor agri, construction equipment, subsidiaries), an EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, capex of ₹875 / 900 / 900 cr, depreciation at 6.5% of gross block, other income of 6.4% on opening net cash, tax of 24% and a 28% payout. No exceptional items. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Tractors sold', ref: 'kpi.units' }, { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (actuals incl. exceptional and discontinued)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. FY27E EPS growth is against reported FY26 EPS (Screener basis), which includes the railway gain.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'Street', 'Comment'], wide: [3], rows: [
      ['FY27E EPS (₹)', '{{F.eps.0|n1}}', 'Motilal 125.2; BOB Caps 121.3; Bloomberg consensus 124.1', 'In line'],
      ['FY28E EPS (₹)', '{{F.eps.1|n1}}', 'Motilal 139.5; BOB Caps 136.3; Bloomberg consensus 140.9', 'In line'],
      ['Targets', '{{dcf.tp|inr}}', `Post-Q1: Motilal ₹3,348 (Neutral), JPMorgan ₹3,400 (Hold), BOB Caps ₹2,869 (Sell); median ₹${n0(medTp)}`, `Street median = ${n1(medTp / epsSep.base)}x our Sep-28E EPS`],
    ], source: 'Motilal Oswal (3-Aug-2026), BOB Capital Markets (4-Aug-2026, incl. Bloomberg consensus), Investing.com (JPMorgan, 4-Aug-2026); GAM Research' } },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
