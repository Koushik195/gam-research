// K.P.R. Mill report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in KPRMILL.ctx.js /
// KPRMILL.ctx2.js; forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./KPRMILL.ctx2');
const { F, V, A, b, SQ, LINES, BL, n0, n1, n2, pc1, price, mv, FM, sector, MULT, ALT, rating, latest, medTp, Q1, FY26, tpAt, sepNow, trailPe, house, multUnrounded, tpUnrounded, upUnrounded } = X;
const P2 = require('./KPRMILL.part2'), P3 = require('./KPRMILL.part3'), P4 = require('./KPRMILL.part4'), P5 = require('./KPRMILL.part5b'), P6 = require('./KPRMILL.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const L = Q1.lines, yoy = (a, c) => (a / c - 1) * 100;
const perPiece = L.garments * 10 / L.garmentsMn, perPieceLy = L.garmentsLy * 10 / L.garmentsMnLy;

const cover = {
  headline: 'A fine textile business, priced for the trade agreements before they show in the numbers',
  lead: `K.P.R. Mill turns cotton into yarn, knitted fabric and garments in one chain around Coimbatore, and is India's largest knitted-garment maker by volume (204 million pieces a year). It also runs two sugar and ethanol complexes in Karnataka (18% of revenue). It had ₹${n0(FY26.revenue)} cr of revenue and ₹${n0(FY26.pat)} cr of profit in FY26, ₹${n0(FY26.balance.netCash)} cr of net cash, and exports mostly to Europe (${n1(Q1.exportMix.europe)}% of exports in Q1FY27), where the UK has removed duties on Indian garments and the EU has agreed to. But EPS has been ₹23.6-25.4 for five years, and garment sales fell ${n0(-yoy(L.garments, L.garmentsLy))}% in Q1FY27. The stock (₹${n0(price)} on 30-Sep-2026) trades at ${n1(trailPe)}x trailing earnings and ${n1(sepNow)}x our Sep-28E EPS. Our house multiple of ${MULT.base}x gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.`,
  arguments: [
    { h: 'Integrated, low-cost and well run', p: `25-30% of the yarn goes into the company's own fabric and garments; it has its own wind, solar and co-generation power; most of the ~31,000 employees live in company hostels. The result is an EBITDA margin of 19-20%, a 21.5% ROCE and net cash, after building a second sugar and ethanol complex in FY22-FY23.` },
    { h: 'Five years without EPS growth', p: `Revenue rose from ₹${n0(A.sales[b - 4])} cr (FY22) to ₹${n0(A.sales[b])} cr (FY26); EPS went from ₹${n2(A.eps[b - 4])} to ₹${n2(A.eps[b])}. The FY22 yarn spread did not last, and sugar earns about 5% on its assets. FY26 profit grew 6%, nearly all from other income.` },
    { h: 'Q1FY27 grew on yarn and ethanol, not garments', p: `Revenue +${n1(Q1.revenueYoY)}% and profit +${n1(Q1.patYoY)}%: ethanol sales more than doubled (₹${L.ethanol} cr from ₹${L.ethanolLy} cr) and the gross margin rose 4.8 points on yarn prices. Garments, the reason for the premium, fell: ${n1(L.garmentsMn)} million pieces (${pc1(yoy(L.garmentsMn, L.garmentsMnLy))}) at ₹${n0(perPiece)} a piece (₹${n0(perPieceLy)}). We forecast garments +1% in FY27E and +13% a year after, as the Odisha plant starts.` },
    { h: `Valuation: ${rating}; the price equals the rule`, p: `Own forward median since April 2021 (${n1(FM.median)}x) × the textile peers' ${pc1(sector)} = ${n2(multUnrounded)}x, rounded to ${MULT.base}x Sep-28E EPS: {{dcf.tp|inr}}. Unrounded it is ₹${tpUnrounded.toLocaleString("en-IN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} (${pc1(upUnrounded)}); the rating does not turn on rounding. EV/EBITDA gives ₹${n0(mv('ev').value)}, the DCF ₹${n0(mv('dcf').value)}; the street median is ₹${n0(medTp)}. The multiple before the mid-2023 re-rating (${ALT.preRe}x) would give ₹${tpAt(ALT.preRe)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance (family-run, no calls)', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): garment pieces sold and value per piece; whether the gross margin holds near 40%.',
    'First full quarters of duty-free access to the UK (agreement in force since 15-Jul-2026).',
    'Ratification and start date of the India-EU agreement; Europe is about 65% of exports.',
    'The ₹1,225 cr programme: sweater factory and knitting (Q3-Q4FY27), Odisha garment plant (Q1FY28), Perundurai processing (Q2FY28).',
    'Ethanol prices and cane price for the 2026-27 season; US tariff policy.',
  ],
};

const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const yrs = ['FY26', 'FY27E', 'FY28E', 'FY29E'];
const ln = k => [BL.base[k], ...LINES[k]].map(Math.round);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b - 5])} cr in FY21, ₹${n0(A.sales[b])} cr in FY26, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: `EPS: ₹${n1(A.eps[b - 4])} in FY22, ₹${n1(A.eps[b])} in FY26; we forecast ₹${n1(F.eps[2])} in FY29E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 25.3% in FY22, 19.1% in FY26; we assume 20.6% by FY29E', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 14, max: 28, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: `Quarterly EBITDA margin: 17.6% in Q1FY26, ${n1(Q1.ebitdaMargin)}% in Q1FY27`, unit: 'EBITDA margin before other income (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMargin), fmt: 'pct' }], labels: 'all', source: 'Company presentations; Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: `Q1FY27 by line: garments ${pc1(yoy(L.garments, L.garmentsLy))}, ethanol ${pc1(yoy(L.ethanol, L.ethanolLy))}`, unit: 'Sales value (₹ crore)', x: ['Garments', 'Yarn and fabric', 'Sugar', 'Ethanol'], series: [{ name: 'Q1FY26', values: [L.garmentsLy, L.yarnFabricLy, L.sugarLy, L.ethanolLy], fmt: 'num' }, { name: 'Q1FY27', values: [L.garments, L.yarnFabric, L.sugar, L.ethanol], fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation (13-Aug-2026)' },
      { type: 'stacked', title: `Our build: garments ₹${n0(BL.base.garments)} cr in FY26 to ₹${n0(LINES.garments[2])} cr in FY29E`, unit: 'Revenue by product line (₹ crore)', x: yrs, series: [{ name: 'Garments', values: ln('garments'), fmt: 'num' }, { name: 'Yarn and fabric', values: ln('yarnFabric'), fmt: 'num' }, { name: 'Sugar and ethanol', values: ln('sugar').map((v, i) => v + ln('ethanol')[i]), fmt: 'num' }, { name: 'Others', values: ln('others'), fmt: 'num' }], labels: 'total', source: 'Q4FY26 investor presentation; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(FM.median)}x median since 2021, ${n1(house.at(-1)[1])}x in Sep-2026`, unit: 'Price ÷ next full-year EPS (x)', x: house.map(x => x[0]), series: [{ name: 'Forward P/E', values: house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and reported EPS; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, 27 May to 9 September 2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.garments, P3.others, P3.margin, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
