// Adani Power report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// demand test, operations, growth pipeline, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, risks, glossary, statement notes). Shared inputs in ADANIPOWER.ctx.js; forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json.
const X = require('./ADANIPOWER.ctx');
const { F, V, SA, QS, Q1, bld, n0, n1, n2, price, mv, OWN, MULT, sectorMv, rating, medTp, fwdEvNow, SP, evRows21, ST, shares, FROM, ebSep, A26 } = X;
const P2 = require('./ADANIPOWER.part2'), P3 = require('./ADANIPOWER.part3'), P4 = require('./ADANIPOWER.part4'), P5 = require('./ADANIPOWER.part5'), P6 = require('./ADANIPOWER.part6');
const ps = re => SP.find(p => re.test(p.name))?.perShare || 0;
const fy = ['FY23', 'FY24', 'FY25', 'FY26'], yr = f => SA.find(a => a.fy === f);
const nd = F.treasury.map(t => Math.round(-t));

const cover = {
  headline: 'India\'s thermal champion, priced for a pipeline it has yet to build: SELL',
  lead: `Adani Power runs 18.3 GW of coal plants, India's largest private fleet, and has 23.7 GW more under development, over half already tied to 25-year contracts. The growth is real. But today's continuing EBITDA has been flat at ~₹21,300-21,600 cr for two years once regulatory one-offs are removed, the build-out needs over ₹2 lakh cr in seven years, and net debt is turning up. At ₹${n0(price)} the stock trades at ${n1(fwdEvNow)}x our FY28E EBITDA, above its own ${n1(OWN.med)}x median since earnings turned in FY24, while listed power peers have de-rated ${n1(Math.abs(sectorMv))}% over the same period. ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}} ({{dcf.upside|chg}}); the street (median ₹${n0(medTp)}, all eleven positive) pays 16-18x for growth still to be built.`,
  arguments: [
    { h: 'The pipeline is real, and it is full-price growth', p: `States awarded 19.3 GW of thermal contracts in two years and Adani Power won 12.6 GW of them, at capacity charges of ₹3.6-4.3/kWh against ~₹1.3 on today's fleet. All 24 GW of boilers and turbines are ordered. But new units cost ~₹10 cr/MW (the acquired plants cost ₹3.5 cr/MW) and capex runs at ₹25,000-35,000 cr+ a year. We model 1,320 MW in FY27, 1,600 MW in FY28 and part of the 4,000 MW guided for FY29: EBITDA ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr, ~13% below the street in FY29E.` },
    { h: 'Strip out one-offs and today\'s earnings are flat', p: `Over FY20-FY26 profit included ₹30,500 cr of prior-period regulatory income (₹9,322 cr in FY24 alone). Continuing EBITDA was ₹21,575 cr in FY25 and ₹21,285 cr in FY26 as merchant prices fell. Q1FY27 was strong (continuing EBITDA +22%, PLF 78%, merchant ₹7.04/kWh) but helped by a peak-demand quarter and the Middle East supply shock. Operating EBITDA per kWh: ₹${n2(yr('FY25').ebitdaPerKwh)} (FY25), ₹${n2(A26.ebitdaPerKwh)} (FY26), ₹${n2(Q1.ebitdaPerKwh)} (Q1FY27).` },
    { h: 'The balance sheet turns from deleveraging to borrowing', p: `Net debt fell from ₹50,600 cr (FY21) to ₹26,545 cr (FY24) on regulatory collections; it was ₹47,643 cr at Jun-2026 and we see ~₹${n0(Math.round(nd[2] / 1000) * 1000)} cr by FY29E (~3x EBITDA, management's ceiling) with free cash flow of minus ₹15,000-17,000 cr a year. A QIP is authorised; promoters sit at 74.96%, the 75% ceiling. Bangladesh owed ~US$400 mn at end-June.` },
    { h: 'Valuation: the market already pays for the next decade', p: `${MULT.base}x Sep-28E EBITDA (own forward median ${n1(OWN.med)}x since Apr-2024, × the ten power peers' ${n1(Math.abs(sectorMv))}% de-rating over the same window) less net debt gives {{dcf.tp|inr}}. Every window we test gives 12.5x. The P/E cross-check gives ₹${n0(mv('pe').value)}; the DCF ₹${n0(mv('dcf').value)}. The street's 16-18x is worth ₹236-265: it assumes the pipeline is delivered on time and on budget. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (regulatory one-offs, perpetuals)', v: 'AMBER' },
    { k: 'Governance (US case, SEBI MPS notices, related parties)', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Balance sheet (leverage rising)', v: 'AMBER' },
    { k: 'Valuation (vs own history)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether PLF and merchant prices hold after the peak quarter; how much prior-period income recurs.',
    'Korba Phase-II first unit (guided by Dec-2026) and Mahan Phase-II unit 1 (Q1FY28): the first test of on-time delivery for the 23.7 GW plan.',
    'New state contracts: bids under way in Uttar Pradesh (4,000 MW), Gujarat (4,000 MW), West Bengal (~3,800 MW) and Uttarakhand (1,320 MW).',
    'Funding: use of the QIP authority, bond issues, and the cost of debt as borrowing rises.',
    'Group matters: the US SEC/DOJ case (motion to dismiss pending in the EDNY) and SEBI\'s pending minimum-public-shareholding notices; Bangladesh collections.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QQ = QS.filter(q => q.contEbitda);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Operating EBITDA per kWh: ₹2.21 in FY24, ₹1.97 in FY26, ₹2.29 in Q1FY27', unit: 'Continuing operating EBITDA per unit sold (₹/kWh)', x: [...fy, 'Q1FY27', ...F.years], series: [{ name: '₹/kWh', values: [...fy.map(f => yr(f).ebitdaPerKwh), Q1.ebitdaPerKwh, ...bld.map(r => r.epk)], fmt: 'n2' }], labels: 'all', source: 'Company presentations (continuing EBITDA less continuing other income ÷ units sold); GAM estimates' },
      { type: 'column', title: 'Power sold: 53 BU (FY23) → 99 BU (FY26) → 136 BU (FY29E)', unit: 'Units sold (MU)', x: [...fy, ...F.years], series: [{ name: 'MU', values: [...fy.map(f => yr(f).salesMu), ...bld.map(r => r.mu)], fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly continuing EBITDA: flat for a year, then +22% in Q1FY27', unit: 'Continuing EBITDA incl. other income (₹ crore)', x: QQ.map(q => q.q), series: [{ name: 'EBITDA', values: QQ.map(q => q.contEbitda), fmt: 'num' }], labels: 'all', source: 'Company presentations (Q2FY26 and Q4FY26 derived from 9M and full-year totals)' },
      { type: 'column', title: 'Net debt: back above ₹45,000 cr and rising with capex', unit: 'Net debt (₹ crore)', x: ['FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Net debt', values: [39400, 26545, 31024, 45022, ...nd], fmt: 'num' }], labels: 'all', source: 'Company basis to FY26; GAM model (Screener basis: borrowings less cash and investments) for FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2024; our ${MULT.base}x`, unit: 'EV ÷ next year\'s continuing operating EBITDA (x)', x: evRows21.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows21.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median from Apr-2024 ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our ${MULT.base}x`, color: '#b4232a' }], source: 'Screener.in prices and balance sheets; company continuing EBITDA; GAM FY27-28E. Window for the target starts 1-Apr-2024.' },
      { type: 'column', title: 'Capex: ₹2,600 cr (FY24) to ₹36,000 cr (FY29E)', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; company guidance; GAM estimates (FY27E incl. ₹4,194 cr for the JAL power assets)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['Power operations', 'Net debt (Sep-27E)', 'JPVL stake', 'Minorities'], series: [{ name: '₹/share', values: [/^Power/, /net debt/, /JPVL/, /minorities/].map(re => Math.round(ps(re) * 10) / 10), fmt: 'n1' }], labels: 'all', source: `GAM Research. Sep-28E EBITDA ₹${n0(ebSep)} cr × ${MULT.base}x; ${n1(shares)} cr shares.` },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press coverage as cited in the Street chapter (latest note per broker to 30-Sep-2026)' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.operations, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
