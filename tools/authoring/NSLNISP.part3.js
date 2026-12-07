// NMDC Steel report, part 3: steel economics (volume × price × EBITDA per tonne), the NMDC link and the stake sale, moat.
const X = require('./NSLNISP.ctx');
const { C, F, SA, QS, bld, MULT, shares, n0, n1, DUES, q26, bsBy, EVT, evCoreNow, price } = X;
const yrs = ['FY24', 'FY25', 'FY26'];
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perT = v => n0(v * volSep / 10); // ₹ cr of Sep-28E EBITDA per ₹v/t
const perSh = v => n1(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple
const a = f => SA.find(r => r.fy === f);
const E9M = Math.round((408 + 207 + 98) / C.volumes.sales['9MFY26'].steel * 10), EQ4 = Math.round(806 / 0.7216 * 10);

const steel = {
  id: 'steel', nav: 'Steel economics', kicker: 'The core business', title: `EBITDA per tonne of coil: a loss to FY25, ₹${n0(a('FY26').ebitdaPerT)} in FY26; we use ₹${n0(bld[0].ept)} / ${n0(bld[1].ept)} / ${n0(bld[2].ept)}`,
  blocks: [
    { p: `We forecast NSL as one business: HR coil sales × revenue per tonne of coil (pig iron and by-products inside) gives revenue; coil sales × EBITDA per tonne (Screener's operating profit, before other income) gives EBITDA. **Volume:** the blast furnace is full (3.07 MT of hot metal in FY26 against 3.3 MTPA) but the steel shop is not (2.42 MT of liquid steel against 3 MTPA), so growth comes from turning pig iron into coil: ${bld[0].vol.toFixed(2)} MT of coil in FY27E (FY26 sales of 2.45 MT included ~0.13 MT from stock), ${bld[1].vol.toFixed(2)} MT and ${bld[2].vol.toFixed(2)} MT in FY28-29E, close to the 2.9 MTPA mill limit. **Margin:** FY26 EBITDA was ₹1,518 cr, ₹${n0(a('FY26').ebitdaPerT)} per tonne of coil, but it was uneven: ~₹${n0(E9M)} a tonne in the first nine months and ~₹${n0(EQ4)} in Q4, when 0.72 MT was sold. Q1FY27 fell back to ₹400 cr although steel prices were higher; the company gave no volumes and no explanation.` },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: positive since Q1FY26, but ₹98 cr to ₹806 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'EBITDA per tonne of coil: we assume ₹7,000-7,500, above FY26', unit: '₹ per tonne of HR coil sold (Screener basis)', x: ['FY25', 'FY26', ...F.years], series: [{ name: '₹/t', values: [a('FY25').ebitdaPerT, a('FY26').ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ HR coil sales (annual reports); GAM estimates FY27-29E' },
    ] },
    { exhibit: { type: 'table', title: 'The steel build (checked against the model)', head: ['', ...yrs, ...F.years], rows: [
      ['HR coil sales (MT)', ...yrs.map(f => a(f).salesMt.toFixed(2)), ...bld.map(r => r.vol.toFixed(2))],
      ['Pig iron sales (MT)', ...yrs.map(f => a(f).pigMt.toFixed(2)), ...bld.map(r => r.pig.toFixed(2))],
      ['HR coil realisation (₹/t)', ...yrs.map(f => n0(a(f).hrcPerT)), ...bld.map(r => n0(r.hrc))],
      ['Revenue per tonne of coil (₹, all revenue)', ...yrs.map(f => n0(a(f).revPerT)), ...bld.map(r => n0(r.nsr))],
      ['Revenue (₹ cr)', ...yrs.map(f => n0(a(f).sales)), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne of coil (₹, Screener basis)', ...yrs.map(f => n0(a(f).ebitdaPerT)), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...yrs.map(f => `**${n0(a(f).screenerEbitda)}**`), ...bld.map(r => `**${n0(r.ebitda)}**`)] },
    ], source: 'Annual reports FY25 and FY26, Screener.in; GAM estimates. FY24 is a seven-month start-up year. Pig iron and coil realisations for FY27-29E are our assumptions inside revenue per tonne.' } },
    { p: `**Why ₹7,000-7,500 a tonne.** FY27E: Q1's ₹400 cr plus ~₹473 cr a quarter for Q2-Q4, because HR coil rose to a multi-year high in Aug-Sep 2026 and coking coal eased after the Q1 spike. FY28-29E: more coil and less pig iron, better coke and energy rates (energy use fell 11% in two years to 6.21 Gcal a tonne) and fixed costs spread over more tonnes, against lower coil prices as the safeguard duty steps down. For scale: our house forecasts for FY28E are ₹7,700 a tonne for SAIL (captive ore, old plants), ₹12,500 for JSW Steel and Jindal Steel. Crisil expects interest cover of 3-4x, which is EBITDA of roughly ₹1,500-2,000 cr a year; our FY28E (₹${n0(bld[1].ebitda)} cr) is at the top of that.` },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'Sep-28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹500', `±₹${perT(500)} cr`, `±₹${perSh(500)}`],
      ['Coil volume ±0.1 MT (at ~₹7,400/t)', '±₹74 cr', `±₹${n1(74 * MULT.base / shares)}`],
      ['Coil price ±₹1,000/t with costs unchanged', `±₹${perT(1000)} cr`, `±₹${perSh(1000)}`],
      ['Coking coal ±US$10/t (~0.7 t per tonne of hot metal, ~₹95/US$, 3.1 MT of hot metal)', '∓₹206 cr', `∓₹${n1(206 * MULT.base / shares)}`],
    ], source: 'GAM Research. Coking coal use per tonne is an industry rule of thumb, as in our SAIL report.' } },
    { callout: `**Our view:** NSL has high operating leverage and high financial leverage on a small equity value. ₹500 a tonne of EBITDA is worth ~₹${perSh(500)} a share, more than a tenth of the price. With no guidance, no volumes by quarter and one unexplained quarter (Q4FY26), any forecast carries a wide error band; ours assumes the plant keeps improving and the cycle cools.` },
  ],
};

const nmdc = {
  id: 'nmdc-link', nav: 'NMDC, dues and the stake sale', kicker: 'The parent that is not a parent', title: `NSL owes NMDC ₹${n0(q26.dues)} cr, more than its bank debt; the Government's stake sale is in its fourth year without financial bids`,
  blocks: [
    { p: `NMDC owns no NSL shares: the demerger gave them to NMDC's shareholders, so the Government holds 60.79% directly. But NMDC still runs NSL. The two companies share one board by order of the Ministry of Steel, NMDC supplies all the iron ore, many NSL staff are on NMDC's rolls, and the ministry has told NMDC to support NSL until it is sold (Crisil). The support shows in one number: **dues to NMDC**.` },
    { exhibit: { type: 'table', title: 'What NSL owes (₹ crore)', head: ['', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Bank borrowings (Screener)', ...[2024, 2025, 2026].map(y => n0(bsBy[y].debt))],
      ['Less: cash', ...[2024, 2025, 2026].map(y => n0(bsBy[y].cash))],
      ['Bank net debt', ...[2024, 2025, 2026].map(y => n0(bsBy[y].bank))],
      ['Iron-ore dues to NMDC (in trade payables)', n0(DUES.mar24.ore), n0(DUES.mar25.ore), n0(DUES.mar26.ore)],
      ['Demerger liability to NMDC', n0(DUES.mar24.demerger), n0(DUES.mar25.demerger), n0(DUES.mar26.demerger)],
      ['Less: deferred tax asset (tax losses)', ...[2024, 2025, 2026].map(y => n0(bsBy[y].dta))],
      { hl: true, cells: ['**Adjusted net debt (our definition)**', ...[2024, 2025, 2026].map(y => `**${n0(bsBy[y].adj)}**`)] },
    ], source: 'Screener.in; AR FY25 and AR FY26 related-party notes (2.30.5) and deferred-tax notes (2.5). ₹1,357 cr of the Mar-26 ore dues had been paid to NMDC by a bank under bill discounting; we assume the ₹4,508 cr includes it.' } },
    { p: `Ore purchases were ₹2,572 cr in FY25 and ₹3,302 cr in FY26; NSL paid NMDC ₹313 cr and ₹2,449 cr. The unpaid balance is now ~1.4 years of purchases. The supply agreement lets NMDC charge interest on late payment; NMDC has confirmed in writing that it will not, and NSL provides none (the auditors draw attention to this). At the 8.4% NSL pays its bank, interest on ₹${n0(q26.dues)} cr would be ~₹${n0(q26.dues * 0.084)} cr a year, more than FY26's pre-tax profit of ₹76 cr. Crisil notes that surplus cash goes to these dues and that they rank behind bank debt. **We count the ₹${n0(q26.dues)} cr as debt:** a buyer of the Government's stake would have to settle it, and FY25-26 operating cash flow (₹1,966 cr and ₹1,796 cr) was flattered by it. We also count the deferred tax asset (₹${n0(q26.dta)} cr of tax losses) as a cash-like asset, because our model charges tax in cash.` },
    { p: `**The stake sale.** ${C.disinvestment.status} The plan would hand a buyer 50.79% and management control and would trigger an open offer to public shareholders. The plant's enterprise value at today's price, on our definition, is ₹${n0(evCoreNow)} cr, or ₹${n0(EVT.now)} cr per MTPA, against ₹${n0(EVT.cost[0])}-${n0(EVT.cost[1])} cr per MTPA that it cost to build. We do not forecast a sale or a price; the bull case is where a credible process would show.` },
    { callout: '**So what:** the reported balance sheet (debt-to-equity 0.35x) understates what the equity owes. Add the NMDC dues and adjusted net debt is more than five times FY26 EBITDA. The good news is that free cash flow is now positive and capex is small, so the debt should fall by ₹700-1,100 cr a year on our numbers.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a new plant with few people next to the ore; no captive ore, no pricing power, no sales network',
  blocks: [
    { verdicts: [
      ['Asset quality', 'Moderate', 'New 3 MTPA plant (2023), one large blast furnace, thin-slab caster; energy use down 11% in two years.', 'Should be an efficient coil maker once stable; a single furnace means any outage stops the plant.'],
      ['Raw materials', 'Weak', 'Ore bought from NMDC at list price (15-20% of cost); coking coal imported through Visakhapatnam.', 'A freight saving on ore; no captive-ore margin like SAIL, Tata Steel or Jindal Steel.'],
      ['Cost position', 'Moderate', 'Employee cost 1% of revenue (2,780 staff); but inland location and imported coal.', 'Low fixed labour cost; logistics costs unknown (not disclosed).'],
      ['Products and pricing', 'None', 'Commodity HR coil only; no cold-rolled or coated products; sold through SAIL, NMDC and RINL at provisional prices.', 'Price taker with a discount; no brand or customer hold.'],
      ['Funding', 'Borrowed', 'Crisil A/Stable rests on Government support through NMDC; ₹6,360 cr owed to NMDC interest-free.', 'Support lasts until the stake sale; a buyer inherits the dues.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Crisil (18-Oct-2025, 20-Aug-2026)' },
    { callout: `**Honest verdict:** there is no moat. NSL earned 3% on capital in FY26 (Screener ROCE) and we forecast ROE of ${n1(F.roe[1])}-${n1(F.roe[2])}% in FY28-29E, far below its cost of equity. The plant's value lies in what it would cost to build again and in what a private owner with ore, coal and a sales network could earn from it. At ₹${n1(price)} the market already pays ₹${n0(EVT.now)} cr per MTPA for that.` },
  ],
};

module.exports = { steel, nmdc, moat };
