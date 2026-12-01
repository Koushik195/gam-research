// Mahanagar Gas report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./MGL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, price, MULT, FM, rating, buyBelow, sellAbove, epsSep, at, bld, fwdNow, sepNow, mv, stMed, cashPs } = X;
const perTurn = Math.round(epsSep.base * 10) / 10, perRupee = Math.round(bld[1].vol / 10);
const epsPerRupee = perRupee * (1 - AS.taxRate[1] / 100) / X.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating}: a fairly priced utility; the upside needs margins back at ₹9`,
  blocks: [
    { callout: `**What you are buying:** the gas licence for Mumbai, Thane and Raigad (plus three smaller GAs) with 1.31 mn CNG vehicles, 3.24 mn homes connected, volume growth of 7-9% a year, no debt, ~₹${Math.round(cashPs)} a share of liquid funds and a ₹30 dividend. You are also buying a unit margin that the Government sets through gas allocation and that has fallen from ₹13.5 to ₹7.9 per scm in two years.` },
    { callout: `**What you are paying:** ${n1(fwdNow)}x FY28E and ${n1(sepNow)}x Sep-28E EPS on our numbers. The house rule (own forward P/E median since Apr-2021 of ${n1(FM.median)}x, moved by the gas peers' ${X.pc(X.peMove)}) gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating} on our rule. The street's median target is ₹${n0(stMed)}, higher because its earnings are higher: FY27E margins of ₹8.0-8.3 per scm against our ₹${AS.build.ebitdaPerScm[0]}, faster volume growth, and FY28E EPS of ₹103-120 against our ₹{{F.eps.1|n1}}. The DCF (₹${n0(mv('dcf').value)}) says the long-run cash flows are worth more if margins hold at ~₹8.6.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EBITDA per scm back above ₹9 for two quarters', 'Medium', 'LNG prices after the West Asia crisis; Henry Hub cargoes released from force majeure; pool gas reinstated'],
      ['I&C supply restored to 100%', 'Medium', 'Government curtailment orders; I&C volume back above 0.72 mmscmd'],
      ['Home connections converting to active users', 'Medium-High', 'Active D-PNG users vs 3.24 mn connected; domestic PNG growth 7-8%'],
      ['APM allocation for CNG stabilised', 'Low-Medium', 'Quarterly APM share (~30% of supply in Q1FY27)'],
      ['A higher payout or buyback instead of diversification', 'Low', 'Dividend policy; capital allocation to batteries/e-3Ws'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Further APM cuts with no pool gas; LNG stays dear', 'Medium-High', `Each ₹1/scm ≈ ₹${n0(perRupee)} cr of FY28E EBITDA (~${Math.round(perRupee / F.ebitda[1] * 100)}%), ~₹${n1(epsPerRupee)} of EPS`],
      ['Brent falls while LNG stays expensive (I&C margin squeeze, as in Q4FY26)', 'Medium', 'Q4FY26 EBITDA per scm was ₹6.2'],
      ['EV adoption in taxis, three-wheelers and BEST buses speeds up', 'Medium', 'CNG is ~73% of volume; buses alone 4-5% of CNG'],
      ['Capex overruns or low-return diversification', 'Medium', 'FY27 capex ₹1,500-1,800 cr; IBC on hold; 3EV loss-making'],
      ['The market pays less for city gas (peers de-rate further)', 'Medium', `Each 1x of P/E ≈ ₹${n1(perTurn)} a share; at ${MULT.bear}x the value is ₹${n0(at(MULT.bear))}`],
      ['GAIL as promoter and supplier: policy before shareholders', 'Low-Medium', 'Affordable-gas and PNG-drive goals can cap pricing'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On the rule, BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.** The stock fell from ₹1,947 (Sep-2024) to ₹940 (Mar-2026) and trades at ₹${n0(price)}; most of the margin damage is already in the price.`,
      `**Biggest swing factor:** EBITDA per scm. Each ₹1 is ~₹${n1(epsPerRupee)} of FY28E EPS, or ~₹${n0(epsPerRupee * MULT.base)} a share at ${MULT.base}x; at ₹9 in FY28E (vs our ₹${AS.build.ebitdaPerScm[1]}) the target would rise by ~₹${n0(epsPerRupee * (9 - AS.build.ebitdaPerScm[1]) * MULT.base / 2)} (Sep-28E basis).`,
      '**What would change our view:** two quarters of EBITDA per scm above ₹9 with I&C supply restored (upgrade), or a further APM cut that takes FY28E below ₹7.5 (downgrade).',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Volume growth Q1FY27', v: '+7.0%', d: 'CNG +9.7%; homes +9.1%; I&C −7.2%' },
      { k: 'EBITDA per scm Q1FY27', v: '₹7.9', d: '₹13.5 in FY24; ₹6.2 in Q4FY26' },
      { k: 'EPS FY24 → FY26', v: '₹130 → ₹85', d: `FY29E ₹${n1(F.eps[2])}` },
      { k: 'P/E Sep-28E', v: `${n1(sepNow)}x`, d: `own median since 2021 ${n1(FM.median)}x; target ${MULT.base}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CGD / GA', 'City gas distribution: piping and selling gas within a geographical area (GA) licensed by the regulator, PNGRB.'],
      ['CNG / PNG / D-PNG / I&C', 'Compressed natural gas for vehicles; piped natural gas; domestic (home) PNG; industrial and commercial customers.'],
      ['APM gas', 'Gas from old ONGC/OIL fields sold at a Government-set price (10% of the Indian crude basket, capped) and allocated first to homes and CNG.'],
      ['NWG / HPHT gas', 'New-well gas and high-pressure, high-temperature field gas: dearer domestic gas that replaces APM.'],
      ['RLNG / Henry Hub / spot', 'Re-gasified imported LNG, bought under term contracts linked to US Henry Hub or Brent prices, or cargo by cargo (spot).'],
      ['Pool gas', 'A Government mechanism (Mar-Jul 2026) pooling several gas sources at one price for priority CGD users during the West Asia crisis.'],
      ['mmscmd / MMSCM / scm', 'Million standard cubic metres a day; million standard cubic metres; standard cubic metre.'],
      ['EBITDA per scm', 'EBITDA divided by gas volume: the unit margin of a gas distributor.'],
      ['OMC trade margin', 'The margin MGL pays oil marketing companies for selling CNG at their fuel stations; a dispute over FY20-23 rates produced provisions and a reversal in Q1FY26.'],
      ['UEPL', 'Unison Enviro, bought in Feb-2023 and merged into MGL in 2025; its three GAs are Ratnagiri, Latur-Dharashiv and Chitradurga-Davanagere.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['DCF / Ke', 'Discounted cash flow valuation; Ke is the cost of equity used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−28%: Covid lockdowns cut CNG volumes.',
  'ebitdaMargin@FY21': '43%: gas costs collapsed in 2020; selling prices did not.',
  'sales@FY22': '+65%: volumes recovered (3.00 mmscmd) and gas prices rose.',
  'sales@FY23': '+77%: gas prices passed on (LNG spike of 2022); UEPL bought Feb-2023.',
  'ebitdaMargin@FY23': '19%: gas costs rose faster than prices.',
  'ebitda@FY24': '+56%: gas costs fell back; EBITDA per scm peaked at ₹13.5.',
  'pat@FY24': 'Record ₹1,285 cr; EPS ₹130.',
  'ebitda@FY25': '−15%: APM cuts for CNG from Oct-2024; ₹10.2 per scm.',
  'ebitda@FY26': '−8%: ₹8.6 per scm incl. the Q1 OMC reversal (~₹8.0 without); West Asia crisis in March.',
  'otherIncome@FY26': '₹120 cr: fund gains ₹70 cr, interest ₹12 cr, other ₹37 cr.',
  'ebitda@Q1FY26': '₹500 cr incl. a one-off OMC trade-margin reversal (~₹111 cr).',
  'ebitda@Q4FY26': '₹258 cr: spot LNG and pool gas in March; ₹6.2 per scm.',
  'ebitda@Q1FY27': '₹342 cr: CNG +₹5/kg, I&C prices up with Brent; ₹7.9 per scm.',
  'pat@Q1FY27': '₹193 cr (−40% y/y, +48% q/q).',
  'sales@FY27E': 'GAM: volume +7.5%, realisation +9%.',
  'ebitdaMargin@FY27E': 'GAM: ₹7.6 per scm.',
  'pat@FY28E': 'GAM: EBITDA per scm recovers to ₹8.4.',
};

module.exports = { risks, glossary, statementNotes };
