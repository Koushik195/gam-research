// Patanjali Foods report, part 4: Q1FY27 and guidance, earnings quality, ownership.
const X = require('./PATANJALI.ctx2');
const { n0, n1, C, D, F, SQ, Q1, FY26, FY25, OIN, oiRecurring26, oiOneOff26, ttmOi, AS, SEGF, YRS, fy26 } = X;
const q = k => SQ.find(r => r.q === k), q1 = q('Q1FY27'), q0 = q('Q1FY26'), q4 = q('Q4FY26');
const yoy = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(Math.round((a / b - 1) * 100))}%`;
const OH = D.ownership;

const guidance = {
  id: 'q1fy27', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +29% and profit +86% on oil-price gains, but FMCG margins halved; guidance unchanged',
  blocks: [
    { p: `Q1FY27 (results 14-Aug-2026, call 17-Aug-2026) was two stories. Edible oils had a record quarter: revenue ₹${n0(Q1.eoRev)} cr (+27%) and a ${Q1.eoEbitdaPct}% EBITDA margin, because prices rose on the West Asia conflict and a late monsoon while the company held stocks bought earlier. FMCG grew ${yoy(q1.fmcgRev, q0.fmcgRev)} to ₹${n0(Q1.fmcgRev)} cr but its EBITDA margin fell to ${Q1.fmcgEbitdaPct}% (10.8% in FY26): staples lost ₹${-Q1.staplesEbitda} cr after a pulses write-down and input inflation, while HPC (₹${Q1.hpcEbitda} cr EBITDA on ₹${Q1.hpcRev} cr) and biscuits (${Q1.biscuitsEbitdaPct}% margin) did well. Unallocated costs were unusually high (₹93 cr net of other income) and other income only ₹${n1(Q1.otherIncome)} cr. PAT was ₹${n0(Q1.pat)} cr (+86%), EPS ₹${Q1.eps}. The CEO sounded cautious on rural demand and food-price policy but kept guidance: foods +8-10%, HPC ~15%, FMCG EBITDA +12-15%, edible-oil volumes +3-5%, and a path to ~₹2,500 cr of annualised EBITDA within ~18 months.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY', 'Q4FY26', 'Comment'], wide: [5], rows: [
      ['Revenue', n0(q1.revenue), n0(q0.revenue), yoy(q1.revenue, q0.revenue), n0(q4.revenue), 'Fourth record quarter in a row'],
      ['EBITDA (Screener)', n0(q1.ebitda), n0(q0.ebitda), yoy(q1.ebitda, q0.ebitda), n0(q4.ebitda), `Margin ${n1(q1.ebitda / q1.revenue * 100)}% vs ${n1(q0.ebitda / q0.revenue * 100)}%`],
      ['Edible oils: revenue / segment result', `${n0(q1.eoRev)} / ${n0(q1.eoRes)}`, `${n0(q0.eoRev)} / ${n0(q0.eoRes)}`, yoy(q1.eoRes, q0.eoRes), `${n0(q4.eoRev)} / ${n0(q4.eoRes)}`, `EBITDA margin ${Q1.eoEbitdaPct}% (company)`],
      ['FMCG: revenue / segment result', `${n0(q1.fmcgRev)} / ${n0(q1.fmcgRes)}`, `${n0(q0.fmcgRev)} / ${n0(q0.fmcgRes)}`, yoy(q1.fmcgRes, q0.fmcgRes), `${n0(q4.fmcgRev)} / ${n0(q4.fmcgRes)}`, `EBITDA ₹${Q1.fmcgEbitda} cr, ${Q1.fmcgEbitdaPct}%; staples −₹${-Q1.staplesEbitda} cr`],
      ['Other income', n0(q1.otherIncome), n0(q0.otherIncome), '–', `${n0(q4.otherIncomeNormal)} (before exceptional)`, 'Lower deposits and fund gains'],
      ['Profit before tax', n0(q1.pbt), n0(q0.pbt), yoy(q1.pbt, q0.pbt), `${n0(q4.pbt)} (after ₹169 cr exceptional)`, 'No exceptional items in Q1FY27'],
      { hl: true, cells: ['**Net profit**', `**${n0(q1.pat)}**`, `**${n0(q0.pat)}**`, `**${yoy(q1.pat, q0.pat)}**`, `${n0(q4.pat)} (₹330 cr tax credit)`, `Tax ${n1(Q1.tax / Q1.pbt * 100)}%, no earlier-year credit`] },
    ], source: 'Q1FY27 results (14-Aug-2026) and call (17-Aug-2026); Screener.in' } },
    { exhibit: { type: 'table', title: 'Guidance vs our FY27E', head: ['Item', 'Company (May/Aug-2026)', 'GAM FY27E'], wide: [1, 2], rows: [
      ['Edible-oil volume / revenue', 'Volumes +3-5%', `Revenue +${AS.segments[0].growth[0]}% (mostly price)`],
      ['Edible-oil EBITDA margin', '"A little below 4%"; band 2-4%', `${AS.segments[0].marginPct[0]}% (duty cut hits H2)`],
      ['FMCG revenue', '~₹12,500 cr (+12%); foods +8-10%, HPC ~15%', `₹${n0(SEGF.fmcg.revenue[0])} cr (+${n1(AS.segments[1].growth[0])}%)`],
      ['FMCG EBITDA', '+12-15% (≈ ₹1,355-1,390 cr)', `₹${n0(SEGF.fmcg.adjEbitda[0])} cr (${n1(AS.segments[1].marginPct[0])}%): below guidance`],
      ['Group EBITDA run-rate', '~₹2,500 cr annualised within ~18 months', `FY27E ₹${n0(F.ebitda[0])} cr, FY28E ₹${n0(F.ebitda[1])} cr, FY29E ₹${n0(F.ebitda[2])} cr`],
    ], source: 'Q4FY26 call (30-May-2026), Q1FY27 call (17-Aug-2026); GAM' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: AMBER. FY26 profit was flattered by a ₹788 cr tax credit; cash conversion is weak; provisions and unallocated costs need watching',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'What we found', 'Flag'], wide: [1], rows: [
      ['Tax credit for earlier years', `₹788 cr in FY26 (₹330 cr in Q4): assessments after the insolvency process accepted expenses claimed and the write-back offered as income; earlier tax adjusted and refunds received. Reported EPS ₹16.68 vs ₹10.68 before one-offs. Also ₹${n1(OIN.fy26.taxRefundInterest)} cr of interest on refunds in other income`, 'Amber: one-off, removed from our history'],
      ['Exceptional items', '₹199 cr in FY26: impairment of wind mills damaged by theft and plants idle for three years (₹169 cr), new labour codes (₹30 cr); ₹22 cr of impairment sat inside FY25 depreciation', 'Amber'],
      ['Cash conversion', `Operating cash flow ₹198 cr (FY25) and −₹333 cr (FY26) against net profit of ₹1,301 cr and ₹1,814 cr: inventory and receivables absorbed the cash`, 'Amber'],
      ['Provisions for doubtful debts', `₹${n0(FY26.doubtfulDebts)} cr charged in FY26 (₹${n0(FY25.doubtfulDebts)} cr in FY25); total provision ~₹1,370 cr, mostly legacy Ruchi Soya receivables`, 'Watch'],
      ['Other income', `FY26 ₹${n0(OIN.fy26.total)} cr, of which ~₹${n0(oiOneOff26)} cr non-recurring (refund interest, fund gains, FX, write-backs); recurring ~₹${n0(oiRecurring26)} cr; TTM to Jun-26 ₹${ttmOi} cr; Q1FY27 ₹${n1(Q1.otherIncome)} cr`, 'Built, not plugged: ₹{{F.otherIncome.0|num}} cr in FY27E'],
      ['Revenue presentation', 'FY25 revenue restated twice (₹34,157 → ₹33,792 → ₹33,758 cr) as schemes and discounts were reclassified; the auditor\'s key audit matter is revenue recognition (rebates and discounts)', 'Watch'],
      ['Auditor', 'Walker Chandiok & Co from FY26 (Chaturvedi & Shah before); unmodified opinion', 'Green'],
      ['ESOP charge', `₹${n1(FY26.esop)} cr in FY26, ₹${n1(FY25.esop)} cr in FY25 (options at up to 20% discount); 1.2 cr options outstanding`, 'Green: expensed'],
    ], source: 'AR FY26 notes 21, 25, 28, 29, 35, independent auditor\'s report; Q4FY26 call; Screener.in cash flows' } },
    { callout: '**What we do about it:** our history and valuation use EPS before one-offs (no tax credit, no exceptional items), our forecasts carry a normal 25.5% tax rate, other income only from recurring items, and working capital that grows with revenue (20% of sales), so free cash flow stays thin until margins rise.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Patanjali group owns ${OH.promoters}% through six entities, led by Patanjali Ayurved (29.6% at Mar-26), Yogakshem Sansthan (14.1%), Patanjali Parivahan (13.5%) and Patanjali Gramudyog Nyas (11.0%). Public holders own ${n1(100 - OH.promoters)}%, above the 25% minimum public shareholding (met after the Jul-2023 OFS). Insurers hold ${OH.insurers}% (LIC 9.1% at Mar-26, up from 7.7%), mutual funds only ${OH.mutualFunds}%, foreign investors ${OH.fiis}% (14.4% at Sep-2024) and individuals and others ${OH.public}% (${n0(OH.shareholders)} shareholders). ${OH.nduPctOfPromoter}% of the promoter shares (26% of the company) are encumbered through non-disposal undertakings, typically given to lenders of promoter-group companies; formal pledges are negligible (2,100 shares). An arbitration award (Oct-2024, under challenge in the Delhi High Court) directs promoter entities to provide, or cause the company to provide, ~5.6 cr post-bonus shares (~5%) to Ashav Advisory; if met by new shares it would dilute minorities.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Patanjali Foods', head: ['Holder', 'Stake', 'Comment'], wide: [2], rows: [
    ...OH.holdersMar26.slice(0, 4).map(([h, s]) => [h, `${s}%`, 'Promoter group (Mar-26)']),
    { hl: true, cells: ['**Promoter group (six entities)**', `**${OH.promoters}%**`, `Jun-26; ${OH.nduPctOfPromoter}% of it under non-disposal undertakings`] },
    ['Life Insurance Corporation of India', '9.13%', 'Mar-26; insurers 9.78% at Jun-26'],
    ['Foreign portfolio investors', `${OH.fiis}%`, 'Down from 14.39% (Sep-2024)'], ['Mutual funds', `${OH.mutualFunds}%`, 'Small'], ['Individuals and others', `${OH.public}%`, `${n0(OH.shareholders)} shareholders`],
  ], source: 'Shareholding pattern Jun-2026 (company website); AR FY26 note 11(d)' } },
  { callout: '**Liquidity and overhangs.** Free float is ~32%, much of it with LIC and retail. Overhangs: the 38% of promoter shares under non-disposal undertakings, the Ashav Advisory award and any further promoter sales.' },
] });

module.exports = { guidance, quality, ownership };
