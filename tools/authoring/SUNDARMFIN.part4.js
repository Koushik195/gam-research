// Sundaram Finance report, part 4: funding and capital, ROA tree, moat, Q1FY27 and guidance, earnings quality.
const X = require('./SUNDARMFIN.ctx');
const { C, Q1, F26, F, A, n0, n1, pc } = X;
const qa = (k, i) => X.M.quarterly[k][X.M.quarterly[k].length - 1 - i];

const funding = {
  id: 'funding', nav: 'Funding & capital', kicker: 'Funding & capital', title: 'Funding and capital: AAA-rated, ~7% cost of funds, 18.5% capital adequacy',
  blocks: [
    { p: `Sundaram Finance is rated AAA and takes public deposits as well as borrowing from banks and the bond and commercial-paper markets. Its cost of funds was ${Q1.cof}% in Q1FY27 (company, via PL), up 12bp in the quarter; HSIE calls its ~7% cost of funds "best-in-class, driven by strong credit rating and proactive liabilities management". Borrowings (Screener) were ₹${n0(A.borrowings[X.b])} cr at Mar-2026, 4.3x equity. Capital adequacy was ${F26.crar}% (Tier 1 ${F26.tier1}%) in March and ${Q1.crar}% (Tier 1 ${Q1.tier1}%) in June, against a 15% minimum. We could not source the split of borrowings by type (deposits, bank loans, debentures, commercial paper): the presentations were unreachable.` },
    { exhibit: { type: 'table', title: 'Capital and leverage (standalone)', x: 'fin.labels', from: 'FY23', to: 'FY29E', rowsRef: [
      { name: 'Net worth (₹ cr)', ref: 'fin.netWorth', fmt: 'num' }, { name: 'AUM ÷ net worth (x)', ref: 'fin.leverage', fmt: 'n2' },
      { name: 'Borrowings ÷ net worth (x)', ref: 'fin.debtEquity', fmt: 'n2' }, { name: 'Equity ÷ AUM (%)', ref: 'fin.equityToAum', fmt: 'pct', hl: true },
      { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
    ], source: 'Screener.in, company; GAM estimates' } },
    { callout: '**So what:** capital is not a constraint at 15-17% growth. Equity stays near 20% of AUM in our forecast, and the CRAR fell only 1.3 points in FY26 while AUM grew 16%. The engine proxies capital by equity ÷ AUM; it has no risk-weighted assets.' },
  ],
};

const roaTree = {
  id: 'roa', nav: 'ROA → ROE', kicker: 'Returns', title: 'From ROA to ROE: ~3% on assets, ~5x leverage, ~16% ROE',
  blocks: [
    { exhibit: { type: 'table', title: 'ROA tree (% of average AUM unless stated)', x: 'fin.labels', from: 'FY25', to: 'FY29E', rowsRef: [
      { name: 'Interest income (yield)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'NII (NIM)', ref: 'fin.nim', fmt: 'pct' }, { name: 'NII + fees (net total income)', ref: 'fin.ntiPct', fmt: 'pct' },
      { name: 'Operating expenses', ref: 'fin.opexPct', fmt: 'pct' }, { name: 'Pre-provision profit', ref: 'fin.ppopPct', fmt: 'pct' },
      { name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'ROA on average AUM', ref: 'fin.roaAum', fmt: 'pct', hl: true },
      { name: 'ROA on total assets', ref: 'fin.roa', fmt: 'pct' }, { name: 'Leverage: AUM ÷ net worth (x)', ref: 'fin.leverage', fmt: 'n2' },
      { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Screener.in, company; GAM estimates' } },
    { p: 'The arithmetic is simple. In FY28E a ~5.0% NIM plus ~1.95% of fees gives ~7.0% of average AUM in net total income; less ~2.1% opex that is ~4.9% before provisions, less 0.75% credit cost ~4.1% before tax and ~3.2% after tax on AUM (~2.8% on total assets). Multiplied by ~5x leverage that is an ROE of ~16%. The company\'s own ROE (17.5% in FY26, 17.7% in Q1FY27) is higher than our measure because it is computed on a different equity base; the trend is the same.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a funding and underwriting moat, but not a growth moat',
  blocks: [
    { verdicts: [
      ['Funding cost', 'Strong', `AAA rating, retail deposits, ~${Q1.cof}% cost of funds`, 'Can price below most NBFC rivals and still earn ~16% ROE'],
      ['Underwriting and collections', 'Strong', `Credit cost 0.5-0.8% (FY25-26); GS3 ${Q1.gs3}% in Jun-2026; lowest credit cost in Nirmal Bang's coverage in Q4FY26`, 'Losses stay low through the cycle'],
      ['Customer relationships in South India', 'Moderate', 'Seventy years in CV finance; ~74 net new branches in four quarters', 'Strong where it is; harder to replicate elsewhere'],
      ['Scale', 'Weak', 'AUM ₹62,275 cr: a fraction of the books of Shriram Finance, Cholamandalam and the banks', 'Not the price setter in any segment'],
      ['Share in its core CV market', 'Weak', `CV disbursements +${Q1.cvDisbGrowth}% in Q1FY27 in a strong CV market (HSIE)`, 'Prudence costs share in up-cycles'],
    ], head: ['Source', 'Strength', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'Company releases; HSIE and Nirmal Bang notes; GAM Research' },
    { callout: '**Verdict: a narrow but durable moat.** Sundaram Finance\'s edge is that it loses less money than anyone else and borrows more cheaply than most NBFCs. That protects returns, not growth. It does not dominate any market, and it gives up share when competitors lend aggressively.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit ₹522 crore (+22%), AUM +17%, no numerical guidance',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (standalone, ₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY'], rows: [
      ['Disbursements', n0(Q1.disbursements), n0(Q1.disbPrev), pc(Q1.disbursements / Q1.disbPrev * 100 - 100)],
      ['AUM', n0(Q1.aum), n0(Q1.aumPrev), pc(Q1.aum / Q1.aumPrev * 100 - 100)],
      ['NII (company definition)', n0(Q1.nii), n0(Q1.niiPrev), pc(Q1.nii / Q1.niiPrev * 100 - 100)],
      ['Profit from operations', n0(Q1.profitOps), n0(Q1.profitOpsPrev), pc(Q1.profitOps / Q1.profitOpsPrev * 100 - 100)],
      ['Net profit', n0(Q1.pat), n0(Q1.patPrev), pc(Q1.pat / Q1.patPrev * 100 - 100)],
      ['Cost-to-income (company, %)', Q1.costToIncome.toFixed(1), Q1.costToIncomePrev.toFixed(1), ''],
      ['Group net profit (consolidated)', n0(Q1.consolPat), n0(Q1.consolPatPrev), pc(Q1.consolPat / Q1.consolPatPrev * 100 - 100)],
    ], source: 'Company results release (3-Aug-2026)' } },
    { p: `There is no earnings call (IDBI) and no numerical guidance. Executive Vice Chairman Harsha Viji said the quarter "${Q1.quoteViji}"; Managing Director Rajiv Lochan: "${Q1.quoteLochan}" Both flagged geopolitical uncertainty and monsoon shortfalls. In May management said it was "${F26.quoteLochan}". Brokers' reading was mixed: PL raised estimates on growth and controlled costs; HSIE said earnings were below its estimate on lower NIM and other income.` },
    { exhibit: { type: 'table', title: 'What management said and what we assume', head: ['Item', 'Management / street', 'GAM'], wide: [1], rows: [
      ['AUM growth', 'Gain market share (no number); PL 17%/16%', '{{F.aumGrowth.0|pct0}} / {{F.aumGrowth.1|pct0}} / {{F.aumGrowth.2|pct0}}'],
      ['NIM', 'PL 5.4%/5.5% (its definition)', '{{F.nim.0|pct}} → {{F.nim.2|pct}} (ours, incl. fees)'],
      ['Credit cost', 'HSIE ~50bp cross-cycle; PL 77/82bp', '{{F.creditCost.0|pct}} each year'],
      ['ROE', 'Company 17.7% in Q1FY27 (own basis)', '{{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}'],
    ], source: 'Company releases; PL and HSIE (4-Aug-2026); GAM Research' } },
  ],
};

const earningsQuality = {
  id: 'eq', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean lending profit, lifted at times by dividends from the subsidiaries',
  blocks: [
    { bullets: [
      '**Dividends from subsidiaries sit in standalone revenue.** The FY26 release attributes the 19% profit rise to "higher dividend income". This is real cash, but it depends on the subsidiaries\' payout decisions, and it is also the way the subsidiaries\' value reaches the parent: our SOTP does not count it twice because the lender multiple is applied to book, not to earnings.',
      '**One-offs both ways.** FY19 (Royal Sundaram stake sale) and FY24 (₹120 cr exceptional gain) lifted profit; FY26 carried a ₹75 cr Labour Code charge. We forecast none.',
      '**Two NII definitions.** The company\'s NII (₹925 cr in Q1FY27) includes other operating income; interest income less interest expense was ₹792 cr. We use the latter plus fees; we say which in every table.',
      '**Credit cost moved within a narrow band** (0.51% FY25, 0.82% FY26, 0.71% Q1FY27 annualised) and provision cover on Stage 3 rose from 44% to 49% in the year to June: no sign of under-provisioning in the figures we could see.',
      '**What we could not check:** the FY26 annual report (auditor\'s report, related-party and ECL notes) was unreachable from our systems. That, and the reliance on dividends in profit, is why we mark Accounting AMBER rather than GREEN.',
    ] },
  ],
};

module.exports = { funding, roaTree, moat, guidance, earningsQuality };
