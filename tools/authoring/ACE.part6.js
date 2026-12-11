// ACE report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./ACE.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, b, n0, n1, price, OWN, OWNB, MULT, ALT, altTp, rating, buyBelow, sellAbove, epsCagr, medTp, mv, shares } = X;
const peMult = MULT.base, dcfR = Math.round(mv('dcf').value / 10) * 10;
const epsPerPt = Math.round(F.sales[1] / 100 * (1 - 0.255) / shares / F.eps[1] * 100);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a very good business priced for the good part of the cycle',
  blocks: [
    { callout: `**What you are buying:** India's dominant maker of pick-and-carry and tower cranes, earning a 15% EBITDA margin and a 20%+ ROE with net cash of ~₹${n0(A.cash[b] + A.investments[b] - A.borrowings[b])} cr; a business that just showed it can hold margins through a 19% volume fall, and whose Q1FY27 bounced 20%. Around it: low-margin agri, a contested construction-equipment line, small but real defence and export legs, and a heavy-crane JV with KATO.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year, at a margin management says it will not raise. That is above the stock's five-year median (${n1(OWN.med)}x, which includes the 10-16x years before FY24), close to its ${n1(OWNB.med)}x median since Apr-2023, and above what the cash flows alone justify (DCF ₹${n0(dcfR)}). Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['FY27 guidance of 15%+ growth with the margin held at 15-16% after the price rises', 'Medium', 'The guidance management promised by end-September; Q2FY27'],
      ['Hydra volumes recover fully and NG share rises', 'Medium', 'CMCE units each quarter (2,740 in Q1FY27)'],
      ['Anti-dumping duty on Chinese cranes notified; KATO models ramp up', 'Low-medium', 'Finance Ministry notification; JV launches from Q4FY27'],
      ['A higher payout or buyback from the ₹1,370 cr treasury', 'Low', 'Board decisions'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A capex slowdown or weak monsoon cuts volumes, as in FY26 (−19%)', 'Medium', 'The bear case ({{scen.bear.tp|inr}})'],
      ['Steel and component inflation runs ahead of price rises', 'Medium', `Each point of EBITDA margin ≈ ${epsPerPt}% of FY28E EPS`],
      ['Market losses on the treasury (AIFs, equity, PMS)', 'Medium', 'Other income swung ₹61 cr quarter to quarter (Q4FY26 to Q1FY27)'],
      ['An acquisition outside the core', 'Medium', 'Management calls inorganic growth its biggest lever'],
      ['The market keeps paying the post-2023 multiple (the risk to our SELL)', 'Medium', `₹${n0(altTp.postApr23)} at ${ALT.postApr23}x (since Apr-2023); ₹${n0(altTp.postApr24)} at ${ALT.postApr24}x (since Apr-2024)`],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating}. The franchise is strong and the balance sheet is a fortress, but the price assumes the market keeps paying the 28-39x of FY25-26 for a cyclical equipment maker at a margin management has capped; our rule-based multiple averages the whole five years, including the 10-16x of FY22-23. If the post-2023 multiple holds, the target would be ₹${n0(altTp.postApr23)} (a HOLD), so this is a SELL with a real window risk, and the street (median ₹${n0(medTp)}) disagrees. We would buy below ₹${n0(buyBelow)} and turn sellers above ₹${n0(sellAbove)} on our target.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Pick-and-carry crane', 'A wheeled hydraulic crane that lifts a load and drives with it a short distance; the most common crane on Indian sites.'],
      ['Hydra / NG crane', 'Hydra: the older, cheaper pick-and-carry design used mostly in industry and by rental operators. NG (new generation): a safer, more stable design used on construction and infrastructure sites.'],
      ['Tower crane', 'A fixed crane with a tall mast used to build high-rise buildings.'],
      ['Slewing / heavy cranes', 'Truck-mounted, crawler and rough-terrain cranes whose boom rotates 360 degrees; larger capacities; where Chinese makers compete.'],
      ['CMCE', 'ACE\'s reporting segment: cranes, material handling (forklifts, telehandlers) and construction equipment (backhoe loaders, rollers, graders).'],
      ['CEV-V', 'Construction Equipment Vehicle emission norms, stage V; raised machine prices and led to pre-buying in FY25.'],
      ['Anti-dumping duty', 'An extra import duty on goods sold below fair value; DGTR recommended 25-52% on Chinese cranes, but it was not notified.'],
      ['AIF', 'Alternative investment fund: a pooled private fund (credit, equity or real estate); ~₹450 cr of ACE\'s treasury.'],
      ['Company EBITDA vs Screener EBITDA', 'The company\'s EBITDA includes other income (18.1% in FY26); Screener\'s, used in our model, excludes it (15.4%).'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['Turnaround rule', 'GAM Research house rule: when EPS breaks upward from a loss or near-zero level inside the window, start the own-multiple window at the break. It does not apply here.'],
      ['Regime-break rule', 'GAM Research house rule: when a stock re-rates inside its window, value it on the rule as written and show the post-break window as a flagged sensitivity.'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own median over the same window.'],
      ['Thin-peer rule', 'If fewer than three usable close peers exist, widen to the next group the market uses and show sub-sets as sensitivities.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+33%: infrastructure recovery; Sep-2021 QIP.',
  'ebitdaMargin@FY24': '13.9% from 10.2%: price, larger cranes, operating leverage.',
  'pat@FY24': '+90%: margin and volume (CMCE 11,643 units).',
  'sales@FY25': '+14%: pre-buying ahead of CEV-V emission norms (CMCE 13,360 units).',
  'sales@FY26': '-1%: CMCE volumes -19% to 10,853 after pre-buying; agri +9%; EPC "others" Rs77 cr.',
  'ebitdaMargin@FY26': '15.4%: held through the volume fall on price, mix and benign steel.',
  'otherIncome@FY26': 'Rs110 cr: interest Rs55 cr, fair-value gains Rs44 cr on a ~Rs1,370 cr treasury.',
  'otherIncome@Q4FY26': 'Negative: mark-to-market losses on the treasury in March 2026.',
  'sales@Q1FY27': '+20.5%: CMCE volumes +17%; ~10% price rises.',
  'pat@Q1FY27': '+22%: other income Rs55 cr (mark-to-market recovery).',
};

module.exports = { risks, glossary, statementNotes };
