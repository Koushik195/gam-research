// Triveni Turbine report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./TRITURBINE.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, MULT, ALT, altTp, rating, epsCagr, medTp, mv, Q1 } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a quality niche franchise at a fair price, if orders come back',
  blocks: [
    { callout: `**What you are buying:** one of the world's two largest makers of sub-100 MW industrial steam turbines, with ~20% EBITDA margins, ROE in the high 20s, no debt and ~₹970 cr of treasury; exports at 58% of revenue; an aftermarket business whose order book just doubled; and options on US power, geothermal and CO2-based storage. Family-run, no pledges.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year from FY26 to FY29E. That needs order intake, flat for five quarters, to grow again from H2FY27. Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Quarterly order intake back above ₹700 cr with domestic orders recovering', 'Medium', 'Q2-Q3FY27 order booking; H1 enquiry book'],
      ['First US product orders (combined-cycle, data-centre power)', 'Medium', 'Order announcements; US enquiry conversion'],
      ['Gross margin back above 50% once NTPC ends and exports ship', 'Medium-high', 'Q3-Q4FY27 margins'],
      ['CO2 energy-storage pilot validates and leads to repeat orders', 'Low-medium', 'NTPC commissioning; tenders'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Orders stay flat into FY28 (India weak, Middle East disrupted)', 'Medium', 'Revenue growth halves: the bear case ({{scen.bear.tp|inr}})'],
      ['Margins stay near 18-19% as competition and domestic mix persist', 'Medium', 'Each point of EBITDA margin ≈ 5% of FY28E EPS'],
      ['US subsidiary keeps losing money; certification slower', 'Medium', 'Small in rupees, large for the growth story'],
      ['Receivables stay high; cash conversion weak', 'Medium', 'Lower treasury income; quality questions'],
      ['The multiple reverts to the FY22-23 level (~28x)', 'Low-medium', `Pre-break window gives ₹${n0(altTp.preBreak)}`],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** BUY, but a cautious one. The stock has fallen from ₹687 (5-Jun) to ₹${n0(price)} and now trades at ${n1(price / F.eps[1])}x our FY28E EPS, below its own five-year forward-P/E median (${n1(X.OWN.med)}x) and below every broker's target (median ₹${n0(medTp)}). The upside to {{dcf.tp|inr}} is only one point above our BUY line, the pre-re-rating window gives a SELL (₹${n0(altTp.preBreak)}) and the DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) covers well under the price. We would add on evidence that orders are growing again (Q2-Q3FY27) and would not chase the stock above ₹${n0(X.sellAbove)}.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Steam turbine', 'A machine that turns steam from a boiler into rotating power, usually to drive a generator.'],
      ['Back-pressure / condensing turbine', 'Back-pressure turbines pass exhausted steam on to a process (co-generation); condensing turbines maximise power by condensing it.'],
      ['Co-generation', 'Producing power and process heat from the same fuel, e.g. in sugar mills and paper plants.'],
      ['Waste-heat recovery (WHR)', 'Using hot exhaust gases (steel, cement) to raise steam and generate power.'],
      ['API drive turbine', 'A turbine built to American Petroleum Institute standards to drive pumps and compressors in refineries.'],
      ['Aftermarket', 'Spares, service, upgrades and refurbishment after the original sale, including other makers\' machines.'],
      ['Refurbishment', 'Rebuilding or upgrading an existing turbine or compressor to extend its life or raise efficiency.'],
      ['Combined cycle / bottoming cycle', 'Using a gas turbine\'s hot exhaust to raise steam for a steam turbine, adding power without extra fuel.'],
      ['ORC', 'Organic Rankine Cycle: a turbine running on an organic fluid instead of steam, to make power from low-temperature heat.'],
      ['CO2-based energy storage', 'Storing energy by compressing and liquefying CO2, then expanding it through a turbine (Energy Dome technology).'],
      ['Order booking / order book', 'New orders won in a period / orders won but not yet delivered at a date.'],
      ['Enquiry book', 'The value (in GW) of live customer enquiries the company is bidding for.'],
      ['FOB', 'Free on board: the customer pays freight from the port of shipment.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income; Triveni\'s own figure includes other income).'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own five-year median.'],
      ['Regime break', 'A lasting change in how the market values a stock (here the 2023-24 re-rating), which makes long-window medians mix two regimes.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '-14%: COVID; domestic projects deferred.',
  'otherIncome@FY22': 'Includes the ₹198 cr exceptional gain from the GE settlement (Sep-2021).',
  'pat@FY22': 'Inflated by the GE settlement gain; ~₹122 cr before it.',
  'sales@FY23': '+46%: first full year selling up to 100 MW alone after the GE split; exports more than doubled.',
  'pat@FY23': 'Down on FY22 only because of the one-off; up ~58% underlying.',
  'sales@FY24': '+33%: exports +38%, aftermarket +31%.',
  'ebitdaMargin@FY25': '21.9%, the best in the period: aftermarket 32% of revenue and exports 48%.',
  'sales@FY26': '+9%: exports +30%, domestic −11%, aftermarket −7% (Middle East deferrals); NTPC CO2-storage order at near-zero margin.',
  'otherIncome@FY26': 'Net of the ₹15.7 cr labour-code exceptional charge (reported other income ₹76.5 cr).',
  'cfo@FY26': '₹111 cr: receivables rose to ₹639 cr (84 days) on year-end billing of large projects.',
  'opm@Q1FY27': '12%: domestic-heavy mix, near-zero-margin NTPC order, deferred exports, US subsidiary loss.',
  'pat@Q1FY27': `₹${n0(Q1.pat)} cr, −21% YoY; other income ₹28 cr held up PBT.`,
  'sales@Q4FY26': '₹680 cr: record quarter; exports 60% of revenue.',
};

module.exports = { risks, glossary, statementNotes };
