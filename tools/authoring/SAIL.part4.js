// SAIL report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./SAIL.ctx');
const { C, D, F, SG, n0, n1, bld, ebSep, MULT } = X;
const QC = C.q1fy27.standalone, QCON = C.q1fy27.consolidated, CALL = C.q1fy27.call;
const sq = q => SG.quarterly.find(r => r.q === q);

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: EBITDA per tonne ₹${n0(sq('Q1FY27').ebitdaPerT)}, the best since FY22, on 8.5% less volume`,
  blocks: [
    { p: `In the Jun-2026 quarter SAIL advanced capital repairs at IISCO, Durgapur and Bokaro. Crude steel fell to 4.76 MT (4.85 MT a year earlier) and sales to 4.16 MT (−8.5% YoY, −22% QoQ); finished-goods stock rose ~0.2 MT. Prices did the work: NSR ₹57,100/t against ₹52,000 in Q4FY26, so standalone revenue was ₹${n0(QC.revenue)} cr (+1% YoY) and company EBITDA ₹${n0(QC.ebitda)} cr (₹${n0(QC.q1fy26.ebitda)} cr a year earlier; 16.7% margin). Imported coal cost ₹21,300/t (₹18,100 in Q4). Iron-ore sales added ₹574 cr of revenue. Exceptional items were −₹144 cr; profit was ₹${n0(QC.pat)} cr standalone and ₹${n0(QCON.pat)} cr consolidated (EPS ₹${QCON.eps}). Company debt stayed at ₹21,729 cr despite the stock build.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (standalone, company basis)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Steel sales (MT)', '4.55', '5.32', '4.16'],
      ['Sales turnover (₹ cr)', n0(QC.q1fy26.turnover), n0(QC.q4fy26.turnover), n0(QC.turnover)],
      ['EBITDA incl. other income (₹ cr)', n0(QC.q1fy26.ebitda), n0(QC.q4fy26.ebitda), n0(QC.ebitda)],
      ['EBITDA per tonne, company (₹)', n0(sq('Q1FY26').repEbitdaPerT), n0(sq('Q4FY26').repEbitdaPerT), n0(sq('Q1FY27').repEbitdaPerT)],
      ['EBITDA per tonne, Screener basis (₹)', n0(sq('Q1FY26').ebitdaPerT), n0(sq('Q4FY26').ebitdaPerT), n0(sq('Q1FY27').ebitdaPerT)],
      ['Profit before tax (₹ cr)', n0(QC.q1fy26.pbt), n0(QC.q4fy26.pbt), n0(QC.pbt)],
      ['Profit after tax (₹ cr)', n0(QC.q1fy26.pat), n0(QC.q4fy26.pat), n0(QC.pat)],
      ['Average NSR (₹/t)', '–', '52,000', '57,100'],
    ], source: 'Q1FY27 presentation (28-Jul-2026) p.2, 19-21; calls (16-May and 28-Jul-2026); Screener.in' } },
    { exhibit: { type: 'table', title: 'What management said on 28-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Prices', CALL.prices], ['Costs', CALL.costs], ['Volumes', CALL.volumes], ['Iron ore', CALL.ironOre], ['Employees and pay revision', CALL.employees], ['Capex', CALL.capex], ['Debt', CALL.debt], ['Rails and trade', CALL.rails],
    ], source: 'Q1FY27 earnings call transcript (28-Jul-2026); Q4FY26 call (16-May-2026)' } },
    { callout: `**What happened after the call (to 30-Sep):** flat prices rose to a multi-year high in Aug-Sep (HRC ~₹58,000-62,000/t) while rebar recovered only partly; coking coal eased. India Ratings upgraded SAIL to AA+ (2-Sep) but expects leverage to rise in the capex peak, and a 5% FPO was reported as under consideration (10-Aug). We assume ~₹7,800/t for Q2-Q4 including a pay-revision provision in Q4: FY27E EBITDA ₹${n0(bld[0].ebitda)} cr on ${n1(bld[0].vol)} MT. Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: "exceptional" items recur every year, and contingent liabilities are half the market value',
  blocks: [
    { p: 'The accounts are audited by joint statutory auditors appointed by the Comptroller and Auditor General, and for FY26 they carry no qualification for the first time in many years (management, 16-May-2026). Four things to watch: (1) **"exceptional" items recur**: −₹353 cr (FY22), +₹258 cr, −₹841 cr, −₹313 cr and −₹668 cr (FY26: gratuity ceiling raised ₹451 cr; a DVC power-tariff claim for FY07-12 ₹217 cr): mostly employee and legacy dispute costs, so we do not add them back; (2) **Screener nets them into other income** (FY26 ₹532 cr = ₹1,319 cr of normal other income less ₹787 cr of exceptional items); (3) **the company\'s EBITDA includes other income** (₹13,146 cr in FY26 vs ₹12,119 cr of operating profit on Screener) and rail-price arrears for earlier years (₹1,800 cr in FY25); (4) **contingent liabilities of ₹39,723 cr** (Mar-26), mainly duties, cess and levies, excise and service tax, and miscellaneous claims.' },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Company EBITDA (standalone, incl. other income)', '13,146', 'AR FY26 ten years at a glance'],
      ['Less: other income and consolidation differences', '−1,027', 'Standalone other income ₹1,151 cr; subsidiaries and JVs'],
      { hl: true, cells: ['**EBITDA, Screener basis (consolidated)**', '**12,119**', 'Our EBITDA line'] },
      ['Net profit, standalone / consolidated', '3,233 / 3,373', 'Consolidated adds ~₹140 cr of JV profit; minorities nil'],
      ['Exceptional items after tax (Screener)', '−542', 'Kept: they recur'],
      ['EPS, consolidated (₹)', '8.17', '413.05 cr shares'],
    ], source: 'AR FY26 p.11, 17 and notes 41a, 47.1, 49.13; Screener.in schedules; GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items, but our P/E history uses reported EPS, because SAIL\'s "exceptional" items are recurring employee and dispute costs. The pay revision due from 1-Jan-2027 is in our EBITDA per tonne, not below the line. We do not deduct contingent liabilities from the value; a large adverse ruling is a risk, not a base case.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The President of India (the Government, through the Ministry of Steel) owns ${CT.promoters}%, unchanged for years. LIC held 7.85% at Mar-2026 (9.99% a year earlier); Indian institutions in all ${CT.dii}% (Jun-2026), mutual funds ~8.7% at Mar-2026. Foreign investors raised their stake from 3.65% (Jun-2025) to ${CT.fii}% (Jun-2026). Individuals and others hold ${CT.public}%; shareholder numbers fell from 20.5 lakh (Mar-2025) to ${(CT.shareholders / 1e5).toFixed(1)} lakh. Two things can change this: a Government offer for sale, and the reported 5% FPO, which would bring in new money and dilute everyone by ~5%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), ['Promoter (Government), total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions incl. LIC (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', CT.public + '%']], source: 'BSE shareholding pattern via Screener.in (Jun-2026); named holders from AR FY26 note 22(v) (31-Mar-2026).' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a clean audit at last, but the Government sets the board, the pay and the plan',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Execution and capital allocation', 'Watch', 'Record output in FY26 and a sharp debt cut; but FY26 capex was 91% of target and India Ratings notes a record of underspending and delays.', 'Expansion timing is the main execution risk.'],
      ['Control and minority interests', 'Watch', 'The Government (65%) appoints the board and can direct pricing to other PSUs (rails), pay revisions and disinvestment.', 'Policy goals can come before shareholder returns.'],
      ['Board', 'Weak', D.governance.board.includes('did not meet') ? 'Board composition did not meet SEBI rules in FY26 (too few independent directors); CMD also holds the finance portfolio.' : 'See text.', 'Thin independent oversight.'],
      ['Related parties', 'Moderate', D.governance.relatedParty, 'Mostly operational; prices with Railways matter.'],
      ['Audit and accounts', 'Moderate', 'No qualifications for FY26; recurring "exceptional" items; ₹39,723 cr of contingent liabilities.', 'Readable; adjust for one-offs and rail arrears.'],
      ['Disclosure', 'Moderate', 'Quarterly presentations with volumes, NSR, coal costs and debt; no plant- or segment-level P&L.', 'Enough to model; not to value parts.'],
      ['Dividends', 'Good', '~30% of profit (DPE guideline); ₹2.35/share for FY26.', 'Yield ~1.3% at ₹181.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; India Ratings (Sep-2026)' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E`,
  blocks: [
    { p: 'We forecast one consolidated steel business: volume × revenue per tonne and volume × EBITDA per tonne (Screener basis). Capex ₹14,000 / 19,000 / 24,000 cr; depreciation at 4.0% of gross block; other income ₹1,150 cr a year; finance cost ₹2,050-2,750 cr; tax 25.5%; payout 30%; no exceptional items. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'Emkay (25-Jul)', 'BOB Capital (28-Jul)', 'Motilal Oswal (28-Jul)', 'PL (29-Jul)'], rows: [
      ['FY27E sales volume (MT)', n1(bld[0].vol), '19.9', '21.7', '–', '20.65'],
      ['FY28E sales volume (MT)', n1(bld[1].vol), '21.0', '22.8', '22.5', '–'],
      ['FY27E EBITDA (₹ cr)', n0(bld[0].ebitda), '15,681', '16,617', '–', '20,700'],
      ['FY28E EBITDA (₹ cr)', n0(bld[1].ebitda), '16,695', '17,521', '~17,000', '20,200'],
      ['FY28E EBITDA per tonne (₹)', n0(bld[1].ept), '7,343', '7,680', '7,544', '–'],
      ['Net debt used (₹ cr)', `${n0(X.nd27)} (Sep-27E, incl. leases)`, '25,480 (FY27E)', '20,937 (Mar-26)', '–', '34,547'],
    ], source: 'Broker notes as cited in the street table; GAM Research. Broker net debt excludes most or all of the ₹10,258 cr of lease liabilities.' } },
    { callout: `**Where we differ:** not much on EBITDA (our Sep-28E ₹${n0(ebSep)} cr is close to Emkay, BOB and Motilal Oswal; PL and ICICI are higher), more on debt. Brokers value SAIL on the company's debt figure, which leaves out ₹10,258 cr of lease liabilities whose cost sits below EBITDA (~₹${n0(10258 / X.shares)} a share). Our multiple (${MULT.base}x) is in the street's 5.5-7.5x range.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
