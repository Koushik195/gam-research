// Canara Bank report, part 4b: competitive advantage scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./CANBK.ctx');
const { C, F, n0, n1, Q1, G, ppopRep, ciRep, ppop26 } = X;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale and a sovereign owner, but no pricing edge',
  blocks: [
    { p: 'A bank\'s moat shows up as a lasting gap between what it earns and what it pays for money, staff and bad debts. Canara\'s strengths are reach and the trust a government owner brings to depositors; its weaknesses are a funding mix that has grown costlier and a margin that is the lowest of the large PSU banks.' },
    { verdicts: [
      ['Branch network and rural reach', 'Advantage', `${n0(Q1.branches)} branches (62% rural and semi-urban) plus 12,490 business-correspondent points; priority-sector lending 45.7% of ANBC against a 40% norm, so it earns PSLC fees (₹1,947 cr in Q1FY27).`, 'Durable; it is what lets Canara sell PSLCs and gold loans at scale.'],
      ['Deposit franchise', 'Parity / disadvantage', `₹16.1 lakh cr of deposits and sovereign backing, but CASA ${Q1.casa}% (35.9% at Mar-22) and a large bulk-deposit book.`, 'Large and stable, but not cheap.'],
      ['Gold-backed lending', 'Parity', '~₹2.6 lakh cr gold book (agri and retail), LTV 60-65% (PL Capital); low losses.', 'Every bank and gold NBFC is chasing it; good risk, thin pricing.'],
      ['Corporate lending', 'Disadvantage', '86% of the rated book is A or better; corporate pricing "10 paisa, 20 paisa" better at best (Q1 call).', 'Large-ticket, low-margin, competitive with SBI and the private banks.'],
      ['Cost', 'Parity', `Cost-to-income 48.5% (FY26), 49.0% (Q1FY27); opex ~2.7% of average advances.`, 'In line with PSU peers; wage settlements are set industry-wide.'],
      ['Listed associates and distribution', 'Advantage', 'Distribution for Canara Robeco (38%) and Canara HSBC Life (36.5%) through 10,131 branches: commission income plus the stakes\' value.', 'Real, but small in a ₹1.1 lakh cr market value.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Q1FY27 presentation p8-12, p39, p43 and call; Q4FY26 call; PL Capital (28-Jul-2026); GAM Research' },
    { callout: '**Honest verdict:** Canara has scale and reach, not a moat that shows up in returns. Its 18% ROE of FY24-FY26 came from leverage and a clean-up of credit costs on a thin margin; nothing stops a deposit price war or a rate cut from compressing it again. We treat it as a no-moat, rate-sensitive, high-leverage bank whose returns will drift toward its cost of equity.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: NII +13%, profit +2%, asset quality better; treasury and PSLC carried other income',
  blocks: [
    { p: `Q1FY27 (Apr-Jun 2026): NII +13.4% to ₹${n0(Q1.nii)} cr; other income −4.7% to ₹${n0(Q1.otherIncome)} cr (treasury ₹1,057 cr vs ₹1,993 cr a year earlier as bond yields rose; PSLC and other ₹1,947 cr, a first-quarter item; recoveries ₹1,381 cr); operating expenses +10.5% to ₹${n0(Q1.opex)} cr; operating profit +1.0% to ₹${n0(Q1.ppop)} cr; provisions (excl. tax) ₹${n0(Q1.provisions)} cr; profit +2.2% to ₹${n0(Q1.pat)} cr. ROA 1.04%, ROE 18.3%. Gross advances +18.0%, deposits +11.6%. Core pre-provision profit (excluding treasury) was 7.5% below PL Capital's estimate.` },
    { exhibit: { type: 'table', title: 'Guidance vs Q1 and our forecast', head: ['Metric', 'Guidance for FY27 (Mar-27)', 'Q1FY27 actual', 'GAM FY27E'], wide: [1], rows: [
      ['Advances growth', G.advancesFY27.split(' (')[0], '+17.97% YoY (gross)', '{{F.aumGrowth.0|pct}} (net advances)'],
      ['NIM', G.nim.split(' (')[0], '2.52%', '{{F.nim.0|pct}} (NII ÷ average net advances)'],
      ['Credit cost', '0.75%', '0.49% (company basis)', '{{F.creditCost.0|pct}} of average net advances (all provisions)'],
      ['Gross NPA / net NPA', '1.50% / 0.40%', '1.57% / 0.36%', 'Not modelled'],
      ['ROA / ROE', '1.01-1.05% / 16.5%', '1.04% / 18.31%', '{{F.roa.0|pct}} / {{F.roe.0|pct}}'],
      ['EPS (annualised)', '₹20', '₹21.47', '₹{{F.eps.0|n2}}'],
    ], source: 'Q1FY27 presentation p44 (guidance vs actuals); Q1FY27 call (27-Jul-2026); GAM estimates' } },
    { p: `**Where we sit.** Our FY27E profit of ₹${n0(F.pat[0])} cr needs ~₹${n0((F.pat[0] - Q1.pat) / 3)} cr a quarter for the rest of the year (Q1: ₹${n0(Q1.pat)} cr with a seasonal PSLC boost); management said it expects "around 19,000 crores of profit" if "everything goes correct" (Q1 call). We are below that and below the ₹20 EPS guide because we expect lower treasury income and recoveries than FY26 and no repeat of the ₹1,930 cr IPO gain.` },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: treasury gains (incl. the IPO gain) were 28% of FY26 pre-tax profit, recoveries another 26%',
  blocks: [
    { bullets: [
      '**One-off gain:** ₹1,930 cr net gain on selling Canara Robeco and Canara HSBC Life shares in their Oct-2025 IPOs, booked in Q3FY26 other income (~8% of FY26 pre-tax profit).',
      '**Treasury income:** ₹6,904 cr in FY26 (incl. the IPO gain), ₹3,609 cr in FY25, ₹1,057 cr in Q1FY27; it moves with bond yields (Q4FY26 had ~₹800 cr of mark-to-market losses per management).',
      '**Recoveries from written-off loans:** ₹6,537 cr in FY26 and ₹1,381 cr in Q1FY27, the product of past write-offs (₹3,036 cr in Q1FY27 alone). Recurring for now, but finite.',
      '**PSLC fees:** ₹3,748 cr of "PSLC and other" income in FY26, ₹1,947 cr in Q1FY27: real income from over-achieving priority-sector targets, but seasonal and dependent on other banks\' shortfalls.',
      '**Provisions:** Q1FY27 included ~₹300 cr of performance-linked staff incentive provisions in "others" (PL Capital); the bank\'s headline credit cost (0.49%) covers NPA provisions only.',
    ] },
    { callout: `**Accounting flag AMBER:** nothing we found is improper, and the auditors' reports and RBI inspection findings are not in our sources (gap). But treasury gains, recoveries, PSLC fees and the IPO gain together were ₹17,189 cr of FY26 other income (treasury ₹6,904 cr, recoveries ₹6,537 cr, PSLC and other ₹3,748 cr), against pre-tax profit of ₹24,907 cr. We forecast other income without one-offs and with lower treasury and recoveries. Reported pre-provision profit was ₹${n0(ppop26)} cr in FY26 on our basis; we forecast ₹${n0(ppopRep[0])} cr for FY27E (cost-to-income ${n1(ciRep[0])}%).` },
  ],
};

module.exports = { moat, guidance, earningsQuality };
