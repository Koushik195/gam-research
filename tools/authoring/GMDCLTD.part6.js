// GMDC report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./GMDCLTD.ctx');
const { C, F, AS, n0, n1, pc, price, MULT, OWN, POST, rating, buyBelow, sellAbove, evNowFy28, evNowFy27, peNowFy28, impliedMult, tre0, shares, NUV, evAt } = X;
const { ruleText } = require('../../src/ratings');
const BL = AS.build;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good year ahead, a full price already; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** Gujarat\'s state lignite miner: ~8-9 MT a year sold for cash to nearby factories, ~₹2,800 cr of net cash, a power plant that has just restarted, coal blocks in Odisha that should start in FY28, and a rare-earth deposit with a pilot plan. FY27 profit will be the second-best ever because imported coal is dear.' },
    { callout: `**What you are paying:** ${n1(evNowFy27)}x FY27E and ${n1(evNowFy28)}x FY28E EV/EBITDA and ${n1(peNowFy28)}x FY28E EPS, on forecasts that already include a 34% price rise. NMDC and Coal India trade at 5-6x. The difference is the rare-earth story, which has no capex figure, no start date and no earnings in anyone's numbers before FY30. Our ${MULT.base}x is itself generous for a business earning ~9-11% on equity.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Lignite prices hold at September 2026 levels through FY28', 'Low to medium', 'Fortnightly price notices; landed Indonesian coal at Kandla. Each ₹100 a tonne is ~₹90-100 cr of EBITDA'],
      ['Costs stop following prices', 'Medium', 'Q2FY27 EBITDA per tonne (Q1: ₹793); diesel; overburden contract resets'],
      ['Volume reaches the 9.7 MT target and 11 MT+ by FY29', 'Medium', 'Quarterly despatch; Lakhpat and Valia start dates; land acquisition'],
      ['Rare earths become a project', 'Low by Sep-2027', 'Mining lease, feasibility study, capex budget, a partner with separation experience'],
      ['Baitarani West starts on time with disclosed economics', 'Medium', 'First coal in Q4FY27; sale price and contractor terms'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Imported coal falls back, as after FY23', 'Medium to high over two years', `Our bear case: prices towards ₹3,000 a tonne, EPS ₹${X.SC.bear.eps.map(n1).join(' / ₹')}`],
      ['The story premium fades (no rare-earth milestones)', 'Medium', `At Nuvama's 6x our numbers give ₹${n0(evAt(6))}; the stock traded at ₹265-410 between March and June 2025`],
      ['Capex overruns or land delays', 'High (PSU record)', 'Old mines deplete before new ones start: volume falls below 8 MT'],
      ['State decisions on cash', 'Medium', '₹1,599 cr sits with a state finance company; tariffs, CSR and new ventures are set with the owner'],
      ['Stake sale by the Government of Gujarat', 'Low to medium', 'Supply of stock in a retail-held name (the state is at 74%)'],
      ['Our own error on FY27', 'Medium', 'If more than 40% of price rises reach EBITDA, FY27E is too low: the bull case (₹' + n0(X.SC.bull.tp) + ') covers this'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating rule:** ${ruleText}. Target {{dcf.tp|inr}} vs ₹${n1(price)}: {{dcf.upside|chg}}, so ${rating}.`,
      `**We would turn to HOLD below about ₹${n0(sellAbove)}** and to BUY below about ₹${n0(buyBelow)}, on unchanged estimates.`,
      '**We would raise estimates** if Q2FY27 shows EBITDA per tonne above ~₹1,100 with prices holding, or if Baitarani West discloses better economics than we assume.',
      '**We would not chase** rare-earth headlines without a capex number and a date. The bull case (₹' + n0(X.SC.bull.tp) + ') already assumes the market keeps paying for the story and that prices hold.',
      '**For holders:** FY27 results will look strong (EBITDA about double). We would use that strength; the comparison turns hard from FY28.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Lignite price, Mar to Sep 2026', v: '+50-60%', d: 'CARE; follows imported coal' },
      { k: 'EBITDA FY26 → FY27E', v: `₹443 → ₹${n0(F.ebitda[0])} cr`, d: 'FY23 peak ₹1,337 cr' },
      { k: 'Planned capex', v: '₹8,750 cr+', d: `net cash ₹${n0(tre0)} cr` },
      { k: 'Price pays', v: `${n1(impliedMult)}x`, d: `Sep-28E EV/EBITDA; our multiple ${MULT.base}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Lignite', 'Brown coal: low heat value and high moisture, so it is burned near the mine in boilers, kilns and power plants.'],
      ['MT / MTPA', 'Million tonnes / million tonnes a year. One lakh tonnes = 0.1 MT.'],
      ['Overburden', 'The soil and rock above the lignite seam that must be removed first; GMDC pays contractors to do it.'],
      ['Realisation', 'Revenue per tonne sold. Here lignite revenue net of the GST cess, divided by tonnes (including tonnes sent to GMDC\'s own power plant).'],
      ['GST compensation cess', 'A ₹400-a-tonne levy on coal and lignite, collected from customers and paid to the Government until 21-Sep-2025.'],
      ['Input tax credit (ITC)', 'GST paid on purchases that can be set against GST collected on sales. GMDC could not use all of it until the lignite GST rate rose to 18%.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation, and before other income (Screener\'s operating profit).'],
      ['EV/EBITDA', 'Enterprise value (market value less net cash, or plus net debt) divided by EBITDA.'],
      ['Sep-28E', 'The twelve months to September 2028: half of FY28E plus half of FY29E. A 12-month target looks at these earnings.'],
      ['Trough year', 'A year whose EBITDA (or EPS) was a loss or below half the best of the previous three; left out of the multiple history because the multiple balloons when earnings collapse.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Regime break', 'A lasting change in how the market values a stock (here the rare-earth re-rating from September 2025).'],
      ['GSFS', 'Gujarat State Financial Services, a state-owned finance company where Gujarat\'s public enterprises deposit surplus cash.'],
      ['Mine-closure escrow', 'Money a miner must set aside in a restricted bank account to restore the land when a mine closes.'],
      ['PLF / PPA', 'Plant load factor: electricity generated as a share of the maximum possible. Power purchase agreement: the contract that fixes the tariff.'],
      ['Rare earths / REO', 'Seventeen metals used in magnets, motors and electronics; REO is rare-earth oxide, the unit in which resources are stated.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the required annual return used to discount future cash (here the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY21': 'Loss: includes a ₹419 cr exceptional charge after tax (Screener).',
  'ebitda@FY21': 'Slightly negative: pandemic volumes and prices.',
  'sales@FY22': '+106%: volumes and prices recovered.',
  'ebitda@FY23': '₹1,337 cr, the peak: imported coal spiked; revenue per tonne of lignite ₹4,603.',
  'sales@FY24': '−30%: volume 6.4 MT (7.6 MT) and lower prices.',
  'ebitda@FY24': '−54%: a trough year (below half of FY23).',
  'cfo@FY24': 'Only ₹110 cr (Screener cash-flow basis).',
  'ebitda@FY26': '₹443 cr: price −9%, mine-closure charges ₹145 cr, power loss ₹80 cr.',
  'otherIncome@FY26': 'Includes the ₹523 cr GST input-credit gain; ₹424 cr before it.',
  'pat@FY26': '₹957 cr reported; ₹583 cr before the one-off (EPS ₹18.3).',
  'capex@FY26': '₹1,034 cr: power-plant revamp, land, new mines.',
  'otherIncome@Q2FY26': 'Includes ₹474 cr of the exceptional GST gain (Screener).',
  'sales@Q1FY27': '+24% reported; +39% net of the cess in the base quarter.',
  'ebitda@Q1FY27': '₹191 cr: volume +22%, but overburden cost +50%.',
  'sales@FY27E': `GAM: lignite ${BL.ligniteMt[0]} MT at ₹${n0(BL.ligniteReal[0])} a tonne (+34%); power ₹${BL.powerRev[0]} cr.`,
  'ebitda@FY27E': `GAM: mining EBITDA ₹${n0(BL.miningEbitdaPerT[0])} a tonne; about 40% of later price rises kept.`,
  'pat@FY27E': 'Below reported FY26 (one-off gain); +39% on profit before it.',
  'sales@FY28E': 'GAM: lignite price −10%, volume 10.2 MT; first Odisha coal.',
  'capex@FY28E': `GAM: ₹${n0(AS.capex[1])} cr (plan: over ₹8,750 cr in four years).`,
  'otherIncome@FY29E': 'GAM: falls as cash is spent on capex.',
};

module.exports = { risks, glossary, statementNotes };
