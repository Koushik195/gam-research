// AWL report, part 6: glossary and statement notes.
const X = require('./AWL.ctx2');
const { n0, n1, n2, F, AS, epsBase, SET_EV, VB, BUILD, epsCagrFwd, pc1, C, nd26 } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Edible oils / Food & FMCG / Industry essentials', 'AWL\'s three reported segments: cooking oils; packaged staples (atta, rice, pulses, besan, sugar, soya nuggets, sauces) and soaps; oleochemicals, specialty chemicals, castor products and de-oiled cakes'],
      ['Crude vs refined oil', 'India imports mostly crude palm, soyabean and sunflower oil and refines it locally; duties on refined oil are higher to protect domestic refiners'],
      ['Effective duty', 'Basic customs duty plus the agriculture cess and social welfare surcharge (e.g. 20% basic = 27.5% effective in Sep-2024)'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes sold: the way AWL guides, because a percentage margin moves with the oil price (₹4,400 a tonne = ₹4.4 a kilo)'],
      ['Operational EBITDA', 'The company\'s measure: reported EBITDA before other income, with gains and losses on commodity hedges moved into cost of materials. FY26: ₹2,343 cr vs ₹2,131 cr reported'],
      ['Hedge / commodity derivative', 'A futures or forward contract that gains when the price of oil in stock falls (and loses when it rises), to protect the margin between buying and selling'],
      ['Hedge misalignment', 'When the hedge and the physical stock do not move together, so losses on one are not offset by the other (H1FY24)'],
      ['Trade credits from banks (acceptances, UPAS)', 'A bank pays the overseas supplier at sight under a letter of credit and AWL repays the bank 90-120 days later with a charge: supplier credit in form, short-term bank debt in substance. ₹7,013 cr at Mar-26'],
      ['TReDS', 'An exchange where invoices owed to small suppliers are financed by banks; AWL pays the financier later'],
      ['Net debt (our basis)', 'Borrowings + leases + trade credits − cash, bank deposits (incl. earmarked and margin money), liquid funds and joint ventures at book: ₹3,997 cr at Mar-26'],
      ['Underlying volume growth (UVG)', 'Volume growth adjusted for one-off or discontinued business (e.g. the government rice order of FY25)'],
      ['Alternate channels', 'E-commerce, quick commerce and modern trade, as opposed to general trade (kirana shops)'],
      ['Tolling', 'Having another company\'s plant process your material for a fee; half of AWL\'s food output is made this way'],
      ['Offer for sale / block deal / inter-se transfer', 'Ways Adani sold: to the public through the exchange (Jan-2025), to institutions in large trades (Jul and Nov-2025), and directly to its co-promoter Wilmar (Nov-2025)'],
      ['Minimum public shareholding', 'Listed companies must have at least 25% of shares with the public; AWL\'s public holding is now 43%'],
      ['FOCC', 'Foreign-owned and controlled company: an Indian company controlled by a foreign shareholder (Wilmar, since Nov-2025)'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt) divided by EBITDA; the forward version uses the next full year\'s EBITDA'],
      ['Sector factor (same window)', `How far the FMCG set's multiples at the as-of date sit from their own medians over the same period as AWL's history (${pc1(SET_EV)} on EV/EBITDA since 1-Apr-2023)`],
      ['Sep-28E EBITDA', 'Half of FY28E and half of FY29E: the forward earnings a buyer looks at in September 2027, the end of our 12-month horizon'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '+25%: edible-oil prices rose through the year; volume +5%.',
  'sales@FY22': '+46%: oil prices up by more than a third; volume +7%; IPO in Feb-2022.',
  'eps@FY22': 'IPO added 15.7 cr shares (129.97 cr in all).',
  'sales@FY23': '+7%: food revenue +55% (Kohinoor added), edible-oil prices flat.',
  'ebitda@FY23': 'Operational basis ₹1,661 cr: Screener shows ₹962 cr with ~₹699 cr of hedge gains in other income.',
  'pat@FY23': '−28%: finance cost up to ₹775 cr as interest rates rose.',
  'sales@FY24': '−12%: edible-oil revenue per tonne fell 23%; volume +9%.',
  'ebitdaMargin@FY24': 'Falling prices and a hedge misalignment in H1 (a loss in Q2FY24).',
  'pat@FY24': '−75%: EBITDA ₹1,135 cr against ₹749 cr of finance cost and ₹364 cr of depreciation.',
  'sales@FY25': '+24%: prices up after the Sep-2024 duty hike; food volume +26% incl. a one-off government rice order.',
  'ebitdaMargin@FY25': '+1.7pp: stock gains from the duty hike (Q3FY25 EBITDA ₹792 cr); edible oils ₹5,888 a tonne.',
  'pat@FY25': 'Record ₹1,226 cr; EPS ₹9.43.',
  'sales@FY26': '+17%: edible oils +20% (volume +6%), food +3%, industry essentials +11%.',
  'ebitda@FY26': 'Operational ₹2,343 cr = reported ₹2,131 cr + ₹212.5 cr hedge gain; edible oils ₹4,423 a tonne.',
  'otherIncome@FY26': 'After moving the hedge gain to EBITDA: deposit and customer interest ~₹172 cr, other ~₹33 cr, less ₹25.8 cr exceptional (labour codes).',
  'pat@FY26': '−15%: no duty windfall; first dividend ₹1 a share.',
  'cfo@FY26': 'Includes ₹1,009 cr more trade credit from banks and a ₹576 cr fall in inventory.',
  'capex@FY26': 'Plus ₹415 cr for GD Foods (Tops), not in capex.',
  'sales@Q1FY26': '+21%: price-led; volume −5% (rice order in the base).',
  'ebitda@Q1FY26': 'Reported ₹366 cr + ₹153 cr hedge gain.',
  'ebitda@Q2FY26': 'Reported ₹688 cr − ₹129 cr hedge loss.',
  'ebitda@Q3FY26': 'Reported ₹553 cr + ₹84 cr hedge gain.',
  'otherIncome@Q3FY26': 'Includes −₹25.8 cr exceptional (labour codes).',
  'ebitda@Q4FY26': 'Reported ₹524 cr + ₹104 cr hedge gain; volume +14%.',
  'sales@Q1FY27': '+18%: edible-oil revenue per tonne +13% after the March 2026 price rise; volume +7%.',
  'ebitda@Q1FY27': '₹693 cr as reported on 30-Jul-2026 (Screener shows ₹725 cr); edible oils ₹5,030 a tonne.',
  'pat@Q1FY27': '+48%: all three segments near the top of their margin ranges.',
  'sales@FY27E': `GAM build: edible oils +${n1(BUILD.eo[0].growth)}% (volume +${VB.eo.volGrowth[0]}%, price +${VB.eo.priceGrowth[0]}%), food +${AS.segments[1].growth[0]}%, industry essentials +${n1(BUILD.ie[0].growth)}%.`,
  'ebitdaMargin@FY27E': `Edible oils ₹${n0(VB.eo.ebitdaPerT[0])} a tonne, food ${AS.segments[1].marginPct[0]}%, industry essentials ₹${n0(VB.ie.ebitdaPerT[0])} a tonne, unallocated ₹${AS.unallocated[0]} cr.`,
  'otherIncome@FY27E': `₹${AS.otherIncome[0]} cr: deposit interest ₹${AS.otherIncomeBuild.depositInterest[0]} cr, customer interest ₹${AS.otherIncomeBuild.customerInterest[0]} cr, fund gains ₹${AS.otherIncomeBuild.liquidFundGains[0]} cr, joint ventures ₹${AS.otherIncomeBuild.jvShare[0]} cr; no hedge gains or one-offs.`,
  'eps@FY27E': `₹${n1(F.eps[0])}: +${n1((F.eps[0] / epsBase[2026] - 1) * 100)}% on FY26 EPS before exceptional items; finance cost ₹${AS.interest[0]} cr.`,
  'sales@FY28E': `+${n1(F.salesGrowth[1])}%: edible-oil revenue per tonne ${VB.eo.priceGrowth[1]}% (full year of the Sep-2026 duty cut).`,
  'eps@FY29E': `EPS ₹${n1(F.eps[2])}; ~${n1(epsCagrFwd)}% a year FY26-29E.`,
};

module.exports = { glossary, statementNotes };
