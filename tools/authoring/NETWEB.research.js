// NETWEB report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and hardware peers,
// mix and margins, customers and orders, AI and policy, operations, moat, guidance record, earnings quality, ownership,
// governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in NETWEB.ctx.js. Forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./NETWEB.ctx');
const { V, M, F, n0, n1, pc1, Q1, FY26, A24, A25, A26, CUS, price, eps, mv, epsSep28, peMult, HB, FW, rating, medTp, EPS26, EPS26REP, REV, RB, chartList, MN, MNPS, peNow, SENSV, evAdj, dcfAdj, QIPD } = X;
const P2 = require('./NETWEB.part2'), P3 = require('./NETWEB.part3'), P4 = require('./NETWEB.part4');
const gapFy28 = (eps[1] / MNPS(MN.eps.FY28E) - 1) * 100, Hw = [SENSV[2], SENSV[3]];

const cover = {
  headline: `India's home-grown AI-hardware champion, priced as if FY27's one-off government orders become the norm; at a sector-adjusted ${peMult}x Sep-28E earnings we initiate with ${rating}`,
  lead: `Netweb designs and builds supercomputers, private clouds and NVIDIA-GPU servers in Faridabad under its own Tyrone brand, for Indian research labs, government, defence and enterprises. Revenue doubled in FY26 to ₹${n0(FY26.revenueCr)} cr (+90%) and Q1FY27 was +${n0(Q1.yoyPct)}%, driven by two "strategic" AI orders worth ₹2,184 cr (₹1,734 cr under the IndiaAI Mission) that management says not to annualise. We model revenue of {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr in FY27-29E: the organic business +30-35% a year, the strategic orders delivered in FY27 and only partly replaced after, so FY28E is flat. EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])} on the post-QIP share count, ${n1(Math.abs(gapFy28))}% ${gapFy28 < 0 ? 'below' : 'above'} MNCL for FY28E. The street values the stock on **P/E on one-year-forward earnings** (ICICI Securities 66x, MNCL 55x). Its own median one-year-forward P/E since 1-Feb-2024 (six months after listing) is ${n1(HB.med)}x; cut by the IT sector's ${Math.abs(FW.pe).toFixed(1)}% de-rating over the same window (the house rule for a company outside the set), that gives **${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): SELL**. Hardware peer sets instead of the IT set give ${Hw[0].m}x and ${Hw[1].m}x: still SELL. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)} and DCF ₹${n0(mv('dcf').value)} (₹${n0(evAdj)} and ₹${n0(dcfAdj)} with the QIP cash). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real franchise, now mostly GPU pass-through', p: `Netweb has built India's research supercomputers for two decades and is the Indian-made option for buyers who must keep data at home. But AI systems were ${Math.round(Q1.aiSharePct)}% of Q1FY27 revenue, and on those NVIDIA keeps most of the value: the gross margin fell from ~27% (FY23) to ~21%. The EBITDA margin has held at 13-15% only because revenue grew faster than costs.` },
    { h: 'FY27 is contracted; FY28 depends on orders nobody has seen', p: `₹${n0(RB.large[0])} cr of strategic orders was unbilled at Mar-26 and lands in FY27. For FY28-29 we assume ₹${n0(REV[1].large)}-${n0(REV[2].large)} cr a year of new large orders, about two-thirds of FY27's level; none of that size had been announced by 30-Sep. Top-5 customers were ${Math.round(CUS.top5Pct.Q1FY27)}% of Q1FY27 revenue (${Math.round(CUS.top5Pct.FY24)}% in FY24).` },
    { h: 'Growth has eaten cash: net debt, then a ₹1,200 cr QIP', p: `Customer advances (₹413 cr at Mar-26) made the balance sheet look cash-rich; by Jun-26 Netweb had ₹200 cr of net debt, and in August it sold ${QIPD.shares.toLocaleString('en-IN')} new shares at ₹${n0(QIPD.issuePrice)} (4.4% dilution) for working capital. Operating cash flow over FY22-26 was under half of profit.` },
    { h: `Valuation: the rule gives ${peMult}x; the stock trades at ~${Math.round(peNow)}x`, p: `At ₹${n0(price)} the stock is ${n1(peNow)}x our Sep-28E EPS and ${n1(price / eps[1])}x FY28E. Every sensitivity we ran is a SELL, including both hardware factors and the stock's own ${n1(HB.med)}x median with no factor (₹${n0(SENSV[7].v)}). The street median target is ₹${n0(medTp)}; even ICICI Securities' 66x, applied to our earnings, only matches today's price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due in October-November 2026): how much of the ~₹1,195 cr of remaining strategic orders is billed, and the margin on it.',
    'New large AI orders: IndiaAI Mission GPU rounds, sovereign-AI and state data-centre tenders, enterprise AI factories.',
    'Use of the ₹1,200 cr QIP money and the cash cycle (guided 90-110 days).',
    'NVIDIA platform transitions (Blackwell to its successors) and memory prices: supply sets the delivery pace.',
    'Promoters\' 12-month no-sale commitment after the Feb-2026 block ends around Feb-2027.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QL = M.quarterly.labels, QS = M.quarterly.sales;
const cl = chartList, fx = cl.map(x => x[0]), fv = cl.map(x => x[1]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Quarterly revenue: ₹${n0(QS[QL.indexOf('Q1FY26')])} cr in Q1FY26, ₹${n0(QS.at(-1))} cr in Q1FY27`, unit: 'Revenue per quarter (₹ crore)', x: QL, series: [{ name: 'Revenue', values: QS, fmt: 'num' }], labels: 'all', source: 'Screener.in quarterly results' },
      { type: 'stacked', title: 'AI systems: 11% of revenue in FY24, 43% in FY26', unit: 'Revenue by product line (₹ crore)', x: ['FY24', 'FY25', 'FY26'], series: [['ai', 'AI systems'], ['hpc', 'HPC'], ['cloud', 'Private cloud & HCI'], ['other', 'Servers, storage, software']].map(([k, nm]) => ({ name: nm, values: [A24, A25, A26].map(a => Math.round(k === 'other' ? a.dcServers + a.hps + a.softwareOther : a[k])), fmt: 'num' })), labels: 'all', minLabel: 60, source: 'Q1FY27 presentation' },
    ] },
    { pair: [
      { type: 'line', title: 'Top-5 customers: 50% of revenue in FY24, 81% in Q1FY27', unit: '% of revenue', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Top 5', values: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'].map(y => CUS.top5Pct[y]), fmt: 'pct' }], labels: 'all', min: 0, max: 100, source: 'Company presentations' },
      { type: 'stacked', title: 'Revenue build: the strategic orders make FY27E, then a flat FY28E', unit: '₹ crore', x: ['FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Organic', values: [RB.organicBase, ...REV.map(r => r.organic)].map(Math.round), fmt: 'num' }, { name: 'Large strategic AI orders', values: [FY26.strategicRevCr, ...REV.map(r => r.large)].map(Math.round), fmt: 'num' }], labels: 'all', minLabel: 200, source: 'Company; GAM estimates (FY28-29E large orders assumed, none announced)' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹${n1(EPS26)} (FY26 pro forma) to ₹${n1(eps[0])} in FY27E, then flat`, unit: 'EPS (₹; FY26 on post-QIP shares)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: `Screener.in; GAM estimates FY27-29E. FY26 reported Rs${n1(EPS26REP)}` },
      { type: 'line', title: 'EBITDA margin: 13-16% since FY22; guided 13-14%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: ${n1(HB.med)}x median since Feb-2024, ${n1(fv.at(-1))}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fx, series: [{ name: 'Forward P/E', values: fv, fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since 1-Feb-2024: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; reported EPS FY24-26; GAM estimates FY27-28E on the shares outstanding at each date' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...X.withTp.map(s => s.broker.replace(' (MNCL)', '') + (s.verified ? '' : ' *')), `Street median (${X.tps.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...X.withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press (May-Jul 2026); * aggregator row, not verified; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.segments, P2.customers, P2.ai, P2.operations, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
