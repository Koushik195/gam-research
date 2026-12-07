// Jubilant Ingrevia report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./JUBLINGREA.ctx');
const { C, D, F, A, b, Q1, FY26, n0, n1, n2, pc, ttmOI, withEps, epsCagr } = X;
const G = C.guidance, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +25%, operating EBITDA ₹199 cr (15.3%), PAT ₹106 cr; FY27 guidance of ₹750-800 cr kept',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'Comment'], wide: [3], rows: [
      ['Revenue', n0(Q1.revenue), '1,038', `+${Q1.revenueYoY}%; a 15-quarter high`],
      ['Specialty Chemicals: revenue / EBITDA', `${Q1.seg.sc[0]} / ${Q1.seg.sc[1]}`, '478 / 130', 'Margin 26% (27% in Q1FY26); pyridine prices down, CDMO and fine chemicals up'],
      ['Nutrition & Health: revenue / EBITDA', `${Q1.seg.nhs[0]} / ${Q1.seg.nhs[1]}`, '179 / 25', 'Highest segment EBITDA in three years: B3 and choline prices, cosmetic-grade volumes'],
      ['Chemical Intermediates: revenue / EBITDA', `${Q1.seg.ci[0]} / ${Q1.seg.ci[1]}`, '381 / 17', 'Acetic-acid-led price rises during the Gulf conflict; ~₹40 cr of the ₹56 cr YoY EBITDA gain'],
      ['Operating EBITDA (excl. other income)', n0(Q1.ebitdaOp), '142', `15.3%; company EBITDA incl. other income ₹${Q1.ebitdaCo} cr`],
      ['Depreciation / interest', `${Q1.dep} / ${Q1.interest}`, '41 / 13', 'CDMO plant capitalised in March: interest no longer capitalised'],
      ['Profit after tax / EPS', `${n0(Q1.pat)} / ₹${Q1.eps}`, '75 / ₹4.7', '+41%; tax 25%'],
    ], source: 'Q1FY27 press release and presentation (22-Jul-2026); Q1FY27 call (23-Jul-2026); Screener.in' } },
    { exhibit: { type: 'table', title: 'What management has said (May and July 2026)', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['FY27 EBITDA', rup(G.ebitda), 'Operating EBITDA ₹{{F.ebitda.0|num}} cr + other income ₹{{F.otherIncome.0|num}} cr ≈ ₹' + n0(F.ebitda[0] + F.otherIncome[0]) + ' cr on the company\'s definition: inside the range'],
      ['CDMO', rup(G.cdmo), 'Specialty revenue +{{as.segments.0.growth.0|num}}% in FY27E; we do not model the protection payment separately'],
      ['Nutrition', rup(G.nutrition), 'Nutrition +{{as.segments.1.growth.0|num}}% in FY27E, then +{{as.segments.1.growth.1|num}}%; margin held at {{as.segments.1.marginPct.0|n1}}%'],
      ['Capex', rup(G.capex), 'Capex ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr'],
      ['FY30', rup(G.fy30), 'Not in our numbers'],
    ], source: 'Q4FY26 call (29-May-2026); Q1FY27 call (23-Jul-2026); Investor Day (6-Mar-2025)' } },
    { callout: '**So what:** the ₹750-800 cr guide looks safe after a ₹209 cr first quarter (company basis), and management hinted at upside if acetyls hold. But the mix of the beat matters: the extra profit came from acetyls and B3 prices, both of which management itself expects to soften. Specialty Chemicals, the part that should compound, was flat on Q4FY26.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: GREEN. Cash-backed profits; watch related-party income and the CDMO protection clause',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit', rup(C.management.auditor), 'Green'],
      ['Cash conversion', 'Operating cash ₹2,377 cr over FY22-26 vs profit of ₹1,497 cr; CFO/EBITDA above 100% in FY24-26 (Screener). Working capital 59 days (Q4FY26)', 'Green'],
      ['Other income', `${rup(FY26.otherIncomeSplit)}. Year to Jun-2026 ~₹${n0(ttmOI)} cr. We forecast ₹{{F.otherIncome.0|num}} cr in FY27E`, 'Amber'],
      ['Exceptional items', rup(FY26.exceptionalWhat) + ' (₹13 cr pre-tax). Small in other years (Screener: −₹1 to −₹9 cr after tax)', 'Green'],
      ['Capitalised interest', 'Interest on the CDMO plant was capitalised until Mar-2026; finance cost rose from ₹13 cr (Q1FY26) to ₹17 cr (Q1FY27)', 'Green'],
      ['Contingent liabilities', rup(FY26.contingent), 'Amber'],
      ['Definitions', 'Company EBITDA includes other income (FY26 ₹607 cr vs ₹568 cr operating); guidance is on the company basis', 'Amber'],
    ], source: 'AR FY26 (auditor\'s report; consolidated notes 22, 37); Q4FY26 and Q1FY27 presentations; Screener.in' } },
    { callout: '**Accounting flag: GREEN.** Profits convert to cash, there are no minorities or large exceptional items, and the auditor is a large firm with an unmodified opinion. Two things to watch: ~₹39 cr a year of other income is cross-charges to Bhartia-group companies, and if the agro innovator takes less volume, the "full protection" payment would make reported EBITDA less comparable.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (the Bhartia family, mainly through family trusts) held ${n2(OH.promoter)}%, domestic institutions ${n2(OH.dii)}% (mutual funds ${n2(OH.mf)}%), foreign institutions ${n2(OH.fii)}% and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(2)} lakh holders. ${rup(OH.trend)} Named: ${OH.named.map(r => `${rup(r[0])} ${r[1]}% (${rup(r[2])})`).join('; ')}. **${rup(OH.pledge)}**` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Jun-2025', 'Sep-2025', 'Dec-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoters', '45.22', '45.22', '45.22', '45.22', '45.22'], ['Foreign institutions', '6.96', '5.96', '6.15', '6.49', '6.49'], ['Domestic institutions', '21.81', '23.04', '24.00', '24.76', '24.98'], ['Public and others', '26.02', '25.78', '24.62', '23.53', '23.30'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A professional CEO inside a family group; group cross-charges and a rising pledge',
  blocks: [
    { p: `Chair: ${rup(C.management.chair)}. ${rup(C.management.ceo)}. CFO: ${C.management.cfo}. ${rup(C.management.board)} Auditor: ${rup(C.management.auditor)}.` },
    { verdicts: [
      ['Execution', 'Good', 'CDMO plant built in 14 months; lean savings ₹120 cr+ in FY26; working capital down to 59 days', 'The operating turn since FY24 is real.'],
      ['Guidance', 'Moderate', 'Pinnacle 345 (May-2024: 3x revenue, 4x EBITDA in five years) is behind schedule; FY30 now "organically to the ranges", pricing the "big assumption"', 'Treat long-range targets as aspirations.'],
      ['Related parties', 'Moderate', '~₹39 cr of FY26 other income is cross-charges to group companies (AR FY26 note 22); shared Jubilant brand and services', 'Small, but outside shareholders cannot test the pricing.'],
      ['Promoter pledge', 'Watch', 'Pledged shares 7.64% (Mar-26) to 9.30% (Jun-26) of the promoter holding', 'Rising pledges in a family group deserve monitoring.'],
      ['Pay', 'Moderate', 'Co-Chairman Hari Bhartia 186x the median employee, CEO 146x (FY26)', 'High but not unusual for Indian promoter groups.'],
      ['Board and audit', 'Adequate', 'Six independent directors; four Bhartia family members on the board; Walker Chandiok, unmodified', 'Reasonable oversight.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY24 and Q4FY26 presentations; calls; Trendlyne (pledge)' },
  ],
};

const col = s => `${s.broker} (${s.date.slice(5, 7)}/${s.date.slice(2, 4)})`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; inside the street range',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; operating EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr (4.4% of gross block, the FY26 rate); interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr; tax {{as.taxRate.0|pct}}. Shares 15.93 cr. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n2(A.eps[b])}.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n1(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n1(s.eps.FY28E))],
      ['Operating EBITDA FY27E / FY28E (₹ cr)', '{{F.ebitda.0|num}} / {{F.ebitda.1|num}}', ...withEps.map(s => s.ebitda?.FY28E ? `${n0(s.ebitda.FY27E)} / ${n0(s.ebitda.FY28E)}` : `${n0(s.ebitda.FY27E)} / n.a.`)],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'PL (24-Jul-2026); Axis Securities (24-Aug-2026, via DSIJ); Anand Rathi (24-Jul-2026, via DSIJ: FY27E PAT ₹421 cr; FY28E EPS implied by ₹980 ÷ 30.5x). Broker EBITDA may include other income.' } },
    { callout: '**Where we differ.** Our FY28E EPS sits between PL (₹26.2) and Axis (₹29.7), well below Anand Rathi (~₹32). We take management\'s FY27 guide at face value but assume B3 and acetyl prices soften and the Specialty margin rises only slowly; Anand Rathi assumes Fine Chemicals and CDMO reach ~66% of Specialty revenue by FY28.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
