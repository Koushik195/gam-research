// Sundram Fasteners report, part 2: what the company does, history and corporate actions, industry and the tailwind test.
const X = require('./SUNDRMFAST.ctx');
const { C, D, SA, SQ, n0, n1, pc } = X;
const MX = C.mix, I = D.industry, rup = s => String(s).replace(/Rs ?/g, '₹');
const S26 = SA.find(a => a.fy === 'FY26'), S25 = SA.find(a => a.fy === 'FY25');

const business = {
  id: 'business', nav: 'What SFL does', kicker: 'The business', title: 'Bolts, pumps and powder-metal parts: a precision-metal-forming supplier to trucks, cars, tractors and engines',
  blocks: [
    { p: 'Sundram Fasteners is a TVS-group company based in Chennai. It makes high-tensile fasteners (engine, chassis and wheel bolts and nuts), water and oil pumps, sintered (powder-metal) parts, cold-extruded parts, hot and warm forged parts and radiator caps. It reports one segment (automotive components) and gives no product revenue each quarter; what it does disclose is the standalone split between domestic sales and exports, and consolidated revenue (which adds the subsidiaries in China, the UK and India). Subsidiaries were 13.1% of consolidated revenue in FY26.' },
    { exhibit: { type: 'table', title: 'The product lines (FY26 shares of revenue, management)', head: ['Product line', 'Share', 'What it is', 'Main end-markets'], wide: [2, 3], rows: [
      ['**Fasteners**', '40-42%', 'High-tensile bolts, nuts and special fasteners; wind-turbine and aerospace fasteners', 'CV, PV, tractors, engines; wind, aerospace, rail'],
      ['**Pumps and assemblies, cast and machined assemblies**', '25-27%', 'Water and oil pumps, radiator-cap and machined castings', 'Trucks and engines in North America and Europe, Indian CVs and PVs'],
      ['**Cold-extruded and sintered-metal parts**', '~15%', 'Powder-metal gears and shock-absorber parts; cold-extruded shafts', 'PVs, two-wheelers, consumer durables'],
      ['**Hot-forged and machined parts**', '~12%', 'Forged and machined powertrain parts (incl. turbocharger parts for Garrett)', 'CVs, engines, hybrids'],
      ['Radiator caps and others', 'balance', 'Radiator caps (GM supplier award FY26), iron powder, others', 'PVs, aftermarket'],
    ], source: 'Q4FY26 call (5-May-2026): fasteners 40-42%, pumps 25-27%, cold-extruded/sintered ~15%, hot-forged ~12%; Q1FY27 call (6-Aug-2026)' } },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue by channel: domestic 62%, exports 23%, subsidiaries 12%', unit: '₹ crore, FY26', x: ['Domestic (standalone)', 'Exports (standalone)', 'Subsidiaries (net)', 'Other operating revenue'], series: [{ name: 'FY26', values: [S26.domestic, S26.exports, S26.subs, S26.otherOp].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 MD&A; consolidated less standalone revenue from operations' },
      { type: 'hbar', title: 'Subsidiaries: China is the biggest and most profitable', unit: 'FY26 revenue (₹ crore)', x: C.subsidiariesFY26.map(s => s[0]), series: [{ name: 'Revenue', values: C.subsidiariesFY26.map(s => s[1]), fmt: 'num' }], labels: 'all', source: rup(`AR FY26 board report: net profit China ₹23.8 cr, TVS Upasana ₹17.7 cr, CPF UK ₹0.8 cr, TVS Next ₹0.6 cr, TVS Next Inc. −₹0.8 cr`) },
    ] },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Customers', 'GM, Cummins, ZF, Garrett Motion, Stellantis, Hyundai/Kia, Indian truck, car and tractor makers; HAL, ISRO, GE Aviation, Skyroot (aerospace); Daikin (consumer durables)'],
      ['Share of wallet', 'Single source on special fasteners at most Indian OEMs; 30-40% of each OEM\'s fastener spend overall and 50-60% of standard fasteners (Q1FY27 call)'],
      ['Non-auto', `~${MX.nonAutoPct}% of revenue including tractors (Q4FY26 call); EV-related revenue ${MX.evPct}`],
      ['Exports', `~${MX.exportsPctTurnover}% of standalone turnover in FY26 (BRSR); foreign exchange earned ₹1,473 cr; North America is the largest market, Europe <20% of exports`],
      ['People and power', '3,108 permanent employees (Mar-26); 64% of power from renewable sources'],
    ], source: 'AR FY26 (board report, MD&A, BRSR); Q4FY26 and Q1FY27 calls' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a TVS-group company, steady and self-funded, with no large deals',
  blocks: [
    { p: 'SFL was incorporated in 1962 (CIN L35999TN1962PLC004943) and is controlled by TVS Sundram Fasteners Pvt Ltd (46.8% of the company in Jun-2026). Suresh Krishna is chairman; his daughters Arathi Krishna (Managing Director) and Arundathi Krishna (Joint MD) run the company. Growth has been organic: new plants and product lines, plus small overseas subsidiaries (China fasteners, a UK forging unit). The corporate actions that matter for the numbers in the last two years are small.' },
    { exhibit: { type: 'table', title: 'Corporate actions and one-offs (FY25-FY27 to date)', head: ['When', 'Event', 'Effect on the numbers'], wide: [1, 2], rows: [
      ...C.corporateActions.map(c => [c.date.slice(0, 7), rup(c.event), c.date === '2026-03-31' ? 'Standalone PBT +₹28.8 cr in Q4FY26; not in consolidated profit' : c.date === '2025-11-21' ? 'Consolidated pre-tax −₹13.1 cr in Q3FY26 (Screener exceptional), −₹10 cr after tax' : c.date === '2026-09-23' ? 'None: the promoter (TVS Sundram Fasteners Pvt Ltd) is unchanged' : 'Pilot only; not in our numbers']),
      ['2024-09', 'Promoter-group holding 48.51% → 46.94% (Screener quarterly pattern)', 'Cause not found in the filings we read (gap); we do not call it a sale'],
    ], source: 'Q1FY27 results notes 5-6; company letter 24-Sep-2026; Business Line clipping filed 28-Aug-2026; Screener.in shareholding' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: Indian vehicles strong in FY26-27; North American trucks recovering from a tariff year',
  blocks: [
    { bullets: [
      rup(`**India FY26:** ${I.fy26}`),
      rup(`**Q1FY27:** ${I.q1fy27}`),
      rup(`**FY27 outlook (management):** ${I.fy27Guide}`),
      '**Exports:** FY26 exports fell 8% (₹1,584 cr to ₹1,458 cr) on US tariffs, a delayed fleet purchase cycle before EPA-2027 emission rules, and North American EV programme cuts (GM and Stellantis "downsized their EV projections by 50%", Q4FY26 call). The reciprocal US duty fell to 10% and customers reimbursed most of the tariff; duties on steel and aluminium content (Section 232) remain high.',
    ] },
    { callout: '**So what:** SFL\'s end-markets are cyclical (trucks, tractors, US heavy-duty engines). FY27 has both cycles turning up at once: domestic CVs and tractors after the GST cut, and a North American truck recovery with a pre-buy. That is good for FY27, but it also means FY28-29 growth depends on the cycle not turning, which is why we slow growth to ~11%.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach SFL? Yes in Q1FY27, broadly at industry rates',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test: industry vs SFL', head: ['Tailwind', 'Industry evidence', 'SFL evidence', 'Verdict'], wide: [1, 2], rows: [
      ['Indian CV cycle', 'M&HCV +20% in Q1FY27', `Domestic sales +${n1(SQ.at(-1).domYoY)}% (standalone); SFL "almost matches" in M&HCV`, 'Reaches SFL'],
      ['PV recovery after the GST cut', 'PV/UV/vans +23%', 'Matched industry; better UV share via fasteners and metal-forms', 'Reaches SFL'],
      ['Two-wheelers', 'Strong growth', 'Only 5-6% of SFL\'s revenue (TVS Upasana)', 'Mostly misses SFL'],
      ['North American trucks', 'Class 8 orders +20-25%, backlog at a 38-month high', `Exports +${n1(SQ.at(-1).expYoY)}% in Q1FY27 after three falling quarters`, 'Reaches SFL'],
      ['EVs', 'Domestic EV growth; US EV programmes cut', 'EV-related revenue 4-5% of total; GM/Stellantis ₹200-250 cr in FY27', 'Small so far'],
      ['Wind, aerospace, rail', 'Wind capacity additions, Indian aerospace and rail capex', 'Wind ₹350 cr annualised, aerospace ₹50-100 cr, rail ₹2-3 cr a month', 'Reaches SFL, still small'],
    ], source: 'Q1FY27 call (6-Aug-2026); Q4FY26 call (5-May-2026); company decks' } },
    { callout: '**Verdict:** the tailwinds reach SFL, but at about industry speed. SFL is a cyclical beneficiary, not a share gainer: management says it matched its segments in Q1, and domestic sales grew 16% against 20%+ for the industry as a whole because SFL has little two-wheeler exposure; the export bounce comes off a depressed base (Q1FY26 exports were down 10%).' },
  ],
};

module.exports = { business, history, industry, tailwind };
