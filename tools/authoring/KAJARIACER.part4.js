// Kajaria Ceramics report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./KAJARIACER.ctx');
const { C, D, F, A, b, AS, SQ, LINES, n0, n1, n2, pc, Q1, FY26, OO, BB, EPS_ADJ, EPS_REP, ttmOI, treas0, distFy27, ST } = X;
const OH = D.ownership, G = C.guidance, MG = C.management, EX = OO.fy26Exceptional;
const exAfterTax = EX.total - (EX.labourCodeGratuity + EX.labourCodeLeave) * 0.2517;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +20%, profit +55%; price did most of it',
  blocks: [
    { p: `Consolidated revenue rose ${n1(Q1.revenueYoY)}% to ₹${n0(Q1.revenue)} cr: tiles +${n1(Q1.tilesYoY)}% (volume +${n1(Q1.volumeYoY)}% to ${n1(Q1.volume)} MSM, realisation +${n1(Q1.realisationYoY)}% to ₹${n0(Q1.realisation)}/sq m), bathware +${n1(Q1.bathYoY)}% to ₹${n0(Q1.bathRev)} cr, adhesives +${n1(Q1.adhYoY)}% to ₹${n0(Q1.adhRev)} cr. April was weak (Morbi shut until mid-April, dealers had bought ahead of the March price rise, labour shortages); May-July grew double digits, according to management. Gross margin held at 59.9% (PL Capital) despite dearer gas, because prices rose more than costs; the EBITDA margin was ${n1(Q1.ebitdaMargin)}% (${n1(Q1.ebitdaMarginLy)}% a year earlier) and profit ₹${n0(Q1.pat)} cr (+${n1(Q1.patYoY)}%), EPS ₹${n2(Q1.eps)}. Working capital fell to ${Q1.wcDays} days and net cash rose to ₹${n0(Q1.netCash)} cr before the July buyback.` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call and investor update, 31-Jul-2026)', head: ['Topic', 'Statement'], wide: [1], rows: [
      ['Volume', G.volume], ['Revenue', G.revenue], ['Margin', G.margin], ['Bathware', G.bathware], ['Capex', G.capex], ['New capacity', G.expansions], ['Pricing', Q1.pricing], ['Gas', `${Q1.gasMorbi}; ${Q1.gasKajaria}`], ['Promoter pay', G.pay], ['Guidance style', G.styleNote],
    ], source: 'Q1FY27 investor update and call transcript (31-Jul-2026); Q4FY26 call (30-Apr-2026); PL Capital, Motilal Oswal and Arihant notes (Jul-Aug 2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: ₹1,103 cr (Q1FY26) to ₹1,328 cr (Q1FY27)', unit: 'Revenue (₹ crore, consolidated)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Bathware and adhesives: ₹116 cr (Q1FY26) to ₹167 cr (Q1FY27)', unit: 'Revenue (₹ crore)', x: SQ.filter(q => q.bathRev != null).map(q => q.q), series: [{ name: 'Sanitaryware & faucets', values: SQ.filter(q => q.bathRev != null).map(q => Math.round(q.bathRev)), fmt: 'num' }, { name: 'Adhesives', values: SQ.filter(q => q.bathRev != null).map(q => Math.round(q.adhRev)), fmt: 'num' }], labels: 'none', source: 'Company investor updates' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean cash conversion, but two years of one-offs and a fraud',
  blocks: [
    { exhibit: { type: 'table', title: 'From reported to underlying EPS', head: ['Item', 'FY25 (₹ cr)', 'FY26 (₹ cr)', 'Where'], rows: [
      ['Reported profit attributable to owners', '294.4', n1(FY26.patAttributable), 'Consolidated P&L'],
      ['Add: loss from discontinued operations (plywood exit)', n1(OO.fy25Discontinued), n1(OO.fy26Discontinued), 'AR FY26 note 60 (incl. ₹14.5 cr of FY25 settlement provisions)'],
      ['Add: exceptional items after tax', '–', n1(exAfterTax), `Labour code ₹${n1(EX.labourCodeGratuity + EX.labourCodeLeave)} cr (tax-effected), Kerovit fraud ₹${n1(EX.keroviteFraud)} cr, JV loan impairment ₹${n1(EX.loanImpairmentJv)} cr (AR note 63)`],
      { hl: true, cells: ['**EPS before one-offs (₹)**', `**${n2(EPS_ADJ[2025])}**`, `**${n2(EPS_ADJ[2026])}**`, `Reported ₹${n2(EPS_REP[2025])} and ₹${n2(EPS_REP[2026])}`] },
    ], source: 'AR FY26 (consolidated); GAM Research. FY21-FY24 exceptional items were ₹1-9 cr a year, under 3% of profit.' } },
    { p: `Other income is small and mostly interest: ₹${n1(C.otherIncomeFy26.total)} cr in FY26, of which ₹${n1(C.otherIncomeFy26.interestIncome)} cr interest on deposits (AR FY26); ₹${n0(ttmOI)} cr in the four quarters to Jun-2026 on Screener's basis. Screener shows exceptional items inside other income, which is why its FY25 other income is negative. Cash conversion is good: operating cash flow before tax was 96-105% of EBITDA in FY24-FY26 on Screener's measure, and working capital fell. Minorities are small (₹${n1(FY26.minorities)} cr of FY26 profit) and now smaller still, since the bathware subsidiary is fully owned. The amber items are judgement and control: a ₹20 cr embezzlement at a subsidiary went undetected for two years, and in each of FY25 and FY26 one-offs were 9-16% of profit.` },
    { callout: '**Accounting flag: AMBER.** No audit qualification and good cash conversion; but the Kerovit fraud points to weak controls in the subsidiaries, and one-offs have recurred in two consecutive years. We value on EPS before one-offs and forecast none.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group (the Kajaria family) holds ${n2(OH.promoter)}% (Jun-2026), unpledged; it did not tender in the buyback, so its stake rose to ${n2(BB.promoterPost)}% afterwards. At Jun-2026 foreign institutions held ${n2(OH.fii)}%, Indian institutions ${n2(OH.dii)}% (mutual funds ${n2(OH.mutualFunds)}%, PL Capital) and the public ${n2(OH.public)}%. ${OH.trend} ${OH.named}` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: an owner-run company that pays itself nothing for now, with weak subsidiary controls',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Leadership', `${MG.chair}; ${MG.vc}; ${MG.md}; ${MG.cfo}. Founder-led since 1985`, 'Good'],
      ['Alignment', `${MG.pay}. Promoters did not tender in the buyback`, 'Good'],
      ['Capital allocation', 'Net cash and 45-50% payout; ₹297 cr buyback; but the plywood, UK and early bathware bets lost money, and cash piled up for years', 'Mixed'],
      ['Controls', MG.fraud, 'Amber'],
      ['Disclosure', 'Quarterly volumes by source, plant-wise capacities and utilisation, gas prices by region; but guidance withdrawn in Apr-2026 and reinstated in Jul-2026', 'Good'],
      ['Auditor', MG.auditor + '; no qualification on FY26 (AR FY26)', 'Good'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls and updates' } },
  ],
};

const withEps = ST.filter(s => s.current && s.eps && s.eps.FY28E);
const col = s => `${s.broker.replace(/ \(.*\)/, '')} (${+s.date.slice(8)}-${['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][+s.date.slice(5, 7)]})`;
const adjEps = e => e * BB.sharesBefore / BB.sharesAfter;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; close to the street',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} (tiles ₹${LINES.tiles.map(n0).join(' / ')} cr, bathware ₹${LINES.bath.map(n0).join(' / ')} cr, adhesives ₹${LINES.adh.map(n0).join(' / ')} cr); EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr (opening net cash ₹${n0(treas0)} cr, less ₹${n0(distFy27)} cr for the buyback and the bathware stake in FY27); tax {{as.taxRate.0|pct}}. EPS is on 15.71 cr shares after the buyback. FY27E EPS rises ${pc((F.eps[0] / EPS_ADJ[2026] - 1) * 100)} on FY26 before one-offs (₹${n2(EPS_ADJ[2026])}) and ${pc((F.eps[0] / EPS_REP[2026] - 1) * 100)} on reported; FY28E growth is slow (${pc(F.epsGrowth[1])}) because we assume prices ease as gas normalises, and other income is lower after the buyback.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit (attributable)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net cash incl. deposits in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates. FY27E dividends include the ₹297 cr buyback and ₹50 cr bathware buyout (engine has no separate line).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026; broker EPS restated to 15.71 cr shares)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => (s.eps.FY27E ? n2(adjEps(s.eps.FY27E)) : '–'))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n2(adjEps(s.eps.FY28E)))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / adjEps(s.eps.FY28E) - 1) * 100)}**`)] },
    ], source: 'PL Capital (31-Jul), ICICI Direct (3-Aug), Sushil Finance (3-Aug), Arihant Capital (Aug) and HDFC Securities (3-Jul, derived from its P/E table) notes, all read. Brokers\' EPS are on pre-buyback shares; restated × 15.93/15.71. Motilal Oswal\'s implied FY28E EPS is ~₹50 (₹1,500 ÷ 30x).' } },
    { callout: '**Where we differ.** Our revenue is at the top of the street for FY27E (PL ₹5,490 cr, ICICI Direct ₹5,626 cr vs our ₹{{F.sales.0|num}} cr) because we believe the volume guidance more than PL does; our margins are close to guidance and above ICICI Direct (17.8% / 17.5%). We are below Arihant and Motilal Oswal, which assume margins rise to 19-21% as the new lines start; we assume prices give back part of the 2026 gain.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
