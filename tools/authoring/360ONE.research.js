// 360 ONE WAM report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in 360ONE.ctx.js (ctx1 / ctx2).
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./360ONE.ctx');
const { C, V, n0, n1, n2, pc, Q1, price, mv, pem, HPE, peNow, peSep, rating, ST, medAll, sectorPe, drPe, BASE, AMC, CM, EXTRA, fwdPeChart, shortDate, YRS, SA, epsSep28, shortName, bridge, BR, VAR, VAR2, multForBuy, buyBelow, MO } = X;
const P2 = require('./360ONE.part2'), P3 = require('./360ONE.part3'), P4 = require('./360ONE.part4'), P4b = require('./360ONE.part4b'), P5 = require('./360ONE.part5'), P6 = require('./360ONE.part6');
const P = C.profile, w24 = VAR[1], l12 = VAR[2], wealth = VAR[3], cmv = VAR[7], self = VAR[8], noMove = VAR[9], mkt = VAR2[1], jm = VAR2[2];
const lakh = v => (v / 100000).toFixed(2);

const cover = {
  headline: 'India\'s largest independent wealth manager for the very rich; the peer rule says BUY, and the call rests on that peer move',
  lead: `360 ONE WAM manages ₹${lakh(P.totalAumCr)} lakh crore for ~${n0(P.families)} wealthy families and its funds, ₹${lakh(P.arrAumCr)} lakh crore of it on recurring fees (ARR), with a ₹${n0(P.lendingBookCr)} cr loan book against clients' securities. ARR assets grew ${Math.round((P.arrAumCr / 287317 - 1) * 100)}% in the year to Jun-2026 and Q1FY27 profit rose ${Q1.patGrowth}%, but the fee rate is drifting down (ARR retention ex-carry ${SA[0].retExCarryPct}% in FY21, ${SA.at(-1).retExCarryPct}% in FY26) and share issues for the QIP and acquisitions held EPS growth to ~15%. On 30-Sep-2026 it traded at ${n1(peNow)}x FY28E EPS, near its own five-year forward median (${n1(HPE.med)}x), while the listed wealth and broking peers traded ${pc(sectorPe)} above their medians. The street values it on **P/E on FY28E (29-32x)**. The house rule gives **${pem.base}x Sep-28E EPS of ₹${n1(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${price}), ${rating}**, above ${ST.length - X.above} of ${ST.length} brokers (median ₹${n0(medAll)}). **Flag:** 360 ONE's own P/E is ${pc(drPe['360ONE'])} against its median while the peers re-rated, and the move rests on three names (IIFL Capital +${Math.round(drPe.IIFLCAPS)}%). On wealth managers alone the target is ₹${n0(wealth.tp)} (still BUY); with no sector move it is ₹${n0(noMove.tp)} (HOLD). P/B ₹${n0(mv('pb').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A franchise built on the very rich', p: `~${n0(P.clients10crPlus)} client families with ₹10 cr+ hold ~${P.shareOfWealthAum10crPlus}% of wealth AUM; the company puts its addressable market at ${P.uhniHouseholds} UHNI households. Net ARR flows were ₹${n0(SA.at(-1).netFlows)} cr in FY26 (₹35,199 cr organic, excluding acquired books) and ₹${n0(Q1.arrNetFlows)} cr in Q1FY27; guidance is 12-15% of opening ARR AUM a year.` },
    { h: 'Fee rate down, volume up', p: `ARR retention ex-carry ${SA.slice(-4).map(a => a.retExCarryPct.toFixed(2)).join(' → ')}% (FY23-26) as advisory and the UBS book add lower-fee money; we model ${BR.retExCarryPct.join(' / ')}%. Average ARR AUM +${BR.avgArrGrowthPct.join('% / +')}% in FY27-29E; cost-to-income ${BR.costIncomePct.join('% / ')}% (guided ~49-49.5% by Q4FY27).` },
    { h: 'EPS +15% a year, close to the street', p: `EPS ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} (FY27-29E); MOSL's FY28E is ₹${MO.FY28E.eps} (ours ₹{{F.eps.1|n2}}). Carry (~₹240-280 cr a year) and broking (TBR) swing with markets; the lending book (₹${n0(P.lendingBookCr)} cr) earns ~5% net.` },
    { h: 'The multiple carries the call', p: `${pem.base}x is ${n1(HPE.med)}x lifted by the peers' +${Math.round(sectorPe)}%. A BUY needs ${n1(multForBuy)}x Sep-28E (price below ~₹${n0(buyBelow)} on our target); the market pays ${n1(peSep)}x, JM's 29x gives ₹${n0(jm.tp)}, and the AMC set (+${Math.round(X.sens.amc)}%) gives a similar answer to the base.` },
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
    'Q2FY27 results (due by mid-November 2026): ARR flows after a weak Q1 for the asset-management arm (₹2,564 cr of net outflows) and whether cost-to-income turns down as guided.',
    'Warrant conversions: Saahil Murarka\'s 33.3 lakh warrants at ₹1,174.76 fall due by Nov-2026 and UBS AG\'s 2.05 cr at ₹1,030 by Jan-2027 (₹1,878 cr still to be paid in all; ~5.9% more shares).',
    'CEO handover: Aashish Agarwal (from Jefferies India) becomes CEO from 15-Feb-2027; Karan Bhagat moves to Vice-Chairman and MD.',
    'The disputed ₹336 cr income-tax order: appeal outcome and the block assessment of a subsidiary.',
    'Equity markets: carry and transactional income (about a third of revenue) move with markets and deal activity.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Average ARR assets: 3.9x since FY21', unit: 'Average ARR AUM (₹ \'000 crore); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Avg ARR AUM', values: [...SA.map(a => Math.round(a.avgArr / 1000)), ...bridge.avg.map(v => Math.round(v / 1000))], fmt: 'num' }], labels: 'all', source: 'Company decks FY21-FY26; GAM estimates' },
      { type: 'line', title: 'The fee rate drifts down ~2 bps a year', unit: 'ARR revenue ex-carry ÷ average ARR AUM (%); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Retention', values: [...SA.map(a => a.retExCarryPct), ...BR.retExCarryPct], fmt: 'n2' }], labels: 'all', min: 0.5, max: 0.85, source: 'Company decks; GAM arithmetic and estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Recurring revenue is three-quarters of the total', unit: 'Revenue from operations, company (net) basis (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'ARR (incl. carry)', values: SA.map(a => a.arr), fmt: 'num' }, { name: 'Transactional (TBR)', values: SA.map(a => a.tbr), fmt: 'num' }], labels: 'all', source: 'Company decks FY21-FY26' },
      { type: 'line', title: 'Cost-to-income: back near 50% after the acquisitions', unit: 'Costs ÷ total revenue, company basis (%); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Cost-to-income', values: [...SA.map(a => a.costIncome), ...BR.costIncomePct], fmt: 'pct' }], labels: 'all', min: 40, max: 60, source: 'Company decks; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Apr-2021, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (split- and bonus-adjusted); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'The peers re-rated; 360 ONE did not', unit: 'Trailing P/E on 30-Sep-26 vs five-year median (%)', x: ['360ONE', ...BASE, ...AMC, ...CM].map(shortName), series: [{ name: 'Move', values: ['360ONE', ...BASE, ...AMC, ...CM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: '360 ONE WAM', source: 'Screener.in; GAM Research (wealth and broking set = base; AMC and capital-market sets = sensitivities)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker.split(' (')[0]} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press summaries (Jan-Sep 2026)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Capital-market set', 'Market multiple', 'Own move', 'No sector move', 'Bear case', 'JM 29x', 'Wealth managers only', 'Last 12 months', 'GAM base'], series: [{ name: 'Target', values: [cmv.tp, mkt.tp, self.tp, noMove.tp, X.SC.bear.tp, jm.tp, wealth.tp, l12.tp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.wealth, P3.amc, P3.bridge, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
