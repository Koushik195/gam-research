// Ashok Leyland (ASHOKLEY) report, part B: cover, the story in charts, and the merger of part2-6 (business, history,
// industry, tailwind test, competition, business lines, subsidiaries & HLF, moat, Q1FY27, earnings quality, ownership,
// governance, forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in ASHOKLEY.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./ASHOKLEY.ctx');
const { F, V, C, SQ, n0, n1, price, mvv, EVS, MULT, secEv, rating, postQ1, medTp, HLF_VAL, shares, medStreetMult } = X;
const P2 = require('./ASHOKLEY.part2'), P3 = require('./ASHOKLEY.part3'), P4 = require('./ASHOKLEY.part4'), P5 = require('./ASHOKLEY.part5'), P6 = require('./ASHOKLEY.part6');

const cover = {
  headline: 'India\'s bus leader and No. 2 truck maker after a record year: good business, fair price',
  lead: `Ashok Leyland is the Hinduja group's commercial-vehicle maker: ~30% of India's medium and heavy trucks, 34% of buses, 13% of light CVs, plus spares, engines, defence and exports. FY26 was its best year (220,437 vehicles, revenue ₹44,007 cr, EBITDA margin 13.0%); Q1FY27 revenue rose 10% but commodities cut the margin to 10.1%. It also owns 61% of Hinduja Leyland Finance (HLF), which is listing through a merger with NDL Ventures. The street values it as a **sum of the parts: the standalone business on 12-15x FY28E EV/EBITDA (or 18-23x P/E), plus HLF and net cash**. Our EPS (₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E) is in line with the street. The house rule gives **${MULT.base}x Sep-28E EBITDA**, and the SOTP gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: P/E ₹${n0(mvv('pe').value)}, DCF ₹${n0(mvv('dcf').value)}. Bull case {{scen.bull.tp|inr}}; bear case {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A better company than in the last cycle', p: 'EBITDA margin went from 3.5% (FY21) to 13.0% (FY26); non-truck businesses (LCVs, spares ~₹3.8K cr, power solutions ~₹1.4K cr, defence, exports ~₹3.2K cr) are a much bigger share; management says the monthly truck break-even fell from 6,000-7,000 to 1,000-1,500 units; standalone net cash and a ~55% payout.' },
    { h: 'But it is still a cyclical in its fourth good year', p: 'Volumes halved from FY19 to FY21. April-August 2026 volumes rose 20%, helped by the GST cut; from October the base is high and management is cautious. Commodities took 100bp of margin in Q1FY27 and Q2 is expected to be the worst quarter. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, not the mid-teens aspiration.' },
    { h: 'HLF is worth ~₹14 a share; Switch and the pledge are the watch points', p: `The NDL Ventures price values AL's HLF stake at ₹${n0(X.HLF_MV)} cr (~${n1(X.HLF_PB)}x HLF's book); after a 20% discount ₹${n0(HLF_VAL / shares)} a share, in the street's ₹10-17 range. Against that: ₹3,000 cr sunk into Optare/Switch, ₹633 cr of Switch UK debt AL still guarantees, and ~40% of the promoter's stake pledged (a USD1.45 bn margin loan in March 2026).` },
    { h: 'Valuation: fair on the stock\'s own history, rich on the street\'s', p: `The standalone business has traded at a median ${n1(EVS.med)}x one-year-forward EV/EBITDA since the FY23 turnaround (${n1(X.evNow)}x on ${X.ASOF_TXT}); auto peers trade ${Math.abs(secEv).toFixed(1)}% below their own medians over the same window. That gives ${MULT.base}x, well below the street's ${medStreetMult}x median: the street median target (₹${n0(medTp)}) needs a multiple the stock has rarely held.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance (promoter pledge, group lending)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Cycle position', v: 'AMBER' },
    { k: 'Capital allocation (subsidiaries)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the commodity peak quarter; whether price rises held the margin near 11-12%.',
    'Monthly sales from October: H2FY27 laps the post-GST-cut surge of H2FY26 (Q3FY26 +24%, Q4FY26 +17% volume).',
    'NCLT sanction of the HLF-NDL Ventures merger and the listing of the merged lender: a market price for HLF.',
    'GCC export recovery (UAE plant back to ~800 a month) and the Saudi plant timeline.',
    'Any change in the promoter pledge (USD1.445 bn margin loan against 18% of AL, March 2026).',
  ],
};

const qU = SQ.filter(x => x.units), NC = C.netCash.points;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Volumes: halved from FY19 to FY21, a record 220k in FY26', unit: 'Vehicles sold incl. exports (\'000)', x: X.SA.map(a => a.fy), series: [{ name: 'Vehicles', values: X.SA.map(a => Math.round(a.units / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'ICICI Direct (17-Aug-2026), Q4FY26 call; FY19 peak 197.4k' },
      { type: 'line', title: 'EBITDA margin: 3.5% to 13.0% in five years', unit: 'EBITDA margin (%)', x: X.SA.map(a => a.fy), series: [{ name: 'EBITDA margin', values: X.SA.map(a => a.marginPct), fmt: 'pct' }], labels: 'all', min: 0, max: 15, source: 'Screener.in standalone' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly volumes: Q4 is always the peak; Q1FY27 +10% YoY', unit: 'Vehicles (\'000)', x: qU.map(x => x.q), series: [{ name: 'Vehicles', values: qU.map(x => Math.round(x.units / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'MOSL (14-Aug-2026), company' },
      { type: 'line', title: 'Quarterly EBITDA margin: commodities pulled Q1FY27 to 10.1%', unit: 'EBITDA margin (%)', x: SQ.map(x => x.q), series: [{ name: 'EBITDA margin', values: SQ.map(x => x.marginPct), fmt: 'pct' }], labels: 'all', min: 8, max: 16, source: 'Screener.in standalone' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹6.1 in FY26, ₹${n1(F.eps[2])} by FY29E`, unit: 'EPS (₹, bonus-adjusted)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Net cash swings with the season: ₹5.9K cr in March, ₹2.3K cr in June', unit: 'Net cash, company definition (₹ crore)', x: NC.map(x => x[0]), series: [{ name: 'Net cash', values: NC.map(x => x[1]), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 calls (Mar-25 and Jun-25 approximate)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(X.evNow)}x now vs ${n1(EVS.med)}x median since Apr-2023`, unit: 'EV of standalone business ÷ next full-year EBITDA (x)', x: X.own.map(x => x.d), series: [{ name: 'Forward EV/EBITDA', values: X.own.map(x => x.ev), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and treasury; actual EBITDA, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...postQ1.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...postQ1.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes 14-Aug to 29-Sep-2026 (median ₹${n0(medTp)}), GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P2.competition, P3.segments, P3.subs, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
