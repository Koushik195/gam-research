// Tata Capital report, part 4: funding and liquidity, capital and leverage, the ROA → ROE tree, moat, guidance,
// earnings quality.
const X = require('./TATACAP.ctx');
const { C, F, fin, fi, n0, n1, n2, Q1, GD } = X;
const G = GD.fy28;

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Funding: AAA from all agencies, ₹2.45 lakh cr of borrowings, cost turning up',
  blocks: [
    { p: `Tata Capital borrowed ₹${n0(Q1.borrowings)} cr in Jun-2026 from banks (term loans and working-capital lines), bonds (NCDs), subordinated and perpetual debt, commercial paper, the National Housing Bank (for TCHFL) and foreign currency (external commercial borrowings and a US dollar bond issued in Jan-2025). It is rated AAA (stable) in India and investment grade abroad (BBB-/BBB from S&P and Fitch, per the Q1FY27 presentation). The average cost of borrowings was ${Q1.costOfBorrowings}% in Q1FY27, up from ${Q1.costOfBorrowingsQ4}% in Q4FY26 as bond yields rose and the benefit of the 2025 rate cuts wore off; the company moved its bank loans from MCLR to repo and T-bill benchmarks, and its floating-rate loans (~70% of the book) are linked to its own lending rates, so it can pass increases on. The consolidated liquidity buffer was ~₹${n0(Q1.liquidityBufferCr)} cr (US$3,070 mn), about 12% of borrowings.` },
    { exhibit: { type: 'table', title: 'Funding cost in our model', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Borrowings (₹ cr, year-end)', ...['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(y => n0(fin.borrowings[fi(y)]))],
      ['Interest expense ÷ average borrowings (%)', ...['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(y => n2(fin.costOfFunds[fi(y)]))],
      ['Spread: yield on AUM − cost of funds (pp)', ...['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(y => n2(fin.yieldOnAum[fi(y)] - fin.costOfFunds[fi(y)]))],
    ], source: 'Screener.in (interest = reported finance cost), company; GAM estimates' } },
    { callout: `**Why it matters:** NBFCs fail on funding before they fail on credit. Tata Capital's funding is as good as a non-bank\'s gets, and the Tata name is a cost advantage over most rivals. It is still not a bank: it cannot take current or savings deposits, and every 10bp of extra funding cost is ~${n1((F.borrowings[0] + F.borrowings[1]) / 2 * 0.001 * 0.747 / F.patAttrib[1] * 100)}% of FY28E profit.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: 18.5% CRAR after the IPO; growth at 20%+ needs more equity by FY29',
  blocks: [
    { p: `Capital adequacy was ${Q1.crar}% in Jun-2026 (Tier 1 ${Q1.tier1}%), well above the 15% minimum; borrowings were ${Q1.debtEquity}x equity. The CFO aims to stay 200-250bp above regulatory minimums and expects consolidated borrowings ÷ equity to drift to ~6.2-6.3x (the NBFC ~5.5x, the housing subsidiary ~7.2x). On guided growth, he said the company is "well capitalised till June to September of 2028". Our model raises no equity: borrowings ÷ equity reach {{F.debtEquity.2|n2}}x by FY29E. Growing beyond that means a capital raise in FY29 or a slower book; a raise at today's ~3x book would add to book value per share, one below book would dilute it.` },
    { pair: [
      { type: 'line', title: 'Borrowings ÷ equity: 6.3x before the IPO, 5.2x after, back to ~6.3x', unit: 'Borrowings ÷ net worth (x)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Debt ÷ equity', ref: 'fin.debtEquity', fmt: 'n2' }], labels: 'all', min: 0, max: 8, source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'Equity ÷ AUM: 17% after the raises, falling as the book grows', unit: 'Net worth ÷ AUM (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Equity ÷ AUM', ref: 'fin.equityToAum', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Screener.in, company; GAM estimates' },
    ] },
    { callout: '**Our view:** capital is ample for two years and ROE will rise mechanically as leverage returns to ~6.3x. That is a large part of the ROE recovery the street models; it is not a sign of better lending.' },
  ],
};

const cols = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const r2 = v => (v == null ? '–' : (Math.round(v * 100) / 100).toFixed(2));
const lineOf = (name, fn, hl) => ({ hl, cells: [hl ? `**${name}**` : name, ...cols.map(i => { const v = fn(i); return hl ? `**${r2(v)}**` : r2(v); })] });
const tax = i => (fin.ppopPct[i] - fin.creditCost[i]) * fin.taxRate[i] / 100;
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: ~6% of income on AUM becomes ~2% after costs and losses, levered ~6-7x',
  blocks: [
    { p: 'A lender\'s ROE is its return on assets times leverage. Tata Capital\'s tree is that of a prime lender: a modest margin (NIM ~5% of AUM plus ~1.2% of fees), low costs (~2.3%) and low losses (~1%). The tree is on average AUM; ROE also reflects minority interest and the equity raised in FY26.' },
    { exhibit: { type: 'table', title: 'ROA tree, % of average AUM', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      lineOf('Interest income (yield)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expense', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= Net interest margin', i => fin.nim[i], true),
      lineOf('+ Fees, investment and other income', i => fin.feePct[i]),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('= Pre-provision profit', i => fin.ppopPct[i], true),
      lineOf('− Loan losses (credit cost)', i => fin.creditCost[i]),
      lineOf('− Tax (approx.)', tax),
      lineOf('= ROA on AUM', i => fin.roaAum[i], true),
      lineOf('× Average AUM ÷ average equity (x)', i => fin.roe[i] / fin.roaAum[i]),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: 'Company, Screener.in; GAM estimates. FY25 includes TMFL (higher yield, cost and losses).' } },
    { callout: `**What changes:** ROA on AUM rises from {{fin.roaAum.5|pct}} (FY26) to {{F.roaAum.2|pct}} (FY29E), almost all from lower costs as the book outgrows the branch network; margin and losses are flat in our model. ROE rises more ({{fin.roe.5|pct}} → {{F.roe.2|pct}}) because leverage climbs back. Management's 2.5-2.7% ROA (on loans) and 17-18% ROE by FY28 need ~25bp of NIM expansion and cost-to-income of 33-34%; we model neither in full.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real funding and brand edge, shared with a handful of AAA rivals',
  blocks: [
    { verdicts: [
      ['Cost of funds', 'Strong', 'AAA from all domestic agencies; 7.3% cost of borrowings; Tata name with bond investors and banks.', 'Lets it lend to prime borrowers profitably. Bajaj Finance, HDB, L&T Finance and bank-owned NBFCs share it.'],
      ['Brand and ecosystem', 'Moderate', 'Tata name; dealer and vendor finance across group companies; Motor Finance tie to Tata Motors (non-Tata OEMs now 28% of new-vehicle disbursements).', 'Helps acquisition; most of the book is won in open competition.'],
      ['Scale and costs', 'Moderate', 'Cost-to-income 36.4%; staff +5% YoY vs AUM +22%.', 'Operating leverage is real; guidance is 33-34% by FY28.'],
      ['Underwriting record', 'Moderate', 'Credit cost 0.4-1.0% outside Covid and TMFL; Stage 3 ~2%.', 'Good, but untested at this size and growth rate.'],
      ['Product breadth', 'Strong', '25+ products; no product above 16% of AUM.', 'Diversifies risk; caps the margin.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Q1FY27 presentation p5, p10, p19-22, p34, p36; Annual Report FY2025-26' },
    { callout: '**Honest verdict:** a narrow moat. The funding cost and the brand are worth something every year, but they are a "club" advantage that several AAA lenders share, and they buy safety rather than high returns. Nothing here stops banks from competing for the same prime borrowers.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Guidance', title: 'Q1FY27: profit +56%; FY28 guidance of 17-18% ROE kept',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Net AUM', '2,37,508', '2,77,275', n0(Q1.aum), '+22%'], ['Net interest income', '2,866', '3,477', n0(Q1.nii), '+25%'], ['Fee income', '576', '701', n0(Q1.feeIncome), '+20%'],
      ['Operating expenses', '1,335', '1,586', n0(Q1.opex), '+21%'], ['Pre-provision profit', '2,291', '2,560', n0(Q1.ppop), '+24%'], ['Loan losses', '909', '582', n0(Q1.provisions), '−26%'],
      ['PAT (attributable)', '990', '1,502', n0(Q1.pat), '+56%'], ['ROE (annualised)', '12.5%', '13.9%', `${Q1.roe}%`, ''],
    ], source: 'Q1FY27 presentation p24' } },
    { exhibit: { type: 'table', title: 'FY28 guidance (unchanged since Q2FY26) vs our model', head: ['Metric', 'Guidance', 'GAM FY28E'], rows: [
      ['AUM CAGR FY25-28E', G.aumCagrFy25to28, `${n1((Math.pow(F.aum[1] / fin.aum[fi('FY25')], 1 / 3) - 1) * 100)}%`],
      ['PAT CAGR FY25-28E', G.patCagrFy25to28, `${n1((Math.pow(F.patAttrib[1] / fin.patAttrib[fi('FY25')], 1 / 3) - 1) * 100)}%`],
      ['Cost-to-income', G.costToIncome, `${n1(F.costToIncome[1])}%`], ['Credit cost', G.creditCost, `${n2(F.creditCost[1])}% (on AUM)`],
      ['ROA', `${G.roa} (on loans)`, `${n2(F.roa[1])}% (on assets)`], ['ROE', G.roe, `${n1(F.roe[1])}%`],
    ], source: 'Q1FY27 presentation p40; GAM estimates' } },
    { callout: '**Where we differ:** we accept the growth and credit-cost guidance almost in full but not the margin and cost guidance, so our FY28E ROE is ~3pp below management\'s. Management has a short public record (four quarters as a listed company); the FY28 guidance was first given with the Q2FY26 results and has been repeated each quarter since.' },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, small one-offs, three things to read carefully',
  blocks: [
    { bullets: [
      `**Audit:** joint auditors (${C.governance.auditors}) gave an unmodified opinion on FY26 (Annual Report FY2025-26).`,
      '**One-offs are small:** FY26 non-recurring items cost ₹33 cr after tax (investment / PE-exit gains less the new labour codes charge); FY25 added ₹123 cr. We forecast none.',
      '**The merger restates history:** FY25 is shown including TMFL (common-control merger with a 1-Apr-2024 appointed date), FY24 is not. Growth rates across that line are not like-for-like.',
      '**Minority interest swings:** the non-controlling interest in TCHFL ran from −₹51 cr to +₹36 cr a quarter in FY26 and −₹81 cr in Q1FY27 (Screener); we take 3% of profit.',
      '**Book includes ₹1,203 cr of perpetual "instruments entirely equity in nature"** (₹1,808 cr a year earlier, standalone). We, like Motilal Oswal, keep them in book value per share; excluding them would lower book by ~₹2.9 a share (~2.6%).',
      `**Provisioning:** Stage 3 cover ${Q1.pcrStage3}%, Stage 2 cover ~12%; ECL inputs (probability of default, loss given default) refreshed every quarter (Q1FY27 call).`,
    ] },
    { callout: '**Verdict: GREEN.** Nothing in the accounts worries us; the main care is comparing FY24 with FY25 across the merger.' },
  ],
};

module.exports = { funding, capital, roaTree, moat, guidance, earningsQuality };
