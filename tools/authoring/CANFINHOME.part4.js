// Can Fin Homes report, part 4: funding and liquidity, capital and leverage, ROA → ROE tree, moat, Q1FY27 and guidance,
// earnings quality.
const X = require('./CANFINHOME.ctx');
const { C, F, A, n0, n1, n2, pc, Q1, G27, F26, FR, eps26, eps26x } = X;
const AK = C.annualKpis;

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Funding: AAA, bank-heavy and floating, the source of its cost edge',
  blocks: [
    { p: `Borrowings were ₹${n0(Q1.borrowings)} cr in Jun-2026: ${Q1.fundingMix}. Can Fin is rated AAA/Stable by CARE, ICRA and India Ratings, and its Canara group parentage keeps bank lines open: management said in July that "almost all our partner banks have come forward" with sanctions. The floating mix is why its cost of funds fell 49bp in a year, and why it will rise first if rates turn. Fixed-rate liabilities are ₹11,604 cr against only ₹2,364 cr of fixed-rate assets, so a rate rise would hit about 70% of liabilities and nearly all loans: broadly matched.` },
    { exhibit: { type: 'table', title: 'Funding and liquidity, Jun-2026', head: ['Item', 'Value', 'Comment'], wide: [2], rows: [
      ['Borrowings', `₹${n0(Q1.borrowings)} cr`, 'Up 9% YoY, slower than disbursements'],
      ['Cost of borrowing (quarter)', `${Q1.costOfFunds}%`, '7.47% a year earlier; new bank money 7.25-7.5%'],
      ['Banks / NHB / NCDs / CP / deposits', '62% / 15% / 14% / 8% / 1%', 'NHB refinance is the cheapest long-term source; an NHB application is pending'],
      ['Floating share of liabilities', '70%', 'Repo, T-bill and G-sec linked; no MCLR-linked loans'],
      ['Credit rating', 'AAA/Stable; A1+ (CP)', 'CARE, ICRA, India Ratings'],
      ['Liquid investments (Mar-26)', '₹2,143 cr', 'Mostly government securities'],
    ], source: 'Q1FY27 presentation p6, p36; Q1FY27 call; Annual Report FY2025-26' } },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: CRAR 23%, leverage ~7x, no equity needed',
  blocks: [
    { p: `Capital adequacy was 23.15% at Mar-2026 (25.08% a year earlier) against a 15% minimum, almost all Tier 1. Housing loans carry low risk weights, so risk-weighted assets were only ₹24,159 cr against a ₹42,209 cr book. Debt to equity was 6.18x in Jun-2026. Can Fin pays out ~18% of profit and retains the rest; book value grows ~15% a year, about the pace of the loan book, so leverage stays flat and no new equity is needed. It has not issued shares since 2015.` },
    { pair: [
      { type: 'column', title: 'CRAR comfortably above the 15% minimum', unit: 'Capital adequacy ratio at March (%)', x: AK.map(k => k.fy), series: [{ name: 'CRAR', values: AK.map(k => k.crar), fmt: 'n1' }], labels: 'all', min: 0, max: 30, lines: [{ v: 15, text: 'Minimum 15%', color: '#b4232a' }], source: 'Annual Report FY2025-26 p13' },
      { type: 'line', title: 'Leverage steady at ~7x assets to equity', unit: 'Total assets ÷ net worth (x)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n1' }], labels: 'all', min: 0, max: 10, source: 'Screener.in; GAM estimates' },
    ] },
  ],
};

const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'Where the returns come from: a 4% margin, 0.8% costs, almost no losses',
  blocks: [
    { exhibit: { type: 'table', title: 'ROA → ROE tree (% of average AUM)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Net interest income', '{{fin.nim.9|pct}}', '{{fin.nim.10|pct}}', '{{fin.nim.11|pct}}', '{{fin.nim.12|pct}}', '{{fin.nim.13|pct}}', '{{fin.nim.14|pct}}'],
      ['+ Fees', '{{fin.feePct.9|pct}}', '{{fin.feePct.10|pct}}', '{{fin.feePct.11|pct}}', '{{fin.feePct.12|pct}}', '{{fin.feePct.13|pct}}', '{{fin.feePct.14|pct}}'],
      ['− Operating costs', '{{fin.opexPct.9|pct}}', '{{fin.opexPct.10|pct}}', '{{fin.opexPct.11|pct}}', '{{fin.opexPct.12|pct}}', '{{fin.opexPct.13|pct}}', '{{fin.opexPct.14|pct}}'],
      ['− Credit cost', '{{fin.creditCost.9|pct}}', '{{fin.creditCost.10|pct}}', '{{fin.creditCost.11|pct}}', '{{fin.creditCost.12|pct}}', '{{fin.creditCost.13|pct}}', '{{fin.creditCost.14|pct}}'],
      { hl: true, cells: ['= ROA on AUM (the sum above, after tax)', '{{fin.roaAum.9|pct}}', '{{fin.roaAum.10|pct}}', '{{fin.roaAum.11|pct}}', '{{fin.roaAum.12|pct}}', '{{fin.roaAum.13|pct}}', '{{fin.roaAum.14|pct}}'] },
      ['× Leverage (AUM ÷ equity)', '{{fin.leverage.9|n2}}', '{{fin.leverage.10|n2}}', '{{fin.leverage.11|n2}}', '{{fin.leverage.12|n2}}', '{{fin.leverage.13|n2}}', '{{fin.leverage.14|n2}}'],
      { hl: true, cells: ['= ROE', '{{fin.roe.9|pct}}', '{{fin.roe.10|pct}}', '{{fin.roe.11|pct}}', '{{fin.roe.12|pct}}', '{{fin.roe.13|pct}}', '{{fin.roe.14|pct}}'] },
    ], source: 'Screener.in, company; GAM estimates. ROA after tax; FY26 includes ₹59.5 cr of one-time tax gains (~0.15% of AUM).' } },
    { callout: '**So what:** ROE falls from FY26\'s ~19.7% (Screener basis, flattered by one-off tax gains) to ~16.5% in our forecast. Half the drop is the one-offs; the rest is higher IT costs and a slightly lower margin. Management aims for 2.4% ROA and ~18% ROE; we are ~0.1pp of ROA and ~1.5pp of ROE below, a gap the market will judge quarter by quarter.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a cost moat, but no pricing power',
  blocks: [
    { p: 'A lender\'s moat shows up as returns that stay above its cost of capital through cycles. Can Fin has earned a 15-18% ROE (company basis) in every year since FY20, through Covid and the Karnataka stress, well above our 12.5% cost of equity. That is evidence of an edge. We test where it comes from.' },
    { verdicts: [
      ['Funding cost (AAA, Canara group)', 'Advantage', 'Cost of borrowing 6.98% with 62% from banks; AAA from three agencies; Canara Bank is promoter and a ₹2,323 cr lender.', 'Durable while Canara keeps its stake; no deposit franchise like a bank.'],
      ['Operating cost', 'Strong advantage', 'Cost-to-income 15-20% for seven years; ~₹31 cr of loans per employee; one branch-led process.', 'Durable; the IT overhaul raises cost for two years but should improve productivity.'],
      ['Underwriting', 'Advantage', 'GNPA below 1% every year since FY16; cumulative write-offs tiny.', 'Proven on salaried prime; less tested in self-employed and non-housing loans.'],
      ['Pricing power', 'None', 'Run-down 4.4% a quarter; banks take prime borrowers through balance transfers.', 'Caps growth and yield.'],
      ['Distribution', 'Weak', '80% sourced via DSAs, top-20 DSAs 8%; digital journeys only now being built.', 'DSAs also sell for competitors.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Company presentations, calls and annual reports; GAM Research' },
    { callout: '**Honest verdict:** a real but narrow moat. Can Fin\'s returns come from being cheaper to run and fund than other HFCs; they do not come from owning the customer, who can and does leave for a bank. That makes it a good business that struggles to grow faster than ~12-14%.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: `Q1FY27: profit +20%, guidance kept, growth still short`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results vs a year earlier', head: ['₹ crore', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Disbursements', '2,015', n0(Q1.disbursements), '+29%'], ['Loan book', '38,773', n0(Q1.aum), '+11%'], ['Net interest income', '363', n0(Q1.nii), '+18%'],
      ['Operating profit', '304', n0(Q1.ppop), '+16%'], ['Provisions', '26', n0(Q1.provisions), '−50%'], ['Net profit', '223', n0(Q1.pat), '+20%'],
      ['NIM', '3.64%', `${Q1.nim}%`, '+17bp'], ['Gross NPA', '0.98%', `${Q1.gnpa}%`, '−11bp'],
    ], source: 'Q1FY27 presentation p26 (released 18-Jul-2026)' } },
    { p: `**Guidance (Q4FY26 call, kept in July):** ${G27.text}` },
    { callout: `**Our read:** the quarter was clean (profit in line with the street; asset quality better), but it showed the growth problem: disbursements beat plan by ₹109 cr and run-down beat plan by about the same. Reaching 14% now needs ~₹3,000-3,500 cr of disbursements a quarter during a core-system migration. We take {{F.aumGrowth.0|pct}}.` },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: simple accounts; strip out FY26\'s tax one-offs',
  blocks: [
    { p: `Can Fin's accounts are simple: no subsidiaries, no securitisation or assignment gains, no fair-value income, fees about 1% of revenue. Two items need adjusting. (1) Q4FY26 profit of ₹346 cr included a ₹46 cr one-time deferred-tax credit (deferred tax now recognised on standard-asset provisions) and a ₹13.5 cr income-tax refund; management's FY26 profit before them was ₹${n0(F26.oneOffs.patExOneOffs)} cr, EPS ₹${n2(eps26x)} against the reported ₹${n2(eps26)}. (2) FY24 other expenses (₹120 cr against ₹48 cr in FY23) included the 100% provision for the Ambala fraud (₹${FR.amountCr} cr). Our P/E cross-check uses FY26 EPS before the one-offs. (3) In FY26 the company began amortising DSA commissions and loan-initiation fees over the loan life instead of booking them upfront; the auditors drew attention to it in an emphasis of matter ("the overall impact of increase in Profit for the full year due to amortisation is ₹501 lakhs"), which is why fee expense fell from ₹31 cr to ₹10 cr.` },
    { callout: '**Flag: GREEN.** The statutory auditors\' FY26 opinion is unmodified (the emphasis of matter on DSA-cost amortisation adds only ₹5 cr, 0.5% of profit); provisions are conservative (management overlay ₹59 cr kept; fraud accounts carried at 100% provision rather than written off). The FY26 tax gains are disclosed and explained by management.' },
  ],
};

module.exports = { funding, capital, roaTree, moat, guidance, earningsQuality };
