// Sundram Fasteners report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, channels, non-auto, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in SUNDRMFAST.ctx.js; forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./SUNDRMFAST.ctx');
const { F, V, A, n0, n1, pc, price, mv, FM, sectorDr, MULT, epsSep, rating, postQ1, medTp, sellAbove, buyBelow, sepNow, trailPe, SQ, QL, SENS, b } = X;
const P2 = require('./SUNDRMFAST.part2'), P3 = require('./SUNDRMFAST.part3'), P4 = require('./SUNDRMFAST.part4'), P5 = require('./SUNDRMFAST.part5'), P6 = require('./SUNDRMFAST.part6');
const E = epsSep.base, r10 = v => Math.round(v / 10) * 10;

const cover = {
  headline: `A slow compounder that just found its export gear again; the house multiple leaves just enough room for a ${rating}`,
  lead: `Sundram Fasteners (TVS group) is India's largest maker of high-tensile fasteners and a supplier of pumps, powder-metal, cold-extruded and forged parts to Indian and global vehicle and engine makers (GM, Cummins, ZF, Garrett). For seven years it grew slowly (revenue +${n1(X.salesCagrHist)}% and EPS +${n1(X.epsCagrHist)}% a year, FY19-26); Q1FY27 revenue rose 20% as exports recovered (+23%) and domestic demand stayed strong (+16%). The stock rose 36% from early June to ₹${n0(price)} on 30-Sep-2026 (${n1(trailPe)}x the four reported quarters' EPS to Jun-2026). We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E (+${Math.round(X.epsCagrFwd)}% a year). The street values SFL on **P/E on one-year-forward EPS** (Monarch Networth 30x Jun-28E). The house multiple, its ${n1(FM.median)}x forward-P/E median since Apr-2021 cut by the ${Math.abs(sectorDr).toFixed(1)}% auto-component de-rating, is **${MULT.base}x Sep-28E EPS of ₹${n1(E)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, on the edge of HOLD (BUY below ~₹${n0(buyBelow)}). Flag: the stock de-rated in 2025; on its forward median since Apr-2025 (${n1(X.post25)}x) the same rule gives ~₹${n0(r10(SENS.post25 * E))}. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real franchise in an unglamorous product', p: 'Single source on special fasteners at most Indian OEMs and 50-60% of their standard fasteners; long-standing export relationships with GM and Cummins; leadership in water and oil pumps; low debt (net debt ~0.4x EBITDA, CRISIL A1+). Non-auto (wind and aerospace fasteners, rail, industrial, tractors) is ~35% of revenue and earns 1-2 points more margin.' },
    { h: 'But growth and returns have been mediocre for years', p: 'Revenue grew 4.7% a year in FY19-26 and EPS 3.7%; ROCE fell from 27-29% (FY17-19) to 17-18%; the cash conversion cycle stretched from ~100 to ~175 days. Pass-through contracts protect margins but cap them: EBITDA has been 15-16% since FY23.' },
    { h: 'FY27 should be the best year since FY23, and we model it', p: `Exports are recovering from the tariff year (Class 8 truck orders +20-25%, GM/Stellantis programmes ₹200-250 cr this year vs <₹50 cr) and the domestic cycle is strong. We model revenue +{{F.salesGrowth.0|n1}}% / +{{F.salesGrowth.1|n1}}% / +{{F.salesGrowth.2|n1}}% and EBITDA margins {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}: below Monarch Networth's 16.1-17.0% and EPS ₹33.2 / ₹40.3 / ₹48.3.` },
    { h: 'Valuation: fair to slightly cheap on the rule, not on the cash flows', p: `At ₹${n0(price)} SFL trades at ${n1(sepNow)}x Sep-28E EPS against a ${n1(FM.median)}x forward median since Apr-2021, a median inflated by the FY24-25 peak (48x). The rule gives ${MULT.base}x and {{dcf.tp|inr}}, a hair above the BUY line; the DCF (₹${n0(mv('dcf').value)}) says the market already pays for many years of growth because working capital absorbs much of the cash. The single fundamental post-Q1 target (Monarch, ₹${n0(medTp)}) is close to ours.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the ~20% growth run-rate holds and the indirect-cost recovery lifts the margin towards 16.5% (standalone).',
    'US Class 8 truck orders and the EPA-2027 pre-buy; any change to US tariffs on Indian auto parts and Section 232 duties on steel and aluminium content.',
    'Ramp-up of the GM and Stellantis EV/ICE programmes (₹200-250 cr in FY27) and new European business (Garrett Motion, ZF).',
    'Non-auto: wind-fastener capacity to ~₹500 cr a year, aerospace from ~₹100 cr towards the ₹500 cr target.',
    'Working capital: the cash conversion cycle back towards ~150 days (management).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹4,558 cr (FY19) to ₹6,289 cr (FY26), ₹${n0(F.sales[2])} cr by FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'line', title: 'Exports fell for three quarters on US tariffs, then turned: +23% in Q1FY27', unit: 'Year-on-year growth, standalone (%)', x: QL, series: [{ name: 'Domestic', values: SQ.map(q => q.domYoY), fmt: 'pct' }, { name: 'Exports', values: SQ.map(q => q.expYoY), fmt: 'pct' }], labels: 'all', min: -20, max: 30, source: 'Company quarterly decks; Q2FY26 exports derived from the year total' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 15-16% since FY23; we assume a slow climb to 16.5%', unit: 'EBITDA margin (%), Screener basis', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: 'Screener.in; GAM estimates' },
      { type: 'line', title: `ROE: 27% in FY19, ${n1(A.roe[b])}% in FY26, ~{{F.roe.2|pct}} by FY29E vs a ${n1(V.ke)}% cost of equity`, unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 30, lines: [{ v: Math.round(V.ke * 10) / 10, text: `Cost of equity ${n1(V.ke)}%` }], source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Working capital tied up: cash conversion cycle ~100 days to ~175', unit: 'Cash conversion cycle (days)', x: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Cash conversion cycle', values: [103, 108, 110, 119, 130, 144, 177, 173], fmt: 'num' }], labels: 'all', source: 'Screener.in ratios (consolidated)' },
      { type: 'hbar', title: 'Non-auto and exports: where the growth is meant to come from', unit: '₹ crore a year (management figures)', x: ['Wind fasteners (now → target)', 'Aerospace fasteners (FY26 → FY27 target)', 'GM/Stellantis programmes (FY26 → FY27)', 'Hyundai/Kia fasteners (2-3 years)'], series: [{ name: 'Now', values: [350, 50, 50, 0], fmt: 'num' }, { name: 'Target', values: [500, 100, 225, 100], fmt: 'num' }], labels: 'all', source: 'Q1FY27 call (6-Aug-2026): wind ₹350 cr annualised to ₹500 cr; aerospace ₹50 cr to ₹100 cr+; GM/Stellantis <₹50 cr to ₹200-250 cr (mid-point); Hyundai/Kia ₹100 cr+' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${Math.round(X.fwdNow)}x FY28E (${Math.round(sepNow)}x Sep-28E) vs a ${Math.round(FM.median)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; actual EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (fundamental notes standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...postQ1.map(s => s.broker), 'GAM (base)', 'GAM (bull)', 'GAM (bear)'], series: [{ name: 'Target', values: [...postQ1.map(s => s.tp), V.tp, X.SC.bull.tp, X.SC.bear.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Monarch Networth (7-Aug-2026); Way2Wealth (11-May-2026) is HOLD without a target; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.channels, P3.nonauto, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
