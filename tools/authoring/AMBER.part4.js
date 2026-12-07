// Amber Enterprises report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./AMBER.ctx');
const { C, D, F, Q1, FY26, n0, n1, n2, pc, withEps, epsCagr, epsAdj } = X;
const G = C.guidance, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +13%, operating EBITDA +28%, reported profit wiped out by a ₹123 cr exceptional loss',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Revenue', n0(Q1.revenue), `+${n1(Q1.revenueYoY)}%`, 'Below broker estimates (by 3-16%): EMS customers held stock, some moved to job work'],
      ['Consumer Durables', n0(Q1.cd.rev), `+${Q1.cd.yoy}%`, `Margin ${n1(Q1.cd.margin)}%: low-cost compressor and copper stock, premium mix`],
      ['Electronics', n0(Q1.el.rev), `+${Q1.el.yoy}%`, `Margin ${n1(Q1.el.margin)}% (before a ₹15 cr PPA inventory charge); bare PCB ~12% vs ~16% normal`],
      ['Railway & Defence', n0(Q1.rl.rev), `+${Q1.rl.yoy}%`, `Margin ${n1(Q1.rl.margin)}% vs 17.9%: bought-out supplies, copper, wages`],
      ['Operating EBITDA (company)', n0(Q1.opEbitda), '+28%', `Margin ${n1(Q1.opMargin)}%; Screener-basis EBITDA ₹${n0(Q1.ebitdaScreener)} cr`],
      ['Depreciation / interest', `${n0(Q1.dep)} / ${n0(Q1.interest)}`, '+74% / +35%', 'Acquisitions, new plants, higher debt'],
      ['Exceptional item', n0(Q1.exceptional), '', 'Difference between the put liability and the price paid for the last 37.5% of Ascent Circuits'],
      ['Adjusted PAT (before minorities)', n0(Q1.adjPat), `+${Q1.adjPatYoY}%`, `Reported PAT ₹${n0(Q1.patReported)} cr; profit to owners ₹${n0(Q1.ownersPat)} cr (EPS ₹${n2(Q1.eps)})`],
      ['Net debt (company)', n0(Q1.netDebtJun26), '', 'Up from ₹511 cr at Mar-2026: capex and the Ascent stake'],
    ], source: 'Q1FY27 presentation and call (14-Aug-2026); PL, BOB Capital, Kotak (estimate misses)' } },
    { exhibit: { type: 'table', title: 'What management has said (May-Aug 2026)', head: ['Guidance', 'Who / when', 'Our reading'], wide: [0, 2], rows: G.map((g, i) => [rup(g.what), g.who, [
      `Consumer Durables +{{as.segments.0.growth.0|pct0}} at {{as.segments.0.marginPct.0|pct}} in FY27E`,
      `We haircut to +${X.EB.organicGrowth[0]}% for the weak Q1 and the IL JIN fire; margin ${X.EB.organicMargin[0]}%`,
      'Railway +{{as.segments.2.growth.0|pct0}} at {{as.segments.2.marginPct.0|pct}} in FY27E',
      `${X.EB.phonesMn[1]} mn phones in FY28E and ${X.EB.phonesMn[2]} mn in FY29E at ${X.EB.phoneMargin[1]}-${X.EB.phoneMargin[2]}% EBITDA`,
      'Capex ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr (accrual basis)',
      'In the capex line; subsidies not netted',
    ][i]]), source: 'Q4FY26 call (18-May-2026), business-update call (20-Jun-2026), Q1FY27 call (14-Aug-2026)' } },
    { callout: '**So what:** the operating business did better than the headline: company EBITDA +28% on +13% revenue. But below EBITDA everything grew faster (depreciation +74%, interest +35%), minorities are now large, and there was another one-off. Adjusted PAT rose 19%; profit to owners before the one-off was roughly flat. FY27 is a building year (Hosur PCBs, Sidwal plant, Oppo trial); FY28 is when the new capacity has to pay.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER. A qualified FY26 audit, one-offs every year, growing minorities',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit opinion', 'S.R. Batliboi & Co. (EY network). FY26 consolidated opinion qualified for the first time: the accounts include the unaudited ₹81.9 cr share of loss of the Shivaliks JV and one small unaudited subsidiary. Standalone opinion clean. The board says the impact is nil (audited and adjusted figures identical)', 'Amber'],
      ['One-offs', 'Shivaliks/Firema losses and write-off: ₹2 cr (FY24), ₹26 cr (FY25), ₹112 cr (FY26); Ascent put settlement ₹123 cr (Q1FY27); labour-code provision ₹9 cr (FY26, not adjusted by the company). The company reports adjusted PAT; we use EPS before one-offs for history and forecast none', 'Amber'],
      ['Purchase accounting', 'Goodwill ₹1,678 cr and intangibles ₹773 cr at Mar-2026 (₹361 cr / ₹395 cr a year earlier); PPA inventory step-up ₹15 cr in Q1FY27; amortisation of acquired intangibles inside depreciation', 'Amber'],
      ['Minorities', `₹${n1(FY26.nci)} cr of FY26 profit (14% of adjusted PAT) and rising: IL JIN ~40% minority since Sep-2025; reported −₹19 cr in Q1FY27 because the exceptional loss was shared. Put liabilities ₹432 cr`, 'Amber (structural)'],
      ['Cash conversion', 'CFO ₹2,699 cr over FY21-FY26 vs Screener EBITDA ₹3,018 cr; FY26 CFO only ₹240 cr (working capital −₹700 cr on stocking)', 'Amber'],
      ['Other income', `FY26 ₹120 cr, of which ₹82 cr interest on deposits from the QIP and IL JIN money; falls as cash is spent. We forecast ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr`, 'Green'],
      ['Incentives', 'PLI (white goods) ₹49.5 cr received in Apr-2026; ECMS/state capex subsidies due over 5-6 years', 'Green / watch'],
      ['Contingent liabilities', '~₹103 cr (GST ₹80 cr, sales tax ₹14 cr)', 'Green'],
    ], source: 'AR FY26 (auditor\'s report; notes 10, 18, 37, 45, 63, 69); Q4FY26 and Q1FY27 presentations and calls; Screener.in' } },
    { callout: '**Accounting flag: AMBER.** Nothing suggests the numbers are wrong, but three years running "adjusted" profit has been well above reported profit, and the first qualified consolidated audit came from the same failed JV. Readers should track profit to owners, not adjusted PAT before minorities, which is the number the presentations lead with.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoters (the Singh family) held ${n2(OH.promoter)}%, foreign institutions ${n2(OH.fii)}%, Indian institutions ${n2(OH.dii)}% and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(2)} lakh holders. ${rup(OH.named)} ${rup(OH.trend)} We could not find a dated list of named institutional holders for Jun-2026 (see data gaps).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Jun-2025', 'Sep-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoters', '39.65', '38.22', '38.17', '38.09'], ['Foreign institutions', '28.59', '30.61', '23.96', '20.47'], ['Domestic institutions', '17.82', '20.20', '27.92', '30.54'], ['Public and others', '13.95', '10.98', '9.96', '10.88'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: founder-run and deal-hungry; good disclosure, uneven capital allocation',
  blocks: [
    { p: `Executive Chairman and CEO: Jasbir Singh (20.06%). Managing Director: Daljit Singh (17.26%). Whole-time directors include Sachin Gupta (Consumer Durables) and Sanjay Arora (IL JIN). Group CFO: Sudhir Goyal. FY26 pay: Jasbir Singh ₹5.97 cr (+66%), Daljit Singh ₹5.71 cr (+58%) in a year when profit to owners fell 27%. Auditor: S.R. Batliboi & Co.` },
    { verdicts: [
      ['Audit and accounts', 'Weak-moderate', 'First qualified consolidated opinion (FY26, Shivaliks JV); recurring one-offs', 'Watch the FY27 audit.'],
      ['Execution', 'Good', 'Revenue 3x in six years; divisions built and integrated; Q1FY27 EBITDA +28%', 'Operations are the strength.'],
      ['Capital allocation', 'Moderate-weak', 'Titagarh Firema loss (~₹140 cr); acquisitions with partners and puts; ROE 5-11%', 'Growth first, returns later.'],
      ['Promoter behaviour', 'Moderate', 'No pledge; stake diluted only by the QIP; pay up ~60% in a weak profit year', 'Aligned, but pay is generous.'],
      ['Disclosure', 'Good', 'Divisional revenue and EBITDA, adjusted P&L, guidance on calls', 'Better than most peers; minority guidance missing.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; presentations and calls; BSE shareholding' },
  ],
};

const col = s => `${s.broker} (${s.date.slice(8, 10)}-Aug)`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; below the street on minorities and interest',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} (FY28E includes ~₹${n0(X.elPh[1])} cr of Oppo phones); EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; interest ₹{{F.interest.0|num}} / ₹{{F.interest.1|num}} / ₹{{F.interest.2|num}} cr; tax plus minorities {{as.taxRate.0|pct}} of PBT. EPS to owners grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n1(epsAdj[2026])} before one-offs.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (to FY26 net of exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit to owners (reported to FY26)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings and leases in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates. FY27E EPS growth is against reported FY26 EPS, which is after one-off losses.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => (s.eps.FY27E ? n1(s.eps.FY27E) : '–'))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n1(s.eps.FY28E))],
      ['EPS FY29E (₹)', '{{F.eps.2|n2}}', ...withEps.map(s => (s.eps.FY29E ? n1(s.eps.FY29E) : '–'))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'PL (15-Aug-2026), Motilal Oswal (16-Aug-2026), ICICI Direct and BOB Capital (17-Aug-2026) reports read' } },
    { callout: '**Where we differ.** Our FY28E EBITDA (₹{{F.ebitda.1|num}} cr) is in line with the street (₹1,529-1,686 cr), but our EPS is lower because (1) we give minorities ~18% of profit after tax (IL JIN is ~40% owned by others since Sep-2025; Q4FY26 and Q1FY27 ran at 17-24%), where PL assumes ~11%; (2) we keep interest near the Q1FY27 run-rate (₹340 cr a year) rather than assuming deleveraging; and (3) depreciation follows the Q1FY27 run-rate plus the new PCB plants. An IL JIN fund-raise would cut interest but raise minorities further.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
