// DOMS report, part B: cover, the story in charts, and the merge of part2-6 (business, history, industry, tailwind test,
// stationery categories, office supplies & Reynolds, hygiene, capacity & distribution, F.I.L.A., moat, Q1FY27, earnings
// quality, ownership, governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in DOMS.ctx.js.
const X = require('./DOMS.ctx');
const { F, V, SC, A, n0, n1, pc, price, MULT, epsSep, rating, withTp, medTp, medPost, shortDate, peSep28, peFY28, peFY27, dcfV, evV, SA, sa, SB, Q1, FY26, FY25, G, FI, YRS, b, FROM_TXT, ROWP, SET, shortName, val, pl, axis } = X;
const P2 = require('./DOMS.part2'), P3 = require('./DOMS.part3'), P4 = require('./DOMS.part4'), P5 = require('./DOMS.part5'), P5B = require('./DOMS.part5b'), P6 = require('./DOMS.part6');
const HB = X.X.HB, FA = X.X.FACTOR, S = X.X.SENS, SQ = X.SQ;
const CAT = [['scholastic', 'Scholastic stationery'], ['art', 'Scholastic art'], ['office', 'Office supplies'], ['kits', 'Kits & combos'], ['paper', 'Paper stationery'], ['hobby', 'Hobby & craft']];
const facRows = [...SET].sort((a, c) => ROWP[c].move - ROWP[a].move);
const yoy = SQ.filter((r, i) => i >= 4).map((r, i) => [r.q, Math.round((r.revenue / SQ[i].revenue - 1) * 1000) / 10]);

const cover = {
  headline: 'Crude-linked costs have knocked FY27 earnings, not the franchise: on the street\'s P/E method, with the FMCG de-rating over DOMS\'s own window applied, our target is {{dcf.tp|inr}} ({{dcf.upside|chg}})',
  lead: `DOMS Industries (DOMS pencils, crayons, sketch pens, erasers, geometry boxes, notebooks, pens and now Reynolds; founding Raveshia and Rajani families ~44%, Italy's F.I.L.A. ${n1(G.filaPctJun26)}%) sold ₹${n0(A.sales[b])} cr in FY26 (+22%) and earned ₹${n0(A.pat[b])} cr. Q1FY27 showed both sides: revenue +${Q1.growth}% as new capacity and back-to-school demand came through, but EBITDA −16% (${Q1.ebitdaMargin}% margin vs ${Q1.ebitdaMarginLy}%) after ~20% raw-material inflation from the West Asia war, against which DOMS raised prices only 4-5% to protect share. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E, below PL Capital and close to Axis. The street values DOMS on **P/E** (PL Capital 50x FY28E, Axis 55x Jun-28E); so do we, on the house rule: DOMS's own ${n1(HB.med)}x one-year-forward P/E since ${FROM_TXT} (after the listing months) × the 11-name FMCG set's move against its medians over the same window (${FA.pe.toFixed(1)}%; the stationery set is too thin) = **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(evV)}; DCF ₹${n0(dcfV)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. **Read the BUY with care:** the own median is lifted by FY26-dated weeks priced on our cost-hit FY27E EPS; on the street's pre-war FY27 EPS, or on the last twelve months alone, the same rule gives a HOLD (₹${n0(val(S.preWar))}-${n0(val(S.last12m))}).`,
  arguments: [
    { h: 'A real franchise in a fragmented market', p: `India's No. 2 branded stationery company and, on a broker channel check, ~30% of pencils; 4,800 SKUs, 1.45 lakh outlets and 6,250 distributors; backward-integrated from wood slats to pen tips. Revenue has grown ~20% a year since FY16 and every new line has sold out: scholastic stationery grew only 3% in FY26 because pencil capacity was full.` },
    { h: 'Capacity is the growth engine, and it is arriving', p: `The first ~3 lakh sq ft of a ~50-acre plant at Umbergaon starts production at the end of Q2FY27 (pencils, pens, erasers); pencil capacity goes from 5.8 mn to ~8 mn a day; the site eventually doubles DOMS's 2 mn sq ft. Reynolds gives it a ₹10-100 pen brand to fill the new pen lines. We model revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}.` },
    { h: 'But margins follow crude, and capex eats the cash', p: `~70% of inputs are crude-linked. FY27E EBITDA margin {{F.ebitdaMargin.0|pct}} (FY26 ${n1(A.ebitdaMargin[b])}%), recovering to {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} only if prices are passed on. Capex of ₹250-275 cr a year has turned free cash negative and spent the IPO cash; ROCE fell from 34% (FY23) to 24% (FY26).` },
    { h: 'The price: rich, but less than its own history says', p: `At ₹${n0(price)} DOMS trades at ${n1(peFY27)}x FY27E and ${n1(peFY28)}x FY28E, below its own ${n1(HB.med)}x median since April 2024 (the stock is ${pc(X.chg12m)} in a year), while FMCG peers sit ${Math.abs(FA.pe).toFixed(0)}% below theirs. Brokers' targets: median ₹${n0(medTp)} (₹${n0(medPost)} for the three notes after Q1). F.I.L.A. sold 7% in June at ₹2,200.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter with a full raw-material hit for Uniclan and no further price increase; start of commercial production at the new Umbergaon building.',
    'Raw-material prices (polymers track crude) and whether DOMS takes the "4-5% more" management says spot prices would need.',
    'Ramp-up of the greenfield plant: pencils 5.8 mn → ~8 mn a day; Reynolds products from the new pen lines.',
    'Exports: flat in Q1 (Europe, West Asia freight); guided to 13-15% of FY27 sales; F.I.L.A. orders after US tariff relief.',
    'Stock supply: F.I.L.A. still holds 19% after two sales; free float is small.',
    'Uniclan margin (6.3-6.7% in the last two quarters vs a 10% goal) and the Seven SpA bags joint venture.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'hbar', title: 'FY26 growth by category: office supplies +59%, kits +32%; the pencil-led core only +3% (capacity full)', unit: 'Gross product sales growth, FY26 vs FY25 (%); Hygiene left out (part year in FY25)', x: CAT.map(c => c[1]), series: [{ name: 'Growth', values: CAT.map(([k]) => Math.round((FY26.categories[k] / FY25.categories[k] - 1) * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'AR FY26 Board\'s report (category gross product sales)' },
      { type: 'column', title: `Revenue growth by quarter: 18-26% in each of the last five quarters; +${Q1.growth}% in Q1FY27`, unit: 'Revenue, % YoY (consolidated; Uniclan from Q3FY25)', x: yoy.map(r => r[0]), series: [{ name: 'YoY growth', values: yoy.map(r => r[1]), fmt: 'pct' }], labels: 'all', source: 'Screener.in; investor presentations' },
    ] },
    { pair: [
      { type: 'line', title: 'The cost shock in one chart: gross margin −3.9pp, EBITDA margin −5.3pp in Q1FY27', unit: '% of revenue, by quarter', x: SQ.map(q => q.q), series: [{ name: 'Gross margin', values: SQ.map(q => q.grossMargin), fmt: 'pct' }, { name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.revenue * 1000) / 10), fmt: 'pct' }], labels: 'last', source: 'Investor presentations; Screener.in' },
      { type: 'column', title: 'Capex has outrun operating cash since FY25; free cash turns positive in FY28E on our numbers', unit: '₹ crore; free cash flow = operating cash flow − capex; FY27-29E = GAM', x: ['FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Free cash flow', values: [37, 29, -30, -38, ...F.fcf.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p30; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since ${FROM_TXT}: median ${n1(HB.med)}x; 64-89x while FY27E (cost-hit) was the forward year; ${n1(peFY28)}x on FY28E now`, unit: 'Price ÷ next full-year EPS (x), every weekly close; FY26 reported, FY27-28E = GAM', x: X.X.chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.X.chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; AR FY26; GAM FY27-28E' },
      { type: 'hbar', title: `The 11 FMCG peers trade ${Math.abs(FA.pe).toFixed(0)}% below their medians since ${FROM_TXT} (median move)`, unit: 'Trailing P/E at the 30-Sep-2026 close vs median since 1-Apr-2024 (%)', x: [...facRows.map(shortName), 'DOMS'], series: [{ name: 'vs median', values: [...facRows.map(s => ROWP[s].move), ROWP.DOMS.move], fmt: 'pct' }], labels: 'all', highlight: 'DOMS', source: 'Screener.in P/E series; asof-peers.js; sector-factor.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press reports (Nov-2025 to Aug-2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['Bear case', 'DCF', 'CMP', 'EV/EBITDA', 'GAM target', 'Bull case'], series: [{ name: 'Value', values: [SC.bear.tp, Math.round(dcfV), price, Math.round(evV), V.tp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.categories, P3.office, P3.hygiene, P3.capacity, P3.fila, P4.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P5.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
