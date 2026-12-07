// Nuvoco report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./NUVOCO.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, bld, shares, Q1, nd27, sectorMv, pc1, half, atMult } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perK = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA
const upDown = sellAbove < price ? `a ~${Math.round((1 - sellAbove / price) * 100)}% fall would make it a HOLD` : `a ~${Math.round((1 - buyBelow / price) * 100)}% fall would make it a BUY`;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: cheap on capacity, fairly priced on earnings; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** a 25 MTPA (27 MTPA from Jul-2026) East-heavy cement maker with strong trade brands, growing to ~35 MTPA by FY28 through Vadraj (Gujarat) and East debottlenecking; net debt ~2.6x EBITDA plus ₹886 cr of promoter-backed CCDs; ROCE that has never covered its cost of capital; and EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS. Nuvoco's own forward EV/EBITDA median since Dec-2021 is ${n1(OWN.med)}x; listed cement peers trade ${pc1(sectorMv)} below their medians over the same window; applying that gives ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less net debt of ₹${n0(nd27)} cr and the CCD accretion: {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}. The street (median ₹${n0(medTp)}) pays 8-9x on higher EBITDA.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', upDown],
      ['East prices rise as utilisation passes 80%', 'Medium', `Each ₹100/t ≈ ₹${n0(100 * volSep / 10)} cr of Sep-28E EBITDA (₹${perK(100 * volSep / 10)} a share)`],
      ['Kutch clinker on time (~Jan-2027) and Gujarat at ~2 MT annualised by Q4FY27', 'Medium', 'Q3-Q4FY27 commentary; Vadraj losses narrowing'],
      ['Sector re-rates to its medians', 'Medium', `Without the sector move, ${half(OWN.med)}x gives ~₹${n0(atMult(half(OWN.med)))}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Q2-Q3FY27 cost spike (fuel, bags, rakes) without price hikes', 'Medium-High', 'HDFC Securities sees ~₹760/t in Q2; our bear case gives {{scen.bear.tp|inr}}'],
      ['Vadraj ramp-up slips or Gujarat needs deep discounts', 'Medium', 'Year-one losses; ₹1,355 cr of refurbishment capex at risk of overrun'],
      ['East prices stay weak as remaining capacity lands', 'Medium', 'Three-quarters of Nuvoco\'s capacity'],
      ['CCI penalty (₹490 cr + interest) upheld and indemnity disputed', 'Low-Medium', '~₹14 a share before interest'],
      ['CCDs: Nuvoco calls them at the IRR, or the put shifts value to the promoter group', 'Medium', '~₹1,085 cr owed by Sep-2027 and rising ~₹105 cr a year'],
      ['Auditor resignation turns out to reflect a disagreement', 'Low', 'No reason given; we will read the FY27 audit report'],
      ['Leverage: capex for the next expansion before Vadraj pays back', 'Medium', 'Net debt ~₹4,000-5,000 cr in FY27-29E on our numbers'],
    ], source: 'GAM Research; AR FY26; Q4FY26 and Q1FY27 calls; HDFC Securities (28-Sep-2026)' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is mainly a margin call.** At ~₹340 the stock prices in about ₹900-950 a tonne at our multiple; Q1FY27's ₹${n0(Q1.ebitdaPerT)} would be worth ~₹${n0(atMult(MULT.base, ebSep + (1070 - (bld[1].ept + bld[2].ept) / 2) * volSep / 10))}, FY25's ₹708 much less. Each 1x on the multiple is ~₹${n0(ebSep / shares)} a share.`,
      `**What would change our mind:** two quarters above ₹1,000 a tonne outside the peak season, Kutch clinker running on time, or the East price gap to the North closing.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Cement capacity', v: '27 MTPA', d: '~35 MTPA by FY28 (Vadraj + East)' },
      { k: 'EBITDA per tonne', v: `₹${n0(Q1.ebitdaPerT)}`, d: 'Q1FY27, Screener basis; FY26 ₹910' },
      { k: 'Net debt', v: '₹4,595 cr', d: 'Jun-2026, company basis; + ₹886 cr CCDs' },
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
      ['Integrated plant / grinding unit', 'A plant with its own limestone mine and kiln / a cement mill near the market that grinds clinker shipped in.'],
      ['Debottlenecking', 'Raising a plant\'s output with small changes (mills, process tweaks) rather than building a new line.'],
      ['Trade / non-trade', 'Bags sold through dealers to home-builders / bulk sales to builders and infrastructure (lower prices).'],
      ['Premium cement', 'Higher-priced branded cement (Concreto, Duraguard Microfiber, Concreto Uno).'],
      ['RMX', 'Ready-mix concrete, delivered to site in trucks.'],
      ['MBM', 'Modern building materials: construction chemicals, tile adhesives, wall putty, dry plaster (Zero M).'],
      ['Petcoke / AFR', 'Petroleum coke, a refinery by-product used as kiln fuel / alternative fuels and raw materials (waste).'],
      ['Insolvency resolution (IBC)', 'The court-run process under which a bankrupt company is sold to a bidder whose plan creditors and the tribunal approve.'],
      ['CCD', 'Compulsorily convertible debenture: here, Vadraj paper with a committed IRR that must convert into Vadraj shares after seven years unless Nuvoco buys it back.'],
      ['Call / put option', 'Nuvoco\'s right to buy the CCDs back / the holders\' right to sell them to Nirma group companies, both at the committed IRR.'],
      ['EBITDA per tonne', 'Operating profit before depreciation ÷ cement tonnes sold. We use Screener\'s basis (before other income, incl. RMX).'],
      ['EV/EBITDA', 'Market value plus net debt and debt-like items, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own median multiple over a window, on the valuation date.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitda@FY21': 'NU Vista (Emami Cement) consolidated from FY21.',
  'pat@FY21': 'Loss: interest and depreciation on the NU Vista acquisition.',
  'sales@FY22': '+24%: full year of NU Vista; IPO in Aug-2021.',
  'ebitda@FY23': 'Fuel-cost spike: EBITDA −19% on flat volume.',
  'pat@FY23': '₹404 cr exceptional charge; profit ₹16 cr.',
  'ebitda@FY24': '+34%: fuel eased; prices firm.',
  'ebitda@FY25': '−15%: weak East prices; EBITDA/t ₹708.',
  'pat@FY25': '₹22 cr: EPS ₹0.61.',
  'ebitda@FY26': 'Record ₹1,857 cr; EBITDA/t ₹910; Vadraj from Jun-2025.',
  'pat@FY26': '₹360 cr after a ₹48 cr Labour Code charge; no dividend.',
  'ebitda@Q1FY27': 'Record Q1: price +₹320/t QoQ, petcoke cut to 27%.',
  'sales@FY27E': 'GAM: volume +7%, cement revenue/t +4%.',
  'ebitda@FY27E': 'GAM: ₹900/t; Q2 near ₹760; Vadraj start-up losses.',
  'ebitda@FY28E': 'GAM: ₹930/t as Kutch and East debottlenecking ramp up.',
  'capex@FY27E': 'GAM: ₹900 cr guided (Vadraj ₹627 cr).',
};

module.exports = { risks, glossary, statementNotes };
