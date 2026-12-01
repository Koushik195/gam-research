// Mangalore Refinery & Petrochemicals report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./MRPL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, ndSep, fwdEvNow, fwdPe, shares, eptAvg } = X;
const perK = v => n1(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good refinery with a leveraged balance sheet, priced for margins it has rarely kept; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** one complex 15 MMTPA coastal refinery run above nameplate, a polypropylene unit and an aromatics complex, a young retail network, ~₹${n0(X.netDebt26)} cr of net debt and an ONGC parent that also controls the board. Earnings are the refining margin: EPS was ₹0.3 in FY25 and ₹11.0 in FY26 (₹14.8 before a tax one-off); we forecast ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E on ₹3,300-3,400 of EBITDA per tonne, the FY22-26 average (₹${n0(eptAvg)}).` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E core EBITDA, against an own forward median of ${n1(OWN.med)}x since 2021 and a refining sector trading below its five-year averages. On ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr) less ~₹${n0(ndSep)} cr of net debt the equity is worth {{dcf.tp|inr}}. The debt is why the answer moves so much: each 0.5x on the multiple is ~₹${n0(0.5 * ebSep / shares)} a share. The street (median ₹${n0(medTp)}) uses 5-6.7x and adds ₹23-33 a share of chemicals and retail options.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low', `The stock would have to fall ~${Math.round((1 - buyBelow / price) * 100)}%`],
      ['Cracks stay high and SAED is withdrawn (PL Manthan: US$10/bbl GRM, ~₹8,000-9,600 cr EBITDA)', 'Low-Medium', 'Export-duty notifications; Singapore diesel and petrol cracks; MRPL\'s implied GRM each quarter'],
      ['Working capital unwinds as crude falls, cutting debt by ₹3,000-5,000 cr', 'Medium', 'Inventories (₹14,428 cr at Mar-26) and borrowings in the half-yearly balance sheet'],
      ['Phase IV sanctioned with sensible economics', 'Low', 'Board approvals; project cost per tonne; ONGC group funding'],
      ['Independent directors appointed; GRM disclosure restored', 'Medium', 'Board notices; quarterly releases'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Cracks normalise to FY25 levels (GRM ~US$4-5/bbl)', 'Medium', `Each ₹500/t of EBITDA ≈ ₹${n0(500 * 18 / 10)} cr (₹${perK(900)} a share at ${MULT.base}x); FY25 EBITDA was ₹2,306 cr`],
      ['Crude stays above US$100: more working capital and debt', 'Medium', 'Each ₹1,000 cr of extra net debt is ~₹6 a share'],
      ['Windfall duties kept or raised', 'High', 'Caps the upside the 2026 cracks would otherwise give'],
      ['Unplanned outage or a longer shutdown (single site)', 'Low-Medium', '1 MMT ≈ ₹340 cr of EBITDA'],
      ['Rupee: dollar ECBs and FCTLs; forex losses run through EBITDA', 'Medium', '₹1,070 cr forex loss in FY26 (₹610 cr in Q4FY26)'],
      ['Contingent claims (customs on reformate ₹617 cr; excise ₹498 cr)', 'Low', 'One-off cash outflows'],
      ['ONGC/HPCL sell down to meet minimum public shareholding', 'Low-Medium', 'Supply overhang on an 11.4% float'],
    ], source: 'GAM Research; AR FY26' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would move to HOLD if the price fell below ~₹${n0(sellAbove)}, and to BUY below ~₹${n0(buyBelow)}**, on today's numbers.`,
      `**This is a margin-durability and leverage call, not a near-term earnings call.** Our FY28E EBITDA (₹${n0(F.ebitda[1])} cr) is within ~2% of PL's. The gap to the street is the multiple (we derive ${MULT.base}x; the street uses 5-6.7x) and the options we leave out. The bull multiple (${MULT.bull}x, no sector move) with ~₹4,300/t of EBITDA gives {{scen.bull.tp|inr}}.`,
      '**What would change our mind:** evidence that the 2026 crack spike is structural and reaches MRPL after duties (two or three quarters of EBITDA above ~₹4,500/t), a sharp fall in debt as crude eases, or a much lower price.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Refinery utilisation FY26', v: '111.8%', d: '16.8 MMT processed on 15 MMTPA' },
      { k: 'EBITDA per tonne FY22-26', v: '₹1,270-4,730', d: `average ₹${n0(eptAvg)}` },
      { k: 'Net debt Mar-26', v: `₹${n0(X.netDebt26)} cr`, d: '~1x equity; half the market value' },
      { k: 'Price ÷ FY28E core EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['GRM', 'Gross refining margin: value of products made less the cost of crude, in US$ per barrel. MRPL stopped reporting it in Q3FY26.'],
      ['Crack spread', 'Price of a product (diesel, petrol) less the price of crude, in US$ per barrel.'],
      ['SAED', 'Special additional excise duty: a windfall levy the Government places on fuel exports when cracks are very high.'],
      ['Throughput', 'Crude processed by the refinery in a period (million tonnes, MMT). MMTPA = million tonnes a year of capacity.'],
      ['Nelson complexity', 'An index of how many and how sophisticated a refinery\'s secondary units are; higher means it can turn cheaper crude into more valuable products.'],
      ['OMC', 'Oil marketing company: IOC, BPCL and HPCL, the state-owned fuel retailers. MRPL sells to them in bulk.'],
      ['EBITDA per tonne', 'EBITDA ÷ crude throughput: our stand-in for GRM less operating costs.'],
      ['EV / core EV', 'Enterprise value: market value of equity plus borrowings (incl. leases) less cash and investments.'],
      ['EV/EBITDA', 'Enterprise value ÷ EBITDA; one-year forward = on the next full year\'s EBITDA.'],
      ['Trough year', 'A year whose forward earnings are a loss or below half the best of the previous three; left out of the multiple history (FY25 for MRPL).'],
      ['Sector move', 'How far peers\' multiples sit above or below their own five-year medians at the valuation date.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the year our 12-month target looks through.'],
      ['ECB', 'External commercial borrowing: foreign-currency loans; MRPL uses them for working capital.'],
      ['MAT credit', 'Minimum alternate tax paid in earlier years that can be set off later; MRPL wrote most of it off in FY26 when it moved to the lower tax rate.'],
      ['OMPL', 'ONGC Mangalore Petrochemicals: the aromatics company MRPL bought out (2021) and merged (2022).'],
      ['WACC', 'Weighted average cost of capital: the blended cost of debt and equity used to discount cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY20': 'Loss of ₹4,043 cr: GRM −US$0.2/bbl.',
  'pat@FY21': 'Loss of ₹765 cr; GRM US$3.9/bbl.',
  'capex@FY21': 'Includes buying ONGC\'s 49% of OMPL (₹6,858 cr capex and long-term investment, AR).',
  'sales@FY22': '+118%: crude price recovery.',
  'ebitda@FY23': 'GRM US$9.9/bbl (Ukraine-war cracks).',
  'ebitda@FY24': 'Record ₹7,857 cr; GRM US$10.4/bbl.',
  'ebitda@FY25': '₹2,306 cr: GRM collapsed to US$4.5/bbl. The trough year in our valuation.',
  'pat@FY25': '₹56 cr.',
  'ebitda@FY26': '₹6,330 cr; GRM US$9.2/bbl; Phase-II shutdown in May-June 2025; ₹1,070 cr forex loss inside.',
  'pat@FY26': '₹1,925 cr after a ~₹661 cr one-off deferred-tax charge (move to the 25.17% regime).',
  'ebitda@Q4FY26': 'After a ₹610 cr forex loss (PL).',
  'pat@Q4FY26': '₹117 cr: forex loss and a 91% tax rate (deferred-tax reset).',
  'otherIncome@Q1FY27': 'Includes ~₹470 cr exceptional income from prior-period product price revisions (PL).',
  'pat@Q1FY27': '₹946 cr; ~₹560 cr before the exceptional income (PL); tax 24.7%.',
};

module.exports = { risks, glossary, statementNotes };
