// Tata Communications report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./TATACOMM.ctx');
const { C, D, F, SG, S, n0, n1, ebSep, MULT, AS, M } = X;
const QC = C.q1fy27, FY = C.fy26;
const sq = q => SG.quarterly.find(r => r.q === q);
const QQ = ['Q1FY26', 'Q4FY26', 'Q1FY27'];
const qm = M.quarterly, qpat = q => qm.pat[qm.labels.indexOf(q)];
const NP = S.schedules['profit-loss']['Net Profit'], FYQ = ['FY23', 'FY24', 'FY25', 'FY26'], pkey = fy => `Mar 20${fy.slice(2)}`;

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: revenue +${QC.revenueYoY}% (+${QC.fxAdjRevenueYoY}% at constant currency), normalised EBITDA +${QC.ebitdaNormYoY}%, profit hit by one-offs`,
  blocks: [
    { p: `In the Jun-2026 quarter revenue rose ${QC.revenueYoY}% YoY to ₹${n0(QC.revenue)} cr; data revenue +${QC.dataYoY}% to ₹${n0(QC.data)} cr (core +${QC.coreYoY}%, digital +${QC.digitalYoY}%). At constant currency, revenue grew only ${QC.fxAdjRevenueYoY}% and data ${QC.fxAdjDataYoY}%. EBITDA was ₹${n0(QC.ebitda)} cr (${QC.ebitdaMargin}%) after a ₹${QC.oneOffInEbitda} cr charge on a two-year-old customer programme; normalised ₹${n0(QC.ebitdaNorm)} cr (${QC.ebitdaNormMargin}%, +${QC.ebitdaNormYoY}%). Net profit fell to ₹${n0(QC.patAfterMi)} cr (EPS ₹${QC.eps}) after ₹${QC.exceptional} cr of exceptional items (a fire at a co-located third-party data centre, insured, and a contractual provision) and a ${QC.taxRate}% tax rate. Free cash flow was −₹${-QC.fcf} cr (Q1 is seasonally weak) and net debt rose to ₹${n0(QC.netDebt)} cr (${QC.netDebtToEbitda}x).` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', ...QQ], rows: [
      ['Revenue', ...QQ.map(q => n0(sq(q).revenue))],
      ['Core connectivity', ...QQ.map(q => n0(sq(q).core))],
      ['Digital portfolio', ...QQ.map(q => n0(sq(q).digital))],
      ['EBITDA (company)', ...QQ.map(q => n0(sq(q).ebitda))],
      ['EBITDA margin', ...QQ.map(q => n1(sq(q).ebitda / sq(q).revenue * 100) + '%')],
      ['Net profit (attributable, Screener)', ...QQ.map(q => n0(qpat(q)))],
      ['Net debt (excl. leases)', ...QQ.map(q => n0(sq(q).netDebt))],
    ], source: 'Company data pack (22-Jul-2026); Screener.in (consolidated). Q1FY27 normalised EBITDA ₹1,281 cr.' } },
    { exhibit: { type: 'table', title: 'What management said on 22-Jul-2026 (known by 30-Sep)', head: ['#', 'What was said'], wide: [1], rows: QC.call.map((c, i) => [String(i + 1), c]), source: 'Q1FY27 earnings call transcript (call 22-Jul-2026; transcript dated 28-Jul-2026)' } },
    { callout: `**After the call (to 30-Sep):** no new guidance; the stock fell from ₹1,761 (22-Jul, MOSL) to ₹${n0(X.price)}. We take the double-digit EBITDA aspiration as a stretch: FY27E EBITDA ₹${n0(F.ebitda[0])} cr (+${n1(F.ebitdaGrowth[0])}% incl. the one-off), revenue ₹${n0(F.sales[0])} cr. Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, but exceptional items every year, acquired-intangible amortisation and large contingent demands',
  blocks: [
    { p: `S.R. Batliboi & Associates audit the accounts. Five things to watch: (1) **exceptional items every year**: FY25's ₹733 cr property gain, FY26's staff-cost and labour-code charges, Q1FY27's ₹106 cr fire and contract provision; Screener's "other income" includes them, so we use Screener's profit before exceptional items for our P/E history; (2) **other income** in FY26 included ₹274 cr of interest on tax refunds (not recurring); (3) **amortisation of acquired intangibles** (₹595 cr in FY26, mostly Kaleyra) depresses EPS but not EBITDA or cash; (4) **gross vs net revenue**: much of the digital portfolio's revenue is pass-through (net-to-gross ~30%), so revenue growth flatters; (5) **contingent liabilities**: ₹11,025 cr of DoT licence-fee demands with interest, not provided. Discontinued operations (NetFoundry, payments) make FY24-FY25 Screener totals differ slightly from the company's continuing-operations figures.` },
    { exhibit: { type: 'table', title: 'Reported vs before exceptional items (₹ crore, attributable)', head: ['', ...FYQ], rows: [
      ['Net profit, reported (Profit for EPS)', ...FYQ.map(f => n0(NP['Profit for EPS'][pkey(f)]))],
      ['Exceptional items after tax (+ gain / − loss)', ...FYQ.map(f => n0(NP['Exceptional items AT'][pkey(f)]))],
      { hl: true, cells: ['**Net profit before exceptional items**', ...FYQ.map(f => `**${n0(NP['Profit for PE'][pkey(f)])}**`)] },
      ['EPS reported (₹)', ...FYQ.map(f => n1(NP['Profit for EPS'][pkey(f)] / 28.5))],
      ['EPS before exceptional items (₹)', ...FYQ.map(f => n1(NP['Profit for PE'][pkey(f)] / 28.5))],
    ], source: 'Screener.in schedules (consolidated); AR FY26 note 32 for the FY25-FY26 items' } },
    { callout: '**Our approach:** forecasts carry no exceptional items and no tax-refund interest. EV/EBITDA, our primary method, is not affected by exceptional items; the P/E cross-check uses EPS before them (reported-EPS median shown as a sensitivity).' },
  ],
};

const OH = D.ownership, SHM = C.shareholdingMar26;
const ownership = base => ({ ...base, blocks: [
  { p: `The Tata group (promoter) owned ${OH.promoter}% at Jun-2026: Panatone Finvest ${SHM.panatone}% and Tata Sons ${SHM.tataSons}% (Mar-26). The Government of India, once the owner of VSNL, sold its last 26.12% in Mar-2021 (16.12% by offer for sale at a ₹1,161 floor and 10% to Panatone; ₹8,846 cr), so there is no government stake and no government sale overhang. Foreign investors held ${OH.fii}% and Indian institutions ${OH.dii}% (mutual funds 16.73% at Mar-26); retail and others ${OH.public}%. Indian funds have replaced foreign ones: DIIs rose from 12% (Dec-2023) to ${OH.dii}%, FIIs fell from 19% to ${OH.fii}%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [['Tata group (promoter, Jun-26)', OH.promoter + '%'], ['of which Panatone Finvest / Tata Sons (Mar-26)', `${SHM.panatone}% / ${SHM.tataSons}%`], ['Government of India', 'nil (since Mar-2021)'], ['Foreign investors (Jun-26)', OH.fii + '%'], ['Domestic institutions (Jun-26)', OH.dii + '%'], ['Retail and others (Jun-26)', OH.public + '%'], ['Largest non-promoter holders (Mar-26)', SHM.top.slice(0, 6).join('; ')]], source: `${OH.src}` } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: Tata-controlled and professionally run; a new CEO and CFO in 2026; the old targets were dropped',
  blocks: [
    { p: `N. Ganapathy Subramaniam (ex-COO of TCS) has chaired the board since Mar-2025. The previous MD & CEO, A.S. Lakshminarayanan, retired in Apr-2026; Ganesh Lakshminarayanan became MD & CEO on 14-Apr-2026 and Siddhartha Mundra replaced Kabir Ahmed Shakir as CFO. The new team reorganised the company around a customer-success group and four product towers, tied bonuses to NPS, employee engagement and EBITDA growth, and moved sales incentives to contribution margin. It has not reaffirmed the previous ambition to double data revenue and reach 23-25% margins; an Investor Day with longer-term targets was promised within six months of the Jul-2026 call.` },
    { verdicts: [
      ['Execution', 'Mixed', 'Network delivery strong; acquisitions diluted margin from ~25% to ~19.5%; one-off charges in Q1FY27.', 'The new CEO must show digital profit.'],
      ['Capital allocation', 'Mixed', 'Three acquisitions in three years; ROCE 28% → 15%; dividends 33-50% of EPS; ~₹300 cr a year into STT.', 'Promised "harvest" phase and stricter discipline.'],
      ['Control and minorities', 'Good', 'Tata group 58.9%; no government stake; minority interests tiny (Commotion).', 'Aligned owner.'],
      ['Related parties', 'Watch', 'FY25 property sale to the STT associate (₹733 cr gain; shareholder-approved).', 'Monitor STT transactions and the IPO.'],
      ['Disclosure', 'Good', 'Quarterly data pack by line, net revenue, digital sub-lines; detailed calls. No core/digital EBITDA split.', 'Enough to model, with one derived margin.'],
      ['Management continuity', 'Watch', 'New CEO (Apr-2026) and CFO; strategy reset under way.', 'Targets reset risk at the Investor Day.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; MD & CEO presentation' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E`,
  blocks: [
    { p: `Revenue +${AS.revenueGrowth.join(' / ')}% and EBITDA margin ${AS.ebitdaMargin.join(' / ')}% from the business-line build (core +6 / 4 / 4% at 43.5%; digital +15 / 12 / 11% at −4.5 / −2.0 / +0.5%; voice declining; subsidiaries +8 / 5 / 5% at 40%); capex incl. lease additions ₹${AS.capex.map(n0).join(' / ')} cr; depreciation at ${AS.depRateOnGrossBlock}% of gross block; other income ₹${AS.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${AS.interest.map(n0).join(' / ')} cr; tax ${AS.taxRate.join(' / ')}%; dividends of ₹17.5 / 19 / 24 a share paid in FY27-29E. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex (incl. lease additions in forecasts)', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Company, GAM Research estimates. Actual years include exceptional items (in other income on Screener\'s basis).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'FY27E EBITDA (₹ cr)', 'FY28E EBITDA (₹ cr)', 'FY27E EPS (₹)', 'FY28E EPS (₹)'], rows: [
      ['Motilal Oswal (22-Jul-2026)', '5,430', '6,190', '50.2', '70.4'],
      ['JM Financial (23-Jul-2026)', 'Margin ~20% → ~22% by FY29; data EBITDA ~20% CAGR FY26-29E', '', '', ''],
      { hl: true, cells: ['**GAM Research**', `**${n0(F.ebitda[0])}**`, `**${n0(F.ebitda[1])}**`, `**${n1(F.eps[0])}**`, `**${n1(F.eps[1])}**`] },
    ], source: 'Broker notes as cited in the street table; GAM Research.' } },
    { callout: `**Where we differ:** our EBITDA is ~3-6% below Motilal Oswal's (we assume no further rupee help and a slower digital turnaround) and our FY28E EPS is ~25% lower (₹${n1(F.eps[1])} vs ₹70.4): MOSL also has lower interest (₹590 cr vs our ₹${n0(AS.interest[1])} cr), more other income and a 23% tax rate. Sep-28E EBITDA ₹${n0(ebSep)} cr × ${MULT.base}x drives the target.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
