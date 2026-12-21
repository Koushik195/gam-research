// Page Industries report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, network, the model and its costs, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in PAGEIND.ctx.js; forecast and valuation figures are live tokens ({{...}})
// that follow assumptions.json. As of 30-Sep-2026.
const X = require('./PAGEIND.ctx');
const { F, V, SQ, n0, n1, pc1, price, mv, OWN, OWN12, sector, MULT, ALT, epsSep, rating, medTp, Q1, BL, sa, C, FY26, current } = X;
const P2 = require('./PAGEIND.part2'), P3 = require('./PAGEIND.part3'), P4 = require('./PAGEIND.part4'), P5 = require('./PAGEIND.part5'), P6 = require('./PAGEIND.part6');
const g = (a, c) => Math.round((a / c - 1) * 1000) / 10;
const NW = C.business.network, NH = C.business.networkHistory;
const up = t => pc1((t / price - 1) * 100);

const cover = {
  headline: `Jockey's Indian licensee: a 22% margin, 50% ROE business whose volume growth keeps missing its own goal; at ${n1(X.sepNow)}x earnings the price is about right`,
  lead: `Page Industries makes and sells Jockey innerwear and athleisure and Speedo swimwear in India under long licences (Jockey to 2040). It sold ${n1(sa('FY26').volumeMn)} mn pieces in FY26 through ${n0(NW.mbo)} shops and ${n0(NW.ebo)} exclusive stores, for revenue of ₹${n0(FY26.revenue)} cr, an EBITDA margin of ${n1(sa('FY26').marginPct)}% and EPS of ₹${n1(FY26.eps)}. It has almost no debt and paid ₹${FY26.dpsFY25} and ₹${FY26.dps} a share in dividends for FY25 and FY26. The issue is growth: management targets double-digit volume growth, and delivered 5.5% in FY25, 3.9% in FY26 and ${Q1.volumeGrowthPct}% in Q1FY27 (revenue +${g(Q1.revenue, Q1.revenueQ1FY26)}%, profit ${pc1(g(Q1.pat, Q1.patQ1FY26))}, below consensus). We forecast volume +${BL.volumeGrowth.join('% / +')}% and EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The street values Page on one-year-forward P/E (the bulls at 50x). The house rule (Page's own forward P/E median since Apr-2021, ${n1(OWN.med)}x, cut by the ${Math.abs(sector).toFixed(1)}% de-rating of listed retailers) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**. The street median is ₹${n0(medTp)} (${current.length} targets after Q1). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The brand and the distribution are the best in the category', p: `Jockey has 96% awareness and is the "most preferred" brand for 60% of consumers (company survey, AR FY26). Page reaches ${n0(NW.cities)} cities and towns through ${n0(NW.distributors)} distributors. Gross margin is ${FY26.grossMarginPct}% after a 4.9% royalty, and ROE was ${n1(X.A.roe[X.b])}% in FY26. We rate the competitive position GREEN.` },
    { h: 'Growth is the open question', p: `Pieces sold grew from ${n1(sa('FY24').volumeMn)} mn (FY24) to ${n1(sa('FY26').volumeMn)} mn (FY26): 4.7% a year. Q4FY26 was +10.8% and Q1FY27 +${Q1.volumeGrowthPct}%, with management saying ~3% of the quarter slipped into Q2. Penetration is still low by management's count (men's innerwear 17-19%, women's 6-7%, athleisure 6-7%), so the room exists; the evidence that Page can fill it at 10% a year does not yet. We assume ${BL.volumeGrowth[0]}%.` },
    { h: 'Margins: we stay inside the guided band', p: `FY26 EBITDA margin was ${n1(sa('FY26').marginPct)}% and Q1FY27 ${Q1.marginPct}% (${Q1.marginQ1FY26Pct}% a year before) as cotton and synthetic costs rose. Management guides to 19-21% with marketing at 4-5% of revenue and more technology spending. We forecast {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; Emkay has 21%.` },
    { h: 'Valuation: fair on the rule, and on the last year\'s range', p: `At ₹${n0(price)} the stock is on ${n1(X.fwd27)}x FY27E and ${n1(X.sepNow)}x Sep-28E EPS. Its forward P/E was 60-100x in FY22-25 and ~${Math.round(OWN12.med)}x over the last 12 months. The rule gives ${MULT.base}x; the last 12 months alone give ${ALT.last12}x (~₹${n0(X.tpAt(ALT.last12))}, ${up(X.tpAt(ALT.last12))}). Both are HOLD. The bulls' 50x on our EPS gives ~₹${n0(X.tpAt(50))}; the DCF ₹${n0(mv('dcf').value)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation (house rule)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the test of management\'s claim that Q1 sales slipped into Q2; volume growth needs to be well above 10%.',
    'Gross margin after the mid-May 2026 price increase (+2.2%) reaches revenue from Q2, with input costs said to have normalised by August.',
    'K.R. Pete phase 2 handover (due by Q2FY27) and fewer stock-outs; Odisha subsidies of ₹40-50 cr expected to start in FY27.',
    'Roll-out of the distributor-management system to all distributors by end-FY27 or Q1FY28.',
    'Second interim dividend (first: ₹200 a share, against ₹150 a year before).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: +29% a year FY21-23, +4% a year FY23-26; we see ~10-12% from FY27', unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => sa(y).revenue), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone); GAM estimates FY27-29E' },
      { type: 'column', title: `Volume growth by quarter: one double-digit quarter in nine; Q1FY27 +${Q1.volumeGrowthPct}%`, unit: 'Pieces sold, growth y/y (%)', x: SQ.map(q => q.q), series: [{ name: 'Volume growth', values: SQ.map(q => q.volumeGrowthPct), fmt: 'n1' }], labels: 'all', source: 'Company press releases and calls (Aug-2024 to Aug-2026)' },
    ] },
    { pair: [
      { type: 'line', title: `EBITDA margin: ${n1(sa('FY23').marginPct)}% in FY23 to ${n1(sa('FY26').marginPct)}% in FY26; we assume ~21%`, unit: 'EBITDA margin (%)', x: [...FYS, ...F.years], series: [{ name: 'EBITDA margin', values: [...FYS.map(y => sa(y).marginPct), ...F.ebitdaMargin.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', min: 15, max: 25, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'EPS: flat FY22-24, +34% in FY25-26, ~10% a year on our numbers', unit: 'EPS (₹)', x: [...FYS, ...F.years], series: [{ name: 'EPS', values: [...FYS.map(y => sa(y).eps), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in (reported EPS; FY26 after a ₹35 cr exceptional charge); GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: `Shops selling Jockey: ${n0(NH.mbo[0])} to ${n0(NH.mbo.at(-1))} in two years`, unit: 'Multi-brand outlets', x: NH.period, series: [{ name: 'Multi-brand outlets', values: NH.mbo, fmt: 'num' }], labels: 'all', min: 90000, source: NH.src },
      { type: 'column', title: `Exclusive stores: ${n0(NH.ebo[0])} to ${n0(NH.ebo.at(-1))}`, unit: 'Exclusive brand outlets', x: NH.period, series: [{ name: 'Exclusive brand outlets', values: NH.ebo, fmt: 'num' }], labels: 'all', min: 1200, source: NH.src },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(X.fwdNow)}x FY28E now (${n1(X.sepNow)}x Sep-28E) vs ${n1(OWN.med)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; reported EPS FY22-26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the cross-checks', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['Street median', 'Last 12 months', 'EV/EBITDA', 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [medTp, X.tpAt(ALT.last12), Math.round(mv('ev').value), Math.round(mv('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker targets issued after Q1FY27 (see the street table); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.network, P3.model, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
