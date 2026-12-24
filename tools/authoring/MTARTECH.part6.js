// MTAR Technologies report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./MTARTECH.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, n0, n1, price, OWN, MULT, ALT, altTp, epsSep, tpAt, rating, buyBelow, sellAbove, medTp, epsCagr, mcap, trailPe, hi52, lo52, BUS, Q1 } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a capable supplier riding a customer boom, priced near the top of its own history',
  blocks: [
    { callout: `**What you are buying:** a 55-year-old precision engineer with qualifications in nuclear, space and defence that few Indian firms have, and a 15-year position as a main supplier of fuel-cell hot boxes to Bloom Energy, whose data-centre demand is exploding. FY26: revenue ₹876 cr, profit ₹94 cr, ROE ${n1(A.roe[b])}%; order book ₹${n0(Q1.orderBook)} cr at Jun-2026. One customer is ${n1(BUS.topCustomer.shareFy26)}% of revenue.` },
    { callout: `**What you are paying:** ₹${n0(mcap)} cr, ${n1(trailPe)}x trailing EPS and ${n1(price / F.eps[1])}x our FY28E EPS (₹{{F.eps.1|num}}), for EPS growth of ~${Math.round(epsCagr)}% a year to FY29E. On the house rule (own median since 2021 × the defence sector's move) we pay ${MULT.base}x Sep-28E EPS: {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}. The post-2024 window gives ~₹${n0(altTp.postBreak)}; leaving out the FY24-25 dip years ~₹${n0(altTp.exDip)}; the brokers' 45-50x on our EPS ₹${n0(altTp.arihant)}-${n0(altTp.mosl)}; the DCF ₹${n0(X.mv('dcf').value)} (₹${n0(X.DCFALT.owc100d)} with 100-day working capital). Brokers' median target is ₹${n0(medTp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Phase 3 commissioned on time (Mar-2027) and FY28 orders delivered', 'Medium-high', 'Q3/Q4FY27 calls; capex and capitalisation'],
      ['Nuclear execution starting in H2FY27 as guided', 'Medium-high', 'Sector revenue in the Q2-Q4FY27 decks'],
      ['A second large customer (SLB data-centre, MNC aerospace volumes)', 'Medium', 'Order announcements with values; customer-concentration note in the FY27 AR'],
      ['Working capital holding near 100 days', 'Medium', 'Half-yearly balance sheet; customer advances'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Bloom pauses, re-sources or squeezes price (as in FY24-FY25)', 'Medium', 'Revenue flat, margins down 6-8 points, EPS halves: the bear case'],
      ['US data-centre capex slows or fuel cells lose share to gas turbines and grid power', 'Medium', 'Fewer FY28-29 orders; Phase 3 under-used'],
      ['Multiple compression from 60x+ forward', 'Medium-high', `At the bear multiple (${MULT.bear}x) on our base EPS the stock would be worth ~₹${n0(tpAt(MULT.bear))}`],
      ['Execution: three capacity projects and a data-centre facility at once', 'Medium', 'Delays push revenue out; capex overruns'],
      ['Working capital reverts', 'Medium', 'More debt; the Q1 cash flow was helped by advances'],
      ['Nuclear tenders slip (Mahi Banswara, new PFBRs)', 'Medium', 'Nuclear revenue after FY28 below our ₹300 cr'],
      ['US tariffs or export controls on Indian engineering exports', 'Low-medium', `${n0(BUS.exportShare.FY26)}% of revenue is exported, much of it to Bloom in the US (our inference)`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On the rule we would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers. Our own judgement is more cautious: the two reasonable variations of the window give a HOLD (~₹${n0(altTp.exDip)}) and a SELL (~₹${n0(altTp.postBreak)}), so we would add only on weakness; in the year to ${X.ASOF_TXT} the weekly close ranged from ₹${n0(lo52)} to ₹${n0(hi52)}.`,
      `**Biggest swing factor:** Bloom. Each 10x on Sep-28E EPS of ₹${n0(epsSep.base)} is ~₹${n0(Math.round(10 * epsSep.base / 10) * 10)} a share, but a repeat of FY24 would cut the EPS itself in half. The range (bear {{scen.bear.tp|inr}}, bull {{scen.bull.tp|inr}}) matters more than the point target.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Largest customer, FY26', v: `${n1(BUS.topCustomer.shareFy26)}%`, d: 'of revenue (AR note 40)' },
      { k: 'Order book, 30-Jun-2026', v: `₹${n0(Q1.orderBook)} cr`, d: '5.9x FY26 revenue' },
      { k: 'FY27 guidance', v: '+80%', d: 'EBITDA margin 24% ± 1 pt' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `median since 2021: ${n1(OWN.med)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Solid-oxide fuel cell (SOFC)', 'A device that turns natural gas, biogas or hydrogen into electricity electrochemically at high temperature, without burning it. Bloom Energy\'s product.'],
      ['Hot box', 'The insulated, high-temperature enclosure holding the fuel-cell stacks: the core assembly MTAR makes for Bloom.'],
      ['Behind the meter', 'Power generated on the customer\'s own site (e.g. a data centre) rather than bought from the grid.'],
      ['Fuel-handling machine, coolant channel', 'Equipment that loads and unloads fuel bundles in a pressurised heavy-water reactor; the pressure tubes that hold the fuel and coolant.'],
      ['PFBR', 'Prototype Fast Breeder Reactor at Kalpakkam (BHAVINI / IGCAR); MTAR supplied most of its core assemblies.'],
      ['Refurbishment', 'Replacing coolant channels and other parts of an operating reactor to extend its life.'],
      ['First article', 'The first part made to a new design, inspected by the customer before volume orders.'],
      ['NADCAP', 'Aerospace accreditation for special processes (heat treatment, plating, non-destructive testing).'],
      ['Ball screw, roller screw', 'Precision mechanisms that turn rotation into straight-line motion, used in actuators and machine tools.'],
      ['Order book', 'The value of orders received but not yet delivered.'],
      ['NWC days', 'Net working capital (inventory + receivables − payables and advances) expressed in days of revenue.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value plus net debt) ÷ EBITDA.'],
      ['DCF', `Discounted cash flow: future free cash flows discounted at the cost of capital (here ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+78%: first Bloom hot-box boom.',
  'ebitdaMargin@FY24': '19.4%: Bloom volumes paused while fixed costs stayed.',
  'pat@FY24': 'Halved: lower margin, higher depreciation and interest.',
  'cfo@FY22': '−₹30 cr: inventory build for Bloom and nuclear orders.',
  'sales@FY26': '+30%: clean energy +48% (₹615 cr), products −9%, A&D +11%.',
  'otherIncome@FY26': '₹19 cr (₹23 cr before the ₹3.8 cr exceptional charge): mostly a ₹20.7 cr forex gain.',
  'cfo@FY26': '₹197 cr: customer advances (other current liabilities ₹45 cr → ₹255 cr).',
  'sales@Q1FY27': '+130%: products ₹100 cr (4.7x), fuel cells 2.1x; nuclear only ₹3 cr.',
  'interest@Q1FY27': '₹16 cr: debt ₹424 cr at Jun-2026, incl. non-fund-based charges.',
  'sales@FY27E': 'GAM: +80% guidance; clean ₹877 cr, products ₹380 cr, A&D ₹210 cr, nuclear ₹110 cr.',
  'sales@FY28E': 'GAM: Phase 3 capacity and FY28-delivery orders.',
  'ebitdaMargin@FY29E': 'GAM: 25%, below the FY23 peak of 26.8%.',
};

module.exports = { risks, glossary, statementNotes };
