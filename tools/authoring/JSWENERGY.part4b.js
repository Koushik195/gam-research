// JSW Energy report, part 4b: ownership, governance, our forecasts vs the street.
const X = require('./JSWENERGY.ctx');
const { C, D, F, AS, n0, n1, n2, ebSep, W } = X;
const OH = D.ownership, CT = OH.categories, GV = C.governance, DG = D.governance;

const ownership = base => ({ ...base, blocks: [
  { p: `${OH.history} ${OH.total} ${OH.named}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: `Shareholding (${OH.date})`, head: ['Holder', 'Stake'], wide: [0], rows: [
    ['Promoter group (Sajjan Jindal family and group companies)', CT.promoters.toFixed(2) + '%'], ['Foreign portfolio investors', CT.fii.toFixed(2) + '%'],
    ['Indian institutions (mutual funds, insurers)', CT.dii.toFixed(2) + '%'], ['Public, government and others', (CT.public + CT.government + CT.others).toFixed(2) + '%'],
    ['Shareholders (number)', n0(OH.shareholders)], ['Memo: promoter warrants (4.76 cr, ₹525)', 'Would take promoters to ~67.4% if converted'],
  ], source: 'BSE shareholding pattern (Jun-2026), Screener.in; AR FY26; QIP coverage' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family-controlled group company that puts its own money in; group links run both ways',
  blocks: [
    { p: `${GV.chair} leads the board; ${GV.ceo} runs the business. ${GV.board}. Statutory auditor: ${GV.auditor}, unmodified opinion for FY26. ${DG.relatedParties}` },
    { verdicts: [
      ['Capital allocation', 'Good', 'Distressed assets bought cheaply (Mahanadi, Utkal, Karcham Wangtoo); the promoters bought shares and warrants at ₹525 in Jan-2026, above the price at the time', 'Management\'s interests are aligned with minority shareholders'],
      ['Promises vs delivery', 'Mixed', 'Strategy targets reset twice since 2021 (Strategy 2.0 in 2023, 3.0 in 2025); leverage target moved from <4.5x by FY25 to ~5x by 2030', 'Discount the plan; value what is being built'],
      ['Related parties', 'Watch', `Sales to JSW Steel ₹744 cr in FY26 (₹298 cr in FY25); cross-holdings with JSW Steel; green hydrogen sold to JSW Steel at cost-plus`, 'Small relative to the business; terms set at regulated or cost-plus prices'],
      ['Disclosure', 'Good', 'Plant-level PLFs, entity-level EBITDA, a "cash returns" bridge and quarterly segment data', 'Better than most Indian generators'],
      ['Shareholder returns', 'Modest', '₹2 a share a year (~0.4% yield); all other cash reinvested', 'Returns depend on growth, not payout'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; corporate presentations; Q1FY27 call; GAM Research' },
    { callout: '**What would change our view:** a buy-out price for the lenders\' 26% of Mahanadi well above its book value (₹2,826 cr of minorities at Mar-26), more acquisitions paid for mostly with debt, or new contracts with group companies on terms that cannot be tested from outside.' },
  ],
};

const SB = [
  ['HDFC Securities (23-Jul)', '21,045 / 25,850', '11,111 / 14,789', '9.7 / 18.5'],
  ['Motilal Oswal (22-Jul)', '22,472 / 26,675', '12,043 / 15,602', '10.7 / 16.0'],
  ['PL Capital (22-Jul)', '–', '11,750 / 13,627', '9.1 / 9.9'],
];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr; EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} in FY27-29E`,
  blocks: [
    { p: `One capacity build drives revenue and EBITDA (generation × realisation by fuel, plus storage and manufacturing: see the growth chapter). Capex ₹${F.capex.map(n0).join(' / ')} cr; depreciation at ${AS.depRateOnGrossBlock}% of gross block; other income ₹${F.otherIncome.map(n0).join(' / ')} cr (built from its parts); finance cost ₹${F.interest.map(n0).join(' / ')} cr (~8.0% falling to ~7.5% on average gross borrowings, as more interest is capitalised on Salboni and pumped storage); tax 24% plus minorities of ₹350-400 cr; dividend ₹2 a share. Net debt (incl. the May-2026 QIP cash) reaches ~₹${n0(Math.round((-F.treasury[2] - 4000) / 1000) * 1000)} cr by FY29E (~${n1((-F.treasury[2] - 4000) / F.ebitda[2])}x EBITDA).` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Screener.in (FY23-FY26, reported; FY26 profit incl. ₹1,016 cr of deferred-tax credits); GAM estimates (FY27-29E, no one-offs)' } },
    { exhibit: { type: 'table', title: 'GAM vs the street, FY27E / FY28E', head: ['Source', 'Revenue (₹ cr)', 'EBITDA (₹ cr)', 'EPS (₹)'], rows: [
      ...SB,
      { hl: true, cells: ['**GAM Research**', `**${n0(F.sales[0])} / ${n0(F.sales[1])}**`, `**${n0(F.ebitda[0])} / ${n0(F.ebitda[1])}**`, `**${n2(F.eps[0])} / ${n2(F.eps[1])}**`] },
    ], source: 'Broker notes of 22-23 Jul-2026 (HDFC Securities, Motilal Oswal, PL Capital). Brokers\' EBITDA is on their own definitions (HDFC and MOFSL before other income).' } },
    { callout: `**Where we differ:** our EBITDA is in line with HDFC Securities and PL for FY27E and between PL and HDFC Securities for FY28E (MOFSL assumes ~4 GW of renewables in FY28; we assume ${n1(W.addMw[1] / 1000)} GW). The gap is below EBITDA: our FY27E EPS (₹${n2(F.eps[0])}) is ~35-45% below the street's ₹9-11 because we charge more interest (₹${n0(F.interest[0])} cr vs MOFSL's ₹6,388 cr net), carry minorities of ₹350 cr and forecast other income without FY26's write-backs. On FY28E we are in line with PL (₹9.9) and well below HDFC (₹18.5) and MOFSL (₹16.0), whose EPS rises 50-90% on EBITDA growth of ~30%. Sep-28E EBITDA of ₹${n0(ebSep)} cr is what we value.` },
  ],
};

module.exports = { ownership, governance, forecasts };
