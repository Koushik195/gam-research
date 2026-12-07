// Siemens report, part 2: business, history & corporate actions (incl. how we handle the year-end change and the demerger),
// industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./SIEMENS.ctx');
const { C, D, A, ROOT, n0, n1, b, A26, Q1 } = X;
const P = C.profile, DM = C.demerger, LV = C.lvm, BR = C.bridge18m;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['SIEMENS', 'ABB', 'CGPOWER', 'POWERINDIA', 'GVT&D', 'ENRIN', 'THERMAX', 'LT', 'CUMMINSIND'];
const segTot = A26.rev - A26.elim, sh = v => `${Math.round(v / segTot * 100)}%`, mg = (r, v) => `${n1(r / v * 100)}%`;

const business = {
  id: 'business', nav: 'What Siemens does', kicker: 'The business', title: 'Electrification, automation and rail: the Indian arm of Siemens AG after two disposals',
  blocks: [
    { p: `Siemens Ltd (incorporated ${P.founded}) sells and makes in India the products and systems of the German Siemens group, which owns 75% of it. Since Energy (power generation and transmission) was demerged into Siemens Energy India in 2025 and Low Voltage Motors was sold to Innomotics India on 1-Jun-2026, three businesses remain. **Smart Infrastructure** (SI, ${sh(A26.siRev)} of FY26 segment revenue) makes and sells medium- and low-voltage switchgear, vacuum interrupters, electrical products and building automation for utilities, data centres, commercial buildings and industry. **Digital Industries** (DI, ${sh(A26.diRev)}) sells factory and process automation: programmable controllers, drives, motion control, instrumentation and industrial software, much of it imported from the parent. **Mobility** (MO, ${sh(A26.moRev)}) builds rail systems: the 1,200 9,000 HP electric locomotives for Indian Railways (with 35 years of maintenance), signalling for metros and high-speed rail, and bogies for the parent's global factories. About 87% of revenue is domestic; ${n0(P.employees)} permanent employees (${P.employeesNote}).` },
    { exhibit: { type: 'table', title: 'Three segments, FY26 = April-2025 to March-2026 (₹ crore)', head: ['Segment', 'Revenue', 'Share', 'Segment result (EBIT)', 'Margin', 'Q1FY27 margin'], rows: [
      ['**Smart Infrastructure**', n0(A26.siRev), sh(A26.siRev), n0(A26.siResult), mg(A26.siResult, A26.siRev), `${n1(X.SQ.at(-1).siMargin)}%`],
      ['**Digital Industries**', n0(A26.diRev), sh(A26.diRev), n0(A26.diResult), mg(A26.diResult, A26.diRev), `${n1(X.SQ.at(-1).diMargin)}%`],
      ['**Mobility**', n0(A26.moRev), sh(A26.moRev), n0(A26.moResult), mg(A26.moResult, A26.moRev), `${n1(X.SQ.at(-1).moMargin)}% (6.0% ex one-off)`],
      ['Others', n0(A26.otRev), sh(A26.otRev), n0(A26.otResult), mg(A26.otResult, A26.otRev), ''],
      ['Inter-segment eliminations', n0(A26.elim), '', '', '', ''],
      { hl: true, cells: ['**Total (continuing)**', `**${n0(A26.rev)}**`, '', `**${n0(A26.segResult)}**`, `**${mg(A26.segResult, A26.rev)}**`, `**${n1(Q1.segResult / Q1.revenue * 100)}%**`] },
    ], source: 'Quarterly segment results (Jun-2025 to Mar-2026; Q1FY27), GAM sums. Segment result is after segment depreciation, before other income, finance cost and demerger costs' } },
    { exhibit: { type: 'table', title: 'What the parent provides, and at what price', head: ['Link with Siemens AG', 'Detail'], wide: [1], rows: [
      ['Ownership', P.parent],
      ['Brand and technology', `Licence fees of ₹${C.royalty.fees18mCr} cr in the 18 months to Mar-2026 (${C.royalty.pctTurnover}% of turnover): ${C.royalty.split}; below the SEBI 5% threshold`],
      ['Trade', 'Imports of products and components, exports and contract manufacturing for group companies, service hubs; Rs1,825 cr bogie allocation for 2029-39'],
      ['Finance', `Parent guarantees and letters of support for bids and bank lines; ₹${n0(C.balanceMar26.icd)} cr of deposits placed with Siemens Financial Services; group-wide commodity hedging`],
    ], source: 'AR 2024-26 (AGM notice, related-party resolutions; notes 9, 18); Q6 call (28-May-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History, demerger & year-end', kicker: 'History', title: 'A demerger, a disposal and an 18-month year: how we make the numbers comparable',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['14-May-2024', 'Board approves demerging Energy into Siemens Energy India (SEIL)', `Energy was ₹${n0(DM.energyRevFY24Cr)} cr of revenue and ₹${n0(DM.energyPbtFY24Cr)} cr of PBT in the Sep-2024 year`],
      ['25-Mar-2025', `NCLT sanction; effective date (appointed date 1-Mar-2025)`, `₹${n0(DM.netAssetsTransferredCr)} cr of net assets, incl. ₹${n0(DM.cashTransferredCr)} cr of cash, leave the group`],
      ['7-Apr-2025', `Record and ex-date: ${DM.ratio}`, 'Siemens trades ex-Energy; Screener back-adjusts the old prices but not the old EPS'],
      ['19-Jun-2025', 'Siemens Energy India lists (NSE: ENRIN)', 'ENRIN closed at ₹3,200 on 30-Sep-2026'],
      ['8-Dec-2025', `Board approves selling Low Voltage Motors to ${LV.buyer.split(' (')[0]} for an enterprise value of ₹${n0(LV.evCr)} cr (${LV.evMultiple})`, `LVM revenue ₹${n0(LV.revFY25Cr)} cr, EBIT ₹${n0(LV.ebitFY25Cr)} cr in the Sep-2025 year; now a discontinued operation`],
      ['31-Mar-2026', 'Year-end moves from September to March: one 18-month year, Oct-2024 to Mar-2026 (MCA approval, 13-May-2026)', 'Dividend ₹18 a share for the 18 months (₹12 for the Sep-2024 year)'],
      ['1-Jun-2026', 'Motors sale completed', `~₹${n0(LV.gainAfterTaxCr)} cr gain after tax in Q1FY27 (provisional)`],
    ], source: 'AR 2024-26 (Directors\' report, notes 58-59); Q4 FY2025 presentation (12-Dec-2025); Business Standard (7-Apr-2025); Screener.in' } },
    { exhibit: { type: 'table', title: 'From an 18-month year to a March year (₹ crore)', head: ['Period', 'Revenue', 'Net profit', 'EPS (₹)'], rows: [
      ['18 months, Oct-2024 to Mar-2026 (reported)', n0(BR.m18.sales), n0(BR.m18.pat), n1(BR.m18.eps)],
      ['less: Oct-2024 to Mar-2025 (two quarters; profit incl. Energy to Feb-2025)', n0(BR.six0.sales), n0(BR.six0.pat), n1(BR.six0.eps)],
      { hl: true, cells: ['**= FY26, Apr-2025 to Mar-2026 (our base year)**', `**${n0(BR.fy26.sales)}**`, `**${n0(BR.fy26.pat)}**`, `**${n1(BR.fy26.eps)}**`] },
    ], source: 'Screener.in quarterly results (continuing operations as restated in the Q1FY27 filing); AR 2024-26' } },
    { callout: `**How we treat the breaks (feasibility and method).** (1) **Year-end:** our engine works on March years, so FY26 is the twelve months April-2025 to March-2026, the sum of the four reported quarters; it ties exactly to the audited 18-month total less the first two quarters. The 31-Mar-2026 balance sheet is audited; the FY26 cash flow is the 18-month statement (no 12-month one exists). Earlier years keep their September labels (Sep15-Sep25), so FY26 overlaps Sep25 by six months. FY27E (April-2026 to March-2027) is the first full March year. (2) **Demerger:** the history before April-2025 includes Energy and cannot be restated (no ex-Energy EPS before FY24). We do **not** build a pro-forma; we use the **regime-break decision**: Siemens' own valuation history starts at the demerger ex-date (7-Apr-2025) and is paired with the peers' move over the same window (PLAYBOOK §4/§7c). (3) **Motors:** the Q1FY27 gain is in our FY27E reported profit but excluded from the EPS we value.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Electrification and automation in India: strong demand, crowded supply',
  blocks: [
    { p: 'Indian spending on power grids, renewables, data centres, metros and railways has grown fast since 2022, and private manufacturing capex (electronics, solar cells, batteries, pharma, metals) began to recover in 2026. Those are Siemens\' markets. They are also everyone\'s: listed rivals such as ABB India, Schneider Electric Infrastructure, Hitachi Energy India, GE Vernova T&D and Siemens Energy India, plus Indian switchgear makers, chase the same orders, and brokers flag aggressive bidding as a risk (MOSL, Aug-2026). Demand is therefore not the constraint; price and cost are.' },
    { exhibit: { type: 'table', title: 'Forces acting on Siemens\' markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for Siemens'], wide: [2], rows: D.industry.themes, source: D.industry.src } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter revenue growth: Siemens +15%, mid-pack', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'Siemens', source: 'Screener.in quarterly results (ABB: Apr-Jun 2026 quarter, December year)' },
      { type: 'hbar', title: 'EBITDA margin, last full March year: Siemens 11.4%', unit: 'EBITDA margin (%)', x: ['SIEMENS', 'CGPOWER', 'POWERINDIA', 'GVT&D', 'THERMAX', 'LT', 'CUMMINSIND'].map(X.shortName), series: [{ name: 'Margin', values: [A.ebitdaMargin[b], ...['CGPOWER', 'POWERINDIA', 'GVT&D', 'THERMAX', 'LT', 'CUMMINSIND'].map(s => X.P[s]?.ebitdaMargin ?? null)], fmt: 'pct' }], labels: 'all', highlight: 'Siemens', source: 'Screener.in (FY26; Siemens Apr-2025 to Mar-2026 from quarters; ABB and ENRIN not on March years)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: Siemens captures the volume; the margin is not following',
  blocks: [
    { verdicts: [
      ['Grid, renewables, data centres', 'Yes (volume)', 'SI orders +22.9% in the Mar-2026 quarter; SI revenue +10.7% in Q1FY27.', 'But SI EBIT fell to 7.6%: the tailwind is not reaching profit yet.'],
      ['Railway capex', 'Yes', '1,200-loco contract on schedule (40 delivered, 80 a year next); high-speed-rail signalling; bogie exports.', 'Mobility revenue +12.8% in Q1; margins improving with volume.'],
      ['Private manufacturing capex', 'Partly, late', 'DI revenue −7% in the Sep-2025 year, +24.9% in Q1FY27.', 'DI margin ~5% vs 12% two years ago: volume returns before profit.'],
      ['Localisation / Make in India', 'Partly', 'Goa MV switchgear and vacuum interrupters; locos >90% local.', 'Cuts the euro exposure over time; DI is still largely imported.'],
      ['India-EU FTA', 'Early', 'Exports ~13% of revenue; parent routes bogie work to India.', 'Upside from FY28+, not in our numbers.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Q6 presentation and call (28-May-2026); Q1FY27 segment results; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
