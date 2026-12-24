// GE Shipping report, part B: cover, story in charts, and the merger of part2-5 (business, history, industry, tailwind test,
// shipping and offshore, moat, capital discipline record, earnings quality, ownership and governance, forecasts, street,
// valuation, risks, glossary, statement notes). Shared inputs in GESHIP.ctx.js. As of 30-Sep-2026.
const X = require('./GESHIP.ctx');
const { V, F, SC, n0, n1, n2, pc1, price, eps, rating, medTp, NOM, bvSep28, pbMult, pbImplied, HPB, PB5, NAVX, EXCASH, SENSV, TCY, QS, CAP, mcap, cashNow, SH, PATCH, pbLong, A, b } = X;
const P2 = require('./GESHIP.part2'), P3 = require('./GESHIP.part3'), P4 = require('./GESHIP.part4'), P5 = require('./GESHIP.part5');
const QL = ['Q1FY25', 'Q2FY25', 'Q3FY25', 'Q4FY25', 'Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'];
const OB = TCY.orderbookPctFleet;

const cover = {
  headline: `A well-run shipowner at the top of a war-made cycle: the stock already prices in the boom; ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}, ${rating}`,
  lead: `GE Shipping (40 tankers, gas carriers and bulkers, plus four rigs and 19 offshore vessels) just had its best quarter ever: Q1FY27 profit ₹1,309 cr, more than any full year before FY23, as the Strait of Hormuz disruption sent crude-tanker earnings to ~USD93,000 a day. It holds net cash of ₹8,056 cr (Jun-2026) and has begun its first open-market buyback. At ₹${n0(price)} (market value ₹${n0(mcap)} cr on the ${n2(SH)} cr shares left after the buyback; ₹${n0(X.M.meta.marketCap || price * PATCH.SHARES_AR)} cr on the pre-buyback share count shown in the sidebar) the stock trades at ${n2(pbImplied)}x our Sep-28E book and ${n2(NAVX.pNav)}x management's Jun-2026 NAV. On the house rule (its own five-year P/B history, adjusted for the sector) it is worth {{dcf.tp|inr}}; Nomura's NAV method gives ₹${n0(NOM.tp)}. Read the valuation chapter before acting on either.`,
  arguments: [
    { h: 'Peak earnings, priced as peak', p: `Q1FY27 EPS was ₹91.7; we forecast ₹${n0(eps[0])} for FY27E, then ₹${n0(eps[1])} and ₹${n0(eps[2])} as rates ease and new ships arrive (order books: crude tankers ${OB.crude}% of the fleet, VLGCs ${OB.vlgc}%, product tankers ${OB.product}%). Management says it does not forecast and warns that "the chances of the market coming off due to oversupply increase".` },
    { h: 'The discipline is real', p: `Net debt of USD361 mn at the peak became net cash of USD593 mn; borrowings fell from ₹6,540 cr (FY15) to ₹799 cr (Jun-26); dividends every quarter for 18 quarters; the fleet is renewed by selling old ships into high prices. Consolidated NAV per share compounded 26% a year over five years (company). Governance is clean.` },
    { h: 'But a third of the price is cash, and cash earns 6-7%', p: `Net cash of ~₹${n0(cashNow)} cr after the buyback is ${Math.round(cashNow / mcap * 100)}% of the market value. Management will not buy ships at today's prices, so the cash is waiting. The market already pays ${n2(NAVX.pExNav)}x management's fleet value (NAV less cash), the same discount Nomura applies to its Sep-28E NAV.` },
    { h: `Valuation: ${pbMult}x book on the rule; ~₹${n0(EXCASH.v)} if cash is counted at par`, p: `The house rule takes GE Shipping's own median forward P/B since Apr-2021 (${n2(HPB.med)}x) and the sector's ${Math.abs(PB5.f).toFixed(1)}% de-rating: ${pbMult}x on Sep-28E book (₹${n0(bvSep28)}) = {{dcf.tp|inr}}. That multiple applies a 30% discount to the cash too. Valuing net cash at par and the rest of book on the same rule gives ~₹${n0(EXCASH.v)} (HOLD), which is the value we would underwrite; Nomura's ₹${n0(NOM.tp)} needs today's ship prices to hold to 2028.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['Book value/share (₹)', 'bvps', 'n0'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Balance sheet', v: 'GREEN' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Tanker and VLGC rates through the Strait of Hormuz standoff: any settlement or reopening would shorten voyages quickly (two-way risk).',
    'Q2FY27 results (due by mid-November 2026): Q2 days were 46-61% fixed for tankers at the Q1 call.',
    `The rest of the buyback: up to ₹900 cr in total (at least ₹675 cr under SEBI's 75% rule), ₹${n0(CAP.buybackCr30Sep)} cr spent by 30-Sep-2026; closes by 11-Dec-2026 at the latest.`,
    'Order-book deliveries from 2027 (crude tankers 27% of the fleet) and second-hand ship prices: a fall would let management deploy its cash.',
    'Offshore: re-pricing of two jack-up rigs in FY27 (one already awarded a three-year contract) and the government\'s offshore exploration push.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'line', title: 'Crude-tanker earnings tripled in a year; product tankers nearly doubled', unit: 'GE Shipping fleet TCY (USD per day)', x: QL, series: [{ name: 'Crude carriers', values: QL.map(q => TCY[q].crude), fmt: 'num' }, { name: 'Product carriers', values: QL.map(q => TCY[q].product), fmt: 'num' }, { name: 'Dry bulk', values: QL.map(q => TCY[q].bulk), fmt: 'num' }], labels: 'last', source: 'Company quarterly presentations' },
      { type: 'column', title: 'Quarterly profit: ₹1,309 cr in Q1FY27, a record by far', unit: 'Net profit per quarter (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'Net profit', values: QS.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'column', title: 'The supply response: order books are large for every ship type GE Shipping owns', unit: 'Order book, % of the existing fleet (Jun-2026)', x: ['Crude tankers', 'Product tankers', 'VLGC (LPG)', 'Dry bulk'], series: [{ name: 'Order book', values: [OB.crude, OB.product, OB.vlgc, OB.bulk], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation (industry reports)' },
      { type: 'column', title: 'From net debt to net cash in five years', unit: 'Net cash (₹ crore; negative = net debt)', x: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net cash', values: [...['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(l => { const i = A.labels.indexOf(l); return Math.round(A.cash[i] + A.investments[i] - A.borrowings[i]); }), ...F.treasury.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM Research estimates' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹44 (FY22) to ₹206 (FY26); our FY27E ₹${n0(eps[0])} is the peak`, unit: 'EPS (₹)', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [...['FY21', 'FY22', 'FY23', 'FY24', 'FY25'].map(l => X.EPS[2000 + +l.slice(2)]), 206.11, ...eps].map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Company (FY26 as reported); GAM Research' },
      { type: 'line', title: `Forward P/B since FY15: below 0.6x in the slumps, ${n2(X.NOW.pb)}x now`, unit: 'Price ÷ next year-end book (x)', x: pbLong.map(x => x[0]), series: [{ name: 'Forward P/B', values: pbLong.map(x => x[1]), fmt: 'n2', thin: true }], labels: 'extremes', yearTicks: true, yearStep: 2, source: 'Screener.in; GAM Research (GESHIP.mult.js)' },
    ] },
    { pair: [
      { type: 'column', title: `What each view pays for Sep-28E book (₹${n0(bvSep28)})`, unit: 'x Sep-28E book', x: ['Bear', 'GAM base', 'Price today', 'Ex-cash form', 'Nomura TP', 'Bull'], series: [{ name: 'P/B', values: [X.MULT.pb.bear, pbMult, Math.round(pbImplied * 100) / 100, Math.round(EXCASH.v / bvSep28 * 100) / 100, Math.round(NOM.tp / bvSep28 * 100) / 100, X.MULT.pb.bull], fmt: 'n2' }], labels: 'all', source: 'GAM Research; Nomura (press reports, 28-Sep-2026)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the cross-checks and the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['Nomura (Buy) *', 'NAV, Nomura form, our cash', 'DCF', 'Ex-cash P/B form', 'EV/EBITDA', 'GAM (base, P/B)', 'P/E'], series: [{ name: 'Value', values: [NOM.tp, Math.round(NAVX.flat), Math.round(X.mv('dcf').value), EXCASH.v, Math.round(X.mv('ev').value), V.tp, Math.round(X.mv('pe').value)], fmt: 'num' }], labels: 'all', source: 'GAM Research; * press reports of the note' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P2.shipping, P2.offshore, P3.moat, p.financials, P3.record, p.capital, P3.quality, p.balance,
    { ...P3.ownership, blocks: [...p.ownershipBase.blocks, ...P3.ownership.blocks] }, P4.forecasts, P4.street, P4.valuation, P5.risks, p.statements, P5.glossary],
  statementNotes: P5.statementNotes,
};
