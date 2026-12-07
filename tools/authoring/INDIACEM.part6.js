// India Cements report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./INDIACEM.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, OWN21, MULT, MULT21, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, bld, shares, Q1, nd27, sectorMv, pc1, half, atMult, mv, ULT, BREAK_TXT } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perSh = v => n0(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a real turnaround at a price below where it started, owned 75% by a parent that sets the terms; ${rating}, with moderate conviction`,
  blocks: [
    { callout: `**What you are buying:** 14.75 MTPA of old southern cement plants (17.55 MTPA by FY28) being modernised by India's largest cement maker, selling everything under the UltraTech brand, with EBITDA per tonne of ₹${n0(Q1.ebitdaPerT)} in Q1FY27 against losses a year and a half earlier, net debt of ~₹1,500-2,000 cr while the capex runs, and EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers. You also buy a minority position in a company whose biggest customer, supplier and brand owner is its 75% parent.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS, below India Cements' own forward EV/EBITDA median since the turnaround began (${n1(OWN.med)}x since ${BREAK_TXT}) and below UltraTech's ${n1(ULT.fwdEv)}x. Cement peers trade ${pc1(sectorMv)} against their medians over the same window; applying that gives ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less net debt of ₹${n0(nd27)} cr at Sep-27E: {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}. The two brokers (median ₹${n0(medTp)}) pay 12-14x FY28E; on our numbers that is ₹${n0(atMult(12))}-${n0(atMult(14))}, still above the price. Our DCF (₹${n0(mv('dcf').value)}) is below the price because the capex comes before the cash.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EBITDA per tonne above ₹700 for two quarters in India Cements\' own accounts', 'Medium', `Each ₹100/t ≈ ₹${perSh(100)} a share at ${MULT.base}x`],
      ['A merger proposal with a swap ratio that values India Cements on UltraTech\'s multiple', 'Low (before FY28)', `UltraTech at ${n1(ULT.fwdEv)}x FY28E; the CFO points to after Q4FY28`],
      ['Land sales of ₹500 cr or more', 'Medium', `~₹${n0(500 / shares)} a share; our bull case`],
      ['Sector re-rates back to its medians', 'Medium', `Without the sector move, ${half(OWN.med)}x gives ~₹${n0(atMult(half(OWN.med)))}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['UltraTech keeps more of the margin (mark-up per bag, transfer prices)', 'Medium', `₹100/t less ≈ −₹${perSh(100)} a share; terms are not disclosed`],
      ['Southern price war as new capacity arrives; fuel stays high', 'Medium', 'Our bear case: {{scen.bear.tp|inr}}'],
      ['Capex overruns or delays (₹2,014 cr; benefits only from Q4FY27)', 'Medium', 'Net debt above ₹2,000 cr; FY28E EBITDA lower'],
      ['A future merger at a swap ratio that undervalues the minority', 'Low-Medium', 'Set by the two boards; no ratio exists today'],
      ['Legacy claims: CCI penalty ₹187 cr, ₹955 cr of disputed demands, ED attachment', 'Low', `CCI alone ~₹${n0(187.48 / shares)} a share`],
      ['The post-break window is short (18 months) and partly on our own forecasts', 'Medium', `Since-2021 median with troughs out gives ${MULT21}x (~₹${n0(atMult(MULT21))})`],
    ], source: 'GAM Research; AR FY26; UltraTech calls' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)}.`,
      `**This is a turnaround call bought at a de-rated price.** Our earnings are close to Motilal Oswal's; the difference is the multiple. The house rule takes India Cements' own forward EV/EBITDA since the break (${n1(OWN.med)}x) and cuts it by the peers' ${pc1(sectorMv)}; the stock has fallen to ${n1(fwdEvNow)}x. Each 1x on the multiple is ~₹${n0(ebSep / shares)} a share.`,
      `**What would change our mind:** EBITDA per tonne back below ₹500 after Q2FY27, evidence that UltraTech is moving margin out of the subsidiary, or a capex overrun funded with debt.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Cement capacity', v: '14.75 MTPA', d: '17.55 MTPA by FY28' },
      { k: 'EBITDA per tonne', v: `₹${n0(Q1.ebitdaPerT)}`, d: 'Q1FY27, Screener basis; FY25 −₹390' },
      { k: 'Sales to UltraTech', v: '55%', d: 'of FY26 revenue (₹2,473 cr)' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own median since the break ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MTPA / MT', 'Million tonnes per year (capacity) / million tonnes.'],
      ['Clinker / clinker factor', 'The intermediate product made by burning limestone in a kiln / tonnes of cement made per tonne of clinker (more fly ash or slag means a higher factor and lower cost).'],
      ['Preheater (4/5/6-stage) and cooler', 'Kiln equipment; more preheater stages and a modern cooler use less fuel per tonne of clinker.'],
      ['WHRS', 'Waste-heat recovery system: makes power from kiln exhaust heat.'],
      ['Tolling / brand arrangement', 'India Cements makes cement sold under UltraTech\'s brand; UltraTech carries marketing and distribution and charges a mark-up per bag.'],
      ['Ex-factory sales', 'Revenue booked at the plant gate, without freight to the customer (India Cements\' basis from Q1FY27).'],
      ['Realisation net of logistics', 'Selling price less GST, discounts and logistics cost, per tonne.'],
      ['Open offer / OFS', 'A mandatory offer to buy shares from the public after a change of control / an offer for sale of shares by an existing holder through the exchange.'],
      ['Revaluation reserve', 'The increase in book value when land is restated to fair value; it is not cash and earns nothing until sold.'],
      ['Exceptional items', 'One-off gains or charges shown separately: asset and investment sales, impairments, old claims.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes sold. We use Screener\'s basis (before other income).'],
      ['EV/EBITDA', 'Market value plus net debt and minorities, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own median multiple over a window, on the valuation date.'],
      ['Trough year / turnaround rule', 'A trough year has earnings below half of the best of the previous three years and is left out. When earnings break up from losses, the own window starts at the break and the peers\' move is measured over the same window.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': '18%: the last good year under the old owners.',
  'ebitda@FY22': '−39%: margin 18% → 10%.',
  'ebitda@FY23': 'Negative: fuel spike; ₹195 cr exceptional gains.',
  'ebitda@FY24': '₹86 cr: near zero.',
  'ebitda@FY25': '−₹350 cr in the year of the takeover.',
  'otherIncome@FY25': 'Includes ₹601 cr of exceptional gains (Parli, investments sold).',
  'pat@FY25': '−₹696 cr before exceptional items.',
  'ebitda@FY26': '₹395 cr: first year under UltraTech.',
  'otherIncome@FY26': 'Net of ₹107 cr exceptional charges (impairments).',
  'pat@FY26': '₹38 cr before exceptional items.',
  'sales@FY27E': 'Flat: sales now ex-factory (freight to UltraTech).',
  'ebitda@Q1FY27': '₹605/t: brand switch, cost cuts.',
  'ebitda@FY27E': 'GAM: ₹560/t; softer Q2.',
  'ebitda@FY28E': 'GAM: ₹720/t as capex benefits arrive.',
  'capex@FY27E': 'GAM: part of the ₹2,014 cr plan.',
};

module.exports = { risks, glossary, statementNotes };
