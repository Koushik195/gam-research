// Dabur report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, GST tailwind test,
// HPC, Healthcare, F&B, international, US litigation, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, risks, glossary, statement notes). Shared inputs in DABUR.ctx.js. Forecast and valuation figures are live tokens
// ({{...}}) or computed from the model. As of 30-Sep-2026.
const X = require('./DABUR.ctx');
const { F, V, SC, n0, n1, pc1, SQ, QL, Q1, price, mv, MULT, HX, sAllWk, epsSep, rating, ST, peFY27, peFY28, peSep28, SET_FACTOR, ownDr, derate, USED, shortName, shortDate, medTp, streetEps, divYield, SENS, val, H12, F12 } = X;
const P2 = require('./DABUR.part2'), P3 = require('./DABUR.part3'), P3b = require('./DABUR.part3b'), P4 = require('./DABUR.part4'), P4b = require('./DABUR.part4b'), P5 = require('./DABUR.part5'), P5b = require('./DABUR.part5b'), P6 = require('./DABUR.part6');
const PEAK = 667.55, fromPeak = (price / PEAK - 1) * 100;
const QL5 = QL.slice(4), SQ5 = SQ.slice(4);

const cover = {
  headline: `Earnings are recovering and the stock has de-rated more than its sector: at ${MULT.base}x Sep-28E EPS Dabur is worth {{dcf.tp|inr}}. ${rating}, with caveats`,
  lead: `Dabur is India's largest Ayurvedic FMCG company (Dabur Amla, Vatika, Dabur Red, Chyawanprash, Honey, Hajmola, Real, Odonil, Badshah), with ₹13,193 cr of FY26 revenue, 27% of it abroad, controlled (66.24%) by the Burman family and run by professional managers. After five years in which EPS grew only ~2% a year, volumes have turned with the Sep-2025 GST cut (India volume −1% in Q1FY26, 5-6% in Q4FY26-Q1FY27) and Q1FY27 revenue rose 10.6% with profit +15%; but inflation from the Middle East war is turning growth price-led. At ₹${n0(price)} (${Math.abs(Math.round(fromPeak))}% below its Sep-2024 peak) the stock trades at ${n1(peFY27)}x FY27E and ${n1(peSep28)}x Sep-28E EPS. The street values Dabur on **P/E (35-42x FY28E/Jun-28E)**. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E, in line with the brokers (FY28E median ₹${n1(streetEps('FY28E'))}). Applying **${MULT.base}x to Sep-28E EPS of ₹${n1(epsSep.base)}** (Dabur's ${n1(HX.med)}x forward median since 2021 × the FMCG sector factor of ${(1 + SET_FACTOR / 100).toFixed(3)}) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Volumes are back, but FY27 growth will be mostly price', p: `India volume growth went from −1% (Q1FY26) to 6% (Q4FY26) and 5% (Q1FY27) as 86% of the portfolio moved to 5% GST; hair oils gained share (volume share ~20%) and herbal toothpaste outgrew the category. From March 2026 inflation (~8-10%) took over: Q1FY27 hair-oil growth of 18% was half price, and management expects "double digit" FY27 revenue with volumes "under pressure". We model +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}.` },
    { h: 'Margins: held so far, and the summer portfolio is the swing', p: `Gross margin 47-49% and EBITDA margin 18.6% (FY26) held through Q1FY27 (19.7%, +10bp) on price, premium mix and ₹87 cr of Samriddhi savings. Consumer Care earns ~25% EBITDA; Food ~16% and falling until Q1. Beverages and glucose (a fifth of summer sales) lost two of the last three summers to rain. We take the margin to {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'A cash-rich balance sheet, a mixed deal record', p: `₹9,433 cr of earning treasury (₹8,145 cr net, ~12% of the market value), payout raised to ~78-80%, ROE ~17%. But Hobi needed an impairment, Namaste brings unprovided US hair-relaxer suits (12,129 cases in the industry MDL; Namaste's relaxer sales <1% of turnover), Badshah still loses money after brand amortisation and its remaining 49% is due around 2028, and a ₹500 cr D2C fund is waiting to be spent.` },
    { h: 'Valuation: the rule says cheap; the DCF says fair', p: `Dabur's trailing P/E is ${pc1(ownDr)} below its five-year median against ${SET_FACTOR}% for the sector. Our rule applies the sector move to Dabur's ${n1(HX.med)}x forward median: ${MULT.base}x, {{dcf.tp|inr}}, so the target assumes Dabur's extra de-rating reverses. The DCF (₹${n0(mv('dcf').value)}) and the post-de-rating window (${SENS.w12}x, ~₹${n0(val(SENS.w12))}) are less generous; brokers sit at ₹465-625 (median ₹${n0(medTp)}). Dividend yield ~${n1(divYield)}%.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): volume growth after the second price round, Healthcare and beverages on an easy base, and margins under ~8% inflation.',
    'Input costs and the Middle East: crude-linked LLP and packaging, the rupee, and MENA demand (27% of international).',
    'Winter season (Q3FY27): Chyawanprash, Honitus and honey after the monsoon; rural demand.',
    'Capital allocation: Dabur Ventures deals, the Sesa Care merger, any buyback, and the Badshah 49% buy-out terms.',
    'US hair-relaxer MDL: the first bellwether trials and whether any names Namaste; any settlement disclosure.',
  ],
};

const sortedPeers = [...USED].sort((a, c) => derate[c] - derate[a]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: +10.6% in Q1FY27, the fastest in three years', unit: 'Consolidated revenue (₹ crore)', x: QL5, series: [{ name: 'Revenue', values: SQ5.map(q => q.revenue), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'India volume growth: −1% → 2% → 3% → 6% → 5%', unit: 'India FMCG volume growth YoY (%)', x: QL5, series: [{ name: 'Volume', values: SQ5.map(q => q.indiaVolPct), fmt: 'pct0' }], labels: 'all', highlight: 'Q1FY27', source: 'Quarterly calls and decks' },
    ] },
    { pair: [
      { type: 'column', title: 'HPC leads; Healthcare and F&B lag (Q1FY27 growth)', unit: 'Revenue growth YoY, Q1FY27 (%)', x: ['HPC', 'International (INR)', 'F&B', 'Healthcare', 'Group'], series: [{ name: 'Growth', values: [Q1.hpcGrowthPct, Q1.intlGrowthPct, Q1.fnbGrowthPct, Q1.hcGrowthPct, Q1.growthPct], fmt: 'pct' }], labels: 'all', highlight: 'Group', source: 'Q1FY27 deck (29-Jul-2026)' },
      { type: 'column', title: 'EPS: ~2% a year FY21-26, ~10% a year on our numbers', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peFY28)}x now (on FY28E) vs a ${n1(HX.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS (x)', x: sAllWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sAllWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HX.med, text: `Median ${n1(HX.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS FY23-26; GAM estimates FY27-28E' },
      { type: 'hbar', title: `FMCG de-rated ${Math.abs(SET_FACTOR)}%; Dabur ${pc1(ownDr)}`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'Dabur'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => derate[s]), ownDr], fmt: 'pct' }], labels: 'all', highlight: 'Dabur', source: 'Screener.in P/E series; asof-peers.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.filter(s => s.tp).map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.filter(s => s.tp).map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (May-Jul 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks, sensitivities and scenarios', unit: '₹ per share', x: ['DCF', 'Bear case', 'CMP', `Post-de-rating window (${SENS.w12}x)`, 'EV/EBITDA', 'GAM target', 'Bull case'], series: [{ name: 'Value', values: [Math.round(mv('dcf').value), SC.bear.tp, price, val(SENS.w12), Math.round(mv('ev').value), V.tp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.hpc, P3.healthcare, P3.fnb, P3b.international, P3b.litigation, P3b.moat, p.financials, p.margins, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5b.valuationMore] }, P5b.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
  _unused: { H12, F12 },
};
