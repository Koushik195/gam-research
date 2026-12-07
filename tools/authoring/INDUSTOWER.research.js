// Indus Towers report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, tower economics, the Vodafone Idea chapter, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in INDUSTOWER.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./INDUSTOWER.ctx');
const { F, V, SA, QS, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, Q1, shares, ebSep, tSep, pc1, D, C } = X;
const P2 = require('./INDUSTOWER.part2'), P3 = require('./INDUSTOWER.part3'), P4 = require('./INDUSTOWER.part4'), P5 = require('./INDUSTOWER.part5'), P6 = require('./INDUSTOWER.part6');
const yrs = SA.map(a => a.fy);
const CONS = D.street.consensus;

const cover = {
  headline: `A dependable tower landlord whose growth now costs capex; fairly priced: ${rating}`,
  lead: `Indus owns ${n0(Q1.towers)} macro towers with ${n0(Q1.colos)} tenancies (Jun-2026) and rents them mainly to Airtel, its 51% owner (60% of revenue), and Vodafone Idea. Strip out Vi's provisions and write-backs and EBITDA grew from ₹${n0(SA[0].ebitdaAdj)} cr (FY22) to ₹${n0(SA[4].ebitdaAdj)} cr (FY26); we forecast ₹${F.ebitda.map(n0).join(' / ')} cr for FY27-29E, but EPS only ₹${F.eps.map(n1).join(' / ')} because growth now comes from new single-tenant towers and battery replacement. The street values Indus on EV/EBITDA; its own forward median since Apr-2021 is ${n1(OWN.med)}x (EV incl. leases), and telecom peers trade ${pc1(sectorMv)} against their five-year medians, so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr, less ₹${n0(-tSep)} cr of net debt incl. leases: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street median is ₹${n0(medTp)} (consensus mean ₹${n0(CONS.meanTp)}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The annuity is real', p: `Long contracts, 99.95% uptime and an owner that routes its rollout through Indus: co-locations grew ${n1((Q1.colos / 411212 - 1) * 100)}% in the year to Jun-2026 and the order book is firm for 3-4 quarters. EBITDA margin ~54% before one-offs; net cash ₹4,932 cr before leases (Mar-26).` },
    { h: 'But growth is tower-led and capex-heavy', p: `Towers +43% since FY22, co-locations +27%: the sharing factor fell from 1.81 to 1.62 and revenue per tenant is flat at ~₹41,000 a month. Maintenance capex has nearly tripled (₹799 cr FY22, ₹2,182 cr FY26) and depreciation rises ~10% a year, so EPS barely grows (₹${n1(SA[4].epsAdj)} FY26 before the write-back, ₹${n1(F.eps[2])} FY29E).` },
    { h: 'Vi is better, not cured; Jio and renewals are the next test', p: 'Vi has AGR relief (dues cut 27% to ₹64,046 cr, repayable to FY41) and an SBI-led ~$3.5bn debt package agreed in Sep-2026 but not yet drawn; it still lost ₹3,754 cr in Q1FY27. Jio\'s contract was not yet renewed and contracts from 2016-17 renew in late 2026-early 2027 (Jefferies).' },
    { h: 'Valuation: fair, not cheap', p: `At ₹${n0(price)} Indus trades at ${n1(fwdEvNow)}x FY28E EBITDA (incl. leases) and ${n1(fwdPe)}x FY28E EPS. ${MULT.base}x Sep-28E gives {{dcf.tp|inr}}; P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. The dividend (₹14, ~3.8% yield) supports the price; it does not make the stock cheap.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (Vi provisions and write-backs; Ind AS 116)', v: 'AMBER' },
    { k: 'Governance (owner is the biggest customer)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation (multiple vs own history and peers)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): tower and co-location additions after the April supply disruption; energy margins.',
    'Vodafone Idea: drawdown of the SBI-led debt package and the pace of its rollout on Indus towers.',
    'Jio contract renewal and the 2016-17 renewal cycle (late 2026 to early 2027): exits and discounts.',
    'Africa: first rollouts with Airtel Africa as anchor tenant; rate cards and capex disclosure.',
    'Airtel: further purchases under its Nov-2025 approval to buy up to 5% more.',
    'A new CFO after Vikas Poddar\'s exit (announced 28-Jul-2026).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Towers +43% since FY22; tenancies +27%', unit: 'Macro towers and co-locations (thousand)', x: [...yrs, 'Q1FY27'], series: [{ name: 'Towers', values: [...SA.map(a => a.towers), Q1.towers].map(v => Math.round(v / 100) / 10), fmt: 'n1' }, { name: 'Co-locations', values: [...SA.map(a => a.colos), Q1.colos].map(v => Math.round(v / 100) / 10), fmt: 'n1' }], labels: 'none', source: 'AR FY26 five-year snapshot; Q1FY27 media release' },
      { type: 'line', title: 'Sharing factor: 1.81 → 1.62; each tower now carries fewer tenants', unit: 'Co-locations per tower (closing)', x: [...yrs, 'Q1FY27'], series: [{ name: 'Sharing factor', values: [...SA.map(a => a.closingSF), 1.62], fmt: 'n2' }], labels: 'all', min: 1.4, max: 1.9, source: 'AR FY26; Q1FY27 media release' },
    ] },
    { pair: [
      { type: 'column', title: 'Vodafone Idea provisions (+) and write-backs (−) moved EBITDA by ±₹5,000 cr', unit: '₹ crore (allowances for doubtful receivables, net)', x: yrs, series: [{ name: 'Provision / write-back', values: SA.map(a => a.allowance), fmt: 'num' }], labels: 'all', source: 'Cash-flow statements, AR FY22, FY24, FY26' },
      { type: 'column', title: 'EBITDA before them: ₹14,500-15,600 cr for four years, then ₹17,600 cr', unit: 'EBITDA before Vi provisions/write-backs (₹ crore)', x: [...yrs, ...F.years], series: [{ name: 'EBITDA', values: [...SA.map(a => a.ebitdaAdj), ...F.ebitda].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in, company; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV incl. leases ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; EBITDA before Vi provisions/write-backs; GAM estimates for FY27-28E' },
      { type: 'hbar', title: `Telecom peers' EV/EBITDA vs five-year medians: median ${pc1(sectorMv)}`, unit: '% vs own five-year median (trailing EV/EBITDA, 30-Sep-2026)', x: X.SET.map(X.shortName), series: [{ name: 'Move', values: X.SET.map(s => Math.round(X.evMove[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM (Indus itself and Vodafone Idea excluded)' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹4,400-4,600 cr once the write-backs end', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'Reported', values: QS.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); Q1-Q4FY25 include write-backs of ₹746 / 1,077 / 3,024 / 230 cr' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.economics, P3.vi, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
