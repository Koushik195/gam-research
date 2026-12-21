// REC Ltd report, part 4b: PFC (the listed parent), the announced merger of REC into PFC (what was said, by whom,
// when; kept out of the forecasts), the subsidiaries, and the moat.
const X = require('./RECLTD.ctx');
const { D, V, MG, n0, n1, pc, price, swap, Q1 } = X;

const parent = {
  id: 'parent', nav: 'PFC & the merger', kicker: 'Parent', title: 'PFC owns 52.6% and has agreed to absorb REC at 88 PFC shares per 100: announced, approved by the boards, not yet done',
  blocks: [
    { p: 'REC has been a listed subsidiary of a listed parent since March 2019, when the government sold its 52.63% to Power Finance Corporation for ₹14,500 cr. The government owns 55.99% of PFC. The two companies lend to the same state utilities, report to the same ministry and share a CMD for long stretches (PFC\'s CMD held REC\'s top job as additional charge until Apr-2025). PFC\'s own loan book was ₹11.51 lakh cr at Dec-2025 against REC\'s ₹5.82 lakh cr; PFC consolidates REC: REC\'s FY26 profit (₹16,308 cr) was ~48% of PFC\'s consolidated profit before minorities (₹33,625 cr), and 52.6% of it accrues to PFC\'s shareholders.' },
    { exhibit: { type: 'table', title: 'The merger: what was said, by whom and when (to 30-Sep-2026)', head: ['Date', 'What happened', 'Source'], wide: [1], rows: MG.events.map(e => [X.shortDate(e.date).replace(/-(\d\d)$/, '-20$1'), e.event, e.src]), source: 'REC Annual Report FY26 (para 38); press reports as listed' } },
    { p: `**The terms.** REC merges into PFC; REC's public shareholders get 88 PFC shares for every 100 REC shares; the 138.6 cr REC shares PFC already owns are cancelled; the appointed date is 1-Apr-2027. Approvals still needed: ${MG.approvalsPending} The arithmetic: REC's other 124.7 cr shares become ~109.8 cr new PFC shares, so REC's minority holders would own ~25% of a ~440 cr-share PFC. The government's 184.8 cr PFC shares would then be ~42% of the total unless it receives new equity or preference shares, which officials said in Feb and Apr 2026 were being considered. Any such issue, and its price, is the biggest open term for REC holders.` },
    { pair: [
      { type: 'tiles', title: `Swap value on ${X.ASOF_TXT}`, tiles: [
        { k: 'REC close', v: `₹${n0(price)}` },
        { k: '0.88 × PFC (₹325.5)', v: `₹${n0(swap.recAtPfc)}` },
        { k: 'REC vs swap value', v: `${n0(swap.prem)}% above` },
        { k: 'Our REC target ÷ 0.88', v: `₹${n0(swap.impliedPfc)} a PFC share` },
      ], source: 'NSE closes 30-Sep-2026; GAM Research' },
      { type: 'table', title: 'What changes for an REC shareholder', head: ['Item', 'Before the merger', 'After (if approved as proposed)'], rows: [
        ['What you own', '1 REC share: a 1/263 crore claim on REC', '0.88 PFC share: a claim on REC + PFC combined'],
        ['Controlling holder', 'PFC 52.63% (government via PFC)', 'Government ~42% directly, or more after any capital injection'],
        ['Dividends', 'REC\'s 30% payout (₹18.55 for FY26)', 'PFC\'s payout × 0.88'],
        ['Valuation driver', 'REC\'s own book and ROE', 'PFC\'s combined book, ROE and capital needs'],
      ], source: 'Scheme as described in AR FY26 and press; GAM Research' },
    ] },
    { p: '**Why REC trades above its swap value.** On 30-Sep-2026 REC (₹299) was ~4% above the value of 0.88 PFC shares (₹286). Before the Budget it had traded 13-15% above that ratio; between February and June, with the ratio unknown, it traded slightly below; since the ratio was set it has stayed within 0-5% above. A positive gap usually means the market is pricing a chance that the deal is delayed, changed or dropped, plus REC\'s higher dividend in the meantime. It also means REC holders are, in effect, already holding PFC: if PFC re-rates or de-rates, so does REC.' },
    { callout: `**How we treat it:** the merger is not approved by shareholders, creditors, regulators or the NCLT, and its key term (how the government keeps control) is undecided, so it stays out of every forecast and out of the target. We value REC stand-alone, the way both brokers we found still do. As a cross-check, our {{dcf.tp|inr}} for REC equals ₹${n0(swap.impliedPfc)} per PFC share at the 0.88 ratio, ${n0((swap.impliedPfc / 325.5 - 1) * 100)}% above PFC's ₹325.5 close. PFC is covered in a separate GAM report; the two targets should be read together.` },
    { p: `**Subsidiaries.** REC Power Development and Consultancy (100%) sets up transmission project companies for tariff-based bidding and hands them to the winners (it transferred nine such project companies to winning bidders in FY26, e.g. Velgaon, Bellary Davanagere and Umred Power Transmission), implements smart-metering and distribution works and advises states. It is small: ₹449 cr of revenue and ~₹26 cr of profit in FY26. A GIFT City IFSC subsidiary has an RBI no-objection (3-May-2024) but was still waiting for Ministry of Power approval at the FY26 annual report.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Moat', title: 'Moat: cheap, quasi-sovereign funding and deep state relationships; no pricing power',
  blocks: [
    { verdicts: [
      ['Funding cost', 'Strong', 'AAA domestic ratings, 54EC capital-gains bonds (₹43,171 cr) and tax-free bonds only government issuers can offer; institutional bonds at ~6.8%.', 'Lends at spreads private NBFCs cannot match; the edge narrows when banks have surplus deposits.'],
      ['Scale and tenor', 'Strong', '₹5.9 lakh cr book, 10-15 year loans, ₹5,000-10,000 cr tickets; sector-specific appraisal skills.', 'Few lenders can fund a 3 GW plant or a state\'s distribution capex alone.'],
      ['Government role', 'Strong, double-edged', 'Nodal agency for RDSS and PM Surya Ghar; LPS lender; trusted by the Ministry of Power.', 'Brings volume and safety; also brings directed pricing, schemes and the merger.'],
      ['Pricing power', 'Weak', 'FY26: ₹1.9 lakh cr repaid as states refinanced; spread 2.94% → 2.53% in five quarters.', 'Borrowers decide when to leave; REC follows market rates down.'],
      ['Asset quality', 'Strong now', 'Stage 3 0.23%; 84% state exposure; LPS rules enforce discom payment discipline.', 'Low losses depend on the centre keeping states paying.'],
    ], head: ['Source of advantage', 'Strength', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'Company; GAM Research' },
    { callout: '**Verdict:** a narrow moat on funding and relationships, which protects REC\'s survival and its low loss rate, but not its margin. That is why it trades at book-ish multiples despite a high ROE: investors expect the government, competitors and borrowers to take the excess return over time.' },
  ],
};

module.exports = { parent, moat };
