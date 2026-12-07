// LT Foods report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// basmati, organic & ready meals, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, risks,
// glossary, statement notes). Shared inputs in LTFOODS.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}})
// or computed from the model. As of 30-Sep-2026.
const X = require('./LTFOODS.ctx2');
const { F, V, SC, A, b, n0, n1, n2, pc1, price, mv, MULT, HB, HW, WIN, WMOVE, SENS, FM, rating, withTp, medTp, shortDate, SET, derate, shortName, SET_PE, k, epsSep, val, fy26, fy25, SEGF, YRS, peFY28, peSep28, ownDr, epsRep, epsCagrFwd, C, D, mosl, geo, streetAtOurs, krblMove, P } = X;
const P2 = require('./LTFOODS.part2'), P2B = require('./LTFOODS.part2b'), P3 = require('./LTFOODS.part3'), P3B = require('./LTFOODS.part3b'), P4 = require('./LTFOODS.part4'), P4B = require('./LTFOODS.part4b'), P5 = require('./LTFOODS.part5'), P5B = require('./LTFOODS.part5b'), P6 = require('./LTFOODS.part6');
const OH = D.ownership;

const cover = {
  headline: 'A good rice franchise valued like a consumer brand: on the house five-year rule the multiple falls to {{as.valuation.blend.methods.0.multiple.base|n1}}x and the target to {{dcf.tp|inr}}; the stock re-rated in 2024, and even post-break windows sit below the price on our earnings',
  lead: `LT Foods sold ₹${n0(fy26.totRev)} cr of basmati and specialty rice, organic ingredients and ready meals in FY26: Royal (60%+ of US basmati imports), Daawat (#2 in India, 23% share), Golden Star (#1 US jasmine, 100% owned since May-2025). Basmati is 89% of revenue at a ~12-13% EBITDA margin; organic (5.8%) and ready meals (loss-making) are being rebuilt. Revenue grew 26% in FY26 but EPS only 3% (₹18.01), as tariffs, Gulf freight, organic remodelling, depreciation and supplier-funding interest absorbed the growth; Q1FY27 repeated the pattern (revenue +28%, profit +9%). We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E (~${Math.round(epsCagrFwd)}% a year), 16-19% below the street for FY28E. Both brokers value it on **P/E, 17x FY28E**, so we do too. LT Foods' median one-year-forward P/E since April 2021 is ${n1(HB.med)}x; the FMCG set, which we use for names outside it because KRBL alone is too thin a peer set, trades 28.3% below its five-year medians: **${MULT.base}x Sep-28E EPS of ₹${n2(epsSep)} gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The flag: that median spans a re-rating from ~6x (FY23-24) to ~19x since 2024; on the post-break window since April 2024 (${n1(HW.apr24.med)}x × the set's same-window move) the value is ~₹${n0(val(SENS.apr24))}, still below the price. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Royal is a real franchise; basmati is still a crop', p: `Royal and Golden Star lead their US categories and Daawat is #2 in India, which is why LT earns ~20% on capital. But margins still follow paddy: ~12-13% in basmati, a 2026 crop ~20% dearer, Gulf freight it could not pass on. We model basmati at ${X.AS.segments[0].marginPct.join(' / ')}%.` },
    { h: 'Growth has been flattered; earnings have not followed', p: `FY26 revenue +26% was +19% without US tariffs, and basmati's +29% included ₹495 cr from Golden Star. EPS rose 2% and 3% in FY25-26. We expect a return to ~${Math.round(epsCagrFwd)}% EPS growth, not the street's ~30%.` },
    { h: 'A capital-hungry model', p: 'A year of rice in stock (₹2,560 cr at Jun-26 cost) means ~₹35 of working capital for every ₹100 of growth: FY24-26 left almost no free cash after capex, deals, leases and dividends; interest rose with supplier funding.' },
    { h: 'Valuation: the rule vs the re-rating', p: `At ${n1(peFY28)}x FY28E the stock is ${Math.round(ownDr)}% above its ${n1(HB.med)}x five-year median while the FMCG set is 28.3% below its own. The rule gives ${MULT.base}x and {{dcf.tp|inr}}; the post-2024 window gives ~₹${n0(val(SENS.apr24))}; the street's 17x on our EPS ~₹${n0(val(17))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): basmati margin as dearer stock and Gulf freight meet; organic margin against the 7-8% exit target.',
    'The 2026 basmati harvest (Oct-Dec): paddy prices opened ~20% higher; LT\'s buying and pass-through.',
    'US trade: the 10% Section 301 duty, any change to it, and the IEEPA tariff refunds LT is pursuing.',
    'Strait of Hormuz and Gulf freight: Europe and Middle East margins were negative in Q1FY27.',
    'Working capital and finance cost at the half-year (inventory days 187 at Jun-26).',
    'Madhya Pradesh High Court ruling on the ₹265 cr insurance decree (±₹130 cr).',
    'Texas warehouse (Jan-2027) and the doubled US ready-to-heat capacity.',
  ],
};

const segRevs = key => [Math.round(fy25[`${key}Rev`]), Math.round(fy26[`${key}Rev`]), ...SEGF[key].revenue.map(Math.round)];
const EPSX = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const sortedPeers = [...SET].sort((a, c) => derate[c].pe - derate[a].pe);
const FS = FM.series;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Revenue by business: basmati is nine-tenths now and still ~88% in FY29E', unit: 'Revenue (₹ crore); FY25 partly derived, FY26 reported, FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [['bsr', 'Basmati & specialty rice'], ['ofi', 'Organic foods & ingredients'], ['rth', 'RTH & RTC']].map(([kk, nm]) => ({ name: nm, values: segRevs(kk), fmt: 'num' })), minLabel: 1e9, source: `Q4FY26 presentation; CRISIL; GAM. FY29E: basmati ₹${n0(SEGF.bsr.revenue[2])} cr, organic ₹${n0(SEGF.ofi.revenue[2])} cr, RTH ₹${n0(SEGF.rth.revenue[2])} cr` },
      { type: 'column', title: `EPS: doubled in FY21-24, flat in FY24-26; we forecast ~${Math.round(epsCagrFwd)}% a year, the street ~30%`, unit: 'EPS (₹); FY27-29E = GAM', x: [...EPSX, ...YRS], series: [{ name: 'EPS', values: [...EPSX.map(fy => epsRep[2000 + +fy.slice(2)]), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM' },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue grew 26% in FY26, but ~7 points were US tariffs passed into price', unit: 'FY26 revenue growth (%), company presentation', x: ['Group', 'Group ex-tariffs', 'Basmati', 'N. America', 'N. Am. normalised'], series: [{ name: 'Growth', values: [26, 19, 29, 53, 8], fmt: 'pct0' }], labels: 'all', source: 'Q4FY26 presentation (normalised North America excludes tariffs and Golden Star)' },
      { type: 'column', title: 'Segment margins: basmati steady at 11-13%, organic down from 10% to 4%', unit: 'Segment EBITDA margin (%), company basis', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Basmati', values: X.SQ.map(q => q.bsrMarginPct), fmt: 'pct' }, { name: 'Organic', values: X.SQ.map(q => q.ofiMarginPct), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~6x until 2024, ~16-23x since; five-year median ${n1(HB.med)}x`, unit: 'Price ÷ next full-year EPS (x), every 5th weekly close (house series)', x: FS.map(x => x[0]), series: [{ name: 'Forward P/E', values: FS.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: HW.apr24.med, text: `Since Apr-24 ${n1(HW.apr24.med)}x`, color: '#16a08a' }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; GAM estimates FY27-28E' },
      { type: 'hbar', title: `The FMCG set trades ${Math.abs(SET_PE)}% below its five-year P/E medians; KRBL ${Math.abs(krblMove.pe)}% below; LT Foods ${Math.round(ownDr)}% above`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%); LT Foods on forward P/E (FY28E)', x: [...sortedPeers.map(shortName), 'KRBL', 'LT Foods (forward)'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => derate[s].pe), derate.KRBL.pe, Math.round(ownDr * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'LT Foods (forward)', source: 'Screener.in P/E series; asof-peers.js; sector-factor.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...withTp.map(s => `${s.broker} (${shortDate(s.date)})`), 'Street 17x on GAM EPS', 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), Math.round(streetAtOurs), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Motilal Oswal (1-Aug-2026); Geojit (19-Aug-2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks, post-break window and scenarios', unit: '₹ per share', x: ['Bear case', 'GAM target', 'EV/EBITDA cross-check', 'DCF', 'Post-break window (Apr-24)', 'Bull case', 'CMP'], series: [{ name: 'Value', values: [SC.bear.tp, V.tp, Math.round(mv('ev').value), Math.round(mv('dcf').value), val(SENS.apr24), SC.bull.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2B.industry, P2B.tailwind, P3.basmati, P3B.organic, P3B.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4B.governance, P4B.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
