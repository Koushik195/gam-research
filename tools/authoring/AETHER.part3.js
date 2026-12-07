// Aether Industries report, part 3: one chapter per business model (CEM, LSM, CRAMS & new platforms) and capacity & capex.
const X = require('./AETHER.val');
const { C, SA, SQ, n0, n1, YRS, LINES, ccShare, AS, F, A, ai, Q1 } = X;
const a = fy => SA.find(s => s.fy === fy);

const cem = {
  id: 'cem', nav: 'Contract manufacturing (CEM)', kicker: 'Segment', title: `CEM: ₹154 cr (FY24) to ₹524 cr (FY26) on Baker Hughes and Milliken; we model ₹${n0(LINES.cem[0])} cr in FY27E and ₹${n0(LINES.cem[2])} cr by FY29E`,
  blocks: [
    { p: `Contract/Exclusive Manufacturing is the engine. Revenue rose from ₹${n0(a('FY24').cem)} cr in FY24 to ₹${n0(a('FY25').cem)} cr in FY25 and ₹${n0(a('FY26').cem)} cr in FY26, and was ₹${n0(Q1.cem)} cr in Q1FY27 alone (+75%). The biggest contract is with **Baker Hughes**: a dedicated plant (Strata, Site 4, in the subsidiary Aether Speciality Chemicals) makes drag-reducing agents and other oil-field chemicals; revenue went from ~₹45 cr a quarter in Q1FY26 to ₹68 cr in Q4FY26 and ₹70 cr in Q1FY27, with Strata at 58% utilisation. HSIE (1-Jul-2026) puts the potential of the eight molecules now supplied at ~₹400 cr a year and of ten more in development at ~₹1,100 cr. **Milliken** signed a 10-year exclusive contract in Jun-2025 for a polymer clarifier made at Ascend (Site 3++), which started commercial production on 22-Feb-2026; HSIE sees ~₹180-200 cr of revenue at full use of the 200 TPA plant. **Saudi Aramco's** Converge polyols should bring ₹65-75 cr in FY27. Smaller programmes include Seqens and a European major (material science).` },
    { pair: [
      { type: 'column', title: 'CEM revenue by quarter (₹ cr)', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'CEM', values: SQ.map(q => q.cem), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Company decks and results notes' },
      { type: 'column', title: 'CEM: history and our forecast (₹ cr)', unit: '₹ crore', x: ['FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'CEM', values: [a('FY23').cem, a('FY24').cem, a('FY25').cem, a('FY26').cem, ...LINES.cem].map(Math.round), fmt: 'num' }], labels: 'all', highlight: 'FY26', source: 'Company; GAM estimates (FY23 approximate)' },
    ] },
    { p: `**Economics.** Management says CEM earns EBITDA margins of "north of 28% to 30%" with costs passed through ("an open-cost P&L"), so raw-material swings matter less than in LSM. The catch is capital: each large contract needs a dedicated plant (Site 4 for Baker Hughes, Site 3++ for Milliken) and months of inventory, and customers can re-route purchases (in FY26 several bought through their Indian subsidiaries, which is why export revenue fell from ₹331 cr to ₹240 cr). Contract terms (prices, minimum volumes, tenure except Milliken's 10 years) are not disclosed.` },
    { callout: `**Our forecast:** CEM +38% / +30% / +26% to ₹${n0(LINES.cem[0])} / ${n0(LINES.cem[1])} / ${n0(LINES.cem[2])} cr: the Q1FY27 run-rate (₹${n0(Q1.cem)} cr) plus Milliken's ramp and a European major's block at Magnum from Q3FY27, then Magnum CEM blocks. CEM + CRAMS reach ${Math.round(ccShare[2])}% of revenue by FY29E, short of the 70% management targets by FY30. Risk: one customer (Baker Hughes) is ~20% of revenue.` },
  ],
};

const lsm = {
  id: 'lsm', nav: 'Large-scale products (LSM)', kicker: 'Segment', title: 'LSM: flat at ~₹460-490 cr for two years; prices up ~22% on the Middle East shock, volumes down as lines moved to CEM; Magnum adds three products',
  blocks: [
    { p: `Large Scale Manufacturing is the original business: Aether's own intermediates (4-MEP, MMBC, T2E, OTBN, NODG, delta-valerolactone, bifenthrin alcohol and others, several made by no one else in India), sold to many customers. Revenue was ₹${n0(a('FY23').lsm)} cr (FY23, approximate), ₹${n0(a('FY24').lsm)} cr (FY24, fire), ₹${n0(a('FY25').lsm)} cr and ₹${n0(a('FY26').lsm)} cr. After COVID, Chinese producers cut prices 30-35%; Aether says it kept market share but not price. In Q4FY26 the Middle East conflict lifted LSM prices ~18% QoQ, and they held: Q1FY27 prices were +22.5% YoY while volumes fell 22% because lines at Site 3 were moved to CEM. Management expects the higher prices to last "2 to 3 quarters".` },
    { p: '**Magnum.** Three new LSM products (two pharma, one agro; ~USD30-40/kg, all made in India for the first time, competing mainly with China and one Japanese producer) started at Magnum in Q1FY27 and should contribute from Q2FY27. HSIE estimates ~₹125 cr a year from the pharma molecule (a cholesterol/triglyceride drug intermediate, 500 TPA initial capacity) at maturity. Management wants LSM to fall to ~30% of revenue but still to grow.' },
    { pair: [
      { type: 'column', title: 'LSM revenue by quarter (₹ cr)', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'LSM', values: SQ.map(q => q.lsm), fmt: 'num' }], labels: 'all', source: 'Company decks and results notes' },
      { type: 'column', title: 'LSM: history and our forecast (₹ cr)', unit: '₹ crore', x: ['FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'LSM', values: [a('FY23').lsm, a('FY24').lsm, a('FY25').lsm, a('FY26').lsm, ...LINES.lsm].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Company; GAM estimates' },
    ] },
    { callout: `**Our forecast:** LSM +10% in FY27 (price held for two to three quarters, Magnum from Q2, Site 3 lines lost to CEM), then +22% / +20% as Magnum's LSM blocks ramp: ₹${n0(LINES.lsm[0])} / ${n0(LINES.lsm[1])} / ${n0(LINES.lsm[2])} cr. The risk is price: if Chinese prices fall back after the Middle East shock, LSM margins and growth would both suffer.` },
  ],
};

const crams = {
  id: 'crams', nav: 'CRAMS & new platforms', kicker: 'Segment', title: 'CRAMS (~₹105 cr) is small but feeds the contracts; semiconductor monomers and Dow silicones are options, not forecasts',
  blocks: [
    { p: `CRAMS revenue has been ₹${n0(a('FY24').crams)} / ${n0(a('FY25').crams)} / ${n0(a('FY26').crams)} cr in FY24-26 (~9% of revenue now) and ₹${n0(Q1.crams)} cr in Q1FY27 (+20%). Its value is strategic: paid research and pilot runs for a customer are how CEM contracts start (Milliken has worked with Aether for 9-10 years). The R&D centre added 18 fume hoods and a 400 MHz NMR in Q1FY27; a new R&D building (~₹100 cr, 120+ fume hoods) is due in Q2FY28. Aether has 65+ live projects, 70% outside pharma and agro. R&D spending was 7.3% of FY26 revenue.` },
    { exhibit: { type: 'table', title: 'New platforms: what is known on 30-Sep-2026', head: ['Platform', 'Status', 'Size indicated', 'In our numbers?'], wide: [1, 2], rows: [
      ['Specialty monomers for 5G/AI circuit boards', 'Qualification batches and small orders from Site 3; a 45 t/month line (3 × 15 t) at Magnum targeted for end-Sep-2026', '400 t first phase at ~USD40-50/kg (~₹140-180 cr a year at full use; management expects 3x by 2030)', 'Partly, inside CEM/LSM growth from FY28'],
      ['Silicones with Dow', 'Exclusive multi-year research programme announced 30-Jul-2026; pilot work in Surat', 'India market ~USD1 bn; no revenue date', 'No'],
      ['Converge polyols (Saudi Aramco)', 'Commercial', '₹65-75 cr in FY27', 'Yes (CEM)'],
      ['Baker Hughes new molecules', 'Ten in development (CRAMS)', '~₹1,100 cr potential (HSIE)', 'Partly (CEM growth FY28-29)'],
    ], source: 'Q1FY27 call pp.4-14; Q4FY26 call p.15; Q1FY27 FAQ; HSIE 1-Jul-2026' } },
    { callout: `**Our forecast:** CRAMS +18% / +22% / +20% to ₹${n0(LINES.crams[2])} cr by FY29E (the new R&D centre from Q2FY28). We give no separate value to the silicones programme: it has no product, price or date. Management announces platforms early and gives no revenue dates; we wait for revenue.` },
  ],
};

const capY = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const capacity = {
  id: 'capacity', nav: 'Capacity & capex', kicker: 'Capex', title: 'Capacity: Magnum (Site 5) is a ₹2,200-2,300 cr, 16-block site; capex of ₹330-350 cr a year until FY29 is mostly debt-funded',
  blocks: [
    { p: `Aether spent ~₹${n0(X.capex6)} cr on capex in FY21-26 (Screener cash-flow basis; ₹623 cr in FY26 on the AR's basis including right-of-use assets) and generated ₹${n0(X.cfo6)} cr of operating cash flow. The next leg is **Magnum** (Site 5, Panoli): 16 production blocks plus ~4 on the adjoining 15-acre Site 5+, for ~₹2,200-2,300 cr in total, built in phases to FY30. Two blocks (pharma and agro LSM) started in Q1FY27; two more (semiconductor monomers, a European major's CEM) are due in Q3FY27; four more are under construction. Management targets an asset turn of 1.5-1.75x when the site is full, i.e. ₹3,300-4,000 cr of revenue potential, around twice FY27E revenue. Guidance is ₹300-350 cr of capex in FY27 (₹94 cr spent in Q1) and ~₹1,500-1,600 cr over four years.` },
    { pair: [
      { type: 'column', title: 'Capex vs operating cash flow (₹ cr)', unit: '₹ crore', x: [...capY, ...YRS], series: [{ name: 'Capex', values: [...capY.map(y => A.capex[ai(y)]), ...AS.capex], fmt: 'num' }, { name: 'Cash from operations', values: [...capY.map(y => A.cfo[ai(y)]), ...F.cfo.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (engine CFO)' },
      { type: 'line', title: 'Utilisation of existing sites (Q1FY27)', unit: '%', x: ['Site 2 (Genesis)', 'Site 3 (Ascend)', 'Site 4 (Strata)'], series: [{ name: 'Utilisation', values: [74, 69, 59], fmt: 'pct' }], labels: 'all', min: 0, max: 100, source: 'Q1FY27 call (CFO)' },
    ] },
    { callout: `**So what:** Magnum is a bet on contracts that are not yet all signed ("demand is lined up well ahead of the capacity", management). If the site reaches 1.5x asset turns, revenue roughly doubles from FY27E; our FY29E revenue of ₹${n0(F.sales[2])} cr assumes ~₹${n0(F.sales[2]-A.sales[ai("FY26")])} cr more than FY26 from all sites, a quarter to a third of Magnum's potential. Until then, depreciation and interest rise ahead of profit.` },
  ],
};

module.exports = { cem, lsm, crams, capacity };
