// Elgi Equipments report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./ELGIEQUIP.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, OWNR, MULT, ALT, altTp, rating, buyBelow, sellAbove, epsCagr, medTp, mv, shares } = X;
const peMult = MULT.base, dcfR = Math.round(mv('dcf').value / 10) * 10;
const epsPerPt = Math.round(F.sales[1] / 100 * (1 - 0.255) / shares / F.eps[1] * 100);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good business at a fair price; the overseas margin decides the next leg',
  blocks: [
    { callout: `**What you are buying:** India's number-two compressor maker with a growing parts business, a genuine product edge in efficiency (Demand=Match, in-house motors), net cash and a ~22% ROCE, plus an overseas network that sells half the company's machines but earns far less than India. The family owns 31% and has run the company for decades.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year. That is close to Elgi's own median (${n1(OWN.med)}x) and well above what the cash flows alone justify (DCF ₹${n0(dcfR)}). Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EBITDA margin above 16% on price corrections and cost cuts, without a currency tailwind', 'Medium', 'Quarterly margins from Q3FY27'],
      ['Europe turns profitable and North America keeps converting distributors', 'Medium', 'Management\'s regional commentary; restructuring costs falling away'],
      ['Tier-4 and Demand=Match take share at home and abroad', 'Medium', 'India growth; rest-of-world rollout'],
      ['Lower US tariffs or refunds received', 'Low-medium', 'US trade policy; other income'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Indian industrial capex slows (West Asia, metals prices)', 'Medium', `Each point of EBITDA margin ≈ ${epsPerPt}% of FY28E EPS; the bear case ({{scen.bear.tp|inr}})`],
      ['US tariffs rise again or the rupee strengthens', 'Medium', 'Half of revenue is overseas; North America is the fastest-growing region'],
      ['Restructuring abroad drags on; goodwill impairment', 'Medium', `₹239 cr of goodwill; one-off charges each quarter`],
      ['Chinese low-cost machines take the bottom of the market', 'Medium', 'Price pressure in India and export markets'],
      ['The market applies PL\'s 35x', 'Medium', `₹${n0(altTp.street35)} on our Sep-28E EPS`],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating}. The business is improving and the balance sheet is strong, but the price already reflects a good outcome: our ${peMult}x is a little below the five-year median and close to the street median target (₹${n0(medTp)}). On reported EPS the same rule gives ${ALT.reported}x and ₹${n0(altTp.reported)}. We would buy below ₹${n0(buyBelow)} and turn sellers above ₹${n0(sellAbove)} on our target.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Air compressor', 'A machine that squeezes air to store energy; the compressed air drives tools, valves and processes. Electricity is most of its lifetime cost.'],
      ['Screw compressor', 'Two meshing rotors compress air continuously; the workhorse for factories. Oil-lubricated or oil-free.'],
      ['Oil-free compressor', 'Air never touches oil; needed in pharma, food, electronics and medical air.'],
      ['Portable compressor', 'A diesel-driven compressor on wheels for construction, quarries and drilling.'],
      ['Airend', 'The compressing element (rotors and housing) at the heart of a screw compressor.'],
      ['Demand=Match', 'Elgi\'s control technology (launched Sep-2025) that matches air output to demand to save energy.'],
      ['Tier-4', 'Elgi\'s low-cost range for the bottom of the market, launched in India in Sep-2026 against Chinese machines.'],
      ['Aftermarket', 'Spare parts (and service) sold to the installed base of machines.'],
      ['MK2', 'Elgi\'s new manufacturing campus at Kinathukadavu, near Coimbatore.'],
      ['Segment result (PBT)', 'Elgi reports segment profit after other income, interest and depreciation, before exceptional items: not EBITDA.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own five-year median.'],
      ['Thin-peer rule', 'If fewer than three usable close peers exist, widen to the next group the market uses and show sub-sets as sensitivities.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '+5%: COVID first half, strong recovery after.',
  'sales@FY22': '+31%: industrial recovery in India and the US.',
  'ebitdaMargin@FY23': '14.4% from 11.8%: price increases; material cost down to ~50% of sales.',
  'pat@FY23': 'Includes ~₹85 cr after tax from the Pattons US property sale (exceptional).',
  'otherIncome@FY23': 'Includes the exceptional gain on the US property (Screener nets exceptional items into other income).',
  'pat@FY24': '-16% reported, +7% before FY23\'s property gain; North America ERP disruption.',
  'sales@FY26': '+13%: India +11%, Americas +25% (incl. currency); Europe -3.5% on US tariffs.',
  'otherIncome@FY26': 'Includes the ₹39.6 cr gain on selling US property (Q2FY26), net of the ₹15 cr labour-code charge.',
  'dep@FY26': '+13%: right-of-use depreciation on US property leased back.',
  'capex@FY26': '₹154 cr: MK2 campus begins.',
  'pat@Q2FY26': 'Includes the US property gain.',
  'pat@Q3FY26': 'After a ₹15 cr labour-code charge.',
  'sales@Q1FY27': '+23% (7 points currency): India +28%, North America +37%.',
  'pat@Q1FY27': 'After a ₹7.3 cr restructuring charge.',
};

module.exports = { risks, glossary, statementNotes };
