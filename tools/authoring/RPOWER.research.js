// Reliance Power report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, plant economics, pipeline, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, risks, glossary, statement notes). Shared inputs in RPOWER.ctx.js; forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json.
const X = require('./RPOWER.ctx');
const { F, V, SA, QS, bld, n0, n1, n2, price, mv, OWN, MULT, FAC, rating, fwdEvNow, SP, evAll, shares, ebSep, ndSep, UNDER, underRating, impliedX, px, ndF } = X;
const P2 = require('./RPOWER.part2'), P3 = require('./RPOWER.part3'), P4 = require('./RPOWER.part4'), P5 = require('./RPOWER.part5'), P6 = require('./RPOWER.part6');
const ps = re => SP.find(p => re.test(p.name))?.perShare || 0;
const fall = (1 - price / px.hi) * 100;

const cover = {
  headline: 'One great coal plant, a heavy legal cloud: the rule says BUY; we would underwrite about ₹29',
  lead: `Reliance Power owns Sasan, one of India's cheapest coal plants (3,960 MW on its own pit-head mine, ~87% PLF), plus Rosa (1,200 MW) and small solar assets. They earn a steady ~₹2,300-2,400 cr of EBITDA a year. Around them sit ₹${n0(X.netDebt26)} cr of net debt, two defaulted subsidiaries, a qualified audit opinion with a going-concern warning, an insolvency application by US Exim over a parent guarantee, and ED, SEBI and CBI proceedings that name the company. The stock fell ${n0(fall)}% from its 52-week high to ₹${n2(price)}, or ${n1(impliedX)}x Sep-28E EBITDA. Our rule (own forward EV/EBITDA median since Apr-2021, ${n1(OWN.med)}x, × the power sector's ${n2(Math.abs(FAC.ev))}% de-rating → ${MULT.base}x) gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): **BUY on the rule**. That median comes from years of far higher, partly distressed debt; on the last twelve months' multiple (${UNDER.mult}x) the value is ₹${n0(UNDER.tp)}, which is what we would underwrite. P/B (₹${n0(mv('pb').value)}) and the DCF (₹${n0(mv('dcf').value)}) sit near the price.`,
  arguments: [
    { h: 'Sasan is the business, and it is a good one', p: `Sasan generated 30,092 MU in FY26 at ~87% PLF, against an all-India thermal average near 60%, on coal from its own mines (17.18 MT in FY26). Its 2007 bid tariff makes it one of the first plants any discom calls on. Rosa adds ~7,000 MU on a 25-year PPA. Together: revenue ~₹7,600 cr and EBITDA ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr in FY27-29E on our numbers, with no growth until new projects are funded.` },
    { h: 'Earnings are thin; the debt is the equity story', p: `Finance cost (₹1,666 cr in FY26) eats most of EBITDA after depreciation, and tax is paid by the profitable plants while losses at the CSP plant and Samalkot cannot be offset. We forecast EPS of ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])}. Net debt falls from ₹${n0(X.netDebt26)} cr to ~₹${n0(ndF[2])} cr by FY29E as Sasan and Rosa amortise: each ₹1,000 cr repaid is ~₹${n1(1000 / shares)} a share. Equity holders get what the plants earn after lenders.` },
    { h: 'Governance is the risk you are paid for, and it is RED', p: 'FY26 accounts carry a qualified consolidated audit opinion and a material uncertainty on going concern. US Exim has invoked the parent\'s guarantee on Samalkot\'s US$185 mn loan and filed under the IBC (Apr-2026; not admitted; disputed). The ED has filed a prosecution complaint over the fake SECI bank guarantee and arrested the then CFO (Oct-2025, as reported); SEBI ordered a forensic audit (Jan-2026); the CBI named the company in a supplementary chargesheet in the RCFL case (7-Sep-2026). All are allegations or open proceedings; none had stopped Sasan or Rosa by 30-Sep-2026.' },
    { h: 'Valuation: the rule and what we would pay', p: `Rule as written: ${MULT.base}x Sep-28E EBITDA ₹${n0(ebSep)} cr less net debt ₹${n0(ndSep)} cr = {{dcf.tp|inr}} (bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}). The ${n1(OWN.med)}x median was earned when net debt was 7-15x EBITDA and part of it was later settled below face, so we flag the regime break (1-Dec decision): since Apr-2024 the rule gives ₹${n0(X.SENS[3].tp)}, over the last twelve months ₹${n0(UNDER.tp)} (${underRating}). We would underwrite ₹${n0(UNDER.tp)} and no more; below that the DCF (₹${n0(mv('dcf').value)}) and P/B (₹${n0(mv('pb').value)}) say there is little margin of safety if the Samalkot guarantee (~₹4.4 a share) has to be paid.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (qualified consolidated opinion; going-concern uncertainty)', v: 'RED' },
    { k: 'Governance (ED, SEBI, CBI proceedings; promoter-company receivables)', v: 'RED' },
    { k: 'Predictability (fixed PPAs, but exceptional items every year)', v: 'AMBER' },
    { k: 'Earnings momentum (EBITDA flat; Q1FY27 margin 28.7%)', v: 'AMBER' },
    { k: 'Competitive position (Sasan low-cost; no edge in new tenders)', v: 'AMBER' },
    { k: 'Valuation (rule vs cross-checks disagree)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): Sasan and Rosa generation, fuel costs, and any update on the Samalkot arbitration and the US Exim IBC application.',
    'Samalkot: completion of the equipment sale to AM Green Energies B.V., which management expects to clear the US Exim debt; or admission of the IBC application against the parent.',
    'Funding of the SECI 930 MW solar + 465 MW BESS project and the SJVN awards: the terms of any equity raise under the ₹6,000 cr authority (dilution) or project debt.',
    'Enforcement: ED attachment appeal, the Delhi High Court petitions to quash the ED complaint, SEBI\'s forensic audit and show-cause notices, the CBI RCFL chargesheet.',
    'CSP plant (RSTEPL): resolution with ADB, FMO and other lenders; the Supreme Court appeal on APTEL\'s 2022 compensation order.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QQ = QS;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ~₹7,500-7,900 cr for six years; no growth until new plants', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates' },
      { type: 'column', title: 'Quarterly EBITDA: steady ₹560-620 cr since Q4FY25', unit: 'EBITDA before other income (₹ crore)', x: QQ.map(q => q.q), series: [{ name: 'EBITDA', values: QQ.map(q => q.ebitdaScr), fmt: 'num' }], labels: 'all', source: 'Screener.in quarterly results (Q1-Q2FY25 include VIPL to 17-Sep-2024)' },
    ] },
    { pair: [
      { type: 'column', title: `Net debt: ₹${n0(ndF[0])} cr at Mar-27E, falling ~₹900 cr a year`, unit: 'Net debt (₹ crore)', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Net debt', values: [...['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => Math.round(X.A.borrowings[X.ia(f)] - X.A.cash[X.ia(f)] - X.A.investments[X.ia(f)])), ...ndF], fmt: 'num' }], labels: 'all', source: 'Screener.in (borrowings less cash and investments); GAM model' },
      { type: 'column', title: 'EPS: losses or one-offs every year to FY26; ₹0.3-0.7 ahead', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n2' }], labels: 'all', source: 'Screener.in; AR FY26; GAM estimates. FY25 = VIPL gain; FY26 = CSP impairment.' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: median ${n1(OWN.med)}x since Apr-2021; ${n1(fwdEvNow)}x now`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evAll.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evAll.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (FY24 trough out)` }, { v: MULT.base, text: `Rule ${MULT.base}x`, color: '#b4232a' }, { v: UNDER.mult, text: `Last 12 months ${UNDER.mult}x`, color: '#7a6a8e' }], source: 'Screener.in prices and balance sheets; AR FY26 share history; GAM FY27-28E. Spike in 2022-23 = FY24 trough year (excluded).' },
      { type: 'line', title: `Share price: −${n0(fall)}% from the Oct-2025 high as enforcement actions mounted`, unit: '₹ per share (weekly close)', x: X.S.charts.price.Price.filter(([d]) => d >= '2023-04-01' && d <= '2026-09-30').map(x => x[0]), series: [{ name: 'Price', values: X.S.charts.price.Price.filter(([d]) => d >= '2023-04-01' && d <= '2026-09-30').map(x => x[1]), fmt: 'inr', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, source: 'Screener.in / NSE close' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up the rule-based ₹${n0(V.tp)} (₹ per share)`, unit: '₹ per share', x: ['Power plants at ' + MULT.base + 'x', 'Net debt (Sep-27E)'], series: [{ name: '₹/share', values: [/^Power/, /net debt/i].map(re => Math.round(ps(re) * 10) / 10), fmt: 'n1' }], labels: 'all', source: `GAM Research. Sep-28E EBITDA ₹${n0(ebSep)} cr × ${MULT.base}x; ${n1(shares)} cr shares.` },
      { type: 'hbar', title: 'Rule, the value we would underwrite, and the cross-checks', unit: `₹ per share; CMP ₹${n2(price)}`, x: ['Rule (target)', 'Since Apr-2024', 'Last 12 months (underwrite)', 'P/B cross-check', 'DCF cross-check'], series: [{ name: 'Value', values: [V.tp, Math.round(X.SENS[3].tp), Math.round(UNDER.tp), Math.round(mv('pb').value), Math.round(mv('dcf').value)], fmt: 'inr' }], labels: 'all', highlight: 'Last 12 months (underwrite)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.operations, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
