// APL Apollo report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./APLAPOLLO.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, n2, pc1, price, MULT, OWN, ALT, rating, buyBelow, sellAbove, medTp, epsSep, sector, tpAt, streetPe, dr5 } = X;
const keep = 1 - AS.taxRate[1] / 100;
const tpPerT = t => MULT.base * ((F.volume[1] + F.volume[2]) / 2) * t / 1e7 * keep / F.shares; // ₹ per share for ₹t/tonne of EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the best business in a commodity chain, at its usual multiple; the peers' re-rating makes it a ${rating}`,
  blocks: [
    { callout: '**What you are buying:** India\'s structural-tube leader (~65% share by its own count), with pricing power it proved in FY26 and again in Q1FY27, negative working capital, ROCE above 30%, net cash and a founder who takes no salary. Capacity rises from 5 to 8 Mn t by FY28 without borrowing. You are also buying a converter whose profit depends on a spread that ranged from ₹1,821 to ₹5,525 a tonne in six quarters, whose FY26 profit jump came largely from a price increase on its most commodity-like range, which has missed its volume guidance in FY26 and Q1FY27, and which integrated steel mills are starting to compete with.' },
    { callout: `**What you are paying:** ${n1(X.sepNow)}x our Sep-28E EPS, close to its own ${n1(OWN.med)}x five-year forward median and inside the street's 32-37x. The house rule adds the steel-pipe peers' ${pc1(sector)} five-year re-rating (${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}) and gives {{dcf.tp|inr}}. The re-rating comes from line-pipe and seamless makers; on the closest tube peers (${pc1(X.subsets.tubes)}) the method gives ~₹${n0(tpAt(ALT.tubes))}, and with no sector move ~₹${n0(tpAt(ALT.noMove))}. The DCF (₹${n0(X.mv('dcf').value)}) does not support even today's price. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Volume back to 15-20% growth (Q2 near 1.0 Mn t)', 'Medium', 'Monthly run-rate (300 kt July, 350 kt+ targeted for September); Q2FY27 results (due by mid-November 2026)'],
      ['EBITDA per tonne towards ₹6,000 as New Malur and value-added mix rise', 'Low-medium', `Each ₹100/t of EBITDA in FY28-29E is worth ~₹${n0(tpPerT(100))} a share at ${MULT.base}x`],
      ['Primary-secondary steel gap narrows', 'Medium', 'New HR-coil capacity; SG Premium and general volumes'],
      ['Buyback or higher dividend', 'Medium', 'CMD (4-May-2026): after ~₹500 cr of liabilities are retired'],
      ['The share price itself', '–', `On a {{dcf.tp|inr}} target the rule gives BUY below ~₹${n0(buyBelow)}, HOLD up to ~₹${n0(sellAbove)} and SELL above`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Integrated mills (Tata Steel, JSW) push into structural tubes', 'Medium', 'Spreads in the general and light ranges fall back towards FY25\'s ₹1,700-4,800/t'],
      ['Price cuts spread beyond 15-20% of the range', 'Medium', `Bear case: margin −0.9pp (~₹640/t), volume −7pp a year; Sep-28E EPS ₹${n2(epsSep.bear)}, target {{scen.bear.tp|inr}}`],
      ['Steel-price fall (inventory losses)', 'Medium', 'Q2FY25 showed it: EBITDA ₹1,821/t, profit ₹54 cr'],
      ['New capacity fills slowly', 'Medium', '8 Mn t of capacity against our 5.0 Mn t of FY29E volume; fixed costs rise first'],
      ['The peers\' re-rating reverses', 'Medium', `Line-pipe makers (Man Industries ${pc1(dr5.MANINDS)}, Welspun ${pc1(dr5.WELCORP)}) carry the sector move; without it the target falls to ~₹${n0(tpAt(ALT.noMove))}`],
      ['Gulf disruption (UAE plant, exports)', 'Low-medium', 'UAE volume fell to 26 kt in Q1FY27 from 50-58 kt a quarter'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target, because that is what the house rule gives: the stock is valued in line with its own history, and the rule lifts that by the steel-pipe peers' re-rating. We flag clearly that the street (median ₹${n0(medTp)}, ${n1(streetPe)}x our EPS) does not apply such a re-rating, that the closest tube peers de-rated, and that our EPS is below the street's. The rating therefore rests more on the peers than on APL Apollo's own numbers. We would revisit on Q2 volume, on any sign of spreads giving way to Tata Steel or JSW, or if the line-pipe re-rating unwinds.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['Structural steel tube / hollow section', 'A welded steel tube (square, rectangular or round) used as a load-bearing part of a structure'],
      ['HR coil (HRC)', 'Hot-rolled steel coil from integrated steel mills: APL Apollo\'s raw material'],
      ['Primary vs secondary steel; "patra"', 'Primary: steel from blast-furnace mills (HR coil). Secondary: steel from induction furnaces using sponge iron and scrap; "patra" is strip from secondary mills used by small tube makers'],
      ['EBITDA per tonne', 'Operating profit before depreciation, interest and tax, divided by tonnes sold: the conversion spread'],
      ['Value-added products', 'Ranges earning over ₹5,000/t: heavy and light structural, rust-proof, coated, galvanised, roofing'],
      ['Rust-proof / pre-galvanised (Apollo Z)', 'Tubes made from zinc-coated coil, so they resist corrosion without painting'],
      ['DFT', 'Direct-forming technology: forms square and rectangular tubes directly, so sizes change without changing rolls'],
      ['SG Premium', 'APL Apollo\'s lower-priced tube brand, launched in FY26 to compete with secondary-steel tubes'],
      ['Destocking', 'Distributors running down their inventory, which cuts factory sales even when end-demand holds'],
      ['Forward P/E / Sep-28E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E = half FY28E plus half FY29E'],
      ['Sector move', 'How far peers\' P/E at the as-of date sits above or below their own five-year medians'],
      ['Regime break', 'A lasting change in a company\'s earnings or valuation that makes its long-run median multiple a poor guide'],
      ['DCF / FCFF', 'Discounted cash flow; free cash flow to the firm'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+54%: steel prices peaked (₹74,400/t), volume +7%.',
  'pat@FY22': 'Profit to owners; Apollo Tricoat merged (appointed date 1-Apr-2021).',
  'eps@FY23': '₹23.14: profit up but shares +11% after the Tricoat merger.',
  'ebitdaMargin@FY25': '5.8%: EBITDA ₹3,797/t, incl. the ₹1,821/t Q2FY25.',
  'pat@FY26': '+59%: EBITDA/t ₹5,161 after the Jan-2025 price increase.',
  'cfo@FY26': '₹2,103 cr: inventory fell while payables rose.',
  'ebitda@Q2FY25': 'Inventory loss as steel prices fell: ₹1,821/t.',
  'pat@Q2FY25': '₹54 cr: the inventory-loss quarter.',
  'sales@Q1FY27': 'Volume −6% YoY (745 kt); price-led revenue growth.',
  'ebitda@Q1FY27': '₹5,522/t, flat QoQ despite 19% lower volume.',
  'sales@FY27E': 'Volume +10%, revenue per tonne +8%.',
  'sales@FY28E': 'Gorakhpur and Siliguri full year; New Malur from late 2027.',
};

module.exports = { risks, glossary, statementNotes };
