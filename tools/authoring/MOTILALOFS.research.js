// MOFSL report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in MOTILALOFS.ctx.js (ctx1 / ctx2).
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./MOTILALOFS.ctx');
const { C, V, n0, n1, n2, Q1, SA, YRS, BU, AS, price, HPE, HPE24, HPEpre, peSepNow, rating, ST, medAll, sectorPe, drPe, BASE, AMC, CAPM, fwdPeChart, shortDate, shortName, VAR, VAR2, MULT, multForSell, multForBuy, sellAbove, buyBelow, opCagr } = X;
const P2 = require('./MOTILALOFS.part2'), P3 = require('./MOTILALOFS.part3'), P4 = require('./MOTILALOFS.part4'), P4b = require('./MOTILALOFS.part4b'), P5 = require('./MOTILALOFS.part5'), P6 = require('./MOTILALOFS.part6');
const M = MULT.op, Bx = AS.build.segPat, w24 = VAR[0], l12 = VAR[1], wealth = VAR[2], noMove = VAR[8], capm = VAR[6];
const isec = VAR2[1], ubs = VAR2[2], mkt = VAR2[7], tnw = VAR2[4];
const OPPAT = [...SA.slice(1).map(a => a.opPat), ...BU.opPat.map(Math.round)];
const TR = SA.filter(a => a.treasuryPat != null);

const cover = {
  headline: 'Asset and wealth management now drive the profit; on the house rule the stock is a SELL, on its post-2024 history a HOLD',
  lead: `Motilal Oswal Financial Services is a founder-run broker that has become an asset and wealth manager: asset management and private wealth earned ~55% of its ₹${n0(X.SG.quarterly.at(-1).opPat)} cr Q1FY27 operating PAT (42% in FY25), with broking, institutional equities, a ₹${n0(Q1.hfcAum)} cr housing-finance lender and a ₹${n0(Q1.treasuryBook)} cr book of its own investments alongside. Operating PAT grew 14% in Q1FY27; reported profit swings by ±₹1,000 cr a quarter with the treasury. We value it as the street does, by parts: ${M.base}x Sep-28E operating PAT ex-housing finance, housing finance at 1.2x book and the treasury at book give {{dcf.tp|inr}}, {{dcf.upside|chg}} from ₹${n0(price)} on 30-Sep-2026: **${rating}**. The ${M.base}x is the house rule (own ex-treasury median ${n1(HPE.med)}x since 2021, lifted by the broking and wealth set's +${Math.round(sectorPe)}%), and that median is pulled down by 2021-23, when the market paid ~${n1(HPEpre.med)}x. On the post-2024 window the same rule gives ₹${n0(w24.tp)} (HOLD), which is the value we would underwrite; the street (three Buys, median ₹${n0(medAll)}) is higher still.`,
  arguments: [
    { h: 'The mix has shifted to fee businesses', p: `Asset & PWM PAT ₹${n0(SA.at(-2).apwm)} cr (FY25) → ₹${n0(SA.at(-1).apwm)} cr (FY26) → ₹335 cr in Q1FY27 alone; AMC net flow share ${Q1.flowShare}% vs AUM share ${Q1.aumShare}%, SIP share ${Q1.sipShare}%. We forecast ₹${Bx.apwm.map(n0).join(' / ')} cr (FY27-29E).` },
    { h: 'Broking and capital markets are the drag', p: `Wealth Management PAT fell 7% and Capital Markets 25% in Q1FY27; F&O rules and the STT increase cap broking. We take both below FY26 in FY27E, then ~10% a year. Operating PAT +${Math.round(opCagr)}% a year to ₹${n0(BU.opPat[2])} cr in FY29E, close to ICICI Securities and below UBS's +22%.` },
    { h: 'The treasury is a fifth of the value', p: `₹${n0(Q1.treasuryBook)} cr at Jun-2026 (cost ₹${n0(Q1.treasuryCost)} cr), ~18% of the market value; we carry it at book grown 8% a year (₹${n0(X.trBookTarget)} cr, ~₹${n0(X.trBookTarget / X.sh)} a share). Taking only the company's treasury net worth (₹${n0(Q1.treasuryNw)} cr) instead would give ₹${n0(tnw.tp)}.` },
    { h: 'The multiple carries the call', p: `The price pays ${n1(peSepNow)}x Sep-28E operating PAT ex-HFC. Our ${M.base}x mixes two regimes (${n1(HPEpre.med)}x before Apr-2024, ${n1(HPE24.med)}x since). On our parts, a HOLD needs ${n1(multForSell)}x and a BUY ${n1(multForBuy)}x; the street's segment multiples give ₹${n0(isec.tp)}-${n0(ubs.tp)}.` },
  ],
  keyRows: [['Revenue, Screener basis (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit, reported (₹ cr)', 'pat', 'num'], ['EPS, reported (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): AMC flows and SIP share, broking after the STT increase, and the treasury mark for the quarter.',
    'Fund vintages: the small-cap and large-cap funds turn three in Dec-2026/Jan-2027, which brings them onto more distributor and wealth platforms (management, Q1FY27 call).',
    'MO Alternates: the final close of the private credit fund (target ₹3,000 cr) and the launch of a commercial real-estate fund in the second half.',
    'Equity markets: AMC fees, broking, deal fees and the treasury book all move with them.',
    'SEBI rules on F&O and broker charges.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Operating PAT: 3.5x since FY21, +${Math.round(opCagr)}% a year to FY29E`, unit: 'Operating PAT, company basis (₹ crore); FY27-29E GAM', x: [...SA.slice(1).map(a => a.fy), ...YRS], series: [{ name: 'Operating PAT', values: OPPAT, fmt: 'num' }], labels: 'all', source: 'Company decks FY21-FY26; GAM estimates' },
      { type: 'column', title: 'Asset & private wealth take over', unit: 'Segment PAT (₹ crore); FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Asset & PWM', values: [SA.at(-2).apwm, SA.at(-1).apwm, ...Bx.apwm], fmt: 'num' }, { name: 'Wealth management', values: [SA.at(-2).wm, SA.at(-1).wm, ...Bx.wm], fmt: 'num' }, { name: 'Capital markets', values: [SA.at(-2).cmNew, SA.at(-1).cmNew, ...Bx.cm], fmt: 'num' }], labels: 'all', source: 'Company decks; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Treasury profit: a coin toss each year', unit: 'Treasury PAT incl. OCI (₹ crore)', x: [...TR.map(a => a.fy), 'Q1FY27'], series: [{ name: 'Treasury PAT', values: [...TR.map(a => a.treasuryPat), 904], fmt: 'num' }], labels: 'all', source: 'Company decks' },
      { type: 'line', title: 'The treasury book as a share of the market value', unit: 'Treasury book ÷ market value (%), weekly', x: X.all.map(x => x.d), series: [{ name: 'Share', values: X.all.map(x => Math.round(x.trShare * 10) / 10), fmt: 'pct', thin: true }], labels: 'last', yearTicks: true, source: 'Company decks; Screener.in prices; GAM arithmetic' },
    ] },
    { pair: [
      { type: 'line', title: `Ex-treasury forward P/E: ${n1(HPEpre.med)}x before 2024, ${n1(HPE24.med)}x since`, unit: '(Market value − treasury − 1.2x HFC book) ÷ next-year operating PAT ex-HFC (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: M.base, text: `Our target: ${M.base}x`, color: '#cf8f1f' }], source: 'Company decks; Screener.in prices; GAM estimates' },
      { type: 'hbar', title: 'The broking and wealth set re-rated', unit: 'Trailing P/E on 30-Sep-26 vs median since Sep-2021 (%)', x: [...BASE, 'ANGELONE', ...AMC, ...CAPM].map(shortName), series: [{ name: 'Move', values: [...BASE, 'ANGELONE', ...AMC, ...CAPM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM Research (first four = base set; others = sensitivities)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press summaries (May-Aug 2026)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Capital-market set', 'No sector move', 'Wealth managers only', 'GAM base', 'Market multiple', 'Last 12 months', 'Since Apr-2024', 'I-Sec multiples, 20% off', 'UBS multiples'], series: [{ name: 'Target', values: [capm.tp, noMove.tp, wealth.tp, V.tp, mkt.tp, l12.tp, w24.tp, isec.tp, ubs.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover, OPPAT,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.apwm, P3.wmcm, P3.hfc, P3.treasury, P3.bridge, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
