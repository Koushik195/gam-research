// Zydus Wellness report, part 6: glossary and statement notes.
const X = require('./ZYDUSWELL.ctx3');
const { n1, F, AS, SET_FACTOR, epsBase, BL, AMORT, OIB, IB, epsCagrFwd, FY26, pc1, ccLfl27 } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['FMCG', 'Fast-moving consumer goods: everyday products bought often (foods, drinks, soaps, skin care)'],
      ['Core business', 'Our term for everything except Comfort Click: the Indian brands and the older export business (₹2,775 cr in FY26)'],
      ['Comfort Click', 'The UK online supplements company (WeightWorld, maxmedix, Animigo) bought on 29-Aug-2025 for ₹2,877 cr'],
      ['Summer (seasonal) brands', 'Glucon-D and Nycil, which sell mostly between March and June'],
      ['VMS', 'Vitamins, minerals and supplements'],
      ['D2C / marketplace', 'Selling from the company\'s own website direct to consumers, as against selling through a platform such as Amazon, which charges commission and fulfilment fees'],
      ['Like-for-like growth', 'Growth as if the acquired business had been owned in both periods'],
      ['MAT (moving annual total)', 'Sales over the latest twelve months, the way Nielsen and IQVIA report category sizes and shares; also, in tax, minimum alternate tax (MAT credit = tax paid earlier that can be set against future tax)'],
      ['Organised channels', 'Modern trade (supermarket chains) and e-commerce, including quick commerce (app delivery in 10-30 minutes)'],
      ['EBITDA', 'Operating profit before depreciation, amortisation, interest, tax and other income'],
      ['Gross margin', 'Net sales less the cost of materials and traded goods, as a share of net sales'],
      ['Brand amortisation / adjusted EPS', `Acquired brands with a finite life are written off over time (~₹${Math.round(AMORT)} cr a year here, over 15 years). The company\'s "adjusted EPS" adds this non-cash charge back`],
      ['EPS before exceptional items', 'Reported EPS excluding one-off gains and costs (deal costs, restructuring, brand sales); the basis of our valuation history and forecasts'],
      ['Goodwill', 'The part of an acquisition price not matched by identifiable assets; not amortised, tested yearly for impairment'],
      ['Deferred tax liability on brands', 'An accounting liability created when acquired brands are valued above their tax base; it reverses as the brands are amortised, without any cash payment'],
      ['Thin-capitalisation rule', 'A UK tax rule that limits how much interest a heavily indebted company can deduct; it adds ~1-1.5 points to the group tax rate'],
      ['Bridge loan', 'A short-term loan taken to complete an acquisition, later replaced by longer-term finance (here a three-year euro loan)'],
      ['EURIBOR', 'The benchmark interest rate for euro loans; the acquisition loan pays EURIBOR plus a margin'],
      ['Share sub-division (split)', 'One ₹10 share became five ₹2 shares on 18-Sep-2025; price and EPS fell to one-fifth, value unchanged'],
      ['Trough year (house rule)', 'A year whose EPS is a loss or below half the highest EPS of the previous three years; dropped from the forward-P/E median (none for Zydus Wellness)'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E EPS = half FY28E + half FY29E, the forward EPS one year from now'],
      ['Sector factor', `How far the eleven FMCG-set companies\' P/E at the 30-Sep-2026 close sits from their five-year medians (median ${pc1(SET_FACTOR)}), applied to Zydus Wellness\' own median`],
      ['EV / EBITDA', 'Enterprise value (market value plus net debt) ÷ EBITDA'],
      ['DCF / WACC', 'Discounted cash flow value; WACC is the blended return required by lenders and shareholders (11.3% here)'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY19': '+64%: two months of Heinz India (Complan, Glucon-D, Nycil), bought 30-Jan-2019 for ₹4,595 cr.',
  'sales@FY20': '+110%: first full year of Heinz India.',
  'ebitdaMargin@FY20': 'Heinz brands earn less than Sugar Free and Everyuth: margin 22% to 18%.',
  'otherIncome@FY21': 'Screener line includes −₹132 cr of exceptional items in the year the ₹1,500 cr of debentures were bought back.',
  'pat@FY22': 'Interest fell to ₹26 cr after the FY21 equity issue; tax was a small credit.',
  'ebitdaMargin@FY23': 'Milk, edible-oil and other input inflation; margin −2.3pp.',
  'ebitdaMargin@FY24': 'Lowest margin until then: 13.2%.',
  'sales@FY25': '+16%: four months of RiteBite Max Protein (from 2-Dec-2024) and a good Q1 summer.',
  'sales@FY26': '+46%: Comfort Click from 29-Aug-2025 (₹1,186 cr). Without it +2.4%; summer brands −18.8%.',
  'ebitdaMargin@FY26': 'Wet summer cut the high-margin summer brands; Comfort Click earns ~14.5%.',
  'dep@FY26': '₹117 cr of amortisation of acquired brands (₹6 cr in FY25); ~₹196 cr a year from FY27.',
  'otherIncome@FY26': 'Screener line includes −₹40.8 cr of exceptional items (deal, merger and labour-code costs); other income itself ₹6.4 cr.',
  'pat@FY26': '−43%: ₹98 cr of finance cost on the acquisition loan, brand amortisation and one-offs. Before exceptional items ₹238 cr.',
  'eps@FY26': `₹6.20 reported; ₹${n1(epsBase[2026])} before exceptional items; ₹11.17 on the company's adjusted basis (before brand amortisation). Dividend ₹1.20.`,
  'otherIncome@Q2FY26': 'Includes −₹34.2 cr of exceptional items (Comfort Click deal costs, RiteBite merger costs).',
  'pat@Q2FY26': 'Loss: one month of Comfort Click, deal costs, bridge-loan interest and a weak season.',
  'pat@Q3FY26': 'Loss in the weakest quarter: ₹37 cr of bridge-loan interest and ₹47 cr of brand amortisation.',
  'sales@Q4FY26': '+63%: Comfort Click in the base for the first full Q4; domestic +1.7% (summer brands −9.8%).',
  'sales@Q1FY27': '+67%: domestic +4.6% (summer brands −12%), international +24.8% like-for-like.',
  'opm@Q1FY27': '16.8% against 18.1%: Comfort Click\'s lower margin in the mix; like-for-like ~+0.4pp.',
  'pat@Q1FY27': '−7%: brand amortisation ₹49 cr (₹4.8 cr), finance cost ₹26 cr (₹2.5 cr), tax 26.6% (12%).',
  'sales@FY27E': `GAM build: core +${BL.growth.core[0]}%; Comfort Click for twelve months, +${n1(ccLfl27)}% like-for-like.`,
  'ebitdaMargin@FY27E': `Core ${BL.marginPct.core[0]}% (FY26 ~12%), Comfort Click ${BL.marginPct.comfortClick[0]}%.`,
  'otherIncome@FY27E': `Built: gross cash ₹${OIB.grossCash} cr at ${OIB.yieldPct}% + ₹${OIB.other} cr other; no treasury yield (net debt) and no exceptional items.`,
  'dep@FY27E': 'Full year of Comfort Click brand amortisation.',
  'eps@FY27E': `₹${n1(F.eps[0])}: +${Math.round((F.eps[0] / epsBase[2026] - 1) * 100)}% on FY26 EPS before exceptional items, at a ${AS.taxRate[0]}% tax rate (14.4% in FY26).`,
  'eps@FY28E': `₹${n1(F.eps[1])}; assumes a normal 2027 summer.`,
  'eps@FY29E': `EPS ₹${n1(F.eps[2])}; ~${Math.round(epsCagrFwd)}% a year FY26-29E from a depressed base.`,
};

module.exports = { glossary, statementNotes };
