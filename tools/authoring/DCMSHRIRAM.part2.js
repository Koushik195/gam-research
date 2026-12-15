// DCM Shriram report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./DCMSHRIRAM.ctx2');
const { n0, n1, C, D, fy26, fy25, SA } = X;
const segs = [['Chemicals', 'chem'], ['Vinyl', 'vinyl'], ['Sugar & ethanol', 'sugar'], ['Fenesta', 'fen'], ['Shriram Farm Solutions', 'sfs'], ['Fertiliser (urea)', 'fert'], ['Bioseed', 'bio'], ['Others', 'oth']];
const segTot = segs.reduce((t, [, k]) => t + fy26[k + 'Ebitda'], 0);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What DCM Shriram does: seven businesses under one roof; revenue is spread out, profit is not: Chemicals & Vinyl made 45% of FY26 segment PBDIT and nearly all of the swings',
  blocks: [
    { p: `DCM Shriram is one of the successor companies of the old Delhi Cloth & General Mills group, run by the Shriram brothers (Ajay, Vikram and Ajit) and, increasingly, the next generation (Aditya Shriram, Deputy MD). It has two industrial complexes and a farm-input franchise. **Bharuch (Gujarat)** and **Kota (Rajasthan)** make caustic soda (2,749 TPD), chlorine and its derivatives (hydrogen peroxide, aluminium chloride, epichlorohydrin, epoxy), PVC (220 TPD) and calcium carbide, all powered by 345 MW of captive (mostly coal) power plus 50 MW (peak) of renewables; Kota also has a gas-based urea plant (379,500 TPA) and a cement plant that uses carbide sludge. **Four sugar mills in central Uttar Pradesh** (42,400 TCD) feed distilleries (310 KLD on B-heavy molasses, 250 KLD multi-feed) and 166 MW of co-generation. **Shriram Farm Solutions** sells seeds (notably research wheat), crop protection and plant nutrition; **Bioseed** breeds hybrid cotton, corn, paddy and vegetable seed in India and the Philippines; **Fenesta** makes and installs uPVC and aluminium windows, doors and facades (12,284 TPA; 430 dealers in 273 cities).` },
    { exhibit: { type: 'table', title: 'FY26 by business (₹ crore)', head: ['Business', 'Revenue', 'PBDIT', 'Margin', 'Share of segment PBDIT', 'What drives it'], rows: [
      ...segs.map(([nm, k]) => [nm, n0(fy26[k + 'Rev']), n0(fy26[k + 'Ebitda']), fy26[k + 'Rev'] ? `${n1(fy26[k + 'Ebitda'] / fy26[k + 'Rev'] * 100)}%` : '–', `${Math.round(fy26[k + 'Ebitda'] / segTot * 100)}%`,
        { chem: 'ECU (caustic + chlorine price), power cost, advanced-materials ramp', vinyl: 'PVC import price and duty; carbide', sugar: 'Sugar price vs state cane price; ethanol price set by the oil companies', fen: 'Housing and renovation; order book', sfs: 'Monsoon; product mix and own R&D varieties', fert: 'Cost-plus subsidy; energy norms', bio: 'Kharif sowing; seed production yields', oth: 'Cement (carbide sludge), fuel pumps' }[k]]),
      ['Eliminations / unallocated', n0(fy26.elimRev), `−${n0(fy26.unalloc)}`, '', '', 'Unallocated costs net of other income booked in segments'],
      ['**Group (Screener basis)**', '**13,538**', `**${n0(fy26.screenerOp)}**`, `**${n1(fy26.screenerOp / 13538 * 100)}%**`, '', 'EBITDA before other income'],
    ], source: 'Q4FY26 results presentation (14-May-2026), segment pages; Screener.in' } },
    { p: `Two things to hold on to. First, the agri businesses (sugar, SFS, Bioseed, urea) are ~56% of revenue and about 47% of segment PBDIT, but they rarely move the group's profit by much: sugar and urea are regulated, SFS and Bioseed are seasonal and small. Second, Chemicals & Vinyl is ~34% of revenue but carried the FY22 peak (C&V PBIT ₹1,267 cr) and the FY24 trough (₹78 cr). For an investor DCM Shriram behaves like a chlor-alkali company with an agri cushion and one consumer brand.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a 1889 textile house turned chemicals-and-agri group; the last five years were a capex wave, two acquisitions, a JV exit from compounding, and a restructuring review that has not yet produced a scheme',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions that matter for the numbers', head: ['When', 'What', 'Impact on the numbers'], wide: [2], rows: [
      ['1889-1990', 'Delhi Cloth & General Mills founded; Kota complex (urea, chlor-alkali) built; DCM group reorganised in 1990, the businesses that became DCM Shriram go to the Ajay/Vikram Shriram branch', 'Origin of the Kota assets, still the core of vinyl, urea and cement'],
      ['May-2024 to Aug-2024', '850 TPD caustic expansion and 120 MW coal power plant at Bharuch; 52,500 TPA hydrogen peroxide', 'Caustic sales +12% in FY26 (7.86 lakh t); D&A ₹303 cr (FY24) → ₹502 cr (FY26)'],
      ['Mar-2025', 'Board sets up a committee to evaluate restructuring of the Agri Inputs and Building Material businesses (outcome filing, 4-Mar-2025)', 'No scheme filed by 30-Sep-2026; the AR says the committee did not meet in FY26; on the Q1FY27 call the chairman said an application is intended within FY27'],
      ['May-2025', '53% of DNV Global (window hardware) acquired for Fenesta', 'Small minority (₹21 cr NCI at Mar-26)'],
      ['Aug-2025', '100% of Hindusthan Speciality Chemicals (epoxy, formulated resins) acquired; 36 KTPA resin expansion (₹101 cr) by Q2FY28', 'Adds advanced-materials revenue to Chemicals; loss-making at purchase, near break-even targeted ~12 months later'],
      ['Oct-2025 / Apr-2026', '52,000 TPA epichlorohydrin (glycerine route) commissioned in two stages', 'Consumes own chlorine; ~70% utilisation in Q1FY27'],
      ['May-2026', 'FY26: section 115BAA elected from FY27 (₹239 cr deferred-tax credit); 50% of Shriram Polytech (compounding) sold to Teknor Apex to form a JV', 'FY26 EPS ₹54.73 reported vs ₹40.55 before one-offs; Polytech leaves consolidation'],
      ['Jul-2026', 'ITAT order on section 80-IA (captive power deduction): ₹474 cr tax credit for six earlier years; land and stake-sale gain ₹79 cr', 'Q1FY27 PAT ₹693 cr vs ₹147 cr normal; MAT credit ₹376 cr to be used over ~5 years'],
    ], source: 'Company filings and presentations (company.json); AR FY26; primer for orientation only' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: chlor-alkali is a power business priced by China; sugar and urea are priced by the government; only Fenesta and SFS have brands',
  blocks: [
    { p: `**Chlor-alkali.** Electrolysing brine gives caustic soda and chlorine in a fixed ratio (~1 : 0.89). The producer earns the "ECU", the caustic price plus the chlorine price, and chlorine is often worth less than nothing: DCM Shriram said it was −₹7,000 to −8,000 a tonne in July 2026. Power is 35-40% of cost, so captive coal and cheap renewables decide who survives a downturn. India now exports caustic (6.1 lakh t net in FY26) and runs at ~80% utilisation; prices follow import parity. DCM Shriram's ECU was ₹28,476 a tonne in FY25 and ₹28,924 in FY26, ₹35,761 in Q1FY27, and "just below ₹30,000" by the call in late July. **PVC**: India imports roughly half its PVC; Chinese overcapacity sets the price; the government restored customs duty from 16-Jul-2026 and imposed a $766/t minimum import price for six months. ${D.industry.sugar} **Urea** is cost-plus: the company earns a regulated return, and its cash swings with the subsidy receivable.` },
    { exhibit: { type: 'table', title: 'What sets the price in each business', head: ['Business', 'Price set by', 'Cost driver', 'Who competes'], rows: [
      ['Caustic / chlorine', 'Import parity; Chinese and Middle East exports', 'Power (coal, renewables), salt', 'Gujarat Alkalies, Aditya Birla (Grasim), Epigral, DCW, Chemplast, new Adani/Reliance plans'],
      ['PVC', 'Chinese import price, duty and MIP', 'Carbide (coal, lime, power)', 'Reliance, Finolex, Chemplast, imports'],
      ['Sugar & ethanol', 'Minimum sale price, monthly quotas; OMC ethanol prices', 'State cane price (UP)', 'Balrampur, Triveni, Dalmia Sugar, Dhampur, cooperatives'],
      ['Urea', 'Government (fixed farm price + subsidy)', 'Gas (pass-through within norms)', 'Chambal, RCF, NFL, Kribhco, imports'],
      ['Fenesta', 'Brand, service, project bids', 'uPVC compound, aluminium, glass', 'Local fabricators, Aparna, imports'],
    ], source: 'Q1FY27 presentation and call; GAM Research' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: Indian demand for caustic, PVC and windows grows 6-10% a year, but DCM Shriram only captures it when import prices allow; the agri tailwind is policy, not demand',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the sector tailwind reach the company?', head: ['Tailwind', 'Reaches DCM Shriram?', 'Evidence'], wide: [2], rows: [
      ['Indian chemical demand (alumina, textiles, soaps, water treatment)', 'Partly', `Caustic volumes +12% in FY26 on new capacity, but ECU only +1.6% (₹${n0(fy25.ecu)} → ₹${n0(fy26.ecu)}/t): growth went to volume, not price`],
      ['Import substitution (ECH, epoxy, AlCl3, CaCl2)', 'Yes, from FY27', 'ECH and HSCL epoxy added most of Q1FY27\'s +33% chemicals revenue'],
      ['PVC import curbs', 'Yes, temporarily', 'Duty back from 16-Jul-2026; MIP for six months; Vinyl PBDIT ₹43 cr in Q1FY27 vs ₹23 cr'],
      ['Ethanol blending (E20 and beyond)', 'No longer', 'Capacity fixed (no plan to add); ethanol prices for cane routes unchanged for ~4 years; FY26 ethanol realisation −5%'],
      ['Housing and premium windows', 'Yes', 'Fenesta revenue +28% (FY26), +22% (Q1FY27); margins fell on new-platform costs'],
      ['Farm incomes and seed upgrades', 'Weather-dependent', 'SFS +18% in FY26; Bioseed −26% in Q1FY27 on a late monsoon'],
    ], source: 'Q4FY26 and Q1FY27 presentations and calls' } },
  ],
};

module.exports = { business, history, industry, tailwind };
