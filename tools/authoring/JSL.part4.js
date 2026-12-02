// Jindal Stainless report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./JSL.ctx');
const { C, D, F, SG, n0, n1, bld, ebSep, MULT, ST } = X;
const QC = C.q1fy27.consolidated, Q = C.q1fy27, CALL = C.q1fy27.call;
const sq = q => SG.quarterly.find(r => r.q === q);
const br = name => ST.find(s => s.broker === name);

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: volume −7% on the gas shortage, EBITDA per tonne a record ₹${n0(sq('Q1FY27').ebitdaPerT)}`,
  blocks: [
    { p: `The West Asia conflict cut industrial LPG and propane in the first weeks of April 2026; JSL's Jajpur and Hisar plants ran on them. Sales fell to ${Q.volumeKt} kt (−7.3% YoY, −9.5% QoQ) and utilisation was ~69-70% at the end of the quarter. Prices did the work: revenue per tonne rose to ₹${n0(sq('Q1FY27').revPerT)} (₹${n0(sq('Q4FY26').revPerT)} in Q4FY26) with nickel, so revenue was ₹${n0(QC.revenue)} cr (+10.5% YoY) and EBITDA ₹${n0(QC.ebitda)} cr (+1.4% YoY, −9% QoQ), ₹${n0(Q.ebitdaPerT)} a tonne. Other income ₹${QC.otherIncome} cr, share of associates ₹${QC.assoc} cr; profit ₹${n0(QC.pat)} cr (+7.7% YoY). Exports rose to ${Q.exportShare}% of volume (flat in tonnes). Net debt (company definition) ₹${n0(Q.netDebt)} cr, 0.53x EBITDA.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Sales volume (kt, standalone)', '626', '642', String(Q.volumeKt)],
      ['Revenue (₹ cr)', n0(QC.q1fy26.revenue), n0(QC.q4fy26.revenue), n0(QC.revenue)],
      ['EBITDA, company (₹ cr)', n0(QC.q1fy26.ebitda), n0(QC.q4fy26.ebitda), n0(QC.ebitda)],
      ['EBITDA per tonne, company (₹)', n0(sq('Q1FY26').repEbitdaPerT), n0(sq('Q4FY26').repEbitdaPerT), n0(sq('Q1FY27').repEbitdaPerT)],
      ['Revenue per tonne (₹)', n0(sq('Q1FY26').revPerT), n0(sq('Q4FY26').revPerT), n0(sq('Q1FY27').revPerT)],
      ['Net profit (₹ cr)', n0(QC.q1fy26.pat), n0(QC.q4fy26.pat), n0(QC.pat)],
      ['Standalone EBITDA per tonne (₹)', '16,700 (approx.)', '17,300 (approx.)', n0(Q.standalone.ebitdaPerT)],
    ], source: 'Q1FY27 presentation (3-Aug-2026) p.4-6, 10; Q4FY26 presentation; PL (5-Aug-2026) for standalone EBITDA per tonne (Q1FY26 and Q4FY26 derived from PL\'s +6% YoY and +2.3% QoQ)' } },
    { exhibit: { type: 'table', title: 'What management said on 4-Aug-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Volumes', CALL.volumes], ['Margins and costs', CALL.margins], ['Exports', CALL.exports], ['Trade policy', CALL.trade], ['Indonesia', CALL.indonesia], ['Subsidiaries', CALL.subsidiaries], ['Capex and growth', CALL.capex],
    ], source: 'Q1FY27 earnings call transcript (4-Aug-2026); Q4FY26 call (5-May-2026)' } },
    { callout: `**What we assume for the rest of FY27:** production was back to pre-war levels by August and demand "was never a concern", so Q2-Q4 volume of ~0.71 MT a quarter (+10% on FY26's Q2-Q4) and ₹21,000/t: FY27E EBITDA ₹${n0(bld[0].ebitda)} cr on ${n1(bld[0].vol)} MT. PT Glory Metal leaves the consolidated accounts from Q2 (it was ramping up, so the EBITDA effect is small; not disclosed). Q2FY27 results and updated guidance are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, small one-offs; watch the restated history and the Indonesian consolidation',
  blocks: [
    { p: 'Joint auditors (Walker Chandiok & Co and Lodha & Co) give an unmodified opinion on the FY26 accounts. Four things to watch: (1) **history is restated**: FY22 onward includes JSL Hisar (appointed date 1-Apr-2020), and Screener\'s FY22 EPS (₹58.59) is on pre-merger shares; the restated figure is ₹38.70; (2) **the company\'s EBITDA is higher than Screener\'s** (₹5,560 cr vs ₹5,482 cr in FY26), mainly foreign exchange; (3) **consolidation changes**: PT Glory Metal was a subsidiary for one year (Jul-2025 to Jun-2026) and is now an associate, so FY27 revenue and EBITDA are not like-for-like; (4) **exceptional items are small** (−₹58 cr in FY26, −₹7 cr in FY25). Goodwill ₹1,247 cr. Other income is mostly interest on deposits (₹267 cr in FY26) plus a volatile share of the Indonesian associates (−₹44 cr FY25, +₹17 cr FY26, +₹35 cr in Q1FY27).' },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Company EBITDA (consolidated)', '5,560', 'Q4FY26 presentation'],
      ['Less: items Screener moves below operating profit', '−78', 'Mainly foreign-exchange gains'],
      { hl: true, cells: ['**EBITDA, Screener basis**', '**5,482**', 'Our EBITDA line'] },
      ['Other income (company) + share of associates', '351 + 17', 'AR FY26 note 29; Screener shows ₹443 cr before exceptional items'],
      ['Exceptional items', '−58', 'AR FY26 notes 39-40'],
      ['Net profit / to owners', '3,185 / 3,193', 'Minorities −₹9 cr'],
      ['EPS, basic (₹)', '38.76', '~82.4 cr shares'],
    ], source: 'AR FY26 consolidated P&L and notes; Screener.in schedules; GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items; our EV/EBITDA history uses Screener\'s restated merged EBITDA and the post-merger share count throughout (the swap was public from Dec-2020), and our P/E history uses the restated FY22 EPS. The engine derives the share count from profit and EPS (82.2 cr vs 82.4 cr actual, a 0.2% difference we leave).' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The O.P. Jindal family's promoter group owns ${CT.promoters}% (Jun-2026), up from 61.1% a year earlier, mainly through JSL Overseas Holding (17.1%), JSL Overseas (12.3%) and Virtuous Tradecorp (7.5%). Foreign investors held ${CT.fii}%, Indian institutions ${CT.dii}% and individuals and others ${CT.public}% (~${(CT.shareholders / 1e5).toFixed(1)} lakh shareholders). The free float is ~38%, so index weights and liquidity are lower than the market value suggests.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '% (Mar-26)']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', CT.public + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family company that has executed well since the merger; related parties need watching',
  blocks: [
    { p: `${D.governance.board} ${D.governance.history}` },
    { verdicts: [
      ['Execution and capital allocation', 'Good', 'Jajpur doubling (FY23), Indonesia melt shop ahead of schedule (FY26), acquisitions integrated; ROCE 18-22%.', 'A record that earns some benefit of the doubt on 3.5 MT by FY29.'],
      ['Control and minority interests', 'Watch', 'Promoter group 62% and rising; the family has other steel and coke businesses.', 'Decisions on Maharashtra and Indonesia rest with the family.'],
      ['Related parties', 'Moderate', D.governance.relatedParty, 'Disclosed and approved; worth reading each year.'],
      ['Audit and accounts', 'Good', 'Unmodified opinion (FY26); small exceptional items; history restated for the merger.', 'Readable.'],
      ['Disclosure', 'Moderate', 'Quarterly volumes, EBITDA per tonne, net debt and grade mix; no subsidiary or Indonesian P&L.', 'Enough to model the core, not the parts.'],
      ['Dividends', 'Low', '₹4 a share for FY26 (~10% of profit).', 'Yield ~0.5% at ₹747; cash goes to growth.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E`,
  blocks: [
    { p: 'We forecast one consolidated stainless business: volume × revenue per tonne and volume × EBITDA per tonne (Screener basis). Capex ₹2,600 / 2,500 / 2,500 cr; depreciation at 4.6% of gross block; other income ₹560-640 cr (interest plus associates); finance cost ₹590-520 cr; tax 25.5%; payout 10%; no exceptional items. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'ICICI Direct (5-Aug)', 'Motilal Oswal (4-Aug)', 'PL (5-Aug)'], rows: [
      ['FY27E sales volume (MT)', n1(bld[0].vol), '2.74', '2.82', '2.7'],
      ['FY28E sales volume (MT)', n1(bld[1].vol), '2.96', '3.1', '3.1'],
      ['FY27E EBITDA (₹ cr)', n0(bld[0].ebitda), n0(br('ICICI Direct').ebitda.FY27E), n0(br('Motilal Oswal').ebitda.FY27E), n0(br('Prabhudas Lilladher').ebitda.FY27E)],
      ['FY28E EBITDA (₹ cr)', n0(bld[1].ebitda), n0(br('ICICI Direct').ebitda.FY28E), n0(br('Motilal Oswal').ebitda.FY28E), n0(br('Prabhudas Lilladher').ebitda.FY28E)],
      ['FY28E EBITDA per tonne (₹)', n0(bld[1].ept), '24,514', '21,000-22,000', '23,277'],
      ['FY28E EPS (₹)', n1(F.eps[1]), '55.2', '48.6', '57.6'],
    ], source: 'Broker notes as cited in the street table; GAM Research. Brokers use the company\'s EBITDA (₹300-800 a tonne above Screener\'s basis).' } },
    { callout: `**Where we differ:** on margin, not volume. Our FY28E EBITDA (₹${n0(bld[1].ebitda)} cr) is 9-13% below the three brokers because we use ₹21,000/t (the FY23-26 average plus mix) where they use ₹22,000-24,500/t, closer to Q1FY27's peak. Our Sep-28E EBITDA is ₹${n0(ebSep)} cr. Our multiple (${MULT.base}x) is in the street's 9-11x range.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
