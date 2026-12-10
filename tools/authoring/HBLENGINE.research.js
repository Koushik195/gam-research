// HBL Engineering report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, Kavach, batteries & defence, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in HBLENGINE.ctx.js / ctx2.js. Forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json.
const X = require('./HBLENGINE.ctx');
const { C, F, V, A, n0, n1, pc, SQ, QL, SA, b, price, OWN, OWNB, MULT, ALT, altTp, epsSep, sector, rating, fwdNow, fwd, mv, KV } = X;
const P2 = require('./HBLENGINE.part2'), P3 = require('./HBLENGINE.part3'), P4 = require('./HBLENGINE.part4'), P5 = require('./HBLENGINE.part5'), P6 = require('./HBLENGINE.part6');
const peMult = MULT.base, dcfV = Math.round(mv('dcf').value / 10) * 10;

const cover = {
  headline: 'Kavach made HBL a different company for two years; the price assumes it lasts',
  lead: `HBL Engineering makes niche batteries (industrial nickel-cadmium, defence, railway) and, since 2024, Kavach train-collision-avoidance systems for Indian Railways, which were about half of FY26 revenue of ₹${n0(A.sales[b])} cr. FY26 profit jumped to ₹${n0(A.pat[b])} cr (EPS ₹${n1(A.eps[b])}) on one very profitable 2024 loco order; Q1FY27 profit fell 24% as competitively bid Kavach orders cut the electronics margin to 31%. HBL still won ₹${n0(KV.fy27OrdersToSep)} cr of Kavach orders in Apr-Aug 2026 (₹1,714 cr from CLW), and management expects FY27-28 to stay good and Kavach to decline from FY29. No broker covers the stock, so we value it as every listed peer group is valued, on **P/E**. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. Applying **${peMult}x** (HBL's ${n1(OWN.med)}x forward-P/E median since 2021, raised ${pc(sector)} for the defence sector's premium to its five-year medians) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flag: the stock re-rated with Kavach; on the post-2024 window the same method gives ₹${n0(altTp.postBreak)}, also a SELL. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(dcfV)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real engineering franchise', p: 'Forty years of filling technology gaps in niches big firms ignore: the world\'s second-largest industrial Ni-Cd battery maker, India\'s only PLT battery maker, the lead defence-battery supplier, an in-house electronic-fuze stack, and one of the first two Kavach 4.0 vendors. Debt-free, ~₹820 cr of cash and liquid investments, ROE 44% in FY26.' },
    { h: 'But FY26 was a peak, not a base', p: `Q2FY26 alone earned ₹387 cr of FY26's ₹814 cr on a 44% margin. The margin was 12% in Q4FY26 and 23% in Q1FY27. HBL lost the 6,300-unit CLW tender on price in Jan-2026, and only 75% of its 2024 order was delivered before the balance was cancelled. Management itself expects Kavach sales and PBT to fall from FY29.` },
    { h: 'Our numbers: flat-to-lower EPS', p: `Revenue rises ~19% in FY27E on the 2026 orders, then eases as Kavach rolls over; batteries grow ~8% a year and fuzes and e-trucks start small. EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, so EPS falls from ₹${n1(A.eps[b])} (FY26) to ₹${n1(F.eps[2])} (FY29E), about ${Math.abs(Math.round(X.epsCagr))}% a year. The Chairman's ">₹5,000 cr in FY2030" scenario is our bull case.` },
    { h: 'Valuation: priced for growth we cannot see', p: `At ₹${n0(price)} HBL trades at ${n1(fwdNow)}x our FY28E EPS. Its forward P/E was 9-15x in FY22-23 and ~19-31x since 2024; the median since 2021 is ${n1(OWN.med)}x. The house rule gives ${peMult}x and {{dcf.tp|inr}}; the post-2024 window gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)}; our DCF is ₹${n0(dcfV)}. The price needs EPS of ~₹${n0(X.epsNeeded)} on our multiple, ~${Math.round((X.epsNeeded / epsSep.base - 1) * 100)}% above our Sep-28E.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): execution of the ₹1,714 cr CLW order (12-month contract from May-2026) and the electronics margin.',
    'New Kavach loco tenders (the ~7,000 units cancelled from the 2024 round and later tenders) and station/trackside tenders: HBL\'s win rate and prices.',
    'Electronic-fuze approvals by the Indian Army (grenade and 155mm artillery fuzes, expected during 2027).',
    '55T e-truck homologation (expected by Mar-2027) and pilot sales (from Jul-2027); Green Maritime Propulsion JV orders.',
    'Use of surplus cash: dividends vs PE funds, start-ups and secondary-market investments (Board decides annually).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: a Kavach step-up, then a plateau and decline', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'stacked', title: 'Electronics (Kavach) went from 15% to 49% of revenue in a year', unit: 'Segment revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Industrial batteries', values: SA.map(a => a.batteries), fmt: 'num' }, { name: 'Defence & aviation batteries', values: SA.map(a => a.defence), fmt: 'num' }, { name: 'Electronics', values: SA.map(a => a.electronics), fmt: 'num' }], labels: 'none', source: 'Annual reports (Ind AS 108 segment notes)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: the FY26 peak is already fading', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly margin: 44% in Q2FY26, 12% two quarters later', unit: 'EBITDA margin by quarter (%)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'column', title: 'Electronics revenue by quarter: one big order, then smaller ones', unit: 'Electronics segment revenue (₹ crore)', x: QL, series: [{ name: 'Electronics', values: SQ.map(q => q.electronics), fmt: 'num' }], labels: 'all', source: 'Quarterly segment results' },
      { type: 'column', title: 'Electronics segment margin fell from 58% to 31%', unit: 'Electronics segment result ÷ segment revenue (%)', x: QL.slice(4), series: [{ name: 'Margin', values: SQ.slice(4).map(q => Math.round(q.resElectronics / q.electronics * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Quarterly segment results' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~${Math.round(fwdNow)}x now; ${n1(OWN.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwd.map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, lines: [{ v: OWN.med, text: `Median since 2021: ${n1(OWN.med)}x` }, { v: OWNB.med, text: `Since Apr-2024: ${n1(OWNB.med)}x` }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); actual EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our target and cross-checks vs the price', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['P/E (target)', 'Post-2024 window', 'EV/EBITDA', 'DCF', 'Share price'], series: [{ name: 'Value', values: [V.tp, altTp.postBreak, Math.round(mv('ev').value), dcfV, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.kavach, P3.batteries, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
