// India Cements report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./INDIACEM.ctx');
const { C, D, F, SG, n0, n1, bld, MULT, epsBy, epsRep } = X;
const QC = C.q1fy27, UC = C.ultratechComments;
const sq = q => SG.quarterly.find(r => r.q === q);
const QQ = ['Q1FY26', 'Q4FY26', 'Q1FY27'];
const f1 = v => (v == null ? 'n.d.' : n0(v));

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: volume +18.5%, EBITDA ₹${n0(QC.ebitdaScreener)} cr (+88%), ₹${n0(sq('Q1FY27').ebitdaPerT)} a tonne; profit ₹${n0(QC.pat)} cr after ₹25 cr of exceptional items`,
  blocks: [
    { p: `In the Jun-2026 quarter India Cements sold ${QC.volumeMt} MT of domestic cement (+18.5%) at ~70% utilisation. Reported revenue was ₹${n0(QC.revenue)} cr (−1%) because sales are now booked ex-factory; like-for-like, net of freight, it rose 21% (₹993 cr vs ₹821 cr, per UltraTech's CFO). Realisation net of logistics was ₹${n0(QC.nsrNetOfLogistics)}/t (+2% YoY, +1.5% QoQ). EBITDA (Screener basis) was ₹${n0(QC.ebitdaScreener)} cr, ₹${n0(sq('Q1FY27').ebitdaPerT)} a tonne against ₹${n0(sq('Q1FY26').ebitdaPerT)} a year earlier, despite fuel at ₹1.96 per '000 kcal (₹1.70 a year earlier): other costs fell 23% a tonne on the brand change, employee costs fell, and the clinker factor rose to 1.53. Profit before exceptional items was ₹${n0(QC.patExExceptional)} cr; ₹25 cr of exceptional items (asset impairment, prior-period provisions) left reported profit at ₹${n0(QC.pat)} cr (EPS ₹0.87). Net debt rose to ₹${n0(QC.netDebt)} cr (Mar-26: ₹${n0(QC.netDebtMar26)} cr) as capex began.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', ...QQ], rows: [
      ['Domestic cement volume (MT)', ...QQ.map(q => sq(q).salesMt.toFixed(2))],
      ['Revenue (₹ cr; ex-factory from Q1FY27)', ...QQ.map(q => n0(sq(q).sales))],
      ['Realisation net of logistics (₹/t)', ...QQ.map(q => f1(sq(q).nsrNetLogistics))],
      ['EBITDA, Screener basis (₹ cr)', ...QQ.map(q => n0(sq(q).screenerEbitda))],
      ['EBITDA per tonne, Screener basis (₹)', ...QQ.map(q => n0(sq(q).ebitdaPerT))],
      ['Net profit, reported (₹ cr)', ...QQ.map(q => n0(sq(q).patOwners))],
      ['Net profit before exceptional items (₹ cr)', ...QQ.map(q => f1(sq(q).patExExceptional))],
    ], source: 'Screener.in (consolidated); Q1FY27 and Q4FY26 presentations' } },
    { exhibit: { type: 'table', title: 'What UltraTech said about India Cements (known by 30-Sep)', head: ['Call', 'What was said'], wide: [1], rows: [
      ['Q1FY27 (20-Jul-2026)', UC.q1], ['Q4FY26 (27-Apr-2026)', UC.q4], ['Q3FY26 (24-Jan-2026)', UC.q3],
    ], source: 'UltraTech earnings-call transcripts, filed by India Cements with the exchanges. India Cements holds no call of its own.' } },
    { callout: `**What happened after the results (to 30-Sep):** ${D.industry.afterQ1} We assume Q2FY27 is the weakest quarter (~₹450-500/t) and H2 recovers to ~₹600/t: FY27E EBITDA ₹${n0(bld[0].ebitda)} cr on ${n1(bld[0].vol)} MT (₹${n0(bld[0].ept)}/t). Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: exceptional items every year, a revenue basis that changed, and a book value that is half land revaluation',
  blocks: [
    { p: 'The accounts are audited jointly by Brahmayya & Co. and S. Viswanathan LLP. Six things to watch: (1) **exceptional items every year**: +₹508 cr in FY25 (Parli sale, investments sold by subsidiaries, less loan write-downs and old claims) and −₹149 cr in FY26 (goodwill and ICML impairments, an Indonesian associate written off, the new Labour Codes); Screener puts them into other income, so its "Net Profit" and EPS include them, but its operating profit (our EBITDA) does not; (2) **land gains in ordinary other income**: FY26 other income included ₹41.8 cr of profit on sale of property; (3) **the revenue basis changed**: freight left revenue during FY26 (brand migration) and sales are ex-factory from Q1FY27, so revenue and margins are not comparable with earlier years (EBITDA per tonne is); (4) **land revaluation**: ₹4,889 cr was added to equity through OCI in FY25 (revaluation model), so book value and ROE are not comparable with peers that carry land at cost; (5) **related-party pricing**: 55% of revenue is sold to UltraTech on terms not disclosed; (6) **contingent liabilities** of ₹955 cr plus the ₹187 cr CCI penalty.' },
    { exhibit: { type: 'table', title: 'From reported profit to earning power (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY27'], wide: [0], rows: [
      ['EBITDA, Screener basis', '86', '−350', '395', '156'],
      ['Exceptional items before tax (consolidated)', '50', '601', '−107', '−25'],
      ['Net profit, reported', '−227', '−144', '−67', '27'],
      ['Exceptional items after tax (Screener)', '46', '552', '−105', '−25'],
      { hl: true, cells: ['**Net profit before exceptional items (Screener)**', '**−274**', '**−696**', '**38**', '**52**'] },
      ['EPS reported / before exceptional items (₹)', `${n1(epsRep[2024])} / ${n1(epsBy[2024])}`, `${n1(epsRep[2025])} / ${n1(epsBy[2025])}`, `${n1(epsRep[2026])} / ${n1(epsBy[2026])}`, '0.9 / 1.7'],
    ], source: 'Screener.in schedules (Exceptional items, Profit for PE); AR FY26 consolidated note D (₹508 cr FY25, ₹149 cr FY26 on the AR basis); Q1FY27 presentation (company PAT before exceptional items ₹52 cr)' } },
    { callout: '**Our approach:** forecasts carry no exceptional items and no land gains. The EV/EBITDA history uses Screener operating profit, which excludes them, so the primary multiple is clean. Remaining non-core assets are valued separately (assets held for sale at book). We do not deduct contingent liabilities from the value.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `UltraTech Cement owned ${CT.promoters}% at Jun-2026 (74.99%: 23.24 cr shares), after buying 22.77% in Jun-2024, 32.72% from the Srinivasan family in Dec-2024 and 26% in the open offer (81.49% at Feb-2025), and selling 6.49% in the Aug-2025 offer for sale. Indian institutions held ${CT.dii}% (mutual funds 9.74% and insurers 2.77% at Mar-26), foreign investors ${CT.fii}% and retail and others ${CT.public}% across ${(CT.shareholders / 1e5).toFixed(2)} lakh shareholders. UltraTech itself is 56% owned by Grasim (Aditya Birla Group). With 75% held by the parent, the free float is ~25% (~₹${n0(0.25 * X.mcap)} cr at the 30-Sep price) and daily liquidity is thin.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h + ' (Mar-26)', p.toFixed(2) + '%']), ['Promoter, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', CT.public + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professional board from UltraTech, which also sits on the other side of most transactions',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Related parties', 'Watch', D.governance.relatedParty, 'The biggest governance question: how the turnaround is split.'],
      ['Board and management', 'Good', 'UltraTech\'s MD chairs the board; CEO and CFO from UltraTech; the Srinivasan family left on 25-Dec-2024.', 'Professional management for the first time in decades.'],
      ['Legacy issues', 'Watch', D.governance.legacy, 'Old-owner issues still tie up assets.'],
      ['Capital allocation', 'Moderate', '₹2,014 cr modernisation; no dividends; land sales planned.', 'Sensible spend, but on India Cements\' balance sheet.'],
      ['Disclosure', 'Moderate', 'Quarterly presentations with per-tonne costs; no call of its own; tolling terms not disclosed.', 'Enough for a volume model, not for the profit split.'],
      ['Minority protection', 'Watch', 'No merger proposed; any future swap ratio would be set by the two boards on valuers\' reports and put to shareholders.', 'Minorities would vote on a merger; they have no vote on the tolling terms inside the approved ₹6,347 cr limit.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY25, AR FY26; UltraTech Q4FY26 and Q1FY27 calls' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E (no exceptional items)`,
  blocks: [
    { p: `We build revenue from volume × revenue per tonne and EBITDA from volume × EBITDA per tonne (Screener basis). Capex ₹${X.AS.capex.map(n0).join(' / ')} cr (the ₹2,014 cr plan, then maintenance); depreciation at ${X.AS.depRateOnGrossBlock}% of a gross block that includes ~₹7,400 cr of undepreciated land; other income ₹${X.AS.otherIncome.map(n0).join(' / ')} cr (no land gains); finance cost ₹${X.AS.interest.map(n0).join(' / ')} cr as debt rises with capex; tax ${X.AS.taxRate.join(' / ')}%; dividends ${X.AS.payout.join(' / ')}% of profit. The engine holds working-capital days constant (India Cements runs negative working capital). Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (actuals incl. exceptional items)', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: D.street.estHead, rows: D.street.estRows.map(r => r.map(c => ({ '@GAM_EB27': n0(bld[0].ebitda), '@GAM_EB28': n0(bld[1].ebitda), '@GAM_EPS28': n1(F.eps[1]), '@GAM_EPT27': n0(bld[0].ept), '@GAM_EPT28': n0(bld[1].ept), '@GAM_MULT': MULT.base + 'x Sep-28E' }[c] ?? c))), source: 'Motilal Oswal (19-Jul-2026, own PDF); ICICI Securities via Business Standard (11-Dec-2025); GAM Research.' } },
    { callout: D.street.estCallout.replace('@EB28', n0(bld[1].ebitda)).replace('@EPT28', n0(bld[1].ept)).replace('@MULT', MULT.base) },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
