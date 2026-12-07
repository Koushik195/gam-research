// Mazagon Dock report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, order book & pipeline, Colombo Dockyard, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in MAZDOCK.ctx.js / ctx2.js. Forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./MAZDOCK.ctx');
const { C, F, V, A, n0, n1, pc, SQ, QL, b, price, OWN, OWNB, MULT, ALT, altTp, epsSep, sector, rating, latest, medTp, fwdNow, fwd, mv, DCFALT, BL, YRS, LINES } = X;
const P2 = require('./MAZDOCK.part2'), P3 = require('./MAZDOCK.part3'), P4 = require('./MAZDOCK.part4'), P5 = require('./MAZDOCK.part5'), P6 = require('./MAZDOCK.part6');
const peMult = MULT.base, OB = C.orderBook.history, obEnd = OB.at(-1)[1], CS = X.D.street.consensus;

const cover = {
  headline: 'India\'s submarine yard, between harvests: the order book has run down and the price assumes it is already refilled',
  lead: `Mazagon Dock built India's destroyers and Scorpene submarines, and FY23-26 was the harvest: revenue tripled to ₹${n0(A.sales[b])} cr and EPS rose five-fold to ₹${n1(A.eps[b])} as the P-15B destroyers, P-75 submarines and P-17A frigates reached delivery. All fourteen are now delivered. The order book fell from ₹${n0(OB[0][1])} cr (Mar-2022) to ₹${n0(obEnd)} cr (30-Jun-2026, 1.4x revenue), and on 30-Sep-2026 neither P-75(I) (six submarines, ~₹70,000 cr, awaiting Cabinet approval) nor three extra Scorpenes had been signed. We forecast revenue down 8% in FY27E and 7% in FY28E and EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])}, far below the consensus ₹${n1(CS.fy27Eps)} for FY27E, even with P-75(I) signed by Mar-2027. The street values MDL on **P/E (35-40x FY28E)**, median target ₹${n0(medTp)}. Applying **${peMult}x** (MDL's ${n1(OWN.med)}x forward-P/E median since 2021, raised ${pc(sector)} for the defence sector) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flag: the stock re-rated from 3-9x forward earnings (2021-22) to 35-60x (since 2024); on the post-2024 window the same method gives ₹${n0(altTp.postBreak)}, still a SELL. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(Math.round(mv('dcf').value / 10) * 10)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real franchise in submarines', p: 'The only Indian yard that has built conventional submarines end to end (six Scorpenes, 2017-25), builder of the Navy\'s ten destroyers of the last three decades (P-15, P-15A, P-15B), a submarine line for 11 boats at a time, and the sole compliant bidder (with TKMS) for P-75(I). The Navy pays in advance: ₹13,096 cr of cash and no parent-level debt at Mar-2026.' },
    { h: 'But the harvest is over and the next one is late', p: `The book has shrunk for four years (₹${n0(OB[0][1])} cr to ₹${n0(obEnd)} cr). Management expected both submarine contracts in FY26 (Oct-2025 call); neither came. P-75(I) was re-approved in 2018 and is still unsigned; the extra Scorpenes were reported dropped on cost. Even if P-75(I) is signed soon, revenue starts ~6 months later and peaks years out.` },
    { h: 'FY24-26 margins were completion profits', p: `EBITDA margin rose from ${n1(A.ebitdaMargin[b - 5])}% (FY21) to ${n1(A.ebitdaMargin[b - 1])}% (FY25) as programmes closed and provisions were released; the CFO guides 12-15% on new work, and Coast Guard and commercial contracts needed ₹1,000 cr of loss provisions. We model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, and EPS falls ~${Math.abs(Math.round(X.epsCagr))}% a year to FY29E.` },
    { h: 'Valuation: the price needs the bulls\' FY28 earnings and the 2024 multiple', p: `At ₹${n0(price)} MDL trades at ${n1(fwdNow)}x our FY28E EPS. Its forward P/E was 3-9x in 2021-22 (below cash), ~16-20x in 2023 and ${n1(OWNB.med)}x median since Apr-2024. On the house rule we get ${peMult}x and {{dcf.tp|inr}}; on the post-2024 window ${ALT.postBreak}x and ₹${n0(altTp.postBreak)}. Even the street's 35x on our EPS gives ~₹${n0(X.tpAt(35))}. DCF: ₹${n0(Math.round(mv('dcf').value / 10) * 10)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'P-75(I) (~₹70,000 cr, six submarines with TKMS): Cabinet Committee on Security approval and contract signing, size of the advance.',
    'Q2FY27 results (due by mid-November 2026): revenue run-rate on a ₹18,218 cr book, margin after the last P-17A delivery, H1 balance sheet (advances, cash).',
    'Three additional Scorpenes: revived or formally dropped.',
    'P-17B frigates (RFP issued Sep-2026, bids due early 2027): MDL\'s share; Landing Platform Docks with Swan Defence.',
    'Government offer for sale (~5% reported planned for FY27) and the FY27 interim dividend.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const obYears = X.SA.filter(a => a.orderBookEnd);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue tripled in FY21-26; we expect two down years', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'The order book has halved since 2022', unit: "Order book at period end (₹ '000 crore)", x: OB.map(o => o[0].replace(/^\d+-/, '')), series: [{ name: 'Order book', values: OB.map(o => Math.round(o[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY26 (31-Mar positions); Q2FY26 call; investor decks Feb/Apr/Jul-2026' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: completion profits in FY24-26, lower on new work', unit: 'EBITDA margin (%, before other income)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly margin swings with provisions: 4-27%', unit: 'EBITDA margin by quarter (%)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Our revenue build: the old book runs off before P-75(I) ramps up', unit: "Revenue by source (₹ '000 crore)", x: ['FY26', ...YRS], series: [['existing', 'Order book at Jun-2026'], ['newOrders', 'Other new orders'], ['p75i', 'P-75(I)'], ['cdplc', 'Colombo Dockyard']].map(([k, nm]) => ({ name: nm, values: ['FY26', ...YRS].map(y => Math.round(BL[y][k] / 100) / 10), fmt: 'n1' })), labels: 'none', source: 'GAM Research estimates; FY26 from AR FY26' },
      { type: 'column', title: 'Cash is customer money: it fell ₹3,054 cr in FY26', unit: '₹ crore (year end)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Cash and bank', values: [-4, -3, -2, -1, 0].map(k => A.cash[b + k]), fmt: 'num' }, { name: 'Other liabilities (mainly customer advances)', values: [-4, -3, -2, -1, 0].map(k => A.otherLiab[b + k]), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: 3-9x in 2021-22, ${n1(OWNB.med)}x since 2024, ${n1(OWN.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwd.map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since 2021: ${n1(OWN.med)}x` }, { v: OWNB.med, text: `Since Apr-2024: ${n1(OWNB.med)}x` }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); actual EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jun-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (Jun-Aug 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};
if (DCFALT.engine == null) throw new Error('dcf replica missing');

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.pipeline, P3.colombo, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
