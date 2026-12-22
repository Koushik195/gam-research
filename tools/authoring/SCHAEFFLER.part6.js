// Schaeffler India report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./SCHAEFFLER.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, ALT, altTp, rating, buyBelow, sellAbove, epsCagr, medTp, mv, shares, sectorRaw } = X;
const peMult = MULT.base, dcfR = Math.round(mv('dcf').value / 10) * 10;
const epsPerPt = Math.round(F.sales[1] / 100 * (1 - 0.26) / shares / F.eps[1] * 100);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a quality compounder at a fair price; the upside needs more than steady growth',
  blocks: [
    { callout: `**What you are buying:** the Indian arm of one of the world's largest bearing and drivetrain groups, 74% owned by Schaeffler AG; four businesses (automotive parts, aftermarket, bearings and industrial, exports to the group); debt-free with ~₹1,800 cr of cash; ROE ~20%; and a parent that keeps moving production to India.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our CY26E and ${n1(price / F.eps[1])}x CY27E EPS for ~${Math.round(epsCagr)}% EPS growth a year, a little below the stock's own median (${n1(OWN.med)}x), and twice what the cash flows alone justify (DCF ₹${n0(dcfR)}). Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['E-axle and EV programmes ramp and are disclosed (AT keeps growing 20%+)', 'Medium', 'AT growth; any E-mobility revenue disclosure'],
      ['BIS returns to double-digit growth on the record industrial order wins', 'Medium', 'BIS growth by quarter'],
      ['Indexation and FX recovery lift the margin above 19% (Screener basis)', 'Low-medium', 'Quarterly EBITDA margin'],
      ['The parent folds Vitesco India or more group business into the listed company on fair terms', 'Low', 'Board announcements; related-party approvals'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Car, tractor or truck production slows', 'Medium', `Each point of EBITDA margin ≈ ${epsPerPt}% of CY27E EPS; the bear case ({{scen.bear.tp|inr}})`],
      ['The group cuts export allocations or raises transfer prices and fees', 'Low-medium', 'A sixth of revenue; 28% of revenue is bought from the group'],
      ['EV adoption in cars accelerates faster than e-axle wins', 'Low-medium', 'Clutch and flywheel revenue in AT'],
      ['Rupee weakens against the euro (imports from the group)', 'Medium', 'Gross margin; partly offset by exports'],
      ['The parent sells down its stake (the free float is only ~26%)', 'Medium', 'Share price pressure around any block sale'],
      ['The market applies Kotak\'s more cautious view', 'Medium', `₹3,700 target (Reduce); our bear case {{scen.bear.tp|inr}}`],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating} on the house rule, with a flag. The business needs no heroics to hit our numbers: H1 CY26 already grew 18%. But the multiple (${peMult}x) needs no de-rating either, and the stock sits close to its median. On a different but defensible peer data choice (Timken's consolidated series, ${(sectorRaw).toFixed(1)}%) the same rule gives ${ALT.rawFactor}x and ₹${n0(altTp.rawFactor)}, a BUY; the street median is ₹${n0(medTp)}. We would buy below ₹${n0(buyBelow)} and turn sellers above ₹${n0(sellAbove)} on our target.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Bearing', 'A part that lets a shaft or wheel turn with little friction while carrying a load: rolling elements (balls or rollers) between two rings.'],
      ['Clutch / dual-mass flywheel (DMF)', 'The clutch connects and disconnects the engine from the gearbox; a DMF smooths engine vibration. Both disappear in a battery-electric car.'],
      ['E-axle', 'An electric motor, power electronics and gearbox in one unit that drives the wheels of an electric vehicle.'],
      ['AT / VLS / BIS / ICX', 'Schaeffler India\'s four divisions: Automotive Technologies, Vehicle Lifetime Solutions (aftermarket), Bearings & Industrial Solutions, Intercompany Exports & others.'],
      ['Aftermarket', 'Replacement parts sold for vehicles already on the road, through distributors and workshops rather than to vehicle makers.'],
      ['Intercompany exports', 'Sales to other Schaeffler group companies abroad, at transfer prices.'],
      ['Royalty', 'A fee paid to the parent for its technology and brands (2% of revenue).'],
      ['Indexation', 'Contract clauses that pass changes in steel prices or exchange rates on to customers, usually with a lag.'],
      ['Localisation', 'Making in India what was imported; it cuts cost and currency risk.'],
      ['Forward P/E', 'Share price ÷ the next full calendar year\'s EPS (Schaeffler\'s year ends in December).'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: a quarter of CY27E plus three quarters of CY28E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income; the company\'s own figure includes net interest income).'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own five-year median.'],
      ['Thin-peer rule', 'If fewer than three usable close peers exist, widen to the next group the market uses and show sub-sets as sensitivities.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@CY17': '+120%: INA Bearings India and LuK India merged in (2017).',
  'eps@CY17': 'Weighted share count in the merger year; not comparable.',
  'sales@CY20': '-14%: COVID lockdowns.',
  'sales@CY21': '+48%: recovery; vehicle and industrial demand.',
  'ebitdaMargin@CY22': '18.9%: operating leverage and localisation (14.3% in CY20).',
  'sales@CY23': '+6%: intercompany exports fell; Koovers consolidated from 2023.',
  'dep@CY24': '+26%: capacity at Savli, Talegaon and Hosur capitalised.',
  'sales@CY25': '+18%: AT +25%, exports +33%, VLS +12%, BIS +6% (standalone divisions).',
  'pat@CY25': '+22%: revenue growth; other income up on higher deposits.',
  'capex@CY24': '₹744 cr: peak capacity spending (Screener cash flow).',
  'sales@Q4CY25': '+28%: GST rate cut lifted vehicle demand; exports strong.',
  'sales@Q1CY26': '+19%: AT +31%, exports +33%.',
  'sales@Q2CY26': '+17%: AT +33%, exports +24%, VLS +10%, BIS +5%.',
  'otherIncome@Q2CY26': '₹37 cr vs ₹43 cr a year earlier; net interest income ₹26.7 cr (standalone presentation).',
};

module.exports = { risks, glossary, statementNotes };
