// Gillette India report, part B: cover, the story in charts, and the merger of part2-6 (business, history and the
// financial-year change, industry, tailwind test, grooming, oral care, the parent, moat, Q1FY27, earnings quality & tax,
// ownership, governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in GILLETTE.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) or computed from the model. As of 30-Sep-2026.
const X = require('./GILLETTE.ctx');
const { C, F, V, SC, n0, n1, pc1, SQ, Q1, price, mv, MULT, HB, sWk, epsSep, rating, ST, peFY27, peFY28, peSep28, SET_FACTOR, ownDr, derate, USED, shortName, shortDate, divYield, SENS, val, COMP, FY26, compCagr, k } = X;
const P2 = require('./GILLETTE.part2'), P3 = require('./GILLETTE.part3'), P3b = require('./GILLETTE.part3b'), P4 = require('./GILLETTE.part4'), P4b = require('./GILLETTE.part4b'), P5 = require('./GILLETTE.part5'), P5b = require('./GILLETTE.part5b'), P6 = require('./GILLETTE.part6');
const PEAK = 11258, fromPeak = (price / PEAK - 1) * 100, R26 = C.parent.rows.at(-1), TX = C.tax;
const YH = [2021, 2022, 2023, 2024, 2025, 2026], LAB = [...YH.map(y => COMP[y].fy), ...F.years];

const cover = {
  headline: `A razor franchise at a record 30% margin, de-rated with the sector: at ${MULT.base}x Sep-28E EPS the stock is worth {{dcf.tp|inr}}, about where it trades. ${rating}`,
  lead: `Gillette India is the leader in Indian razors and blades (Guard, Mach3, Fusion, Venus; 82% of sales) and sells Oral-B toothbrushes (18%): ₹${n0(FY26.revenue)} cr of FY26 revenue, a ${n1(COMP[2026].margin)}% EBITDA margin, no debt, 75% owned by Procter & Gamble. The company changed its financial year from July-June to April-March, so its FY2024-25 was nine months; **on comparable 12-month years** revenue grew ${n1(compCagr('revenue', 2021, 2026))}% a year over five years and EPS rose from ₹${n1(COMP[2022].eps)} (FY22) to ₹${n1(COMP[2026].eps)} (FY26) as the margin went from 20% to 30%. In Q1FY27 revenue grew ${Q1.revenueYoY}% but gross margin fell ~690bp and profit growth slowed to ${Q1.patYoY}%, held up by a 24% cut in advertising and promotion. At ₹${n0(price)} (${Math.abs(Math.round(fromPeak))}% below its July-2025 peak) the stock trades at ${n1(peFY27)}x FY27E and ${n1(peSep28)}x Sep-28E EPS. The few brokers that cover it value it on **P/E**. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E (~10% a year). Applying **${MULT.base}x to Sep-28E EPS of ₹${n1(epsSep.base)}** (Gillette's ${n1(HB.med)}x forward median since 2021 × the FMCG sector factor of ${k.toFixed(3)}) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Profit has outrun sales, and the reason is margin', p: `On comparable years revenue grew +${n1(X.SA.find(a => a.fy === 'FY25').revenueGrowthPct)}% in FY25 and +${n1(X.SA.find(a => a.fy === 'FY26').revenueGrowthPct)}% in FY26; EPS grew +38% and +23%. The EBITDA margin rose from 23.8% (year to June 2024) to 30.4% on gross margin (+5pp: premium mix, local manufacture) and overheads, not on lower advertising. A margin cannot keep rising at that rate; we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'The last two quarters lean on lower brand spending', p: `Advertising and promotion fell to 10.9% of revenue in Q4FY26 and 13.2% in Q1FY27, from 19.3% a year earlier, while gross margin dropped to 62.5% as crude-linked plastics rose ~50%. Demand is healthy (Grooming +${Q1.groomingYoY}%, Oral Care +${Q1.oralYoY}%; Guard 3-in-1 and trimmers launched), but profit growth is slowing: we forecast FY27E EPS {{F.epsGrowth.0|chg}}.` },
    { h: 'P&G takes little royalty, but prices much of the cost base', p: `The royalty is only ~1% of revenue. But Gillette India buys ₹${n0(R26.purchaseGoods)} cr of goods from P&G companies (~40% of its cost of goods), ₹${n0(R26.bpo + R26.computer)} cr of back-office services and shares ₹${n0(R26.sharedExpense)} cr of costs, on unpublished terms. Almost all profit is paid out (DPS ₹240 in FY26 including a ₹60 special); ₹${n0(TX.contingent.mar26.total)} cr of tax and excise claims sit in the notes.` },
    { h: 'Valuation: fair on the rule, with cross-checks either side', p: `Gillette has de-rated more than its sector (${pc1(ownDr)} vs ${SET_FACTOR}%). Our rule applies the sector's move to its own ${n1(HB.med)}x median: ${MULT.base}x, {{dcf.tp|inr}}. The financial-year change does not move this (alternative mappings give ${SENS.aprMar}x and ${SENS.allWeeks}x), nor does the post-2024 regime break (${SENS.brk}x). EV/EBITDA says ₹${n0(mv('ev').value)}, the DCF ₹${n0(mv('dcf').value)}. Broker targets of ₹${n0(ST[2].tp)}-${n0(ST[0].tp)} are stale.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth (like for like)', 'kpi.salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth (like for like)', 'kpi.epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): gross margin after the rise in resin costs, and how much is spent on advertising and promotion.',
    'Guard 3-in-1 and Gillette trimmers: first full quarters of sales; Grooming growth against the ~12% category rate.',
    'Input costs and the rupee: crude-linked plastics; imports of ~₹450 cr a year from P&G companies.',
    'Dividend: the interim (and any special) is usually declared in late January or early February.',
    'Tax and excise disputes: the Baddi excise case at the Supreme Court; income-tax appeals (₹585 cr).',
  ],
};

const sortedPeers = [...USED].sort((a, c) => derate[c] - derate[a]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { p: 'All years are 12 months, April to March. The company reported July-June years until June 2024 and a nine-month FY2024-25; FY21-FY25 here are rebuilt from quarterly results so that growth compares like with like.' },
    { pair: [
      { type: 'column', title: `Revenue: ~10% a year for five years, +${Q1.revenueYoY}% in Q1FY27`, unit: 'Revenue (₹ crore), April-March years; FY27-29E = GAM', x: LAB, series: [{ name: 'Revenue', values: [...YH.map(y => Math.round(COMP[y].revenue)), ...F.sales.map(Math.round)], fmt: 'num', growth: true }], source: 'Quarterly results (12-month years rebuilt by GAM); GAM estimates' },
      { type: 'column', title: `EPS: ₹${n1(COMP[2022].eps)} (FY22) → ₹${n1(COMP[2026].eps)} (FY26) → ₹{{F.eps.2|n1}} (FY29E)`, unit: 'EPS (₹), April-March years', x: LAB, series: [{ name: 'EPS', values: [...YH.map(y => Math.round(COMP[y].eps * 10) / 10), ...F.eps], fmt: 'n1' }], labels: 'all', source: 'Quarterly results (12-month years rebuilt by GAM); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `EBITDA margin: ${n1(COMP[2022].margin)}% (FY22) → ${n1(COMP[2026].margin)}% (FY26) → {{F.ebitdaMargin.0|pct}} (FY27E)`, unit: 'EBITDA margin (%)', x: LAB, series: [{ name: 'EBITDA margin', values: [...YH.map(y => Math.round(COMP[y].margin * 10) / 10), ...F.ebitdaMargin], fmt: 'pct' }], labels: 'all', min: 15, max: 35, source: 'Screener.in quarterly margins; GAM estimates' },
      { type: 'line', title: 'Q1FY27: gross margin 62.5% (69.4% a year ago); advertising and promotion 13.2% (19.3%)', unit: '% of revenue, by quarter', x: SQ.map(q => q.q), series: [{ name: 'Gross margin', values: SQ.map(q => q.grossMarginPct), fmt: 'pct' }, { name: 'Advertising and promotion', values: SQ.map(q => q.aspPct), fmt: 'pct' }], labels: 'all', min: 0, max: 75, source: 'Quarterly results filings' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peFY28)}x now (on FY28E) vs a ${n1(HB.med)}x median since 2021`, unit: 'Price ÷ EPS of the next full reporting year (x)', x: sWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS by reporting year; GAM estimates FY27-28E' },
      { type: 'hbar', title: `FMCG de-rated ${Math.abs(SET_FACTOR)}%; Gillette ${pc1(ownDr)}`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'Gillette India'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => derate[s]), ownDr], fmt: 'pct' }], labels: 'all', highlight: 'Gillette India', source: 'Screener.in P/E series; asof-peers.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the two dated broker targets (both stale)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...[ST[2], ST[0]].map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [ST[2].tp, ST[0].tp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Nirmal Bang (29-Nov-2024); YES Securities (31-Oct-2025, headline); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks, sensitivities and scenarios', unit: '₹ per share', x: ['Bear case', 'DCF', 'CMP', `Post-break window (${SENS.brk}x)`, 'GAM target', `April-March mapping (${SENS.aprMar}x)`, 'EV/EBITDA', 'Bull case'], series: [{ name: 'Value', values: [SC.bear.tp, Math.round(mv('dcf').value), price, val(SENS.brk), V.tp, val(SENS.aprMar), Math.round(mv('ev').value), SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.grooming, P3.oral, P3.parent, P3b.moat, p.financials, p.margins, P3b.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5b.valuationMore] }, P5b.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
  _unused: { peFY28, divYield },
};
