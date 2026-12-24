// IEX report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in IEX.ctx.js (ctx1 / ctx2).
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./IEX.ctx');
const { C, F, V, n0, n1, n2, pc, Q1, price, mv, pem, HPE, HPEbrk, peNow, peSep, rating, ST, medAll, sectorPe, drPe, PW, CMC, fwdPeChart, shortDate, YRS, vol, paise, multForBuy, epsSep28, VAR, VAR2, VAR3, underwrite, shortName, SC } = X;
const P2 = require('./IEX.part2'), P3 = require('./IEX.part3'), P4 = require('./IEX.part4'), P4b = require('./IEX.part4b'), P5 = require('./IEX.part5'), P6 = require('./IEX.part6');
const u = underwrite, cmc = VAR[4], self = VAR[6], mkt = VAR2[0], pl = VAR2[1], fee = VAR3[1], cpl = VAR3[2];
const SV = C.segVolumes, SG = X.SG;

const cover = {
  headline: 'The power market\'s toll road, with a regulator proposing a second lane; the rule says BUY, we would underwrite a HOLD',
  lead: `Indian Energy Exchange runs India's main electricity market: ${C.profile.marketShareMgmt} of exchange-traded power (management), ${n1(SV.FY26.total)} BU in FY26, 84% EBITDA margins, no debt and a ~63% payout. Volume keeps growing (+${Q1.volumeGrowth}% in Q1FY27, +20% in August), but on 23-Jul-2025 CERC ordered the Day-Ahead Market to be coupled across exchanges, the stock fell ~30% the next day, and on 30-Sep-2026 the final regulations were still pending after a draft (17-Apr-2026) and a public hearing (10-Jun-2026). IEX traded at ${n1(peNow)}x FY28E EPS, against a five-year forward median of ${n1(HPE.med)}x. The street values it on **P/E (20x FY28E at PL; ~25x at JM)**. The house rule takes the own median times the power set's five-year move (${pc(sectorPe)}) and gives **${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${price}), ${rating}**, above all ${ST.length} brokers (median ₹${n0(medAll)}). **Flag: regime break.** The median is set mostly in the years before the order. **The value we would underwrite** uses only the history since the order: ${u.mult}x, **₹${n0(u.tp)}, a ${u.rating}**. The capital-market peer set gives ₹${n0(cmc.tp)}; IEX's own move gives ₹${n0(self.tp)} (${self.rating}). DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A growing market, a dominant share', p: `Exchange-traded electricity rose from ${SV.FY25.total} BU in FY25 to ${SV.FY26.total} BU in FY26; the Real-Time Market grew ${Math.round((SV.FY26.rtm / SV.FY25.rtm - 1) * 100)}% to ${SV.FY26.rtm} BU and should pass the Day-Ahead Market. We model volume ${vol.map(n0).join(' / ')} BU in FY27-29E.` },
    { h: 'Coupling takes away the reason to concentrate', p: `Coupling pools all exchanges' DAM bids into one auction run by Grid India (draft of 17-Apr-2026), so a bid on PXIL or HPX clears at the same price as one on IEX. DAM was ${n1(SV.FY26.dam / SV.FY26.total * 100)}% of FY26 electricity volume. The CMD puts the possible loss at 20-40% of DAM volume; losing 40% from FY28 would cut Sep-28E EPS by ~₹${n2(X.coupleCut)}.` },
    { h: 'Revenue per unit falls; the fee is capped', p: `Revenue per unit fell from 4.44 to 4.37 paise (FY25-26) and 4.21 in Q1FY27 as certificate trading fell; the fee is capped at 2 paise a side. We model ${paise.map(n2).join(' / ')} paise and EPS ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])}, flat in FY29E.` },
    { h: 'Why our target is so far above the street', p: `Our FY28E EPS is close to PL's; the difference is the multiple. ${pem.base}x is the five-year median adjusted for the power set; brokers pay 20-25x, and the market pays ${n1(peSep)}x Sep-28E. A BUY needs ${n1(multForBuy)}x in a year. Since the order the stock has traded at a median of ${n1(HPEbrk.med)}x, which is what we would underwrite.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'GREEN' },
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'CERC\'s final notification of the Power Market (Second Amendment) Regulations, 2026 (draft 17-Apr-2026; hearing 10-Jun-2026) and the coupling start date; Grid India\'s readiness.',
    'The Supreme Court appeal against the APTEL order (interim stay declined on 27-Jul-2026, as reported).',
    'Monthly volumes (August 2026: 13.94 BU, +20.2%) and Q2FY27 results; the fall in certificate trading.',
    'The IGX IPO with IEX\'s 22.3% offer for sale (DRHP 14-Jul-2026) and any buyback.',
    'CERC decisions on new products (TAM up to 11 months, green RTM) and on the fee cap; the coal exchange licence.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Electricity volume +17% in FY26, RTM +41%', unit: 'Volume by market (BU)', x: ['FY25', 'FY26'], series: ['dam', 'rtm', 'tam', 'green'].map(k => ({ name: { dam: 'Day-Ahead', rtm: 'Real-Time', tam: 'Term-Ahead', green: 'Green' }[k], values: [SV.FY25[k], SV.FY26[k]], fmt: 'n1' })), labels: 'all', source: 'AR FY26 p.44' },
      { type: 'line', title: 'Revenue per unit drifts down', unit: 'Operating revenue ÷ electricity volume (paise per kWh); FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Paise', values: [...SG.annual.filter(a => a.paise).map(a => a.paise), ...paise.map(p => Math.round(p * 100) / 100)], fmt: 'n2' }], labels: 'all', min: 3, max: 5, source: 'AR FY26; Screener.in; GAM arithmetic and estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: growing, then flat when coupling arrives', unit: 'EPS (₹, consolidated); FY27-29E GAM', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...X.A.eps.slice(X.b - 2, X.b + 1), ...F.eps].map(e => Math.round(e * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'What coupling and a fee cut would take off Sep-28E EPS', unit: '₹ per share', x: ['GAM base', 'DAM −40% from FY28', 'Fee 2 → 1.5 paise'], series: [{ name: 'Sep-28E EPS', values: [epsSep28, epsSep28 - X.coupleCut, epsSep28 - X.feeCut].map(v => Math.round(v * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Apr-2021, ${n1(HPEbrk.med)}x since the order`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: u.mult, text: `Underwrite: ${u.mult}x`, color: '#a33' }], source: 'Screener.in prices (bonus-adjusted); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'IEX de-rated; the power set barely moved', unit: 'Trailing P/E on 30-Sep-26 vs five-year median (%)', x: ['IEX', ...PW, ...CMC].map(shortName), series: [{ name: 'Move', values: ['IEX', ...PW, ...CMC].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'IEX', source: 'Screener.in; GAM Research (power set = base; CDSL, CAMS, KFin = sensitivity)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker.split(' (')[0]} (${shortDate(s.date)})`), 'GAM underwrite', 'GAM (rule)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), u.tp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (rule)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries (Jan-Jul 2026)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Bear case', 'Own move', 'Market multiple', 'Since the order', 'PL 20x', 'Fee cut', 'DAM −40%', 'Capital-market set', 'GAM base'], series: [{ name: 'Target', values: [SC.bear.tp, self.tp, mkt.tp, u.tp, pl.tp, fee.tp, cpl.tp, cmc.tp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.markets, P3.coupling, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
