// Marico report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, copra tailwind
// test, Parachute, hair oils and Saffola, new businesses, International, moat, Q1FY27, earnings quality, ownership,
// governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in MARICO.ctx.js. Forecast and
// valuation figures are live tokens ({{...}}) or computed from the model. As of 30-Sep-2026.
const X = require('./MARICO.ctx');
const { F, V, SC, SA, SQ, QL, n0, n1, pc1, price, mv, MULT, FM, sAllWk, epsSep, rating, ST, peFY28, peSep28, SET_FACTOR, ownDr, derate, USED, shortName, shortDate, medTp, streetEps, T26, C } = X;
const P2 = require('./MARICO.part2'), P3 = require('./MARICO.part3'), P4 = require('./MARICO.part4'), P5 = require('./MARICO.part5'), P5b = require('./MARICO.part5b'), P6 = require('./MARICO.part6');
const PEAK = 870.65, fromPeak = (price / PEAK - 1) * 100, Q1 = C.q1fy27;

const cover = {
  headline: `Copra relief and volume growth are real, but Marico trades at its own five-year P/E while FMCG has de-rated ~29%: at ${MULT.base}x Sep-28E EPS it is worth {{dcf.tp|inr}}. ${rating}`,
  lead: `Marico owns Parachute coconut oil (~59% of the rigid-pack market), India's leading value-added hair oils (Parachute Advansed, Nihar; ~29% share) and Saffola, with ₹13,478 cr of FY26 revenue (restated), 24% from Bangladesh, Vietnam, the Middle East and Africa, and a fast-growing set of foods, premium personal-care and bought-in digital brands. FY26 revenue grew 26% on copra-driven price rises while the EBITDA margin fell to 17.3%; Q1FY27 marked the turn (India volume +11%, EBITDA +25%). At ₹${n0(price)} (${Math.abs(Math.round(fromPeak))}% below its July high) the stock trades at ${n1(peFY28)}x FY28E EPS (${n1(peSep28)}x Sep-28E), close to its ${n1(FM.median)}x forward median since 2021, while the other FMCG names trade ${Math.abs(SET_FACTOR)}% below theirs. The street values Marico on **P/E (45-50x FY28E)**. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E; FY28E is ${Math.abs(Math.round((F.eps[1] / streetEps('FY28E') - 1) * 100))}% below the median of the broker estimates we could read (₹${n1(streetEps('FY28E'))}). Applying **${MULT.base}x to Sep-28E EPS of ₹${n1(epsSep.base)}** (Marico's ${n1(FM.median)}x forward median × the FMCG sector factor of ${(1 + SET_FACTOR / 100).toFixed(4)}) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The copra down-cycle is a gift, and Marico is using it', p: `Copra fell ~35% from its peak. Marico cut Parachute prices ~10% on large packs, won 400bp of volume share (59%) and grew India volumes ${Q1.indiaVol}%, the most in 20 quarters; gross margin is recovering (${Q1.grossMargin}% in Q1FY27 from 42.1% in Q2FY26). We model EBITDA +20% in FY27E and a {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}} margin path.` },
    { h: 'But FY26 growth was price, and it reverses', p: 'FY26 revenue grew 26% with Parachute volumes down ~2%: it was copra passing through. As Parachute prices fall and last year\'s hikes anniversarise, India revenue growth slows from 21% in Q1 to ~13% for FY27E and ~10% after; crude-linked inputs (liquid paraffin, HDPE +65-97%) and higher advertising absorb much of the copra gain. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}.' },
    { h: 'Diversification is being bought; part of the bill never hits the P&L', p: `Foods, premium personal care and digital-first brands are ~23% of India revenue, growing 25-40%. But Marico paid ~₹830 cr for stakes in FY26-27, still owes ₹${n0(T26.obligationTotal)} cr to buy out the minorities of Plix, Cosmix and 4700BC, revalued those obligations up by ₹1,650 cr through equity in FY25-26, and cut its payout from 85% to ~29%.` },
    { h: 'Valuation: the sector de-rated, Marico did not', p: `Marico's trailing P/E is ${pc1(ownDr)} vs its five-year median; the other ten FMCG-set names are ${Math.abs(SET_FACTOR)}% below theirs. Our house rule applies the sector move to Marico's ${n1(FM.median)}x forward median: ${MULT.base}x, {{dcf.tp|inr}}. The brokers' ₹900-1,050 (45-50x) assume Marico keeps its premium; the EV/EBITDA cross-check and a DCF at an 11.3% cost of equity (₹${n0(mv('dcf').value)}) say the price is ahead of value.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Governance', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): gross margin as dearer crude-linked inputs reach the P&L; Parachute volumes after the price cut; how fast India revenue growth slows.',
    'Copra (El Niño, the monsoon) and crude-linked inputs (liquid paraffin, HDPE) after the West Asia conflict.',
    'The ₹1,108 cr current buy-out obligation (Plix), any further remeasurement, and new acquisitions.',
    'FY27 interim dividend: whether the payout recovers from ~29%.',
    'CEO succession: Saugata Gupta\'s term runs to Mar-2028.',
  ],
};

const sortedPeers = [...USED].sort((a, c) => derate[c] - derate[a]);
const volX = ['FY25', 'Q1FY26', 'FY26', 'Q4FY26', 'Q1FY27'], volV = [5, 9, 8, 9, 11];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Revenue +23% in Q1FY27: India +21%, International +29% in rupees', unit: 'Segment revenue (₹ crore; FY26 quarters restated)', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'India', values: [Q1.q1fy26.india, Q1.q4fy26.india, Q1.india], fmt: 'num' }, { name: 'International', values: [Q1.q1fy26.intl, Q1.q4fy26.intl, Q1.intl], fmt: 'num' }], minLabel: 500, source: 'Q1FY27 results filing and deck (4-Aug-2026)' },
      { type: 'column', title: 'India volume growth: 5% (FY25) → 11% (Q1FY27), a 20-quarter high', unit: 'Underlying volume growth YoY (%)', x: volX, series: [{ name: 'India volume', values: volV, fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', source: 'AR FY25-26; information updates' },
    ] },
    { pair: [
      { type: 'line', title: 'The copra cycle in the margins: gross 52% → 42% → 47%', unit: '% of revenue', x: QL, series: [{ name: 'Gross margin', values: SQ.map(q => q.grossMarginPct), fmt: 'pct' }, { name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMarginPct), fmt: 'pct' }], labels: 'all', min: 12, max: 56, source: 'Screener.in; company decks' },
      { type: 'column', title: 'EPS: ~8% a year FY21-26, ~16% a year on our numbers to FY29E', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peFY28)}x now vs a ${n1(FM.median)}x median since 2021`, unit: 'Price ÷ next full-year EPS (x)', x: sAllWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sAllWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 28, lines: [{ v: FM.median, text: `Median ${n1(FM.median)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS; GAM estimates FY27-28E' },
      { type: 'hbar', title: `FMCG de-rated ${Math.abs(SET_FACTOR)}%; Marico ${pc1(ownDr)}`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'Marico'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => Math.round(derate[s] * 10) / 10), Math.round(ownDr * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Marico', source: 'Screener.in P/E series; asof-peers.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.filter(s => s.tp).map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.filter(s => s.tp).map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (Jul-Aug 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['Bear case', 'DCF', 'GAM target', 'EV/EBITDA', 'Bull case', 'CMP'], series: [{ name: 'Value', values: [SC.bear.tp, Math.round(mv('dcf').value), V.tp, Math.round(mv('ev').value), SC.bull.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.parachute, P3.hairOils, P3.newBiz, P3.intl, P3.moat, p.financials, p.margins, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5b.valuationMore] }, P5b.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
  _unused: { medTp, SA },
};
