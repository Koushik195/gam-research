// JK Cement report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./JKCEMENT.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, bld, shares, Q1, nd27, sectorMv, pc1, half, atMult } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perK = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA
const upDown = sellAbove < price ? `a ~${Math.round((1 - sellAbove / price) * 100)}% fall would make it a HOLD` : `a ~${Math.round((buyBelow / price - 1) * 100)}% fall would make it a BUY`;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good grower with a white-cement niche, priced as if the sector had not de-rated; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** a 32.3 MTPA grey cement maker growing to 40 MTPA by FY28, with India's No. 2 white cement and the leading putty brand, paints now at break-even, net debt of ~1.8x EBITDA and EPS of ₹${n0(F.eps[0])} / ${n0(F.eps[1])} / ${n0(F.eps[2])} in FY27-29E on our numbers.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA, close to JK's own forward EV/EBITDA median since Apr-2021 (${n1(OWN.med)}x). Listed cement peers trade ${pc1(sectorMv)} against their five-year medians; applying that gives ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less net debt of ₹${n0(nd27)} cr at Sep-27E: {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}. The street (median ₹${n0(medTp)}) uses 15-19x on EBITDA 13-19% above ours.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low-Medium', upDown],
      ['EBITDA per tonne back to ~₹1,200 for a full year', 'Medium', `Each ₹100/t ≈ ₹${n0(100 * volSep / 10)} cr of Sep-28E EBITDA (₹${perK(100 * volSep / 10)} a share)`],
      ['Sector re-rates back to its five-year medians', 'Medium', `Without the sector move, ${half(OWN.med)}x gives ~₹${n0(atMult(half(OWN.med)))} on our EBITDA`],
      ['Rajasthan absorbs the new capacity without a price fight', 'Medium', 'Dealer prices in the North in H1FY28'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['New supply in Central India (ex-Jaypee plants from Q3FY27) and Rajasthan (FY28)', 'Medium-High', 'Price cuts where JK is growing; our bear case gives {{scen.bear.tp|inr}}'],
      ['West Asia: petcoke, diesel and packing stay high', 'Medium', 'Q2FY27 guided +~₹150/t of cost; North and South plants depend on petcoke'],
      ['White cement and putty margins keep falling as UAE imports return and Birla White pushes', 'Medium', 'The highest-margin part of the business; not disclosed separately'],
      ['Incentives fall short (sanction delays, GST input-credit trade-off)', 'Medium', '~₹250-300 cr a year, ~10% of EBITDA'],
      ['The next leg to 50 MTPA adds debt before it adds EBITDA', 'Medium', 'Net debt ~₹6,000 cr+ in FY27-29E on our numbers'],
      ['Paints slips back into losses', 'Low-Medium', 'FY26 loss ₹40 cr+; capital capped at ₹600 cr'],
      ['CCI penalty (₹128.5 cr + interest) upheld', 'Low', '~₹21 a share'],
    ], source: 'GAM Research; AR FY26; Q4FY26 and Q1FY27 calls' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is both a multiple call and a margin call.** The sector has de-rated ${pc1(sectorMv)} against its own history while JK has not; and our Sep-28E EBITDA (₹${n0(ebSep)} cr) is below the street. Each 1x on the multiple is ~₹${n0(ebSep / shares)} a share.`,
      `**What would change our mind:** a full year near ₹1,200/t (Q1FY27 was ₹${n0(Q1.ebitdaPerT)} on our basis), a clean ramp-up in Rajasthan, or the cement sector re-rating back towards its medians.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Grey capacity', v: '32.3 MTPA', d: '40 MTPA by H1FY28; 50 MTPA FY30 plan' },
      { k: 'EBITDA per tonne', v: `₹${n0(Q1.ebitdaPerT)}`, d: 'Q1FY27, Screener basis; FY26 ₹1,015' },
      { k: 'Net debt ÷ EBITDA', v: '1.69x', d: 'Jun-2026 (company basis)' },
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
      ['Grey / white cement', 'Ordinary construction cement / a premium cement made from low-iron limestone, used for finishes and as the base of wall putty.'],
      ['Wall putty', 'A white-cement-based paste used to smooth walls before painting; sold through paint dealers.'],
      ['Split grinding unit', 'A cement mill near the market that grinds clinker shipped from a distant kiln; cuts freight on finished cement.'],
      ['Integrated plant', 'A plant with its own limestone mine, kiln and cement mill.'],
      ['Trade / non-trade', 'Bags sold through dealers to individual home-builders / bulk sales to builders, infrastructure and key accounts (lower prices).'],
      ['Realisation (NSR)', 'Net sales per tonne after discounts and taxes.'],
      ['RMC', 'Ready-mix concrete, delivered to site in trucks.'],
      ['Petcoke', 'Petroleum coke, a refinery by-product used as kiln fuel, often imported.'],
      ['WHRS', 'Waste-heat recovery system: makes power from kiln exhaust heat.'],
      ['State incentives', 'Tax refunds or grants from state governments for new plants, booked in operating income.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes sold (grey + white). We use Screener\'s basis (before other income).'],
      ['EV/EBITDA', 'Market value plus net debt and minorities, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Minority interest', 'The share of a subsidiary owned by outside shareholders (40% of Saifco).'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': '24%: low fuel costs and strong prices after the Covid lockdown.',
  'ebitda@FY23': 'Petcoke and coal price spike: EBITDA −12% despite +18% volume.',
  'ebitdaMargin@FY23': 'Margin 14%, the low of the period.',
  'pat@FY23': '−39%: fuel costs, plus higher depreciation and interest on new capacity.',
  'ebitda@FY24': '+56%: fuel eased; Central India volumes.',
  'pat@FY24': '+86% on the margin recovery.',
  'sales@FY25': '+3%: weak cement prices; Toshali restated in.',
  'pat@FY25': 'Includes a ₹102 cr exceptional gain (consolidated).',
  'sales@FY26': '+16%: 6 MTPA commissioned in Central/East India; Saifco from Jun-2025.',
  'pat@FY26': '₹992 cr to owners; ₹48 cr Labour Code charge; ₹20/share dividend.',
  'capex@FY26': '₹2,266 cr: Buxar, Panna, Hamirpur, Prayagraj; Jaisalmer started.',
  'ebitda@Q1FY27': 'Volume +18% but EBITDA −6%: maintenance, packing, diesel.',
  'sales@FY27E': 'GAM: grey volume +11%, realisation +2.6%; paints ₹500-550 cr.',
  'ebitda@FY28E': 'GAM: ₹1,080/t as Jaisalmer and the new grinding units start.',
  'capex@FY27E': 'GAM: ~₹3,500 cr guided.',
};

module.exports = { risks, glossary, statementNotes };
