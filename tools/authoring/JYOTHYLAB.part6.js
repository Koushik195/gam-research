// Jyothy Labs report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./JYOTHYLAB.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, pc1, price, MULT, ALT, FM, rating, buyBelow, sellAbove, medTp, epsSep, sector, tpAt, sa, Q1, FY26, BS, BL, mv, V } = X;
const r5 = v => Math.round(v / 5) * 5;
const epsPerPoint = F.sales[1] * 0.01 * (1 - AS.taxRate[1] / 100) / F.shares; // one point of EBITDA margin, FY28E
const epsPerRev = F.sales[1] * 0.01 * F.ebitdaMargin[1] / 100 * (1 - AS.taxRate[1] / 100) / F.shares; // 1% of revenue at the same margin
const cashPs = V.netCash / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: sound brands and ₹${n0(BS.treasury)} cr of cash, earnings at a cyclical low, and a price that already says so; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** Ujala, Exo, Henko, Maxo and Margo, sold through ${X.C.profile.outletsMn} million outlets, with no debt and ~₹${n0(BS.treasury)} cr of cash and investments (Mar-2026). Fabric care is growing at double digits. Against that: about 8% of revenue (Pril and Fa) left on 31-May-2026 and may come back as a competitor; the EBITDA margin was ${Q1.ebitdaMarginPct}% in Q1FY27 against ${n1(FY26.ebitdaMarginFy25Pct)}% in FY25; and the company prices behind much larger rivals.` },
    { callout: `**What you are paying:** ${n1(X.fwd27)}x our FY27E, ${n1(X.fwdNow)}x FY28E and ${n1(X.sepNow)}x Sep-28E EPS, at a 52-week low and ${Math.abs(Math.round(X.offPeak))}% below the September 2024 peak. The house rule (own forward median ${n1(FM.median)}x moved ${pc1(sector)} with the FMCG sector) gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The cross-checks that count the cash in full give ₹${n0(mv('ev').value)} (EV/EBITDA) and ₹${n0(mv('dcf').value)} (DCF); the street median is ₹${n0(medTp)}, and the one broker to write after Q1FY27 is at ₹210.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Gross margin back above 45% by Q4FY27', 'Medium', `Quarterly gross margin (${Q1.grossMarginPct}% in Q1FY27; ${Q1.grossMarginLyPct}% a year earlier); LABSA, palm-oil and polymer prices`],
      ['Exo liquid takes over most of Pril\'s shelf', 'Medium', `Home Care growth excluding Pril (+${Q1.segments.home.growthExPrilPct}% in Q1FY27); management reviews the launch at the end of FY27`],
      ['Fabric care keeps growing 10%+ with margin recovering', 'Medium-High', `Segment revenue and profit each quarter (+${Q1.segments.fabric.growthPct}%, margin ${n1(Q1.segments.fabric.ebit / Q1.segments.fabric.rev * 100)}% in Q1FY27)`],
      ['Cash is returned or used for a sensible acquisition', 'Low-Medium', `~₹${n0(cashPs)} a share of net cash at Mar-2027E; dividend ₹3.50 for three years`],
      ['A settlement or award in the Henkel dispute', 'Low', 'Nothing public on the court, the claim or the amount; we assume nil'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Input costs stay high; the margin recovery slips a year', 'Medium', `Each point of EBITDA margin ≈ ₹${n1(epsPerPoint)} of FY28E EPS (~₹${n0(r5(epsPerPoint * MULT.base))} a share at ${MULT.base}x)`],
      ['Pril is relaunched by Henkel or a partner; a large rival enters dishwash', 'Medium', `Each 1% of FY28E revenue ≈ ₹${n1(epsPerRev)} of EPS at the same margin; more if advertising has to rise`],
      ['Price competition in detergents and liquids intensifies', 'Medium-High', 'Fabric care is ~48% of revenue; the leaders cut prices when inputs fall'],
      ['Further de-rating of consumer stocks', 'Medium', `At the bear ${MULT.bear}x the stock is worth ~₹${n0(tpAt(MULT.bear))} on base EPS`],
      ['A large, expensive acquisition', 'Low-Medium', `~₹${n0(BS.netCashQ1FY27)} cr of net cash (Aug-2026); management says it is looking "very aggressively"`],
      ['Goodwill write-down after the loss of the Henkel brands', 'Low', `₹${n0(BS.goodwill)} cr, ${n1(BS.goodwill / BS.equity * 100)}% of net worth; non-cash`],
    ], source: 'GAM Research; Motilal Oswal (12-Aug-2026) and JM Financial (9-May-2026) for the competition risks' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The price is close to our value, so the rating is sensitive.** On today's numbers the stock would be a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}. A half-turn on the multiple is ~₹${n0(epsSep.base * 0.5)} a share.`,
      `**What would change our mind (up):** a Q2FY27 gross margin clearly above Q1's ${Q1.grossMarginPct}% with Home Care excluding Pril growing 8%+ would let us lift FY28E margin towards Motilal Oswal's 15.4% (each point ~₹${n0(r5(epsPerPoint * MULT.base))} a share).`,
      `**What would change our mind (down):** a second quarter near 8% margin with no price follow-through, or Pril back on shelves under another owner. We would then cut FY28E towards the bear case ({{scen.bear.tp|inr}}).`,
      `**Biggest swing factor:** the FY28 margin. Our base (${n1(F.ebitdaMargin[1])}%) gives EPS of ₹${n1(F.eps[1])}; the bull (+1.5 points) and bear (−2.5 points) margins move it by about +₹${n1(1.5 * epsPerPoint)} and −₹${n1(2.5 * epsPerPoint)} before the revenue effect.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue lost with Pril and Fa', v: `~₹${n0(BL.base.prilFa)} cr`, d: `~${n1(BL.base.prilFa / FY26.revenue * 100)}% of FY26 revenue; our inference, not disclosed` },
      { k: 'EBITDA margin', v: `${Q1.ebitdaMarginPct}% in Q1FY27`, d: `${FY26.ebitdaMarginFy25Pct}% FY25 · ${n1(FY26.ebitdaMarginPct)}% FY26 · ${n1(F.ebitdaMargin[1])}% FY28E` },
      { k: 'Cash and investments', v: `₹${n0(BS.treasury)} cr`, d: `Mar-2026; no debt; ~${Math.round(BS.treasury / X.P.JYOTHYLAB.mcapCr * 100)}% of market value` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `own forward median since 2021: ${n1(FM.median)}x; sector ${pc1(sector)}` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Fabric whitener', 'A liquid blue added to the rinse to make white clothes look whiter (Ujala Supreme).'],
      ['LABSA', 'Linear alkyl benzene sulphonic acid: the main cleaning agent in detergents and dishwash, made from crude-oil derivatives.'],
      ['HDPE / PP', 'Plastics used for bottles and packs; their prices follow crude oil.'],
      ['Household insecticides', 'Mosquito coils, liquid vaporisers, aerosols and incense sticks (Maxo).'],
      ['Licensed brand', 'A brand owned by someone else and used under a contract for a fee (royalty). Pril and Fa belong to Henkel; the licences ended on 31-May-2026.'],
      ['Standalone / consolidated', 'Accounts of the company alone / of the company with its subsidiaries. Jyothy Labs has had no subsidiary since 2025, so it reports standalone only.'],
      ['Gross margin', 'Revenue less the cost of materials and traded goods, as a share of revenue.'],
      ['A&P', 'Advertising and sales promotion.'],
      ['MAT credit', 'Minimum alternate tax paid in earlier years that can be set off against later tax under the old tax regime.'],
      ['Section 115BAA', 'The newer corporate tax regime: ~25.17% with no exemptions.'],
      ['General trade / modern trade / quick commerce', 'Small independent shops / supermarket chains / app-based delivery in 10-30 minutes.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value less net cash, leases counted as debt) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own median P/E, on the valuation date.'],
      ['DCF / cost of capital', 'Discounted cash flow valuation; the cost of capital is the required annual return used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY22': `${sa('FY22').marginPct}%: crude and palm-oil spike (gross margin ${sa('FY22').grossMarginPct}%).`,
  'ebitdaMargin@FY24': `${sa('FY24').marginPct}%: input costs fell (gross margin ${sa('FY24').grossMarginPct}%).`,
  'pat@FY25': 'Record profit; last year with consolidated accounts as well.',
  'sales@FY26': '+3.5% in value, +6% in volume.',
  'pat@FY26': 'Includes ₹10.6 cr of prior-period tax; standalone only from FY26.',
  'sales@Q1FY27': '+3.0%; +8.1% excluding Pril and Fa (licences ended 31-May-2026).',
  'ebitdaMargin@Q1FY27': 'Input prices +30-35% (West Asia conflict); price rises ~3%.',
  'sales@FY27E': 'GAM: ~₹214 cr of Pril and Fa sales drop out; the rest grows ~9.5%.',
  'ebitdaMargin@FY27E': 'GAM: Q1 8.4%; recovery guided for H2.',
  'ebitdaMargin@FY28E': 'GAM: below FY26; Pril profit gone, advertising restored.',
};

module.exports = { risks, glossary, statementNotes };
