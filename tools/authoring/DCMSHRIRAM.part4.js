// DCM Shriram report, part 4: Q1FY27 and guidance, earnings quality (one-offs, tax, incentives), management & governance.
const X = require('./DCMSHRIRAM.ctx2');
const { n0, n1, n2, C, D, F, A, b } = X;
const Q = C.q1fy27, RP = C.relatedParties, PY = C.pay;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: reported PAT ₹693 cr, normal PAT ₹147 cr (+28%); chemicals strong on a temporary ECU spike, Bioseed hit by the monsoon; guidance is about capex ending and debt staying below 1.5x EBITDA',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26 (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'Change'], rows: [
      ['Net revenue', n0(Q.revenue), n0(Q.q1fy26.revenue), `+${n1((Q.revenue / Q.q1fy26.revenue - 1) * 100)}%`],
      ['PBDIT (incl. other income)', n0(Q.pbdit), n0(Q.q1fy26.pbdit), `+${n1((Q.pbdit / Q.q1fy26.pbdit - 1) * 100)}%`],
      ['Reported PAT', n0(Q.pat), n0(Q.q1fy26.pat), 'n.m.'],
      ['  of which section 80-IA tax adjustment (earlier years)', n0(Q.taxAdj80IA), '–', 'MAT credit ₹376 cr + current-tax reversal ₹98 cr'],
      ['  of which exceptional gain (land; Polytech stake)', n0(Q.exceptionalGain), '–', 'Pre-tax'],
      ['Normal PAT (company)', n0(Q.patNormal), n0(Q.q1fy26.pat), `+${n1((Q.patNormal / Q.q1fy26.pat - 1) * 100)}%`],
      ['Net debt (company)', n0(Q.netDebt), n0(Q.netDebtJun25), 'Two acquisitions (~₹450 cr) and ~₹1,000 cr capex over the year'],
    ], source: 'Q1FY27 results presentation pp.7, 25 (28-Jul-2026); Q1FY27 call' } },
    { exhibit: { type: 'table', title: 'What management said (by 30-Sep-2026)', head: ['Topic', 'Guidance / statement', 'Our use'], wide: [1], rows: [
      ['Capex', C.guidance.capexFy27, 'FY27E ₹1,000 cr, then ₹700 / 650 cr'],
      ['Net debt', `${C.guidance.netDebtFy27}; ${C.guidance.leverageCap}`, `We model ₹${n0(-F.treasury[0])} cr at Mar-27E on the Screener basis (incl. leases)`],
      ['Tax', 'P&L at ~25%, cash tax ~19% for at least five years while MAT credit is used', 'Book rate 25.2%; MAT credit valued separately (₹' + X.MAT.pv + ' cr)'],
      ['Caustic / chlorine', `${C.guidance.ecu}. ${C.guidance.chlorine}`, 'ECU ~₹30,500 for FY27E'],
      ['Fenesta', C.guidance.fenesta, 'Growth 20% / 18% / 16%'],
      ['Restructuring', C.reorganisation.q1, 'Not in our numbers or target'],
    ], source: 'Q4FY26 call (15-May-2026), Q1FY27 call (30-Jul-2026)' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER. Clean audit, but two large non-cash tax credits in two quarters, a state incentive inside "other income" that management counts in Chemicals, and segment one-offs nearly every year',
  blocks: [
    { exhibit: { type: 'table', title: 'One-offs and classification issues we adjust for or flag', head: ['Item', 'Amount (₹ cr)', 'Where it sits', 'Our treatment'], wide: [3], rows: [
      ['Deferred-tax remeasurement on moving to section 115BAA (Q4FY26)', '239', 'FY26 tax line (credit)', 'Removed from FY26 EPS before one-offs (₹40.55 vs ₹54.73); P/E history uses it'],
      ['Labour-code provision (FY26 exceptional)', '23.4', 'Exceptional item (Q3 charge, part reversed in Q4)', 'Added back'],
      ['Section 80-IA tax order for six earlier years (Q1FY27)', '474.3', 'Q1FY27 tax line (credit)', 'Not in forecasts; ₹98 cr refund added to cash, ₹376 cr MAT credit valued at PV'],
      ['Land sale and 50% Polytech stake sale (Q1FY27)', '79.4', 'Exceptional gain', 'Not in forecasts'],
      ['Gujarat Industrial Policy incentive', '97 (FY26), 23 (FY25)', 'Other income in the accounts; inside Chemicals PBDIT in the segment report', 'Forecast at ₹80 cr in other income; not capitalised in the target (sensitivity ~₹' + n0(X.incentiveUplift) + ' a share)'],
      ['Segment one-offs (power-tariff, retention-price, electricity-duty arrears)', '±10-36 a year', 'Segment PBDIT', 'Left in history; none forecast'],
    ], source: 'Q4FY26 and Q1FY27 presentations; AR FY26 notes 20, 48' } },
    { p: `Cash conversion is fine: cash from operations was ₹${n0(A.cfo[b])} cr in FY26 against EBITDA of ₹${n0(A.ebitda[b])} cr (Screener CFO/EBITDA 88%; 92-101% in FY23-25). Deloitte Haskins & Sells gave unmodified opinions for FY26. Capitalised interest fell in FY26 as projects were completed (net finance cost ₹89 cr vs ₹48 cr), which is why reported interest jumped. The urea subsidy receivable (₹189 cr at Mar-26, ₹292 cr at Jun-26) is accrued on claims pending notification by the government, standard practice in the industry.` },
  ],
};

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: AMBER. A competent, conservative family with no pledges and a clean audit, but ₹62 cr of family executive pay, a restructuring review with no timetable, and a board chaired by the senior MD',
  blocks: [
    { p: `Four family members are executive directors: Ajay S. Shriram (Chairman & Senior Managing Director), Vikram S. Shriram (Vice Chairman & MD), Ajit S. Shriram (Joint MD) and Aditya A. Shriram (Deputy MD); K.K. Sharma is whole-time director (EHS). The board has 14 members, 7 of them independent, plus an LIC nominee. Remuneration to executive directors and their relatives was ₹${n2(RP.execPayCr)} cr in FY26 (₹${n2(RP.execPayCrFy25)} cr in FY25), ₹${n2(RP.execPayShortTerm)} cr of it salary and commission; that is ~7% of reported and ~10% of underlying FY26 profit. The three senior brothers earned ${PY.ratios.slice(0, 3).map(r => `${r[1]}x`).join(', ')} the median employee; their pay rose ~10-11% against +5.4% for the median employee, and Aditya Shriram's by 48.5% (AR FY26). The holding company received ₹104 cr of dividends in FY26.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Promoter stake and pledges', '66.5% (Sumant Investments 63.03%), unchanged since FY19; nil encumbrance declared for FY26 (secondary report of the filing)', 'Green'],
      ['Related parties', `Rent to relatives of KMP ₹${RP.rentToKmpRelatives} cr; power bought from associate renewable SPVs ₹${n0(RP.powerFromAssociates)} cr (group-captive structures); no loans to promoter entities disclosed`, 'Green'],
      ['Pay', `₹${n2(RP.execPayCr)} cr to executive directors and relatives; commission payable ₹${n2(RP.commissionPayable)} cr; ratios ${PY.ratios.slice(0, 3).map(r => r[1]).join('/')}:1`, 'Red'],
      ['Board', '14 directors, 7 independent, LIC nominee; the Chairman is also the Senior MD', 'Amber'],
      ['Audit and accounting', 'Deloitte Haskins & Sells, unmodified; large tax credits clearly disclosed', 'Green'],
      ['Capital allocation', '₹4,900 cr of capex since FY23 plus ₹450 cr of acquisitions; EBITDA still below FY22; ROCE 13%', 'Amber'],
      ['Restructuring', 'Review announced 4-Mar-2025; committee did not meet in FY26 (AR); management says it will file within FY27', 'Amber'],
      ['Disclosure', 'Quarterly segment PBDIT, volumes, realisations and capital employed; quarterly calls with transcripts', 'Green'],
    ], source: 'AR FY26 (Board\'s report annexure, corporate governance report, notes 31 and 53); Q1FY27 call; company.json' } },
    { callout: '**Our read:** governance is acceptable, not a reason to own the stock. Pay is the clearest issue: four family executives take more than a tenth of underlying profit. We would watch for a restructuring scheme that leaves minority shareholders with the commodity businesses and moves the consumer brands elsewhere; nothing published by 30-Sep-2026 says that is the plan, and the board\'s stated objectives (4-Mar-2025) were growth with an optimal capital structure, focus, and "potentially unlocking shareholder value".' },
  ],
};

module.exports = { guidance, quality, governance };
