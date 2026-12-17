// SONATSOFTW report, part 3: moat, guidance record, earnings quality, ownership, governance. Forecasts in part3b (re-exported).
const X = require('./SONATSOFTW.ctx');
const { n0, n1, rup, A, b, Q1, QI, QD, FY26, FY25, C, EX, PG, mcap, shortDate, op, HIST, A24, A25, A26 } = X;
const SH = X.M.shareholding, shAt = (k, p) => SH.rows[k][SH.periods.indexOf(p)];
const pr = shAt('Promoters', 'Jun 2026'), ffVal = mcap * (100 - pr) / 100, BS = FY26.balance, O = C.ownership, MG = C.management;
const cc = i => Math.round(A.cfo[i] / A.pat[i] * 100);

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: a 30-year Microsoft partnership and sticky licence renewals; no pricing power on either side of the business',
  blocks: [
    { verdicts: [
      ['Microsoft partnership', 'Medium', 'Partner for 30+ years; US$650m+ of annual revenue tied to the Microsoft stack; one of about 40 firms in the Copilot agents Depth Partner programme (management).', 'Real access and credibility; but the partner is also the supplier that took customers direct in FY26.'],
      ['Domestic customer base', 'Medium', `${QD.annuityPct}% of billing is annuity; ${QD.cloudPct}% is cloud; billing up from ₹${n0(C.domestic.fy.FY20.rev)} cr to ₹${n0(A26.domRevCr)} cr in six years.`, `Renewals are sticky, margins are not: gross contribution is ${n1(A26.domGcPctOfRev)}% of billing (${n1(A24.domGcPctOfRev)}% in FY24).`],
      ['Services client relationships', 'Weak', `Top ten clients ${QI.top10Pct}% of revenue; ${QI.clients10m} clients above US$10m. FY26: one large BFSI client lost, one large retail client ramped down, the largest account weak.`, 'Concentrated and, on the evidence of FY26, not protected.'],
      ['Scale', 'Weak', `US$${HIST.usdRevM.FY26}m of services revenue against ₹${n0(PG.COFORGE.salesFy26)} cr, ₹${n0(PG.PERSISTENT.salesFy26)} cr and ₹${n0(PG.MPHASIS.salesFy26)} cr of FY26 revenue at Coforge, Persistent and Mphasis.`, 'Too small to lead large deals; competes on Microsoft depth.'],
      ['Margins', 'Weak', `Services EBITDA margin ${HIST.intlEbitdaPct.FY22}% (FY22) → ${HIST.intlEbitdaPct.FY26}% (FY26) → ${QI.ebitdaPct}% (Q1FY27), with offshore share already ${QI.offshorePct}%.`, 'The margin has fallen through a period when most levers were pulled.'],
      ['Growth record', 'Weak', `US$ revenue US$${HIST.usdRevM.FY24}m (FY24) → US$${HIST.usdRevM.FY26}m (FY26) after an acquisition that cost about ₹890 cr in earn-out alone over FY25-26.`, 'No organic growth to show for the capital spent.'],
      ['Capital needs', 'Strong', `Capex ${n1(A.capex[b] / A.sales[b] * 100)}% of revenue; ROE ${Math.round(A.roe[b])}% in FY26 even with ₹${n0(BS.goodwillCr)} cr of goodwill.`, 'Cash-generative; the dividend is safe if no new acquisition is made.'],
    ].map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM Research compilation (company filings, presentations and calls; Screener peer data, 30-Sep-2026)' },
    { callout: '**Honest verdict:** Sonata has a position, not a moat. Being Microsoft\'s long-standing partner brings work and renewals, but Sonata sets the price in neither business: Microsoft sets the reseller terms, and services clients have cut or left without penalty. That supports a multiple below the sector\'s, which is what the stock now has.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Credibility', title: 'Guidance record: no numeric guidance, and the one margin steer given in May-2026 was missed by five points a quarter later',
  blocks: [
    { exhibit: { type: 'table', title: 'What was said and what happened', head: ['When', 'Said', 'Outcome'], wide: [1, 2], rows: [
      ['Q3FY24 (FY24)', 'Quant earn-out revalued upwards because the business was beating its targets (exceptional charge)', `International US$ revenue then flat for two years (US$${HIST.usdRevM.FY24}m in FY24, US$${HIST.usdRevM.FY26}m in FY26); ₹${n1(EX.contingentReversalCr)} cr of the earn-out written back in FY26 as not payable`],
      ['11-May-2026 (Q4FY26 call)', 'International margin to stay "similar" in the short run (Q4FY26: 20.2%)', `Q1FY27: ${QI.ebitdaPct}%`],
      ['7-Aug-2026 (Q1FY27 call)', '"From this quarter, we expect EBITDA to have a positive traction every quarter in this year"; CFO declined to name a steady-state international margin', 'To be tested from the Q2FY27 results (due by mid-November 2026)'],
      ['7-Aug-2026', 'Top five clients: "a kind of stability... growth back in top five in few couple of more quarters later"', 'Open; top-10 share fell from 56% to 51% in a year'],
      ['7-Aug-2026', 'Domestic: "confident that we will continue our growth momentum"; direct-billing risks "now behind us"', `Q1FY27 gross contribution +${QD.gcYoyPct}% YoY supports it; one quarter so far`],
      ['7-Aug-2026', 'Tax rate "around 25%"', `Q1FY27 ${Q1.etrPct}%; FY26 ${n1(FY26.taxCr / FY26.pbtCr * 100)}%`],
    ], source: 'Q4FY26 and Q1FY27 earnings-call transcripts; Q4FY24 and Q4FY25 presentations; AR FY26' } },
    { callout: `**Our read:** management gives no revenue or margin guidance, so the record is thin; where it did steer (the international margin in May-2026) it was wrong within a quarter, under a CEO who had been in the job for two days. We give the new team no credit for margin recovery beyond what cost timing explains: ${X.SEG[0].intlM}% in FY27E against ${HIST.intlEbitdaPct.FY26}% in FY26.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: cash conversion is fine; profit has leaned on forex gains, and exceptional items have hit two of the last three years',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings quality checks', head: ['Check', 'Finding', 'Verdict'], wide: [1], rows: [
      ['Cash conversion', `Operating cash flow ₹${n0(A.cfo[b])} cr in FY26 = ${cc(b)}% of profit; ₹${n0(A.cfo[b - 1])} cr in FY25 (${cc(b - 1)}%), ₹${n0(A.cfo[b - 2])} cr in FY24 (${cc(b - 2)}%). Year-end cash swings with vendor payments in the reselling business`, 'Good over a cycle; noisy in any one year'],
      ['Exceptional items', `FY24: ₹175 cr after tax (earn-out revaluation and a US$21m write-off). FY26: ₹${n1(Math.abs(FY26.exceptionalNetCr))} cr net (receivable allowance ₹${n1(Math.abs(EX.receivableImpairmentCr))} cr, Labour Codes ₹${n1(Math.abs(EX.labourCodesCr))} cr, less ₹${n1(EX.contingentReversalCr)} cr of earn-out written back)`, 'Watch: "one-offs" in two of three years, both tied to the international business'],
      ['Other income', `₹${n1(FY26.otherIncomeCr)} cr in FY26 = ${Math.round(FY26.otherIncomeCr / FY26.pbtBeforeExceptionalCr * 100)}% of PBT before exceptional items. Forex gain ₹${n1(op.fxGain)} cr less derivative loss ₹${n1(Math.abs(op.derivativeLoss))} cr = ₹${n1(X.fxNet26)} cr; treasury income only ₹${n1(X.treInc26)} cr. Q1FY27 had a forex loss of ₹${Q1.fxLossCr} cr`, 'Watch: we model no forex gain after FY27'],
      ['Receivables', `Full allowance for one overseas customer (US$10.64m) now in litigation; allowances are ${BS.eclOverseasPct}% of overseas receivables (₹${n0(BS.eclOverseasCr)} cr). Debtor days: international ${QI.dso}, domestic ${QD.dso}`, 'Watch'],
      ['Acquisition accounting', `Goodwill ₹${n0(BS.goodwillCr)} cr and other intangibles ₹${n0(BS.otherIntangiblesCr)} cr (${Math.round((BS.goodwillCr + BS.otherIntangiblesCr) / BS.netWorthCr * 100)}% of net worth); amortisation of intangibles ₹${n1(FY26.daParts.intangibles)} cr in FY26. No goodwill impairment, though the acquired business's growth has stopped`, 'Watch'],
      ['Capitalised development', `Intangibles under development ₹${n0(BS.intangiblesUnderDevCr)} cr at Mar-2026`, 'Small, but rising platform spend sits outside EBITDA'],
      ['Incentive reversals', 'FY26 employee cost is after a ₹28.2 cr reversal of key-management long-term incentive provisions; Q4FY26 had a one-time compensation benefit worth ~2 points of international margin', 'FY26 margins were flattered; part of why Q1FY27 fell'],
      ['Tax', `Effective rate ${n1(FY26.taxCr / FY26.pbtCr * 100)}% in FY26 and ${Q1.etrPct}% in Q1FY27; income-tax assets of ₹${n0(BS.incomeTaxAssetsCr)} cr on the balance sheet; we use 24.2% for FY27E and 25% after`, 'Stable'],
      ['EPS basis', `Company ₹${FY26.epsCompany} (excludes trust shares) vs ₹${FY26.epsScreener} on all shares; before exceptional items ₹${X.EPS26ADJ} (our estimate at a 25% tax effect; the company does not disclose it)`, 'Three EPS figures for one year: we say which each time'],
    ].map(r => r.map(rup)), source: 'AR FY26 (notes 4, 13, 22, 29, 30, 32, 35); FY26 and Q1FY27 results and calls; Screener.in; GAM Research' } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The promoters, the ${O.promoters.replace(/ \(five holders.*$/, '')}, own ${pr}% (unchanged since at least Dec-2023) and hold one non-executive board seat. Hemendra Kothari held ${O.hemendraKothariPct}% and HDFC Mutual Fund ${O.hdfcMfPct}% at Mar-2026 (AR FY26). The free float (~${n1(100 - pr)}%) was worth ~₹${n0(ffVal)} cr at the ${X.ASOF_TXT} price. Foreign investors cut from ${shAt('FIIs', 'Dec 2023')}% (Dec-2023) to ${shAt('FIIs', 'Jun 2026')}% (Jun-2026); domestic institutions rose from ${shAt('DIIs', 'Dec 2023')}% to ${shAt('DIIs', 'Jun 2026')}%. The public holds ${n1(shAt('Public', 'Jun 2026'))}% (${n0(O.shareholdersMar26)} shareholders at Mar-2026).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Dec-2023 to Jun-2026', head: ['Holder', 'Dec-2023', 'Mar-2025', 'Mar-2026', 'Jun-2026'], rows: [['Promoters (Rajan Raheja family)', 'Promoters'], ['Foreign portfolio investors', 'FIIs'], ['Domestic institutions', 'DIIs'], ['Public and others', 'Public']].map(([n, k]) => [n, ...['Dec 2023', 'Mar 2025', 'Mar 2026', 'Jun 2026'].map(p => `${Number(shAt(k, p)).toFixed(2)}%`)]), source: 'BSE shareholding pattern via Screener.in (Jun-2026 is the last pattern public by 30-Sep-2026)' } },
  { callout: '**Our read:** foreign investors sold as growth stopped; domestic funds bought. A 28% promoter stake with no executive role means management, not the family, runs the company.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a non-executive chairman and small related-party flows; but a CEO exit, a covenant waiver and a discretionary earn-out write-back in one year',
  blocks: [
    { p: `**People.** ${rup(MG.ceoChange)} ${MG.others} **Board:** ${MG.board}` },
    { verdicts: [
      ['Board and promoters', 'Good', 'Non-executive chairman; promoter family holds 28.17% and one non-executive seat; auditor B S R & Co. LLP.', 'Professional management with an arm\'s-length promoter.'],
      ['Related parties', 'Good', 'Note 35 shows key-management pay and little else (an entity with common key management, Outlook Publishing, had an advance of ₹0.24 cr in FY25).', 'No promoter-group dealings of any size found.'],
      ['Management change', 'Watch', 'MD and CEO Samir Dhir did not extend his contract and left on 8-May-2026, the day after the FY26 results; successor is a 30-year insider; a new Chief AI Officer in Q1FY27.', 'A leadership change at the low point of the business; strategy continuity is claimed, not yet shown.'],
      ['Lender covenants', 'Watch', 'AR FY26 note 13.1: debt-service cover, debt/EBITDA and estimate-variance covenants not met at 31-Mar-2026 on the US borrowing subsidiaries; waiver received after the year-end.', 'Not a solvency issue (group gross cash ₹606 cr vs loans ₹568 cr), but a sign of how far the acquired business fell short of plan.'],
      ['Earn-out write-back', 'Watch', 'AR FY26 note 29: US$6.89m of Quant consideration, made payable "at the sole discretion of the Company" by an amendment of 18-May-2025, "has now been concluded as not payable" and was credited to profit.', 'Disclosed; but it offset part of the receivable charge in the same year.'],
      ['Customer dispute', 'Watch', 'AR FY26 note 30: the US subsidiary initiated proceedings against a customer and provided for the whole US$10.64m owed.', 'Fully provided; the customer and the cause are not named.'],
      ['Pay', 'Medium', 'Key-management short-term pay ₹13.35 cr in FY26; ₹28.16 cr of long-term incentive provision reversed on the "actual outcome of underlying performance linked parameters"; the outgoing CEO was paid ₹9.47 cr plus ₹1.93 cr of perquisites.', 'Incentives did fall when targets were missed, which is how it should work.'],
      ['Shareholder returns', 'Good', `Dividend ₹${HIST.dps.FY24} → ₹${HIST.dps.FY25} → ₹${HIST.dps.FY26} a share (FY24-26), ${FY26.payoutPct}% of FY26 EPS; no equity raised for Quant.`, 'About half of profit paid out; the rest went to the earn-out.'],
    ].map(r => r.map(rup)), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (notes 13.1, 29, 30, 35; corporate governance report), published 7-Jul-2026; Q4FY26 and Q1FY27 calls; GAM Research' },
    { callout: '**Governance flag: AMBER.** We found nothing that suggests money leaving the company or accounts that mislead: the items above are all disclosed in the annual report. The amber is for three things falling in one year (a CEO leaving, covenants missed, a large customer in court) and for acquisition accounting that has produced exceptional items in FY24 and FY26.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance, ...require('./SONATSOFTW.part3b') };
