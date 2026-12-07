// Polycab India report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./POLYCAB.ctx');
const { C, D, F, A, b, n0, n1, n2, pc, Q1, SQ, ST, ttmOI, segM } = X;
const OH = D.ownership, MG = C.management, PS = C.projectSpring.targets, TX = C.taxSearch, OI = C.fy26.otherIncome;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +39%, EBITDA +32%, profit +33%; volume growth slowed',
  blocks: [
    { p: `Revenue rose ${n1(Q1.revenueYoY)}% to ₹${n0(Q1.revenue)} cr: W&C +39% (domestic +43%, exports -13%), FMEG +71%, EPC -11%. EBITDA rose ${n1(Q1.ebitdaYoY)}% to ₹${n0(Q1.ebitda)} cr; the margin was ${n1(Q1.ebitdaMargin)}% (14.5% a year earlier, 13.1% in Q4FY26) as gross margin fell 300bp on metal costs while employee and other costs fell as a share of revenue. Other income was ₹${n0(Q1.otherIncome)} cr (₹74 cr of it gains on redeeming funds) and finance cost ₹${n0(Q1.financeCost)} cr. Profit to shareholders was ₹${n0(Q1.patAttrib)} cr (EPS ₹52.1). Average working capital fell to ${Q1.avgWcDays} days on higher LC-backed payables; capex was ₹${n0(Q1.capex)} cr. Brokers' estimates were beaten by 5-15% at EBITDA (PL, JM, BOB).` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 16-Jul-2026; Q4FY26 call, 6-May-2026)', head: ['Topic', 'Statement'], wide: [1], rows: [
      ['W&C growth', `${PS.wcGrowth} market growth, a mix of volume and value; judge it over 10-12 months; FY26 volume +18% vs industry ~11-12%`],
      ['W&C margin', `Medium-to-long-term EBITDA guidance ${PS.wcEbitda} (repeated); Q4FY26 W&C EBITDA "14-plus percent"`],
      ['Pricing', 'Cost-plus model; prices cut 3-4% in the first fortnight of July as copper and aluminium fell; channel stocking "below expectation"'],
      ['FMEG', `Growth ${PS.fmegGrowth} the industry; ${PS.fmegEbitda} EBITDA on a full-year basis; Q1 helped by the season`],
      ['Exports', `Healthy US, Europe and Latin America order book; North America ~45-50% of Q1 exports; target ${PS.exports}`],
      ['Capex', `${PS.capex}; ~90% W&C, ~5% backward integration, 3-4% FMEG; utilisation 70-75%; EHV plant by end-2026, revenue in FY28`],
      ['Capital returns', `Payout ${PS.payout} target (27.2% in FY26); M&A evaluated, nothing near term`],
      ['Working capital', '15 days in Q1FY27 is temporary (LC-backed payables); normal range 45-50 days'],
    ], source: 'Q1FY27 and Q4FY26 call transcripts and presentations (BSE)' } },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹858 cr (Q1FY26) to ₹1,136 cr (Q1FY27)', unit: 'EBITDA (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'line', title: 'EBITDA margin: 13.8% in Q1FY27, within a 11.5-16% band', unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.rev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 8, max: 18, source: 'Screener.in (consolidated)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean numbers; watch working capital and the tax appeals',
  blocks: [
    { p: `Reported profit needs no adjustment: there are no exceptional items in Polycab's own P&L in FY24-FY26 (Screener's "exceptional" column is treasury income it reclassifies). Other income was ₹${n1(OI.total)} cr in FY26: gains on redeeming liquid and debt funds ₹${n1(OI.redemptionGains)} cr, interest ₹${n1(OI.interest)} cr and miscellaneous ₹${n1(OI.misc)} cr; ₹${n0(ttmOI)} cr in the four quarters to Jun-2026 (Screener). Fund gains are realised when Polycab redeems, so other income is lumpy (₹74 cr in Q1FY27 alone). Minority interests are small (₹36 cr in FY26; Dowells 60% and Tirupati Reels 55% owned). Cash conversion was strong in FY26 (operating cash flow ₹3,811 cr, 117% of EBITDA before tax on Screener's measure) but that rested on supplier acceptances (₹4,266 cr at Mar-2026 vs ₹1,306 cr), which is financing in all but name: the interest on them (₹189 cr in FY26) sits in finance costs.` },
    { exhibit: { type: 'table', title: 'The December-2023 tax search: where it stands on 30-Sep-2026', head: ['Item', 'Status'], wide: [1], rows: [
      ['Search', 'December 2023 (dated 23-Dec-2023 in the tribunal summary); on 10-Jan-2024 the department alleged ~₹1,000 cr of unaccounted cash sales; the stock fell 26% that week'],
      ['AY2014-15 to AY2023-24', 'Demands of ₹52.6 cr plus ₹17.6 cr interest reduced to nil by the Commissioner (Appeals); the department appealed (AR FY26 note 37)'],
      ['Tribunal (ITAT Mumbai)', 'Upheld the deletion of the search additions (cash-sales profit, cash salaries, consultancy, land, "liaisoning") for AY2015-16 to AY2023-24 (TaxGuru summary, 25-Jul-2026); a further appeal to the High Court is possible'],
      ['AY2024-25', '₹327 cr demand (Mar-2026) cut to ₹57.6 cr by rectification within a week; under appeal; not provided for'],
      ['Our treatment', 'No provision in our numbers; worst case on the AY2024-25 order is ~₹58 cr (~₹4 a share)'],
    ], source: TX.src.split(' ; ').slice(0, 1).concat(['press and TaxGuru as cited in the research file']).join('; ') } },
    { callout: '**Accounting flag: GREEN.** BSR & Co. gave an unqualified opinion; earnings are not padded by one-offs; the tax case has moved in the company\'s favour at two levels. The amber notes are working capital (acceptances) and lumpy treasury gains.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Jaisinghani family holds ${n2(OH.promoters)}% (Jun-2026), unpledged; ${OH.named} At Jun-2026 the public held ${n2(OH.public)}% across ${(OH.shareholders / 1e5).toFixed(1)} lakh holders. ${C.promoterSales.fact} We could not find named institutional holders for Jun-2026 (see data gaps).` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: strong execution, family-first habits, and a tax search that is fading',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Leadership', `${MG.cmd}; ${MG.jmds}; ${MG.cfo}`, 'Good'],
      ['Execution', 'Project LEAP goal met a year early; share 18% to 30-31% since listing; FMEG turned profitable', 'Good'],
      ['Capital allocation', 'Self-funded capex, net cash, payout raised to 27% (target >30%); no large acquisitions', 'Good'],
      ['Pay', MG.cmdPayFy26, 'Amber'],
      ['Promoter selling', 'Family stake 68.6% (Mar-2020) to 61.5% (Jun-2026); 1.51% block sale in Sep-2025', 'Amber'],
      ['Tax search', 'Alleged unaccounted cash sales (2024); demands cut to nil by the CIT(A), deletion upheld by the ITAT; AY2024-25 ₹57.6 cr under appeal', 'Amber, improving'],
      ['CFO turnover', 'ED & CFO resigned Aug-2025; new CFO from Oct-2025', 'Watch'],
      ['Disclosure', 'Quarterly segment EBIT, exports, A&P, working-capital days and other-income detail; volume only in words', 'Good'],
    ], source: 'AR FY26; company presentations; press as cited' } },
  ],
};

const withEps = ST.filter(s => s.current && s.eps);
const col = s => `${s.broker} (${+s.date.slice(8)}-Jul)`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}}; in line with the street',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (W&C EBIT ${segM('wc').map(n1).join(' / ')}%, FMEG ${segM('fm').map(n1).join(' / ')}%); depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr; interest ₹{{F.interest.0|num}} / ₹{{F.interest.1|num}} / ₹{{F.interest.2|num}} cr; tax and minorities {{as.taxRate.0|pct}}. EPS grows ${pc((F.eps[0] / A.eps[b] - 1) * 100)}, ${pc((F.eps[1] / F.eps[0] - 1) * 100)} and ${pc((F.eps[2] / F.eps[1] - 1) * 100)}: FY27 still carries the high metal prices of H1; FY28-29 depend on volume.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' },
      { name: 'Net profit (after minorities)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; cash + investments net of debt in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|num}}', ...withEps.map(s => n2(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|num}}', ...withEps.map(s => n2(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'PL Capital, JM Financial and BOB Capital Q1FY27 notes (16-Jul-2026), read in full. Motilal Oswal and HSBC give EPS CAGRs only (22% FY26-28E; 21% FY26-29E).' } },
    { callout: '**Where we differ:** our FY28E EPS sits between JM/BOB (₹227-233, who expect W&C margins to fall more) and PL (₹268, who expects EBITDA margin to rise to 14%). Our revenue is close to PL\'s (FY27E ₹36,254 cr vs our ₹{{F.sales.0|num}} cr). The forecasts are not the source of our disagreement with the street; the multiple is.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
