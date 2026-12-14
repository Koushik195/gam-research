// P&G Hygiene and Health Care report, Part A: financial trajectory and margins, on comparable 12-month April-March years
// (rebuilt from quarters in PGHH.ctx.js; the company's own years were July-June until June 2024 and FY2024-25 was nine months).
const X = require('./PGHH.ctx');
const { C, F, COMP, SA, SQ, FY26, FY25, Q1, n0, n1, compCagr, SHARES } = X;
const YH = [2021, 2022, 2023, 2024, 2025, 2026], LAB = [...YH.map(y => COMP[y].fy), ...F.years];
const S24 = SA.find(a => a.fy === 'FY24'), S25 = SA.find(a => a.fy === 'FY25'), S26 = SA.find(a => a.fy === 'FY26'), N9 = C.fy25NineMonths;
const pct = (a, c) => Math.round(a / c * 1000) / 10, cogs26 = FY26.rmConsumed + FY26.tradedGoods + FY26.inventoryChange;
const back = FY26.bpo + FY26.computer, rest = FY26.otherExp - FY26.asp - FY26.royalty - back - FY26.processing;
const EST = 'Company quarterly results (12-month April-March years rebuilt by GAM); GAM Research estimates';
const gap = a => Math.round(a * 10) / 10, ppt = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}pp`;
const q9 = k => SQ.map(q => q[k]), restM = (F.ebitda[0] - Q1.ebitda) / (F.sales[0] - Q1.revenue) * 100, lyRest = SQ.filter(q => /Q[234]FY26/.test(q.q)), lyM = lyRest.reduce((s, q) => s + q.ebitda, 0) / lyRest.reduce((s, q) => s + q.revenue, 0) * 100;
const perPt = F.sales[1] / 100 * (1 - 0.258) / SHARES;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Sales have stopped growing: ₹${n0(COMP[2022].revenue)} cr in FY22, ₹${n0(COMP[2026].revenue)} cr in FY26. Profit growth has come from the margin`,
  blocks: [
    { callout: `**How to read these numbers.** The company's year ran July to June until June 2024. On 23-Jan-2025 the board moved it to April-March, so FY2024-25 was a **nine-month** period (July 2024 to March 2025: revenue ₹${n0(N9.revenue)} cr, EPS ₹${N9.eps}). FY26 is the first 12-month April-March year. Comparing FY26 with the short year gives nonsense (+27% revenue, +35% EPS). In this report **FY25 means the 12 months April 2024 to March 2025**, the sum of four reported quarters (revenue ₹${n0(FY25.revenue)} cr, EPS ₹${n1(FY25.eps)}), and earlier years are rebuilt the same way. The company makes the same comparison: FY26 sales "flat versus the same period last year", profit +19%. Where a table shows the company's own June years, it says so.` },
    { p: `Revenue rose ${n1(compCagr('revenue', 2021, 2026))}% a year from FY21 to FY26, but most of that came in one year, FY22. Since then growth has been ${n1(compCagr('revenue', 2022, 2026))}% a year. FY26 revenue was slightly below FY25, and it fell about 5% in each of the last two quarters. EPS rose from ₹${n1(COMP[2022].eps)} to ₹${n1(COMP[2026].eps)} over the same four years because the EBITDA margin went from ${n1(COMP[2022].margin)}% to ${n1(COMP[2026].margin)}%. That route is now closing: the margin was ${Q1.ebitdaMargin}% in Q1FY27.` },
    { pair: [
      { type: 'column', title: `Revenue: ${n1(compCagr('revenue', 2022, 2026))}% a year since FY22`, unit: 'Revenue from operations (₹ crore), April-March years; FY27-29E = GAM', x: LAB, series: [{ name: 'Revenue', values: [...YH.map(y => Math.round(COMP[y].revenue)), ...F.sales.map(Math.round)], fmt: 'num', growth: true }], source: EST },
      { type: 'line', title: `EBITDA margin: ${n1(COMP[2023].margin)}% (FY23) to ${n1(COMP[2026].margin)}% (FY26); we model {{F.ebitdaMargin.0|pct}} then {{F.ebitdaMargin.2|pct}}`, unit: 'EBITDA margin (%, Screener basis), April-March years', x: LAB, series: [{ name: 'EBITDA margin', values: [...YH.map(y => Math.round(COMP[y].margin * 10) / 10), ...F.ebitdaMargin], fmt: 'pct' }], labels: 'all', min: 15, max: 32, source: EST },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹${n1(COMP[2026].eps)} in FY26, ₹{{F.eps.0|n1}} in FY27E`, unit: 'EPS (₹), April-March years; FY27-29E = GAM', x: LAB, series: [{ name: 'EPS', values: [...YH.map(y => Math.round(COMP[y].eps * 10) / 10), ...F.eps], fmt: 'n1' }], labels: 'all', source: EST },
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went', unit: 'FY26, % of revenue from operations', x: ['Materials and traded goods', 'Advertising and promotion', 'Processing (mostly a P&G company)', 'Employees', 'Royalty to P&G', 'Outsourced back office and IT', 'Other costs', 'Operating profit (EBITDA)'], series: [{ name: 'Share', values: [cogs26, FY26.asp, FY26.processing, FY26.employee, FY26.royalty, back, rest, FY26.revenue - cogs26 - FY26.employee - FY26.otherExp].map(v => pct(v, FY26.revenue)), fmt: 'pct' }], labels: 'all', highlight: 'Operating profit (EBITDA)', source: 'AR FY26 statement of profit and loss, notes 21-27' },
    ] },
    { exhibit: { type: 'table', title: 'FY24 to FY26 on comparable April-March years (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', n0(S24.revenue), n0(S25.revenue), n0(S26.revenue), `+${n1(S25.revenueGrowthPct)}% and −${n1(Math.abs(S26.revenueGrowthPct))}%; the company's own FY2024-25 (nine months) was ₹${n0(N9.revenue)} cr`],
      ['Gross margin', 'n.a.', `${n1(S25.grossMarginPct)}%`, `${n1(S26.grossMarginPct)}%`, `Q1FY27 ${Q1.grossMargin}%`],
      ['Advertising and promotion', 'n.a.', n0(S25.asp), n0(S26.asp), `${n1(S25.aspPct)}% and ${n1(S26.aspPct)}% of revenue: ₹${n0(S25.asp - S26.asp)} cr less in FY26`],
      ['EBITDA', n0(COMP[2024].ebitda), n0(S25.ebitda), n0(S26.ebitda), `Margin ${n1(COMP[2024].margin)}% → ${n1(S25.ebitdaMarginPct)}% → ${n1(S26.ebitdaMarginPct)}%; FY25 is after a ₹13 cr asset write-down`],
      ['Profit before tax', 'n.a.', n0(S25.pbt), n0(S26.pbt), 'No borrowings; other income ₹42-45 cr a year'],
      { hl: true, cells: ['**Net profit**', `**${n0(S24.pat)}**`, `**${n0(S25.pat)}**`, `**${n0(S26.pat)}**`, 'Company: FY26 profit +19% on the same 12 months'] },
      ['EPS (₹)', n1(S24.eps), n1(S25.eps), n1(S26.eps), `${SHARES.toFixed(2)} cr shares, unchanged for over ten years`],
    ], source: 'Quarterly results filings (Jun-2023 to Mar-2026 quarters), AR FY26; FY24 EBITDA from Screener quarterly margins; GAM Research' } },
    { callout: '**Our view:** we forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E. EPS only passes the FY26 level in FY29E. FY27E still needs sales to grow about 3% in the last three quarters after falling 5% in the first, so it is not a cautious number.' },
  ],
};

const bridge = [['Gross margin', S25.grossMarginPct, S26.grossMarginPct, 1], ['Advertising and promotion', S25.aspPct, S26.aspPct, -1], ['Employee cost', S25.employeePct, S26.employeePct, -1], ['Other expenses', S25.otherExpPct, S26.otherExpPct, -1]];
const margins = {
  id: 'margins', nav: 'Margins: what drove them', kicker: 'Profitability', title: `The FY26 margin gain owed ${gap(S25.aspPct - S26.aspPct).toFixed(1)} of its ${gap(S26.ebitdaMarginPct - S25.ebitdaMarginPct).toFixed(1)} points to lower advertising`,
  blocks: [
    { p: `The EBITDA margin rose from ${n1(S25.ebitdaMarginPct)}% in FY25 to ${n1(S26.ebitdaMarginPct)}% in FY26. Nearly half of the gain is a cut in advertising and promotion, from ${n1(S25.aspPct)}% to ${n1(S26.aspPct)}% of revenue. That is ₹${n0(S25.asp - S26.asp)} cr, in a year when Whisper was losing share. Gross margin added ${gap(S26.grossMarginPct - S25.grossMarginPct).toFixed(1)} points (richer mix and ₹${C.profile.productivitySavingsFy26} cr of cost savings). Royalty also fell, from 5.4% of revenue in the nine months to March 2025 to 4.4%; the filings we read do not explain why.` },
    { exhibit: { type: 'table', title: 'The margin bridge: FY25 to FY26 (% of revenue, comparable 12 months)', head: ['', 'FY25', 'FY26', 'Effect on EBITDA margin'], rows: [
      ...bridge.map(([nm, a, c, s]) => [nm, `${a.toFixed(1)}%`, `${c.toFixed(1)}%`, ppt(s * (c - a))]),
      { hl: true, cells: ['**EBITDA margin**', `**${S25.ebitdaMarginPct.toFixed(1)}%**`, `**${S26.ebitdaMarginPct.toFixed(1)}%**`, `**${ppt(S26.ebitdaMarginPct - S25.ebitdaMarginPct)}**`] },
    ], source: 'Quarterly results filings and AR FY26 (cost lines as filed); rounding differences of up to 0.1pp; GAM Research' } },
    { pair: [
      { type: 'line', title: 'Quarterly margins swing widely: EBITDA 13% to 32%', unit: '% of revenue', x: q9('q'), series: [{ name: 'Gross margin', values: q9('grossMarginPct'), fmt: 'pct' }, { name: 'EBITDA margin', values: q9('ebitdaMarginPct'), fmt: 'pct' }], labels: 'all', min: 5, max: 75, source: 'Quarterly results filings; GAM Research' },
      { type: 'column', title: `Advertising and promotion: ${n1(S25.aspPct)}% of revenue in FY25, ${n1(S26.aspPct)}% in FY26`, unit: 'Advertising and sales promotion, % of revenue', x: q9('q'), series: [{ name: 'Advertising and promotion', values: q9('aspPct'), fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', source: 'Quarterly results filings' },
    ] },
    { p: `Single quarters are poor guides here. The December quarter, the cold season, is the strongest for sales and profit, and advertising can move by five to eight points of revenue between quarters. Comparing Q1 with Q1 is fairer: gross margin ${Q1.grossMarginLy}% → ${Q1.grossMargin}%, EBITDA margin ${Q1.ebitdaMarginLy}% → ${Q1.ebitdaMargin}%. The year-ago quarter was flattered by very low advertising (${Q1.aspPctLy}% of revenue), but the fall in gross margin is real: crude oil went from $60-65 to $80-90 a barrel, and resin and pulp followed.` },
    { callout: `**Will the margin recover? Partly.** Management calls a price increase "the last thing" it would do and says brand investment will step up in FY27. We model {{F.ebitdaMargin.0|pct}} for FY27E, which needs ${n1(restM)}% in the remaining three quarters (${n1(lyM)}% a year earlier), then {{F.ebitdaMargin.1|pct}} and {{F.ebitdaMargin.2|pct}}. We do not assume a return to ${n1(S26.ebitdaMarginPct)}%. Each point of FY28E margin is worth about ₹${n0(F.sales[1] / 100)} cr of EBITDA and ₹${n1(perPt)} of EPS (${n1(perPt / F.eps[1] * 100)}%).` },
  ],
};

module.exports = { financials, margins };
