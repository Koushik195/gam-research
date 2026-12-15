// Adani Green report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// operations, growth, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, risks,
// glossary, statement notes). Shared inputs in ADANIGREEN.ctx.js; forecast and valuation figures are live tokens
// ({{...}}) that follow assumptions.json.
const X = require('./ADANIGREEN.ctx');
const { F, V, SA, C, bld, n0, n1, n2, price, mv, OWN, OWNW, MULT, SENS, sectorMv, rating, medTp, fwdEvNow, fwdEvSep, SP, evRows, ST, shares, ebSep, A } = X;
const P2 = require('./ADANIGREEN.part2'), P3 = require('./ADANIGREEN.part3'), P4 = require('./ADANIGREEN.part4'), P5 = require('./ADANIGREEN.part5'), P5b = require('./ADANIGREEN.part5b'), P6 = require('./ADANIGREEN.part6');
const ps = re => SP.find(p => re.test(p.name))?.perShare || 0;
const yr = f => SA.find(a => a.fy === f), CH = C.business.capacityHistory, hb = SENS[1], ltm = SENS[3];
const nd = F.treasury.map(t => Math.round(-t)), ndA = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => { const i = A.labels.indexOf(f); return A.borrowings[i] - A.cash[i] - A.investments[i]; });

const cover = {
  headline: `The best builder in Indian renewables; on our house rule {{dcf.tp|inr}}, but the answer depends on which history you believe: ${rating}`,
  lead: `Adani Green runs 20.1 GW of solar, wind and hybrid plants, India's largest fleet, and adds ~5 GW a year, mostly under 25-year contracts. EBITDA should roughly double by FY29E. But almost every rupee is reinvested, net debt is ~9x FY26 EBITDA and still rising, and new merchant and storage capacity is now sold to a group company at undisclosed tariffs. At ₹${n0(price)} the stock trades at ${n1(fwdEvSep)}x our Sep-28E EBITDA. Our house rule takes its own forward median since 2021 (${n1(OWN.med)}x, set partly in the 2021-22 boom before the short-seller report) less the sector's ${Math.abs(sectorMv).toFixed(2)}% de-rating: ${MULT.base}x gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), above every broker (median ₹${n0(medTp)}). On the stock's post-2023 history the value is ₹${n0(ltm.tp)}-${n0(hb.tp)}. We publish on the rule and flag it.`,
  arguments: [
    { h: 'A proven builder with a long runway', p: `Capacity went from 3.5 GW (FY21) to 19.3 GW (FY26), with a record 5.1 GW in FY26 and 5 GW guided for FY27; Khavda alone has room for 30 GW, and storage (3.5 GWh today, 10+ GWh by Mar-27) is a second engine. We model 5.0 / 5.0 / 5.5 GW of additions and EBITDA of ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr in FY27-29E, close to the street.` },
    { h: 'Each unit earns less, and the group sets some prices', p: `EBITDA per kWh fell from ₹${n2(yr('FY24').ebitdaPerKwh)} (FY24) to ₹${n2(yr('FY26').ebitdaPerKwh)} (FY26) as cheaper Khavda contracts, infirm merchant power (~₹2.5) and curtailment grew. From FY27 new merchant, C&I and storage capacity is contracted to AESL, a group company, at tariffs AGEL has not disclosed; Bernstein cut FY27E EBITDA ~10% for it.` },
    { h: 'Thin equity earnings under a heavy balance sheet', p: `Interest and depreciation took ${Math.round((A.interest[A.labels.indexOf('FY26')] + A.dep[A.labels.indexOf('FY26')]) / A.ebitda[A.labels.indexOf('FY26')] * 100)}% of FY26 EBITDA; profit to owners was ₹1,652 cr. Net debt (Screener basis) was ₹${n0(ndA[4])} cr at Mar-26 and reaches ~₹${n0(Math.round(nd[2] / 1000) * 1000)} cr by FY29E in our model. The US case that shut the dollar bond market in Nov-2024 was largely resolved in 2026.` },
    { h: 'Valuation: the window decides the rating', p: `${MULT.base}x Sep-28E EBITDA (own forward median ${n1(OWN.med)}x since Apr-2021 × the power peers' ${Math.abs(sectorMv).toFixed(2)}% de-rating) gives {{dcf.tp|inr}}: ${rating}. Since Feb-2023 the median is ${n1(OWNW.hb.med)}x (₹${n0(hb.tp)}, BUY); over the last 12 months ${n1(OWNW.ltm.med)}x (₹${n0(ltm.tp)}, SELL). Street 18-20x gives ₹${n0(X.STREETX[0].tp)}-${n0(X.STREETX[1].tp)}. P/E at the peers' median gives ₹${n0(mv('pe').value)}; the DCF at a 10% WACC is negative. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (minorities, hedging costs, disputed tariff)', v: 'AMBER' },
    { k: 'Governance (related-party contracts; US case mostly resolved)', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Balance sheet (net debt ~9x EBITDA, rising)', v: 'RED' },
    { k: 'Valuation (rating depends on the window)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): additions against the 5 GW FY27 plan, CUF after the windy quarter, and the first AESL contract revenue.',
    'Khavda evacuation: 7 GW of new transmission by end-CY2026, which management says ends curtailment (5-7% of EBITDA).',
    'Storage: 10+ GWh of batteries by Mar-2027 and the tariffs AESL pays for them.',
    'US matters: court approval of the SEC consent judgments; the EDNY ruling on the remaining criminal defendants.',
    'TotalEnergies: further sales from its ~17% stake (it was reported in Nov-2025 to be considering up to 6%).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const capY = ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Operating capacity: 2 GW (FY19) → 19.3 GW (FY26) → 34.8 GW (FY29E)', unit: 'MW, year end', x: [...capY, ...F.years], series: [{ name: 'MW', values: [...capY.map(f => CH[f]), ...bld.map(r => r.end)], fmt: 'num' }], labels: 'all', source: 'AR FY24; company presentations; GAM estimates' },
      { type: 'column', title: 'EBITDA per kWh sold: ₹3.31 (FY24) → ₹2.89 (FY26)', unit: '₹ per kWh (company power EBITDA ÷ MU)', x: ['FY24', 'FY25', 'FY26', 'Q1FY27', ...F.years], series: [{ name: '₹/kWh', values: [...['FY24', 'FY25', 'FY26'].map(f => yr(f).ebitdaPerKwh), X.Q1.ebitdaPerKwh, ...bld.map(r => Math.round(r.epk * 1000) / 1000)], fmt: 'n2' }], labels: 'all', source: 'Company presentations; GAM estimates (renewables only)' },
    ] },
    { pair: [
      { type: 'column', title: 'Operating EBITDA: ₹10,785 cr (FY26) → ₹24,100 cr (FY29E)', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Net debt keeps pace: ~₹2 lakh cr by FY29E', unit: 'Net debt (₹ crore, Screener basis)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Net debt', values: [...ndA, ...nd], fmt: 'num' }], labels: 'all', source: 'Screener.in (borrowings less cash and investments); GAM model' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since 2021, ${n1(OWNW.hb.med)}x since Feb-2023`, unit: 'EV ÷ next year\'s operating EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Median since 2021 ${n1(OWN.med)}x; our ${MULT.base}x`, color: '#b4232a' }, { v: OWNW.hb.med, text: `Since Feb-2023 ${n1(OWNW.hb.med)}x`, color: '#6b7280' }], source: 'Screener.in prices and balance sheets; GAM FY27-28E. EV incl. perpetuals, minorities and warrants.' },
      { type: 'column', title: 'Capex: ₹15,773 cr (FY24) → ₹48,000 cr (FY29E)', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; company guidance (FY27 ~₹42,000 cr); GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['Operations (EV)', 'Net debt (Sep-27E)', 'Minorities', 'Perpetual securities'], series: [{ name: '₹/share', values: [/^Renewable/, /net debt/, /minorities/, /perpetual/].map(re => Math.round(ps(re) * 10) / 10), fmt: 'n1' }], labels: 'all', source: `GAM Research. Sep-28E EBITDA ₹${n0(ebSep)} cr × ${MULT.base}x; ${n1(shares)} cr shares.` },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM post-break window', 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), Math.round(hb.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press coverage as cited in the Street chapter (latest note per broker to 30-Sep-2026); GAM' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5b.blocks] };

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P3.operations, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
