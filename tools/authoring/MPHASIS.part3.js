// Mphasis report, part 3: moat, Q1FY27 & guidance, earnings quality, ownership, governance. Forecasts in part3b.
const X = require('./MPHASIS.ctx2');
const { C, D, A, n0, n1, rup, Q1, FY26, BX, SQ, b, shortDate, P, qq } = X;
const q1 = qq('Q1FY27');
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: deep bank and insurer relationships and a disciplined margin; no scale, and concentrated',
  blocks: [
    { verdicts: [
      ['Domain depth in US banking, mortgage and insurance', 'Strong', 'BFS + Insurance 67% of revenue; Digital Risk mortgage operations; Wyde insurance platform; BFS grew 18.6% CC in FY26.', 'Wins modernisation work where knowing the client\'s old systems matters.'],
      ['Client relationships', 'Deep but narrow', `Top client ${Q1.topClientPct}%, top ten ${q1.top10Pct}%; clients added in every band from US$20 m to US$100 m+ in FY26.`, 'Farming works; losing one account hurts (Logistics in FY26).'],
      ['Scale', 'Weak', `US$1.8 bn revenue vs TCS ~US$30 bn and Infosys ~US$20 bn; market value ₹${n0(X.mcap)} cr.`, 'Cannot match Tier-1 on price for the largest consolidations.'],
      ['Platforms and AI', 'Medium', 'NeoIP, NeoZeta, NeoCrux, TRIA, Continuum AI (TAP); ~70% of the pipeline "AI-led".', 'Helps win deals; revenue from platforms not disclosed.'],
      ['Cost and delivery', 'Average', '60% of revenue onsite; headcount flat while revenue grew; same talent pool as peers.', 'No structural cost edge.'],
      ['Margin discipline', 'Strong', `EBIT 15.1-15.3% for three years through hedge losses and deal costs; FY26 EBITDA ${P.MPHASIS.ebitdaMargin}% (Screener) vs TCS ${P.TCS.ebitdaMargin}%, Infosys ${P.INFY.ebitdaMargin}%, Coforge ${P.COFORGE.ebitdaMargin}%, Persistent ${P.PERSISTENT.ebitdaMargin}%.`, 'Predictable earnings; little upside from margin.'],
    ].map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (Mphasis filings and calls; Screener peer data, 30-Sep-2026)' },
    { callout: '**Honest verdict:** Mphasis\'s edge is domain knowledge in a few large US financial clients and the discipline to run them at a steady 15% margin. That is a franchise, not a moat: the same clients use several vendors, consolidation can go either way, and AI lowers the switching cost of run work. It deserves a mid-tier multiple, not a premium.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue in line, margin at the bottom of the band, orders steady; FY27 guidance kept',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue (₹ crore)', '3,732', '4,243', n0(Q1.revRsM / 10), '+17.5%'],
      ['Revenue (US$ m, gross)', '437.3', '462.6', String(Q1.usdRevM), `+${Q1.usdYoY}%`],
      ['Constant-currency growth, QoQ / YoY', '+1.0% / n.d.', '+2.5% / +7.1%', `+${Q1.ccQoQ}% / +${Q1.ccYoY}%`, ''],
      ['EBIT margin (company)', '15.3%', '15.4%', `${Q1.ebitPct}%`, '−50bp'],
      ['Hedge result inside revenue (₹ crore)', '−1.7', '−64.1', n1(Q1.hedgeRsM / 10), ''],
      ['Net profit (₹ crore)', '442', '510', n0(Q1.patRsM / 10), '+10.8%'],
      ['Net new TCV (US$ m)', '760', '407', String(Q1.tcvUsdM), '−39%'],
      { hl: true, cells: ['**Headcount**', '**31,100**', '**31,179**', `**${n0(Q1.headcount)}**`, ''] },
    ], source: 'Q1FY27 results and press release (23-Jul-2026); Q4FY26 deck; PL (headcount Q1FY26)' } },
    { bullets: [
      'EBIT 14.8% (−60 bp QoQ): TAP ~−35 bp (employment-linked earn-out expensed for ~2 years), lower utilisation (staff hired for the Q2 ramp) and deal ramp-up costs; management expects utilisation to recover through FY27.',
      `Hedge losses ₹${n0(-Q1.hedgeRsM / 10)} cr in revenue (1.9%); the cash-flow hedge reserve improved by ₹147 cr before tax in the quarter as the rupee steadied near 95; losses to trend down but not vanish.`,
      `Operating cash flow US$${Q1.ocfUsdM} m after ~US$14 m paid to clients under contract-acquisition terms and annual variable pay; DSO ${Q1.dsoDays} days (90 at Mar-26), expected to improve.`,
      'Guidance kept: FY27 constant-currency growth high single to low double digit; EBIT 14.75-15.75%; operating cash flow ~80% of profit. Q2FY27 to be the best sequential CC growth in three years (Red Oak contract expected from late August or early September).',
      'TRIA (launched ~seven weeks before the call) had "stronger than anticipated" early traction; net new TCV US$461 m with three large deals, one above US$100 m.',
    ] },
    { exhibit: { type: 'table', title: 'What management said, and what happened', head: ['When', 'Topic', 'What was said', 'Outcome so far'], wide: [2, 3], rows: [
      ['FY26 start', 'Growth', '"Better than industry" growth in FY26', 'Delivered +6.7% CC (Direct +8.7%), which management calls >2x industry'],
      [shortDate('2026-04-30'), 'Growth', 'FY27: high single to low double digit, "despite the uncertain macro"', 'Q1FY27 +8.3% YoY CC; Q2 guided as the best QoQ in three years'],
      [shortDate('2026-04-30'), 'Margin', 'EBIT in the 14.75-15.75% band while investing', 'Q1FY27 14.8%, at the bottom of the band'],
      [shortDate('2026-04-30'), 'Hedges', 'Hedge losses continue in at least H1 FY27, taper in H2', 'Q1FY27 −₹83 cr (Q4FY26 −₹64 cr)'],
      [shortDate('2026-04-30'), 'Cash', 'OCF ~80% of net income; "the line we will not cross"', 'Q1FY27 ~74% of profit (US$39 m)'],
      [shortDate('2026-07-24'), 'Red Oak', 'Consummation pending; revenue from late Aug/early Sep, in the guidance', 'Not consummated at 23-Jul; no closing announcement found by 30-Sep'],
    ].map(r => r.map(rup)), source: 'Q4FY26 call (30-Apr-2026), Q1FY27 call (24-Jul-2026), Q1FY27 results notes' } },
    { callout: '**Why it matters:** Mphasis guides, and has delivered on growth and the margin band for two years. The risk in FY27 is not a miss on revenue but where in the band margins land while hedge losses, TAP and ramp costs run; every 50 bp of EBIT is ~2.6% of EPS.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: real profits, but cash conversion fell, receivables rose and disclosure thinned',
  blocks: [
    { bullets: [
      `**Cash backs profit less than it did.** Operating cash flow was ${Math.round(A.cfoToPat[b])}% of profit in FY26 (Screener; management cites ~76%, with a US$17 m customer remittance delayed into April) vs ${Math.round(A.cfoToPat[b - 1])}% in FY25 and ${Math.round(A.cumulative.cfo / A.cumulative.pat * 100)}% over FY15-26. Management now targets ~80%, by choice: large deals with year-one savings for clients are funded by Mphasis.`,
      '**Contract purchases flatter organic growth and EBIT a little.** Bought contracts arrive with revenue and staff; their cost is capitalised as customer intangibles and amortised below EBIT\'s cost lines (in D&A), whereas hiring and selling for the same revenue would be expensed. Amortisation is visible in D&A (₹555 cr in FY26, +17%).',
      '**TAP is booked conservatively.** Its employment-linked earn-out runs through the P&L (~35 bp of EBIT), not through goodwill.',
      '**Currency runs through two lines.** Hedge results are inside revenue (−₹130.5 cr in FY26, −₹83.3 cr in Q1FY27), FX revaluation gains in other income (₹25.7 cr in FY26). Revenue growth in rupees is therefore understated in a falling-rupee year and overstated when the book rolls off.',
      '**Working capital is stretching.** Debtor days 73 → 96 (FY25-26, Screener); DSO incl. contract assets 75 → 95 days (Q4FY25-Q1FY27); a new ₹486 cr "amount payable to customers" at Mar-26.',
      '**Disclosure is thinner.** Utilisation and attrition are no longer published; segment revenue and results, client buckets, TCV and pipeline still are.',
    ] },
    { callout: '**Accounting flag: AMBER.** BSR & Co. LLP (KPMG network) audits the accounts and nothing is alarming. The amber is for cash conversion (67% of profit in FY26 on Screener), the receivables build-up, contract-purchase accounting that moves part of the cost of growth into amortisation, and reduced operating disclosure.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `BCP Topco IX, owned by Blackstone funds with co-investors, held ${OH.jun26.promoters}% at Jun-2026 (58.3 m shares), unpledged, after selling 15.1% in Jun-2024 (₹2,363 a share, ₹6,736 cr) and 9.46% in Nov-2025 (floor ~₹2,570; a 180-day lock-up followed). Both were secondary block sales: no new shares, no change to the company. Domestic institutions bought most of the stock: DIIs ${OH.jun26.dii}% (mutual funds ${OH.jun26.mutualFunds}%), foreign investors ${OH.jun26.fii}%; retail shareholders fell to ${n0(OH.jun26.shareholders)} from ${n0(OH.jun26.shareholdersJun25)} a year earlier. We found no report of a sale process for the remaining stake up to 30-Sep-2026, but a private-equity owner in its sixth year with the lock-up expired is a standing supply overhang. Blackstone also funds an "Exit Return Incentive Plan" for selected Mphasis employees, paid by Topco on exit, at no cost to Mphasis.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Jun-2026', head: ['Holder', 'Stake'], rows: [['BCP Topco IX (Blackstone and co-investors)', `${OH.jun26.promoters}%`], ['Domestic institutions (of which mutual funds)', `${OH.jun26.dii}% (${OH.jun26.mutualFunds}%)`], ['Foreign portfolio investors', `${OH.jun26.fii}%`], ['Public and others', `${n1(OH.jun26.public + OH.jun26.others)}%`]], source: 'BSE shareholding pattern (Jun-2026), Screener.in; PL Q1FY27 note (mutual funds); AR FY26 note 15' } },
  { callout: '**Our read:** Blackstone has run Mphasis well (margin discipline, a strong CEO, a 60%+ payout) but is selling. Each block so far was absorbed by domestic funds at a discount to the market; the remaining 30.5% (~₹12,500 cr at the 30-Sep price) will most likely follow the same route. That caps the multiple near term rather than threatens the business.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: PE-controlled board with an independent chair; a strong, well-paid CEO; an owner heading for the exit',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: D.management.map(m => [m.name, m.role, rup(m.note || '')]), source: 'AR FY26 (note 32, board and KMP); FY26 results (re-appointment); Q1FY27 call' } },
    { verdicts: [
      ['Audit and accounts', 'Good', 'BSR & Co. LLP; hedge accounting, business combinations and contingent consideration clearly disclosed.', 'No red flags; watch contract-purchase accounting.'],
      ['Owner', 'Exiting', `BCP Topco IX ${OH.jun26.promoters}%, down from 55.45% (Mar-24); exit incentive plan for selected staff paid by Topco.`, 'Management incentives partly tied to the owner\'s exit price; supply overhang.'],
      ['Board', 'Balanced on paper', 'Independent chair (Girish Paranjpe since Jan-2026), four independents, six non-independent directors on the promoter side, plus the CEO.', 'Adequate; the promoter side still holds the majority of non-executive seats.'],
      ['Management', 'Strong record', `Nitin Rakesh (CEO since 2017) re-appointed to 2031; FY26 pay ₹${n1(FY26.ceoPayRsM.shortTerm / 10)} cr cash + ₹${n1(FY26.ceoPayRsM.shareBased / 10)} cr share-based; CFO Aravind Viswanathan since Aug-2024.`, 'Continuity; pay is high for the company\'s size.'],
      ['Capital allocation', 'Shareholder-friendly', '~60-65% payout; contract purchases instead of large M&A; no dilution.', 'Fine for minorities; growth investment is modest.'],
      ['Communication', 'Good, thinning', 'Guidance given and met; but utilisation and attrition dropped from disclosure.', 'Less visibility on the margin levers.'],
    ].map(r => r.map(rup)), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'GAM research compilation (AR FY26, shareholding patterns, filings, calls)' },
  ],
};
module.exports = { moat, guidance, quality, ownership, governance, ...require('./MPHASIS.part3b') };
