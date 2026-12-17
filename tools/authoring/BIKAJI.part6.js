// Bikaji Foods report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./BIKAJI.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, AS, n0, n1, pc1, price, MULT, ALT, OWN, OWN12, rating, buyBelow, sellAbove, medTp, epsSep, sector, tpAt, sa, Q1, PLI } = X;
const r10 = v => Math.round(v / 10) * 10;
const epsPerMargin = F.sales[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.shares; // 10bp of EBITDA margin, FY28E
const epsPerRev = F.sales[1] * 0.01 * F.ebitdaMargin[1] / 100 * (1 - AS.taxRate[1] / 100) / F.shares; // 1% of revenue at the same margin

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a real growth franchise at a fair-to-cheap multiple; ${rating}, with a target below the whole street`,
  blocks: [
    { callout: `**What you are buying:** a leading branded maker of Bikaneri bhujia, growing volume ~${Math.round((Math.pow(sa('FY26').volumeKt / sa('FY23').volumeKt, 1 / 3) - 1) * 100)}% and revenue ~${Math.round(X.CAGR.BIKAJI)}% a year since FY23, with net cash, half-empty plants and new engines (focus states, western snacks, sweet shops, exports). Against that: a ~13-14% EBITDA margin that swings with edible oil and pulses, a government incentive worth ~₹50 cr a year that ends after FY27, a new CMD after the founder's death and a string of small acquisitions.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E, ${n1(X.fwdNow)}x FY28E and ${n1(X.sepNow)}x Sep-28E EPS, against a ${n1(OWN.med)}x forward median since listing. The house rule (own median moved ${pc1(sector)} with the FMCG sector) gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The last 12 months' window gives ~₹${n0(tpAt(ALT.last12))}; the street median is ₹${n0(medTp)}; the DCF only ₹${n0(X.mv('dcf').value)}. The stock fell ~16% in September 2026 with no company news we could find.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['FY28 margin holds at ~13% or better without PLI', 'Medium', 'Gross margin ex-PLI each quarter (34.6% in Q1FY27)'],
      ['Focus states keep growing ~20%, led by UP', 'Medium-High', 'Market split in the quarterly presentation'],
      ['Volume growth back above 10% once the price rises are absorbed', 'Medium', 'Quarterly tonnage'],
      ['The Hazelnut Factory and exports scale profitably', 'Medium', 'Store count, retail revenue, export growth'],
      ['Commodity costs ease (edible oil, pulses)', 'Low-Medium', 'Gross margin; management commentary on pricing'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Raw-material inflation outruns price rises', 'Medium', `Each 10bp of EBITDA margin ≈ ₹${n1(epsPerMargin)} of FY28E EPS (~₹${n0(r10(epsPerMargin * MULT.base))} a share at ${MULT.base}x)`],
      ['The PLI is not replaced: FY28 margin stays near the ex-PLI ~12%', 'Medium', `~₹${n0(r10(F.sales[1] * 0.01 * (1 - AS.taxRate[1] / 100) / F.shares * MULT.base))} a share for each point of margin`],
      ['Growth slows to ~10% as the core states mature or new competitors enter Rajasthan (MOSL)', 'Medium', `Each 1% of FY28E revenue ≈ ₹${n1(epsPerRev)} of EPS, ~₹${n0(r10(epsPerRev * MULT.base))} a share`],
      ['Further de-rating of consumer stocks', 'Medium', `At the bear ${MULT.bear}x the stock is worth ~₹${n0(tpAt(MULT.bear))} on base EPS`],
      ['Succession, estate settlement or a large promoter sale', 'Low-Medium', '33.7% under transmission; any sale would add supply to a ~26% float'],
      ['Losses or guarantees in small subsidiaries and contract makers', 'Low', '₹51 cr of loans; ₹59 cr guarantee for JBDSPL'],
    ], source: 'GAM Research; MOSL 6-Aug-2026 (key risks)' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The call rests on the multiple holding near ${MULT.base}x.** That is ~${Math.round((1 - MULT.base / OWN.med) * 100)}% below Bikaji's own median and ~10x below the brokers' 50-55x. On today's numbers the stock would be a HOLD above ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}.`,
      `**What would change our mind:** a second quarter of margin decline in Q2FY27 (the festive quarter) with volume below ~7% would say price rises are costing share; we would then move towards the last-12-months multiple (${ALT.last12}x) and cut FY28E.`,
      `**Biggest swing factor:** the FY28 margin. Each point is ~₹${n1(F.sales[1] * 0.01 * (1 - AS.taxRate[1] / 100) / F.shares)} of FY28E EPS; each 5x of P/E ~₹${n0(r10(5 * epsSep.base))} a share.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue FY23 → FY26', v: `₹${n0(sa('FY23').revenue)} → ${n0(sa('FY26').revenue)} cr`, d: `+${n1(X.CAGR.BIKAJI)}% a year; FY29E ₹${n0(F.sales[2])} cr on our numbers` },
      { k: 'Volume FY23 → FY26', v: `${n0(sa('FY23').volumeKt)}k → ${n0(sa('FY26').volumeKt)}k t`, d: `Q1FY27 +${Q1.volumeGrowthPct}%; plants ~48% used` },
      { k: 'PLI incentive', v: `₹${n0(PLI.byYear.FY26)} cr FY26`, d: 'ends after FY27 (~150 bp of margin)' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `own median since 2022: ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Bhujia / namkeen', 'Savoury fried snacks made from gram (besan) or moth-bean flour; Bikaneri bhujia comes from Bikaner in Rajasthan.'],
      ['Ethnic / western snacks', 'Traditional Indian snacks (bhujia, namkeen, mixtures) / chips, extruded and other snacks of a Western style.'],
      ['Core / focus markets', 'Bikaji\'s home states Rajasthan, Assam and Bihar / UP, Punjab, Haryana, Delhi, Karnataka and Chhattisgarh, where it is building share.'],
      ['Family pack / impulse pack', 'Larger take-home packs / small low-priced packs bought on impulse.'],
      ['PLI', 'Production-Linked Incentive Scheme for the Food Processing Industry: a government payment linked to sales growth and investment (Bikaji\'s approval dates from FY2021-22); it is booked in revenue and ends after FY27.'],
      ['The Hazelnut Factory (THF)', 'A Lucknow-based chain of premium sweet and gifting shops; Bikaji owns 49% and consolidates it because it controls it.'],
      ['Minority interests', 'The share of consolidated subsidiaries\' profit or equity that belongs to other owners.'],
      ['Grammage', 'The weight of product in a pack; cutting it is a hidden price rise.'],
      ['Quick commerce', 'App-based delivery in 10-30 minutes (Blinkit, Zepto, Instamart).'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value less net cash, leases counted as debt) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own median P/E over the same window, on the valuation date.'],
      ['Offer for sale (OFS)', 'Existing shareholders sell shares; the company receives nothing.'],
      ['DCF / cost of capital', 'Discounted cash flow valuation; the cost of capital is the required annual return used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY22': '8.7%: raw-material inflation (company gross margin 27.4%).',
  'sales@FY23': '+22%: listing year (IPO an offer for sale, Nov-2022).',
  'ebitdaMargin@FY24': '16.8%: input costs eased and PLI was ₹93 cr (4.0% of revenue).',
  'pat@FY24': 'Record profit, helped by ₹93 cr of PLI.',
  'pat@FY25': 'PLI fell to ₹60 cr; Q3FY25 EBITDA margin 7.7%.',
  'sales@FY25': 'The Hazelnut Factory consolidated from Oct-2024; FY25 restated for the Vindhyawasini merger.',
  'pat@FY26': 'Owners\' profit ₹258 cr (group ₹254 cr); ₹4.4 cr exceptional loss from a fire at a partner plant.',
  'sales@Q2FY26': 'Early Diwali pulled sweets sales into Q2 (Q3FY26 call).',
  'sales@Q4FY26': '+18% consolidated; ~15% standalone (Q4FY26 call).',
  'pat@Q1FY27': 'Founder\'s death (23-Apr-2026) shut plants for 3-4 days; labour shortage in Bikaner; two price rises.',
  'ebitdaMargin@FY28E': 'GAM: PLI ends after FY27 (~₹50 cr); price, mix and utilisation recover most of it.',
  'sales@FY27E': 'GAM: +14.5% (guidance >15%); PLI ₹50 cr in the last year.',
};

module.exports = { risks, glossary, statementNotes };
