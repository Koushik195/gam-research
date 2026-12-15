// Jubilant Pharmova report, part 6: glossary and forecast statement notes.
const X = require('./JUBLPHARMA.ctx');
const { F, AS, n0, n1, SECTOR, SECTOR_EV } = X;
const seg = k => AS.segments.find(s => s.key === k);

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Radiopharmaceutical', 'A medicine containing a radioactive isotope, used to image organs (diagnostic) or to treat disease (therapeutic)'],
      ['SPECT / PET', 'Two kinds of nuclear-medicine scan: single-photon emission (older, cheaper; uses technetium-99m and similar) and positron emission (sharper; uses short-lived isotopes made in cyclotrons)'],
      ['Cold kit', 'The non-radioactive part of a SPECT agent; the hospital or radiopharmacy adds the isotope just before use'],
      ['Ruby-Fill', 'Jubilant\'s rubidium-82 generator for cardiac PET scans'],
      ['Radiopharmacy', 'A pharmacy that prepares radioactive doses for individual patients and delivers them to hospitals, usually overnight'],
      ['MIBG (I-131)', 'A radioactive therapy for neuroblastoma (a childhood cancer); Jubilant plans to file for US approval in H2FY27'],
      ['Mo-99', 'Molybdenum-99, the isotope that decays into technetium-99m; made in a few research reactors'],
      ['Allergy immunotherapy', 'Allergy shots: gradually increasing doses of an allergen extract to reduce sensitivity'],
      ['CDMO / fill-finish', 'Contract development and manufacturing: making medicines for other companies. Fill-finish is filling sterile drugs into vials or syringes'],
      ['CRO / CRDMO', 'Contract research organisation; with development and manufacturing added, CRDMO'],
      ['API', 'Active pharmaceutical ingredient: the chemical that makes a medicine work'],
      ['FDA OAI / warning letter', '"Official action indicated": the worst outcome of an FDA inspection; a warning letter is the formal notice that follows if fixes are not accepted'],
      ['BLA', 'Biologics licence application: US approval needed for biological products such as allergen extracts'],
      ['Biosecure Act', 'US law (Dec-2025) restricting US federal contracts with certain Chinese biotech suppliers; pushes work to other countries'],
      ['Normalised PAT', 'Profit after tax before exceptional items and their tax (company definition)'],
      ['Exceptional items', 'Gains or losses the company reports separately as unusual (plant closures, asset sales, write-offs)'],
      ['Capital work in progress (CWIP)', 'Spending on assets not yet in use; not depreciated until commissioned'],
      ['Sum of the parts (SOTP)', 'Valuing each business separately and adding them up, less net debt and central costs'],
      ['EV / EBITDA, EV / sales', 'Enterprise value (market value plus net debt) ÷ EBITDA or ÷ revenue'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the year a buyer will look at one year from now'],
      ['Sector factor', `How far the nine pharma peers' multiples at the 30-Sep-2026 close sit above their own five-year medians (P/E +${SECTOR}%, EV/EBITDA +${SECTOR_EV}%)`],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS'],
      ['DCF / WACC', 'Discounted cash flow value / weighted average cost of capital'],
      ['ROE / ROCE', 'Return on equity: profit ÷ shareholders\' funds. Return on capital employed: operating profit ÷ (equity + debt)'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY27E': `Segment build: radiopharma +${seg('rpharm').growth[0]}%, radiopharmacies +${seg('rphcy').growth[0]}%, CDMO injectables +${n1(seg('cdmo').growth[0])}% (Spokane Line 3), allergy +${seg('allergy').growth[0]}%.`,
  'ebitdaMargin@FY27E': 'H1 hit by missing SPECT kits and Montreal (~₹220 cr loss in the year); Screener basis, excluding ~₹70 cr of other income.',
  'dep@FY27E': '4.8% of average gross block: Line 3 for a full year, Line 4 commissioned.',
  'interest@FY27E': 'Q1FY27 ₹54 cr; less interest capitalised as projects finish.',
  'otherIncome@FY27E': 'Other income taken out of segment EBITDA (grants, forex, interest).',
  'capex@FY27E': 'Guided similar to FY26 (₹1,668 cr incl. capex creditors).',
  'eps@FY27E': `Tax ${AS.taxRate[0]}%; minorities (~₹1 cr) ignored.`,
  'ebitdaMargin@FY28E': 'SPECT back for a full year; Montreal loss down to ~₹130 cr; Lines 3-4 commercial.',
  'capex@FY28E': 'No new projects for 12-18 months (management, May-2026).',
  'eps@FY29E': `₹${n1(F.eps[2])}: radiopharma launches, Spokane at scale, Montreal Line 5 starts.`,
};

module.exports = { glossary, statementNotes };
