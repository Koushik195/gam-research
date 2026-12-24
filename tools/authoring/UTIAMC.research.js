// UTI AMC report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in UTIAMC.ctx.js (ctx1 / ctx2).
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./UTIAMC.ctx');
const { SYM, C, F, V, A, b, n0, n1, pc, Q1, price, mv, pem, HPE, peNow, peSep, rating, ST, medAll, sectorPe, drPe, AMC, CM, fwdPeChart, shortDate, YRS, SQ, VAR, VAR2, VAR3, epsSep28, coreSep28, cashSep28, shortName, revCagr, sh } = X;
const P2 = require('./UTIAMC.part2'), P3 = require('./UTIAMC.part3'), P4 = require('./UTIAMC.part4'), P4b = require('./UTIAMC.part4b'), P5 = require('./UTIAMC.part5'), P6 = require('./UTIAMC.part6');
const P = C.profile, cmv = VAR[3], selfV = VAR[7], noMove = VAR.at(-1), l12 = VAR[2], cc = VAR2[0], ccOwn = VAR2[1], mkt = VAR2[3], emk = VAR2[4], pl = VAR2[5], mosl = VAR2[6];
const mixTot = Object.values(P.mixJun26).reduce((s, v) => s + v, 0), mixPct = k => Math.round(P.mixJun26[k] / mixTot * 1000) / 10;
const trEps = epsSep28 - coreSep28, trPs = (A.cash[b] + A.investments[b] - A.borrowings[b]) / sh;

const cover = {
  headline: 'A cheap fund house losing share: the rule says BUY, and we would underwrite ~₹1,130',
  lead: `UTI AMC runs India's oldest mutual-fund franchise (QAAUM ₹${n0(P.qaaumBn)} bn, ${P.share}% of the industry, down from ${P.sharePrev.toFixed(2)}% a year earlier) and, through UTI Pension Fund, manages ${P.npsShare}% of NPS assets, with no promoter, no debt and ₹4,671 cr of investments at Jun-2026 (~₹${n0(4671 / sh)} a share, ~${Math.round(4671 / sh / price * 100)}% of the price). On 30-Sep-2026 it traded at ${n1(peSep)}x Sep-28E EPS against a forward median of ${n1(HPE.med)}x since Apr-2021; its trailing P/E was ${pc(drPe[SYM])} against its five-year median while the listed AMCs were ${pc(sectorPe)}. The street values it on **core earnings plus the investment book (13x core plus cash, 24x core, a DCF)**. The house rule takes its own forward median times the AMCs' move: **${pem.base}x Sep-28E EPS of ₹${n1(epsSep28)} gives {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${n1(price)}), ${rating}**, above all ${ST.length} brokers (median ₹${n0(medAll)}). **Flag:** UTI de-rated against its peers as it lost share, so the sector move overstates what it will get. **What we would underwrite: UTI's own move, ${selfV.mult}x and ₹${n0(selfV.tp)} (${pc(selfV.up)}, still a ${selfV.rating})**; core P/E plus cash with its own move gives ₹${n0(ccOwn.tp)}. A HOLD needs PL's 13x core plus cash (₹${n0(pl.tp)}) or today's multiple to hold (₹${n0(mkt.tp)}). DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Losing share where the fees are', p: `QAAUM share ${P.sharePrev.toFixed(2)}% → ${P.shareMar26}% → ${P.share}% (Jun-25, Mar-26, Jun-26). Active equity QAAUM was flat in a year (₹${n0(P.mixJun26.Equity / 100)} bn) while the industry grew ${P.industryGrowth}%; growth came from ETFs and index funds (${mixPct('ETFs and index')}% of QAAUM, ~${P.yields['ETFs and index']} bps) and cash funds. The MF fee yield fell from 33.6 to 31.0 bps in a year (our arithmetic on Q1 fees).` },
    { h: 'A good second business, and a lower cost base', p: `UTI Pension Fund manages ₹${n0(P.npsAumCr / 100)} bn of NPS money (${P.npsShare}% share) and earned ₹${n0(C.fy26.pfl)} cr in FY26 (+13%); revenue +14% in Q1FY27. The Q3FY26 voluntary retirement scheme (₹${n1(C.fy26.exceptional)} cr exceptional) cut the employee run-rate to ~₹122-130 cr a quarter. We model EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}} (42.2% in FY26).` },
    { h: 'Reported EPS is a treasury number', p: `Treasury income swung from +₹169 cr (Q1FY26) to −₹148 cr (Q4FY26) to +₹207 cr (Q1FY27). Of our Sep-28E EPS of ₹${n1(epsSep28)}, ~₹${n1(trEps)} is a 7.5% return on the book; core EPS is ₹${n1(coreSep28)}. A P/E on reported EPS values the ₹${n0(cashSep28)}-a-share book at ~${n1(trEps * pem.base / cashSep28)}x its value: generous, which is why we show the core-plus-cash form next to the target.` },
    { h: 'Why we are above the street', p: `Mostly the multiple. ${pem.base}x is the own median (${n1(HPE.med)}x) lifted by the AMCs' ${pc(sectorPe)} re-rating, which UTI did not share (${pc(drPe[SYM])}). On our earnings, Emkay's ~18x gives ₹${n0(emk.tp)}, MOSL's 24x core ₹${n0(mosl.tp)} and PL's 13x core plus cash ₹${n0(pl.tp)}. Our earnings are lower, not higher: revenue +${n1(revCagr)}% a year to FY29E from a Q1 run-rate of ~₹${n0(Q1.services * 4)} cr, and FY28E EPS ~${Math.round((1 - F.eps[1] / X.EM.FY28E.eps) * 100)}% below Emkay's.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'GREEN' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): fee yield, employee cost against the ~₹130 cr a quarter guidance, and treasury income after a weaker quarter for markets.',
    'Monthly AMFI data: whether UTI\'s share of active equity stops falling (management: "flow share" must exceed "stock share").',
    'NPS: the private-sector push at UTI Pension Fund (headcount to more than double) and any change in PFRDA fee caps.',
    'Any move by the four state-owned sponsors on their ~45% (press reports of talks with the Tata group in 2022 came to nothing), and HDFC Mutual Fund\'s 5.28% stake.',
    'Capital return: a special dividend or buyback from the ~₹4,700 cr book (management: no buyback "on the table").',
  ],
};

const nar = (title, unit, x, values, src, extra = {}) => ({ type: 'column', title, unit, x, series: [{ name: unit.split(' (')[0], values, fmt: 'num' }], labels: 'all', source: src, ...extra });
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      nar('Sale of services: slower growth ahead', 'Sale of services (₹ crore); FY27-29E GAM', [...A.labels, ...YRS], [...A.sales, ...F.sales].map(Math.round), 'AR FY22-FY26 (sale of services); GAM estimates'),
      nar('Treasury income sets reported profit', 'Treasury income by quarter (₹ crore)', SQ.map(q => q.q), SQ.map(q => q.treasury), 'Quarterly decks (Q1FY26-Q1FY27); Emkay 24-Jul-2026; GAM arithmetic'),
    ] },
    { pair: [
      { type: 'hbar', title: `ETFs and index: ${mixPct('ETFs and index')}% of AUM at ~${P.yields['ETFs and index']} bps`, unit: '% of MF QAAUM, Jun-2026 (fee yield in the label)', x: Object.keys(P.mixJun26).map(k => k === 'Equity' || k === 'Hybrid' ? `${k} (~${P.yields['Equity and hybrid']} bps)` : `${k} (~${P.yields[k]} bps)`), series: [{ name: '%', values: Object.keys(P.mixJun26).map(mixPct), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck (QAAUM mix); Q1FY27 call (yields, CFO); GAM arithmetic' },
      { type: 'column', title: 'Mutual-fund market share keeps slipping', unit: 'QAAUM share of industry (%)', x: ['Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Share', values: [P.sharePrev, P.shareMar26, P.share], fmt: 'n2' }], labels: 'all', source: 'Q4FY26 and Q1FY27 decks (AMFI)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Apr-2021, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM estimates FY27-29E. FY25 peak: FY26 EPS hit by treasury losses and the VRS' },
      { type: 'hbar', title: 'The AMCs re-rated; UTI barely moved', unit: 'Trailing P/E on 30-Sep-26 vs five-year median (%)', x: [SYM, ...AMC, ...CM].map(shortName), series: [{ name: 'Move', values: [SYM, ...AMC, ...CM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'UTI AMC', source: 'Screener.in; GAM Research (AMCs = base, HDFC AMC rebuilt; capital-market set = sensitivity)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and listings (Apr-Jul 2026)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Market multiple', 'PL 13x core + cash', 'Bear case', 'Last 12 months', 'No sector move', 'Own move (we underwrite)', 'Core + cash, own move', 'GAM base', 'Core + cash, AMC move'], series: [{ name: 'Target', values: [mkt.tp, pl.tp, X.SC.bear.tp, l12.tp, noMove.tp, selfV.tp, ccOwn.tp, V.tp, cc.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

// Part A placeholders that need context values (UTIAMC.js calls this on the JSON text)
const fillA = s => s.replace(/\{\{fcRevCagr\}\}/g, n0(revCagr)).replace(/\{\{trPsNow\}\}/g, n0(4671 / sh)).replace(/\{\{trPctNow\}\}/g, n0(4671 / sh / price * 100)).replace(/\{\{price\|n1\}\}/g, n1(price));

module.exports = {
  rating, cover, fillA,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.fees, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
