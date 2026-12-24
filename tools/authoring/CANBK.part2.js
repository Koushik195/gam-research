// Canara Bank report, part 2: what the bank does, history and corporate actions, industry, tailwind test.
const X = require('./CANBK.ctx');
const { C, SG, n0, n1, pc1, Q1, SET, selfMove } = X;
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), Q0 = SG.quarterly.find(q => q.q === 'Q1FY26');
const g = k => ((QN[k] / Q0[k] - 1) * 100);
const sgn = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A large, rural-heavy state bank that has shifted its lending toward retail, gold and small business',
  blocks: [
    { p: `Canara Bank takes deposits from households and companies (₹${n0(Q1.deposits)} cr at Jun-2026) and lends them out (₹${n0(QN.total)} cr of gross advances). The government of India owns 62.93%. It has ${n0(Q1.branches)} branches (32% rural, 30% semi-urban), 12,490 business-correspondent points and four overseas branches (New York, London, Dubai's DIFC and GIFT City). Its lending is spread across retail (home, vehicle, gold and personal loans), agriculture (including ~₹1.5 lakh cr of agri gold loans), small business (MSME) and large companies, NBFCs and infrastructure. The bank calls the first three together "RAM": 59% of domestic advances at Jun-2026.` },
    { exhibit: { type: 'table', title: 'Gross advances by business (₹ crore)', head: ['Business', 'Jun-25', 'Jun-26', 'Growth YoY', 'Share Jun-26'], rows: [
      ...['retail', 'agri', 'msme', 'corporate', 'overseas'].map(k => [SG.lines.find(l => l.key === k).name, n0(Q0[k]), n0(QN[k]), sgn(g(k)), `${n1(QN[k] / QN.total * 100)}%`]),
      { hl: true, cells: ['**Global gross advances**', `**${n0(Q0.total)}**`, `**${n0(QN.total)}**`, `**${sgn(g('total'))}**`, '**100%**'] },
    ], source: 'Q1FY27 presentation p6, p8 (27-Jul-2026). Corporate = domestic gross advances − RAM; the bank\'s "corporate & others" line also includes overseas advances.' } },
    { p: `Retail grew fastest (+${n1(g('retail'))}%): housing ₹1,29,036 cr (+17.9%), vehicle ₹27,315 cr (+26.3%) and other personal loans, much of it gold-backed (the bank's gold book was ~₹2.6 lakh cr, ₹1.5 lakh cr agri and ₹1.1 lakh cr retail, per PL Capital, 28-Jul-2026). Corporate lending is dominated by A-rated borrowers (86% of rated exposure above ₹50 cr) and NBFCs (₹1,74,864 cr, +31%), while infrastructure lending shrank 13%.` },
    { callout: '**So what:** Canara is a high-volume, low-margin lender. It earns ~2.5% on its interest-earning assets after paying for deposits (management: "our NIM is towards the lowest side" among peers) and makes up for it with size (₹29 lakh cr of business) and fee, treasury and recovery income. Profit swings come from credit costs and bond-market gains, not from pricing power.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a merger, a clean-up, a share split and two subsidiary IPOs',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event'], wide: [1], rows: C.history.map(([d, e]) => [d, e]), source: 'Company presentations (Q2FY22, Q4FY22-Q1FY27), call transcripts (11-May-2026, 27-Jul-2026), Screener.in' } },
    { p: '**Share count and the split.** The bank raised ₹2,500 cr of equity through a QIP in Q2FY22 (Jul-Sep 2021), taking the government to 62.93%, where it has stayed. In May-2024 each ₹10 share was split into five ₹2 shares; every per-share figure in this report (price, EPS, book, dividends, P/B history) is on the split-adjusted basis Screener and the bank use. Shares in issue: ~907 crore. No equity was raised between FY22 and 30-Sep-2026 in our sources; Q4FY26 management said it would raise capital "if need required" for ECL.' },
    { p: `**The 2025 IPOs.** Canara Robeco AMC listed on 16-Oct-2025 and Canara HSBC Life on 17-Oct-2025. In both, Canara sold shares through the offer for sale, cutting its 51% holdings to 38% and 36.5%; both became associates, and the bank booked a net gain of ₹1,930 cr in Q3FY26 (after ₹76 cr of its share of IPO costs). The gain lifted FY26 profit by ~₹1,440 cr after tax (our estimate at the 25.17% statutory rate), about 7.5% of the year's ₹19,187 cr.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'PSU banks: the best asset quality in decades, squeezed margins, and a new provisioning regime in April 2027',
  blocks: [
    { p: 'Indian state-owned banks spent FY18-FY22 provisioning for the corporate bad-loan cycle and have since rebuilt profits: Canara\'s gross NPA fell from 7.5% (Mar-22) to 1.6% (Jun-26), and peers moved the same way. The 2025-26 cycle of repo-rate cuts (100bp) hurt them more than private banks, because a large part of their loans is linked to the repo rate (53% at Canara) and reprices at once, while term deposits reprice only as they mature. From late 2025 loans grew faster than deposits across the system, so banks compete harder for deposits.' },
    { p: '**ECL.** From 1-Apr-2027 the RBI moves banks from incurred-loss to expected-credit-loss provisioning (stages 1-3, with a higher provision floor for stage-2 loans). The one-time cost can be spread over five years. Canara estimates ~₹10,000 cr of extra provisions plus ~₹2,000 cr of mark-to-market and intends to take it within two years; the steady-state effect on credit cost was guided at ~10bp or less (Q1FY27 call; PL Capital).' },
    { callout: '**So what:** asset quality is no longer the swing factor for PSU banks; margins, deposit costs and the ECL transition are. Banks with high CASA and high margins (SBI, Bank of Baroda, Indian Bank) absorb these better than those with low ones, and Canara is in the second group.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach Canara? Credit growth and clean books yes; margins and the PSU re-rating only partly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Canara?', 'Evidence'], wide: [2], rows: [
      ['Strong credit demand', 'Yes', 'Gross advances +18.0% YoY at Jun-26, above the 11-12% guide; retail +35.9%, MSME +15.1%; NBFC lending +31%.'],
      ['Clean balance sheets', 'Yes', 'GNPA 1.57%, NNPA 0.36%, PCR 94.8%, slippage 0.60% (Q1FY27); credit cost 0.49% (company basis).'],
      ['Falling deposit costs after the rate cuts', 'Partly', 'Cost of deposits 5.54% (Mar-26) → 5.27% (Jun-26), but yield on advances fell 29bp in the same quarter; NIM flat at 2.52%.'],
      ['Deposit growth', 'No', 'Deposits +11.6% vs advances +18.0%; CD ratio 80.3% (75.9% a year earlier); CASA 29.7% vs 30-32% guided.'],
      ['PSU-bank re-rating (2023-24)', 'Yes, already priced', `Canara's forward P/B rose from ~0.4x (2021-22) to ~0.85x; at the 30-Sep close the PSU set trades ${pc1(SET.move)} vs its own P/B medians and Canara ${pc1(selfMove)} (PSU-bank note).`],
    ], source: 'Q1FY27 presentation p6-22 and call; SBIN.psuset.js (P/B at the 30-Sep-2026 close)' } },
  ],
};

module.exports = { business, history, industry, tailwind };
