// Patanjali Foods report, part 6: glossary and statement notes.
const X = require('./PATANJALI.ctx2');
const { n1, F, AS, epsBase, SET_FACTOR, FB } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Edible oils / FMCG / wind power', 'Patanjali Foods\' three reported segments. FMCG merged "Food & other FMCG" and "Home & personal care" in FY26'],
      ['Crude vs refined oil', 'India imports mostly crude palm, soybean and sunflower oil and refines it locally; duties on refined oil are higher to protect domestic refiners (a 19.25pp gap since 2025)'],
      ['Effective duty', 'Basic customs duty plus the agriculture cess and social welfare surcharge (e.g. 20% basic = 27.5% effective in Sep-2024)'],
      ['Long position / inventory gain', 'Oil bought ahead of sale. If prices or duties rise before it is sold, the margin widens; if they fall, it narrows or turns to a loss'],
      ['Oil palm, FFB, CPO, OER', 'Oil palm trees yield fresh fruit bunches (FFB), crushed in mills into crude palm oil (CPO); the oil extraction rate (OER) is CPO as % of FFB (18.5% for Patanjali in FY26)'],
      ['Staples', 'Atta (wheat flour), rice, pulses, besan and similar basic foods: high volume, low margin'],
      ['TSP / Nutrela', 'Textured soya protein (soya chunks, granules) sold under the owned Nutrela brand'],
      ['HPC', 'Home & personal care: toothpaste (Dant Kanti), hair oil and shampoo (Kesh Kanti), soaps, skin care, dishwash, detergents'],
      ['Slump sale', 'Purchase of a business as a going concern for a lump sum, without valuing each asset separately; all three purchases from Patanjali Ayurved used it'],
      ['Licence fee / royalty', 'Payments to Patanjali Ayurved for using its brand and intellectual property (₹123 cr in FY26)'],
      ['Insolvency / CIRP / resolution plan', 'Ruchi Soya went through the Insolvency and Bankruptcy Code process (2017-19); the Patanjali consortium\'s plan took it over and extinguished old claims'],
      ['FPO / OFS', 'Follow-on public offer (new shares sold to the public, Apr-2022); offer for sale (existing shares sold by the promoter, Jul-2023)'],
      ['Bonus issue (2:1)', 'Two free shares for each one held (Sep-2025); prices and EPS before it are divided by 3 to compare like with like'],
      ['Non-disposal undertaking (NDU)', 'A promise by a shareholder not to sell or pledge shares, usually given to a lender; counted as an encumbrance (38.1% of promoter shares)'],
      ['Minimum public shareholding (MPS)', 'Listed companies must have at least 25% of shares held by the public; Patanjali met it in Jul-2023 and the public now holds 31.75%'],
      ['EPS before one-offs', 'EPS without exceptional items and without tax credits for earlier years; FY26 ₹10.68 vs ₹16.68 reported'],
      ['Segment result / segment EBITDA', 'Segment profit before finance cost, unallocated items, exceptional items and tax (after depreciation); segment EBITDA adds back segment depreciation'],
      ['Forward P/E / sector factor', `Price ÷ next full year's EPS; the sector factor is how far the FMCG set's P/E sits from its five-year median at the as-of date (${X.pc2(SET_FACTOR)})`],
      ['Sep-28E EPS', 'Half of FY28E and half of FY29E: the earnings a buyer looks at in September 2027, the end of our 12-month horizon'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': '+3%: first year under Patanjali (board from Dec-2019).',
  'pat@FY20': '₹7,672 cr includes a ₹7,443 cr write-back of debt under the resolution plan; before it ~₹229 cr.',
  'sales@FY21': '+24%: edible-oil prices rose; first full year under Patanjali.',
  'pat@FY21': 'Includes a ~₹167 cr deferred-tax credit (tax rate −32%).',
  'sales@FY22': '+48%: edible-oil price spike (Ukraine war); biscuits added from May-2021.',
  'sales@FY23': '+30%: foods retail business from 1-Jul-2022 (FMCG ₹1,683 cr → ₹6,218 cr).',
  'eps@FY23': 'FPO (Apr-2022) raised the share count by 22%.',
  'ebitdaMargin@FY23': 'Edible-oil margin collapsed (0.9%) as prices fell.',
  'pat@FY24': '−14%: edible-oil segment loss (prices crashed); food portfolio peaked (EBITDA ₹937 cr).',
  'sales@FY25': '+6%: HPC from 1-Nov-2024 (₹1,149 cr in five months); restated for scheme reclassification.',
  'ebitdaMargin@FY25': '+1.7pp: the Sep-2024 duty hike lifted the value of oil in stock (edible-oil margin 4.6%).',
  'sales@FY26': '+19%: edible oils +18% (price), FMCG +20% (HPC full year).',
  'ebitdaMargin@FY26': '−1.4pp: edible oils 2.6%, food EBITDA ₹459 cr (₹808 cr in FY25).',
  'otherIncome@FY26': 'Screener line nets ₹199 cr of exceptional items (impairment ₹169 cr, labour codes ₹30 cr) against ₹178 cr of other income.',
  'pat@FY26': '+40% reported, flattered by a ₹788 cr tax credit for earlier years; before one-offs ₹1,162 cr (−11%).',
  'eps@FY26': '₹16.68 reported; ₹10.68 before one-offs. Dividend ₹5.00.',
  'capex@FY26': 'Includes the ₹600 cr capital advance to Patanjali Ayurved for the YEIDA biscuit plant.',
  'pat@Q2FY26': 'Tax −2%: earlier-year tax credit begins.',
  'pat@Q3FY26': 'Tax credit; ₹30 cr exceptional (labour codes).',
  'otherIncome@Q4FY26': 'Includes −₹169 cr of exceptional items (impairment of wind mills and closed plants).',
  'pat@Q4FY26': 'Includes a ₹330 cr tax credit for earlier years.',
  'sales@Q1FY27': '+29%: edible oils +27% (mustard and soya price inflation), FMCG +35% on a weak base.',
  'pat@Q1FY27': '+86%: edible-oil margin 5.2% vs 1.2%; FMCG margin 6.5%; no tax credit.',
  'sales@FY27E': `GAM segment build: edible oils +${AS.segments[0].growth[0]}%, FMCG +${n1(AS.segments[1].growth[0])}% (food +${FB[0].growth[0]}%, biscuits +${FB[1].growth[0]}%, HPC +${FB[4].growth[0]}%).`,
  'ebitdaMargin@FY27E': `Edible oils ${AS.segments[0].marginPct[0]}%, FMCG ${n1(AS.segments[1].marginPct[0])}% (foods ${FB[0].margin[0]}%), unallocated ₹${AS.unallocated[0]} cr.`,
  'otherIncome@FY27E': `₹${AS.otherIncome[0]} cr of recurring items (deposit interest, lease rent); no refund interest, fund or FX gains, no exceptional items.`,
  'eps@FY27E': `₹${n1(F.eps[0])}: +${n1((F.eps[0] / epsBase[2026] - 1) * 100)}% on FY26 EPS before one-offs.`,
  'eps@FY29E': `EPS ₹${n1(F.eps[2])}; ~${n1(X.epsCagrFwd)}% a year FY26-29E.`,
};

module.exports = { glossary, statementNotes };
