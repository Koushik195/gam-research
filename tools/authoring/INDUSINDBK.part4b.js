// IndusInd Bank report, part 4b: competitive advantage scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./INDUSINDBK.ctx');
const { C, F, n0, n1, Q1, G, GV, K } = X;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real in vehicle finance, weak in deposits, unproven in the books it is now growing',
  blocks: [
    { p: 'A bank\'s moat shows up as a lasting gap between what it earns and what it pays for money, staff and bad debts, through a cycle. IndusInd earned 13-16% ROE for years, but part of that was booked income that did not exist, and part was a high-yield book that lost heavily in the micro-loan downturn. We test where a real edge remains.' },
    { verdicts: [
      ['Vehicle finance', 'Advantage', `₹${n0(Q1.mix.vehicle)} cr book across trucks, LCVs, cars, construction equipment, two-wheelers and tractors; 35+ years; "market leader in most products" (company); net slippages 2.01% annualised in Q1.`, 'Durable, but management admits it has "lost some market share over the last few years".'],
      ['Rural and micro loans', 'Parity', `Micro book ₹${n0(Q1.mix.microLoans)} cr (−43% YoY); ~1.6 lakh villages; BFIL distribution; ${Q1.cgfmuCover}% under the CGFMU guarantee.`, 'Reach is real; returns through a cycle were poor and the book is being reshaped.'],
      ['Deposit franchise', 'Disadvantage', `CASA 29.4%; cost of deposits ${K.find(r => r.q === 'Q1FY27').costOfDeposits}%, ~150bp above the closest peer (management).`, 'The structural weakness; trust was dented in 2025.'],
      ['Wholesale and SME', 'Parity', 'Wholesale +11% QoQ under a RAROC/reciprocity framework; 82% A− or better; SME 13% of the book.', 'Competes head-on with the large banks; no pricing power.'],
      ['Cost', 'Parity', `Opex ₹${n0(Q1.opex)} cr in Q1 (−13% YoY); cost-to-income ~57% in Q1 on our reported basis.`, 'Room to improve; AI and process automation are the stated levers.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Q1FY27 presentation p14-16, p30 and call (22-Jul-2026); GAM Research' },
    { callout: '**Honest verdict:** IndusInd has a moat in vehicle finance and a distribution edge in rural India. It has no deposit moat, and the controls failure showed the old earnings power was partly illusory. Until the rebuilt bank shows two or three years of clean ~1% ROA, we treat it as a narrow-moat mid-size bank (Competitive position AMBER).' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +72% on lower provisions and costs; NIM still slipping',
  blocks: [
    { p: `Q1FY27 (Apr-Jun 2026): NII +1% YoY to ₹${n0(Q1.nii)} cr (incl. ₹${Q1.oneOffInterest} cr one-off interest on a tax refund), other income −17% to ₹${n0(Q1.otherIncome)} cr, operating expenses −13% to ₹${n0(Q1.opex)} cr, operating profit +8% to ₹${n0(Q1.ppop)} cr (₹${n0(Q1.ppopNormalised)} cr normalised), provisions −21% to ₹${n0(Q1.provisions)} cr and net profit +72% to ₹${n0(Q1.pat)} cr. ROA was ${Q1.roaReported}% reported and ${Q1.roaNormalised}% normalised; ROE ${Q1.roeReported}%.` },
    { exhibit: { type: 'table', title: 'Guidance vs Q1 and our forecast', head: ['Metric', 'Guidance (Jul-2026)', 'Q1FY27 actual', 'GAM FY27E'], wide: [1], rows: [
      ['ROA', 'Exit FY27 at 1% (60% from PPOP, 40% from credit cost)', `${Q1.roaNormalised}% normalised`, '{{F.roa.0|pct}} for the year on total assets'],
      ['Loan growth FY27', 'In line with the market', '−2.2% YoY, +3.3% QoQ', '{{F.aumGrowth.0|pct}} (net advances)'],
      ['NIM', 'Pressure in Q2, recovery in Q3-Q4', '3.35% normalised', '{{F.nim.0|pct}} (NII ÷ average advances)'],
      ['Credit cost', 'Lower (40% of the ROA bridge)', '1.74% (company basis)', '{{F.creditCost.0|pct}} of average net advances'],
      ['ECL transition (1-Apr-2027)', '1-1.5% of loans, one-time', '–', 'Not modelled (sensitivity)'],
    ], source: 'Q1FY27 call (22-Jul-2026); GAM estimates' } },
    { callout: `**Our read:** the Q1 beat was real but flattered: about ₹284 cr of interest came from a tax refund, and opex was held down by lower statutory costs and deferred disbursal-linked costs that management says will come back as retail grows. We forecast FY27E profit of ₹${n0(F.pat[0])} cr (ROA {{F.roa.0|pct}}), consistent with a ~0.9-1.0% exit rate.` },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: the past numbers were wrong; the present ones carry one-offs and an emphasis of matter',
  blocks: [
    { bullets: [
      `**Restated reality:** ${GV.fraudConclusion.text.split('; derivative')[0]}. In FY25 the bank booked a ₹1,960 cr one-off derivative charge in other income and reversed ₹674 cr of micro-loan interest and ₹173 cr of fees (AR FY26 notes 4.7 and 21.1; Q4FY25 presentation).`,
      `**Auditors:** ${GV.auditor.text}`,
      `**Controls:** ${GV.auditTrail.text} The board's executive Project Management Group says the fixes "have been since implemented effectively" (AR FY26 note 21.1).`,
      `**Frauds reported:** ${GV.fraudsReported.text}`,
      `**One-offs now:** Q1FY27 includes ₹${Q1.oneOffInterest} cr of interest on an income-tax refund (normalised NIM 3.35% vs 3.57% reported). Write-offs of ₹1,435-2,612 cr a quarter keep reported GNPA down.`,
      '**Book value:** the bank reports ₹832 a share (Jun-26) while equity ÷ shares on Screener gives ~₹844 at Mar-26; the presentation does not reconcile the two (gap). We use Screener\'s book, as the bank set does.',
    ] },
    { callout: '**Accounting flag AMBER:** the accounting failures were found by the bank, quantified by an external agency, written off in FY25 and classified as fraud, and FY26 carries an unmodified audit opinion. We do not go RED on today\'s accounts. But the emphasis of matter, the management-override key audit matter and the late audit trail mean we give less weight to reported profit until a full clean year has been audited. Governance is a separate flag (RED; next chapters).' },
  ],
};

module.exports = { moat, guidance, earningsQuality };
