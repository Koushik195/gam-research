// Happy Forgings report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, end markets, the heavy line, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in HAPPYFORGE.ctx.js; forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./HAPPYFORGE.ctx');
const { F, A, SA, SQ, QL, C, n0, n1, pc, pc1, price, mv, OWN, POST, SENS, sectorW, MULT, epsSep, rating, medTp, MO, MN, IS, sepNow, k, SEGS, SEGN, BL, bld } = X;
const P2 = require('./HAPPYFORGE.part2'), P3 = require('./HAPPYFORGE.part3'), P4 = require('./HAPPYFORGE.part4'), P5 = require('./HAPPYFORGE.part5'), P6 = require('./HAPPYFORGE.part6');
const r10 = v => Math.round(v / 10) * 10;

const cover = {
  headline: 'India\'s best-margin forger, priced for the order book and a re-rating: we initiate at SELL',
  lead: `Happy Forgings makes heavy forged and machined crankshafts and axle parts in Ludhiana for trucks, tractors, industrial engines and cars. It earns the best margins in Indian auto components (EBITDA 30.4% in FY26, 31.3% in Q1FY27), has net cash and funds its growth itself. Q1FY27 was a record (revenue +27%, PAT +39%), and a ~₹650 cr line for parts up to 3 tonnes (gensets, data centres, energy) starts earning in FY28. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, below the street. The street values the stock on **P/E** (Motilal Oswal 38x Sep-28E, MNCL 37x Jun-28E). Listed in Dec-2023, its own forward P/E median since Jul-2024 is ${n1(OWN.med)}x; cut by the ${pc1(sectorW)} same-window auto-component move that gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The stock re-rated in 2026 (flagged): even the post-Apr-2026 median (${n1(POST.med)}x, no sector move) gives ₹${n0(r10(SENS.postNoMove * epsSep.base))}. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. Street median ₹${n0(medTp)}.`,
  arguments: [
    { h: 'A genuinely good business', p: `Gross margin ~60% and EBITDA margin 27-31% for six years, 89-90% of sales fully machined, no debt to speak of (net cash ~₹91 cr at Mar-2026), operating cash flow 94% of EBITDA in FY26 and no acquisitions. The governance record is clean and promoter pay modest (~2% of PBT).` },
    { h: 'Growth is moving to industrials and PV', p: `Industrials (+~50%) and PV (+70%+) led Q1FY27 and are ~70% of a ~₹950 cr order book. We model revenue +{{F.salesGrowth.0|n1}}% / +{{F.salesGrowth.1|n1}}% / +{{F.salesGrowth.2|n1}}% and margins {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}} (solar from FY28). Motilal Oswal is ~${Math.round((MO.revenue.FY29E / F.sales[2] - 1) * 100)}% higher on FY29E revenue: we ramp the order book and the heavy line more slowly.` },
    { h: 'But returns are falling while capacity is built', p: 'Forging utilisation has been 57-59% for three years; ROCE fell from 26% (FY23) to 18% (FY26) and ROE to 15%. FY27 capex of ₹450-500 cr and ~₹800 cr over two years go into plant that earns from FY28. Exports (~28% of revenue incl. deemed) are still weak, and CV plus tractors are ~65% of sales.' },
    { h: 'The price already pays for all of it', p: `At ₹${n0(price)} the stock trades at ${n1(sepNow)}x our Sep-28E EPS (~${Math.round(X.trailPe)}x trailing), having doubled in a year on ~30% earnings growth. Its own forward P/E since mid-2024 had a median of ${n1(OWN.med)}x and 75th percentile ${n1(OWN.p75)}x. The street's 37-38x on higher EPS (₹${n0(MN.tp)}-${n0(MO.tp)}) is a re-rating we cannot derive; ~3.5% of the company must also be sold by the promoters to meet the public-float rule.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): full benefit of the OEM price increases; do CV exports recover after Q1\'s transit delays?',
    'Promoter sale to meet the 25% minimum public shareholding (three years from the Dec-2023 listing, on our reading of the rule).',
    'Heavy-line trials (Q3FY27) and first output (Q4FY27); captive solar generation from ~Jan-2027.',
    'Conversion of the ~₹950 cr order book: named industrial and PV export programmes starting in FY28.',
    'Indian CV and tractor demand after two strong years; US/Europe truck and tractor markets.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], fyE = ['FY27E', 'FY28E', 'FY29E'], ai = y => A.labels.indexOf(y);
const epsS = [...yrs.map(y => A.eps[ai(y)]), ...F.eps].map(v => Math.round(v * 10) / 10);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `EPS 3.3x in five years; we see ₹${n1(F.eps[2])} by FY29E`, unit: 'EPS (₹)', x: [...yrs, ...fyE], series: [{ name: 'EPS', values: epsS, fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'EBITDA margin above 30% for four quarters', unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.rev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 25, max: 34, source: 'Screener.in quarterly results' },
    ] },
    { pair: [
      { type: 'column', title: 'Volume and realisation both rising', unit: 'Finished-goods volume (tonnes)', x: SA.map(a => a.fy), series: [{ name: 'Volume', values: SA.map(a => a.volumeMT), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation' },
      { type: 'column', title: `Our build: industrials and PV from 20% to ${Math.round(X.share('industrial')[2] + X.share('pv')[2])}% of revenue`, unit: 'Revenue (₹ crore)', x: ['FY26', ...fyE], series: SEGS.map((s, i) => ({ name: SEGN[s], values: [BL.base[s], ...bld.map(r => r[s])].map(Math.round), fmt: 'num', ...(i === 4 ? { color: '#7a5195' } : {}) })), labels: 'none', source: 'Q4FY26 call (FY26 mix); GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Capex steps up again for the heavy line', unit: '₹ crore', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...fyE], series: [{ name: 'Capex', values: [...yrs.map(y => A.capex[ai(y)]), ...F.capex].map(Math.round), fmt: 'num' }, { name: 'Cash from operations', values: [...yrs.map(y => A.cfo[ai(y)]), ...F.cfo].map(Math.round), fmt: 'num' }], labels: 'none', source: 'Screener.in; GAM estimates (engine working capital)' },
      { type: 'line', title: 'Forging capacity 2.2x since FY21, utilisation ~59%', unit: 'Forging utilisation (%)', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Forging', values: Object.values(C.business.capacity.forgingUtilPct), fmt: 'pct0' }, { name: 'Machining', values: Object.values(C.business.capacity.machiningUtilPct), fmt: 'pct0' }], labels: 'all', min: 40, max: 100, source: 'Q1FY27 investor presentation' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(sepNow)}x Sep-28E now vs a ${n1(OWN.med)}x median since Jul-2024`, unit: 'Price ÷ next full-year EPS (x), weekly', x: X.fwdPe.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdPe.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS; GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [`${MO.broker} (Sep-26)`, `${IS.broker} (Aug-26)`, `${MN.broker} (Aug-26)`, 'GAM (base)'], series: [{ name: 'Target', values: [MO.tp, IS.tp, MN.tp, X.V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes standing on 30-Sep-2026; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.markets, P3.heavy, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
