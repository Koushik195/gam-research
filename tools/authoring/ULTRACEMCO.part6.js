// UltraTech report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./ULTRACEMCO.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, bld, shares, Q1, nd27, sectorMv, pc1 } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perK = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA
const upDown = sellAbove < price ? `a ~${Math.round((1 - sellAbove / price) * 100)}% fall would make it a HOLD` : `a ~${Math.round((buyBelow / price - 1) * 100)}% fall would make it a BUY`;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the best franchise in Indian cement, priced for it; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's largest cement maker (200 MTPA, ~28-30% share), growing volumes faster than the market, with two acquisitions still improving, a net debt of under 1x EBITDA and EPS of ₹${n0(F.eps[0])} / ${n0(F.eps[1])} / ${n0(F.eps[2])} in FY27-29E on our numbers.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA. The stock's own forward EV/EBITDA median since Apr-2021 is ${n1(OWN.med)}x, but listed cement peers trade ${pc1(sectorMv)} against their five-year medians, so our multiple is ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less net debt of ₹${n0(nd27)} cr at Sep-27E and minorities: {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}. The street (median ₹${n0(medTp)}) uses higher multiples on similar EBITDA.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', upDown],
      ['EBITDA per tonne reaches ~₹1,400 for a full year (FY28-29)', 'Low-Medium', `Each ₹100/t ≈ ₹${n0(100 * volSep / 10)} cr of Sep-28E EBITDA (₹${perK(100 * volSep / 10)} a share)`],
      ['Sector re-rates back to its five-year medians', 'Medium', `Without the sector move, the own median (${n1(OWN.med)}x) gives {{scen.bull.tp|inr}} with bull earnings`],
      ['Price discipline after consolidation (top two ~50% of the market)', 'Medium', 'Monthly dealer prices in Q3-Q4FY27'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Industry capacity (~100 MTPA of new grinding capacity in FY27-28, AR FY26) outruns demand', 'Medium', 'Price cuts in the South and East; our bear case gives {{scen.bear.tp|inr}}'],
      ['West Asia: fuel, freight and packing costs stay high', 'Medium', 'Each US$10/t of fuel ≈ ₹100/t of EBITDA; Q2FY27 guided +₹130-140/t of cost'],
      ['A price war with the Adani group', 'Low-Medium', 'Adani targets ~140-155 MTPA; both chase share'],
      ['India Cements misses the ₹1,000/t target', 'Medium', '14.45 MTPA × ₹400/t ≈ ₹580 cr of EBITDA a year'],
      ['More acquisitions at high prices', 'Medium', 'Management examines inorganic options (Q1FY27 call); dilutes returns'],
      ['CCI penalty (₹1,804 cr) upheld', 'Low', '~₹61 a share'],
      ['Weak monsoon or construction slowdown', 'Low-Medium', 'Volume growth below 7%'],
    ], source: 'GAM Research; AR FY26; Q1FY27 call' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a multiple call, not an earnings call.** Our Sep-28E EBITDA (₹${n0(ebSep)} cr) is close to the street; the gap to the street's targets is the multiple: the sector has de-rated ${pc1(sectorMv)} against its own history and we apply that to UltraTech's own median. Each 1x on the multiple is ~₹${n0(ebSep / shares)} a share.`,
      `**What would change our mind:** a full year near ₹1,400/t (Q1FY27 was ₹${n0(Q1.ebitdaPerT)} on our basis), or the cement sector re-rating back towards its medians.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Capacity (India)', v: '200 MTPA', d: '~235 MTPA by Mar-2028' },
      { k: 'EBITDA per tonne', v: `₹${n0(Q1.ebitdaPerT)}`, d: 'Q1FY27, Screener basis; FY21-26 ₹924-1,339' },
      { k: 'Net debt ÷ EBITDA', v: '0.87x', d: 'Jun-2026 (company)' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MTPA / MT', 'Million tonnes per year (capacity) / million tonnes.'],
      ['Clinker', 'The intermediate product made by burning limestone in a kiln; ground with gypsum and fly ash or slag to make cement.'],
      ['Grey / white cement', 'Ordinary construction cement / a premium cement made from low-iron limestone, used for finishes and putty.'],
      ['OPC / PPC / PSC', 'Ordinary Portland cement / Portland pozzolana cement (with fly ash) / Portland slag cement (with steel slag). Blended cements use less clinker.'],
      ['Clinker conversion ratio', 'Tonnes of cement made per tonne of clinker (1.5 for UltraTech in Q1FY27): higher means more blending and lower cost.'],
      ['RMC', 'Ready-mix concrete, delivered to site in trucks.'],
      ['Trade / non-trade', 'Bags sold through dealers to individual home-builders / bulk sales to builders, infrastructure and government (lower prices).'],
      ['Lead distance', 'Average distance from plant to customer; each km costs ~₹2.5-3 a tonne (management).'],
      ['Petcoke', 'Petroleum coke, a refinery by-product used as kiln fuel, often imported.'],
      ['WHRS', 'Waste-heat recovery system: makes power from kiln exhaust heat.'],
      ['Tolling arrangement', 'One company makes a product for another for a fee; India Cements makes cement sold under the UltraTech brand.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes sold. We use Screener\'s basis (before other income).'],
      ['EV/EBITDA', 'Market value plus debt and minorities, less cash and investments, divided by EBITDA.'],
      ['EV per tonne', 'Enterprise value divided by capacity: what the market pays for each tonne of installed capacity, compared with the cost of building one.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Minority interest', 'The share of a subsidiary owned by outside shareholders (India Cements\' 25.01% public holding).'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY18': '+22%: Jaypee plants (21.2 MTPA) acquired in 2017-18.',
  'sales@FY19': '+34%: full year of the Jaypee plants; Binani Cement added (AR FY26 milestones).',
  'pat@FY18': 'Interest and depreciation up with the Jaypee acquisition.',
  'pat@FY20': 'Tax credit (Screener tax rate −11%): a one-off.',
  'ebitda@FY21': 'Best EBITDA per tonne of the period (₹1,339, Screener basis).',
  'ebitdaMargin@FY21': '26%: low fuel costs and strong prices after the Covid lockdown.',
  'ebitdaMargin@FY23': 'Petcoke and coal price spike: margin down to 17%.',
  'pat@FY23': '−30%: fuel costs.',
  'pat@FY25': '−14%: weak cement prices; India Cements losses from Dec-2024.',
  'sales@FY25': 'India Cements from 24-Dec-2024; Kesoram from 1-Mar-2025.',
  'ebitda@FY26': '+36%: volume +13%, energy cost/t −7%, acquired plants improving.',
  'pat@FY26': 'Record ₹8,166 cr to owners; ₹240/share dividend recommended.',
  'cfo@FY26': '₹15,316 cr: higher EBITDA, stable working capital.',
  'capex@FY26': '₹9,678 cr.',
  'ebitda@Q1FY27': 'Highest-ever Q1; fuel and bag costs up with the West Asia conflict.',
  'sales@FY27E': 'GAM: volume +11%, revenue per tonne +2%.',
  'ebitda@FY28E': 'GAM: ₹1,250/t as acquired plants reach group costs.',
  'capex@FY27E': 'GAM: ~₹10,000 cr a year guided.',
};

module.exports = { risks, glossary, statementNotes };
