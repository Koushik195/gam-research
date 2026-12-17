// Jyothy Labs report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// segments, costs, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in JYOTHYLAB.ctx.js; forecast and valuation figures are live tokens ({{...}}) that follow
// assumptions.json. As of 30-Sep-2026, standalone basis.
const X = require('./JYOTHYLAB.ctx');
const { F, V, A, SQ, n0, n1, pc1, price, mv, FM, sector, MULT, ALT, epsSep, rating, medTp, Q1, FY26, BS, BL, sa, C, ST } = X;
const P2 = require('./JYOTHYLAB.part2'), P3 = require('./JYOTHYLAB.part3'), P4 = require('./JYOTHYLAB.part4'), P5 = require('./JYOTHYLAB.part5'), P6 = require('./JYOTHYLAB.part6');
const mo = ST.find(s => s.broker === 'Motilal Oswal'), el = ST.find(s => /Elara/.test(s.broker));
const cashPs = V.netCash / F.shares, M5 = C.margins5y;

const cover = {
  headline: `Lost two licensed brands and half its quarterly profit; at a 52-week low the house rule gives ${rating} at ₹${n0(V.tp)}`,
  lead: `Jyothy Labs makes Ujala fabric whitener and detergents, Exo dishwash, Henko, Maxo insecticides and Margo soap, sold through ${C.profile.outletsMn} million outlets. FY26 revenue was ₹${n0(FY26.revenue)} cr (+${FY26.growthPct}%), EBITDA margin ${n1(FY26.ebitdaMarginPct)}% and EPS ₹${FY26.eps}, with no debt and ₹${n0(BS.treasury)} cr of cash and investments. Two things then went wrong together. Henkel did not renew the Pril and Fa licences (last sale 31-May-2026; ~₹${n0(BL.base.prilFa)} cr or ~8% of revenue on our inference, the company has not disclosed it), and input prices rose 30-35% after the West Asia conflict. Q1FY27 revenue rose ${n1(Q1.growthPct)}% (+${Q1.growthExPrilFaPct}% excluding the two brands), gross margin fell from ${Q1.grossMarginLyPct}% to ${Q1.grossMarginPct}% and profit halved to ₹${n1(Q1.pat)} cr. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. Brokers value the stock on P/E (Motilal Oswal ${mo.multiple}, Elara ${el.multiple}, both on FY28E). The house rule (own one-year-forward P/E median since April 2021, ${n1(FM.median)}x, cut by the ${Math.abs(sector).toFixed(1)}% de-rating of FMCG stocks) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**. The cross-checks, which count the cash in full, give ₹${n0(mv('ev').value)} (EV/EBITDA) and ₹${n0(mv('dcf').value)} (DCF); the street median is ₹${n0(medTp)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Fabric care is growing; the rest has to prove itself', p: `Fabric Care (48% of revenue) grew ${Q1.segments.fabric.growthPct}% in Q1FY27 with volume +${Q1.segments.fabric.volumePct}%. Home Care fell ${Math.abs(Q1.segments.home.growthPct)}% as Pril left (+${Q1.segments.home.growthExPrilPct}% without it) and earned ₹${n0(Q1.segments.home.ebit)} cr against ₹${n0(Q1.segments.home.ebitLy)} cr. A four-month-old Exo liquid has to replace Pril, and Henkel is free to relaunch it. We model revenue excluding Pril and Fa growing ~${n1(X.coreGrowth[0])}% in FY27E and ~9% after; reported FY27E growth is {{F.salesGrowth.0|chg}}.` },
    { h: 'Margins follow crude, and prices follow the leaders', p: `About 90% of sales are home-care products made from crude-linked inputs. Gross margin has swung between ${Math.min(...M5.grossMarginPct)}% (FY22) and ${Math.max(...M5.grossMarginPct)}% (FY25) and was ${Q1.grossMarginPct}% in Q1FY27, when costs rose 30-35% and the company raised prices ~3%. We model EBITDA margins of ${F.ebitdaMargin.map(n1).join(' / ')}% for FY27-29E: back to the FY26 level by FY29, not to the FY24-25 peak. Motilal Oswal has ${mo.margin.FY27E}% / ${mo.margin.FY28E}% for FY27-28E.` },
    { h: 'The balance sheet is the cushion', p: `No debt, ₹${n0(BS.treasury)} cr of cash and investments at Mar-2026 (~₹${n0(BS.netCashQ1FY27)} cr in August after the dividend), operating cash flow of ₹${n0(FY26.cfo)} cr in FY26 and a ₹3.50 dividend. Net cash is ~₹${n0(cashPs)} a share at Mar-2027E, ${Math.round(cashPs / price * 100)}% of the price. A P/E gives little credit for it; EV/EBITDA and the DCF do, which is why they sit ${Math.round(mv('dcf').vsTarget)}-${Math.round(mv('ev').vsTarget)}% above our target.` },
    { h: 'Valuation: de-rated in line with the sector, on lower earnings', p: `At ₹${n1(price)} the stock is ${Math.abs(Math.round(X.offPeak))}% below its September 2024 peak and trades at ${n1(X.fwd27)}x FY27E, ${n1(X.fwdNow)}x FY28E and ${n1(X.sepNow)}x Sep-28E EPS. The rule gives ${MULT.base}x. The last-12-month and since-April-2025 windows give ${ALT.last12}x (₹${n0(X.tpAt(ALT.last12))}) and ${ALT.a25}x (₹${n0(X.tpAt(ALT.a25))}); we show them but think them less believable, because those multiples were paid on earnings that then fell by a third.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the CFO expects a margin not "materially lower" than Q1\'s 8.4%; the gross margin and Home Care growth excluding Pril are the numbers to watch.',
    'Input prices: management expects the benefit of lower crude "more meaningfully from October, provided commodity prices remain stable".',
    'Exo bio-enzyme dishwash liquid and Maxo incense sticks: first full quarters on shelf; management will judge the Exo launch at the end of FY27.',
    'The Henkel dispute: the company says the matter is before a court; and whether Pril returns to Indian shelves under Henkel or a new partner.',
    'Use of ~₹850 cr of net cash: management says it is looking at acquisitions.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], ixA = y => A.labels.indexOf(y), r2 = v => Math.round(v * 100) / 100;
const NQ = SQ.filter(q => q.fabricCare != null), GQ = SQ.filter(q => q.grossMarginPct != null);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: 7.5% a year since FY19; FY27E is flat as Pril and Fa drop out', unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => A.sales[ixA(y)]), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone); GAM estimates FY27-29E' },
      { type: 'column', title: 'EPS: back to FY26\'s level only in FY28E', unit: 'EPS (₹)', x: [...FYS, ...F.years], series: [{ name: 'EPS', values: [...FYS.map(y => A.eps[ixA(y)]), ...F.eps.map(r2)], fmt: 'n1' }], labels: 'all', source: 'Screener.in (standalone); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'Gross and EBITDA margin: two input-cost cycles in six years', unit: '% of revenue', x: [...M5.fy, 'Q1FY27'], series: [{ name: 'Gross margin', values: [...M5.grossMarginPct, Q1.grossMarginPct], fmt: 'pct' }, { name: 'EBITDA margin', values: [...M5.ebitdaMarginPct, Q1.ebitdaMarginPct], fmt: 'pct' }], labels: 'all', source: 'Company presentations (FY21-26); Q1FY27 presentation' },
      { type: 'line', title: `Gross margin by quarter: ${GQ[0].grossMarginPct}% to ${Q1.grossMarginPct}% in ${GQ.length} quarters`, unit: 'Gross margin (%)', x: GQ.map(q => q.q), series: [{ name: 'Gross margin', values: GQ.map(q => q.grossMarginPct), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations; Motilal Oswal (12-Aug-2026)' },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue by segment: fabric care up, home care down as Pril leaves', unit: '₹ crore', x: NQ.map(q => q.q), series: [{ name: 'Fabric Care', values: NQ.map(q => q.fabricCare), fmt: 'num' }, { name: 'Home Care', values: NQ.map(q => q.homeCare), fmt: 'num' }, { name: 'Personal Care', values: NQ.map(q => q.personalCare), fmt: 'num' }], labels: 'none', source: 'Q1FY27 presentation (restated quarterly segments)' },
      { type: 'column', title: 'Segment profit: Q1FY27 against Q1FY26', unit: 'Segment result (₹ crore)', x: ['Fabric Care', 'Home Care', 'Personal Care'], series: [{ name: 'Q1FY26', values: ['fabric', 'home', 'personal'].map(s => Q1.segments[s].ebitLy), fmt: 'num' }, { name: 'Q1FY27', values: ['fabric', 'home', 'personal'].map(s => Q1.segments[s].ebit), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (12-Aug-2026)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(X.fwdNow)}x FY28E now vs a ${n1(FM.median)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; reported standalone EPS FY23-26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the cross-checks', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...X.current.map(s => s.broker.replace(' Capital', '')), 'Street median', 'EV/EBITDA', 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [...X.current.map(s => s.tp), medTp, Math.round(mv('ev').value), Math.round(mv('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (Jun-Aug 2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.costs, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
