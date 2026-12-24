// Pine Labs report, part 3: the two segments and our revenue build, unit economics (contribution to adjusted to reported EBITDA), moat.
const X = require('./PINELABS.ctx');
const { C, D, F, AJ, A, n0, n1, sa, sq, SQ, Q1, FY26, G, BL, LINES, build, adjE, adjM } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const f26 = sa('FY26'), f25 = sa('FY25');
const NM = BL.names;
const gr = k => BL.growth[k].map(v => (v >= 0 ? '+' : '−') + Math.abs(v) + '%').join(' / ');
const QS = SQ.filter(q => q.ditp != null);

const segments = {
  id: 'segments', nav: 'Segments & our build', kicker: 'Segments', title: 'DITP is the profit engine; IAP grows faster but carries lower-margin distribution',
  blocks: [
    { h: 'Digital Infrastructure & Transaction Platform (DITP)' },
    { p: rs(`DITP revenue grew ${Q1.ditpGrowth}% in Q1FY27 to ₹${n0(Q1.ditp)} cr. The device base (digital checkout points) rose ${Q1.dcpGrowth}% to ${Q1.dcp} lakh, and the share of devices that also generate flow and affordability revenue rose from 24% to 30% in a year. Flow, affordability and processing GTV grew ${Q1.flowGtvGrowth}% to ₹${n0(Q1.flowGtv)}k cr. The oil-marketing-company contracts are flow-based: ${G.omc} DITP contribution margin was 81.7% in Q1FY27, down from 84.4% a year earlier, because more merchants bought terminals outright (presentation p.17).`) },
    { h: 'Issuing & Acquiring Platform (IAP)' },
    { p: rs(`IAP revenue grew ${Q1.iapGrowth}% in Q1FY27 (India +${Q1.iapIndiaGrowth}%, international +${Q1.iapIntlGrowth}%). The fastest-growing part is distribution of prepaid cards for brands, wallets and expense platforms, which carries a much lower contribution than processing because the distribution cost of prepaid cards is passed to partners (+66% y/y in Q1). That mix shift is why group contribution margin fell from ${Q1.cmPctQ1FY26}% to ${Q1.cmPct}% in a year; management expects ~73-74% for the full year (29-Jul call). International revenue was ₹${n0(Q1.intlRev)} cr (${Q1.intlShare}% of the group), with new bank wins in the UAE and the Philippines.`) },
    { pair: [
      { type: 'column', title: 'Segment revenue by quarter', unit: '₹ crore', x: QS.map(q => q.q), series: [{ name: 'DITP', values: QS.map(q => q.ditp), fmt: 'num' }, { name: 'IAP', values: QS.map(q => q.iap), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation p.20' },
      { type: 'line', title: `IAP's share of revenue: ${Math.round(QS[0].iap / QS[0].revenue * 100)}% → ${Math.round(Q1.iap / Q1.revenue * 100)}% in a year`, unit: '% of revenue', x: QS.map(q => q.q), series: [{ name: 'IAP share', values: QS.map(q => Math.round(q.iap / q.revenue * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 investor presentation p.20; GAM calculation' },
    ] },
    { exhibit: { type: 'table', title: 'Our revenue build by segment (₹ crore)', head: ['Segment', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Growth FY27-29E'], wide: [0], rows: [
      ...LINES.map(k => [NM[k], n0(BL.base[k]), ...build.map(r => n0(r[k])), gr(k)]),
      { hl: true, cells: ['**Total revenue**', `**${n0(FY26.revenue)}**`, ...build.map(r => `**${n0(r.rev)}**`), '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'] },
    ], source: 'Q1FY27 investor presentation p.20 (FY26); GAM estimates (the model\'s revenue is checked against this build)' } },
    { p: rs(`**Why these numbers.** ${AJ.build._growthWhy}`) },
  ],
};

const QE = SQ.filter(q => q.cm != null);
const economics = {
  id: 'economics', nav: 'Unit economics', kicker: 'Unit economics', title: `Three profit lines: contribution ${FY26.cmPct}%, adjusted EBITDA ${n1(FY26.adjEbitda / FY26.revenue * 100)}%, reported EBITDA ${n1(f26.marginPct)}% of revenue (FY26)`,
  blocks: [
    { p: `Pine Labs reports a contribution margin (revenue less direct costs: connectivity, cost of devices sold, distribution cost of prepaid cards), then "adjusted EBITDA" after indirect costs (staff, cloud, legal, other) but before the ESOP charge and a few other items. Brokers value the stock on adjusted EBITDA. Screener's EBITDA, which our model and our multiple history use, is after the ESOP charge (₹${n0(FY26.esop)} cr in FY26, ₹${n0(Q1.esop)} cr in Q1FY27). Below EBITDA, depreciation on devices and software (₹${n0(A.dep[X.b])} cr in FY26) takes most of what is left.` },
    { exhibit: { type: 'table', title: 'From revenue to net profit (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Revenue', n0(f25.revenue), n0(f26.revenue), n0(sq('Q1FY26').revenue), n0(sq('Q1FY27').revenue)],
      ['Contribution margin', n0(f25.cm), n0(f26.cm), n0(sq('Q1FY26').cm), n0(sq('Q1FY27').cm)],
      ['Adjusted EBITDA (company)', n0(f25.adjEbitda), n0(f26.adjEbitda), n0(sq('Q1FY26').adjEbitda), n0(sq('Q1FY27').adjEbitda)],
      ['ESOP charge', n0(f25.esop), n0(f26.esop), n0(sq('Q1FY26').esop), n0(sq('Q1FY27').esop)],
      ['Reported EBITDA (Screener)', n0(f25.ebitda), n0(f26.ebitda), n0(sq('Q1FY26').ebitda), n0(sq('Q1FY27').ebitda)],
      ['Other income', n0(f25.otherIncome), n0(f26.otherIncome), n0(sq('Q1FY26').otherIncome), n0(sq('Q1FY27').otherIncome)],
      { hl: true, cells: ['**Net profit**', `**${n0(f25.pat)}**`, `**${n0(f26.pat)}**`, `**${n0(sq('Q1FY26').pat)}**`, `**${n0(sq('Q1FY27').pat)}**`] },
    ], source: 'Q1FY27 investor presentation pp.20-23 (contribution, adjusted EBITDA, ESOP); Screener.in (reported EBITDA, other income, net profit). Adjusted less ESOP differs from reported by impairment, FX, deal costs and write-backs.' } },
    { bullets: [
      `**Direct costs:** connectivity and operations ₹130 cr, cost of devices sold ₹176 cr and distribution cost of prepaid cards ₹364 cr in FY26 (presentation p.20). The last grew 66% y/y in Q1FY27.`,
      `**Indirect costs:** staff (excluding ESOP) ₹${n0(FY26.employeeCostExEsop)} cr (${Math.round(FY26.employeeCostExEsop / FY26.revenue * 100)}% of revenue) and data, cloud and tech ₹${n0(FY26.dataCloud)} cr in FY26; in Q1FY27 staff cost fell to ${Q1.employeePctNow}, while cloud and tech rose to ₹${Q1.dataCloud} cr from ₹${Q1.dataCloudQ1FY26} cr.`,
      `**Our path:** adjusted EBITDA margin ${adjM.map(n1).join('% / ')}% for FY27-29E (₹${adjE.map(n0).join(' / ')} cr); reported {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} after an ESOP charge of ₹${AJ.adjBridge.esop.join(' / ')} cr.`,
    ] },
  ],
};

const moatRows = [
  ['Enterprise integration', 'Terminals wired into large retailers\' billing and brands\' EMI and offer engines; OMC mandate for 90,000-1 lakh fuel-station terminals', 'Moderate-strong'],
  ['Affordability (EMI) network', 'About 90-95% of in-store credit-card EMI (Jefferies, Dec-2025): banks and brands fund the offers, Pine Labs runs them', 'Strong'],
  ['Gift cards (Qwikcilver)', '70-75% of closed-loop card issuance (Jefferies); 20 crore prepaid cards issued in Q1FY27', 'Strong'],
  ['Payment acceptance itself', 'UPI is 70%+ of its offline POS transactions and mostly free; Paytm and PhonePe give devices to small merchants', 'Weak'],
  ['Pricing power', `Contribution margin ${Q1.cmPctQ1FY26}% → ${Q1.cmPct}% in a year; MDR set by regulation and banks`, 'Weak-moderate'],
  ['Balance sheet', `₹${n0(X.BS.ownTreasury)} cr own net treasury after the IPO; no material debt`, 'Moderate'],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: strong in EMI and gift cards; none in the payment itself',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: moatRows.map(r => [r[0], r[1], `**${r[2]}**`]), source: 'Q1FY27 presentation and call; Jefferies initiation (Dec-2025, as reported); GAM Research' } },
    { p: rs(D.moat) },
    { h: 'What the bears say' },
    { bullets: D.critiques.map(rs) },
    { callout: '**Verdict:** a narrow moat in two valuable niches (in-store EMI and gift cards), sitting on a commodity payment rail. That supports steady 20%-type growth with large merchants and brands; it does not by itself guarantee the margin expansion the street assumes.' },
  ],
};

module.exports = { segments, economics, moat };
