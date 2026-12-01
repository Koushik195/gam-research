// Gravita India report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./GRAVITA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, BL, n0, n1, price, shares, MULT, FM, rating, buyBelow, sellAbove, medTp, epsSep, k, sepNow, FMapr22 } = X;
const E = epsSep.base;
const perKgRs = Math.round(BL.leadT.slice(1).reduce((s, t) => s + t, 0) / 2 * 1000 / 1e7 * (1 - AS.taxRate[1] / 100) / shares * MULT.base); // ₹1/kg lead spread, Sep-28E, at our multiple

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good recycler, but the street's numbers need lead volumes Gravita has not delivered lately; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** India\'s largest listed secondary-lead recycler, with a global scrap network, licences that take years to get, a spread business that has grown profit 46% a year since FY21, a regulatory tailwind (EPR) that is still early, a low-debt balance sheet and a new copper leg that doubles the addressable market.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, ${n1(sepNow)}x Sep-28E: above the ${n1(FM.median)}x forward-P/E median since Apr-2021 while metals and battery peers trade ~${Math.abs(X.sectorDr).toFixed(0)}% below theirs. On the street's method and the house multiple the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}, but only just; the HOLD line is ~₹${n0(sellAbove)}. The street's 27x on our EPS gives ~₹${n0(Math.round(27 * F.eps[1] / 10) * 10)}; its targets need both its EPS and its multiple.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(sellAbove)} (HOLD) or ~₹${n0(buyBelow)} (BUY) on our rule`, 'Medium', `A fall of ~${Math.round((1 - sellAbove / price) * 100)}% / ~${Math.round((1 - buyBelow / price) * 100)}%`],
      ['Lead volumes back to 20%+ growth with the new Mundra/Phagi capacity filling', 'Medium', 'Q2-Q4FY27 volumes; US yards; Gulf shipping'],
      ['Copper at ₹60/kg and 60%+ utilisation by FY27-end; recycling plant on time', 'Medium', 'Quarterly copper EBITDA per tonne'],
      ['Faster EPR enforcement (audited certificates, GST reverse charge on scrap)', 'Low-Medium', 'CPCB notifications; domestic scrap share'],
      ['GAM Research adopts a post-re-rating window for the own median (method review)', 'Open', `Since Apr-2022: ${n1(FMapr22.median)}x median (sensitivity table)`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Lead spread back to ₹19-20/kg as the scrap shortage ends', 'Medium-High', `Each ₹1/kg on Sep-28E lead volume ≈ ₹${n0(perKgRs)} a share at our multiple`],
      ['Gulf disruption lasts; new capacity stays half empty', 'Medium', 'Volumes, fixed-cost absorption, working capital'],
      ['Copper margins stay at ₹55/kg; working capital ~₹1,000 cr', 'Medium', 'Dilutes ROCE; raises debt'],
      ['Customer concentration (two customers 39% of revenue)', 'Low-Medium', 'A lost contract cuts lead volumes'],
      ['Regulatory or environmental incident at a smelter; EPR rules diluted', 'Low', 'Plant shutdowns; slower formalisation'],
      ['Country risk in Africa (currency, hyperinflation, repatriation)', 'Low-Medium', '~30% of revenue from overseas plants'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The gap is earnings first, multiple second.** Our FY28E EPS (₹${n1(F.eps[1])}) is ~20% below the street; our multiple (${MULT.base}x = ${n1(FM.median)}x × ${k.toFixed(3)}) is below the street's 27x because the stock's own history since 2021 includes its small-cap years.`,
      `**We would move to HOLD below ~₹${n0(sellAbove)}** and to BUY below ~₹${n0(buyBelow)}, or sooner if lead volumes recover to 20%+ growth without the spread falling.`,
      `**Biggest swing factors:** lead volumes and the multiple. Each 1x is ~₹${n0(E)} a share; each ₹1/kg of lead spread is ~₹${n0(perKgRs)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Profit CAGR, FY21-26', v: '46%', d: '₹57 cr → ₹378 cr' },
      { k: 'Lead volume growth', v: '+7% / −5%', d: 'FY26 / Q1FY27 YoY' },
      { k: 'Lead EBITDA per kg', v: '₹24.2', d: 'Q1FY27; sustainable ₹19-20 (mgmt)' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `median since Apr-21: ${n1(FM.median)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Secondary lead', 'Lead made by recycling scrap (mostly used batteries), as opposed to mining ore.'],
      ['EBITDA per tonne (spread)', 'Operating profit per tonne sold: what Gravita earns for turning scrap into metal, since metal prices are passed through.'],
      ['Adjusted EBITDA', 'The company\'s EBITDA including gains or losses on metal and currency hedges (booked in other income) and, from Q1FY27, credit-loss charges.'],
      ['Hedging (back to back)', 'Locking the metal price on LME/MCX when scrap is bought so that the selling price matches; profit then comes from the spread, not the metal price.'],
      ['EPR', 'Extended producer responsibility: battery makers must ensure a share of their batteries is collected and recycled, by buying certificates from registered recyclers.'],
      ['BWMR', 'Battery Waste Management Rules 2022, the Indian law that sets EPR for batteries.'],
      ['LME / MCX listing', 'Approval of a producer\'s metal brand for delivery against London Metal Exchange or Multi Commodity Exchange contracts; a mark of quality.'],
      ['Value-added products (VAP)', 'Alloys, oxides and shapes made to customer specifications, which earn more than plain refined metal.'],
      ['Black mass', 'The powder of metals (lithium, nickel, cobalt) recovered from shredded lithium-ion batteries before refining.'],
      ['Working capital / cash conversion cycle', 'Money tied up in inventory and receivables less payables; days of revenue it represents.'],
      ['QIP', 'Qualified institutional placement: a share sale to institutions (₹1,000 cr in Dec-2024 at ₹2,096).'],
      ['P/E, EV/EBITDA', 'Share price ÷ EPS; enterprise value (market value plus net debt) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median P/E on the valuation date.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the required annual return used to discount future cash (here the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY19': '−60%: EBITDA margin fell from 9% to 5%; interest ₹26 cr.',
  'otherIncome@FY20': 'Includes a −₹13 cr exceptional item (Screener).',
  'sales@FY22': '+57%: post-Covid recovery in volumes and higher lead prices (revenue follows LME lead).',
  'pat@FY22': '+160%: EBITDA margin 10%, operating leverage; the step change in earnings.',
  'otherIncome@FY23': '₹88 cr vs ₹6 cr in FY22 (Screener: ₹93 cr normal, −₹5 cr exceptional). Not split here (AR FY23 not read); in FY25-26 such income was commodity-forward gains and treasury income.',
  'ebitdaMargin@FY23': '7.4% on Screener basis, the low of the band, in the year other income jumped to ₹88 cr: consistent with hedging gains booked outside EBITDA (not verified for FY23).',
  'otherIncome@FY25': '₹111 cr: commodity-forward gains ₹76 cr (counted in the company\'s adjusted EBITDA) plus interest on the QIP cash.',
  'pat@FY25': '+29%: lead volumes and spread up; interest down after the Dec-2024 QIP.',
  'sales@FY26': '+10%: lead volumes +7%; aluminium and plastics down; copper (RMIL) from 12-Mar-2026 (₹52 cr).',
  'ebitdaMargin@FY26': '10.3%: lead spread ₹22,043/t (FY25 ₹20,112); hedging gains in other income fell to ₹15 cr.',
  'otherIncome@FY26': '₹75 cr (Screener; AR ₹77 cr): treasury income ₹57 cr on the QIP cash, commodity-forward gains ₹15 cr.',
  'pat@FY26': '+21%: ₹378 cr; tax rate 15.6%.',
  'sales@Q4FY26': '+13%: lead volume 48,889 t (record); copper ~20 days.',
  'sales@Q1FY27': '+42%: RMIL copper ₹376 cr; lead volume −5% (Gulf scrap disruption).',
  'otherIncome@Q1FY27': '₹48 cr: ~₹35 cr "operational" hedging gains (in company adjusted EBITDA) + ₹13 cr non-operational.',
  'pat@Q1FY27': '+14%: lead spread ₹24,181/t offset lower volumes; interest ₹11 cr and depreciation ₹14 cr with RMIL.',
  'sales@FY27E': 'GAM: full year of copper (17.5 kt) and lead +6%.',
  'ebitdaMargin@FY27E': 'GAM: copper (~6% margin) dilutes; lead spread ₹22,500/t.',
  'pat@FY27E': 'GAM: close to Q1FY27 × 4; tax 18.5% as RMIL pays ~25%.',
  'pat@FY28E': 'GAM: lead +18%, spread ₹22,000/t; treasury income falls, interest and depreciation rise with capex of ₹755 cr.',
};

module.exports = { risks, glossary, statementNotes };
