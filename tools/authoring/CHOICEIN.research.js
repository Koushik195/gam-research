// Choice International report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in CHOICEIN.ctx.js (ctx1 /
// ctx2). Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./CHOICEIN.ctx');
const { F, V, n0, n1, n2, pc, Q1, P, NH, price, pem, HPE, peNow, peSep, rating, sectorPe, drPe, BASE, fwdPeChart, YRS, SQ, SA, epsSep28, shortName, FM, VAR, VAR2, VAR3, PB, multForBuy, RB, MB, brokingMark, sotpPs, impliedAdvPe, nhPreMoneyPe, byYear } = X;
const P2 = require('./CHOICEIN.part2'), P3 = require('./CHOICEIN.part3'), P4 = require('./CHOICEIN.part4'), P4b = require('./CHOICEIN.part4b'), P5 = require('./CHOICEIN.part5'), P6 = require('./CHOICEIN.part6');
const [b24, b25, l12] = PB, mkt = VAR2[0], mgmt = VAR3[0], noNh = VAR3[1];
const flips = [...VAR, ...VAR2, ...VAR3].filter(v => v.rating !== rating);
const fy22 = byYear.find(y => y.fy === 'FY22'), fy26 = byYear.find(y => y.fy === 'FY26');

const cover = {
  headline: 'Three good businesses at a price only the re-rating can justify: SELL',
  lead: `Choice International is a small Mumbai financial group: retail broking and distribution (${n1(P.dematLakhQ1)} lakh demat accounts, ${P.retailAdtoShareFY26}% of retail turnover), government and infrastructure consulting (order book ₹${n0(P.orderBookCr.Q1FY27)} cr) and an ₹${n0(P.nbfcBookCrQ1)} cr NBFC. Profit to owners rose from ₹17 cr (FY21) to ₹218 cr (FY26); the stock's one-year-forward P/E rose from ~${n0(fy22.med)}x (FY22 median) to ~${n0(fy26.med)}x (FY26). No broker publishes a target. Our rule takes its own forward P/E median since Apr-2021 (${n1(FM.median)}x) times the broking-and-wealth peers' re-rating (${pc(sectorPe)}): **${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${price}), ${rating}**. **Flag: regime break.** The stock re-rated through the window; the post-break windows give ₹${n0(b24.tp)}-${n0(b25.tp)} (BUY), and today's 48x would need to hold. **A harder fact:** in July NH Investment & Securities agreed to pay a price that values the whole broking arm (56% of FY26 segment profit) at ~₹${n0(NH.postMoneyCr)} cr after its money, ~${n0(nhPreMoneyPe)}x its FY26 profit (our arithmetic), against Choice's ₹${n0(X.mcap)} cr market value. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Three engines, all growing', p: `Broking AUM ₹${n0(P.brokingAumCrQ1)} cr (+30% YoY), demat accounts +13%, advisory order book ₹${n0(P.orderBookCr.Q1FY27)} cr (+33% YoY), NBFC loans ₹${n0(P.nbfcBookCrQ1)} cr. Revenue +32% YoY in Q1FY27; management guides ~30% a year.` },
    { h: 'But owners get a shrinking slice', p: `10% of the broking and consulting arms went to their directors in 2025 (at ₹200 and ₹291 a share); NH's CCPS take ~32% of broking. Minorities rise from ₹20 cr (FY26) to ~₹${n0(MB.amount[1])} cr in FY28E in our model, so EPS grows ~${n0(X.epsCagr)}% a year FY26-29E against ~${n0(X.patPreCagr)}% for company-level PAT.` },
    { h: 'And growth has paused', p: `Revenue has been ₹303-310 cr a quarter for three quarters and Q1FY27 profit to owners (₹${n0(Q1.patAttrib)} cr) was below Q4's ₹${n0(Q1.patAttribQ4)} cr. Management points to H2FY27, when the NH money and the India Post Payments Bank tie-up should start to show.` },
    { h: 'Why SELL', p: `The price pays ${n1(peSep)}x Sep-28E EPS and ${n1(peNow)}x FY28E, against ${n1(FM.median)}x over five years and ${pem.base}x by our rule. A HOLD would need a multiple of at least ${n1(X.multForSell)}x, a BUY ${n1(multForBuy)}x. Even on management's own growth guide our multiple gives ₹${n0(mgmt.tp)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit to owners (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'RED' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether revenue breaks out of the ₹303-310 cr range, and how much of NH\'s money is in.',
    'Receipt of NH Investment & Securities\' ₹900 cr in Choice Equity Broking, and the CCPS terms disclosed with it.',
    'India Post Payments Bank tie-up: onboarding was due to start in September 2026; management promised guidance once volumes show.',
    'Advisory order inflow and state-government collections (receivables ₹437 cr at Mar-2026).',
    'NBFC asset quality (GNPA 3.78%, NNPA 2.74% at Jun-2026) and the promised improvement in its ROE "within a year".',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: fast growth, set to continue in our base case', unit: 'Revenue from operations (₹ crore); FY27-29E GAM', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Revenue', values: [285, 393, 756, 921, 1137, ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Segment mix FY26: broking 55% of revenue, 56% of profit', unit: 'FY26 segment profit before tax (₹ crore)', x: ['Broking & distribution', 'Advisory', 'NBFC', 'Other'], series: [{ name: 'PBT', values: [SA[1].brokingPbt, SA[1].advisoryPbt, SA[1].nbfcPbt, SA[1].otherPbt].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 44' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly revenue flat for three quarters', unit: 'Revenue from operations by quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Quarterly results (consolidated) via Screener.in' },
      { type: 'column', title: 'Advisory order book: ₹777 cr, +33% YoY', unit: 'Order book at quarter end (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Order book', values: SQ.map(q => q.orderBook), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.34' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~${n0(fy22.med)}x in FY22, ~${n0(fy26.med)}x in FY26, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices (30-Sep-2026 share basis); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Broking and wealth peers re-rated; Choice most of all', unit: 'Trailing P/E on 30-Sep-26 vs five-year median (%)', x: ['CHOICEIN', ...BASE].map(shortName), series: [{ name: 'Move', values: ['CHOICEIN', ...BASE].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Choice Intl', source: 'Screener.in; GAM Research (Choice not used in its own move)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What NH\'s price says about the parts', unit: '₹ per Choice share', x: ['Sum of parts (broking at NH price)', 'GAM target', 'Share price'], series: [{ name: 'Value', values: [Math.round(sotpPs), V.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research; NH deal terms (9-Jul-2026)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Bear case', 'No sector move', 'GAM base', 'Management\'s guide', 'Today\'s multiple', 'Since Apr-2024', 'Since Apr-2025', 'Bull case'], series: [{ name: 'Target', values: [X.SC.bear.tp, VAR[9].tp, V.tp, mgmt.tp, mkt.tp, b24.tp, b25.tp, X.SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover, flips,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.broking, P3.advisory, P3.nbfc, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
