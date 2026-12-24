// Trident report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, home textiles, yarn and paper, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in TRIDENT.ctx.js; forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json.
const X = require('./TRIDENT.ctx');
const { C, F, V, SG, n0, n1, n2, pc, pc1, price, OWN, OWN_12M, MULT, SENS, sectorMv, rating, medTp, fwdEvNow, fwdEv27, fwdPe, evRows, ST, nd27, ebSep, atMult, up, ND, NDY, TP, RAWMULT, USED, evMove, shortName, need, mv } = X;
const P2 = require('./TRIDENT.part2'), P3 = require('./TRIDENT.part3'), P4 = require('./TRIDENT.part4'), P5 = require('./TRIDENT.part5'), P6 = require('./TRIDENT.part6');
const SA = SG.annual, QS = SG.quarterly, yrs = SA.map(a => a.fy);
const r1 = v => Math.round(v * 10) / 10;
const low = [SENS.m30, SENS.m12, SENS.mofsl].map(m => atMult(m)), dcfV = mv('dcf').value;

const cover = {
  headline: `Cheap on any multiple the market has paid, but the house rule's ₹${n0(V.tp)} leans on 2021-2024: ${rating}, and read the target with care`,
  lead: `Trident spins cotton yarn, makes towels and bed sheets for large US retailers and runs a wheat-straw paper mill; 54% of sales are exported and 38% go to the US. Profit has been flat for four years: EBITDA of ₹${n0(C.fy26.ebitdaScreener)} cr in FY26 against ₹1,520 cr in FY22, with towel and sheet plants 63% and 47% full. We forecast EPS of ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} for FY27-29E. The house rule (own forward EV/EBITDA since Apr-2021 × the sector's move) gives ${MULT.base}x Sep-28E EBITDA less net debt: ₹${n0(V.tp)}, ${pc1(TP.upRounded)} from ₹${n2(price)}. The street's targets are ₹28 and ₹29 and our DCF is ₹${n1(dcfV)}.`,
  arguments: [
    { h: 'The stock is priced below every multiple the market has paid for it', p: `₹${n2(price)} is ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA, and ${n1(fwdPe)}x FY28E EPS. The forward EV/EBITDA median was ${n1(OWN.med)}x since Apr-2021 and ${n1(OWN_12M)}x over the last 12 months; MOFSL uses 12x. The price needs ${n1(need.mult)}x. On our earnings every one of these gives more than 15% upside, so the BUY does not depend on which is right.` },
    { h: 'The target does depend on it, and we say so', p: `The rule's ${n2(OWN.med)}x × ${pc1(sectorMv)} = ${n2(RAWMULT)}x, rounded to ${MULT.base}x, gives ₹${n2(TP.unroundedAtRoundedMult)} unrounded (${pc1(TP.upUnrounded)}; BUY with or without rounding). But the 16-23x of 2021-2024 was paid when the shareholder count rose from 5.5 lakh to 21 lakh and the price reached ₹65, for a recovery that did not come. On the windows since April 2024 and on MOFSL's 12x the value is ₹${n0(Math.min(...low))}-${n0(Math.max(...low))}. We publish on the rule and flag it for the method review.` },
    { h: 'Earnings: a modest recovery, with the first quarter flattered', p: `Q1FY27 EBITDA was ₹${n0(C.q1fy27.ebitdaScreener)} cr (16.8%), but yarn made 52% of segment profit on what Crisil calls a "large inventory benefit", towel revenue rose 1% and bed sheets fell 2%. We assume margins of ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')} against 13.0% in FY26 and revenue of ₹${F.sales.map(n0).join(' / ')} cr. Our FY27E EBITDA is within 1% of MOFSL's; FY28E is ${n0((1 - F.ebitda[1] / 1209) * 100)}% below.` },
    { h: 'Governance is the mark against', p: `The company sold 63.95% of Trident Global Corp for ₹36.55 cr in September 2023 and bought 30.42% of it, a related party, for ₹250 cr in September 2025, "based on independent valuation" (AR FY26). On our arithmetic that is about ten times the earlier value before the new money. There are no earnings calls, utilisation is no longer published, a 5% option plan was approved in July 2026 and the CFO left in May. Depreciation fell ₹49 cr in FY26 without a stated reason. We mark governance RED.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (clean audit; depreciation down ₹49 cr unexplained; Q1 inventory gain in yarn)', v: 'AMBER' },
    { k: 'Governance (₹250 cr into a related party sold two years earlier for far less; no earnings calls; 5% ESOP)', v: 'RED' },
    { k: 'Predictability (margin 8.6% to 17.1% within FY26; cotton, US duty, incentives)', v: 'RED' },
    { k: 'Earnings momentum (Q1FY27 revenue +4.7%, profit +13%, helped by yarn and lower depreciation)', v: 'AMBER' },
    { k: 'Competitive position (integrated and low-cost; no pricing power; plants half-empty)', v: 'AMBER' },
    { k: 'Balance sheet (net debt about 1.1x EBITDA; CARE AA, Crisil AA)', v: 'GREEN' },
    { k: `Valuation (${n1(fwdEvNow)}x FY28E EBITDA; below its 12-month median of ${n1(OWN_12M)}x and MOFSL's 12x; DCF below the price)`, v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the margin holds without the yarn inventory gain, and whether towel and bed-sheet revenue grows on the low base of late 2025.',
    'India-US trade agreement: signature and the duty rate (10% under Section 301 since 24-Jul-2026).',
    'RoSCTL and other export incentives beyond 31-Dec-2026.',
    'Use of the ₹500 cr debenture approval, and any further investment in related parties.',
    'UK orders under the FTA in force since 15-Jul-2026.',
    'Cotton prices in the new season (from October).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fl = QS.filter(q => q.screenerEbitda);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: FY26 was below FY22; we see about 8% a year from here', unit: 'Revenue from operations (₹ crore)', x: [...yrs, ...F.years], series: [{ name: 'Revenue', values: [...SA.map(a => a.sales), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA margin: 21.7% in FY22, 13-15% since; we assume 14.5-14.8%', unit: 'Operating profit ÷ revenue (%, Screener basis)', x: [...yrs, ...F.years], series: [{ name: 'Margin', values: [...SA.map(a => a.screenerMargin), ...F.ebitdaMargin.map(r1)], fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹136 cr under the 50% duty, ₹300 cr in Q1FY27', unit: 'EBITDA (₹ crore, Screener basis)', x: fl.map(q => q.q), series: [{ name: 'EBITDA', values: fl.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Q1FY27 segment profit: yarn up, towels down', unit: 'Segment EBIT (₹ crore)', x: ['Yarn', 'Towels', 'Bed sheets', 'Paper'], series: [{ name: 'Q1FY26', values: ['yarnEbit', 'towelEbit', 'bedEbit', 'paperEbit'].map(k => Math.round(QS.find(q => q.q === 'Q1FY26')[k])), fmt: 'num' }, { name: 'Q1FY27', values: ['yarnEbit', 'towelEbit', 'bedEbit', 'paperEbit'].map(k => Math.round(QS.find(q => q.q === 'Q1FY27')[k])), fmt: 'num' }], labels: 'all', source: 'NSE integrated filings (Q1FY26 from the standalone segment note)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, ${n1(fwdEvNow)}x now; the level broke in 2025`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple ${MULT.base}x` }], source: 'Screener.in prices and balance sheets; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: `Textile peers' EV/EBITDA vs their five-year medians: median ${pc1(sectorMv)}`, unit: '% vs own five-year median (trailing EV/EBITDA, 30-Sep-2026)', x: USED.map(shortName), series: [{ name: 'Move', values: USED.map(s => r1(evMove[s])), fmt: 'pct' }], labels: 'all', source: 'Screener.in files of each peer at the NSE close on 30-Sep-2026; set fixed in the Alok Industries report' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Value per share at different multiples of Sep-28E EBITDA', unit: `₹ per share; CMP ₹${n2(price)}`, x: [`House rule ${MULT.base}x`, `Own median ${SENS.ownOnly}x`, `From Apr-2024 ${SENS.m30}x`, `Last 12 months ${SENS.m12}x`, 'MOFSL 12x', `Price implies ${n1(need.mult)}x`], series: [{ name: '₹/share', values: [atMult(MULT.base), atMult(SENS.ownOnly), atMult(SENS.m30), atMult(SENS.m12), atMult(12), r1(price)], fmt: 'inr' }], labels: 'all', highlight: `House rule ${MULT.base}x`, source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street, the DCF and the price`, unit: '₹ per share', x: [...ST.map(s => s.broker), 'GAM DCF', 'Share price', 'GAM (base)'], series: [{ name: '₹', values: [...ST.map(s => s.tp), r1(dcfV), r1(price), V.tp], fmt: 'inr1' }], labels: 'all', highlight: 'GAM (base)', source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.core, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
