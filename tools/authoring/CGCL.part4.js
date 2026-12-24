// Capri Global Capital report, part 4: funding and liquidity, capital and leverage, ROA tree, moat scorecard,
// Q1FY27 and guidance, earnings quality.
const X = require('./CGCL.ctx');
const { F, V, AS, QK, Q1, G, AK, n0, n1, n2 } = X;
const C = X.C;

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Funded by 40+ banks; bonds are 10% of borrowings and growing',
  blocks: [
    { p: `Borrowings were ₹${n0(Q1.borrowings)} cr in Jun-2026 (+73% YoY): ₹25,019 cr from banks and ₹2,610 cr of NCDs and commercial paper. In Q1FY27 Capri raised ₹3,868 cr from banks and ₹1,271 cr from NCDs/CP and added five lenders (40+ active). It set up a USD 1 bn global medium-term note programme for offshore bonds. Liquidity (cash, investments and undrawn lines) was ₹${n0(Q1.liquidity)} cr; the company reports a positive cumulative gap in every maturity bucket ("our liabilities are long tenure and our assets are short to medium tenure"). Cost of borrowings: 9.7% (Q1FY26) → 9.1% (Q1FY27).` },
    { pair: [
      { type: 'column', title: 'Cost of borrowings, company basis', unit: '%', x: QK.map(q => q.q), series: [{ name: 'Cost of borrowings', values: QK.map(q => q.cobCo), fmt: 'n1' }], labels: 'all', highlight: 'Q1FY27', min: 8, max: 10, source: 'Q1FY27 presentation p19' },
      { type: 'line', title: 'Borrowings ÷ equity rises without new equity', unit: 'x', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Debt ÷ equity', ref: 'fin.debtEquity', fmt: 'n1' }], labels: 'all', min: 0, max: 6, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**So what:** a gold book that turns over in months funded by multi-year bank loans is a comfortable liability profile. The weak spot is cost and concentration: ~90% of borrowings come from banks, and Capri\'s 9.1% cost of borrowings compares with 7.72% at AAA-rated Poonawalla Fincorp in the same quarter. Each 10bp of cost of funds is ~₹' + n0(F.avgBorrowings[1] * 0.001) + ' cr of FY28E pre-tax profit.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital adequacy 24.7%: room for about three years of growth without new equity',
  blocks: [
    { p: `Capital adequacy (CRAR) was 24.7% for the NBFC and 27.8% for the housing subsidiary in Jun-2026, against a 15% minimum; leverage (debt to equity) was 3.7x. The June-2025 QIP (₹2,000 cr) reset the base. Management's plan (May-2026): "about 18 to 24 months, our aim is to effectively utilize all the DA and co-lending and also raise Tier 2 capital. So capital requirement is taken care of". No equity issue was on the AGM agenda (22-Sep-2026).` },
    { exhibit: { type: 'table', title: 'Capital in our base case (no new equity)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['On-book loans ÷ net worth (x)', '{{fin.leverage.11|n1}}', '{{F.leverage.0|n1}}', '{{F.leverage.1|n1}}', '{{F.leverage.2|n1}}'],
      ['Net worth ÷ on-book loans (%)', '{{fin.equityToAum.11|pct}}', '{{F.equityToAum.0|pct}}', '{{F.equityToAum.1|pct}}', '{{F.equityToAum.2|pct}}'],
      ['ROE (%)', '{{fin.roe.11|pct}}', '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}'],
    ], source: 'GAM Research. Net worth ÷ loans is our proxy for capital adequacy (the engine has no risk weights); CRAR was 24.7% when the proxy was ~24%.' } },
    { callout: `**Read this right:** our base case keeps the share count at ${n2(F.shares)} cr. With retained earnings of ~₹1,450-2,500 cr a year, equity ÷ loans falls to ~{{F.equityToAum.2|pct0}} by FY29E, roughly a 19-20% CRAR. That is adequate, but if management chases the ₹1.25 lakh cr FY31 ambition, or the gold price falls and risk appetite with it, a raise becomes likely. A raise above book would lift book per share; one near book would dilute returns. We do not pre-empt it.` },
  ],
};

const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: 'ROA tree: higher margins and lower costs took ROA on assets from 3.2% to 4.1% in a year',
  blocks: [
    { exhibit: { type: 'table', title: 'ROA tree, company basis (% of average total assets, quarters annualised)', head: ['', 'Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Interest income', '14.7', '14.8', '14.5', '14.6', '15.3'], ['− Interest expense', '7.1', '6.8', '6.7', '6.6', '6.8'], ['= NII', '7.5', '8.0', '7.9', '7.9', '8.5'],
      ['+ Non-interest income', '3.0', '3.4', '3.7', '3.3', '2.5'], ['− Operating expenses', '4.9', '5.7', '6.0', '5.5', '4.9'], ['− Provisions', '1.5', '0.5', '0.4', '0.7', '0.7'],
      ['= Profit before tax', '4.2', '5.3', '5.3', '5.0', '5.4'], { hl: true, cells: ['**ROA (after tax)**', '**3.2**', '**4.0**', '**3.9**', '**3.8**', '**4.1**'] },
    ], source: 'Q1FY27 presentation p33' } },
    { pair: [
      { type: 'line', title: 'Our ROA and ROE path', unit: 'Profit ÷ average total assets; ÷ average equity (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'ROA', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Leverage does a growing share of the work', unit: 'Average total assets ÷ average equity (x)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n1' }], labels: 'all', min: 0, max: 7, source: 'Screener.in; GAM estimates' },
    ] },
    { p: `Management targets RoAA of 4.2-4.7% and RoAE of 19-21% by FY28 (raised from 4-4.5% and 16-18% in May). We get ROA on assets of {{F.roa.0|pct}} / {{F.roa.1|pct}} / {{F.roa.2|pct}} and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} (FY27-29E): the ROE target is reached through rising leverage more than higher ROA. Q1's non-interest income was the weakest of five quarters (2.5% of assets, co-lending), so the 4.1% ROA was earned on margin and costs.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive advantage: execution speed and a shared platform, not a moat yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Cost of funds', '2', 'Bank-funded, ~9.1% cost; 1.5-2 points dearer than AAA-rated large NBFCs; no deposits'],
      ['Scale', '2', '₹19,179 cr gold book vs Muthoot ~₹1.6 lakh cr; mid-size in every product'],
      ['Underwriting and collections', '4', 'Gross Stage 3 1.1% at 60% growth; gold GNPA 0.3%; credit cost 0.6-0.8% of assets for years'],
      ['Distribution and productivity', '3', '1,433 branches; gold AUM per branch ₹19 cr; employee productivity ₹3.4 cr AUM per head (from ₹1.8 cr)'],
      ['Capital-light fee engines', '3', 'Car-loan desk (13 banks), insurance, co-lending: 23-30% of net income; co-lending in regulatory transition'],
      ['Brand', '2', 'Regional; a new brand ambassador for South India (Jul-2026) shows how early the expansion is'],
    ], source: 'GAM Research; Q1FY27 presentation and call' } },
    { callout: '**Verdict: no durable moat yet.** Capri executes well and fast, and its credit numbers are good. But it borrows dearer than the leaders and has no scale advantage in any product. Returns can stay high while gold lending booms; through a cycle they should drift toward the cost of capital unless the gold franchise reaches scale.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +102%, cost-to-income 44%, and a bigger FY28 target',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Headline AUM', n0(Q1.aumCo), '+62%', 'Gold +111%, housing +42%, construction +40%, MSME +24%'],
      ['Net interest income', n0(Q1.nii), '+79%', 'Yield on advances 17.0%, cost of borrowings 9.1%'],
      ['Non-interest income', n0(Q1.nonInterestIncome), '+28%', 'Co-lending income −8% (CLM-1 migration); insurance +66%'],
      ['Operating profit', n0(Q1.ppop), '+71%', 'Cost-to-income 44.2% (49.4% in Q4FY26)'],
      ['Provisions', n0(Q1.provisions), '−24%', '0.7% of average assets; construction PCR raised to 70%'],
      ['Net profit', n0(Q1.pat), '+102%', 'RoAA 4.1%, RoAE 19.1%'],
    ], source: 'Q1FY27 presentation p30-33; Q1FY27 call' } },
    { exhibit: { type: 'table', title: 'Guidance vs our forecasts', head: ['Item', 'Management', 'GAM'], wide: [1, 2], rows: [
      ['Headline AUM FY27 / FY28', `${G.aumFy27}; ${G.aumFy28}`, 'On-book loans +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}}: ₹{{F.aum.0|num}} cr / ₹{{F.aum.1|num}} cr (≈ the guided headline at today\'s 78% on-book share)'],
      ['Returns', G.returns, 'ROE {{F.roe.0|pct}} / {{F.roe.1|pct}}; ROA on assets {{F.roa.0|pct}} / {{F.roa.1|pct}}'],
      ['FY27 profit', G.patFy27, '₹{{F.pat.0|num}} cr'],
      ['Cost-to-income', G.costIncome, '{{F.costToIncome.0|pct}} on our Screener basis (car-loan payouts gross)'],
      ['Cost of funds', G.costOfFunds, '{{F.costOfFunds.0|pct}} (our basis)'],
      ['Capital', G.capital, 'No equity raise'],
    ], source: 'Q4FY26 call (4-May-2026); Q1FY27 call (29-Jul-2026); GAM Research' } },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean, with two things to watch',
  blocks: [
    { bullets: [
      '**Provision coverage.** Total ECL was ₹444 cr (1.4% of loans) in Jun-2026; Stage 3 coverage 43%. Stage 2 coverage fell from 11.8% to 9.4% as gold (lower loss-given-default) became ~70% of Stage 2 — a mix effect management explained, not a policy change, but it flatters the quarter\'s provisions.',
      `**Co-lending and assignment income.** ₹364 cr in FY26 (${n0(364 / 1257 * 100)}% of pre-tax profit). Part of it under Ind AS is booked upfront when loans are assigned (the split is not disclosed in our sources). It fell 8% YoY in Q1FY27; we let fees fall as a share of loans.`,
      '**Construction finance.** Lumpy: one account moved Stage 3 from 0.3% to 0.7% of the segment; ₹125 cr with an extended completion date stays standard under the rules.',
      '**Clean audit.** Joint statutory auditors M S K A & Associates and Singhi & Co.; the FY26 audit opinion is unmodified, and the directors report that \"no penalties of material nature have been levied by the SEBI, RBI or any other regulator during the year\".',
    ] },
    { callout: '**Accounting flag: GREEN.** Reported profit tracks the business; the adjustments to watch (Stage 2 coverage, upfront assignment gains) are small relative to profit today.' },
  ],
};

module.exports = { funding, capital, roaTree, moat, guidance, earningsQuality };
