// Indraprastha Gas report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, CNG and the EV threat, PNG and new GAs, gas sourcing and margins, associates and diversification, moat,
// Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, statement notes).
// Shared inputs in IGL.ctx.js; forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./IGL.ctx');
const { SG, F, n0, n1, pc, price, mv, MULT, FM, peMove, epsSep, rating, SENS, at, fwdWeekly, fwdNow, sepNow, perScm, perScmQ, AS, bld, stMed, cashPs } = X;
const P2 = require('./IGL.part2'), P3 = require('./IGL.part3'), P4 = require('./IGL.part4'), P5 = require('./IGL.part5'), P6 = require('./IGL.part6');
const A5 = SG.annual;

const cover = {
  headline: 'A cash-rich gas utility at a crisis-low margin, priced well below its own history',
  lead: `Indraprastha Gas sells 9.7 million scm of gas a day in 12 licensed areas centred on Delhi-NCR, three-quarters as CNG. Its EBITDA per scm fell from ₹7.7 (FY24) to ₹3.3 in Q1FY27 as cheap Government gas was cut and the West Asia crisis made LNG dear; Delhi is also moving its fleets to EVs. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E, below the street. The house rule (own forward P/E median since Apr-2021 of ${n1(FM.median)}x, moved by the gas peers' ${pc(peMove)}) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating} on our rule.** The street median is ₹${n1(stMed)}; the DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The margin is the whole story', p: `EBITDA per scm: ₹${n1(perScm[2].v)} (FY24), ₹${n1(perScm[4].v)} (FY26), ₹${n1(perScmQ[perScmQ.length - 1].v)} (Q1FY27). Gas cost rose ~₹9/scm with the crisis; ~₹6 has been passed on through CNG/PNG price hikes. We assume ₹${AS.build.ebitdaPerScm.join(' / ₹')} for FY27-29E, below management's ₹7 and the street.` },
    { h: 'Volume is steady, not exciting', p: `Gas sales grew from ${A5[0].mmscmd} to ${A5[4].mmscmd} mmscmd in FY22-26 and +5.8% in Q1FY27. The DTC bus drag is over and new GAs grow 27%, but Delhi's EV Policy 2.0 stops new CNG three-wheelers and light goods vehicles from 2027. We assume ~6-6.5% a year.` },
    { h: 'A strong balance sheet and MNGL', p: `No debt, ~₹${n0(cashPs)} a share of cash and deposits, a 45% payout, and 50% of MNGL (Pune, +18% volume). The worry is capital allocation: ₹500-600 cr a year of 'diversification' capex, including a 500 MWp solar JV.` },
    { h: 'Cheap on history, fair on the street\'s yardstick', p: `At ₹${n0(price)} the stock trades at ${n1(fwdNow)}x FY28E and ${n1(sepNow)}x Sep-28E EPS, against ${n1(FM.median)}x on average since 2021. The rule-based target needs a re-rating to ${MULT.base}x; on its last-12-month median the same method gives ₹${n0(at(SENS.r12))}, and Motilal Oswal's 13x-plus-associates method on our EPS ₹${n0(P5.streetStyle)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): EBITDA per scm after the CNG price hikes and the July gas-cost rise.',
    'LNG prices and the Government gas pool as West Asia supply normalises; HPHT gas auctions.',
    'Any further Delhi/CAQM EV rules (taxis, cars) or relief for CNG.',
    'Use of cash: the solar JV, diversification capex, dividends.',
    'APM allocation notices for CNG and home PNG.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Gas volume: ${A5[0].mmscmd} mmscmd in FY22, ~${n1(bld[2].mmscmd)} in FY29E`, unit: 'Average gas sales (MMSCM a day)', x: [...A5.map(a => a.fy), ...F.years], series: [{ name: 'mmscmd', values: [...A5.map(a => a.mmscmd), ...bld.map(r => Math.round(r.mmscmd * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'Annual reports; GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA per scm: falling since FY24', unit: 'EBITDA ÷ volume (₹ per scm)', x: [...perScm.map(x => x.fy), ...F.years], series: [{ name: '₹/scm', values: [...perScm.map(x => Math.round(x.v * 10) / 10), ...AS.build.ebitdaPerScm], fmt: 'n1' }], labels: 'all', source: 'Screener.in; annual reports; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA per scm: ₹3.3 in Q1FY27', unit: '₹ per scm', x: perScmQ.map(x => x.q), series: [{ name: '₹/scm', values: perScmQ.map(x => Math.round(x.v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; call transcripts (some quarters derived)' },
      { type: 'column', title: 'EPS: ₹14.2 in FY24, ~₹9 in FY27E, recovering', unit: 'EPS (₹, bonus-adjusted)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'The share price: ₹285 in Jul-2021, ₹146 on 30-Sep-2026', unit: 'Share price (₹, bonus-adjusted)', x: X.S.charts.price.Price.filter(([d]) => d >= '2021-01-01' && d <= X.ASOF).map(x => x[0]), series: [{ name: 'Price', values: X.S.charts.price.Price.filter(([d]) => d >= '2021-01-01' && d <= X.ASOF).map(x => x[1]), fmt: 'inr', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, source: 'Screener.in weekly closes' },
      { type: 'line', title: `Forward P/E: ${n1(fwdNow)}x FY28E now; median since 2021 ${n1(FM.median)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Target multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM estimates FY27-28E' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Trailing P/E at 30-Sep-2026: IGL vs gas peers', unit: 'P/E (x)', x: X.PEERS.filter(p => !['GUJENERGY', 'ATGL'].includes(p.symbol)).map(p => X.shortName(p.symbol)), series: [{ name: 'P/E', values: X.PEERS.filter(p => !['GUJENERGY', 'ATGL'].includes(p.symbol)).map(p => p.pe), fmt: 'x' }], labels: 'all', highlight: 'Indraprastha Gas', source: 'Screener.in; NSE close 30-Sep-2026. ATGL (~100x) not shown for scale.' },
      { type: 'hbar', title: 'What the stock is worth depends on the yardstick', unit: '₹ per share', x: ['Rule target (P/E)', 'Last-12-month P/E', 'Street median', 'Street style (13x + JVs)', 'DCF', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), at(SENS.r12), stMed, P5.streetStyle, Math.round(mv('dcf').value), price], fmt: 'inr' }], labels: 'all', highlight: 'Rule target (P/E)', source: 'GAM Research; broker notes' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cng, P3.png, P3.margins, P3.assoc, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
