// Thangamayil Jewellery report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, grams vs gold price, stores and funding, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in THANGAMAYL.ctx.js; forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./THANGAMAYL.ctx');
const { F, V, SA, SQ, n0, n1, pc1, price, mv, HA, POST, OWN12, sectorDr, MULT, ALT, epsSep, rating, medTp, Q1, FY26, sa, bob, tpAt } = X;
const P2 = require('./THANGAMAYL.part2'), P3 = require('./THANGAMAYL.part3'), P4 = require('./THANGAMAYL.part4'), P5 = require('./THANGAMAYL.part5'), P6 = require('./THANGAMAYL.part6');
const g = (a, c) => Math.round((a / c - 1) * 100);
const QK = SQ.filter(q => q.goldKg);

const cover = {
  headline: 'A well-run Tamil Nadu jeweller after a gold-price boom year: the business is growing, but the price already assumes FY26 margins and 20%+ growth for years',
  lead: `Thangamayil sells gold jewellery through ~66 company-owned showrooms in Tamil Nadu, now including Chennai. FY26 revenue rose ${g(FY26.revenue, FY26.revenueFY25)}% and profit ${g(FY26.pat, FY26.patFY25)}%: gold volume +${FY26.goldVolumeGrowthPct}%, the rest the gold price. Q1FY27 revenue rose ${g(Q1.revenue, Q1.revenueQ1FY26)}% and profit ${g(Q1.pat, Q1.patQ1FY26)}%, but grams only +${g(Q1.goldKg, Q1.goldKgQ1FY26)}%, and management said Q2 started with no improvement after the duty rise to 15%. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The street (BOBCAPS) values the stock on one-year-forward **P/E** (35x). The house rule (Thangamayil's own forward P/E median since 2021, ${n1(HA.med)}x, cut by the ${Math.abs(sectorDr).toFixed(1)}% de-rating of listed jewellers and retailers) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**. Flag: the median is low because FY26's tripling of EPS was not priced in advance. On the post-break window (since Apr-2025, ${n1(POST.med)}x) the same method gives ~₹${n0(tpAt(ALT.post))}, the last 12 months ~₹${n0(tpAt(ALT.last12))}: both still SELL. BOBCAPS ₹${n0(bob.tp)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real regional franchise with cheap funding', p: `Strongest in Madurai and southern Tamil Nadu, where it has sold since 1947; ${FY26.customersLakh} lakh customers, prices ~2-3% below the market (management), inventory turns of ${FY26.inventoryTurns}x and a ${FY26.costOfFundsPct}% cost of funds. Customer advances of ₹${n0(X.BS.customerAdvances)} cr (Mar-26) equal ${Math.round(X.BS.customerAdvances / X.BS.inventories * 100)}% of inventory. ICRA rates it A+ (Stable).` },
    { h: 'FY26 was gold, not just growth', p: `Gold volume grew ${FY26.goldVolumeGrowthPct}% in FY26 while revenue grew ${g(FY26.revenue, FY26.revenueFY25)}%; the EBITDA margin rose from ${n1(sa('FY25').marginPct)}% to ${n1(sa('FY26').marginPct)}%. In Q1FY27 the margin was ${Q1.adjEbitdaMarginPct}% before ₹${Q1.inventoryGainCr} cr of inventory gains (BOBCAPS). We model ${F.ebitdaMargin.map(n1).join(' / ')}% for FY27-29E, below FY26.` },
    { h: 'Growth now depends on Chennai and on gold staying high', p: 'Management plans ~10 stores a year (Chennai from ~14 to ~25 in 18 months) and 100 stores by 2030. A medium store needs ~₹100 cr, 90-92% of it stock; duty is 15% and ICRA expects industry volumes to "contract materially" in FY27.' },
    { h: 'Valuation: the rule and the street are far apart', p: `At ₹${n0(price)} the stock trades at ${n1(X.P.THANGAMAYL.pe)}x trailing and ${n1(X.sepNow)}x our Sep-28E EPS. Its own forward P/E median since 2021 is ${n1(HA.med)}x; peers trade ${Math.abs(sectorDr).toFixed(1)}% below their five-year medians, so the rule gives ${MULT.base}x. BOBCAPS's 35x on our EPS would give ~₹${n0(tpAt(35))}; to be a HOLD on our EPS the stock needs ~30x.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): grams after the duty rise and July\'s gold correction; any inventory loss on the unhedged slice.',
    'Diwali and the Nov-2026 to Feb-2027 wedding season (Q3FY27): management expects deferred demand to return; the base is +112% (Q3FY26).',
    'Nine Chennai stores by Dec-2026 (two opened on 23-Aug-2026): ramp-up and inventory rotation.',
    'Gold price and policy: the 15% duty, any further curbs on gold buying or on jewellery savings schemes.',
    'Q4FY27 (Jan-Mar 2027): the first quarter against FY26\'s boom base (+106%).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], KY = SA.filter(r => r.goldKg);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ₹1,692 cr in FY20, ₹8,499 cr in FY26; we see ~₹15,600 cr in FY29E', unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => sa(y).revenue), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone); GAM estimates FY27-29E' },
      { type: 'column', title: 'Gold grams grew 62% FY22-26; revenue grew 288%', unit: 'Gold jewellery sold (kg)', x: KY.map(r => r.fy), series: [{ name: 'Gold sold (kg)', values: KY.map(r => r.goldKg), fmt: 'num', growth: true }], labels: 'all', source: 'AR FY26 KPI pages' },
    ] },
    { pair: [
      { type: 'column', title: 'Q1FY27: grams +9%, price per gram +52%', unit: 'Gold sold per quarter (kg)', x: QK.map(q => q.q), series: [{ name: 'Gold (kg)', values: QK.map(q => q.goldKg), fmt: 'num' }], labels: 'all', source: 'BOBCAPS 21-Sep-2026, from company data' },
      { type: 'line', title: 'Average gold realisation per gram: +70% in five quarters', unit: '₹ per gram', x: QK.map(q => q.q), series: [{ name: 'Realisation', values: QK.map(q => q.realisation), fmt: 'num' }], labels: 'all', source: 'BOBCAPS 21-Sep-2026, from company data' },
    ] },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: peaked at 7.5% in Q4FY26', unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.revenue * 1000) / 10), fmt: 'pct' }], labels: 'all', min: -2, max: 9, lines: [{ v: Q1.adjEbitdaMarginPct, text: `Q1FY27 before inventory gains: ${Q1.adjEbitdaMarginPct}%`, color: '#cf8f1f' }], source: 'Screener.in quarterly results; BOBCAPS 29-Jul-2026 for the adjusted margin' },
      { type: 'column', title: 'EPS: ₹38 (FY25) to ₹113 (FY26); we see ₹{{F.eps.2|n1}} by FY29E', unit: 'EPS (₹)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'EPS', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => sa(y).eps), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(X.fwdNow)}x FY28E now (${n1(X.sepNow)}x Sep-28E) vs a ${n1(HA.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdAll.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdAll.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: 35, text: 'BOBCAPS: 35x', color: '#6b7280' }], source: 'Screener.in weekly closes; reported EPS FY22-26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the cross-checks', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['BOBCAPS (21-Sep-26)', 'Last 12 months', 'Post-break window', 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [bob.tp, tpAt(ALT.last12), tpAt(ALT.post), Math.round(mv('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'BOBCAPS company update (21-Sep-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.grams, P3.stores, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
