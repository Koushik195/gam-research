// Star Health report, part 4: moat scorecard, earnings quality, ownership, management and governance.
const X = require('./STARHEALTH.ctx');
const { C, GV, K, Q1, n0, shortDate } = X;
const R = t => GV.records.find(r => r.title.toLowerCase().includes(t.toLowerCase()));
const q = t => { const r = R(t); return r ? `"${r.quote.replace(/^.*?: "/, '').replace(/"$/, '').replace(/"/g, '\'')}" (${r.src.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]}, ${shortDate(r.published)})` : ''; };

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Competitive position', title: 'A real distribution moat in retail health; no moat on price, and trust has been dented',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Distribution (agents)', '4', '8.5 lakh agents, 85% of GWP; the largest health agency force in India. A rival would need years to build it'],
      ['Scale and data', '4', '31.3% of retail health (FY26); 20 years of claims data used in pricing and fraud control; 16,000+ network hospitals, ~82% of cashless claims at agreed-tariff hospitals (Q1FY27 deck p.21)'],
      ['Cost position', '3', 'Within IRDAI\'s EoM limits when most standalone health insurers are not (Q4FY26 call); EoM 32.25% of gross direct premium in FY26 (AR)'],
      ['Pricing power', '2', 'Annual price increases have held the claims ratio, but rules cap rises for older customers, and multi-line insurers and Niva Bupa compete hard for the same families'],
      ['Brand and trust', '2', 'The 2024 data leak, the most Ombudsman complaints of any insurer in FY24 and the hospital associations\' 2025 dispute all weigh on a brand that sells a promise to pay'],
    ], source: 'Company filings and calls; press as cited in the governance chapter; GAM Research' } },
    { callout: '**Verdict: a narrow but real moat.** The agency network and scale in retail health are hard to copy and explain why Star still holds ~31% of the market after years of new entrants. But returns have been modest (Ind AS ROE 9.5-15% FY24-26) because pricing is competitive and claims are inflation-linked. The moat protects market share better than it protects margins.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Accounting: AMBER. A new accounting basis, mark-to-market noise and ₹290 cr of disputed GST demands',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Evidence', 'Flag'], wide: [1], rows: [
      ['New basis', 'Ind AS 117 from FY27; FY25-FY26 restated and audited by the joint auditors (T R Chadha & Co LLP and MSKA & Associates). IGAAP FY26 profit ₹557 cr, Ind AS ₹911 cr: the gap is mostly deferred acquisition cost (+₹633 cr)', 'AMBER'],
      ['Investment marks in profit', 'Equity mark-to-market −₹127 cr FY26 (−₹558 cr in Q4), +₹296 cr Q1FY27. The company publishes a normalised profit at 8%; we value on our forecasts, which use 8% after FY27', 'AMBER'],
      ['Reserving', 'Claims reserves and the risk adjustment are actuarial estimates; Ind AS adds a claims risk adjustment (−₹33 cr in FY26). No reserve releases flagged by the company', 'GREEN'],
      ['Disputed tax', 'Statutory demands not provided for ₹290 cr at Mar-2026 (₹288 cr a year earlier), mainly GST: input-credit denial on marketing expenses, premiums on SEZ policies, return mismatches (AR FY26 note 5.1.1). No income-tax demand classified as contingent', 'AMBER'],
      ['Audit opinion', 'Unmodified opinion on the FY26 accounts (AR FY26)', 'GREEN'],
      ['Screener data', 'Tax % row one column late (realigned); FY25-FY26 profit lines replaced with Ind AS; Screener\'s Jun-2025 quarter is already the Ind AS comparative while Sep-2025 to Mar-2026 are IGAAP (statement notes)', 'AMBER'],
    ], source: 'AR FY26; FY26 and Q1FY27 investor presentations; GAM Research' } },
  ],
};

const ownership = base => ({ ...base, blocks: [...base.blocks,
  { p: `The promoter group held 58.01% at Jun-2026 (BSE via Screener). Within it, Safecrop Investments India LLP (WestBridge Capital) holds about 40% and the Jhunjhunwala family about 17% (Sitara Partners LLP ~13.3% after the late Rakesh Jhunjhunwala's 8.29 crore shares were transmitted on 25-Jun-2026 and 7.82 crore moved off-market to Sitara; Rekha Jhunjhunwala 3.04%, per press reports of 24-Jul-2026). The company said the change "did not represent an open-market sale or an exit by the promoter group" (Outlook Business, 24-Jul-2026). Indian institutions rose from 6% (Dec-2023) to 19% while foreign investors fell from 31% to 16%. **Overhang:** on 24-Jul-2026 the press reported that WestBridge had begun a process to sell its stake; the report says WestBridge has "started the process of selling its stake in Star Health" and that "the idea is to explore multiple options for an exit"; the company declined to comment (Outlook Business, 24-Jul-2026). Nothing had been filed by 30-Sep-2026; we treat it as reported, not established. A sale of ~40% would be the largest supply event in the stock's history; a sale of control would need IRDAI approval and could trigger an open offer.` },
] });

const RECS = ['xenZen', 'CISO', 'Rs 3.39 crore', 'show-cause notice', 'claim settlement; company', 'Ombudsman', 'AHPI warns', 'AHPI and Star', 'Rs 66.7', '25 GST demand'];
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A data leak with a regulator\'s penalty, an unresolved claims-practice notice, and a likely change of the largest owner',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'Evidence'], wide: [2], rows: [
      ['Board', 'GREEN', 'Independent chair (Rajeev Kher, named 29-Apr-2025 subject to IRDAI approval); independent directors alongside nominees of Safecrop and Sitara; MD & CEO Anand Roy re-appointed for five years from 16-Dec-2024'],
      ['Audit', 'GREEN', 'Joint auditors T R Chadha & Co LLP and MSKA & Associates LLP; unmodified opinion FY26'],
      ['Data security', 'RED', `IRDAI penalty of ₹3.39 cr and a warning under its cyber-security guidelines (order 25-Jul-2025, company filing): IRDAI "has imposed a penalty of Rs Three Crore Thirty-Nine Lakhs and a warning for various violations established under Irdai Information & Cyber Security Guidelines, 2023" (NSE filing, 26-Jul-2025)`],
      ['Claims practices', 'AMBER', 'IRDAI show-cause notice dated 4-Dec-2024 on alleged breaches of health, TPA and policyholder-protection rules, from a 2022 inspection; not concluded by 30-Sep-2026'],
      ['Customer complaints', 'AMBER', `Highest number of complaints of any insurer at the Insurance Ombudsman in FY24 (13,308 per Outlook Money, 2-Sep-2025; another secondary source gives 12,594; the Ombudsman's report itself was not read)`],
      ['Tax disputes', 'AMBER', '₹290 cr of disputed statutory demands not provided for (AR FY26), mainly GST; the company is appealing'],
      ['Pay', 'GREEN', 'MD & CEO pay ₹9.82 cr in FY26 (₹9.19 cr FY25), within IRDAI\'s remuneration guidelines (AR FY26)'],
      ['Shareholders', 'AMBER', 'Early investors have sold through blocks (May-2024, Sep-2025); WestBridge exit process reported (Jul-2026). No pledges found'],
    ], source: 'AR FY26; company filings; IRDAI and press reports as dated in the table below; GAM Research' } },
    { h: 'The record, as the sources word it' },
    { exhibit: { type: 'table', title: 'Regulatory, claims and data matters to 30-Sep-2026', head: ['Date', 'Matter', 'What the source says', 'Status'], wide: [2], rows: RECS.map(R).filter(Boolean).map(r => [shortDate(r.eventDate), r.title, `${r.quote} (${r.src.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]}, ${shortDate(r.published)})`, r.status === 'alleged' ? 'Alleged' : r.status === 'established' ? 'Reported as fact by the source' : 'Company statement']),
      source: 'As cited per row (company filings on NSE, court reports and press); research/governance.json. "Alleged" = not established by a filing or order; the IRDAI notice is dated 4-Dec-2024 in most reports (4-Nov-2024 in one)' } },
    { callout: '**How we read it.** None of these matters has changed the earnings much (the cyber penalty was ₹3.39 cr), but together they describe a company whose biggest risk is trust: it sells a promise to pay claims, and its record on data security and claim practices has drawn a regulatory penalty, an open show-cause notice and a public dispute with hospitals (our reading of the record). The claims-practice notice was still open at 30-Sep-2026. We score governance AMBER, not RED, because the board, audit and disclosure are sound and the company has engaged with each matter publicly.' },
  ],
};

module.exports = { moat, quality, ownership, governance };
