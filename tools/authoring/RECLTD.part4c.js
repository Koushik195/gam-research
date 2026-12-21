// REC Ltd report, part 4c: Q1FY27 and guidance; earnings quality (FX and hedge accounting, write-backs, fees, tax).
const X = require('./RECLTD.ctx');
const { C, F, AS, M, n0, n1, n2, pc, Q1, F26, GD, mosl } = X;
const Qq = M.quarterly, qi = p => Qq.periods.indexOf(p), q1 = qi('Jun 2026'), q4 = qi('Mar 2026'), q0 = qi('Jun 2025');
const qv = (k, i) => n0(Qq[k][i]);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit −6% YoY, disbursements −43%; a ₹962 cr write-back offset ₹1,210 cr of FX and fair-value losses',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore unless stated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY', 'QoQ'], rows: [
      ['Total income', qv('sales', q0), qv('sales', q4), qv('sales', q1), pc((Qq.sales[q1] / Qq.sales[q0] - 1) * 100), pc((Qq.sales[q1] / Qq.sales[q4] - 1) * 100)],
      ['Interest expense', qv('interest', q0), qv('interest', q4), qv('interest', q1), pc((Qq.interest[q1] / Qq.interest[q0] - 1) * 100), pc((Qq.interest[q1] / Qq.interest[q4] - 1) * 100)],
      ['Opex + FX/fair-value losses + provisions', qv('expenses', q0), qv('expenses', q4), qv('expenses', q1), '', ''],
      ['Profit before tax', qv('pbt', q0), qv('pbt', q4), qv('pbt', q1), pc((Qq.pbt[q1] / Qq.pbt[q0] - 1) * 100), pc((Qq.pbt[q1] / Qq.pbt[q4] - 1) * 100)],
      { hl: true, cells: ['**Net profit**', qv('pat', q0), qv('pat', q4), `**${qv('pat', q1)}**`, pc((Qq.pat[q1] / Qq.pat[q0] - 1) * 100), pc((Qq.pat[q1] / Qq.pat[q4] - 1) * 100)] },
      ['Disbursements', '59,508', '45,731', n0(Q1.disbursements), '−43%', '−26%'],
      ['Loan book (period end)', '5,84,568', '5,83,659', n0(Q1.loanBook), '+0.9%', '+1.1%'],
      ['NIM, company (%)', '–', '3.43 (FY26)', String(Q1.nimCo), '', ''],
      ['Gross Stage 3 (%)', '–', '0.24', '0.23', '', ''],
    ], source: 'Screener.in (consolidated quarterly), Q1FY27 presentation, Emkay and Motilal Oswal (Jul-2026)' } },
    { p: `Three items explain the quarter. **(1) Exchange loss of ₹${n0(Q1.fxLoss)} cr** (₹94 cr in Q4FY26) as the rupee fell, plus a **₹${n0(Q1.fvLoss)} cr fair-value loss** on investments. **(2) A ₹${n0(Q1.writeBack)} cr provision write-back** (credit cost −16bp for the quarter, −0.66% annualised) as standard-asset cover fell to ${Q1.stdAssetCover}% from ${Q1.stdAssetCoverPrev}%. The two roughly cancel. **(3) Weak volumes**: disbursements −43% YoY, so NII grew only ~5% QoQ on a lower funding cost. Standalone PAT was ₹${n0(Q1.patSa)} cr (−6.8% YoY); RoNW ${Q1.roeCo}%. Motilal Oswal called it "weak" and cut its FY28 EPS 3% for lower growth; Emkay called it a "muted starter".` },
    { exhibit: { type: 'table', title: 'What management guided and what happened', head: ['Topic', 'What was said (when, who)', 'Outcome by 30-Sep-2026', 'Our assumption'], wide: [1, 2], rows: [
      ['Loan growth FY26', GD.growthFy26, 'FY26 +3.0%; Q1FY27 +1.1% QoQ', `${F.aumGrowth.map(v => n0(v)).join(' / ')}% FY27-29E`],
      ['Prepayments', GD.prepayments, 'FY26 repayments ₹1,90,619 cr (34% of the opening book); Q1FY27 slower', 'Repayment rate back to ~FY25 levels'],
      ['NIM and spread', GD.nim, 'Company NIM 3.43% (FY26), 3.34% (Q1FY27); spread 2.53%', 'NIM (our basis) 3.63% → 3.46%'],
      ['Long-term', GD.longTerm, 'Book ₹5.9 lakh cr (Jun-2026); needs ~14% a year', 'Not assumed (~9% a year)'],
      ['Stressed assets', GD.assetQuality, 'Stage 3 ₹1,383 cr; two NCLT cases left', 'No further write-backs'],
      ['Hedging', GD.hedging, 'Q1FY27 exchange loss ₹910 cr', 'FX loss ₹480 cr a year from FY28E'],
      ['FY27 growth', GD.fy27, '–', '7% FY27E'],
    ], source: 'Q2FY26 call transcript (29-Oct-2025); company presentations; broker notes' } },
    { callout: '**Credibility check:** management\'s FY26 growth guidance (11-12%, reaffirmed as late as Oct-2025) missed badly (3%), and no FY27 number was given in a transcript we could find; its asset-quality calls (Sinnar resolved in FY26, Stage 3 to near zero) were right. We give it credit on quality, not on growth.' },
  ],
};

const XI = X.XI;
const earningsQuality = {
  id: 'earnings-quality', nav: 'Earnings quality', kicker: 'Accounts', title: 'Earnings quality: clean lending, noisy currency: FX losses, hedge reserves and write-backs move profit by up to 8% a year',
  blocks: [
    { p: 'We rate accounting **GREEN**. REC\'s products are plain long-term loans; the joint statutory auditors appointed by the Comptroller and Auditor General (Kailash Chand Jain & Co. and SCV & Co. LLP for FY26) gave unmodified opinions on the standalone and consolidated results (AR FY26, corporate governance report). Expected credit loss is the main judgement, as at every lender. The noise in reported profit comes from four places, none of them hidden.' },
    { bullets: [
      `**Foreign exchange:** exchange losses of ₹330 cr (FY21), ₹800 cr (FY22), ₹1,110 cr (FY23), ₹170 cr (FY24), ₹210 cr (FY25), ₹${n0(F26.fxLoss)} cr (FY26) and ₹${n0(Q1.fxLoss)} cr in Q1FY27 alone. Hedge fair-value changes go to other comprehensive income instead (cash-flow hedge reserve −₹${n0(-F26.cashFlowHedgeOci)} cr in FY26, partly offset by +₹${n0(F26.costOfHedgingOci)} cr of cost-of-hedging reserve), so book value can move ₹3,000-6,000 cr in a year without touching profit.`,
      `**Fair-value changes:** a ₹${n0(F26.fvLoss)} cr loss in FY26 (a ₹348 cr gain in FY25) and ~₹300 cr in Q1FY27, on investments and derivatives not in hedge relationships.`,
      '**Provision write-backs:** a net write-back of ₹1,358 cr in FY24 (PAT +27%) and ₹962 cr in Q1FY27, as old stressed loans were resolved above their written-down value and standard-asset cover was cut. With Stage 3 at ₹1,383 cr there is little left to write back.',
      `**Fees:** fee and commission income jumped to ₹${n0(F26.feesCommission)} cr in FY26 from ₹394 cr (likely prepayment and processing fees on the record sanctions; not broken down) and fell back to ~₹110 cr in Q1FY27. We use the Q1 run-rate.`,
      '**Tax:** the effective rate (~21%) is below the statutory 25.2% because REC transfers profit to a special reserve deductible under section 36(1)(viii); a change in that deduction would cut profit ~5%.',
      '**Screener vs company:** Screener\'s consolidated statements include RECPDCL (₹26 cr of profit); its expenses include FX and fair-value losses and provisions; its "TTM" column already includes the Sep-2026 quarter, which we do not use.',
    ] },
    { p: `**Profit before these items.** Taking FX and fair-value losses out and write-backs out (pre-tax ₹ cr: FY21 ${XI.FY21}, FY22 ${XI.FY22}, FY23 ${XI.FY23}, FY24 +${XI.FY24}, FY25 +${XI.FY25}, FY26 ${XI.FY26}), "clean" EPS differs from reported by −7% to +8% a year; in FY27E Q1's write-back and losses roughly cancel and we forecast normal FX losses from FY28E. We use this series only as a sensitivity for the P/E cross-check; the P/B target is built on reported book.` },
  ],
};

module.exports = { guidance, earningsQuality };
