// Nestlé India report, Part A2: margins, capital allocation, balance sheet, ownership charts, annotated statements.
const { SRC, C, SA, SQ, TR, DV, NOP, CX, F, n, r1, PNL, pc } = require('./NESTLEIND.partA');
const IC = C.inputCosts, QL = SQ.map(q => q.q);
const NCH = [['Dec-20', 3200], ['Dec-21', 1475], ['Dec-22', 1693], ['Mar-24', 1211], ['Mar-25', -677], ['Mar-26', Math.round(TR.mar26.netCashExLeases)]];

const margins = {
  id: 'margins', nav: 'Margins & costs', kicker: 'Profitability', title: 'Margins: gross margin fell 1.4pp in FY26 and advertising rose 0.5pp; coffee deflation lifted Q1FY27 to 24%',
  blocks: [
    { p: `Nestlé's cost base is simple: materials and bought-in goods are ~45% of revenue (milk solids, coffee beans, cocoa, wheat flour, edible oil, sugar and packaging), staff ~9%, advertising ~5%, the royalty to Nestlé S.A. ~4.9% including the withholding tax it bears, and freight, power and other costs ~13%. Between FY25 and FY26 the company EBITDA margin fell from ${pc(PNL.fy25.ebitda, PNL.fy25.rev)} to ${pc(PNL.fy26.ebitda, PNL.fy26.rev)}: the gross margin lost 1.35pp as coffee and cocoa costs peaked and the GST cut was passed on through larger packs, and advertising took another 0.5pp; lower staff costs per rupee of sales (+6.8% against +14.6% revenue) and other overheads gave back 1.1pp. In Q1FY27 the gross margin jumped to ${SQ.at(-1).grossMarginPct}% (Screener) as coffee prices fell ${Math.abs(IC.coffeeYoY)}% from a year earlier, and EBITDA margin reached 24.1% despite advertising up more than 40%.` },
    { pair: [
      { type: 'waterfall', title: 'FY25 to FY26: margin −0.7pp, gross margin and advertising down, overheads up', unit: 'EBITDA margin, company basis (%) and change (percentage points)', x: ['FY25', 'Gross margin', 'Employee cost', 'Advertising', 'Royalty', 'Freight, power, other', 'FY26'], series: [{ name: 'pp', values: [23.6, -1.35, 0.69, -0.51, 0.03, 0.45, 22.9], fmt: 'n1' }], fmt: 'n1', totalFmt: 'pct', min: 0, max: 30, source: 'AR26 consolidated P&L and note 31; GAM' },
      { type: 'line', title: `Quarterly margins: gross ${SQ.at(-1).grossMarginPct}%, EBITDA ${SQ.at(-1).ebitdaMarginPct}% in Q1FY27`, unit: '% of revenue (consolidated; Screener basis)', x: QL, series: [{ name: 'Gross margin', values: SQ.map(q => q.grossMarginPct), fmt: 'pct' }, { name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMarginPct), fmt: 'pct' }], labels: 'all', min: 15, max: 65, source: 'Screener.in quarterly results and margin charts' },
    ] },
    { exhibit: { type: 'table', title: 'The input basket: what moved by Jun-2026', head: ['Input', 'Main use', 'Change YoY', 'Outlook (management, Jul-2026)'], wide: [3], rows: [
      ['Green coffee', 'NESCAFÉ', `${IC.coffeeYoY}%`, 'Well supplied (Brazil, Vietnam); short-term volatility'],
      ['Skimmed milk powder / milk', 'Milkmaid, Everyday, Lactogen, Cerelac', `+${IC.smpYoY}% (SMP)`, 'Milk range-bound; dairy proteins inflationary'],
      ['Palm oil', 'MAGGI noodles, Munch', `+${IC.palmOilYoY}%`, 'Stable at elevated levels'],
      ['Sugar', 'Confectionery, Milkmaid, Cerelac', `+${IC.sugarYoY}%`, 'Firming on lower crop estimates; El Niño risk'],
      ['Cocoa', 'KitKat, Munch, Milkybar', 'Elevated', 'Under pressure from erratic rainfall'],
      ['Wheat', 'MAGGI noodles, pasta', 'n.d.', 'Range-bound'],
    ], source: 'PL Capital (22-Jul-2026) price charts; company commentary via ICICI Direct, BOB Capital and press (Jul-2026)' } },
    { callout: `**Why we model ${r1(F.ebitdaMargin[0])}% / ${r1(F.ebitdaMargin[1])}% / ${r1(F.ebitdaMargin[2])}% (Screener basis), not more:** the CFO's promise is to hold margins "in line with our past track record", which has been 22-24%, not to expand them; savings (2.6% of sales in 2025) are being spent on brands; coffee deflation is the one big tailwind and milk powder, palm oil, cocoa and sugar are going the other way, with El Niño a risk to the 2026-27 crops. Each 1pp of FY28E margin is ~₹${n(F.sales[1] / 100)} cr of EBITDA, ~₹${(F.sales[1] / 100 * 0.737 / 192.83).toFixed(2)} of EPS (~${(F.sales[1] / 100 * 0.737 / 192.83 / F.eps[1] * 100).toFixed(0)}%).` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: ₹4,700 cr of capex in three years for 41% more capacity, then cash returns; payout dipped to 66%',
  blocks: [
    { p: `For most of its history Nestlé India paid out nearly all its profit (89-91% of EPS in CY21-22, plus a special dividend in 2019) and spent little: capex was ₹110-210 cr a year in CY15-19. That changed in CY20: the company has spent ~₹6,450 cr since then (management: ₹64 bn+) on capacity for noodles, coffee and chocolate (management: +41% since 2020), with ₹1,878 cr in the 15-month FY24 and ₹2,004 cr in FY25, financed partly by ₹731 cr of short-term bank borrowings at Mar-25. With the big lines commissioned, capex fell to ₹826 cr in FY26 and operating cash flow rose 72% to ₹5,048 cr (inventories fell, payables rose), so the company repaid the borrowings, paid ₹2,314 cr of dividends and ended FY26 with ₹1,321 cr of cash. The FY26 dividend of ₹12 a share was only 66% of EPS. Capex is not over: commitments were ₹659 cr at Mar-26, KitKat "ran out of capacity" and a tenth factory is proposed in Khordha (Odisha).` },
    { pair: [
      { type: 'column', title: 'Capex: a five-year capacity wave, now easing', unit: 'Capital expenditure outflows (₹ crore); FY27-29E = GAM incl. leases', x: [...CX.map(c => c[0]), ...F.years], series: [{ name: 'Capex', values: [...CX.map(c => Math.round(c[1])), ...F.capex.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR26 ten-year highlights; GAM' },
      { type: 'column', title: 'Dividend per share vs EPS: payout 66% in FY26', unit: '₹ per share (192.83 cr shares; standalone EPS)', x: DV.map(d => d.fy), series: [{ name: 'EPS', values: DV.map(d => d.eps), fmt: 'n1' }, { name: 'Dividend', values: DV.map(d => d.dps), fmt: 'n1' }], labels: 'all', source: 'AR26 ten-year highlights (restated for the split and bonus)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY24 (15 months)', 'FY25', 'FY26', 'Total'], rows: [
      ['Cash from operations', '4,175', '2,936', '5,048', '12,159'],
      ['Capex', '(1,883)', '(2,009)', '(830)', '(4,722)'],
      ['Dividends paid', '(3,008)', '(2,459)', '(2,314)', '(7,781)'],
      ['Net short-term bank borrowing', '–', '+725', '(727)', ''],
      { hl: true, cells: ['**Cash and bank balances at year-end**', '**779**', '**96**', '**1,341**', ''] },
    ], source: 'Screener.in cash flow and balance-sheet schedules (incl. ₹20 cr of unpaid-dividend accounts); AR26 cash flow' } },
    { callout: `**The capital question.** A 75% return on equity looks extraordinary, but it mostly reflects decades of near-full payouts that left equity at ₹${n(5157)} cr against ₹${n(PNL.fy26.pat)} cr of profit. The better test is what the new capital earns: between FY23 and FY26 (comparable years) revenue rose ₹5,400 cr, EBITDA ₹1,374 cr and depreciation ~₹300 cr, an incremental pre-tax return of ~23% on ₹4,700 cr of capex even if all of the growth is credited to the new capacity: good, but nowhere near the reported 75%. We assume capex of ₹${n(F.capex[0])}-${n(F.capex[2])} cr a year (incl. leases) and an 80% payout, which builds cash to ~₹${n(F.treasury[2])} cr by FY29E.` },
  ],
};

module.exports = { margins, capital, NCH };
