// Shree Cement report, part 3: cement and power economics (volume × revenue per tonne + power sales; volume × EBITDA per
// tonne), UAE, treasury and other assets, moat.
const X = require('./SHREECEM.ctx');
const { F, SA, QS, Q1, bld, EPT, SAEPT, MULT, shares, n0, n1, nc27 } = X;
const yrs = SA.map(a => a.fy);
const yr = f => SA.find(a => a.fy === f);
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perT = v => n0(v * volSep / 10); // ₹ cr of Sep-28E EBITDA per ₹v/t
const perSh = v => n0(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple

const cement = {
  id: 'cement', nav: 'Cement & power economics', kicker: 'The core business', title: `EBITDA per tonne is the story: ₹925-1,483 in India over FY21-26, ₹${n0(Q1.ebitdaPerT)} consolidated in Q1FY27; we use ₹${bld.map(r => n0(r.ept)).join(' / ')}`,
  blocks: [
    { p: `We forecast Shree as one consolidated business, the basis management asked analysts to use from the Q1FY27 call: consolidated cement and clinker volume (India incl. Shree Cement East, plus Union Cement in the UAE) × cement revenue per tonne, plus power sales, gives revenue; volume × EBITDA per tonne (Screener's operating profit before other income, incl. the power business) gives EBITDA. On this basis Shree earned ₹${n0(EPT.FY25)} a tonne in FY25 and ₹${n0(EPT.FY26)} in FY26 (Crisil: ~₹980 and ~₹1,110). Consolidated volumes before FY25 are not published on the same basis, so the longer history is the standalone India one: ₹${yrs.map(f => n0(SAEPT[f])).join(', ')} a tonne for FY21-26 (company EBITDA less other income ÷ cement and clinker sales). Volume: ${n1(bld[0].vol)} MT in FY27E (+${n1((bld[0].vol / yr('FY26').salesMt - 1) * 100)}%), ${n1(bld[1].vol)} MT in FY28E and ${n1(bld[2].vol)} MT in FY29E.` },
    { pair: [
      { type: 'column', title: 'India (standalone) EBITDA per tonne: a ₹925-1,483 band', unit: '₹ per tonne sold (company EBITDA less other income)', x: yrs, series: [{ name: '₹/t', values: yrs.map(f => SAEPT[f]), fmt: 'num' }], labels: 'all', source: 'AR FY22, FY24, FY26 five-year highlights; GAM arithmetic' },
      { type: 'column', title: 'Consolidated EBITDA per tonne by quarter: seasonal, hit by fuel in Q1FY27', unit: '₹ per tonne (Screener basis)', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in; consolidated volumes from the Q1FY27 call (Q2-Q3FY26 derived as the FY26 total less Q1 and Q4)' },
    ] },
    { exhibit: { type: 'table', title: 'The build (checked against the model)', head: ['', 'FY25', 'FY26', ...F.years], rows: [
      ['Consolidated volume (MT)', ...['FY25', 'FY26'].map(f => n1(yr(f).salesMt)), ...bld.map(r => n1(r.vol))],
      ['of which UAE (MT)', ...['FY25', 'FY26'].map(f => n1(yr(f).uaeMt)), '~4.8', '~6.0', '~6.5'],
      ['Cement revenue per tonne (₹, ex power)', ...['FY25', 'FY26'].map(f => n0(yr(f).cementRevPerT)), ...bld.map(r => n0(r.nsr))],
      ['Power sales (₹ cr)', ...['FY25', 'FY26'].map(f => n0(yr(f).powerSales)), ...bld.map(r => n0(r.power))],
      ['Revenue (₹ cr)', ...['FY25', 'FY26'].map(f => n0(yr(f).sales)), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne (₹, Screener basis)', ...['FY25', 'FY26'].map(f => n0(yr(f).ebitdaPerT)), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...['FY25', 'FY26'].map(f => `**${n0(yr(f).screenerEbitda)}**`), ...bld.map(r => `**${n0(r.ebitda)}**`)] },
    ], source: 'AR FY26 (standalone volumes, power sales), Q4FY26 call (UAE volumes), Screener.in; GAM estimates.' } },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'Sep-28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹100', `±₹${perT(100)} cr`, `±₹${perSh(100)}`],
      ['Volume ±2 MT (at ~₹1,160/t)', `±₹${n0(2 * 1160 / 10)} cr`, `±₹${n0(2 * 1160 / 10 * MULT.base / shares)}`],
      ['Cement price ±1% (~₹49/t) with costs unchanged', `±₹${perT(49)} cr`, `±₹${perSh(49)}`],
      ['Fuel ±₹0.10 per kcal (~₹50/t of cement)', `∓₹${perT(50)} cr`, `∓₹${perSh(50)}`],
      ['Multiple ±1x', '–', `±₹${n0((bld[1].ebitda + bld[2].ebitda) / 2 / shares)}`],
    ], source: 'GAM Research. Fuel: 750 kcal per kg of clinker ÷ 1.5 tonnes of cement per tonne of clinker ≈ 500,000 kcal per tonne of cement, so ₹0.10/kcal ≈ ₹50/t of cement; approximate.' } },
    { p: `**Power.** Shree has 1,137.5 MW of generation (503 MW thermal, 634.5 MW green) and sold ₹${SA.map(a => n0(a.powerSales)).join(' / ')} cr of electricity in FY21-26 (AR revenue notes). Sales peaked in FY24 when merchant tariffs were high and fell as more power went to its own new plants. The power business's profit is not reported separately (one reportable segment), so it sits inside our EBITDA per tonne; we hold power sales at ₹${bld.map(r => n0(r.power)).join(' / ')} cr.` },
    { callout: `**Our view:** ₹${n0(bld[1].ept)}/t in FY28E assumes petcoke supply normalises, the trade share recovers from 62% towards 70% and the UAE runs a full year at its new capacity, with flat real prices. It is above FY25-26 on the consolidated basis and well below the FY21 standalone peak. Each ₹100/t is worth ~₹${perSh(100)} a share.` },
  ],
};

const other = {
  id: 'uae-treasury', nav: 'UAE, treasury & other assets', kicker: 'Beyond India', title: `The UAE plant is growing but undisclosed; net cash is ~₹${n0(Math.round(nc27 / shares / 10) * 10)} a share of our target`,
  blocks: [
    { p: `**Union Cement Company, UAE (98.44%).** Bought in Jul-2018 (Crisil); an integrated plant at Ras Al Khaimah with 3.3 MTPA of clinker and 4.0 MTPA of cement capacity, close to Saqr port. It ran at ~110% of capacity in FY26: sales ${n1(yr('FY26').uaeMt)} MT (+18%), revenue AED 870 mn (AED 612-624 mn in FY25), with oil-well cement ~76% of its home market and exports to India and Bangladesh (AR FY26; Q4FY26 call). A new 2.5 MTPA cement mill was due in Sep-2026, funded from UAE cash. Sales nearly stopped in Apr-May 2026 because of the war. Management will not disclose its EBITDA ('with folded hands', Q1FY27 call); the consolidated-minus-standalone gap was ~₹200 cr in Q1FY27 (an analyst's figure, not confirmed). It is inside our consolidated EBITDA at the group multiple.` },
    { p: `**Treasury.** ₹10,614 cr of cash, bonds and debt funds against ₹1,868 cr of borrowings at Mar-26; we add the net cash at Sep-27E (₹${n0(nc27)} cr on our forecasts, ~₹${n0(nc27 / shares)} a share) at book. Other income of ₹589-661 cr a year (FY24-26) comes from it; we model a 6% yield. **Shree Cement East** (6.0 MTPA of grinding in the East; revenue ₹863 cr, operating loss ₹43 cr in FY26) and **RMC** (33 plants, break-even) are inside the consolidated numbers. **Meghalaya** (1 MTPA, Q4FY28) starts a North-East business where limestone supports 4-5 MTPA.` },
    { exhibit: { type: 'table', title: 'Assets outside the India cement EBITDA', head: ['Asset', 'What it is', 'How we value it'], wide: [1, 2], rows: [
      ['Union Cement (UAE), 98.44%', 'Integrated plant, 4 MTPA + 2.5 MTPA mill', 'Inside consolidated EBITDA × group multiple; minority (₹47 cr) at book'],
      ['Power plants (1,137.5 MW)', 'Captive and merchant power', 'Inside consolidated EBITDA (power sales ₹955 cr in FY26)'],
      ['Treasury (net cash ₹8,746 cr at Mar-26)', 'Bonds, debt funds, deposits', `At book at Sep-27E (₹${n0(nc27)} cr)`],
      ['RMC, Shree Cement East, Meghalaya', 'Start-ups and new regions', 'Inside EBITDA; capex inside net cash'],
      ['Rajasthan subsidy claim (₹317.54 cr not received)', 'Supreme Court appeal', 'Not valued'],
    ], source: 'AR FY26 notes 10, 12, 34; Q4FY26 and Q1FY27 calls; Crisil (24-Sep-2026)' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a genuine cost lead; no pricing power; returns say the moat is narrow',
  blocks: [
    { verdicts: [
      ['Cost position', 'Strong', 'Green electricity 62-66%, waste-heat recovery, petcoke flexibility, 726-751 kcal/kg clinker, split grinding near markets; highest EBITDA per tonne among large peers in most years (management claims FY26).', 'Survives price wars better than most.'],
      ['Execution', 'Strong', 'Builds plants fast and cheaply; 12.9 MTPA in one year (FY26); 15 years without borrowing for growth.', 'Low cost per tonne of capacity.'],
      ['Brand and distribution', 'Moderate', 'Single master brand Bangur from FY26; premium share of trade 20.8%; still sells at a discount to the leader (narrowed by ₹15-20 a bag).', 'Price discount persists.'],
      ['Pricing power', 'Weak', 'Prices set by regional supply; Shree gave up volume in FY25 to lift prices and could not hold the trade share in Q1FY27.', 'Margins follow fuel and regional prices.'],
      ['Balance sheet', 'Strong', 'Net cash ₹8,746 cr; AAA/Stable (Crisil).', 'Can build through a downturn.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; Crisil (24-Sep-2026)' },
    { callout: '**Honest verdict:** Shree\'s cost lead is real and decades old. It does not translate into high returns: ROCE has been 7-17% over FY22-26 (Screener) because the company carries ~₹10,000 cr of cash and ran its kilns at ~60-65%. A wide moat would show up as returns well above the cost of capital; this one shows up as resilience in bad years, not as excess returns in good ones.' },
  ],
};

module.exports = { cement, other, moat };
