// Shree Cement report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./SHREECEM.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, OWN_POST, MULT, MULT_POST, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, bld, shares, Q1, nc27, sectorMv, pc1, atMult } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perK = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a cost leader with spare capacity and a cash pile, priced near its cycle low; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's third-largest cement group (69.3 MTPA plus 4 MTPA in the UAE), the lowest-cost producer among large peers, with 1.1 GW of power plants, ₹8,746 cr of net cash, volume growing again on spare capacity, and EPS of ₹${n0(F.eps[0])} / ${n0(F.eps[1])} / ${n0(F.eps[2])} in FY27-29E on our numbers.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA. Shree's own forward EV/EBITDA median since Apr-2021 is ${n1(OWN.med)}x; cement peers trade ${pc1(sectorMv)} against their five-year medians, so our multiple is ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), plus net cash of ₹${n0(nc27)} cr at Sep-27E: {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}. The street (median ₹${n0(medTp)}) is close to us on multiples but mostly on standalone EBITDA. Caveat: the own median includes the 2021-22 boom; on the post-Apr-2022 window (${n1(OWN_POST)}x) the value is ~₹${n0(atMult(MULT_POST))}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Costs fall back in Q2-Q3FY27 as petcoke returns', 'Medium-High', 'Fuel cost per kcal back towards ₹1.6-1.8; trade share back to ~70%'],
      ['EBITDA per tonne back above ₹1,250 for a full year', 'Low-Medium', `Each ₹100/t ≈ ₹${n0(100 * volSep / 10)} cr of Sep-28E EBITDA (₹${perK(100 * volSep / 10)} a share)`],
      ['A buyback or a step-up in dividends', 'Low-Medium', 'Net cash above ₹10,000 cr by FY28E on our numbers'],
      ['Sector re-rates back to its five-year medians', 'Medium', `Without the sector move, the own median (${n1(OWN.med)}x) gives {{scen.bull.tp|inr}} with bull earnings`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The 2021-22 multiples do not come back (regime break)', 'Medium', `Post-Apr-2022 window gives ~₹${n0(atMult(MULT_POST))}; today's ${n1(fwdEvNow)}x held gives ~₹${n0(atMult(Math.round(fwdEvNow * 2) / 2))}`],
      ['Industry capacity outruns demand (~100 MTPA over FY27-28)', 'Medium', 'Price cuts in the North and East; our bear case gives {{scen.bear.tp|inr}}'],
      ['West Asia: petcoke and gypsum disrupted again', 'Medium', 'Each ₹0.10/kcal ≈ ₹50/t of EBITDA; Q1FY27 lost ~₹230/t vs a year earlier'],
      ['UAE: war damage to Gulf demand; new mill under-used', 'Medium', 'UAE EBITDA undisclosed; subsidiaries (UAE and Shree Cement East) ~10% of revenue'],
      ['Volume push costs price (gap to the leader widens again)', 'Medium', 'Each 1% on price ≈ ₹49/t'],
      ['CCI penalties (₹416 cr) upheld; Rajasthan subsidy (₹318 cr) lost', 'Low', '~₹200 a share in total'],
      ['Capital allocation: cash keeps piling up at ~6%', 'High', 'ROE below the cost of equity'],
    ], source: 'GAM Research; AR FY26; Q1FY27 call' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a multiple call with a margin assumption.** Our Sep-28E EBITDA (₹${n0(ebSep)} cr) needs ₹1,150-1,175/t; the multiple (${MULT.base}x) is below the street's 15-17x on standalone EBITDA. Each 1x on the multiple is ~₹${n0(ebSep / shares)} a share.`,
      `**What would change our mind:** a second quarter below ₹1,100/t (Q1FY27 was ₹${n0(Q1.ebitdaPerT)}), a price war in the North, or evidence that the 2021-22 multiples were a one-off the market will not pay again.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Capacity (India)', v: '69.3 MTPA', d: '62% utilised in Q1FY27; 80 MTPA target' },
      { k: 'EBITDA per tonne', v: `₹${n0(Q1.ebitdaPerT)}`, d: 'Q1FY27, consolidated; ₹1,339 a year earlier' },
      { k: 'Net cash', v: '₹8,746 cr', d: 'Mar-26; ~11% of the market value' },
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
      ['Clinker factor (conversion ratio)', 'Tonnes of cement made per tonne of clinker (1.50 for Shree in Q1FY27, 1.58 a year earlier): higher means more blending and lower cost.'],
      ['Blended cement (PPC / PSC)', 'Cement with fly ash or slag replacing part of the clinker; OPC is ordinary Portland cement with little blending.'],
      ['Trade / non-trade', 'Bags sold through dealers to individual home-builders / bulk sales to builders and infrastructure (lower prices).'],
      ['Split grinding unit', 'A plant that grinds clinker brought from a distant kiln into cement close to the market.'],
      ['Petcoke', 'Petroleum coke, a refinery by-product used as kiln fuel; low ash, mostly imported.'],
      ['kcal', 'Kilocalorie: fuel cost is quoted per kcal of heat delivered.'],
      ['WHRS', 'Waste-heat recovery system: makes power from kiln exhaust heat.'],
      ['Merchant power', 'Electricity sold to the grid or other buyers at market prices.'],
      ['Written-down value (WDV)', 'A depreciation method that charges a fixed % of the remaining book value each year: high charges early, low later.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes sold. We use Screener\'s basis (before other income).'],
      ['EV/EBITDA', 'Market value plus debt and minorities, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Regime break', 'A lasting change in how the market values a stock, which makes old multiples a poor guide.'],
      ['DCF', 'Discounted cash flow valuation.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY19': 'Exceptional loss (₹146 cr after tax, Screener).',
  'ebitdaMargin@FY21': '30%: low fuel costs and strong prices after the Covid lockdown.',
  'ebitdaMargin@FY23': 'Petcoke and coal price spike: margin down to 17%.',
  'pat@FY23': '−46%: fuel costs and higher depreciation.',
  'dep@FY25': '₹3,007 cr: written-down-value charge on new plants.',
  'pat@FY25': '−53%: weak prices (price over volume) and record depreciation.',
  'sales@FY25': 'Revenue −5%: prices down; volume +1.5% (standalone).',
  'ebitda@FY26': '+18%: realisation +3.6% and volume; incl. ₹124 cr of provisions written back.',
  'capex@FY26': '₹1,909 cr: Jaitaran, Kodla and Etah completed from earlier CWIP.',
  'ebitda@Q1FY27': 'Fuel shock: petcoke 9% of fuel; ₹1,111/t consolidated.',
  'sales@FY27E': 'GAM: consolidated volume +8%, cement revenue per tonne +2%.',
  'ebitda@FY28E': 'GAM: ₹1,150/t as costs normalise and the UAE runs a full year.',
  'capex@FY28E': 'GAM: Meghalaya and greenfield projects towards 80 MTPA.',
};

module.exports = { risks, glossary, statementNotes };
