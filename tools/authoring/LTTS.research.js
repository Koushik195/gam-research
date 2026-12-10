// LTTS report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and ER&D peers,
// segments, deals, AI, people, moat, guidance record, earnings quality, ownership, governance, forecasts, street,
// valuation incl. the deal windows, risks, glossary, statement notes). Shared inputs in LTTS.ctx.js / ctx2.js. Forecast
// and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./LTTS.ctx2');
const { V, n0, n1, pc1, SQ, SG, Q1, FY26, price, eps, mv, epsSep28, peMult, F5A, F5, fwdAdj, rating, medTp, usd, usdGrowth, EPS26ADJ, avgEps, ebitM, SENS, SEGS, SN, D } = X;
const P2 = require('./LTTS.part2'), P3 = require('./LTTS.part3'), P4 = require('./LTTS.part4');
const gapFy28 = (eps[1] / avgEps('FY28E') - 1) * 100, own = SENS[4], streetCase = SENS[5];

const cover = {
  headline: 'The portfolio reset is done and margins are rising; at a sector-adjusted 21.5x the stock is a BUY, but only just',
  lead: `L&T Technology Services is India's largest listed engineering R&D (ER&D) services firm by revenue (FY26 revenue ₹${n0(FY26.revenueRsM / 10)} cr / US$${n0(FY26.usdRevM)} m on continuing operations; EBIT ${FY26.ebitPct}%), 73.5% owned by Larsen & Toubro. It designs and tests products for auto, truck, aerospace, plant, medical-device, chip and telecom clients, a different job from running banks' IT. The last two years were poor: FY26 growth guidance was cut from double digit to mid-single digit, profit has been flat at ~₹1,280 cr since FY24, and the SWC business bought from L&T in FY24 was sold in Sep-2026 for ₹452 cr, about half its price. FY27 starts cleaner: EBIT rose for four quarters to ${Q1.ebitPct}% in Q1FY27, Sustainability grows double digit and management targets mid-16% EBIT by Q4FY27. We model USD revenue +${usdGrowth.map(g => n1(g)).join('% / +')}% in FY27-29E, EBIT ${ebitM.map(m => n1(m)).join('% / ')}% and EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}, close to the street. The street values LTTS on **P/E** at 20-21x FY28E. Its own median one-year-forward P/E since Apr-2021 is ${n1(F5A.med)}x; cut by the IT sector's ${Math.abs(F5.pe).toFixed(2)}% de-rating over five years, that gives **${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, a hair above the +15% line. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A cleaner business after the reset', p: `SWC (Smart Cities, telecom infrastructure; ~10% of FY25 revenue, low margin) is gone and Intelliswift (US software services, bought Jan-2025) is integrated. What remains: Mobility ${Q1.segments.mobility.pct}%, Sustainability ${Q1.segments.sustainability.pct}% and Tech ${Q1.segments.tech.pct}% of Q1FY27 revenue, with Sustainability at a ${Q1.segments.sustainability.margin}% segment margin and +${Q1.segments.sustainability.yoy}% YoY. Large-deal wins were US$855 m in FY26; the first US$50 m+ client arrived in Q4FY26.` },
    { h: 'Margins are the reliable lever; growth is not yet', p: `EBIT went 13.7% → 14.1% → 14.8% → 15.2% → ${Q1.ebitPct}% over five quarters on mix, SWC's exit and Intelliswift fixes. Revenue is slower: Q1FY27 USD revenue was +${Q1.usdYoyPct}% YoY (CC +${Q1.ccYoyPct}%) as Tech fell ${Math.abs(Q1.segments.tech.yoy)}% (MedTech program ended, telecom deal slipped). We model ${usdGrowth.map(g => n1(g)).join(' / ')}% USD growth, half the 13-15% Lakshya 31 aspiration; our FY28E EPS is ${n1(Math.abs(gapFy28))}% ${gapFy28 < 0 ? 'below' : 'above'} the MOSL/PL average.` },
    { h: 'Hedge losses hold back other income for a year', p: `LTTS sold forward about a year of dollars at ~₹92.4; at ~₹95-96 the hedges lose money (Q1FY27 FX −₹45.8 cr; hedge reserve −₹398 cr after tax at Mar-26). The CFO guided other income near Q1's ₹14.7 cr a quarter "for the next few quarters". We build FY27E net other income of ~₹${n0(X.OI_BUILD[0].net)} cr (MOSL ~₹108 cr), rising to ~₹${n0(X.OI_BUILD[1].net)} cr in FY28E as the book rolls off.` },
    { h: 'Valuation: the rule gives a thin BUY', p: `At ₹${n0(price)} LTTS trades at ${n1(price / epsSep28)}x our Sep-28E EPS and ${n1(price / eps[1])}x FY28E. Its trailing P/E is ${Math.abs(F5.own.move).toFixed(1)}% below its five-year median, in line with the peers' ${Math.abs(F5.pe).toFixed(1)}%. The rule gives ${peMult}x; reported EPS and the SWC variant give the same, the Intelliswift window 21x (₹${n0(SENS[2].v)}, a HOLD). The street's 20.3x on FY28E gives ₹${n0(streetCase.v)}. The upside is real but small; the rating sits on the BUY threshold.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBIT margin', 'ebitMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): the delayed telecom deal and other Q1 slippages, Tech back to growth, and EBIT moving toward mid-16%.',
    'Large-deal TCV back above US$150-200 m a quarter (Q1FY27 ~US$100 m vs US$182 m in Q4FY26).',
    'Hedge losses in other income tapering through H2 FY27, as the CFO indicated.',
    'Use of ₹3,800 cr+ of cash and investments after the SWC proceeds: payout, buyback or another deal.',
    'European auto and Tier-1 budgets: vendor consolidation is an opportunity, budget cuts a risk.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const segYoy = SEGS.map(k => Q1.segments[k].yoy);
const usdLabels = ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], usdVals = [SG.usdHistory.FY25, SG.usdHistory.FY26, ...usd.map(u => Math.round(u.tot))];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'line', title: `EBIT margin: up for four straight quarters, ${SQ[0].ebitPct}% to ${Q1.ebitPct}%`, unit: 'EBIT margin (%), company basis, continuing operations', x: SQ.map(q => q.q), series: [{ name: 'EBIT margin', values: SQ.map(q => q.ebitPct), fmt: 'pct' }], labels: 'all', min: 12, max: 17, source: 'LTTS releases (Q2FY26 derived from FY26 less other quarters)' },
      { type: 'column', title: 'USD revenue: flat at ~US$306-311 m a quarter for five quarters', unit: 'Revenue per quarter (US$ m, continuing)', x: SQ.map(q => q.q), series: [{ name: 'USD revenue', values: SQ.map(q => q.usdRevM), fmt: 'num' }], labels: 'all', source: 'LTTS releases and calls; Q1FY26 and Q2FY26 derived' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Q1FY27 by segment: Sustainability +11%, Tech −11% YoY', unit: 'USD revenue growth, Q1FY27 YoY (%)', x: SEGS.map(k => SN[k]), series: [{ name: 'YoY', values: segYoy, fmt: 'pct' }], labels: 'all', source: 'Q1FY27 investor release' },
      { type: 'column', title: 'US dollar revenue: ~8% a year in our forecasts, half the Lakshya 31 aspiration', unit: 'Revenue (US$ m, continuing operations)', x: usdLabels, series: [{ name: 'USD revenue', values: usdVals, fmt: 'num' }], labels: 'all', source: 'LTTS releases; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Segment margins, Q1FY27: Sustainability earns twice the other two', unit: 'Segment margin (%)', x: SEGS.map(k => SN[k]), series: [{ name: 'Q1FY27', values: SEGS.map(k => Q1.segments[k].margin), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 investor release' },
      { type: 'column', title: `EPS: flat at ~₹120 for three years; ₹${n1(EPS26ADJ)} in FY26 before one-offs`, unit: 'EPS (₹; FY22-26 reported, FY25-26 incl. SWC)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E (continuing operations)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(F5A.med)}x median since Apr-2021, ~${Math.round(price / eps[1])}x now`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: F5A.med, text: `Median since Apr-2021: ${n1(F5A.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before the FY26 exceptional items; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...X.withTp.map(s => s.broker), `Street median (${X.tps.length} targets)`, 'GAM (base)'], series: [{ name: 'Target', values: [...X.withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press round-up (14-15 Jul 2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.segments, P2.deals, P2.ai, P2.people, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
