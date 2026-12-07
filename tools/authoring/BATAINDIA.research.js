// Bata India report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// channels, costs and the parent, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, statement notes). Shared inputs in BATAINDIA.ctx.js; forecast and valuation figures are live tokens ({{...}}) that
// follow assumptions.json. As of 30-Sep-2026.
const X = require('./BATAINDIA.ctx');
const { F, V, SA, SQ, n0, n1, price, mv, HA, sector, MULT, ALT, epsSep, rating, postQ1, medTp, Q1, build, BL, sa, POST, sector12 } = X;
const P2 = require('./BATAINDIA.part2'), P3 = require('./BATAINDIA.part3'), P4 = require('./BATAINDIA.part4'), P5 = require('./BATAINDIA.part5'), P6 = require('./BATAINDIA.part6');
const pctG = (a, c) => Math.round((a / c - 1) * 1000) / 10;

const cover = {
  headline: `India's oldest footwear brand, three years without growth, priced at its lowest forward P/E since 2018: the house rule says BUY, the street says Hold`,
  lead: `Bata India sells footwear through ~1,250 company stores, 750 franchise stores and 17,000+ multi-brand shops; about 40% of its range is priced below ₹1,000. Revenue was ₹${n0(sa('FY26').consRev)} cr in FY26, up only 0.6% a year since FY23. Q1FY27 showed a third quarter of modest recovery: revenue +${pctG(Q1.revenue, Q1.revenueQ1FY26)}% (volume +${Q1.volumeGrowthPct}%), profit +${Math.round((Q1.pat / Q1.patQ1FY26 - 1) * 100)}% on VRS savings. A new CEO (ex-Nike, Zara) takes over on 1-Oct-2026. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The street values Bata on one-year-forward P/E (30-45x). The house rule (Bata's own forward P/E median since 2021 on EPS before exceptional items, ${n1(HA.med)}x, cut by the ${Math.abs(sector).toFixed(1)}% de-rating of listed retailers) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, but flag that the rule reads Bata's own collapse in multiple as upside. On the last 12 months of its own history the same method gives ~₹${n0(X.tpAt(ALT.post12))}; every broker is at ₹645-781. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A brand that stopped growing', p: `Revenue grew ${(Math.pow(sa('FY26').consRev / sa('FY19').consRev, 1 / 7) * 100 - 100).toFixed(1)}% a year over FY19-26 and 0.6% over FY23-26, while Metro Brands grew ~10% and the branded market kept expanding. Company stores are flat in number; the brand ages with its customers. FY26 retail revenue fell 0.2%; growth came only from distribution and online.` },
    { h: 'The repair work is real', p: `Ranges cut ~30%, inventory down 37% vs Q1FY25, 775 stores re-merchandised (ZBM), 750 franchise stores (+128 in 15 months), vendors cut from ~120 to under 70, VRS at Batanagar and Hosur. Q1FY27: gross margin +130 bp, full-price sales up, e-commerce +13%. A new product range from the global design team reaches stores in Jan-Mar 2027.` },
    { h: 'Profit before one-offs is still half of FY23', p: `EPS before exceptional items was ₹${n1(sa('FY23').epsBeforeExceptional)} in FY23 and ₹${n1(sa('FY26').epsBeforeExceptional)} in FY26. We expect a recovery to ₹${n1(F.eps[2])} by FY29E (revenue +5.5-6.5% a year, EBITDA margin to ${AS_M()}%), still below FY23. The parent takes ~2.6% of revenue in fees and royalties; advertising is up to 3-3.5% of sales.` },
    { h: 'Valuation: cheap against its past, not against its growth', p: `At ₹${n0(price)} Bata trades at ${n1(X.sepNow)}x Sep-28E EPS, against a ${n1(HA.med)}x median since 2021: the market no longer pays a premium for the brand. The house rule restores most of that premium (${MULT.base}x), so our target sits above every broker (median ₹${n0(medTp)}). The post-break window (${n1(POST.med)}x × the peers' ${X.pc1(sector12)} 12-month move) gives ~₹${n0(X.tpAt(ALT.post12))}, still a BUY at the threshold; the DCF (₹${n0(mv('dcf').value)}) supports less than the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'RED' },
    { k: 'Valuation (house rule)', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter with the September price increases (5-6%) and the GST-cut base; whether volume growth holds above 2%.',
    'Sanjay Rao\'s first plan as MD & CEO (from 1-Oct-2026): any new restructuring charges, store or brand changes.',
    'The new product range in stores from Jan-Mar 2027: like-for-like growth in company stores in Q4FY27.',
    'Franchise roll-out towards 3,000 exclusive stores (750 franchise at Jun-2026, ~100 a year in our model).',
    'Raw-material inflation (crude-linked synthetics) and whether price increases stick in the sub-₹1,000 range.',
  ],
};
function AS_M() { return n1(F.ebitdaMargin[2]); }

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], CH = SA.filter(r => r.retailRev);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: flat since FY23, ~6% a year in our forecast', unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => Math.round(sa(y).consRev)), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: 'Company stores are flat; growth is coming from distribution and online', unit: 'Revenue by channel (₹ crore, standalone)', x: [...CH.map(r => r.fy), ...build.map(r => r.y)], series: [{ name: 'Retail (stores)', values: [...CH.map(r => Math.round(r.retailRev)), ...build.map(r => Math.round(r.retail))], fmt: 'num' }, { name: 'Non-retail', values: [...CH.map(r => Math.round(r.nonRetailRev)), ...build.map(r => Math.round(r.nonRetail))], fmt: 'num' }], labels: 'all', source: 'AR FY24 and AR FY26 (revenue by channel); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'Quarterly revenue growth: back to 4-5% after a weak FY26 H1', unit: 'Revenue growth y/y (%)', x: SQ.filter(q => q.revYoYPct != null).map(q => q.q), series: [{ name: 'Revenue growth', values: SQ.filter(q => q.revYoYPct != null).map(q => q.revYoYPct), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated quarterly results)' },
      { type: 'column', title: 'Franchise stores: 624 to 750 in five quarters', unit: 'Franchise stores (period end)', x: SQ.filter(q => q.franchiseStores).map(q => q.q), series: [{ name: 'Franchise stores', values: SQ.filter(q => q.franchiseStores).map(q => q.franchiseStores), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS before exceptional items has halved since FY23; we see a partial recovery', unit: 'EPS (₹)', x: ['FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'EPS before exceptional items', values: [...['FY23', 'FY24', 'FY25', 'FY26'].map(y => Math.round(sa(y).epsBeforeExceptional * 10) / 10), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY24 / FY26; GAM estimates' },
      { type: 'line', title: 'EBITDA margin (Ind AS) by quarter: an 18-23% band, no clear trend yet', unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.consMarginPct), fmt: 'pct' }], labels: 'all', min: 10, max: 25, source: 'Screener.in (consolidated quarterly results)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(X.sepNow)}x Sep-28E now vs a ${n1(HA.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS before exceptional items (x)', x: X.fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before exceptional items; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (post-Q1 notes)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...postQ1.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...postQ1.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `MOSL (13-Aug), Axis Securities (14-Aug), Elara (20-Aug-2026); median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.channels, P3.parent, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
