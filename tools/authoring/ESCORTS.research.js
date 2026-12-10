// Escorts Kubota report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, tractors, construction equipment, Kubota and exports, moat, Q1FY27, earnings quality, ownership,
// governance, forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in ESCORTS.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./ESCORTS.ctx');
const { F, V, SQ, QL, EH, eh, n0, n1, price, mv, OWN, MULT, sectorDr, rating, medTp, epsSep, fwdNow, fwd27, A26, A25, Q1, T26, netCashSh, cashPctMcap, exPeCash } = X;
const P2 = require('./ESCORTS.part2'), P3 = require('./ESCORTS.part3'), P4 = require('./ESCORTS.part4'), P5 = require('./ESCORTS.part5'), P6 = require('./ESCORTS.part6');
const e26 = eh('FY26').exEps;

const cover = {
  headline: 'The cycle is in the price: a cash-rich tractor maker in the bottom quartile of its own multiple range',
  lead: `Escorts Kubota is India's #4 tractor maker (Farmtrac, Powertrac, Kubota; ~11% of the market) and the leader in pick-and-carry cranes, 54% owned by Japan's Kubota. FY26 was a record year (1,33,670 tractors, 13.0% EBITDA margin), but reported EPS of ₹218 includes the railway-sale gain: before one-offs it was ~₹${n0(e26)}. We forecast EPS of ₹${n0(F.eps[0])} / ₹${n0(F.eps[1])} / ₹${n0(F.eps[2])} for FY27-29E: flat in FY27 as commodity costs and a deficient monsoon (87% of normal) meet a high base. At ₹${n0(price)}, the 52-week low, the stock trades at ${n1(fwdNow)}x FY28E, against an own forward median of ${n1(OWN.med)}x since 2021 (EPS before one-offs, company share count); auto peers trade ${Math.abs(sectorDr).toFixed(1)}% below their five-year medians. **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** ~₹${n0(netCashSh)} a share (${Math.round(cashPctMcap)}% of the price) is net cash. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}, below the price, which tells us the target depends on the market paying its usual multiple for a cyclical. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The de-rating has run ahead of the earnings risk', p: `The stock fell 24% in a year and closed ${ X.ASOF_TXT } at its 52-week low. It now trades at ${n1(fwdNow)}x our FY28E EPS (${n1(fwd27)}x FY27E), the bottom quartile of its own forward history (25th percentile ${n1(OWN.p25)}x). Excluding net cash, the business trades at ~${n1(exPeCash)}x FY28E operating earnings. Our FY28E EPS (₹${n0(F.eps[1])}) is close to the street's (Motilal ₹139.5, BOB Caps ₹136.3, Bloomberg consensus ₹140.9).` },
    { h: 'But FY27 earnings will not grow', p: `Q1FY27 revenue rose 28% but EBITDA margin fell to 11.1% (material cost +358bp: steel, rubber, freight, a weaker rupee). Management expects another 1.5-2% of cost pressure in Q2. Apr-Aug tractor volumes were +20.5%, but Sep-Mar faces a GST-boosted base (industry +31% in Sep-Mar FY26) and a monsoon at 87% of normal. We model +{{as.volume.growth.0|n1}}% tractors, a {{F.ebitdaMargin.0|pct}} margin and EPS of ₹${n0(F.eps[0])} (FY26 ₹${n0(e26)} before one-offs).` },
    { h: 'Kubota is the long-term option, not this year\'s earnings', p: 'Kubota brings product (Kubota-brand tractors since the 2024 merger), engines, and an export channel that took ~60% of Escorts\' exports. But exports were only 5% of volume in FY26 and fell 11.6% in Apr-Aug 2026; the ~₹2,000 cr YEIDA greenfield plant (land allotted Mar-2026) contributes from FY28-29. Escorts also lost domestic share in FY26 (11.8% to 10.9%) before regaining 0.4pt in Q1FY27.' },
    { h: 'A third of the market value is cash, and it is not being returned', p: `Net cash was ~₹${n0(T26.net)} cr at Mar-2026 (Kubota's ₹1,873 cr of 2022 is still ~70% unspent, plus the ₹1,600 cr railway proceeds). It earns ~6.5% pre-tax, so group ROE is only ~11-12%. A buyback is constrained by the 68% promoter holding. This caps the multiple the market will pay, and is why we do not add any premium for the balance sheet.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (one-offs in reported profit)', v: 'AMBER' },
    { k: 'Governance (parent dealings, idle cash)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): how much of the 1.5-2% extra cost pressure was offset by price increases; festive retail.',
    'Monthly tractor volumes from October 2026 against the GST-lifted base (industry +31% in Sep-Mar FY26) and after a monsoon at 87% of normal.',
    'Rabi sowing, reservoir levels and minimum support prices; any reversal in steel and rubber prices from Q4FY27 (management\'s hope).',
    'Exports through Kubota\'s channel (North America from FY28) and progress on the YEIDA greenfield plant.',
    'Use of ~₹9,800 cr of net cash: payout, special dividends, or a buyback (constrained by the 68% promoter holding).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Tractors: a record 1.34 lakh in FY26; ~1.58 lakh by FY29E', unit: 'Tractors sold (domestic + exports)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Tractors', values: [94228, 103290, 114396, 115554, A26.tractors, ...F.volume.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Annual reports (FY24 restated for the Kubota JVs); Q4FY26 presentation; GAM estimates' },
      { type: 'stacked', title: 'Revenue mix: tractors ~69%, non-tractor agri 16%, construction 15%', unit: 'Revenue (₹ crore)', x: ['FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Tractors', values: [X.AS.build.base.tractorRev, ...X.bld.map(r => r.tr)].map(Math.round), fmt: 'num' }, { name: 'Non-tractor agri', values: [X.AS.build.base.nonTractorRev, ...X.bld.map(r => r.nt)].map(Math.round), fmt: 'num' }, { name: 'Construction equipment', values: [X.AS.build.base.ceRev, ...X.bld.map(r => r.ce)].map(Math.round), fmt: 'num' }], minLabel: 900, source: 'Q4FY26 presentation (segment revenue, 19:81 non-tractor:tractor); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: 13% through FY26, 11.1% in Q1FY27', unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.revenue * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 8, max: 15, source: 'Company presentations (consolidated)' },
      { type: 'column', title: 'Domestic market share: 11.8% (FY25) → 10.9% (FY26) → 10.5% (Q1FY27)', unit: 'Escorts share of domestic tractor industry (%)', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Share', values: [11.8, 10.9, 10.1, 10.5], fmt: 'pct' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { pair: [
      { type: 'column', title: `EPS before one-offs: ₹${n0(eh('FY25').exEps)} (FY25), ₹${n0(e26)} (FY26), ₹${n0(F.eps[2])} (FY29E)`, unit: 'EPS (₹)', x: ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Reported (company)', values: [eh('FY23').eps, eh('FY24').eps, eh('FY25').eps, eh('FY26').eps, ...F.eps].map(Math.round), fmt: 'num' }, { name: 'Before one-offs', values: [eh('FY23').exEps, eh('FY24').exEps, eh('FY25').exEps, e26, ...F.eps].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY22-FY26 (EPS notes, one-offs); GAM estimates' },
      { type: 'column', title: 'Net cash: ~₹9.8K cr at Mar-26, ~₹11K cr by FY29E', unit: 'Net treasury (₹ crore)', x: ['Mar-26 (AR)', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net treasury', values: [T26.net, ...F.treasury].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26; GAM estimates (engine counts leases as debt)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E (EPS before one-offs): ${n1(fwdNow)}x now vs ${n1(OWN.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS (x)', x: X.exSeries.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.exSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; company EPS before one-offs; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the price', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...X.ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...X.ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (May-Aug 2026) as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.tractors, P3.ce, P3.kubota, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
