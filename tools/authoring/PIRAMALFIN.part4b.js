// Piramal Finance report, part 4b: moat, Q1FY27 and guidance, earnings quality.
const X = require('./PIRAMALFIN.ctx');
const { F, fin, n0, n1, pc, Q1, G, F26, QK, se } = X;
const QS = X.M.quarterly;

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: scale and distribution built, but no cost or funding edge yet',
  blocks: [
    { p: 'Lending is a commodity business; an NBFC earns above its cost of equity only with cheaper funding, better underwriting or cheaper distribution than rivals. We score Piramal on each.' },
    { verdicts: [
      ['Funding cost', 'Weak', `${Q1.cob}% cost of borrowing vs 7.72% at AAA-rated Poonawalla Fincorp; AA+ since 2026.`, 'Improving, but a cost disadvantage for years.'],
      ['Distribution', 'Moderate', `${Q1.branches} branches (+${Q1.branches - 701} in Q1FY27), ~${Q1.customersM} million customers; 100% branch coverage for salaried personal loans planned (Motilal Oswal).`, 'Built for scale; now needs to be filled.'],
      ['Underwriting and data', 'Moderate', `Retail 90+ dpd ${Q1.retail90dpd}%; growth-business credit cost ${Q1.growthCreditCost}%; unsecured quality at a two-year best.`, 'Good so far on a young book; untested in a downturn.'],
      ['Cost', 'Moderate', `Retail opex/AUM ${Q1.retailOpexAum}% (Q1FY27), down ~300bp in 13 quarters; cost-to-income ${Q1.costToIncome}%.`, 'Still above scale players; operating leverage is the ROE lever.'],
      ['Capital', 'Strong', `Net worth ₹${n0(Q1.netWorth)} cr; AUM only ${Q1.leverage}x equity.`, 'Lets it grow without stress, though Tier 1 is lower than book suggests.'],
      ['Sponsor and brand', 'Moderate', 'Piramal family 46%; group brand; the legacy real-estate losses of FY23-FY24 cost it credibility with lenders and investors.', 'Rating upgrades suggest the market is moving on.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'Arihant, Motilal Oswal and Emkay (Apr-Jul 2026); GAM Research' },
    { callout: '**Our view: AMBER.** Piramal has built the network and the systems of a large retail lender, but it is not yet better or cheaper than Cholamandalam, L&T Finance or Bajaj Finance at anything. Its advantages are a large, cheap equity base and a tax shield; neither is a moat, and the tax shield expires.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: `Q1FY27: profit ₹${Q1.pat} cr (+${Q1.patYoY}%) with no exceptional items; FY27 guidance is AUM +25%, PAT +50%`,
  blocks: [
    { p: `Q1FY27 (Apr-Jun 2026, reported 16-Jul) was the first clean quarter after the Q4FY26 clean-up: AUM ₹${n0(Q1.aum)} cr (+${Q1.aumYoY}% YoY, +${Q1.aumQoQ}% QoQ); net interest income ₹${n0(Q1.nii)} cr (+${n0(Q1.niiYoY)}%); operating costs ₹${n0(Q1.opex)} cr; pre-provision profit ₹${n0(Q1.ppop)} cr; provisions ₹${n0(Q1.provisions)} cr; share of associates ₹${n0(Q1.associates)} cr; PAT ₹${Q1.pat} cr (+${Q1.patYoY}%). Growth-business ROA was ${Q1.growthRoAum}% (Q4FY26 ${F26.growthRoAum4Q}%; Q1 is seasonally weak) and lower assignment (loan-sale) income held back fees. Motilal Oswal called the quarter "strong" on operating leverage; Arihant downgraded to Accumulate on valuation.` },
    { exhibit: { type: 'table', title: 'FY27 guidance vs Q1 and our forecast', head: ['Metric', 'Management (Apr / Jul 2026)', 'Q1FY27 actual', 'GAM FY27E'], wide: [1], rows: [
      ['AUM growth', `~${G.fy27AumGrowth}%`, `${Q1.aumYoY}% YoY`, '{{F.aumGrowth.0|pct}}'],
      ['PAT growth', `~${G.fy27PatGrowth}%`, `+${Q1.patYoY}% YoY`, `₹{{F.pat.0|num}} cr (+${n0((F.pat[0] / fin.pat[1] - 1) * 100)}% on reported FY26)`],
      ['Growth-business RoAUM', `~${G.roAumExit4QFY27}% exit, Q4FY27`, `${Q1.growthRoAum}%`, '{{F.roaAum.0|pct}} company ROA on AUM (incl. legacy)'],
      ['Opex', G.opexImprovementBp, `retail ${Q1.retailOpexAum}% of AUM`, '{{F.opexPct.0|pct}} of avg AUM (FY26 {{fin.opexPct.1|pct}})'],
      ['Cost of borrowing', G.cofReductionBp, `${Q1.cob}%`, '{{F.costOfFunds.0|pct}}'],
      ['AUM, FY28', `₹${n0(G.aumFy28Cr)} cr`, '–', '₹{{F.aum.1|num}} cr'],
      ['Capital adequacy', `comfortable at ${G.crarComfort}`, `${Q1.crar}%`, '₹3,850 cr raised / approved (Aug-Sep)'],
    ], source: 'Motilal Oswal (27-Apr and 17-Jul-2026); Arihant (17-Jul-2026); GAM Research' } },
    { pair: [
      { type: 'column', title: 'Quarterly profit (₹ crore): Q4FY26 one-offs, Q1FY27 clean', unit: 'Net profit; merged basis', x: QS.labels, series: [{ name: 'Net profit', values: QS.pat, fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Screener.in' },
      { type: 'column', title: 'Growth-business ROA, annualised', unit: '% of average growth AUM', x: QK.filter(k => k.growthRoAum).map(k => k.q), series: [{ name: 'RoAUM', values: QK.filter(k => k.growthRoAum).map(k => k.growthRoAum), fmt: 'n1' }], labels: 'all', min: 0, max: 3, source: 'Arihant (Q1FY26 derived: 1.9% less 33bp)' },
    ] },
    { callout: `**Our view:** we are below the guidance and below Motilal Oswal and Emkay on FY27E profit (₹{{F.pat.0|num}} cr vs ₹${n0(se('Motilal Oswal', 'FY27E').pat)}-${n0(se('Emkay Global', 'FY27E').pat)} cr), because we keep company credit cost at {{F.creditCost.0|pct}} for the year (Q1: ${Q1.companyCreditCost}%) and do not assume a jump in fees. Q1's ₹${Q1.pat} cr annualises to ₹${n0(Q1.pat * 4)} cr; our FY27E needs ₹${n0((F.pat[0] - Q1.pat) / 3)} cr a quarter for Q2-Q4.` },
  ],
};

const earningsQuality = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: one-offs, a tax shield and associates; the clean core is younger than a year',
  blocks: [
    { p: 'We rate accounting **AMBER**. We could not open the annual report or the auditor\'s report (gap), so this rests on the reported numbers and broker notes. Five things a reader should weigh:' },
    { bullets: [
      `**One-offs dominate FY26.** Reported PAT of ₹${n0(F26.pat)} cr included ₹${n0(F26.exceptional)} cr of exceptional items (net); before them FY26 profit was about nil (Motilal Oswal). In Q4FY26 ₹${n0(F26.exceptionalQ4)} cr of gains and ~₹${n0(F26.legacyProvisionsQ4)} cr of legacy provisions were booked together, which management says left net worth unchanged. Netting a gain against a provision in one quarter is legitimate, but it makes the provisioning look like a choice of timing.`,
      `**No tax for years.** Accumulated tax losses of ₹${n0(F26.taxLossesCr)} cr shield ~₹${n0(F26.taxShieldedProfitCr)} cr of future profit until ${F26.taxShieldUntil}. Q1FY27 had a ₹${Math.abs(Q1.tax)} cr tax credit. Reported ROE overstates what a fully taxed lender would earn by about a quarter.`,
      `**Associates and other income.** Share of associates (insurance and alternatives) was ₹${n0(Q1.associates)} cr in Q1FY27, ${n0(Q1.associates / Q1.pat * 100)}% of PAT; it does not come from lending. We model other income of ₹${n0(X.AS.otherIncome[0])} cr in FY27E.`,
      '**Loan-sale (assignment) income** varies with the market and was lower in Q1FY27; regulators deduct its upfront part from capital.',
      `**Low provision cover.** Stage 3 cover of ${Q1.pcr}% in Jun-2026 (${X.AK.FY26.pcr}% at Mar-2026) is below most peers; it keeps reported credit cost down today.`,
    ] },
    { callout: '**Our view:** the merged company\'s clean earnings history is one quarter long (Q1FY27). Until FY27 has been reported in full without exceptional items, any multiple of reported earnings should be read with care; book value, which the Q4FY26 netting left intact, is the more reliable anchor.' },
  ],
};

module.exports = { moat, guidance, earningsQuality };
