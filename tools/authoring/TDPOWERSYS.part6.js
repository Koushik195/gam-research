// TD Power Systems report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./TDPOWERSYS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, MULT, ALT, altTp, rating, epsCagr, medTp, mv, Q1, OWN, OWN12 } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good business in a boom, at a price that needs the boom to last and capacity to double',
  blocks: [
    { callout: `**What you are buying:** a qualified, low-cost generator maker embedded with the world's gas-engine and turbine makers at the moment they are all short of capacity: revenue +45% in FY26 and +72% in Q1FY27, ROE ~25-29%, net cash, a clean audit, and an option on >100 MW generators. Its weak points: a price-taker, ten customers at 84% of revenue, demand tied to US data-centre power, and cash that lags profit.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year to FY29E, which already assumes capacity rises well beyond FY28's ~₹3,200 cr. Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A funded capacity plan to ₹4,000 cr plus with order cover from OEM agreements', 'Medium-high', 'Q2FY27 call; capex and timelines'],
      ['A signed >100 MW generator partnership with a credible ramp from CY28', 'Medium', 'Announcement; customer names; capex'],
      ['Receivables falling as a share of revenue (cash conversion above 70% of profit)', 'Low-medium', 'Half-year balance sheet'],
      ['Margin above 20% on mix and price clauses (Anand Rathi\'s view)', 'Medium', 'Quarterly gross margin'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['US data-centre power ordering slows; OEM slot agreements prove soft', 'Low-medium near term, higher by FY29', 'Orders and the multiple fall together: the bear case ({{scen.bear.tp|inr}})'],
      ['Copper and freight squeeze gross margin before price clauses catch up', 'Medium', 'Each point of EBITDA margin ≈ 5% of FY28E EPS'],
      ['Capacity or labour ramp (1,750 to 2,600 people) delays deliveries', 'Medium', 'Revenue slips; late delivery carries penalties (Q4FY26 Turkey)'],
      ['Working capital keeps rising; more equity needed', 'Medium', `QIP of up to ₹600 cr already approved (~${n1(X.qipDil)}% dilution at the 30-Sep price)`],
      ['Customer concentration: one OEM shifts volumes to another supplier', 'Low-medium', 'Top ten customers 84% of revenue'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** SELL. The business case is good and the earnings forecasts (ours and the street's) are similar; the disagreement is the price. At ₹${n0(price)} the stock trades at ${n1(price / F.eps[1])}x FY28E against a ${n1(OWN.med)}x median since Apr-2021 and ${n1(OWN12.med)}x even in the last twelve months. Our rule target is {{dcf.tp|inr}}; the value we would underwrite, accepting the re-rating, is ₹${n0(altTp.last12)}. The street median is ₹${n0(medTp)}. We would revisit near ₹${n0(X.buyBelow)} (our BUY line on the rule target), or on a funded capacity plan that moves FY29-30 earnings well above our numbers.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Generator (AC)', 'A machine that turns the rotation of an engine or turbine into alternating-current electricity.'],
      ['Prime mover', 'The engine or turbine that drives the generator (gas engine, gas turbine, steam turbine, hydro turbine).'],
      ['OEM', 'Original equipment maker: here the engine and turbine makers that buy TD Power\'s generators and sell the complete set.'],
      ['MVA / MW', 'Megavolt-amperes / megawatts: measures of a generator\'s size.'],
      ['2-pole generator', 'A high-speed generator, usually paired with a steam or gas turbine.'],
      ['Behind-the-meter power', 'Power generated on site (e.g. at a data centre) rather than bought from the grid.'],
      ['Combined cycle', 'Using a gas turbine\'s exhaust heat to raise steam for a steam turbine, adding power without extra fuel.'],
      ['Deemed exports', 'Domestic sales that count as exports (e.g. to a customer who exports the finished set or an export-oriented project).'],
      ['Order inflow / order book', 'New orders won in a period / orders won but not yet delivered at a date.'],
      ['Price-variation clause', 'A contract term that adjusts the price for changes in raw-material costs (copper, steel).'],
      ['Liquidated damages (LD)', 'A penalty paid to a customer for late delivery.'],
      ['Preferential issue / QIP', 'New shares sold to named investors (here promoters) / to institutions through a qualified institutions placement.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income; the company\'s figure includes other operational income).'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own five-year median.'],
      ['Regime break', 'A lasting change in how the market values a stock (here the 2023-26 re-ratings), which makes long-window medians mix regimes.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY18': 'Loss year; FY15-FY18 were losses on Screener.',
  'sales@FY22': '+34%: exports recover after COVID.',
  'ebitdaMargin@FY23': '+9%; EBITDA margin 15% from 12%: operating leverage begins.',
  'sales@FY25': '+28%; order inflow +41% to ₹1,478 cr.',
  'sales@FY26': '+45%: gas-engine and gas-turbine generators for US data-centre power; exports 84% of revenue; order inflow ₹2,239 cr.',
  'eps@FY26': 'Pro forma ₹7.62 on 31.37 cr shares after the Sep-2026 preferential allotment; reported ₹7.64 (split-adjusted).',
  'cfo@FY26': '₹129 cr against ₹239 cr profit: receivables +70% to ₹742 cr, inventory +34%.',
  'capex@FY26': '₹104 cr of PP&E additions as capacity expands.',
  'opm@Q4FY26': 'Company-basis EBITDA margin 17.4%: a large delay penalty on a Turkish contract (company: one-off).',
  'sales@Q1FY27': `₹${n0(Q1.revenue)} cr, +72%: 320 generators executed.`,
  'pat@Q1FY27': `₹${n1(Q1.pat)} cr, +72%, a record quarter.`,
};

module.exports = { risks, glossary, statementNotes };
