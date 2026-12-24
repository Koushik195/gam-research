// Home First Finance report, part 4: funding and liquidity, capital and the QIP, ROA tree, moat, Q1FY27 and guidance,
// earnings quality.
const X = require('./HOMEFIRST.ctx');
const { C, Q1, F26, QIP, F, V, n0, n1, n2, pc, pc1, price } = X;
const FM = Q1.fundingMix;

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Bank-funded, AA-rated, no commercial paper; selling loans to banks is a quarter of the funding',
  blocks: [
    { p: `At Jun-2026 ${FM.banks}% of funding came from public and private banks, ${FM.nhb}% from NHB refinance (the single largest lender), ${FM.daColending}% from direct assignment and co-lending (loans sold to or shared with banks), and the rest from NCDs (including ₹280 cr from IFC), external commercial borrowings and NBFCs. HomeFirst has never used commercial paper. It is rated AA (Stable) by ICRA, CARE and India Ratings; CareEdge reaffirmed the rating on 1-Sep-2026. The cost of borrowing was ${Q1.cob}% in Q1FY27 (8.4% at the peak in FY25), and incremental borrowing cost ${Q1.marginalCob}%.` },
    { p: `Liquidity is ample: a ₹${n0(Q1.liquidity)} cr buffer at Jun-2026 (₹1,143 cr of cash plus undrawn NHB and bank lines), a positive cumulative gap in every maturity bucket up to five years, and a projected buffer rising to ~₹2,900 cr by Q1FY28 under the company's own cash-flow plan. The one structural feature to watch is that ~17% of AUM is funded by selling loans to banks; that channel depends on banks' appetite for priority-sector assets.` },
    { callout: '**So what:** funding is not a constraint. An AA rating is below the AAA of the largest HFCs, so HomeFirst pays more for money than Bajaj Housing (7.2% in Q1FY27), which is why it lends to borrowers those lenders do not serve.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital, leverage & the QIP', kicker: 'Capital', title: `The ₹1,250 cr QIP: ${n2(X.qipPbAtIssue)}x book, ${n1(X.dilutionPct)}% more shares, and years of spare capital`,
  blocks: [
    { p: `On 11-Apr-2025 HomeFirst allotted ${n0(QIP.shares / 1e5)} lakh shares to institutions at ₹${QIP.price} (₹${n0(QIP.amountCr)} cr), a 4.8% discount to the SEBI floor price of ₹${QIP.floorPrice} and ${n2(X.qipPbAtIssue)}x the Mar-2025 book value of ₹280 per share. The share count went from ${n2(QIP.sharesMar25 / 1e7)} cr (Mar-25) to ${n2(QIP.sharesMar26 / 1e7)} cr (Mar-26, including ${n1(QIP.esopSharesFY26 / 1e5)} lakh ESOP shares). Net worth rose from ₹2,521 cr to ₹4,357 cr and book per share from ₹280 to ₹417.6. CRAR went from 32.8% to 44.1%, and debt to equity from 3.8x to 2.4x (CareEdge).` },
    { exhibit: { type: 'table', title: 'What the QIP did', head: ['', 'Mar-25 (before)', 'Mar-26', 'Jun-26'], rows: [
      ['Shares (crore)', n2(QIP.sharesMar25 / 1e7), n2(QIP.sharesMar26 / 1e7), '~10.45'], ['Net worth (₹ cr)', '2,521', '4,357', n0(Q1.netWorth)], ['Book value per share (₹)', '280.0', '417.6', n1(Q1.bvps)],
      ['CRAR (%)', '32.8', '44.1', n1(Q1.crar)], ['Average assets ÷ average equity (x)', '4.7', '4.0', '3.5'], ['ROE (%)', '16.5', '15.7', n1(Q1.roe)], ['ROA (%)', '3.5', '3.9', n1(Q1.roa)],
    ], source: 'Annual Report FY26 (share capital note); Q1FY27 presentation p42-46; CareEdge (1-Sep-2026)' } },
    { p: `In our model assets rise from {{fin.assetsToEquity.11|n2}}x equity (Mar-26) to {{fin.assetsToEquity.14|n2}}x by Mar-29, still below the ~4.7x of FY25. ROE recovers to {{F.roe.2|pct}} by FY29E. The company could speed this up with a higher dividend or a buyback; it pays ~10% of profit (₹5.20 a share for FY26) and has given no sign of changing that.` },
    { callout: `**So what:** the QIP was sold at a good price for HomeFirst (~3.5x book) and buys years of growth without more equity. For a shareholder it means today's book carries ~₹1,250 cr of capital that is not yet earning a full return; this is why we compare P/B before and after the issue on a QIP-neutral basis.` },
  ],
};

const roaTree = {
  id: 'roa', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'ROA of ~4% on own assets; leverage of 3.5x turns it into a mid-teens ROE',
  blocks: [
    { exhibit: { type: 'table', title: 'Company ROE tree (% of average total assets)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Interest income on loans', '11.8', '11.5', '11.4', '11.4'], ['Gain on assignment', '0.9', '0.8', '0.7', '0.9'], ['Other income', '1.5', '1.7', '2.0', '1.7'],
      ['Interest on borrowings', '(6.6)', '(5.8)', '(6.2)', '(5.4)'], ['**Net total income**', '**7.6**', '**8.2**', '**7.9**', '**8.6**'], ['Operating expenses', '(2.7)', '(2.7)', '(2.7)', '(2.8)'],
      ['Credit cost', '(0.3)', '(0.4)', '(0.4)', '(0.4)'], ['Tax', '(1.1)', '(1.2)', '(1.1)', '(1.2)'], ['**ROA**', '**3.5**', '**3.9**', '**3.7**', '**4.2**'],
      ['× Leverage (avg assets ÷ avg equity)', '4.7x', '4.0x', '4.1x', '3.5x'], ['**ROE**', '**16.5**', '**15.7**', '**14.9**', '**14.5**'],
    ], source: 'Q1FY27 presentation p42 (ROE tree)' } },
    { callout: '**So what:** the post-QIP ROA rise (3.5% → 4.2%) is partly the QIP itself: equity funds loans interest-free, so interest cost fell from 6.6% to 5.4% of assets. As leverage rebuilds, ROA drifts back toward ~3.6-3.8% while ROE rises. Our FY29E: ROA {{F.roa.2|pct}}, leverage {{F.assetsToEquity.2|n2}}x, ROE {{F.roe.2|pct}}.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A process advantage, not a moat: underwriting and cost discipline that rivals can copy',
  blocks: [
    { verdicts: [
      ['Customer access', 'Moderate', 'Connector network, builders and 373 touchpoints in districts with 80% of the affordable market', 'Rivals (Aavas, Aptus, Aadhar, India Shelter) are in the same towns'],
      ['Underwriting and data', 'Moderate-Strong', 'Central, data-led underwriting; credit cost 0.3-0.4% outside Covid; bureau, account aggregator, AI income tools', 'Best-in-class for the segment, but replicable'],
      ['Cost of funds', 'Weak', 'AA-rated; 7.8% cost of borrowing vs 7.2% at Bajaj Housing (AAA)', 'No edge; offset by pricing'],
      ['Pricing power', 'Moderate', 'Spread held at 5%+ through rate cycles on a floating book', 'Limited by BT-out to banks as borrowers improve'],
      ['Scale and cost', 'Moderate', 'Cost to assets 2.7%; cost-to-income 32.5% and falling', 'Branch build-out keeps costs from falling fast'],
    ], head: ['Source', 'Verdict', 'Evidence', 'Limit'], title: 'Competitive advantage scorecard', source: 'Company presentations and calls; CareEdge; GAM Research' },
    { callout: '**Our verdict:** HomeFirst has no moat in the classic sense. Its advantages are execution: centralised underwriting, data use and cost control, which give it an ROA of ~4% and steady asset quality. These are durable while management stays focused, but they are not barriers. Successful borrowers "graduate" to banks; HomeFirst has to keep finding new ones.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +34.5%, record disbursements, guidance intact; the CFO leaves',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (₹ crore)', head: ['', 'Q1FY27', 'Q4FY26', 'Q1FY26', 'YoY'], rows: [
      ['Total income', '539.8', '504.7', '455.3', '+18.6%'], ['Interest expense', '207.7', '194.6', '199.7', '+4.0%'], ['Net total income', '332.1', '310.2', '255.6', '+29.9%'],
      ['Operating expenses', '108.6', '99.2', '87.4', '+24.2%'], ['Pre-provision profit', '223.5', '211.0', '168.2', '+32.9%'], ['Credit cost', '15.9', '15.8', '11.7', '+36.1%'],
      ['Profit after tax', '159.9', '149.4', '118.9', '+34.5%'], ['AUM', n0(Q1.aum), '15,878', '13,478', `+${Q1.aumGrowthYoy}%`],
    ], source: 'Q1FY27 presentation p3, p41' } },
    { exhibit: { type: 'table', title: 'Guidance as it stood on 30-Sep-2026', head: ['Item', 'Guidance', 'Q1FY27', 'Our FY27E'], rows: [
      ['AUM growth', '~25%', `+${Q1.aumGrowthYoy}% yoy`, '{{F.aumGrowth.0|pct}}'], ['Spread', '5.00-5.25%', `${Q1.spreadExCl}%`, 'yield −6bp a year from FY28'],
      ['Operating cost ÷ assets', '2.6-2.7%', `${Q1.opexToAssets}%`, '{{F.opexPct.0|pct}} of avg AUM'], ['Credit cost', '30-40bp', '40bp', '{{F.creditCost.0|n2}}% of avg AUM'],
    ], source: 'Q4FY26 call (7-May-2026), Q1FY27 call (28-Jul-2026)' } },
    { p: 'On the call management said BT-out had fallen to 4.5% thanks to internal retention processes (branch managers meeting customers, offering top-ups), that ticket sizes are rising with property prices "but we are addressing the same customer", and that co-lending had "hiccups" in Q1 after process and policy changes. CFO Nutan Patwari stepped down from executive responsibilities on 31-Aug-2026; the board was evaluating candidates.' },
  ],
};

const earningsQuality = {
  id: 'earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean; assignment gains are the one line to watch',
  blocks: [
    { bullets: [
      `**Assignment (DA) gains:** under Ind AS, selling a loan pool books the excess interest upfront. HomeFirst booked ₹${n1(F26.daGain)} cr in FY26 (${n1(F26.daGain / F26.pbt * 100)}% of PBT) and ₹36 cr in Q1FY27. Volumes vary (₹285 cr assigned in Q1FY27; ₹1,146 cr of assignment and co-lending in all of FY26), so quarterly profit can swing.`,
      '**Provisions:** Stage 3 cover raised to 24% (Mar-26) from 22% (Dec-25) and management overlays kept above the ECL model (total cover 45%); conservative rather than aggressive.',
      '**Auditors:** B S R & Co. LLP; a joint auditor (Batliboi & Purohit) proposed as assets crossed ₹15,000 cr. 12 accounts of ₹2.71 cr reported as fraud to the NHB in FY26 (immaterial).',
      '**One-offs:** FY22 profit included a one-time deferred-tax reversal (adjusted PAT ₹174 cr vs ₹186 cr reported); ₹3.3 cr labour-code gratuity charge in Q3FY26. Neither matters for valuation.',
    ] },
    { callout: '**Accounting flag: GREEN.** Reported profit tracks cash economics closely for a lender; the assignment gains are disclosed separately every quarter.' },
  ],
};

module.exports = { funding, capital, roaTree, moat, guidance, earningsQuality };
