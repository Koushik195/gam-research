// Jindal Steel report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./JINDALSTEL.ctx');
const { C, D, SA, Q1, n0, n1, bld } = X;
const EV = D.events;
const yrs = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A 15.6 MTPA integrated steelmaker that sold 8.7 MT last year: Angul (12 MTPA) and Raigarh (3.6 MTPA)',
  blocks: [
    { p: `Jindal Steel (Jindal Steel & Power until Jul-2025) is the steel company of the Naveen Jindal group. Since selling its Oman plant (2020-21) and Jindal Power (May-2022) it is a pure steelmaker. It has two integrated sites: **Angul** in Odisha (12 MTPA of steelmaking after the FY26 expansion; blast furnaces, a coal-gasification DRI plant, a hot strip mill, plate mills, a new cold-rolling complex and 1,050 MW of captive power) and **Raigarh** in Chhattisgarh (3.6 MTPA; blast furnaces, ten DRI kilns, a rail and universal beam mill, plate mill). Bar and wire-rod mills at **Patratu** (Jharkhand) and captive iron-ore and coal mines in Odisha and Chhattisgarh complete the chain; small coal mines in Mozambique and South Africa sit in overseas subsidiaries. FY26 revenue was ₹${n0(SA.find(a => a.fy === 'FY26').sales)} cr on 8.68 MT of steel sold.` },
    { exhibit: { type: 'table', title: 'Where the steel is made', head: ['Site', 'Capacity', 'What it makes', 'Next step'], wide: [2, 3], rows: [
      ['Angul, Odisha', '12.0 MTPA steel (BF-1, BF-2 4.6 MTPA; BOF-1/2/3; EAF; coal-gas DRI)', 'HR coil (6 MTPA hot strip mill), plates incl. Q&T, CR (1.2 MTPA CRM), TMT', 'BF-2 to its 13,000 t/day rating by Dec-2026; DRI-2 (2 MTPA) and pellet plant 2 (6 MTPA) under construction'],
      ['Raigarh, Chhattisgarh', '3.6 MTPA steel (2 BFs, 10 DRI kilns, 3 EAFs)', 'Rails (incl. head-hardened), beams and columns, plates, round billets', 'Running at full use (Jul-2026)'],
      ['Patratu, Jharkhand', 'Rolling only (~2 MTPA)', 'Wire rod, rebar, rounds', 'Jharkhand MoU: a 2.5-2.7 MTPA blast furnace, conditional on iron ore; not committed'],
      ['Mines and logistics', 'Iron ore (Tensa, Kasia, Roida-I, Thakurani-A1); coal (Gare Palma IV/6, Utkal B1/B2/C); Mozambique, South Africa', 'Pellets, coal for DRI, power and gasification; coking coal', '192 km slurry pipeline (18 MTPA) in trials; Jindal Paradip Port (25 MTPA) ramping up'],
    ], source: 'Q1FY27 presentation (24-Jul-2026) p.4; Q4FY26 presentation (2-May-2026) p.3, 16-18; Q1FY27 call (25-Jul-2026)' } },
    { pair: [
      { type: 'column', title: 'Steel sales: 7.6 MT for four years, then up with Angul', unit: 'Steel sales (MT)', x: [...yrs, 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Sales volume', values: [...yrs.map(f => SA.find(a => a.fy === f).salesMt), ...bld.map(r => r.vol)], fmt: 'n1' }], labels: 'all', source: 'AR FY26 track record; GAM estimates (FY27E = bottom of the 10.5-11.0 MT guidance)' },
      { type: 'column', title: 'Value-added products: 66% of Q1FY27 sales; flats 49%', unit: '% of sales volume, Q1FY27', x: ['Value-added', 'Flats'], series: [{ name: 'Share', values: [66, 49], fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 presentation p.5, 10' },
    ] },
    { p: '**Raw materials decide the cost.** Jindal mines much of its own iron ore (captive share ~28% in Q1FY27, ~40% targeted on an exit basis this year) and thermal coal, which feeds a coal-gasification DRI plant at Angul and its power plants; it imports most of its coking coal, part of it from its own mines in Mozambique and South Africa (the Australian mine was closed and written off in Q4FY26). The slurry pipeline will move ore from Barbil to Angul at ~₹700/t less than rail and road.' },
    { callout: `**So what:** this is a utilisation story. The plant is built (₹37,457 cr of a ₹47,043 cr programme spent); sales were 8.68 MT on 15.6 MTPA of steelmaking capacity. Every extra million tonnes sold at ₹${n0(bld[1].ept)} a tonne adds ~₹${n0(bld[1].ept / 10)} cr of EBITDA. What Jindal controls is the ramp-up and its costs; what it does not control (steel prices, coking coal, imports) moved EBITDA per tonne between ₹7,000 and ₹15,700 in the last six quarters.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a debt crisis to a pure steelmaker: power and Oman sold, Angul doubled, the management changed again',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['FY15-FY20', 'Losses every year (Screener) while the debt taken on for Angul and the power business stayed high; borrowings ₹37,000-47,000 cr', 'Net debt ₹35,918 cr (4.6x EBITDA) at Mar-20'],
      ['Jun-2020 → Apr-2021', EV.oman, 'Debt down; Oman out of the numbers'],
      ['Apr-2021 → 31-May-2022', `${EV.jpl} The first offer (Apr-2021) was ₹3,015 cr; it was raised to ₹7,401 cr (₹3,015 cr cash plus ₹4,386 cr of deposits and advances assumed) after investor pushback; 97.12% approval at the Sep-2021 EGM`, 'Pure steel company; net debt ₹8,876 cr at Mar-22, 0.6x EBITDA'],
      ['FY23-FY26', 'Angul expansion: BF-2 (4.6 MTPA), BOF-2 and BOF-3 (3 MTPA each), CRM (1.2 MTPA), 1,050 MW power, coal conveyor; slurry pipeline and DRI-2 still to finish', '₹35,498 cr invested FY22-26; net debt up ₹7,143 cr; EBITDA flat until the new units sold'],
      ['22-Jul-2025', EV.nameChange, 'None'],
      ['Q4FY26', 'Wollongong (Australia) mine shaft closed; impairment of ₹834 cr (consolidated)', 'Exceptional charge; an overseas option gone'],
      ['15-Jul-2025 → 24-Jul-2026', 'CFO left (Jul-2025); interim CFO from Oct-2025; CEO Gautam Malhotra (from Oct-2025) resigned effective 15-Jul-2026; V.R. Sharma back as MD, new CFO and COO (24-Jul-2026)', 'Execution risk during the ramp-up'],
    ], source: 'Q4FY26 presentation p.13 (net debt history); Q4FY26 call; IIFL (31-May-2022); Business Today (25-Jul-2021, 23-Jul-2025); Business Standard (16-Apr-2021); Tribune (13-Jul-2026); OdishaBytes (24-Jul-2026); Board Stewardship (6-Oct-2025); AR FY26' } },
    { p: `**The Jindal Power sale.** Selling the power business to a promoter-group company is the deal that shaped how many investors see Jindal's governance. The first offer valued the 96.42% stake at ₹3,015 cr in cash; after institutional investors objected, the company ran a competitive process and the final terms were ₹7,401 cr including ₹4,386 cr of inter-corporate deposits and advances that the buyer took over. Shareholders approved it with 97% in favour and it closed on 31-May-2022. The result for the numbers: Jindal became a steel-only company with net debt of ₹8,876 cr (0.6x EBITDA) at Mar-22, and Jindal Power became a related party (₹897 cr of purchases from it in FY26).` },
    { callout: `**Why this history matters for valuation:** the stock's own five-year multiple history spans three different companies: the pure steelmaker just after the power sale (FY22-FY23, ~6-6.5x forward EV/EBITDA), the build years when ~₹35,000 cr of Angul capacity sat in EV before it earned (FY25 dates ~10.8x on flat EBITDA), and the ramp-up now (~9x). We apply the house rule to the whole window and show the alternatives in the valuation chapter.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian steel: demand +7-9% a year, a safeguard duty until Apr-2028, HRC at a four-year high in September',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.trade}` },
    { exhibit: { type: 'table', title: 'What drives Indian steel prices and spreads (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for Jindal'], wide: [1], rows: [
      ['Demand', 'FY26 164.2 MT (+8%); Q1FY27 +8% YoY; 7.4% (2026) and 9.2% (2027) expected', 'Supportive: room for Jindal\'s +14% volume growth in FY28E'],
      ['Safeguard duty on flat imports', '11.5% to Apr-2027, 11% to Apr-2028', 'Supportive but stepping down; ends Apr-2028'],
      ['Imports', 'Net importer in Q4FY26 and Q1FY27 (0.5 MT net in Q1; imports +49% YoY)', 'Negative for HRC; Jindal\'s longs, rails and plates less exposed'],
      ['Steel prices', D.industry.prices, 'Strong into Sep-2026 for flats; longs seasonal'],
      ['Coking coal', D.industry.costs, 'Negative in Q2FY27'],
      ['Capacity', D.industry.capacity, 'Risk of oversupply from FY28'],
    ], source: D.industry.src } },
    { p: D.competition },
    { callout: '**So what:** the backdrop on 30-Sep-2026 was good for Indian steelmakers: demand growing 7-9%, a safeguard duty in place, HRC at a four-year high. For Jindal the bigger driver is its own ramp-up, which adds ~40% to volumes over three years whatever the cycle does. We assume spreads ease from FY28 as the duty steps down and new capacity arrives across the industry.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s steel tailwinds reach Jindal\'s shareholders? Volume yes, if it fills Angul; margins only while protection lasts',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Jindal', 'Verdict'], wide: [1], rows: [
      ['Infrastructure and construction demand', 'Rails for 18-19 of 22 metro systems (MD), structurals, plates and rebar for refineries, airports, bridges and rail projects (company project list)', 'Reaches it (volume and mix)'],
      ['Railways and defence', 'Only private-sector rail maker; round billets for rail wheels; Q&T plates for defence (imports barred, per the MD)', 'Reaches it (niche margins)'],
      ['Import protection', 'Safeguard on flats since Apr-2025; EBITDA/t ₹11,712 (FY25) → ₹10,482 (FY26) → ₹11,937 (Q1FY27)', 'Partly: Jindal\'s per-tonne did not rise in FY26 as start-up costs ate it'],
      ['Capacity growth', '15.6 MTPA built; 10.5-11 MT sales guided for FY27', 'Reaches it if the ramp-up holds'],
      ['Raw-material security', 'Captive ore to ~40%, captive coal ~50%, slurry pipeline, port', 'Reaches it in FY27-28 (cost)'],
      ['Green steel / decarbonisation', 'Syngas DRI, CO2-to-CO research with IIT Bombay; net zero by 2047', 'Mostly a cost for now'],
    ], source: 'Q1FY27 presentation and call; Q4FY26 presentation; AR FY26; GAM' } },
    { callout: `**Verdict:** the volume tailwind is real and mostly in Jindal's hands: the capacity exists. The margin tailwind is borrowed from trade policy and has not shown up in Jindal's per-tonne numbers yet (₹${n0(Q1.adjEbitdaPerT)} in Q1FY27, below FY23-FY24). We credit part of the company-specific savings, not the cycle.` },
  ],
};

module.exports = { business, history, industry, tailwind };
