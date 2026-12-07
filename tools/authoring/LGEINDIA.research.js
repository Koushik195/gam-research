// LG Electronics India report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, the two segments, the parent and royalty, moat, Q1FY27 and guidance, earnings quality, ownership,
// governance, forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in LGEINDIA.ctx.js; forecast
// and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./LGEINDIA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SQ, QL, C, Q1, n0, n1, n2, pc1, price, mv, PEW, PEIPO, sectorW, MULT, epsSep, rating, latest, medTp, ISSUE, RP, segM } = X;
const P2 = require('./LGEINDIA.part2'), P3 = require('./LGEINDIA.part3'), P4 = require('./LGEINDIA.part4'), P5 = require('./LGEINDIA.part5'), P6 = require('./LGEINDIA.part6');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const ms = C.business.marketShare;

const cover = {
  headline: 'India\'s appliance leader, priced for a perfect summer every year',
  lead: `LG Electronics India is the country's largest maker of home appliances and televisions: No. 1 by value in washing machines (${n0(ms.ytdDec25.washingMachines)}% share), refrigerators (${n0(ms.ytdDec25.refrigerators)}%), televisions (26-27%) and microwaves, with ₹24,605 cr of revenue, no debt and ₹4,476 cr of cash. Its Korean parent sold 15% in October 2025 at ₹${n0(ISSUE)}; the stock listed 50% higher and closed at ₹${n2(price)} on 30-Sep-2026. FY26 was weak (revenue +1%, EBITDA margin 9.8% after a cool summer); Q1FY27 was strong (revenue +15.5%, margin 12.5%). We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, in line with the street for FY27 but below it for FY28 because we do not assume margins above the FY25 heatwave year. The street values the stock on **P/E on FY28E EPS** at 45-50x. The house rule (its own forward P/E median since January 2026, ${n1(PEW.med)}x, after skipping the listing-premium quarter, adjusted for the ${pc1(sectorW)} move in appliance and electrical peers over the same months) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText}`,
  arguments: [
    { h: 'A real franchise: leadership in every large category', p: `LG leads the offline market by value in washing machines (${n1(ms.ytdDec25.washingMachines)}%), refrigerators (${n1(ms.ytdDec25.refrigerators)}%) and TVs (26-27%), and dominates the premium end: ~60% of OLED TVs and ${n1(ms.ytdDec25.sideBySideRef)}% of side-by-side refrigerators. It reaches buyers through 36,847 outlets and 1,059 service centres, makes its own compressors and motors, and earned a 27-57% ROCE over FY21-FY26 (Screener basis). None of this is in doubt.` },
    { h: 'Earnings depend on the summer, the rupee and commodities', p: `EBITDA margin was 12.8% in FY25 (heatwave) and 9.8% in FY26 (cool summer, weak rupee); profit fell 24%. Q1FY27 recovered to 12.5%, but H&A, 74% of revenue, only held its margin flat at 11.5% after price rises. We model H&A at {{as.segments.0.marginPct.0|pct}} / {{as.segments.0.marginPct.1|pct}} / {{as.segments.0.marginPct.2|pct}} and total EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; the street's FY28 numbers need 11.8-12.5% or more.` },
    { h: 'Sri City and exports are real, but they cost before they pay', p: `The ₹5,000 cr third plant (compressors from Q3FY27, room ACs from Q4FY27) doubles capacity, raises localisation and feeds exports, which management wants to double. It also lifts depreciation from ₹396 cr in FY26 to ~₹{{F.dep.1|num}} cr in FY28E, absorbs the cash that would otherwise be paid out (no FY26 dividend) and pulls ROE down from 37% (FY24) to ~{{F.roe.2|pct0}} by FY29E. Royalty to the parent took ₹${n0(RP.royaltyFy26)} cr in FY26, ${n1(X.royaltyOfEbitda)}% of EBITDA.` },
    { h: 'Valuation: the price already assumes the street\'s best case', p: `At ₹${n2(price)} the stock trades at ${n1(X.fwdNow)}x our FY28E EPS and ${n1(X.sepNow)}x Sep-28E, above its ${n1(PEW.med)}x forward median since January and far above the ${n1(X.medOf(X.USED.map(s => X.P[s].pe)))}x trailing median of listed peers, which have de-rated. Our ${MULT.base}x is below the street's 45-50x and our EPS is below the street's; the target is ${Math.round((1 - V.tp / medTp) * 100)}% under the street median (₹${n0(medTp)}). EV/EBITDA (₹${n0(mv('ev').value)}) and the DCF (₹${n0(mv('dcf').value)}) are lower still. The parent must also sell at least another 10% to meet the public-shareholding rule.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance (parent)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): festive-season TV and washing-machine sales, and whether the H&A margin rises from last year\'s 8.2%.',
    'Sri City: AC compressor line (Q3FY27) and room-AC line (Q4FY27); the first capitalisation and the depreciation that follows.',
    'Any sale of shares by LG Electronics Inc. towards the 25% public-shareholding requirement (it holds 85%).',
    'Summer 2027: cooling products decide the March and June quarters; FY25 and FY26 show the range.',
    'The dividend decision for FY27 (none was paid for FY26) and export figures against the aim of doubling.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Appliances are three-quarters of revenue and peak in the summer quarters', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Home Appliances & Air Solution', values: SQ.map(q => q.haRev), fmt: 'num' }, { name: 'Home Entertainment', values: SQ.map(q => q.heRev), fmt: 'num' }], minLabel: 1000, source: 'Company earnings releases; Q1FY25 derived (FY25 less Q2-Q4)' },
      { type: 'line', title: 'Segment margins: appliances 4% to 14%, TVs 10% to 19%', unit: 'Segment result before depreciation, % of revenue', x: QL, series: [{ name: 'Home Appliances & Air Solution', values: SQ.map(q => q.haMargin), fmt: 'pct' }, { name: 'Home Entertainment', values: SQ.map(q => q.heMargin), fmt: 'pct' }], labels: 'last', source: 'Company earnings releases' },
    ] },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b])} cr in FY26, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: we forecast a recovery to ~12%, not a new high', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 17, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'hbar', title: 'No. 1 in every large category; dominant at the premium end', unit: 'Offline value market share (%)', x: ['OLED TVs', 'Microwave ovens', 'Side-by-side refrigerators', 'Washing machines', 'Refrigerators', 'Televisions', 'Room air conditioners'], series: [{ name: 'Share', values: [ms.ytdDec25.oledTv, ms.ytdSep25.microwave, ms.ytdDec25.sideBySideRef, ms.ytdDec25.washingMachines, ms.ytdDec25.refrigerators, ms.ytdSep25.tv, ms.ytdDec25.roomAC], fmt: 'pct' }], labels: 'all', source: 'Company presentations and calls (syndicate agencies): year to Dec-2025; TVs and microwaves year to Sep-2025' },
      { type: 'column', title: `EPS: ₹${n2(A.eps[0])} in FY20, ₹${n2(A.eps[b])} in FY26, ₹${n2(F.eps[2])} in FY29E`, unit: 'EPS (₹), on today\'s 67.88 cr shares', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (FY20-FY24 restated on today\'s share count); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(PEIPO.med)}x in the listing quarter, ${n1(PEW.med)}x median since January, ${n1(X.fwdNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdPe.map(x => sd(x[0]) + '-' + x[0].slice(2, 4)), maxTicks: 6, series: [{ name: 'Forward P/E', values: X.fwdPe.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in daily prices; FY27-28E EPS are GAM estimates (the step in Apr-2026 is the switch from FY27E to FY28E EPS)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n2(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports, 14-Aug to 22-Sep-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.parent, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
