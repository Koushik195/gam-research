// AWL report, part 4: Q1FY27 and guidance, earnings quality, ownership.
const X = require('./AWL.ctx2');
const { n0, n1, n2, C, D, F, M, SQ, Q1, FY26, FY25, OIN, oiRecurring26, oiOneOff26, ttmOi, ttmJv, AS, SEGF, YRS, fy26, BUILD, VB, nd26 } = X;
const q = k => SQ.find(r => r.q === k), q1 = q('Q1FY27'), q0 = q('Q1FY26'), q4 = q('Q4FY26');
const tot = r => r.eoRev + r.foodRev + r.ieRev;
const MQ = M.quarterly, mq = (key, lab) => MQ[key][MQ.labels.indexOf(lab)];
const yoy = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(Math.round((a / b - 1) * 100))}%`;
const OH = D.ownership, G = C.guidance, FC = C.financeCostNote;

const guidance = {
  id: 'q1fy27', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +18%, operational EBITDA +34%, profit +48%, with all three segments near the top of their ranges; guidance unchanged and deliberately lower',
  blocks: [
    { p: `Q1FY27 (results and call on 30-Jul-2026) was a strong quarter in a messy market. Vegetable-oil prices had jumped ~10% in March after the West Asia conflict, freight and packing costs rose and the rupee weakened; the trade ran down stocks, so edible-oil volume grew only 2%, but revenue per tonne was up 13% and EBITDA per tonne ₹${n0(Q1.eoEbitdaPerT)} (+30%). Food & FMCG grew ${yoy(q1.foodRev, q0.foodRev)} with a ${Q1.foodMarginPct}% margin, and industry essentials had a record quarter (EBITDA ₹${Q1.ieEbitda} cr, +47%). Group operational EBITDA was ₹${Q1.opEbitda} cr (₹4,060 a tonne) and net profit ₹${Q1.pat} cr. The balance sheet moved the other way: standalone working capital rose to ₹${n0(C.workingCapital.standaloneNwc['LTM Jun-26'])} cr from ₹${n0(C.workingCapital.standaloneNwc.FY26)} cr in March. Management kept its guidance, which is well below the quarter's run-rate: edible oils ₹4,000-4,500 a tonne on 5-6% volume growth, industry essentials ₹3,000-3,500 on 8-9%, and food at a 3-4% margin with 18-20% growth. The duty cut of 24-Sep-2026 came after the call.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY', 'Q4FY26', 'Comment'], wide: [5], rows: [
      ['Revenue', n0(tot(q1)), n0(tot(q0)), yoy(tot(q1), tot(q0)), n0(tot(q4)), 'Underlying volume +7%; 1.7 mt'],
      ['Operational EBITDA', n0(q1.opEbitda), n0(q0.opEbitda), yoy(q1.opEbitda, q0.opEbitda), n0(q4.opEbitda), `Margin ${n1(q1.opEbitda / tot(q1) * 100)}% vs ${n1(q0.opEbitda / tot(q0) * 100)}%; reported ₹${q0.reportedEbitda} cr in Q1FY26 before a ₹153 cr hedge gain`],
      ['Edible oils: revenue / segment EBITDA', `${n0(q1.eoRev)} / ${q1.eoEbitda}`, `${n0(q0.eoRev)} / ${q0.eoEbitda}`, yoy(q1.eoEbitda, q0.eoEbitda), `${n0(q4.eoRev)} / n.d.`, `Volume ${q1.eoVol} mt (+2%); ₹${n0(Q1.eoEbitdaPerT)} a tonne`],
      ['Food & FMCG: revenue / segment EBITDA', `${n0(q1.foodRev)} / ${q1.foodEbitda}`, `${n0(q0.foodRev)} / ${q0.foodEbitda}`, yoy(q1.foodEbitda, q0.foodEbitda), `${n0(q4.foodRev)} / n.d.`, `Margin ${Q1.foodMarginPct}% (6.7% a year earlier); rice +${Q1.riceGrowthPct}%, Tops +${Q1.topsGrowthPct}%`],
      ['Industry essentials: revenue / segment EBITDA', `${n0(q1.ieRev)} / ${q1.ieEbitda}`, `${n0(q0.ieRev)} / ${q0.ieEbitda}`, yoy(q1.ieEbitda, q0.ieEbitda), `${n0(q4.ieRev)} / n.d.`, `Volume ${q1.ieVol} mt (+13%); ₹${n0(Q1.ieEbitdaPerT)} a tonne`],
      ['Unallocated cost', `(${q1.unalloc})`, `(${q0.unalloc})`, '', 'n.d.', 'Annualised ~₹316 cr'],
      ['Profit before tax', n0(mq('pbt', 'Q1FY27')), n0(mq('pbt', 'Q1FY26')), yoy(mq('pbt', 'Q1FY27'), mq('pbt', 'Q1FY26')), n0(mq('pbt', 'Q4FY26')), `Includes ₹${Q1.jvShare} cr from joint ventures (₹6 cr)`],
      { hl: true, cells: ['**Net profit**', `**${n0(mq('pat', 'Q1FY27'))}**`, `**${n0(mq('pat', 'Q1FY26'))}**`, `**${yoy(mq('pat', 'Q1FY27'), mq('pat', 'Q1FY26'))}**`, n0(mq('pat', 'Q4FY26')), `EPS ₹${Q1.eps}`] },
    ], source: 'Q1FY27 results presentation and call (30-Jul-2026); Q4FY26 presentation; Screener.in. n.d. = consolidated segment EBITDA not disclosed for the quarter' } },
    { exhibit: { type: 'table', title: 'Guidance vs our FY27E', head: ['Item', 'Company (Apr-Jul 2026)', 'GAM FY27E'], wide: [1, 2], rows: [
      ['Edible-oil volume', G.edibleOil.split(';')[0], `+${VB.eo.volGrowth[0]}% for the year (Q1 +2%)`],
      ['Edible-oil EBITDA per tonne', '₹4,000-4,500', `₹${n0(VB.eo.ebitdaPerT[0])} (Q1 ₹${n0(Q1.eoEbitdaPerT)}; duty-cut stock effect in H2)`],
      ['Food & FMCG revenue', '+18-20% (CEO); mid-teens (CFO)', `+${AS.segments[1].growth[0]}% to ₹${n0(SEGF.food.revenue[0])} cr, incl. Madhur`],
      ['Food & FMCG EBITDA margin', '3-4%; Q1\'s 6% is "not the guidance"', `${AS.segments[1].marginPct[0]}% (₹${n0(SEGF.food.adjEbitda[0])} cr): above guidance`],
      ['Industry essentials', 'Volume +8-9%; ₹3,000-3,500 a tonne', `Volume +${VB.ie.volGrowth[0]}%; ₹${n0(VB.ie.ebitdaPerT[0])} a tonne`],
      ['Capex', '~₹700 cr a year', `₹${AS.capex[0]} cr`],
      ['Vision 2030', 'Revenue above ₹1 lakh cr; EBITDA ~₹4,000 cr; ROCE above 20%', `FY29E revenue ₹${n0(F.sales[2])} cr, EBITDA ₹${n0(F.ebitda[2])} cr: on course for the revenue, ~₹1,100 cr short on EBITDA with a year to go`],
    ], source: 'Q4FY26 call (29-Apr-2026), Investor Day (21-May-2026), Q1FY27 call (30-Jul-2026); GAM' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: AMBER. Nothing hidden, but three presentation choices flatter the headline: where the hedge result is booked, trade credits outside borrowings, and cash flow that counts them as operating',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'What we found', 'Flag'], wide: [1], rows: [
      ['Hedge result', `Net derivative gains go to other income, net losses to other expenses: FY26 reported EBITDA ₹${n0(FY26.reportedEbitda)} cr excludes a ₹${n1(OIN.fy26.derivativeGain)} cr gain; FY23's excluded ~₹699 cr. The company's "operational EBITDA" puts them together`, 'Amber: we use the operational basis everywhere'],
      ['Trade credits from banks', `₹${n0(nd26.tradeCredits)} cr of bank-paid letters of credit and TReDS dues shown outside borrowings; interest-bearing (₹${n0(FC.fy26.wcLoansTradeCredits)} cr with working-capital loans, plus ₹${n0(FC.fy26.fxOnBorrowings)} cr of exchange differences)`, 'Amber: counted as debt in our net debt, EV and DCF'],
      ['Operating cash flow', `₹${n0(FY26.cfo)} cr in FY26 (168% of EBITDA) includes ₹1,009 cr of extra trade credit and a ₹576 cr fall in inventory; interest paid (₹${n0(FY26.interestPaid)} cr) is under financing`, 'Amber'],
      ['Inventory write-downs', 'FY26 cost of materials includes the reversal of ₹93.9 cr of earlier write-downs to net realisable value (₹1.7 cr of new ones): a tailwind to FY26 margins that will not repeat', 'Amber'],
      ['Other income', `FY26 ₹${n1(OIN.fy26.total)} cr: hedge gain ₹${n1(OIN.fy26.derivativeGain)} cr, recurring items ~₹${n0(oiRecurring26)} cr (deposit interest ₹${n1(OIN.fy26.depositInterest)} cr), one-offs ~₹${n0(oiOneOff26)} cr. Twelve months to Jun-26 before the hedge result: ₹${ttmOi} cr, plus ~₹${n0(ttmJv)} cr from joint ventures`, 'Built, not plugged: ₹{{F.otherIncome.0|num}} cr in FY27E incl. joint ventures'],
      ['Exceptional items', `₹${FY26.exceptional} cr in FY26 (past-service cost under the new labour codes); none in FY25`, 'Green: small'],
      ['Acquired goodwill and brand', `GD Foods: ₹${C.acquisitions.gdFoods.goodwill} cr goodwill and a ₹${C.acquisitions.gdFoods.brand} cr brand for ₹${C.acquisitions.gdFoods.pbtFy26} cr of pre-tax profit in FY26; a key audit matter; put/call over the remaining 20%`, 'Watch'],
      ['Disputed duties', '₹558.9 cr paid under protest; the ₹517.7 cr social-welfare-surcharge dispute is fully provided', 'Green'],
      ['Tax', `~27.5% of profit before joint ventures (subsidiary losses get no relief); no earlier-year credits of note`, 'Green'],
      ['Auditor', 'S R B C & Co LLP (EY network); unmodified opinion', 'Green'],
    ], source: 'AR FY26 notes 7, 8, 20, 22, 28, 32, 34, 37, 47, cash-flow statement and auditor\'s report; Q1FY27 presentation' } },
    { callout: '**What we do about it:** history, forecasts and the valuation multiple all use operational EBITDA; trade credits sit in net debt (so the EV/EBITDA and DCF values are after ₹7,000 cr of them); finance cost is forecast on its own line at ₹760-830 cr; other income carries only recurring items and the joint ventures; and working capital grows with revenue at ~9% of sales.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Wilmar International owns ${OH.promoters}% through ${OH.promoterEntity.split(':')[0]}; no pledge is reported. Public holders own ${n2(100 - OH.promoters)}%: foreign portfolio investors ${OH.fiis}% (1% before Adani's exit; they were the main buyers of the 2025 blocks), domestic institutions ${OH.diis}% (mutual funds ${OH.mar26Categories.mutualFunds}% at Mar-26, insurers ${OH.mar26Categories.insurance}%) and ${n0(OH.shareholders)} mostly small shareholders with ~${n1(OH.public + OH.others)}%. The count of small holders has fallen from 12 lakh in late 2023 as the stock halved. We could not obtain the names of the funds above 1% at Jun-2026.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns AWL (Jun-2026)', head: ['Holder', 'Stake', 'Comment'], wide: [2], rows: [
    { hl: true, cells: ['**Lence Pte Ltd (Wilmar International)**', `**${OH.promoters}%**`, '73,99,77,654 shares; 43.94% before buying 13% from Adani in Nov-2025'] },
    ['Foreign portfolio investors', `${OH.fiis}%`, '0.95% in Sep-2024; 21.9% in Mar-2026'],
    ['Domestic institutions', `${OH.diis}%`, `Mutual funds ${OH.mar26Categories.mutualFunds}% (Mar-26)`],
    ['Public and others', `${n2(OH.public + OH.others)}%`, `${n0(OH.shareholders)} shareholders; resident individuals ${OH.mar26Categories.residentIndividuals}% (Mar-26)`],
    ['Employee welfare trust', '~0.5%', '63.3 lakh shares bought in the market for the 2024 option scheme'],
  ], source: 'Screener.in shareholding (BSE filings to Jun-2026); AR FY26 note 16 and corporate governance report' } },
  { callout: '**Liquidity and overhangs.** Free float is now ~43% and the Adani overhang has cleared. What remains: Wilmar could sell down or buy more (it holds 56.94% against a 75% cap), and the foreign funds that bought at ₹275 are sitting on a loss of about a third.' },
] });

module.exports = { guidance, quality, ownership };
