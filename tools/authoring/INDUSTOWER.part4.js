// Indus Towers report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./INDUSTOWER.ctx');
const { C, D, F, SG, SA, n0, n1, ebSep, MULT, AS } = X;
const QC = C.q1fy27, FY = C.fy26;
const sq = q => SG.quarterly.find(r => r.q === q);
const QQ = ['Q1FY26', 'Q4FY26', 'Q1FY27'];

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: revenue +${QC.revenueYoY}%, EBITDA ₹${n0(QC.ebitdaCo)} cr, tower additions slowed by a supply disruption`,
  blocks: [
    { p: `In the Jun-2026 quarter revenue rose ${QC.revenueYoY}% YoY to ₹${n0(QC.revenue)} cr; core rental revenue rose ${QC.coreYoY}% to ₹${n0(QC.coreRevenue)} cr. EBITDA was ₹${n0(QC.ebitdaCo)} cr (${QC.ebitdaMargin}% margin; ₹${n0(QC.screenerEbitda)} cr on Screener's basis), +3.0% YoY but +5.2% excluding the ₹88 cr write-back in Q1FY26. Net profit ₹${n0(QC.pat)} cr (+${QC.patYoY}%). Indus added ${n0(QC.towerAdds)} towers and ${n0(QC.coloAdds)} tenancies (gross ${n0(QC.grossColoAdds)}, exits ${QC.exits}); tower supply was hit in April by LPG shortages linked to the West Asia conflict. Capex fell to ₹${n0(QC.capex)} cr and free cash flow was ₹${n0(QC.fcf)} cr; net cash before leases rose to ~₹${n0(QC.netCashExLease)} cr before the ₹3,693 cr dividend paid in August.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', ...QQ], rows: [
      ['Towers (macro)', ...QQ.map(q => (sq(q).towers ? n0(sq(q).towers) : '–'))],
      ['Co-locations', ...QQ.map(q => (sq(q).colos ? n0(sq(q).colos) : '–'))],
      ['Revenue (₹ cr)', ...QQ.map(q => n0(sq(q).sales))],
      ['Core rental revenue (₹ cr)', ...QQ.map(q => (sq(q).coreRevenue ? n0(sq(q).coreRevenue) : '–'))],
      ['EBITDA, Screener basis (₹ cr)', ...QQ.map(q => n0(sq(q).ebitda))],
      ['EBITDA margin (Screener basis)', ...QQ.map(q => n1(sq(q).ebitda / sq(q).sales * 100) + '%')],
    ], source: 'Screener.in (consolidated); Q1FY27 media release (27-Jul-2026); Q4FY26 call (1-May-2026). Q1FY26 core revenue derived from the +5.2% growth.' } },
    { exhibit: { type: 'table', title: 'What management said on 28-Jul-2026 (known by 30-Sep)', head: ['#', 'What was said'], wide: [1], rows: QC.call.map((c, i) => [String(i + 1), c]), source: 'Q1FY27 earnings call transcript (28-Jul-2026, filed 3-Aug-2026)' } },
    { callout: `**After the call (to 30-Sep):** the SBI-led consortium agreed ~$3.5bn of debt for Vi (11-Sep-2026, not yet disbursed); the stock drifted from ₹387 (28-Jul) to ₹${n0(X.price)}. We assume H2 energy margins recover seasonally and tower additions pick up: FY27E revenue ₹${n0(F.sales[0])} cr and EBITDA ₹${n0(F.ebitda[0])} cr. Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit; one customer\'s provisions and Ind AS 116 make the headline numbers hard to read',
  blocks: [
    { p: 'Deloitte Haskins & Sells audit the accounts. Five things to watch: (1) **Vi provisions and write-backs** run through other expenses and so through EBITDA (FY23 +₹5,308 cr, FY25 −₹5,077 cr); we strip them out; (2) **Ind AS 116** keeps tower land rents out of EBITDA (₹4,113 cr of lease payments in FY26); (3) **revenue equalisation**: rents with fixed escalations are booked on a straight line, so reported revenue ran ₹473 cr above cash in FY26 (₹533 cr FY25), a gap the CFO says now drags reported growth as early contracts age; (4) **capitalised maintenance**: battery and generator replacements are capex (₹2,182 cr in FY26), so EBITDA flatters cash; (5) **energy pass-through** swells revenue and runs at a small loss.' },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Company EBITDA (before other income, charity, lease rents)', n0(FY.ebitdaCo), 'AR FY26 five-year snapshot'],
      ['Less: charity and donation (CSR)', '−162', 'AR FY26 P&L'],
      { hl: true, cells: ['**EBITDA, Screener basis**', `**${n0(FY.screenerEbitda)}**`, 'Our EBITDA line'] },
      ['Less: write-back of Vi provisions', `−${n0(-FY.allowance)}`, 'Cash-flow statement'],
      { hl: true, cells: ['**EBITDA before Vi provisions/write-backs**', `**${n0(SA[4].ebitdaAdj)}**`, 'Basis of our multiple and forecasts'] },
      ['Less: lease payments (principal + interest)', `−${n0(FY.leasePrincipal + FY.leaseInterest)}`, 'Note 19'],
      ['EBITDA after leases (pre-Ind AS view)', n0(SA[4].ebitdaAdj - FY.leasePrincipal - FY.leaseInterest), 'Shown, not used'],
      ['Net profit / EPS reported', `${n0(7145)} / ₹27.08`, 'EPS before the write-back ₹26.36'],
    ], source: 'AR FY26 (P&L, cash flow, note 19); Screener.in; GAM' } },
    { callout: '**Our approach:** forecasts carry no Vi provisions or write-backs; our forward EV/EBITDA and P/E histories use EBITDA and EPS before them (FY23 and FY25 are otherwise distorted in opposite directions). Reported-basis medians are shown as sensitivities. We keep EBITDA, EV and capex all on the reported Ind AS 116 basis.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `Bharti Airtel (promoter group) owned ${OH.promoter}% at Jun-2026. It reached control in 2024 when Vodafone Group sold out and the buyback shrank the share count, and kept buying (68.74 lakh shares in Aug-Sep 2025, 32.73 lakh in Feb-2026, under a Nov-2025 approval to buy up to 5% more). Foreign investors held ${OH.fii}% and Indian institutions ${OH.dii}% (mutual funds 14.08% and insurers 4.24% at Mar-26); retail and others ~${OH.public}%. Indian funds have been the buyers: DIIs rose from 7% (Dec-2023) to 21%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [['Bharti Airtel (promoter group, Jun-26)', OH.promoter + '%'], ['Foreign investors (Jun-26)', OH.fii + '%'], ['Domestic institutions (Jun-26)', OH.dii + '%'], ['of which mutual funds / insurers (Mar-26)', '14.08% / 4.24%'], ['Retail and others (Jun-26)', OH.public + '%']], source: `${OH.src}. Named non-promoter holders not retrieved (see data gaps).` } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: professionally run under Airtel control; related-party pricing is the issue to watch; CFO leaving',
  blocks: [
    { p: `Prachur Sah is MD & CEO; CFO Vikas Poddar announced his departure on the Q1FY27 call after five years (no successor named in our sources by 30-Sep-2026). Airtel controls the board and is the largest customer, so the rent it pays, the terms on which it moves sites to Indus and the Africa arrangement (Airtel Africa as anchor tenant) are related-party decisions approved by the audit committee and, where material, shareholders.` },
    { verdicts: [
      ['Execution', 'Good', 'Order book delivered through supply shocks; uptime 99.95%; diesel −13% YoY.', 'Runs the network well.'],
      ['Capital allocation', 'Mixed', 'Buyback at ₹465 (2024) above today\'s price; dividends stopped FY23-25, resumed at 100% of FY26 FCF; heavy capex on single-tenant towers.', 'Cash returns now, but growth capex first.'],
      ['Control and minorities', 'Watch', 'Airtel 51.26% and 60% of revenue; Africa expansion alongside Airtel Africa.', 'Aligned on volume; less so on price.'],
      ['Related parties', 'Watch', 'Revenue from Airtel ₹19,583 cr; receivables from Airtel ₹3,711 cr (Mar-26).', 'Monitor renewal terms.'],
      ['Disclosure', 'Good', 'Quarterly towers, tenancies, ARPT, energy margin, write-backs; detailed calls.', 'Enough to model.'],
      ['Management continuity', 'Watch', 'CFO exit announced 28-Jul-2026.', 'Watch the successor and capital policy.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E`,
  blocks: [
    { p: `Revenue +${AS.revenueGrowth.join(' / ')}% and EBITDA margin ${AS.ebitdaMargin.join(' / ')}% (Screener basis, no Vi provisions); capex incl. lease additions ₹${AS.capex.map(n0).join(' / ')} cr; depreciation at ${AS.depRateOnGrossBlock}% of gross block; other income ₹${AS.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${AS.interest.map(n0).join(' / ')} cr (mostly lease interest); tax ${AS.taxRate[0]}%; dividends of ₹14 / 15 / 16 a share paid in FY27-29E. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex (incl. lease additions in forecasts)', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'FY27E EBITDA (₹ cr)', 'FY28E EBITDA (₹ cr)', 'FY27E EPS (₹)', 'FY28E EPS (₹)'], rows: [
      ['HDFC Securities (7-Aug-2026)', '18,592', '20,519', '28.9', '33.5'],
      ['Motilal Oswal (28-Jul-2026)', 'Revenue, pre-Ind AS EBITDA and adj. PAT ~4-5% CAGR FY26-29E', '', '', ''],
      { hl: true, cells: ['**GAM Research**', `**${n0(F.ebitda[0])}**`, `**${n0(F.ebitda[1])}**`, `**${n1(F.eps[0])}**`, `**${n1(F.eps[1])}**`] },
    ], source: 'Broker notes as cited in the street table; GAM Research.' } },
    { callout: `**Where we differ:** our EBITDA is ~2-5% below HDFC Securities' (we allow for Jio exits and renewal discounts) and our FY28E EPS is well below (₹${n1(F.eps[1])} vs ₹33.5) because we let depreciation keep rising ~10% a year as it has (FY26 +12%, Q1FY27 +11%). Sep-28E EBITDA ₹${n0(ebSep)} cr × ${MULT.base}x drives the target.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
