// FACT report, part B: merges FACT.part2-5.js (built on FACT.ctx.js) and adds the cover, verdict, glossary and
// statement notes. Written as of 30-Sep-2026 (Q1FY27 basis). Prose numbers come from research/company.json,
// deep.json, segments.json and the built model; forecast and valuation figures are live tokens ({{...}}).
const X = require('./FACT.ctx');
const P2 = require('./FACT.part2'), P3 = require('./FACT.part3'), P4 = require('./FACT.part4'), P5 = require('./FACT.part5');
const { F, V, A, AS, BS, C, n0, n1, n2, price, sh, mcap, rating, buyBelow, sellAbove, ruleText, FM, peMult, epsSep28, b, tpRaw, upRaw, pc1, bvps26, holdPe, goiInt, sharesActual } = X;
const { restrTp, bestTp } = P5;

const cover = {
  headline: 'A Government rescue priced in, a loss-making business underneath: initiate with SELL',
  lead: `FACT is the Government's 90%-owned fertiliser maker in Kochi. It sells record volumes of its Factamfos complex fertiliser but earns almost nothing on them: EBITDA was ₹${n0(A.ebitda[b])} cr in FY26 on ₹${n0(A.sales[b])} cr of revenue, and ~₹${goiInt} cr a year of interest on an overdue Government loan turns that into a loss (₹${n0(-A.pat[b])} cr in FY26, ₹62 cr in Q1FY27 alone). At ₹${n0(price)} the market value is ₹${n0(mcap)} cr, ${n1(price / bvps26)}x book. We forecast EPS of ₹{{F.eps.1|n2}} in FY28E and value it at ${peMult}x Sep-28E EPS: {{dcf.tp|inr}}, {{dcf.upside|chg}}. Even a full loan write-off and a sale of every acre at 2019 prices gives ~₹${n0(bestTp)}.`,
  arguments: [
    { h: 'The business earns close to nothing', p: `Fertiliser is 99.6% of revenue. The Government sets the subsidy and guides the farm price; FACT buys sulphur, acid and LNG at world prices. Segment margin fell from 20% (FY23) to 5.9% (FY26); company EBITDA margin was ${n1(A.ebitdaMargin[b])}% in FY26 and negative in Q1FY27, when plants then shut for want of raw materials.` },
    { h: 'The Government loan eats the rest', p: `₹${n0(BS.goiLoan)} cr of loan plus ₹${n0(BS.goiAccruedInterest)} cr of unpaid interest at 13.5%, growing ~₹${goiInt} cr a year. A restructuring has been "under consideration" since at least 2019; a ~₹438 cr penal-interest claim was reported on 2-Sep-2026. With the loan restructured, Sep-28E EPS would be ~₹${n2(X.epsRestr)}, worth ~₹${n0(restrTp)} at ${peMult}x.` },
    { h: 'The land is real but small next to the price', p: `${n0(X.acres)} acres, much of it under plants or pledged. At the 2019 Kerala prices (₹${n2(X.landAvg)}-${n2(X.landTop)} cr an acre) all of it is worth ₹${n0(X.landValAvg)}-${n0(X.landValTop)} cr, ${n1(X.landValTop / mcap * 100)}% of the market value at most.` },
    { h: 'A price set by 1% of the shares', p: 'Government entities hold 99%; FIIs and DIIs 0.23%; no broker covers the stock and there are no earnings calls. The price can stay far from value for a long time, and the 25% public-shareholding rule means the Government may one day have to sell.' },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'RED' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): how long the post-June plant shutdowns lasted and what they cost.',
    'Government decision on the financial restructuring (interest write-off, part conversion to equity) and on the ~₹438 cr penal-interest claim: the main upside risk to our view.',
    'Commissioning of the 1,650 t/day NP plant (expected in 2026) and its first quarters of output.',
    'Any Cabinet decision on the ₹6,350 cr CAPEX 2.0, a land sale, or a Government offer for sale to raise public shareholding.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a thin-margin PSU priced as if it will be rescued',
  blocks: [
    { callout: `**What you are buying:** an 80-year-old fertiliser maker in Kochi with a good regional brand, record volumes, a new NP plant on the way and 1,500 acres of land, that earns a 1-4% margin, owes the Government ₹${n0(BS.goiTotal)} cr at 13.5% and is run by the Department of Fertilizers, which owns 90%.` },
    { callout: `**What you are paying:** ₹${n0(price)}, or ${n1(price / bvps26)}x book and ${n0(price / epsSep28)}x our Sep-28E EPS of ₹${n2(epsSep28)}. On the method the published fertiliser reports use, the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}); unrounded, ₹${n2(tpRaw)} (${pc1(upRaw)}). With the loan restructured and the land sold it would be ~₹${n0(bestTp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Government writes off the loan interest and converts part of the loan into equity', 'Low-medium', `Department of Fertilizers / Cabinet decision. Worth ~₹${n2(X.epsUpliftRestr)} of EPS and ~₹${n0(restrTp - V.tp)} a share at ${peMult}x`],
      ['Margins back to FY24 (~7%) on normal input prices and a full NP plant', 'Medium', 'Quarterly EBITDA above ~₹100 cr; bull case {{scen.bull.tp|inr}}'],
      ['A large, approved land sale with proceeds kept by FACT', 'Low', 'Cabinet approval; 2019 prices value all the land at ~₹40-45 a share after tax'],
      [`A much lower price: below ~₹${n0(sellAbove)} (HOLD) or ~₹${n0(buyBelow)} (BUY) on our target`, 'Very low', `Book value is ₹${n2(bvps26)} a share`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Risks to our SELL and what would make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Upside: the market keeps valuing FACT on scarcity and hope, not earnings', 'High', 'The stock has traded at hundreds of times forward EPS since 2023; the SELL can be early for a long time'],
      ['Upside: restructuring plus a land deal plus a Government push for fertiliser self-sufficiency', 'Low-medium', `Best case we can build ~₹${n0(bestTp)}, still far below the price`],
      ['Downside: West Asia supply squeeze lasts; plants run below capacity', 'Medium', 'Bear case {{scen.bear.tp|inr}}; more losses add to the Government debt'],
      ['Downside: penal interest at 16.25% enforced', 'Low-medium', `₹${n0(C.goiLoan.contingentPenal)} cr already in contingent liabilities; ~₹438 cr reported in Sep-2026`],
      ['Downside: Government offer for sale to reach 25% public shareholding', 'Medium (timing unknown)', 'Supply many times the current float'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating does not depend on the multiple.** Every reading of the house rule we tried gives a SELL except the post-2023 window, which only restates the price over near-zero EPS. A HOLD at today's price would need ${n0(holdPe)}x Sep-28E EPS.`,
      '**Biggest swing factors:** the Government loan (~₹239 cr a year of interest) and the EBITDA margin (each point is ~₹68 cr of FY28E EBITDA).',
      '**What we could be wrong about:** we have no guidance, no calls and no broker work to test against; the scanned quarterly results do not give segment detail we could use; and in a stock 99% held by the Government, the market price may never approach a fundamental value.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'EBITDA margin, FY26', v: `${n1(A.ebitdaMargin[b])}%`, d: '17% in FY21; 4% assumed in FY28E' },
      { k: 'Government loan + interest', v: `₹${n0(BS.goiTotal)} cr`, d: `+~₹${goiInt} cr a year at 13.5%` },
      { k: 'Price to book', v: `${n1(price / bvps26)}x`, d: `Book ₹${n2(bvps26)} a share` },
      { k: 'Sep-28E EPS', v: `₹${n2(epsSep28)}`, d: `FY26 ₹${n2(A.eps[b])}; Q1FY27 ₹${n2(C.q1fy27.eps)}` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Factamfos (NP 20:20:0:13)', 'FACT\'s complex fertiliser: 20% nitrogen, 20% phosphate, no potash, 13% sulphur'],
      ['Ammonium sulphate', 'A straight fertiliser supplying nitrogen and sulphur'],
      ['Caprolactam', 'Raw material for nylon; FACT\'s plant did not run in FY26'],
      ['NBS', 'Nutrient Based Subsidy: a per-kg subsidy on N, P, K and S in non-urea fertilisers, set each season'],
      ['DBT', 'Direct Benefit Transfer: subsidy paid to the company only when a farmer buys at a point-of-sale device'],
      ['Plan loan', 'A Government of India loan to a state-owned company; FACT\'s ₹1,000 cr loan of March 2016 at 13.5%'],
      ['Penal interest', 'Extra interest (here up to 16.25%) the Government may charge if the loan is not repaid on time'],
      ['LSTK', 'Lump-sum turnkey: one contractor builds the whole plant for a fixed price'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income'],
      ['Sep-28E EPS', 'Half of FY28E EPS plus half of FY29E EPS: the next-twelve-month earnings an investor will look at in September 2027'],
      ['Trough year', 'A year whose forward EPS is at or below zero, or under half the best EPS of the previous three years; left out of the P/E median'],
      ['Offer for sale (OFS)', 'A sale of existing shares by the promoter (here the Government) through the stock exchange'],
      ['ROCE', 'Return on capital employed: operating profit as a % of equity plus debt'],
    ], source: 'GAM Research' } },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.fertiliser, P3.projects, P3.land, P3.moat, p.financials, p.capital, P3.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P4.street, P5.valuation, risks, p.statements, glossary],
  statementNotes: {
    'otherIncome@FY19': 'Land sale to BPCL (150.9 acres).',
    'otherIncome@FY20': 'Land sale to the Government of Kerala (~₹970 cr).',
    'pat@FY20': 'Record profit on land gains.',
    'pat@FY23': 'Peak operating year: fertiliser result ₹1,087 cr.',
    'pat@FY24': '−79%: fertiliser margin 17%, caprolactam loss ₹170 cr.',
    'sales@FY25': '−20%: caprolactam idle; fertiliser revenue ₹4,036 cr.',
    'sales@FY26': '+41%: record Factamfos and ammonium sulphate sales.',
    'pat@FY26': 'Loss: sulphur and acid costs; ₹21 cr from a subsidy estimate change.',
    'cfo@FY26': 'Negative: inventory and dealer-stock subsidy up, payables down.',
    'ebitdaMargin@FY26': '1.2%, the lowest since FY19.',
    'pat@Q3FY26': 'Loss of ₹68 cr.',
    'pat@Q1FY27': 'Loss of ₹62 cr; plants later shut for want of raw materials.',
    'pat@FY27E': 'GAM: Q1 loss and shutdowns; interest ~₹255 cr.',
    'pat@FY28E': 'GAM: NP plant ramps up; margin 4%.',
    'pat@FY29E': 'GAM: margin 4.5%; tax 25%.',
  },
};
