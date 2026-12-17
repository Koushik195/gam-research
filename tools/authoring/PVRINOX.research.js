// PVR INOX report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// revenue build, costs and rent, capital-light growth, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in PVRINOX.ctx.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./PVRINOX.ctx');
const { ratingFor } = require('../../src/ratings');
const { F, V, A, b, Q1, f26, f25, f24, n0, n1, n2, pc1, price, mv, HEV, kEv, sectorEv, evMULT, evALT, evAt, preSep28, rating, medTp, medMult, evPreSepNow, evNow, SQ, C, D, rawTp, rawUp, pre, lines, latest, USED, drW, shortName, bankNetCashSep28, sellMult } = X;
const P2 = require('./PVRINOX.part2'), P3 = require('./PVRINOX.part3'), P4 = require('./PVRINOX.part4'), P5 = require('./PVRINOX.part5'), P6 = require('./PVRINOX.part6');
const FC = X.fwdEvChart.filter(x => x[0] >= X.WIN);
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const exact = HEV.med * kEv, exactTp = evAt(exact), up = v => (v / price - 1) * 100, turns = ratingFor(up(exactTp)) !== rating, BZ = C.business;

const cover = {
  headline: `A record year, net cash and a buyback are in the price: at ${n1(evPreSepNow)}x EBITDA after rent the stock sits just above the ${evMULT.base}x our rule gives`,
  lead: `PVR INOX is India's largest cinema chain: ${n0(BZ.screensJun26)} screens and about 31% of the country's box office. FY26 was a record: revenue ₹${n0(A.sales[b])} cr (+16.6%), EBITDA after rent (before Ind AS 116 and other income) ₹${n0(f26.preEbitda)} cr against ₹${n0(f25.preEbitda)} cr, and net debt before leases down to ₹162 cr. Q1FY27 doubled EBITDA again (₹${n0(Q1.ebitdaPre)} cr) and the company bought back ₹300 cr of shares at ₹1,450 in September. We forecast EBITDA after rent of ₹${pre.map(n0).join(' / ')} cr for FY27-29E, within 6% of the street. The street values the company on **EV/EBITDA before Ind AS 116** (8.5-10x) and so do we. The house rule (its own forward multiple since the first full merged year, median ${n1(HEV.med)}x, adjusted by the ${pc1(sectorEv)} move of ${USED.length} consumer and media peers against their medians over the same period) gives **${evMULT.base}x Sep-28E EBITDA of ₹${n0(preSep28)} cr plus net cash of ₹${n0(bankNetCashSep28)} cr = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** ${turns ? `It is a marginal call and it turns on rounding: the unrounded multiple (${n2(exact)}x) gives ₹${n0(exactTp)} (${pc1(up(exactTp))}), a ${ratingFor(up(exactTp))}. ` : ''}Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The business is in the best shape since the merger', p: `Admissions recovered to ${n1(f26.admitsMn)} mn, the ticket price rose 8% to ₹${f26.atp} and food spend 10% to ₹${f26.sph}; fixed costs grew under 5%. The margin after rent went from ${f25.preMarginPct}% to ${f26.preMarginPct}%. Capex fell to ₹${n0(C.fy26.cash.capex)} cr because developers now pay for most new screens, and free cash flow of ₹${n0(C.fy26.cash.fcfCompany)} cr repaid the debt. None of this is in dispute.` },
    { h: 'But the film slate decides the year, and FY26 was a good one', p: `The same screens sold ${n1(f24.admitsMn)} mn, ${n1(f25.admitsMn)} mn and ${n1(f26.admitsMn)} mn tickets in three years, and EBITDA after rent was ₹${n0(f24.preEbitda)} cr, ₹${n0(f25.preEbitda)} cr and ₹${n0(f26.preEbitda)} cr. With 71% of each extra rupee of revenue reaching EBITDA, one point of occupancy is about ₹180 cr. We assume admissions +${X.BL.admitsGrowth.join('% / +')}% on about 4.5% more screens a year, i.e. no fall in occupancy; a year like FY25 is in our bear case, not our base.` },
    { h: 'The multiple, not the earnings, is where we differ from the street', p: `Brokers apply 8.5-10x (median ${n1(medMult)}x; median target ₹${n0(medTp)}). The stock's own forward multiple since April 2024 has a median of ${n1(HEV.med)}x, but the QSR, retail, hotel and media stocks it is compared with trade ${n0(Math.abs(sectorEv))}% below their medians over the same period. Applying that gives ${evMULT.base}x. The market pays ${n1(evNow.pre)}x FY28E and ${n1(evPreSepNow)}x Sep-28E. On the street's median multiple our own numbers give ₹${n0(evAt(medMult))}.` },
    { h: 'A marginal SELL, and we say so', p: `The target is ${n1(Math.abs(rawUp))}% below the price; the SELL line is −5%. ${turns ? `Rounding the multiple from ${n2(exact)}x to ${evMULT.base}x is what tips it. ` : ''}Media peers alone would give ${evALT.media}x (₹${n0(evAt(evALT.media))}, a HOLD); the DCF gives ₹${n0(mv('dcf').value)}; the reported-basis cross-check ₹${n0(mv('ev').value)}. Below about ₹${n0(X.sellAbove)} the same target is a HOLD. The anonymous allegations reported on 7-Sep-2026, which the company denies, are an open governance question and are not in the numbers.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin (before rent)', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: D.governance.flag },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): admissions and occupancy after +7.6% and 25.3% in Q1; whether advertising turns.',
    'The second-half film slate: management expects Q3 and Q4 to carry the big releases; Q3FY26 EBITDA after rent was ₹316 cr.',
    'Any further disclosure on the anonymous allegations: the scope and result of the outside review, or questions from the exchanges or SEBI.',
    'Use of cash after the buyback: net cash before leases rebuilds quickly on our numbers; management says capital return is under evaluation.',
    'Screen openings against the 90-100 gross / 80 net guidance for FY27, and the first smart screens.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp), QL = SQ.map(q => q.q), PU = USED.slice().sort((a, c) => drW[a] - drW[c]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹6,107 cr (FY24) to ₹${n0(A.sales[b])} cr (FY26), ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: `Admissions decide the quarter: ${n1(Math.min(...SQ.map(q => q.admitsMn)))} mn to ${n1(Math.max(...SQ.map(q => q.admitsMn)))} mn`, unit: 'Admissions (million)', x: QL, series: [{ name: 'Admissions', values: SQ.map(q => q.admitsMn), fmt: 'n1' }], labels: 'all', source: 'Company results presentations' },
    ] },
    { pair: [
      { type: 'column', title: `EBITDA after rent: ₹${n0(f25.preEbitda)} cr (FY25), ₹${n0(f26.preEbitda)} cr (FY26), ₹${n0(pre[2])} cr in FY29E`, unit: 'EBITDA before Ind AS 116 and other income (₹ crore)', x: ['FY24', 'FY25', 'FY26', ...lines.map(r => r.y)], series: [{ name: 'EBITDA after rent', values: [f24.preEbitda, f25.preEbitda, f26.preEbitda, ...pre].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Company results presentations; GAM estimates FY27-29E' },
      { type: 'donut', title: 'Tickets 53% of revenue, food 31%', unit: '% of FY26 revenue', x: ['Tickets', 'Food and beverages', 'Advertising', 'Convenience fees', 'Other'], series: [{ name: 'Share', values: [f26.tickets, f26.fnb, f26.ads, f26.convenience, f26.otherOperating].map(v => Math.round(v / f26.revenue * 1000) / 10), fmt: 'pct' }], source: 'Q4FY26 presentation' },
    ] },
    { pair: [
      { type: 'column', title: 'Net debt before leases: ₹1,430 cr (Mar-23) to net cash (Jun-26)', unit: 'Borrowings less cash (₹ crore); negative = net cash', x: Object.keys(C.fy26.netDebtHistory), series: [{ name: 'Net debt before leases', values: Object.values(C.fy26.netDebtHistory).map(Math.round), fmt: 'num' }], labels: 'all', source: 'Company results presentations. Before the ₹300 cr buyback of September 2026.' },
      { type: 'line', title: `Forward EV/EBITDA after rent: ${n1(evNow.pre)}x now vs a ${n1(HEV.med)}x median since Apr-2024`, unit: 'EV before leases ÷ next full-year EBITDA before Ind AS 116 (x)', x: FC.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: FC.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; company EBITDA before Ind AS 116; FY27-28E GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: `Peers' EV/EBITDA against their medians since Apr-2024: median ${pc1(sectorEv)}`, unit: 'Trailing EV/EBITDA on 30-Sep-2026 vs median since 1-Apr-2024 (%)', x: PU.map(shortName), series: [{ name: 'vs own median', values: PU.map(s => Math.round(drW[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in EV/EBITDA series; GAM Research' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n2(price)}`, x: [...STL.map(s => `${s.broker.replace(' (private client group)', '').replace(' (institutional)', '')} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Dated notes Jul to Sep-2026 (see the street table); median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.revenue, P3.costs, P3.capitalLight, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
