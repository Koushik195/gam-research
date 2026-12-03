// Allied Blenders report, part B: cover, the story in charts, and the merge of part2-6 (business, history, industry,
// tailwind test, Mass Premium, P&A and luxury, states and receivables, backward integration, moat, Q1FY27, earnings quality,
// ownership, governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in ABDL.ctx.js.
// As of 30-Sep-2026.
const X = require('./ABDL.ctx');
const { F, V, SC, A, n0, n1, pc, price, MULT, epsSep, rating, withTp, medTp, shortDate, peSep28, peFY28, peFY27, SET_FACTOR, derate, ALCO, shortName, dcfV, evV, SA, sa, LINES, Q1, FY26, DB, G, ND, ndToEbitda, marginCo, val, FROM_TXT, YRS, b } = X;
const P2 = require('./ABDL.part2'), P3 = require('./ABDL.part3'), P4 = require('./ABDL.part4'), P5 = require('./ABDL.part5'), P5B = require('./ABDL.part5b'), P6 = require('./ABDL.part6');
const HB = X.X.HB, SENS = X.X.SENS, fy = ['FY24', 'FY25', 'FY26'];
const ndHist = DB.netDebtCompany, ndX = ['Mar-24', 'Mar-25', 'Mar-26', 'Jun-26', 'Mar-27E', 'Mar-28E', 'Mar-29E'], ndV = [ndHist['Mar-24'], ndHist['Mar-25'], ndHist['Mar-26'], ndHist['Jun-26'], ...ND.slice(1).map(Math.round)];

const cover = {
  headline: 'A real turnaround, priced as a premium franchise: on the street\'s P/E method, with lower earnings than the street and the alcobev de-rating applied, our target is {{dcf.tp|inr}} ({{dcf.upside|chg}})',
  lead: `Allied Blenders and Distillers (Officer's Choice, ICONiQ White, Sterling Reserve; the Chhabria family owns ${n1(G.promoterPctAfterSale)}% after a September sale) sold ${n1(sa('FY26').vol)} mn cases of mostly whisky in FY26 for net revenue of ₹${n0(A.sales[b])} cr (+11%). Since its July 2024 IPO it has turned from break-even to ₹${n0(A.pat[b])} cr of profit: the EBITDA margin doubled to ${FY26.ebitdaMarginCompany}% on cheaper grain spirit, lower interest and one hit brand, ICONiQ White (10.7 mn cases, +88%). Q1FY27 was softer (revenue +6%, EBITDA flat, profit −19%), and management guides mid-teens growth and an ~18% margin by FY28 from a ₹994 cr backward-integration plan. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E, ${Math.abs(Math.round((F.eps[1] / X.isec.eps.FY28E - 1) * 100))}% below the street for FY28: slower growth, a margin of ${n1(marginCo[1])}% rather than 18%, and the interest on net debt that rises to ~₹${n0(ND[2])} cr. The street values ABD on **P/E** (40-44x forward EPS); so do we, on the house rule: ABD's own ${n1(HB.med)}x forward P/E since ${FROM_TXT} (after the IPO months and the break to sustained profit; FY26 EPS before a ₹${n0(FY26.oneOff.total)} cr tax one-off) × the move of its three alcobev peers over the same window (${SET_FACTOR}%) = **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(evV)}; DCF ₹${n0(dcfV)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. The stock is up ${n0(X.chg12m)}% in a year and trades at ${n1(peFY28)}x FY28E on our numbers.`,
  arguments: [
    { h: 'One brand is doing the work', p: `ICONiQ White went from 5.7 mn to 10.7 mn cases in FY26 and grew 34% in Q1FY27. ABD's other prestige brands lost ~19% of their volume in the same period, Mass Premium fell 4%, and luxury is ~₹40 cr of sales with ~₹41 cr of losses. We model P&A volume +${X.AS0.businessLines.pa.volumeGrowth.join('% / +')}% and revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}, below the "mid-teens" guidance; FY26 delivered +11% and Q1 +6%.` },
    { h: 'Margins will rise, but not as far as promised', p: `Gross margin rose 860bp in two years, mostly on benign ENA prices. From here the levers are the India-UK FTA (130-140bp), own bottling and distilleries, and mix; against them, luxury losses, ESOP and staff costs, and packaging inflation. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (${marginCo.map(m => n1(m)).join('% / ')}% on the company's basis, against guidance of ~14.4%, ~18% and ~19%).` },
    { h: 'The IPO money is gone and debt is rising again', p: `Net debt was ₹${n0(ndHist['Mar-24'])} cr before the ₹1,000 cr IPO, ₹${n0(ndHist['Mar-25'])} cr a year later (the cash went into Telangana receivables and old dues) and ₹${n0(ndHist['Jun-26'])} cr at June 2026. With ₹${n0(F.capex[0] + F.capex[1])} cr of capex in two years it reaches ~₹${n0(ND[1])} cr (${n1(ndToEbitda[1])}x EBITDA) by March 2027 on our numbers, above management's own 2x limit; a ₹1,000 cr equity issue has board approval, and promoters must also sell ~4% more by July 2027.` },
    { h: 'Valuation and governance leave no margin of safety', p: `At ₹${n0(price)} ABD trades at ${n1(peFY27)}x FY27E and ${n1(peSep28)}x Sep-28E EPS, above its own ${n1(HB.med)}x median, after a 14% jump in late September on a promoter placement and an unconfirmed report of Suntory's interest. Every broker says Buy (median target ₹${n0(medTp)}). On the FMCG factor used for its three peers the value would be ~₹${n0(val(SENS.fmcg))}; with no factor ~₹${n0(val(SENS.noFactor))}. And the board waived the chairman's written promise to bear a ₹${n0(FY26.oneOff.total)} cr tax cost.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): P&A volume against three flat quarters of 4.4 mn cases; whether the packaging hit eases; net debt after H1 capex.',
    'Telangana: a supplier price increase (committee at work) and payment of ~₹400 cr of overdues.',
    'Equity supply: the board-approved issue of up to ₹1,000 cr; further promoter sales to reach a 25% public float by July 2027; any confirmation or denial of the reported Suntory talks.',
    'Relaunches and launches in H2FY27: Officer\'s Choice Blue (Q3), Sterling Reserve B7 (Q4), a deluxe vodka and a premium whisky.',
    'Plants: malt distillery (H1FY27), Moradabad bottling (Q3FY27), Aurangabad bottling (Q4FY27), Aurangabad ENA expansion (H1FY28).',
    'India-UK FTA benefit on bulk Scotch from H2FY27; ENA, glass and PET prices; the West Asia conflict.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: `P&A volume: ${sa('FY24').paVol} mn cases (FY24) to ${sa('FY26').paVol} mn (FY26); ~${n0(LINES[2].paVol)} mn by FY29E on our numbers`, unit: 'Million 9-litre cases; FY27-29E = GAM', x: [...fy, ...YRS], series: [{ name: 'Prestige & Above', values: [...fy.map(y => sa(y).paVol), ...LINES.map(r => Math.round(r.paVol * 10) / 10)], fmt: 'n1' }, { name: 'Mass Premium & Others', values: [...fy.map(y => sa(y).mpVol), ...LINES.map(r => Math.round(r.mpVol * 10) / 10)], fmt: 'n1' }], minLabel: 2, source: 'Earnings presentations; India Ratings (FY24); GAM estimates' },
      { type: 'stacked', title: 'Inside P&A: ICONiQ doubled; the other brands lost a fifth', unit: 'Million cases; other brands = P&A total less ICONiQ White', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'ICONiQ White', values: [5.7, 10.7, 2.3, 3.1], fmt: 'n1' }, { name: 'Other P&A brands', values: [7.7, 6.2, 1.6, 1.3], fmt: 'n1' }], minLabel: 0.5, source: 'Company earnings presentations and calls' },
    ] },
    { pair: [
      { type: 'line', title: `EBITDA margin: ${n1(A.ebitdaMargin[X.ix('FY24')])}% (FY24) to ${n1(A.ebitdaMargin[b])}% (FY26); we model {{F.ebitdaMargin.2|pct}} by FY29E`, unit: 'EBITDA before other income, % of net revenue', x: 'fin.labels', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 20, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: `Net debt: ₹${n0(ndHist['Mar-24'])} cr before the IPO, ₹${n0(ndHist['Jun-26'])} cr now, ~₹${n0(ND[2])} cr by Mar-28E`, unit: '₹ crore; company figures to Jun-26; Mar-27E onwards = GAM model', x: ndX, series: [{ name: 'Net debt', values: ndV, fmt: 'num' }], labels: 'all', source: 'Company presentations; Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since ${FROM_TXT}: median ${n1(HB.med)}x; ${n1(peFY28)}x on FY28E now`, unit: 'Price ÷ next full-year EPS (x), weekly; FY26 before one-offs; FY27-28E = GAM', x: X.X.chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.X.chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; AR FY26; GAM FY27-28E' },
      { type: 'hbar', title: `The three alcobev peers trade ${Math.abs(SET_FACTOR)}% below their medians since ${FROM_TXT}; ABD ${n0(derate.ABDL)}% above its own`, unit: 'Trailing P/E at the 30-Sep-2026 close vs median since 1-Nov-2024 (%)', x: [...ALCO.map(shortName), 'Allied Blenders'], series: [{ name: 'vs median', values: [...ALCO.map(s => derate[s]), derate.ABDL], fmt: 'pct' }], labels: 'all', highlight: 'Allied Blenders', source: 'Screener.in P/E series; asof-peers.js; sector-factor.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press summaries (Mar-Sep 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['DCF', 'Bear case', 'EV/EBITDA', 'GAM target', 'CMP', 'Bull case'], series: [{ name: 'Value', values: [Math.round(dcfV), SC.bear.tp, Math.round(evV), V.tp, price, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.mass, P3.pa, P3.states, P3.capacity, P4.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P5.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
