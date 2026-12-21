// Engineers India report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, order book, consultancy, turnkey, the two stakes, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, notes). Shared inputs in ENGINERSIN.ctx.js / ctx2.js.
const X = require('./ENGINERSIN.ctx');
const { C, F, V, A, n0, n1, n2, pc1, SA, b, price, CO, COP, COPRE, MULT, SOTP, ALT, altTp, sector, rating, latest, medTp, coreSepNow, sepNow, core, Q1, FY26, BL, YRS, stakePs, coreF, yr, mvM, ASOF, sd } = X;
const P2 = require('./ENGINERSIN.part2'), P3 = require('./ENGINERSIN.part3'), P4 = require('./ENGINERSIN.part4'), P5 = require('./ENGINERSIN.part5'), P6 = require('./ENGINERSIN.part6');
const BAL = FY26.balance, OR = FY26.orders;
const byTp = [...latest].sort((a, c) => c.tp - a.tp);
const BLY = ['FY25', 'FY26', ...YRS];
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const q1g = (Q1.revenue / Q1.revenuePrev - 1) * 100;

const cover = {
  headline: 'India\'s refinery engineer, priced for more than its order book delivers',
  lead: `Engineers India (EIL) designs refineries, petrochemical plants and pipelines for a fee and builds some plants itself; the government owns 51.32%. It has no debt, ₹${n0(BAL.cashAndBank)} cr of cash and two unlisted stakes, 4.37% of Numaligarh Refinery and 26% of the Ramagundam urea plant, worth ₹${n1(stakePs)} a share at book. The order book is a record ₹${n0(Q1.orderBook)} cr, led by the Dangote refinery work in Nigeria, but revenue fell ${n1(-q1g)}% in Q1FY27 and FY26's ${n1(A.salesGrowth[b])}% growth included a ₹${n0(FY26.lumpy.turnkeyPriceAdjRevenue)} cr one-off. The street values EIL on **P/E**, PL Capital as a sum of the parts (core business plus the two stakes). We do the same: **${MULT.base}x core Sep-28E EPS of ₹${n2(SOTP.base.coreEps)}** (EIL's ${n1(CO.med)}x median one-year-forward core P/E since Apr-2021, adjusted ${pc1(sector)} for how capital-goods stocks trade against their own history) **plus ₹${n1(stakePs)} a share for the stakes** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The stock rose 54% in a year to ₹${n2(price)}, above all three broker targets (median ₹${n0(medTp)}). One flag: EIL's history has a regime break in July 2023 (core P/E ${n1(COPRE.med)}x before, ${n1(COP.med)}x since); the post-break window gives ₹${n0(altTp.post)}, still ${X.ratingAt(altTp.post)}.`,
  arguments: [
    { h: 'A record order book, but a quarter of it is turnkey and much of it is overseas', p: `₹${n0(Q1.orderBook)} cr at June 2026: consultancy ₹${n0(Q1.orderBookConsultancy)} cr (₹${n0(Q1.orderBookConsultancyOverseas)} cr overseas) and turnkey ₹${n0(Q1.orderBookTurnkey)} cr. Q1 inflow was only ₹${n0(Q1.inflowQ1)} cr; management guides ₹8,000 cr for FY27 and says new Middle East megaprojects are on hold.` },
    { h: 'FY26 looked better than it was', p: `Reported EPS rose to ₹${A.eps[b].toFixed(2)}; core EPS before the one-offs (excluding Ramagundam, the Numaligarh dividend and the ₹${n0(FY26.lumpy.turnkeyPriceAdjProfit)} cr turnkey release) was ₹${yr('FY26').coreEpsBefore.toFixed(2)}, up from ₹${yr('FY25').coreEpsBefore.toFixed(2)}. We forecast core EPS of ₹${n2(coreF[0])} / ₹${n2(coreF[1])} / ₹${n2(coreF[2])} for FY27-29E as consultancy rises to about 60% of revenue.` },
    { h: 'The stakes are real value but small', p: `Numaligarh ₹${n0(BAL.nrlFairValue)} cr (fair value) and Ramagundam ₹${n0(BAL.rfclCarrying)} cr (book): ₹${n1(stakePs)} a share, ${Math.round(stakePs / price * 100)}% of the price. Their income, about ₹{{as.otherIncomeBuild.rfclShare.0|num}} cr and ₹{{as.otherIncomeBuild.nrlDividend.0|num}} cr in FY27E, is left out of core EPS so it is not counted twice.` },
    { h: 'Valuation: the market pays a top-of-range multiple', p: `At ₹${n2(price)} the core business trades at ${n1(coreSepNow)}x Sep-28E core EPS after taking out the stakes, against a ${n1(CO.med)}x median since 2021 and ${n1(COP.med)}x since July 2023; ${n1(sepNow)}x consolidated. The consolidated P/E cross-check gives ₹${n0(mvM('pecons').value)} and the DCF ₹${n0(mvM('dcf').value)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): consultancy growth as the Dangote work ramps, and whether turnkey revenue recovers from ₹302 cr in Q1.',
    'Order inflow against the ₹8,000 cr FY27 guidance (₹2,750 cr by mid-August); the BPCL Andhra and IOCL Paradip phase 2 awards.',
    'Restart of Middle East project awards, and the first orders under the Saudi Aramco agreement.',
    'A first dividend from Ramagundam, which management expects in FY27; Numaligarh\'s expansion to 9 million tonnes.',
    'Any use of the cash ("other investment plans"); appointment of the independent directors the board still lacks.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Revenue by segment: consultancy leads from FY27E', unit: '₹ crore, consolidated; FY27-29E = GAM', x: BLY, series: [{ name: 'Consultancy and engineering', values: BLY.map(y => BL[y].cons), fmt: 'num' }, { name: 'Turnkey projects', values: BLY.map(y => BL[y].turn), fmt: 'num' }], labels: 'none', source: 'AR FY26 note 47 (FY25-26); GAM estimates' },
      { type: 'column', title: `Order book: ₹${n0(OR.bookMar25)} cr at Mar-25, ₹${n0(Q1.orderBook)} cr at Jun-26`, unit: '₹ crore at period end (standalone)', x: L5.concat(['Q1FY27']), series: [{ name: 'Order book', values: [...L5.map(l => yr(l).ob), Q1.orderBook], fmt: 'num' }], labels: 'all', source: 'Company presentations; Q1FY27 presentation (13-Aug-2026)' },
    ] },
    { pair: [
      { type: 'column', title: 'Segment margins: consultancy 22-30%, turnkey single digits (FY26 turnkey includes the one-off)', unit: 'Segment profit ÷ revenue, standalone (%)', x: L5, series: [{ name: 'Consultancy', values: L5.map(l => yr(l).consMargin), fmt: 'pct' }, { name: 'Turnkey', values: L5.map(l => yr(l).turnMargin), fmt: 'pct' }], labels: 'all', source: 'Company presentations; GAM arithmetic' },
      { type: 'column', title: 'EPS: reported vs core before lumpy items', unit: '₹ per share', x: L5, series: [{ name: 'Reported EPS', values: L5.map(l => yr(l).eps), fmt: 'n2' }, { name: 'Core EPS before lumpy items', values: L5.map(l => yr(l).coreEpsBefore), fmt: 'n2' }], labels: 'none', source: 'Screener.in; AR FY22, FY24, FY26; GAM arithmetic' },
    ] },
    { pair: [
      { type: 'column', title: `Share of Ramagundam's profit: −₹${n0(-C.history.jvShare.FY22)} cr in FY22, ₹${n0(Q1.jvShare)} cr in Q1FY27 alone`, unit: '₹ crore', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Share of joint-venture profit', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(l => C.history.jvShare[l]), Q1.jvShare], fmt: 'num' }], labels: 'all', source: 'AR FY22, FY26; Q1FY27 results' },
      { type: 'column', title: `What a share holds: ₹${n1(stakePs)} of stakes and ₹${n1(BAL.cashAndBank / X.shares)} of cash`, unit: '₹ per share, 31-Mar-2026', x: ['Numaligarh (fair value)', 'Ramagundam (book)', 'Cash and bank', 'Share price'], series: [{ name: '₹ per share', values: [BAL.nrlFairValue / X.shares, BAL.rfclCarrying / X.shares, BAL.cashAndBank / X.shares, price].map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY26; NSE close 30-Sep-2026' },
    ] },
    { pair: [
      { type: 'line', title: `Core forward P/E: ${n1(COPRE.med)}x median to mid-2023, ${n1(COP.med)}x since; ${n1(X.coreNow)}x on FY28E today`, unit: '(Price − stakes per share) ÷ next full-year core EPS (x)', x: [...core.map(x => x[0]), ASOF], series: [{ name: 'Core forward P/E', values: [...core.map(x => x[1]), Math.round(X.coreNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: MULT.base, text: `Our target: ${MULT.base}x (median ${n1(CO.med)}x)`, color: "#cf8f1f" }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); core EPS before lumpy items; GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n2(price)}`, x: [...byTp.map(s => `${s.broker} (${sd(s.date).replace(/^\d+-/, '')})`), 'GAM, post-2023 window', 'GAM (base)'], series: [{ name: 'Target', values: [...byTp.map(s => s.tp), altTp.post, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes (PL Capital 15-Aug-2026, ICICI Direct 18-Aug-2026); Business Today (2-Sep-2026) for 360 ONE Capital; median ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.consultancy, P3.turnkey, P3.stakes, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
