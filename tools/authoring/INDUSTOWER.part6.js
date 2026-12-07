// Indus Towers report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./INDUSTOWER.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, tSep, fwdEvNow, fwdPe, shares, sectorMv, pc1, Q1 } = X;
const perCr = v => n1(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA
const upDown = price < buyBelow ? 'already below the BUY line' : `a ~${Math.round((1 - buyBelow / price) * 100)}% fall would make it a BUY`;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a dependable annuity, fully priced for slow growth; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's largest tower company (${n0(Q1.towers)} towers, ${n0(Q1.colos)} tenancies), controlled by and anchored on Airtel, earning ~54% EBITDA margins, with net cash before leases and a ₹14 dividend (~3.8% yield). EPS of ₹${F.eps.map(n1).join(' / ')} in FY27-29E on our numbers: barely growing, because new towers and batteries lift depreciation as fast as EBITDA.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdEvNow)}x FY28E EBITDA (EV incl. leases) and ${n1(fwdPe)}x FY28E EPS. The stock's own forward EV/EBITDA median since Apr-2021 is ${n1(OWN.med)}x; telecom peers trade ${pc1(sectorMv)} against their five-year medians, so we apply ${MULT.base}x to Sep-28E EBITDA (₹${n0(ebSep)} cr) less ₹${n0(-tSep)} cr of net debt incl. leases: {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}. The street median (₹${n0(medTp)}) leans on Nomura's 7.5x and older Buy notes.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', upDown],
      ['Vi draws its bank debt and rolls out mainly on Indus', 'Medium', 'Co-location additions above tower additions; incremental tenancy back above 1.5'],
      ['Jio renews without large exits', 'Medium', `Each 1% of EBITDA ≈ ₹${n0(ebSep / 100)} cr on Sep-28E ≈ ₹${perCr(ebSep / 100)} a share`],
      ['Maintenance capex falls back as the battery swap ends', 'Low-Medium', 'Quarterly maintenance capex back toward ~₹250 cr (from ~₹500 cr)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Renewal of 2016-17 contracts with deeper discounts (late 2026-early 2027)', 'Medium', 'Rent per tenant falls; our bear case gives {{scen.bear.tp|inr}}'],
      ['Jio moves tenancies away (MOSL models ~5k exits in 2HFY27; ~10% of Jio\'s Indus portfolio)', 'Medium', '~1% of tenancies'],
      ['Vi funding stalls; arrears return', 'Low-Medium', 'Provisions as in FY23 (₹5,308 cr); co-location growth stalls'],
      ['Vi and BSNL share towers (press reports; CEO would not comment)', 'Low', 'Lost Vi tenancies on overlapping sites'],
      ['Africa capex grows and earns less than India', 'Low-Medium', 'Debt-funded; rate cards not yet final'],
      ['Related-party terms tilt toward Airtel', 'Low-Medium', 'Airtel is 60% of revenue and the controlling owner'],
    ], source: 'GAM Research; Jefferies (14-Apr-2026); Motilal Oswal (28-Jul-2026); Q1FY27 call' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a quality-of-growth call.** Our Sep-28E EBITDA (₹${n0(ebSep)} cr) is close to the street; the market already pays ${n1(fwdEvNow)}x for it, near the stock's own post-2024 level. Each 0.5x on the multiple is ~₹${n0(ebSep * 0.5 / shares)} a share.`,
      '**What would change our mind:** a rising sharing factor (co-locations outgrowing towers for several quarters), a clean Jio renewal, or Vi\'s funded rollout landing on Indus; on the downside, deep renewal discounts or Vi arrears.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Sharing factor', v: '1.62', d: '1.81 in FY22; incremental ~1.37' },
      { k: 'Revenue per tenant', v: '₹41,082', d: 'per month, Q1FY27; ₹44,264 in FY22' },
      { k: 'Net cash before leases', v: '₹4,932 cr', d: 'Mar-26; lease liabilities ₹20,206 cr' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Macro tower', 'A full-size ground or rooftop tower that can carry several operators\' antennas.'],
      ['Lean tower', 'A light pole-type structure for dense urban areas; cheaper, lower rent.'],
      ['Co-location / tenancy', 'One operator renting space on one tower.'],
      ['Sharing (tenancy) factor', 'Co-locations ÷ towers: how many operators each tower carries on average.'],
      ['ARPT / revenue per sharing operator', 'Rent earned per tenant per month.'],
      ['Energy margin', 'Profit or loss on power and diesel billed through to tenants.'],
      ['Ind AS 116', 'The lease accounting standard: rents on leased land become depreciation and interest, not operating costs; future rents sit on the balance sheet as lease liabilities.'],
      ['EBITDAaL / pre-Ind AS EBITDA', 'EBITDA after lease payments: closer to the cash the towers earn after rent.'],
      ['Right-of-use (ROU) asset', 'The asset recorded for a lease; new leases are "ROU additions".'],
      ['Revenue equalisation', 'Booking rents with fixed escalations on a straight line over the contract, so early-year revenue is above cash received.'],
      ['Provision / write-back', 'A charge for rent that may not be collected / its reversal when the customer pays.'],
      ['AGR', 'Adjusted gross revenue: the base for licence fees and spectrum charges; Vi\'s disputed AGR dues were frozen and cut in 2025-26.'],
      ['EV/EBITDA', 'Market value plus debt (here including lease liabilities), less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': 'Bharti Infratel before the merger (Indus equity-accounted).',
  'sales@FY21': '+107%: Indus merged into Bharti Infratel in Nov-2020 (~4.5 months in FY21).',
  'sales@FY22': '+99%: first full year of the merged company.',
  'ebitda@FY23': '−35%: ₹5,308 cr provision for Vodafone Idea receivables (₹14,977 cr before it).',
  'pat@FY23': '−68%: Vi provision plus a ₹493 cr exceptional impairment of Vi revenue-equalisation assets.',
  'ebitda@FY24': 'Back to normal; record tower additions for Airtel (FY24 capex ₹9,698 cr).',
  'ebitda@FY25': '+42%: ₹5,077 cr write-back as Vi paid its arrears (₹15,573 cr before it).',
  'pat@FY25': 'Record ₹9,932 cr, flattered by the write-back.',
  'pat@FY26': '−28% reported; +13% excluding one-offs (company).',
  'ebitdaMargin@FY25': '69%: the write-back; ~52% underlying.',
  'ebitda@Q3FY25': '₹3,024 cr write-back in the quarter.',
  'capex@FY24': 'Tower build for Airtel\'s rollout.',
  'capex@FY26': '₹8,626 cr; maintenance capex ₹2,182 cr (battery replacement).',
  'cfo@FY25': '₹19,645 cr: Vi arrears collected.',
  'capex@FY27E': 'GAM: cash capex ~₹6,900 cr net + ~₹4,300 cr new leases (ROU additions).',
  'ebitda@FY27E': 'GAM: no Vi provisions or write-backs assumed.',
};

module.exports = { risks, glossary, statementNotes };
