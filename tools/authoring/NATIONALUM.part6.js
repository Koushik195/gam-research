// NALCO report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./NATIONALUM.ctx');
const { ruleText } = require('../../src/ratings');
const { F, BL, n0, n1, price, MULT, OWN, rating, buyBelow, sellAbove, medTp, ebitdaSep, shares, evNowFy28, peNowFy28, evAt, evMove } = X;
const perTurn = ebitdaSep / shares;
const lme100 = BL.metalKt[1] * 100 * (1 + BL.metalPremiumPct[1] / 100) * BL.usdInr[1] / 1e4; // ₹ cr of FY28E EBITDA per $100 LME
const alu10 = BL.aluminaKt[1] * 10 * BL.usdInr[1] / 1e4; // ₹ cr per $10 alumina

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good, cheap-to-run business priced for prices that may not last; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** one of the world\'s lowest-cost bauxite and alumina operations, a full 0.46 Mtpa smelter with captive power and coal, no debt, ~₹10,500 cr of cash, a ~36% payout, and a growth plan (1 Mtpa alumina now, 0.5 Mtpa metal by 2031) funded from its own cash. It will survive any downturn.' },
    { callout: `**What you are paying:** ${n1(evNowFy28)}x FY28E EV/EBITDA and ${n1(peNowFy28)}x FY28E EPS on profits made at a war-lifted LME and near-record margins (51% in Q1FY27), with flat metal volume until 2031. Since 2021 the market has paid a median ${n1(OWN.med)}x forward EV/EBITDA for NALCO, and non-ferrous peers trade ${Math.abs(evMove).toFixed(1)}% ${evMove < 0 ? 'below' : 'above'} their five-year medians. On the street's method and the house multiple the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The ~{{F.divYield.0|n1}}% FY27E dividend yield does not close the gap.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low-Medium', `The stock would have to fall ~${Math.round((1 - buyBelow / price) * 100)}% from ₹${n1(price)}`],
      ['LME holds above ~$3,300 into FY28 (slow Gulf restart, Chinese capacity cap)', 'Medium', `Each $100 ≈ ₹${n0(lme100)} cr of FY28E EBITDA (~${Math.round(lme100 / F.ebitda[1] * 100)}%)`],
      ['Alumina above $400 again (Guinea, Chinese or Russian curtailments)', 'Low-Medium', `Each $10 ≈ ₹${n0(alu10)} cr of FY28E EBITDA`],
      ['A smaller or cheaper smelter plan, or a special dividend', 'Low', 'Board approval of the DPR (Oct-Nov 2026)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['LME falls to ~$2,800 as Gulf smelters return and Chinese exports grow', 'Medium', `~₹${n0(3 * lme100)} cr of FY28E EBITDA; bear case {{scen.bear.tp|inr}}`],
      ['Alumina falls back to ~$300 in a surplus market', 'Medium', `~₹${n0(5 * alu10)} cr of FY28E EBITDA`],
      ['Input costs stay high (caustic, coke, fuel oil) and the pay revision is larger', 'Medium', 'Each ₹5,000 a tonne of metal cost ≈ ₹240 cr of EBITDA'],
      ['Smelter cost overrun or delay (₹24,000-30,000 cr; end-2030)', 'Medium', 'Cash pile spent with no earnings before FY31; JV debt guaranteed by NALCO'],
      ['Pottangi stays blocked; 5th stream ramps slowly', 'Medium', 'Alumina volume short of our 1.95-2.2 Mt in FY28-29E'],
      ['Rupee strengthens', 'Low-Medium', 'Each ₹1 ≈ ₹225 cr of revenue and EBITDA'],
    ], source: 'GAM Research; Q1FY27 call' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** on today's numbers, and would stop being sellers above ~₹${n0(sellAbove)} only if the LME settled well above $3,100 or the smelter cost came down.`,
      `**Why we are below the street (median ₹${n0(medTp)}):** our EBITDA is close to the street's middle (between MOSL and PL), but the street uses 5-6.5x; we use ${MULT.base}x, the stock's own median since 2021 trimmed by the peers' de-rating, the same multiple our Hindalco initiation applied to its India business. At 5x our target would be ₹${n0(evAt(5))}; at 6.5x ₹${n0(evAt(6.5))}.`,
      `**Biggest swing factors:** the multiple (each 1x ≈ ₹${n0(perTurn)} a share), the LME (each $100 ≈ ₹${n0(lme100)} cr of EBITDA) and the alumina price.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'EBITDA margin Q1FY27', v: '51%', d: 'LME ~$3,577; now ~$3,200' },
      { k: 'Alumina realisation', v: '$323-330/t', d: 'Q1FY27; $595 in FY25' },
      { k: 'Metal volume growth to FY30', v: '0%', d: 'new smelter by end-2030' },
      { k: 'EV/EBITDA FY28E', v: `${n1(evNowFy28)}x`, d: `own forward median since 2021 ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Bauxite / alumina / aluminium', 'Bauxite is the ore; refining it with caustic soda gives alumina (aluminium oxide, ~3.2 t of NALCO bauxite per tonne); smelting ~1.9-2 t of alumina with a lot of electricity gives 1 t of aluminium metal.'],
      ['LME', 'London Metal Exchange: the world benchmark price for aluminium. NALCO prices its metal off it.'],
      ['Premium', 'The amount above LME that buyers pay for delivered metal; NALCO discovers it in its export tenders and adds it to domestic prices.'],
      ['FOB / realisation', 'Free on board: the price at the loading port, before freight. Realisation is revenue ÷ tonnes sold.'],
      ['Stream (refinery)', 'A production line in an alumina refinery; the 5th stream is a new 1 Mtpa line at Damanjodi.'],
      ['CPP / linkage / e-auction coal', 'Captive power plant; coal bought from Coal India under a fuel supply agreement (linkage) or in auctions (dearer). Utkal D and E are NALCO\'s own coal blocks.'],
      ['Cost of production (CoP)', 'Management\'s full cost per tonne (includes depreciation); we deduct depreciation to get a cash cost.'],
      ['DPR / MDO / EC', 'Detailed project report; mine developer and operator (a contractor that develops and runs a mine); environmental clearance.'],
      ['EV/EBITDA', 'Enterprise value (market value less net cash) ÷ EBITDA (profit before interest, tax, depreciation and other income).'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own median multiple over the same window on the valuation date.'],
      ['OFS / DIPAM', 'Offer for sale (how the Government sells shares); the Department of Investment and Public Asset Management, which sets PSU dividend rules.'],
      ['DCF', 'Discounted cash flow valuation: future free cash flow discounted at the required return (here the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitda@FY20': '₹487 cr: weak metal and alumina prices; margin 6%.',
  'sales@FY22': '+58%: LME $2,769 (+54%); metal realisation ₹2,20,405/t.',
  'ebitda@FY22': '₹4,516 cr: the 2021-22 metals boom.',
  'ebitda@FY23': '−48% to ₹2,340 cr: LME $2,490 (−10%) and higher input costs.',
  'pat@FY24': 'Includes a ₹427 cr exceptional gain (AR FY24).',
  'ebitda@FY25': '₹7,508 cr: alumina FOB $595/t (from $358) on Guinea bauxite disruption.',
  'sales@FY26': '+6%: record volumes; alumina $376 (−37%) offset by LME $2,767 (+10%).',
  'otherIncome@FY26': '₹666 cr: interest on ~₹8,000 cr of deposits plus ₹38 cr tax-refund interest.',
  'capex@FY26': '₹2,068 cr (company): 5th alumina stream.',
  'ebitda@Q1FY27': '₹2,708 cr, a record: LME ~$3,577 after the Gulf war; margin 51%.',
  'sales@FY27E': 'GAM: alumina 1.6 Mt at $355, metal 476 kt at LME $3,250.',
  'ebitda@FY28E': 'GAM: LME $3,100, premium 9%; alumina 1.95 Mt at $350; metal cash cost ₹1,63,000/t.',
  'capex@FY29E': 'GAM: ₹5,000 cr as smelter spending starts (guided ₹4,000-7,000 cr a year at the peak).',
};

module.exports = { risks, glossary, statementNotes };
