// Ramco Cements report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./RAMCOCEM.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, OWN_XWEAK, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, bld, shares, Q1, nd27, sectorMv, pc1, half, atMult, k, mv } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perK = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA
const xw = atMult(half(OWN_XWEAK * k));

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a weak four years, a cost tailwind now and a high own multiple to apply it to; ${rating}, with low conviction`,
  blocks: [
    { callout: `**What you are buying:** a 26.4 MTPA southern cement maker growing to ~31 MTPA by Mar-2027, with a strong Tamil Nadu and Kerala brand, its own wind power, a small fast-growing dry-mix business, ₹${n0(X.STK.mv)} cr of listed group stakes, net debt of ~2.5x EBITDA and EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers (no land gains).` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS, below Ramco's own forward EV/EBITDA median since Apr-2021 (${n1(OWN.med)}x). Listed cement peers trade ${pc1(sectorMv)} against their five-year medians; applying that gives ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less net debt of ₹${n0(nd27)} cr at Sep-27E, plus the group stakes: {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}. The street (median ₹${n0(medTp)}) has the same earnings and pays 10-14.5x. Our P/E (₹${n0(mv('pe').value)}) and DCF (₹${n0(mv('dcf').value)}) cross-checks are below the price, and without the weak-EBITDA forward years in the own history the value would be ~₹${n0(xw)}: this BUY rests on one method and on the history as the rule reads it.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EBITDA per tonne back above ₹900 for a full year', 'Medium', `Each ₹100/t ≈ ₹${n0(100 * volSep / 10)} cr of Sep-28E EBITDA (₹${perK(100 * volSep / 10)} a share)`],
      ['Southern prices hold the September rise through H2FY27', 'Medium', 'Dealer prices in Tamil Nadu, Kerala and Andhra Pradesh'],
      ['Sector re-rates back to its five-year medians', 'Medium', `Without the sector move, ${half(OWN.med)}x gives ~₹${n0(atMult(half(OWN.med)))}`],
      ['Net debt below 1.5x EBITDA from operations, not asset sales', 'Medium', 'FY28E on our numbers'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['New southern supply (incl. Ramco\'s own 4.7 MTPA) restarts a price war, as in Q3FY26', 'Medium-High', 'Prices −8% in one quarter last time; our bear case gives {{scen.bear.tp|inr}}'],
      ['Fuel and the rupee stay at Q1FY27 levels', 'Medium', 'Power and fuel +₹254/t QoQ in Q1FY27; southern plants use imported coal and petcoke'],
      ['A new state levy replaces the limestone tax, or the central law is challenged', 'Low-Medium', '~₹85/t, ~₹' + n0(85 * volSep / 10 * MULT.base / shares) + ' a share'],
      ['The Karnataka greenfield is approved before margins recover', 'Medium', 'Debt rises again; we include only ₹900-1,200 cr a year of capex'],
      ['Further intra-group transactions at prices minorities cannot test', 'Low-Medium', 'FY25 Ramco Industries share sale to promoter-group companies'],
      ['Competition Commission penalty (₹258.6 cr) upheld', 'Low', `~₹${n0(258.63 / shares)} a share`],
      ['The own-history multiple is too high (weak-EBITDA years inside it)', 'Medium', `Without FY23/FY25 forward years: ~₹${n0(xw)}`],
    ], source: 'GAM Research; AR FY26; investor updates' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)}.`,
      `**This is a multiple call more than an earnings call.** Our earnings are close to the street's; the house rule takes Ramco's own forward EV/EBITDA (${n1(OWN.med)}x), which is high because EBITDA was depressed for three years, and cuts it by the sector's ${pc1(sectorMv)} de-rating. Each 1x on the multiple is ~₹${n0(ebSep / shares)} a share.`,
      `**What would change our mind:** another quarter like Q1FY27 (₹${n0(Q1.ebitdaPerT)}/t) after the levy's end, a renewed southern price fall, or the Karnataka plant approved on debt before FY28.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Cement capacity', v: '26.4 MTPA', d: '~31.1 MTPA by Mar-2027' },
      { k: 'EBITDA per tonne', v: `₹${n0(Q1.ebitdaPerT)}`, d: 'Q1FY27, Screener basis; FY21 ₹1,562' },
      { k: 'Net debt ÷ EBITDA', v: '2.5x', d: 'Mar-2026 (company basis)' },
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
      ['Integrated plant / grinding unit', 'A plant with its own limestone mine, kiln and cement mill / a mill near the market that grinds clinker brought from a kiln elsewhere.'],
      ['Debottlenecking', 'Raising a plant\'s capacity by fixing its narrowest stage, cheaper than a new line.'],
      ['Trade (B2C) / non-trade (B2B)', 'Bags sold through dealers to individual home-builders / bulk sales to builders and infrastructure (lower prices).'],
      ['Construction chemicals / dry mix', 'Factory-blended products such as tile adhesives, ready plaster and waterproofing; Ramco sells them as "Hard Worker".'],
      ['Mineral-bearing land tax', 'A Tamil Nadu levy of ₹160 per tonne of limestone mined (from Apr-2025), no longer payable from 22-Aug-2026 under a central law.'],
      ['Petcoke', 'Petroleum coke, a refinery by-product used as kiln fuel, often imported.'],
      ['WHRS', 'Waste-heat recovery system: makes power from kiln exhaust heat.'],
      ['Exceptional items', 'One-off gains or charges shown separately, here mainly profits on land and share sales.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes sold (cement + construction chemicals). We use Screener\'s basis (before other income).'],
      ['EV/EBITDA', 'Market value plus net debt and minorities, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Trough year', 'A year whose earnings fall below half of the best of the previous three years; left out of the own-history median.'],
      ['Associate', 'A company in which Ramco has significant influence but not control (Ramco Systems etc.); counted at its share of book value.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': '29%: strong southern prices and low fuel costs after the lockdown.',
  'ebitda@FY23': 'Fuel spike: EBITDA −8% despite +36% volume (Kolimigundla).',
  'ebitdaMargin@FY23': 'Margin 15%, half of FY21.',
  'pat@FY23': '−64%: fuel costs, higher depreciation and interest on new capacity.',
  'ebitda@FY24': '+32%: fuel eased; volume +22%.',
  'sales@FY25': '−9%: southern price slump; volume +1%.',
  'ebitda@FY25': '−21%: southern prices; TN limestone levy proposed (Mar-2025).',
  'otherIncome@FY25': 'Includes ₹199 cr of exceptional gains (Ramco Industries shares, land).',
  'pat@FY25': '₹104 cr before exceptional items.',
  'otherIncome@FY26': 'Includes ₹553 cr of exceptional items (₹574 cr land gains).',
  'pat@FY26': '₹260 cr before exceptional items; ₹2.50/share dividend.',
  'ebitda@FY26': '+16%: prices +4%, record wind power; ~₹150 cr limestone levy.',
  'otherIncome@Q3FY26': '₹479 cr land gains (exceptional).',
  'ebitda@Q1FY27': 'Volume +12% but EBITDA −23%: fuel, packing, levy.',
  'ebitda@FY27E': 'GAM: ₹720/t; levy gone from 22-Aug-2026.',
  'ebitda@FY28E': 'GAM: ₹830/t on ~31 MTPA.',
  'capex@FY27E': 'GAM: ~₹800 cr guided.',
};

module.exports = { risks, glossary, statementNotes };
