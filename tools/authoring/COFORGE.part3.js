// COFORGE report, part 3: Q1FY27 and guidance, earnings quality, ownership, governance.
const X = require('./COFORGE.ctx2');
const { C, Q1, FY26, OIN, n0, n1, rup, EPS26ADJ, EPS26REP } = X;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: Encora in, margins on guide, organic growth held back by exits; FY27 guidance unchanged',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['Item', 'Q1FY27', 'Comment'], wide: [2], rows: [
      ['Revenue', `US$${Q1.usdRevenueM} m / ₹${n0(Q1.revenueCr)} cr`, `+${Q1.usdQoQPct}% QoQ, +${Q1.usdYoYPct}% YoY in US$; Encora US$${Q1.encoraUsdM} m for May-Jun`],
      ['Organic growth', `+${Q1.organicCcQoQPct}% QoQ CC`, `+${Q1.organicCcQoQExExitsPct}% excluding a US$15 m India government portfolio exit and a US$4 m data-centre divestment`],
      ['EBITDA / EBIT', `${Q1.ebitdaMarginPct}% / ${Q1.ebitMarginPct}%`, `Organic EBIT ${Q1.organicEbitMarginPct}%; amortisation ₹${Q1.amortisationCr} cr (₹49 cr in Q4FY26)`],
      ['Below EBIT', `FX −₹${Q1.fxCr * -1} cr; net interest −₹${Q1.netInterestCr * -1} cr`, `Hedge loss ₹${Q1.hedgeLossCr} cr; ~US$14 m more mark-to-market loss due in Q2-Q3; no hedges beyond Q3`],
      ['Exceptional', `−₹${Q1.exceptionalCr * -1} cr`, 'Encora deal and integration costs (budget ~US$15 m in total)'],
      ['Net profit / EPS', `₹${Q1.patCr} cr / ₹${Q1.eps}`, `₹${Q1.epsExExceptional} before exceptionals; tax ${Q1.taxRatePct}%; minorities ₹${Q1.minorityCr} cr`],
      ['Orders', `Intake US$${Q1.orderIntakeUsdM} m; book US$${n0(Q1.executableUsdM)} m`, `Executable book +${Q1.executableYoYPct}% YoY; US$230 m+ European deal signed in Q2`],
      ['Cash', `FCF US$${Q1.fcfUsdM} m (${Q1.fcfToPatPct}% of PAT)`, `DSO ${Q1.dsoDays} days incl. unbilled and contract assets`],
    ], source: 'Q1FY27 fact sheet and call (27-28 Jul 2026)' } },
    { exhibit: { type: 'table', title: 'What management said, and what happened', head: ['Date', 'Topic', 'Said', 'Outcome'], wide: [2, 3], rows: C.guidance.map(g => [g.date, g.item, rup(g.said), rup(g.outcome)]), source: 'Coforge results, calls and presentations' } },
    { callout: '**Why it matters:** Coforge guides on margins and cash, not revenue. The margin guide (EBITDA 20.5-21%) looks safe with Encora at 20%+ and hedge losses ending in Q3. The revenue story rests on the order book: to reach our 11.5% organic FY27E growth, organic revenue has to rise ~3.6% a quarter for the rest of the year, against +1.1% in Q1. The US$230 m+ European deal and the ramp of Q4FY26 wins make that plausible, not certain.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: FY26 profit was flattered by a tax credit; cash conversion is improving but still lags peers',
  blocks: [
    { p: `FY26 reported EPS of ₹${EPS26REP} contained three one-offs: exceptional costs of ₹${FY26.exceptionalCr * -1} cr before tax (${rup(FY26.exceptionalSplit)}), a ₹${FY26.dtlReleaseCr} cr deferred-tax release when Cigniti merged in, and a ₹${FY26.discontinuedCr} cr gain from discontinued operations (the AdvantageGo sale). Net of all three, FY26 EPS was ₹${n1(EPS26ADJ)} (BOBCAPS ₹44.3, ICICI Direct ₹45.9 adjusted). That is our base for growth and for the P/E history.` },
    { exhibit: { type: 'table', title: 'From reported to underlying, FY26 (₹ crore)', head: ['Item', '₹ crore', 'Per share (₹, 33.58 cr)'], rows: [
      ['Reported net profit (attributable)', n0(FY26.patCr), n1(FY26.patCr / 33.58)],
      ['Add back exceptional items (pre-tax)', '+226', '+6.7'],
      ['Less deferred-tax release on the Cigniti merger', `−${FY26.dtlReleaseCr}`, '−5.4'],
      ['Tax on the rest normalised to 23% (the rate management calls normal)', '−57', '−1.7'],
      ['Less discontinued operations (AdvantageGo sale gain net of its losses)', `−${FY26.discontinuedCr}`, '−2.1'],
      { hl: true, cells: ['**Underlying (before one-offs)**', '**1,473**', `**${n1(EPS26ADJ)}**`] },
    ], source: 'Q4FY26 fact sheet, AR FY26; GAM calculation (PBT before exceptionals ₹2,158.8 cr × 0.77 − minorities ₹189 cr)' } },
    { bullets: [
      `Share-based pay: ₹${FY26.esopCr} cr in FY26 (1.2% of revenue), expensed in EBITDA; dilution from ESOPs is small next to the deal shares.`,
      `Amortisation of acquired intangibles: ₹${FY26.amortisationCr} cr in FY26, ~₹570 cr a year from FY27 with Encora (US$480 m over 12 years). Coforge\'s guided EBIT (15.5%+) is after it; some brokers' "adjusted" EPS adds it back. We do not.`,
      `Hedge accounting: realised cash-flow-hedge results moved from revenue to FX below EBIT in FY26 (restated). FY26 hedge loss ₹${FY26.hedgeLossCr} cr, Q1FY27 ₹${Q1.hedgeLossCr} cr; Screener puts FX inside operating profit, so its margin is ~0.6-1.2 pt below Coforge's.`,
      `Other income is small and mostly operational: FY26 ₹${OIN.total} cr (finance income ₹${OIN.financeIncome} cr: discounting on long-term contracts ₹${OIN.discounting} cr, the UK mortgage-software business ₹${OIN.mortgage} cr, interest ₹${OIN.interest} cr, fair-value gains ₹${OIN.fvtpl} cr). FY25 had ₹${n0(91.7)} cr of one-offs (${rup(OIN.fy25OneOffs)}).`,
      `Cash conversion: FCF was ${FY26.fcfToPatPct}% of profit in FY26 (FY25 82.5%) against "100%+" guided for FY27; Q1FY27 was ${Q1.fcfToPatPct}%. Debtor days rose from 73 (FY24) to 88 (FY26). Large fixed-price deals (Sabre) build unbilled revenue and contract assets first.`,
      `Earn-outs: ₹${C.accounting.acqLiability.mar26Cr} cr owed at Mar-26 (₹${C.accounting.acqLiability.jun26Cr} cr at Jun-26) for Rythmos and TMLabs, at fair value; changes run through the P&L.`,
    ] },
    { callout: '**Verdict:** AMBER. Nothing aggressive, but FY26 needed three adjustments to read, the Encora PPA adds a large non-cash charge, and cash conversion has been weaker than at peers that convert 100%+ of profit.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: 'Coforge has had no promoter since Baring (Hulst B.V.) sold its last shares in 2023. At 31-Mar-2026 mutual funds held 40.5%, foreign portfolio investors 30.7%, banks and insurers 14.2%, individuals 10.1% and directors 0.26% (AR FY26; 303,739 holders). The Encora issue on 23-Apr-2026 diluted everyone by ~21%: at Jun-26 FIIs were 24.3%, DIIs 42.6% and "public and others" 33.1%, which includes the Encora sellers\' block.' },
  ...base.blocks,
  { callout: '**The overhang:** BOBCAPS notes that 50% of the sellers\' shares can be sold six months after closing (from Oct-2026) and the rest after 12 months (Apr-2027): up to ~9.4 cr shares, ~₹16,400 cr at ₹1,749. A private-equity seller usually sells through blocks at a discount. While the block stays above 15%, the sellers keep two board seats (AR FY26).' },
] });

const governance = {
  id: 'governance', nav: 'Governance', kicker: 'Governance', title: 'Governance: the chairman and the NRC chair left in September over the board-evaluation process',
  blocks: [
    { p: `${rup(C.governance.sep26)}` },
    { bullets: [
      `Board: ${rup(C.governance.board)} Two executives besides the CEO sit on the board; Shweta Jalan joined on 23-Apr-2026 as a non-executive director linked to the Encora sellers, who may nominate two directors while above 15%.`,
      `Auditor: ${C.governance.auditor}. Contingent liabilities are small (${rup(C.governance.contingent)}).`,
      'Pay: CEO remuneration ₹55.8 cr in FY26 (+54.5%), ~279x the median employee; executive director Gautam Samanta ₹10.2 cr (AR FY26).',
      'Legal: FY26 exceptional items include ₹49.4 cr of legal costs for a cyber-security case (fsQ4FY26); no further detail disclosed in the filings we read.',
      'Disclosure: Coforge filed a Form F-1 with the US SEC for a possible ADR listing (disclaimer in the Dec-2025 and Jul-2026 decks); no listing by 30-Sep-2026.',
    ] },
    { callout: '**Verdict:** AMBER, trending worse. The company says the resignations have no bearing on the business and CRISIL left its ratings unchanged. But a board-run company lost its chairman and its nomination-committee chair within a week, over how the board judged itself, just as a 21% holder with two board seats arrived. Until a new chair is in place, we would not pay a premium for governance.' },
  ],
};

module.exports = { guidance, quality, ownership, governance };
