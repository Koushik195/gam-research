// Indraprastha Gas report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./IGL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, price, MULT, SENS, FM, rating, buyBelow, sellAbove, epsSep, at, bld, fwdNow, sepNow, mv, stMed, cashPs, shares } = X;
const P5 = require('./IGL.part5');
const perTurn = epsSep.base, perRupee = bld[1].vol / 10, epsPerRupee = perRupee * (1 - AS.taxRate[1] / 100) / shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating}. Cheap on its own history, but the margin and Delhi's EV policy must cooperate`,
  blocks: [
    { callout: `**What you are buying:** one of India's largest city gas distributors (9.7 mmscmd), with a dense Delhi-NCR network, two state-owned promoters, no debt, ~₹${n0(cashPs)} a share of cash and half of a fast-growing Pune distributor (MNGL). You are also buying a unit margin set by Government gas allocation and LNG prices (₹7.7/scm in FY24, ₹3.3 in Q1FY27) and a home market whose transport policy now favours EVs.` },
    { callout: `**What you are paying:** ₹${n0(price)}, ${n1(fwdNow)}x our FY28E EPS and ${n1(sepNow)}x Sep-28E: well below the stock's own forward median since 2021 (${n1(FM.median)}x) and close to the street's 11-14x. The house rule (that median, moved by the gas peers' ${X.pc(X.peMove)}) gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating} on our rule. On the last 12 months' median the same method gives ₹${n0(at(SENS.r12))}; Motilal Oswal's method on our lower EPS ₹${n0(P5.streetStyle)}; the DCF ₹${n0(mv('dcf').value)}; the street median ₹${n1(stMed)}. Every reasonable yardstick is above today's price; how far above depends on whether the margin recovers.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EBITDA per scm back above ₹6 (FY25 level)', 'Medium', 'Q2FY27 results (due by mid-November 2026); LNG prices; further CNG/PNG price hikes'],
      ['APM cuts stop, or more HPHT/new-well gas won in auctions', 'Low-Medium', 'Allocation notices; HPHT bids management expected after September'],
      ['Higher payout or buyback instead of diversification capex', 'Low', 'Board decisions on the solar JV and BD capex'],
      ['MNGL keeps growing ~15-20% (Nashik pipeline)', 'Medium-High', 'Associates\' share of profit'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['LNG stays expensive and the gas pool lapses; further APM cuts', 'Medium-High', `Each ₹1/scm ≈ ₹${n0(perRupee)} cr of FY28E EBITDA (~${Math.round(perRupee / F.ebitda[1] * 100)}%), ~₹${n1(epsPerRupee)} of EPS`],
      ['EV mandates extend to taxis or private cars in Delhi-NCR', 'Low-Medium (to FY29), rising after', 'Cars and taxis are ~60-65% of CNG; Delhi ~56% of volume'],
      ['Pricing restraint (Government owners, Delhi\'s 5% stake)', 'Medium', 'Cost increases passed on late or partly, as in Q1FY27'],
      ['Diversification destroys value (solar, biogas, overseas CGD)', 'Medium', '₹500-600 cr a year of non-core capex at low returns'],
      ['DDA licence-fee claim on CNG station sites', 'Low-Medium', '₹331 cr (excl. interest), ~₹2.4 a share'],
      ['The multiple stays at today\'s level', 'Medium', `Each 1x of P/E ≈ ₹${n1(perTurn)} a share; at ${n1(sepNow)}x the value is today's price`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On the rule, BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.** Our own reading: the upside is real but rests on a re-rating to IGL's history; a holder needs EBITDA per scm to recover to ~₹6 by FY28 and Delhi's EV rules to stay away from cars.`,
      `**Biggest swing factors:** the multiple (each 1x ≈ ₹${n1(perTurn)} a share) and EBITDA per scm (each ₹1 ≈ ₹${n1(epsPerRupee)} of FY28E EPS, ~₹${n0(epsPerRupee * MULT.base)} of value at ${MULT.base}x).`,
      '**What would change our view:** Q2FY27 EBITDA per scm well below ₹4 with no further price action, or a Delhi or CAQM move against CNG taxis or cars. Either would push us towards the bear case.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Volume FY26', v: '9.39 mmscmd', d: '+4.5%; Q1FY27 +5.8%' },
      { k: 'EBITDA per scm', v: '₹3.3', d: 'Q1FY27; ₹7.7 in FY24' },
      { k: 'Cash per share', v: `₹${n0(cashPs)}`, d: 'no debt; ~21% of the share price' },
      { k: 'P/E Sep-28E', v: `${n1(sepNow)}x`, d: `own median since 2021: ${n1(FM.median)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CGD / GA', 'City gas distribution: piping and selling gas within a geographical area (GA) licensed by the regulator, PNGRB.'],
      ['CNG / PNG', 'Compressed natural gas for vehicles; piped natural gas for homes, shops and factories.'],
      ['APM gas', 'Gas from old ONGC/OIL fields sold at a Government-set price (10% of the Indian crude basket, capped) and allocated first to homes and CNG.'],
      ['NWG / HPHT gas', 'New-well gas (~12% of the crude basket) and high-pressure, high-temperature field gas: dearer domestic gas that replaces APM.'],
      ['RLNG / spot / gas pool', 'Re-gasified imported LNG, under term contracts or bought cargo by cargo (spot); the gas pool is the Government\'s Mar-2026 crisis mechanism supplying priority CGD users.'],
      ['MMSCM / mmscmd / scm', 'Million standard cubic metres; million standard cubic metres a day; standard cubic metre. 1 kg of CNG ≈ 1.3-1.4 scm.'],
      ['EBITDA per scm', 'EBITDA divided by gas volume: the unit margin of a gas distributor.'],
      ['DTC / DIMTS / CAQM', 'Delhi Transport Corporation and the Delhi Integrated Multi-Modal Transit System (bus operators); Commission for Air Quality Management in NCR.'],
      ['N1 / N2', 'Goods vehicles up to 3.5 tonnes / 3.5-12 tonnes (the CAQM order covers N2 up to 7.5 t).'],
      ['MNGL / CUGL', 'Maharashtra Natural Gas and Central U.P. Gas: IGL\'s 50% associates, equity-accounted (only IGL\'s share of their profit is in IGL\'s accounts).'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['DCF / Ke', 'Discounted cash flow valuation; Ke is the cost of equity used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−24%: Covid lockdowns cut CNG volumes.',
  'ebitdaMargin@FY21': '30%: gas costs fell more than selling prices.',
  'sales@FY23': '+83%: gas prices more than doubled and were passed on; volume +16%.',
  'ebitdaMargin@FY23': '14%: margin % falls when prices rise; EBITDA per scm ₹6.9.',
  'ebitda@FY24': 'Peak ₹2,388 cr: EBITDA per scm ₹7.7.',
  'ebitda@FY25': '−17%: APM cuts from Oct-2024; Q4 includes a ₹114 cr one-off gain.',
  'pat@FY25': '−13%: lower margins; other income up to ₹706 cr.',
  'ebitda@FY26': '−5%: EBITDA per scm ₹5.5; DTC volume lost; ₹28 cr labour-code provision.',
  'otherIncome@FY26': '₹661 cr: interest and fund gains ₹283 cr, associates ₹301 cr, other.',
  'ebitda@Q3FY25': '₹362 cr: first quarter after the APM cuts.',
  'ebitda@Q1FY27': '₹294 cr (−42%): gas cost ~₹43/scm in the West Asia crisis.',
  'pat@Q1FY27': '₹240 cr (−44%).',
  'sales@FY27E': 'GAM: volume +6.5%, realisation +13.5% (price hikes).',
  'ebitdaMargin@FY27E': 'GAM: ₹4.6 per scm.',
  'pat@FY28E': 'GAM: EBITDA per scm recovers to ₹5.8.',
};

module.exports = { risks, glossary, statementNotes };
