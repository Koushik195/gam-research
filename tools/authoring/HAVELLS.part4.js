// Havells India report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./HAVELLS.ctx');
const { C, D, F, A, b, AS, n0, n1, n2, pc, Q1, OI, SQ, EPS_ADJ26, EPS_REP26, oiUnderlying26, ttmOI, ST, segM } = X;
const OH = D.ownership, G = C.guidance, MG = C.management;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +20%, EBITDA -9%: advertising doubled and costs rose',
  blocks: [
    { p: `Standalone revenue rose ${n1(Q1.revenueYoY)}% to ₹${n0(Q1.revenueStandalone)} cr, led by cables (+27%), Renewables (3.4x) and Lloyd (+16%); switchgear fell 3.5%. Contribution margin slipped to ${n1(Q1.contributionMargin)}% from ${n1(Q1.contributionMarginLastYear)}% as staggered 7-8% price rises trailed cost inflation. The bigger hit was advertising: ₹${n0(Q1.ap)} cr (${n1(Q1.apPct)}% of revenue) against ₹142 cr a year earlier. EBITDA fell 9% to ₹${n0(Q1.ebitdaStandalone)} cr (${n1(Q1.ebitdaMargin)}% margin) and profit 15% to ₹${n0(Q1.patStandalone)} cr (consolidated ₹${n0(Q1.patConsolidated)} cr, EPS ₹${n2(Q1.epsConsolidated)}). Operating cash flow was −₹186 cr as cable inventory built up.` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call and update, 17-Jul-2026)', head: ['Topic', 'Statement'], wide: [1], rows: [
      ['Guidance', G.style], ['Capex', G.capex], ['Advertising', G.ap], ['Pricing', G.pricing], ['Lloyd', G.lloyd], ['Renewables', G.renewables], ['Switchgear', G.switchgear],
    ], source: 'Q1FY27 information update and call transcript (BSE, 17-Jul-2026); PL Capital call summary (20-Jul-2026)' } },
    { pair: [
      { type: 'column', title: 'Advertising: ₹142 cr in Q1FY26, ₹286 cr in Q1FY27', unit: 'A&P (₹ crore, standalone)', x: SQ.map(q => q.q), series: [{ name: 'A&P', values: SQ.map(q => q.ap), fmt: 'num' }], labels: 'all', source: 'Company information updates' },
      { type: 'line', title: 'EBITDA margin: 7.3% in Q1FY27, lowest in nine quarters', unit: 'EBITDA margin (%, standalone)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.rev * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Company information updates' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts; FY26 profit needs two adjustments',
  blocks: [
    { exhibit: { type: 'table', title: 'From reported to underlying FY26 profit', head: ['Item', '₹ crore', 'EPS (₹)', 'Where'], rows: [
      ['Reported net profit', n0(1689.25), n2(EPS_REP26), 'Consolidated P&L'],
      ['Less: Goldi Solar fair-value gain (after tax)', `−${n0(C.oneOffs.goldiFairValueGainAfterTax)}`, `−${n2(C.oneOffs.q4fy26FairValueEps)}`, 'Q4FY26 other income ₹253 cr + share of profit ₹30 cr (AR note 7)'],
      ['Add back: labour-code provision', `+${n0(C.oneOffs.labourCode)}`, `+${n2(C.oneOffs.q3fy26LabourEps)}`, 'Q3FY26 exceptional item (AR note 33)'],
      { hl: true, cells: ['**Profit before one-offs**', `**${n0(C.fy26.patBeforeOneOffs)}**`, `**${n2(EPS_ADJ26)}**`, 'Same as PL Capital and BOB Capital'] },
    ], source: 'AR FY26; PL Capital and BOB Capital Q1FY27 notes' } },
    { p: `Other income in FY26 was ₹${n0(OI.total)} cr; before the Goldi gain and a ₹${n0(OI.ppeSaleGain)} cr gain on selling property it was ~₹${n0(oiUnderlying26)} cr (deposit interest ₹${n0(OI.deposits)} cr, down from ₹${n0(OI.fy25Deposits)} cr as cash went into Goldi and capex). The trailing four quarters to Jun-2026 show ₹${n0(ttmOI)} cr on Screener's basis, of which ~₹282 cr is the gain. Cash conversion is fine (operating cash flow 93% of EBITDA before tax in FY25 and FY26 on Screener's measure) but working capital is rising. Two judgement areas: the Lloyd impairment test (it assumes a 14-15% contribution margin against 8.4% in FY26) and the Goldi stake, now carried at ₹883 cr fair value through profit and loss, so its value changes will keep flowing through other income.` },
    { callout: '**Accounting flag: GREEN with one amber note.** No qualification, no related-party red flags of size; but FY26 reported EPS overstates underlying earnings by ~14%, and Goldi Solar fair-value changes will add noise to other income.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group (the Gupta family through QRG entities) holds ${n2(OH.promoter)}%, unpledged. At Jun-2026 foreign institutions held ${n2(OH.fii)}%, Indian institutions ${n2(OH.dii)}% (mutual funds ${n2(OH.mutualFunds)}%, PL) and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(1)} lakh holders. ${OH.trend.split('; shareholders')[0]}: foreign funds have been steady sellers as the stock de-rated. We could not find named institutional holders for Jun-2026 (see data gaps).` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a capable family-run company with family-run habits',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Leadership', `${MG.cmd}; ${MG.cfo}; ${MG.wtd}; ${MG.ed}`, 'Good'],
      ['Capital allocation', 'Net cash, 37-44% payout; but ~₹4,500 cr of Lloyd assets and a ₹600 cr minority stake in a solar maker (Goldi) earn little so far', 'Mixed'],
      ['Family in the business', MG.relatedHire, 'Amber'],
      ['Pay', MG.payRatio, 'Amber'],
      ['Disclosure', 'Quarterly segment results, contribution margins and A&P; no annual guidance; segment history restated only one year back after the Q1FY27 realignment', 'Good'],
      ['Brand protection', 'HPL settlement confirmed rights to the HAVELLS trademark (₹130 cr, FY26)', 'Resolved'],
    ], source: 'AR FY26; Q1FY27 call' } },
  ],
};

const withEps = ST.filter(s => s.current && s.eps);
const col = s => `${s.broker} (${s.date.slice(8)}-${['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][+s.date.slice(5, 7)]})`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; below the street',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (Lloyd EBIT margin ${segM('lloyd').map(n1).join(' / ')}%); depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr; tax {{as.taxRate.0|pct}}. FY27E EPS falls ${pc((F.eps[0] / EPS_REP26 - 1) * 100)} against reported FY26 because FY26 carried the Goldi gain; against FY26 before one-offs (₹${n2(EPS_ADJ26)}) it rises ${pc((F.eps[0] / EPS_ADJ26 - 1) * 100)}. EPS then grows ~20% and ~17% as advertising normalises and Lloyd's loss narrows.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; cash + investments net of leases in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n2(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n2(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'BOB Capital (17-Jul-2026) and PL Capital (20-Jul-2026), reports read; Anand Rathi (19-Jul-2026) from a DSIJ summary. Motilal Oswal\'s implied FY28E EPS is ~₹30.5 (₹1,220 ÷ 40x).' } },
    { callout: `**Why we are a little below the street.** Revenue is close (PL: ₹26,553 cr / ₹30,845 cr for FY27-28E vs our ₹{{F.sales.0|num}} cr / ₹{{F.sales.1|num}} cr). The gap is other income (PL ~₹298 cr for FY27E vs our ₹{{F.otherIncome.0|num}} cr, because cash is lower after the Goldi stake and capex) and Lloyd, where we assume losses narrow slowly. Motilal Oswal and Anand Rathi (~₹30.5-30.6) are closest to us.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
