// Radico Khaitan report, part B: cover, the story in charts, and the merge of part2-6 (business, history, industry, tailwind
// test, P&A and luxury, regular and Non-IMFL, capacity, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, risks, glossary, statement notes). Shared inputs in RADICO.ctx.js. As of 30-Sep-2026.
const X = require('./RADICO.ctx');
const { F, V, SC, n0, n1, pc, price, MULT, epsSep, rating, withTp, medTp, shortDate, peSep28, peFY28, SET_FACTOR, derate, SET, shortName, dcfV, evV, SQ, SA, LINES, Q1S, val, luxury26 } = X;
const P2 = require('./RADICO.part2'), P3 = require('./RADICO.part3'), P4 = require('./RADICO.part4'), P5 = require('./RADICO.part5'), P5B = require('./RADICO.part5b'), P6 = require('./RADICO.part6');
const HB = X.X.HB, SENS = X.X.SENS, YRS = F.years;
const volFy = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const cover = {
  headline: 'India\'s fastest-growing premium spirits house, priced for it: on the street\'s P/E method, with the FMCG de-rating applied, our target is {{dcf.tp|inr}} ({{dcf.upside|chg}})',
  lead: `Radico Khaitan (Magic Moments vodka, 8PM, After Dark, Rampur single malt, Jaisalmer gin; the Khaitan family owns 40.2%) is India's fastest-growing listed spirits company: FY26 net revenue of ₹${n0(X.FY26.netRevenue)} cr (+25%), Prestige & Above (P&A) volume +28.5% and EBITDA +52%, then a record Q1FY27 (P&A +36%, EBITDA margin 20.7%) and a guidance upgrade to P&A volume growth above 25% and a ~20% margin for FY27. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E, in line with the street for FY27 and slightly below for FY28. The street values Radico on **P/E** (55-60x one-year-forward EPS); so do we, but on the house rule: Radico's own ${n1(HB.med)}x forward-P/E median since 2021 × the FMCG factor (${SET_FACTOR}%; the two-name alcobev set is too thin to use) = **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(evV)}; DCF ₹${n0(dcfV)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. The business deserves its premium; at ${n1(peFY28)}x FY28E the price already pays for it, and the rule's de-rating is the whole gap to the street.`,
  arguments: [
    { h: 'The best growth in Indian spirits, and it is real', p: `P&A volume grew 21% a year from FY21 to FY26 and 36% in Q1FY27, against Indian IMFL volume growth of ~4%. Magic Moments holds ~60% of Indian vodka (3.25 mn cases in Q1, +43%) as white spirits grow ~20% a year; luxury brands reached ₹${luxury26} cr (+25% guided). We model P&A volume +26% / +18% / +15% and revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}.` },
    { h: 'Margins have caught up; the next leg is slower', p: 'Gross margin rose from ~41% (Q1FY25) to 49.1% and EBITDA margin from 13% to 20.7% as grain eased, mix improved and fixed costs were spread over 50% more cases. Management has delivered in one year what it guided for two to three. From here margin gains come from mix alone: we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, and grain and glass can take some back.' },
    { h: 'The balance sheet has turned', p: `The ₹1,100 cr Sitapur/Rampur capacity cycle is done; company net debt fell from ₹574 cr (Mar-25) to ₹106 cr (Jun-26) and capex is ~₹170 cr a year. "Net-debt-free" in Q2FY27 excludes ₹300 cr of acceptances and ₹167 cr of leases, but on our definition too Radico is net cash during FY28E, with ~₹${n0(F.fcf[1])} cr of FY28E free cash flow.` },
    { h: 'Valuation: the multiple is the whole debate', p: `At ₹${n0(price)} Radico trades at ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E EPS, above its own ${n1(HB.med)}x median, while the FMCG set trades ${Math.abs(SET_FACTOR)}% below its medians. On our EPS the street's 55-60x gives ₹4,840-5,080; the house rule gives ${MULT.base}x and {{dcf.tp|inr}}. On the alcobev factor (United Spirits and UBL, ${X.X.FACTOR.alcoPe}%) the value would be ~₹${n0(val(SENS.alco))}; with no sector factor ~₹${n0(val(SENS.noFactor))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): P&A run-rate against the "over 25%" guidance; the Andhra base for regular brands; the first full quarter of Karnataka\'s new prices.',
    'Net-debt-free balance sheet (guided for Q2FY27) and what the board does with the cash: a payout above the 20% minimum, capacity, or an acquisition.',
    'State reforms: Tamil Nadu\'s retail (TASMAC) changes, Bihar\'s prohibition, West Bengal\'s new government; Maharashtra\'s MML category and Karnataka\'s slabs.',
    'UK FTA: imported Scotch and malt price cuts reaching shelves from ~October, against Rampur, Royal Ranthambore and Sangam.',
    'New launches: tequila (with D\'YAVOL) this year, more Magic Moments "Flavours of India", Morpheus whisky.',
    'Grain, molasses and glass prices; the West Asia-led packaging inflation (~₹30 cr in Q1FY27).',
  ],
};

const qY = SQ.slice(4);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'P&A volume: 6.5 mn cases (FY21) to 16.7 mn (FY26); ~29 mn by FY29E on our numbers', unit: 'Own volume, million cases (standalone, excl. royalty brands from FY23); FY27-29E = GAM', x: [...volFy, ...YRS], series: [{ name: 'Prestige & Above', values: [...volFy.map(y => X.sa(y).paVol), ...LINES.map(r => Math.round(r.paVol * 10) / 10)], fmt: 'n1' }, { name: 'Regular & Others', values: [...volFy.map(y => X.sa(y).regVol), ...LINES.map(r => Math.round(r.regVol * 10) / 10)], fmt: 'n1' }], minLabel: 2, source: 'Investor presentation (May-2026); earnings presentations; GAM estimates' },
      { type: 'column', title: 'P&A volume growth by quarter: 22-41%; Q1FY27 +36%', unit: 'P&A volume, YoY (%), standalone', x: qY.map(q => q.q), series: [{ name: 'P&A volume growth', values: qY.map((q, i) => Math.round((q.paVol / SQ[i].paVol - 1) * 1000) / 10), fmt: 'pct' }, { name: 'Regular volume growth', values: qY.map((q, i) => Math.round((q.regVol / SQ[i].regVol - 1) * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Earnings presentations (Q2FY25 derived)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 11% (FY23) to 17% (FY26); we model 20-22%', unit: 'EBITDA margin on net revenue (%)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 24, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: `EPS: ₹16.5 (FY23) to ₹45.1 (FY26); ₹${n1(F.eps[2])} in FY29E`, unit: 'EPS (₹, consolidated); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HB.med)}x since Apr-2021; ${n1(peFY28)}x on FY28E now`, unit: 'Price ÷ next full-year EPS (x), weekly; FY27-28E = GAM', x: X.X.chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.X.chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; GAM FY27-28E' },
      { type: 'hbar', title: `The FMCG set trades ${Math.abs(SET_FACTOR)}% below its five-year P/E (median); Radico at its median`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...[...SET].sort((a, c) => derate[c] - derate[a]).map(shortName), 'United Spirits', 'United Breweries', 'Radico Khaitan'], series: [{ name: 'vs median', values: [...[...SET].sort((a, c) => derate[c] - derate[a]).map(s => derate[s]), derate.UNITDSPR, derate.UBL, derate.RADICO], fmt: 'pct' }], labels: 'all', highlight: 'Radico Khaitan', source: 'Screener.in P/E series; asof-peers.js; sector-factor.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press summaries (Jun-Jul 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['DCF', 'Bear case', 'EV/EBITDA', 'GAM target', 'Bull case', 'CMP'], series: [{ name: 'Value', values: [Math.round(dcfV), SC.bear.tp, Math.round(evV), V.tp, SC.bull.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.pa, P3.regular, P3.capacity, P4.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P5.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
