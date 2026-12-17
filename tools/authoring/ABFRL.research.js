// Aditya Birla Fashion and Retail report, part B: cover, the story in charts, and the merger of part2-6 (business, history
// and corporate actions, industry, tailwind test, segments, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in ABFRL.ctx.js; target and scenario figures are live
// tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./ABFRL.ctx');
const { F, V, A, b, SQ, M, n0, n1, n2, pc1, price, EVS, evMULT, ALT, tpEv, rating, medTp, Q1, sa, C, mo, em, ebSep, ndSep27, shares, parts, part, sotpPs, sotpUp, evSotp, BS, B25,
  fcfAfterLeases, CF, leaseCash, hi52, TMRW_ADJ, evNow, segMULT, sotpUnmoved, secEv } = X;
const P2 = require('./ABFRL.part2'), P3 = require('./ABFRL.part3'), P4 = require('./ABFRL.part4'), P5 = require('./ABFRL.part5'), P6 = require('./ABFRL.part6');
const s26 = sa('FY26'), s25 = sa('FY25'), Q = M.quarterly;
const tpEv27 = m => (m * ebSep - ndSep27) / shares;
const nd = [...A.labels.map((l, i) => A.borrowings[i] - A.cash[i] - A.investments[i]), ...F.treasury.map(v => -v)].map(Math.round);

const cover = {
  headline: `What is left after the demerger: Pantaloons, ethnic wear and loss-making new bets. With the retail sector's de-rating in the multiples the parts are worth ₹${n1(sotpPs)} against a ₹${n1(price)} share price: ${rating}, target {{dcf.tp|inr}}, and the call is sensitive to that one choice`,
  lead: `Aditya Birla Fashion and Retail (ABFRL) demerged its Madura lifestyle brands into ABLBL in May 2025. What remains is the Pantaloons department-store chain (${Math.round(s26.pantRev / s26.consRev * 100)}% of revenue), India's widest ethnic-wear portfolio (Sabyasachi, Tarun Tahiliani, TCNS, Tasva), luxury retail and TMRW, a house of digital-first brands; ${n0(C.business.stores.Jun26)} stores in all. FY26 revenue was ₹${n0(C.fy26.revenue)} cr (+${n1((C.fy26.revenue / C.fy25.revenue - 1) * 100)}%) and EBITDA before other income ₹${n0(C.fy26.operatingProfit)} cr, but the group lost ₹${n0(-C.fy26.pat)} cr after depreciation and interest and used ~₹${n0(-fcfAfterLeases('FY26'))} cr of cash after capex and leases. The share price has fallen from ₹${n0(hi52)} to ₹${n1(price)} in a year. We value the parts on Sep-28E at the brokers' segment multiples moved by the retail peers' de-rating (${pc1(secEv)}), less net debt and leases: ₹${n2(sotpPs)} a share (${pc1(sotpUp)}), a SELL on our rule. The same multiples unmoved give ₹${n2(sotpUnmoved)} (a BUY); one multiple for the whole company gives ₹${n0(tpEv(evMULT.base))}-${n0(tpEv27(evMULT.base))}; the DCF is negative.`,
  arguments: [
    { h: 'Pantaloons pays for everything else', p: `The Pantaloons segment earned ₹${n0(s26.pantEbitda)} cr of the group's ₹${n0(s26.segEbitda)} cr of segment EBITDA in FY26, at a ${n1(s26.pantEbitda / s26.pantRev * 100)}% margin after Ind AS 116. But like-to-like growth was ${s26.pantLtl}% in FY26 and ${Q1.ltlPantaloons}% in Q1FY27, the store count is slightly down, and only half of a ~4% rise in input costs has been passed on. It is ₹${n1(part('Pantaloons').perShare)} of our ₹${n1(evSotp / shares)} of enterprise value per share.` },
    { h: 'Ethnic has turned; TMRW has not', p: `Ethnic EBITDA rose from ₹${n0(s25.ethEbitda)} cr to ₹${n0(s26.ethEbitda)} cr in FY26 on ${n1((s26.ethRev / s25.ethRev - 1) * 100)}% growth, led by the designer brands ABFRL owns 51% of. TMRW lost ₹${n0(-s26.tmrwEbitda)} cr on ₹${n0(s26.tmrwRev)} cr of revenue; management expects it to be profitable 'between '29 to '30'. We value TMRW on sales and deduct the losses still to come (₹${n0(-TMRW_ADJ.base)} cr at present value).` },
    { h: 'Losses and leases are eating the balance sheet', p: `Net cash of ₹${n0(-B25.netDebtExLeasesCo)} cr at Mar-25, after ₹4,239 cr of new equity, became net debt of ₹${n0(BS.netDebtExLeasesCo)} cr at Mar-26; with leases it is ₹${n0(X.netDebtCo)} cr. We forecast a loss in every year to FY29E and net debt incl. leases of ₹${n0(nd[4])} cr by Mar-29E. Partners also hold put options carried at ₹${n0(BS.nciPutLiability)} cr.` },
    { h: 'Valuation: a thin equity slice, so the multiple decides the rating', p: `Motilal Oswal's August multiples (Pantaloons 9x, ethnic 9.5x) moved by the sector's ${pc1(secEv)} become ${segMULT.pant.base}x and ${segMULT.eth.base}x. The parts are then worth ₹${n0(evSotp)} cr (${n1(evSotp / ebSep)}x Sep-28E EBITDA); after ₹${n0(ndSep27)} cr of net debt and leases the equity is ₹${n2(sotpPs)} a share. Unmoved multiples give ₹${n2(sotpUnmoved)}. One turn on Pantaloons' multiple is ₹${n1(part('Pantaloons').metric / shares)} a share, and HOLD starts only ₹${n2(price * 0.95 - sotpPs)} above our value. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr; forecasts before tax credit)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (sector move in the base)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): management expects the ~4% input-cost inflation to land mostly in Q2 and Q3.',
    'Q3FY27, the festive and wedding quarter: the test of the guided 20%+ ethnic growth and high-single-digit Pantaloons like-to-like growth.',
    'TMRW: brand-level cash profitability guided within 12-18 months; ₹500 cr of debentures tied up.',
    'Standalone cash: ~₹1,000 cr at Jun-2026, guided to ~₹500 cr by March 2027; any sign of a further equity raise.',
    'Luxury: The Collective and Galeries Lafayette guided to break even together in H2FY27.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const YRS = [...A.labels, ...F.years];
const PN = [['Pantaloons', 'Pantaloons'], ['Ethnic', 'Ethnic'], ['TMRW', 'TMRW (net of losses)'], ['Less: ServiceNow', 'ServiceNow\'s stake'], ['Luxury', 'Luxury'], ['Less: inter', 'Elimination'], ['Less: net debt', 'Net debt and leases']];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[0])} cr (FY25), ₹${n0(A.sales[1])} cr (FY26); we see ~11% growth a year`, unit: 'Revenue (₹ crore, continuing operations)', x: YRS, series: [{ name: 'Revenue', values: [...A.sales, ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY26; GAM estimates FY27-29E' },
      { type: 'column', title: 'Segments FY26: Pantaloons earns the EBITDA, TMRW loses ₹207 cr', unit: '₹ crore (company basis)', x: ['Pantaloons', 'Ethnic', 'TMRW', 'Luxury & others'], series: [{ name: 'Revenue', values: [s26.pantRev, s26.ethRev, s26.tmrwRev, s26.othRev], fmt: 'num' }, { name: 'EBITDA', values: [s26.pantEbitda, s26.ethEbitda, s26.tmrwEbitda, s26.othEbitda], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation, slide 12' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: +11% in Q1FY27', unit: 'Revenue (₹ crore)', x: Q.labels, series: [{ name: 'Revenue', values: Q.sales, fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated quarterly results, continuing operations)' },
      { type: 'column', title: 'A loss in every quarter on the post-demerger perimeter', unit: 'Net profit, owners\' share (₹ crore)', x: Q.labels, series: [{ name: 'Net profit', values: Q.pat, fmt: 'num' }], labels: 'all', source: 'Screener.in (profit attributable to owners)' },
    ] },
    { pair: [
      { type: 'column', title: `Net debt incl. leases: ₹${n0(nd[1])} cr at Mar-26, ₹${n0(nd[4])} cr by Mar-29E on our numbers`, unit: '₹ crore (borrowings + lease liabilities − cash and investments)', x: YRS, series: [{ name: 'Net debt incl. leases', values: nd, fmt: 'num' }], labels: 'all', source: 'Screener.in (balance sheet); GAM estimates' },
      { type: 'column', title: 'FY26: operating cash did not cover capex, let alone leases', unit: '₹ crore (FY26)', x: ['Operating cash', 'Capex (net)', 'Lease payments', 'Interest', 'Free cash'], series: [{ name: 'FY26', values: [CF.FY26.cfo, -CF.FY26.capex + CF.FY26.capexProceeds, -leaseCash('FY26'), -CF.FY26.interestPaid, fcfAfterLeases('FY26')].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated cash-flow statement' },
    ] },
    { pair: [
      { type: 'hbar', title: `Sum of the parts: ₹${n1(evSotp / shares)} of businesses less ₹${n1(ndSep27 / shares)} of debt and leases = ₹${n1(sotpPs)} a share`, unit: '₹ per share (Sep-28E; net debt at Sep-27E)', x: PN.map(p => p[1]), series: [{ name: 'Value per share', values: PN.map(p => Math.round(part(p[0]).perShare * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${V.tp} vs the street and the whole-company cross-check`, unit: `₹ per share; CMP ₹${n1(price)}`, x: ['Emkay (11-Aug-26)', 'Axis (27-May-26)', 'MOSL (10-Aug-26)', 'Ambit (22-May-26)', 'Parts, brokers\' multiples unmoved', 'EV/EBITDA, Sep-27E debt', 'EV/EBITDA, Sep-28E debt', 'GAM (base)'], series: [{ name: 'Value', values: [em.tp, 70, mo.tp, 25, Math.round(sotpUnmoved), Math.round(tpEv27(evMULT.base)), Math.round(tpEv(evMULT.base)), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as dated; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
