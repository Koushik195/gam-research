// EID Parry report, part B: merges EIDPARRY.part2-6.js (built on EIDPARRY.ctx.js) and adds the cover, honest summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis). Forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json.
const X = require('./EIDPARRY.ctx');
const P2 = require('./EIDPARRY.part2'), P3 = require('./EIDPARRY.part3'), P4 = require('./EIDPARRY.part4'), P5 = require('./EIDPARRY.part5'), P6 = require('./EIDPARRY.part6');
const { n0, n1, pc, price, sh, ps, rating, buyBelow, sellAbove, ruleText, H, DISC, MULT, SENS, pStake, pSugar, pNd, ltvBase, per10, e28 } = X;
const cil = SENS[1];

const cover = {
  headline: `Coromandel at a ${Math.round(H.now.disc)}% discount, but on a price we think is too high: BUY on the rule, with a warning`,
  lead: `EID Parry owns 55.58% of Coromandel International (₹${n0(ps(pStake.value))} a share at the ${X.ASOF_TXT} close) and a south Indian sugar, distillery and consumer business that lost money in FY25-26. At ₹${n0(price)} the market pays less than half the value of the Coromandel stake alone. Valuing the stake at market, sugar at ${MULT.base}x Sep-28E EBITDA (the sugar peers' five-year history x their re-rating) and deducting EID's own median holding-company discount since 2021 (${DISC.base}%) gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): **${rating}**. But that rests on Coromandel at ₹1,758: at our own Coromandel target (₹1,310, SELL) EID is worth ₹${n0(cil.tp)} (${cil.rating}).`,
  arguments: [
    { h: 'The discount is near its widest', p: `${n1(H.now.disc)}% on ${X.ASOF_TXT}, wider than at ${H.rank} of ${H.n} quarter-ends since June 2021 (median ${n1(H.med)}%, range ${n1(H.min)}-${n1(H.max)}%). It widened as the refinery losses and write-downs arrived; the refinery is now closed and its banks paid.` },
    { h: 'The cash drain has stopped', p: 'The Kakinada refinery (₹266 cr loss in FY26, ~₹1,650 cr of EID money in total) shut on 31-Mar-2026; consumer products losses fell from ₹17 cr to ₹12 cr a quarter on half the revenue; Coromandel\'s dividends (~₹180-270 cr a year) now cover standalone interest and capex.' },
    { h: 'Sugar is a mid-cycle business, not a growth story', p: `Sugar, distillery and cogen EBITDA fell from ₹289 cr (FY23) to ₹54 cr (FY25); we forecast ₹${n0(X.F.seg.sugar.adjEbitda[0])} cr in FY27E and ₹${n0(e28)} cr on Sep-28E as sugar prices rise faster than cane costs. Tamil Nadu is short of cane; two mills and a distillery were impaired. At ${MULT.base}x it is ₹${n0(ps(pSugar.value))} a share.` },
    { h: 'But it is a geared bet on Coromandel', p: `Every 10% move in Coromandel is ~₹${n0(per10)} on our EID target. We rate Coromandel SELL (₹1,310): if we are right, EID falls to ₹${n0(cil.tp)} even at the median discount. Buy EID only if you are positive on Coromandel or think the discount must narrow regardless.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit after minorities (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'RED' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'GREEN' }],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): consumer products losses, distillery prices, first half-year balance sheet after the refinery settlement.',
    'SY2026-27 crush from November 2026: Tamil Nadu cane availability and recovery; sugar prices once the new crop arrives (₹45-46/kg in August 2026).',
    'Sale of the Kakinada SEZ land and plant after debonding, and non-core land sales flagged for FY27 (no numbers given).',
    'Coromandel\'s share price: ~₹' + n0(per10) + ' on our EID target for every 10% move; our Coromandel rating is SELL (₹1,310).',
    'Any return to dividends, or any change in how the Coromandel stake is held (management: no plans).',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: cheap against Coromandel\'s price, not against our view of Coromandel',
  blocks: [
    { callout: `**What you are buying:** ₹${n0(ps(pStake.value))} a share of Coromandel at market; a sugar, distillery and cogen business earning ~₹${n0(e28)} cr of EBITDA at mid-cycle; a consumer brand still losing money; and ₹${n0(-ps(pNd.value))} a share of net debt outside Coromandel. Control stays with the Murugappa family (41%); no dividend since FY24.` },
    { callout: `**What you are paying:** ₹${n0(price)}, a ${n1(H.now.disc)}% discount to look-through value (₹${n0(H.now.ltv)} cr on our historical convention). At our ${DISC.base}% median discount the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Coromandel holds its price through the rabi subsidy decision', 'Medium', `Our Coromandel SELL is the main risk to this BUY; subsidy rates that cover raw-material costs would weaken it (EID stays a BUY below ~₹${n0(buyBelow)} on our target)`], ['Dividends resume / a payout policy linked to Coromandel\'s dividends', 'Low-medium', 'Standalone profit returns in FY27-28E'],
      ['SEZ land and plant sold', 'Medium', 'Each ₹100 cr is ~₹' + n0(100 * (1 - DISC.base / 100) / sh) + ' a share after the discount'], ['Tamil Nadu cane recovers', 'Low', 'Crush and recovery at Nellikuppam and Pugalur'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Coromandel falls to our ₹1,310 target', 'Medium-high (our view)', `EID ₹${n0(cil.tp)} (${cil.rating})`], ['Discount stays at the 30-Sep-2026 level', 'Medium', `EID ₹${n0(SENS[2].tp)} (${SENS[2].rating})`],
      ['Sugar prices fall back to ~₹40/kg as FRP rises', 'Medium', `Bear-case sugar margins; target {{scen.bear.tp|inr}} with Coromandel at market`], ['Consumer products miss breakeven', 'Medium', 'Another ₹40-50 cr a year of losses'],
      ['More money into subsidiaries (nutra, PSRIPL closure)', 'Low-medium', '₹65 cr committed; US$15.5 mn SBLC for US Nutraceuticals'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating comes from the rule, and the rule takes Coromandel at market.** Our own Coromandel view (SELL, ₹1,310) implies ₹${n0(cil.tp)} for EID. A reviewer who wants one house view across both stocks would rate EID HOLD or SELL.`,
      `**Turn more cautious above ~₹${n0(sellAbove)}** (HOLD on our target), or if Coromandel re-rates further without the discount narrowing.`,
      `**Biggest swing factors:** the discount (each 5 points is ~₹${n0(ltvBase * 0.05 / sh)} a share) and Coromandel's price (~₹${n0(per10)} per 10%).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Discount to look-through value', v: `${n1(H.now.disc)}%`, d: `${n1(H.med)}% median since 2021` }, { k: 'Coromandel stake per EID share', v: `₹${n0(ps(pStake.value))}`, d: 'at the 30-Sep-2026 close' },
      { k: 'EID at our Coromandel target', v: `₹${n0(cil.tp)}`, d: `${cil.rating} on the rule` }, { k: 'Sugar EBITDA, Sep-28E', v: `₹${n0(e28)} cr`, d: '₹289 cr in FY23, ₹54 cr in FY25' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
    ['Holding company / look-through value', 'A company whose main asset is shares in others; look-through value = what its stakes and businesses are worth less its own net debt.'],
    ['Holding-company discount', '1 − market value ÷ look-through value.'], ['Sum of the parts (SOTP)', 'Valuing each stake and business separately and adding them up.'],
    ['Minority (non-controlling) interest', 'The part of a subsidiary\'s profit that belongs to its other shareholders (44% of Coromandel\'s).'],
    ['FRP', 'Fair and remunerative price: the minimum price per tonne of cane set by the central government.'], ['MSP (sugar)', 'Minimum selling price for sugar at the mill gate (₹31/kg since 2019).'],
    ['TCD / KLPD / MW', 'Tonnes of cane crushed per day; kilolitres of alcohol per day; megawatts of power capacity.'],
    ['Recovery', 'Sugar produced as % of cane crushed.'], ['B-heavy / C-heavy molasses, ENA', 'Molasses left after more or less sugar is extracted; extra-neutral alcohol (potable spirit).'],
    ['Cogeneration', 'Burning bagasse (cane fibre) to make steam and power for the mill, selling the surplus to the grid.'],
    ['SEZ / debonding', 'Special economic zone; debonding releases an SEZ unit\'s assets for sale in India.'], ['VSS', 'Voluntary separation scheme for employees.'],
    ['SBLC / comfort letter', 'A bank guarantee issued on a company\'s behalf; a letter supporting a subsidiary\'s borrowing.'],
    ['EBITDA, PBIT', 'Operating profit before depreciation; profit before interest and tax (EID reports segments on PBIT).'],
  ], source: 'GAM Research' } }],
};

module.exports = {
  rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.sugar, P4.consumer, P4.refinery, P4.stake, P4.moat, p.financials, p.capital, P5.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'pat@FY21': 'Standalone gain on selling part of the Coromandel stake (₹827 cr) is eliminated on consolidation.',
    'sales@FY23': 'Revenue +50%: Coromandel revenue +55% on fertiliser prices.',
    'pat@FY25': 'Includes +₹583 cr of exceptional items after tax (mostly Coromandel); refinery impairment eliminated on consolidation.',
    'otherIncome@FY26': 'Includes -₹332 cr of exceptional items (refinery write-downs, TN/AP plant impairments).',
    'pat@FY26': 'Attributable ₹570 cr after ₹811 cr of minorities; before exceptional items ₹655 cr.',
    'dep@FY26': 'Coromandel depreciation up from ₹290 cr to ₹534 cr (new capacity); EID ₹229 cr incl. the refinery.',
    'pat@FY27E': 'Tax line includes minorities (63%); Q1FY27 attributable profit ₹142 cr.',
    'pat@FY28E': 'Coromandel profit +42% in our Coromandel model; sugar EBITDA ₹180 cr.',
  },
};
