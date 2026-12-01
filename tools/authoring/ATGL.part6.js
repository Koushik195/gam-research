// Adani Total Gas report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./ATGL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, MULT, SENS, FM, postMed, rating, buyBelow, sellAbove, epsSep, at, bld, fwdNow, mv } = X;
const perTurn = Math.round(epsSep.base * 10) / 10, perRupee = Math.round(bld[1].vol / 10);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating} on the house rule, but the target rests on the 2021-23 valuation`,
  blocks: [
    { callout: '**What you are buying:** licences to distribute gas in 34 areas (plus 19 through a JV with Indian Oil) covering ~14% of India\'s population, volumes growing 12-14% a year, a small net debt and two large promoters. You are also buying a unit margin that the Government sets through gas allocation, and that has fallen from ₹12.8 to ₹8.9 per scm in two years.' },
    { callout: `**What you are paying:** ${n1(fwdNow)}x FY28E EPS and ~${n1(price / epsSep.base)}x Sep-28E, for EPS that has not grown since FY24 and a 14% ROE. The house rule (own forward P/E median since Apr-2021 of ${n1(FM.median)}x, moved by the gas peers' change) gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}), so the rule-based rating is ${rating}. We are explicit that this rests on history that includes the 2021-23 bubble: on the post-Hindenburg window (${n1(postMed)}x) the same method gives ₹${n0(at(SENS.post))}; at peers' 15x, ₹${n0(at(15))}; the DCF ₹${n0(mv('dcf').value)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EBITDA per scm back above ₹11 (FY25 level)', 'Medium', 'Spot LNG prices; restoration of the CGD gas pool; term contracts replacing spot'],
      ['APM allocation for CNG raised or cuts stopped', 'Low-Medium', 'Monthly allocation notices from GAIL/MoPNG'],
      ['IOAGPL turning into a meaningful profit contributor', 'Medium', 'JV share of profit (₹22 cr FY26)'],
      ['Broker coverage and better disclosure (investor deck, per-scm margins)', 'Medium', 'Company presentations; analyst initiations'],
      ['TotalEnergies resumes funding / increases involvement', 'Low-Medium', 'TotalEnergies statements after the Aug-2026 US settlement'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Valuation de-rates to the post-2023 range or towards peers', 'High', `Each 10 turns of P/E ≈ ₹${n0(perTurn * 10)} a share; at ${SENS.post}x the value is ₹${n0(at(SENS.post))}`],
      ['Further APM cuts with no pool gas', 'Medium-High', `Each ₹1/scm of EBITDA ≈ ₹${n0(perRupee)} cr of FY28E EBITDA (~${Math.round(perRupee / F.ebitda[1] * 100)}%)`],
      ['EVs take CNG three-wheeler and taxi volumes faster', 'Medium', 'CNG is 69% of volume; e-3W sales already exceed CNG 3W sales 2.5x'],
      ['Industrial PNG switches back to alternative fuels when gas is dear', 'Medium', '~21% of volume'],
      ['IOAGPL needs more support (guarantees, equity)', 'Medium', '₹689 cr CCD backstop already; JV raised ₹3,100 cr of debt'],
      ['Promoter-group events (new allegations, TotalEnergies selling)', 'Low-Medium', 'Free float ~25%: any supply of stock would weigh heavily on the price'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On the rule, BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.** Our own reading is far more cautious: the rule capitalises EPS at a multiple only this stock has ever traded on, and only in a period most investors would not repeat.`,
      `**Biggest swing factors:** the multiple (each 1x ≈ ₹${n1(perTurn)} a share) and EBITDA per scm (each ₹1 ≈ ₹${n0(perRupee)} cr of FY28E EBITDA, ~₹${n1(perRupee * 0.743 / X.shares)} of EPS).`,
      '**What would change our view of the target:** a sustained recovery in EBITDA per scm to ₹11+, or evidence that the market will not pay more than its post-2023 range (in which case the sensitivity rows are the better guide).',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Volume growth FY26', v: '+14%', d: 'CNG +18%; Q1FY27 +13%' },
      { k: 'EBITDA per scm Q1FY27', v: '₹8.9', d: '₹12.8 in FY24' },
      { k: 'EPS FY24 → FY26', v: '₹6.07 → ₹5.96', d: 'flat for three years' },
      { k: 'P/E FY28E', v: `${n1(fwdNow)}x`, d: `own median since 2021: ${n1(FM.median)}x; since 2023: ${n1(postMed)}x` },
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
      ['NWG / HPHT gas', 'New-well gas (12% of the crude basket) and high-pressure, high-temperature field gas: dearer domestic gas that replaces APM.'],
      ['RLNG / spot', 'Re-gasified imported LNG, bought under term contracts (often Brent-linked) or cargo by cargo (spot).'],
      ['Gas pool', 'A Government mechanism (Mar-2026) pooling several gas sources at one price for priority CGD users during the West Asia crisis.'],
      ['MMSCM / scm / MMBtu', 'Million standard cubic metres; standard cubic metre; million British thermal units (a price unit for gas).'],
      ['EBITDA per scm', 'EBITDA divided by gas volume: the unit margin of a gas distributor.'],
      ['Inch-km', 'Pipeline length × diameter in inches: a measure of steel pipeline capacity.'],
      ['IOAGPL / CCD', 'Indian Oil-Adani Gas, ATGL\'s 50:50 JV; compulsorily convertible debentures, which it issued and ATGL backs.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['DCF / Ke', 'Discounted cash flow valuation; Ke is the cost of equity used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': '42%: gas prices collapsed in 2020; selling prices did not.',
  'sales@FY22': '+79%: volumes recovered after Covid and gas prices rose.',
  'ebitdaMargin@FY22': '25%: gas costs rose sharply.',
  'sales@FY23': '+44%: higher gas prices passed on; PNG volume fell (336 → 293 MMSCM).',
  'ebitda@FY24': '+27%: volume +15%; EBITDA per scm peaked at ₹12.8.',
  'ebitda@FY25': '+3%: APM cuts from Oct-2024; EBITDA per scm ₹11.4.',
  'pat@FY25': 'Flat at ₹654 cr: depreciation +29%.',
  'ebitda@FY26': '+5%: volume +14%, EBITDA per scm ₹10.5.',
  'otherIncome@FY26': '₹60 cr: ₹38 cr interest and other, ₹22 cr JV share.',
  'interest@FY26': '₹129 cr: borrowings up to ₹2,168 cr.',
  'ebitda@Q3FY25': '₹265 cr: first quarter after the Oct/Nov-2024 APM cuts.',
  'ebitda@Q1FY27': '₹270 cr (−8%): gas cost +39%, pool gas withdrawn, ~15% spot.',
  'pat@Q1FY27': '₹142 cr (−14%).',
  'sales@FY27E': 'GAM: volume +13%, realisation +10% (gas prices passed on).',
  'ebitdaMargin@FY27E': 'GAM: ₹9.4 per scm.',
  'pat@FY28E': 'GAM: +25% as EBITDA per scm recovers to ₹10.3.',
};

module.exports = { risks, glossary, statementNotes };
