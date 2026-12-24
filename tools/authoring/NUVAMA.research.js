// Nuvama Wealth report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in NUVAMA.ctx.js (ctx1 / ctx2).
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./NUVAMA.ctx');
const { C, V, n0, n1, n2, pc, Q1, price, mv, pem, HPE, peNow, peSep, rating, ST, medAll, sectorPe, drPe, BASE, AMC, CM, fwdPeChart, shortDate, YRS, SA, SQ, epsSep28, shortName, bridge, BR, VAR, VAR2, multForBuy, buyBelow, MO } = X;
const P2 = require('./NUVAMA.part2'), P3 = require('./NUVAMA.part3'), P4 = require('./NUVAMA.part4'), P4b = require('./NUVAMA.part4b'), P5 = require('./NUVAMA.part5'), P6 = require('./NUVAMA.part6');
const P = C.profile, list = VAR[0], l12 = VAR[1], wealth = VAR[3], cmv = VAR[7], self = VAR[8], noMove = VAR[9], mkt = VAR2[0], mosl = VAR2[1];
const RC = [['Bear case', X.SC.bear.tp], ['Capital-market set', cmv.tp], ['Market multiple', mkt.tp], ['Last 12 months', l12.tp], ['Wealth managers only', wealth.tp], ['No sector move', noMove.tp], ['Since listing', list.tp], ['Own move', self.tp], ['GAM base', V.tp], ['MOSL 23x', mosl.tp]].sort((p, q) => p[1] - q[1]);
const lakh = v => (v / 100000).toFixed(2);
const pcg = (a, z) => Math.round((a / z - 1) * 100);

const cover = {
  headline: 'A wealth manager with a clearing house attached; the peer rule gives a thin BUY, below the street',
  lead: `Nuvama Wealth looks after ₹${lakh(P.clientAssetsCr)} lakh crore of client assets: ₹${lakh(P.wealthClientAssetsCr)} lakh crore for ~${n0(P.families)} very rich families (Nuvama Private) and ~${P.affluentClientsMn} mn affluent clients (Nuvama Wealth), and ₹${lakh(P.asAssetsCr)} lakh crore in asset services (clearing and custody for foreign investors and traders). It also runs institutional broking and investment banking and a young asset manager. Q1FY27 revenue rose ${pcg(Q1.rev, Q1.revPrev)}% and profit ${Math.round(Q1.patGrowth)}% as asset services made good the loss of a very large client in Q2FY26. On 30-Sep-2026 the stock traded at ${n1(peNow)}x FY28E EPS, at its own forward median since Apr-2024 (${n1(HPE.med)}x), while the listed broking and wealth peers traded ${Math.round(sectorPe)}% above their medians over the same window. The street values Nuvama on **P/E on FY28E (MOSL ~23x)**. The house rule gives **${pem.base}x Sep-28E EPS of ₹${n1(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${price}), ${rating}**, below ${X.above} of ${ST.length} brokers (median ₹${n0(medAll)}). **Flag: a thin BUY.** Half a turn less (Nuvama's own move, ₹${n0(self.tp)}) or no peer move (₹${n0(noMove.tp)}) makes it a HOLD; the peers de-rated over the last 12 months (₹${n0(l12.tp)} on that window). We underwrite the base. P/B ₹${n0(mv('pb').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Two engines, one market', p: `Wealth (Nuvama Wealth + Nuvama Private) made ₹${n0(SA.at(-1).wm)} cr of FY26 revenue, ${Math.round(SA.at(-1).wm / SA.at(-1).rev * 100)}% of the total, and grows with flows (₹${n0(C.fy26.mpisNnm + C.fy26.npArrNnm)} cr of managed-product and ARR net flows in FY26). Asset services and capital markets (₹${n0(SA.at(-1).as + SA.at(-1).cm)} cr) earned ${Math.round(SA.at(-1).ascmPbt / SA.at(-1).opbt * 100)}% of FY26 operating profit, but swing with markets, deals and derivatives rules.` },
    { h: 'Growth back after a lost client', p: `We model company-basis revenue ₹${bridge.rev.map(n0).join(' / ')} cr (FY27-29E; FY26 ₹${n0(C.fy26.rev)} cr) and cost-to-income ${BR.costIncomePct.join(' / ')}% (guided ~55% for FY27). Asset services +${pcg(BR.as[0], SA.at(-1).as)}% in FY27E on guidance of "more than 20-25%"; capital markets ~₹180 cr a quarter as guided.` },
    { h: 'EPS ~19% a year, below MOSL', p: `EPS ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} (FY27-29E); MOSL has ₹${MO.FY27E.eps} / ${MO.FY28E.eps} (FY27-28E). The ESAR scheme (~₹300-400 cr of non-cash cost over five years, per management) is in neither.` },
    { h: 'The multiple: own history plus a modest peer move', p: `${pem.base}x is ${n1(HPE.med)}x lifted by the peers' ${pc(sectorPe)}. A BUY needs ${n1(multForBuy)}x Sep-28E (price below ~₹${n0(buyBelow)} on our target); the market pays ${n1(peSep)}x; MOSL's 23x gives ₹${n0(mosl.tp)}. The capital-market set (${pc(X.sens.cm)}) gives ₹${n0(cmv.tp)}, a ${cmv.rating}.` },
  ],
  keyRows: [['Revenue, gross (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin (gross)', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether asset services holds its Q1 level as collateral moves from cash to government securities, and capital markets at the guided ~₹180 cr a quarter.',
    'PAG\'s stake: press reports describe a sale process for the ~54% holding; a sale of control would trigger an open offer for 26% (nothing signed or filed by 30-Sep-2026).',
    'The Supreme Court appeals by Nuvama Clearing Services over ₹482 cr of collateral sold in 2020 (Anugrah, V-Rise); no provision is made.',
    'Mutual-fund launch (SEBI final approval in Q1FY27) and the asset-management loss peaking in FY27 (~₹35-40 cr guided).',
    'SEBI\'s derivatives rules and FPI flows, which drive clearing collateral and asset-services revenue.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue by segment: wealth steady, the rest cyclical', unit: 'Company (net) basis, ₹ crore; FY27-29E GAM; asset management not shown', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Wealth', values: [...SA.map(a => a.wm), ...bridge.wm.map(Math.round)], fmt: 'num' }, { name: 'Asset services', values: [...SA.map(a => a.as), ...BR.as], fmt: 'num' }, { name: 'Capital markets', values: [...SA.map(a => a.cm), ...BR.cm], fmt: 'num' }], labels: 'none', source: 'Company decks FY21-FY26 (FY21-22 capital markets read off a chart); GAM estimates' },
      { type: 'column', title: 'Wealth client assets: 2.4x since FY21', unit: 'Closing client assets (₹ \'000 crore)', x: [...SA.map(a => a.fy), 'Q1FY27'], series: [{ name: 'Nuvama Private', values: [...SA.map(a => Math.round(a.npAssets / 1000)), Math.round(P.npClientAssetsCr / 1000)], fmt: 'num' }, { name: 'Nuvama Wealth', values: [...SA.map(a => Math.round(a.nwAssets / 1000)), Math.round(P.nwClientAssetsCr / 1000)], fmt: 'num' }], labels: 'none', source: 'Company decks FY21-Q1FY27' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: the client loss and the recovery', unit: 'Company basis, ₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Wealth', values: SQ.map(q => q.wm), fmt: 'num' }, { name: 'Asset services', values: SQ.map(q => q.as), fmt: 'num' }, { name: 'Capital markets', values: SQ.map(q => q.cm), fmt: 'num' }], labels: 'none', source: 'Company decks Q4FY25-Q1FY27 (Q2FY26 = FY26 less the other quarters)' },
      { type: 'line', title: 'Cost-to-income around 55%', unit: 'Costs ÷ revenue, company basis (%); FY27-29E GAM', x: [...SQ.map(q => q.q), ...YRS], series: [{ name: 'Cost-to-income', values: [...SQ.map(q => q.costIncome), ...BR.costIncomePct], fmt: 'pct' }], labels: 'all', min: 45, max: 65, source: 'Company decks; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Apr-2024, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (post-split); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Peers since Apr-2024: a modest re-rating', unit: 'Trailing P/E on 30-Sep-26 vs median since 1-Apr-2024 (%)', x: ['NUVAMA', ...BASE, ...AMC, ...CM].map(shortName), series: [{ name: 'Move', values: ['NUVAMA', ...BASE, ...AMC, ...CM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Nuvama Wealth', source: 'Screener.in; GAM Research (broking and wealth set = base; AMC and capital-market sets = sensitivities)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'MOSL note (1-Aug-2026); press summaries for UBS and Investec' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: RC.map(r => r[0]), series: [{ name: 'Target', values: RC.map(r => r[1]), fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.wealth, P3.services, P3.amc, P3.bridge, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
