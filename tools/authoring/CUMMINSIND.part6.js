// Cummins India report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./CUMMINSIND.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, n0, n1, b, price, OWN, MULT, ALT, altTp, rating, buyBelow, sellAbove, epsCagr, medTp } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a better business than five years ago, at a price that leaves no room for the cycle',
  blocks: [
    { callout: `**What you are buying:** India's leading engine and genset franchise, 51% owned by Cummins Inc., debt-free with ~₹4,500 cr of cash and investments, ~30% ROE, a 70-77% dividend payout, a service network that earns on every engine it has sold, and a leading position in data-centre backup power.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year. Before FY24 the market paid ~20x for this company; it now pays more than twice that. Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Gross margin back above 36% by Q4FY27 as price increases stick', 'Medium', 'Quarterly gross and EBITDA margins; further price increases'],
      ['Data-centre demand extends into FY29 with local QSK78/95 capacity', 'Medium', 'Data-centre share of power generation; capacity announcements'],
      ['Distribution sustains 20%+ as the CPCB IV+ fleet leaves warranty', 'Medium-high', 'Quarterly distribution growth'],
      ['GAM Research adopts the post-break window for re-rated stocks', 'n.a.', `Post-Apr-2024 window gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)}: a HOLD, not a SELL`],
      ['A de-rating that brings the price near our base', 'n.a.', `We would turn positive below ₹${n0(buyBelow)} (BUY threshold on our target)`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Data-centre ordering pauses after the FY26-27 burst', 'Medium', 'Power generation growth halves; the bear case ({{scen.bear.tp|inr}})'],
      ['Commodity inflation not recovered; competition in CPCB IV+ and high horsepower', 'Medium', `Each point of EBITDA margin ≈ ${Math.round(F.sales[1] / 100 * 0.76 / X.shares / F.eps[1] * 100)}% of FY28E EPS`],
      ['Parent takes more value (royalty, support services, group sourcing)', 'Medium', 'Margin dilution not visible in disclosed segments'],
      ['Leadership transition after the MD\'s exit', 'Low-medium', 'Execution and pricing discipline'],
      ['Energy transition away from diesel backup (batteries, gas, grid reliability)', 'Low (to FY29)', 'Long-term growth and terminal value'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating} on the house rule, with a clear flag. Cummins India is a good company that has become a better one: higher margins, a growing service annuity and a strong position in data centres. But the rule's ${n1(OWN.med)}x median includes two years when the market paid ~20x, and the stock's own re-rating (+${Math.round(X.dr5.CUMMINSIND)}% above its five-year median trailing P/E, while the peers sit ${Math.abs(X.sector5).toFixed(1)}% below theirs) is the bet. On the post-Apr-2024 window the value is ₹${n0(altTp.postBreak)}, about today's price; the street's ₹${n0(medTp)} needs both higher EPS and 50x+. We would sell above ₹${n0(sellAbove)} and buy below ₹${n0(buyBelow)} on our target.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Genset', 'Generator set: an engine coupled to an alternator, used for backup or prime power.'],
      ['CPCB IV+', 'Central Pollution Control Board emission norms for gensets up to 800 kW, in force from 1-Jul-2023; they require electronic engines and exhaust after-treatment.'],
      ['HHP / MHP / LHP', 'High, medium and low horsepower engine ranges; HHP (above 500 on the company cut-off) serves data centres and large buildings.'],
      ['QSK60 / QSK78 / QSK95', 'Cummins engine families named after their displacement in litres; large gensets for data centres.'],
      ['Distribution business', 'Parts, service contracts, overhauls, rebuilds, retrofits and monitoring for installed engines.'],
      ['GOEM', 'Genset original-equipment manufacturer: assembles Cummins engines into gensets.'],
      ['Hyperscaler / colocation', 'Very large cloud operators / data centres that rent space and power to many tenants.'],
      ['Royalty / support services', 'Fees paid to Cummins Inc. for technology and group services.'],
      ['Related-party transaction (RPT)', 'A transaction with a group company; large ones need shareholder approval each year.'],
      ['BESS', 'Battery energy storage system.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own median over the window.'],
      ['Regime break', 'A lasting change in how the market values a stock (here the FY24 re-rating), which makes a long historical median less representative.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '-16%: COVID lockdowns; domestic power generation -22%.',
  'sales@FY22': '+42%: recovery; power generation +77%, exports +40%.',
  'ebitdaMargin@FY24': 'Step-up to ~20%: CPCB IV+ pricing (from 1-Jul-2023) and better mix.',
  'pat@FY24': '+40%: margin step-up on +16% revenue.',
  'sales@FY26': '+17%: power generation +24% (data centres 30-35%), distribution +22%, industrial -1%, exports +12%.',
  'otherIncome@FY26': 'Includes the JV/associate share (₹266 cr) and net exceptional items (-₹82 cr: labour codes -₹94 cr, subsidiary-sale gain ₹13 cr).',
  'pat@FY26': '+18%; before the exceptional items ~+21%.',
  'otherIncome@Q3FY26': '₹46 cr: after the ₹94 cr labour-code exceptional charge (Screener nets exceptional items into other income).',
  'pat@Q3FY26': 'Lower on the labour-code charge.',
  'opm@Q1FY27': '18.0%: gross margin 33.5% (37.0% a year earlier) on commodity, freight and supplier-labour costs; employee-cost true-up.',
  'sales@Q1FY27': '+18%: power generation +35% (data centres 40%), distribution +14%, exports flat.',
};

module.exports = { risks, glossary, statementNotes };
