// ICICI Prudential AMC report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in ICICIAMC.ctx.js
// (ctx1 / ctx2). Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./ICICIAMC.ctx');
const { SYM, C, F, V, n0, n1, pc, price, mv, pem, HPE, HPElist, peNow, rating, ST, medAll, above, sectorPe, drPe, AMC, CM, fwdPeChart, shortDate, YRS, SQ, SA, epsSep28, aaum, shortName, VAR, VAR2, VAR3, sens, CHECK } = X;
const P2 = require('./ICICIAMC.part2'), P3 = require('./ICICIAMC.part3'), P4 = require('./ICICIAMC.part4'), P4b = require('./ICICIAMC.part4b'), P5 = require('./ICICIAMC.part5'), P6 = require('./ICICIAMC.part6');
const S10 = require('../../data/raw/NAM-INDIA/research/company.json').shares10; // AMFI shares of the top ten (Nippon analyst-day deck, 31-Aug-2026)
const P = C.profile, list = VAR[0], five = VAR[2], cmv = VAR[4], selfV = VAR[7], noMove = VAR[8], core = VAR2[0], mkt = VAR2[1], mosl = VAR2[2], emk = VAR2[3], pl = VAR2[4], eqr = VAR2[5];
const sh10 = name => S10.rows.find(r => r[0] === name).slice(1);

const cover = {
  headline: 'India\'s best AMC franchise, priced about right on its short listed history: HOLD',
  lead: `ICICI Prudential AMC runs India's second-largest mutual fund and its largest active one (QAAUM ₹${n0(P.qaaumBn)} bn, ${P.qaaumShare}% of the industry, up from 12.33% in Jun-2023), earns a ~56 bp fee yield at a 72-75% EBITDA margin and an ROE above 80%, and pays out ~80% of profit. It listed on 19-Dec-2025 through Prudential's ₹10,603 cr offer for sale. On 30-Sep-2026 it traded at ${n1(peNow)}x FY28E EPS, against a forward median of ${n1(HPE.med)}x since 19-Jun-2026 (six months after listing: ${HPE.n} daily closes), while the listed AMCs' trailing P/Es were ${pc(sectorPe)} from their medians over the same window. The street values it on **P/E on FY28E (40-47x core or reported)**. The house rule gives **${pem.base}x Sep-28E EPS of ₹${n1(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${price.toLocaleString('en-IN')}), ${rating}**, below all ${above} dated targets (median ₹${n0(medAll)}). **Flag:** the window is only ~3.5 months; the AMCs' five-year re-rating (${pc(sens.five)}) would give ₹${n0(five.tp)} (${five.rating}). DCF ₹${n0(mv('dcf').value)}; EV/EBITDA ₹${n0(mv('ev').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Gaining share where the money goes', p: `QAAUM share ${sh10('ICICI Prudential').join('% → ')}% (Jun-23, Mar-26, Jun-26); largest in active funds (${P.activeShare}%) and in equity hybrids (${P.eqHybridShare}%). MF QAAUM +${P.qaaumGrowth}% in the year to Jun-2026 against the industry's +${P.industryGrowth}%. Distribution is broad: ICICI Bank brings only ${P.chIciciBank}% of AUM.` },
    { h: 'Yield held through the 2026 rules', p: `Fee yield ${SA.slice(-4).map(a => a.yieldBps).join(' → ')} bps (FY23-26) and ~${SQ.at(-1).yieldBps} bps in Q1FY27; the cut in expense ratios was passed to distributors ("no negative impact", call). We model ${X.yld.join(' / ')} bps and EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}, after the new ESOP plan reset employee cost to ~₹200 cr a quarter.` },
    { h: 'EPS growth of ~13% a year', p: `Average AUM +${X.AS.revenueBuild.aaumGrowthPct.join('% / +')}% in FY27-29E; EPS +{{F.epsGrowth.0|pct}}, +{{F.epsGrowth.1|pct}}, +{{F.epsGrowth.2|pct}}. Treasury income is only 5-8% of profit before tax. Our FY28E EPS is ~${Math.round((1 - F.eps[1] / X.MO.FY28E.eps) * 100)}% below MOSL's and ~${Math.round((1 - F.eps[1] / 90.3) * 100)}% below Emkay's.` },
    { h: 'Why the gap with the street', p: `The multiple. ${pem.base}x is the own median since 19-Jun-2026 (${n1(HPE.med)}x) lowered by the AMCs' ${pc(sectorPe)} move; the price pays ${n1(X.peSep)}x Sep-28E. The street's 40-47x on our EPS gives ₹${n0(pl.tp)}-${n0(emk.tp)}. ICICI held its own multiple (${X.pc1(drPe[SYM])}) while the group de-rated, so this is not a stock-specific de-rating. It is a HOLD while the price is between ~₹${n0(X.buyBelow)} and ~₹${n0(X.sellAbove)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'GREEN' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): AUM, yield, employee cost against the ~₹200 cr a quarter base, and treasury income.',
    'Monthly and quarterly AMFI data: market share (13.4% in Jun-2026), active-equity and hybrid flows, SIP flows.',
    'Further promoter sales toward the minimum public float (Prudential sold 2.0% in Aug-2026).',
    'The IPRES settlement order from SEBI (awaited) and any further SEBI action on expense ratios or commissions.',
    'Equity markets, which drive both AUM and treasury income.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Average AUM: 2.8x in five years', unit: 'Annual average MF AUM (₹ bn); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'AAAUM', values: [...SA.map(a => a.aaumBn), ...aaum.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'MOSL (13-Jul-2026) p.7; GAM estimates' },
      { type: 'line', title: 'Fee yield has held at 54-56 bps', unit: 'Revenue ÷ average AUM (bps); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Yield', values: [...SA.map(a => a.yieldBps), ...X.yld], fmt: 'n1' }], labels: 'all', min: 45, max: 60, source: 'AR, MOSL; GAM arithmetic and estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Market share: ICICI up, SBI down', unit: 'QAAUM share of industry (%)', x: S10.head.slice(1), series: ['SBI', 'ICICI Prudential', 'HDFC', 'Nippon India'].map(n => ({ name: n, values: sh10(n), fmt: 'pct' })), labels: 'last', min: 5, max: 20, source: 'Nippon Life India AMC analyst-day deck, 31-Aug-2026, p.5 (AMFI)' },
      { type: 'column', title: 'Treasury income swings with markets', unit: 'Other income by quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Other income', values: SQ.map(q => q.otherIncome), fmt: 'num' }], labels: 'all', source: 'MOSL 13-Jul-2026 p.3; Q1FY27 deck' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since 19-Jun-2026, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (daily); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'The AMCs de-rated over the window; ICICI held', unit: 'Trailing P/E on 30-Sep-26 vs median since 19-Jun-26 (%)', x: [SYM, ...AMC, ...CM].map(shortName), series: [{ name: 'Move', values: [SYM, ...AMC, ...CM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: shortName(SYM), source: `Screener.in; GAM Research (AMCs = base, ${CHECK['HDFCAMC.w'].n} weekly points each; capital-market set = sensitivity)` },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'MOSL, Emkay and PL notes; Business Today and Trade Brains (14-Jul-2026) for the rest' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Bear case', 'AUM 10% lower', 'Fee yield −2 bps', 'Capital-market set', 'GAM base', 'Core P/E', 'Since listing', 'No sector move', 'PL 40x core', 'Equirus 40x', 'Five-year AMC move', 'MOSL 47x core', 'Emkay ~44x'], series: [{ name: 'Target', values: [X.SC.bear.tp, VAR3[2].tp, VAR3[1].tp, cmv.tp, V.tp, core.tp, list.tp, noMove.tp, pl.tp, eqr.tp, five.tp, mosl.tp, emk.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.fees, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
