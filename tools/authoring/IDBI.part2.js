// IDBI Bank report, part 2: what the bank does, history and the strategic sale, industry, tailwind test.
const X = require('./IDBI.ctx');
const { C, SG, n0, n1, pc, pc1, Q1, SALE, SET, PEERS, own } = X;
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), QO = SG.quarterly.find(q => q.q === 'Q1FY26');
const gr = k => pc((QN[k] / QO[k] - 1) * 100);

const business = {
  id: 'business', nav: 'What IDBI does', kicker: 'Company', title: 'A former development bank turned retail lender, with a clean book and a state-bank deposit franchise',
  blocks: [
    { p: `IDBI Bank grew out of the Industrial Development Bank of India, a state development-finance institution that lent long-term to industry; the bank as it stands today was incorporated in 2004 (AR FY26). The legacy corporate book caused the losses of FY16-FY20; since then the bank has turned into a mostly retail lender. At Jun-2026 it had ₹${n0(Q1.gross)} cr of gross advances, 70% retail (housing, loans against property, auto, education, personal, gold and agriculture loans, plus MSME) and 30% corporate, and ₹${n0(Q1.deposits)} cr of deposits, 43.6% of them current and savings accounts (CASA). Total capital adequacy was 26.92%. It has five small subsidiaries (broking and merchant banking, an IT company, an asset manager, a trustee company and a trusteeship business) that earned ~₹21 cr together in Q1FY27.` },
    { exhibit: { type: 'table', title: 'Loan and deposit book (₹ crore, Jun-2026)', head: ['Line', 'Jun-2025', 'Jun-2026', 'YoY', 'Comment'], wide: [4], rows: [
      ['Retail standard gross advances', n0(QO.retailStd), n0(QN.retailStd), gr('retailStd'), 'Structured retail ₹1,09,346 cr (+12%); retail net advances ₹1,80,936 cr (+22%)'],
      ['Corporate standard gross advances', n0(QO.corporateStd), n0(QN.corporateStd), gr('corporateStd'), 'Large and mid corporates'],
      { hl: true, cells: ['**Net advances**', `**${n0(QO.net)}**`, `**${n0(QN.net)}**`, `**${gr('net')}**`, '+2% QoQ'] },
      ['Savings deposits', n0(QO.sa), n0(QN.sa), gr('sa'), '27.9% of deposits'],
      ['Current deposits', n0(QO.ca), n0(QN.ca), gr('ca'), '−19% QoQ after year-end inflows'],
      ['Bulk deposits', n0(QO.bulk), n0(QN.bulk), gr('bulk'), '22.1% of deposits'],
      { hl: true, cells: ['**Total deposits**', `**${n0(QO.deposits)}**`, `**${n0(QN.deposits)}**`, `**${gr('deposits')}**`, '−6% QoQ'] },
    ], source: 'Q1FY27 presentation p6, p16-p21' } },
    { callout: '**Why this matters:** IDBI earns a modest spread on a retail-heavy book funded by a still-decent CASA base, and it carries about twice the capital it needs. The business is safe but ordinary; most of the profit growth since FY21 came from undoing old losses.' },
  ],
};

const tl = SALE.timeline.map(([d, e, s]) => [d, e, s]);
const history = {
  id: 'history', nav: 'History & the sale', kicker: 'History', title: 'From a failed development bank to LIC\'s bank to a strategic sale that is three years in the making',
  blocks: [
    { p: 'IDBI went under the RBI\'s Prompt Corrective Action framework in May 2017 with gross NPAs of 21.25% (AR FY26). LIC bought a majority stake in January 2019, and the RBI has treated IDBI as a private sector bank since 21-Jan-2019 (AR FY26). Losses ran from FY16 to FY20; FY21 was the first profitable year. In October 2022 the government and LIC invited bids for 60.72% with management control. The table sets out the sale as it was reported up to 30-Sep-2026.' },
    { exhibit: { type: 'table', title: 'The strategic sale, as reported to 30-Sep-2026', head: ['When', 'What happened', 'Source'], wide: [1], rows: tl, source: 'PTI, Business Today, Outlook Business, Free Press Journal, Reuters (dates in the table). Bid prices are press reports, not confirmed by the government, the bidders or the bank.' } },
    { callout: `**Status on 30-Sep-2026:** ${SALE.statusAt30Sep} After a sale the government would keep ~${SALE.residualGoi}% and LIC ~${SALE.residualLic}% (Business Today, 4-Jan-2023).` },
    { pair: [
      { type: 'line', title: 'Advances growth: back to mid-teens since FY23', unit: 'Growth in net advances (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Advances growth', ref: 'fin.aumGrowth', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: 'Company; GAM estimates' },
      { type: 'column', title: 'Net profit: losses to FY20, profits since', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'State-owned banks in 2026: clean books, falling margins, and a market that has stopped re-rating them',
  blocks: [
    { p: 'Policy-rate cuts in 2025 fed through to loan yields before deposit costs (IDBI\'s yield on advances 9.11% to 8.46% in a year; cost of deposits 4.84% to 4.59%). Deposits are growing slower than loans across the system, so banks compete for funding. Asset quality has improved across the sector after the FY16-FY20 clean-up, and provision write-backs have flattered profits at banks with large written-off pools, IDBI among them.' },
    { p: `The PSU-bank set (SBIN.ctx.js) traded a median ${pc1(SET.move)} above its own trailing P/B medians since Apr-2021 at ${X.ASOF_TXT}, excluding IDBI (ten usable members; Central Bank and UCO Bank are excluded as distorted). IDBI itself traded ${pc1(own.moveTrail)} versus its own median. The large private banks traded ${pc1(X.LARGE.move)} below theirs.` },
    { callout: '**So what:** the state-bank re-rating of 2023-24 is over; at the set level multiples sit near their medians. For IDBI the sale, not the sector, has driven the price.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach IDBI? The clean-up yes; growth and margins no',
  blocks: [
    { verdicts: [
      ['Asset-quality clean-up', 'Reached IDBI (ending)', 'GNPA 2.30%, NNPA 0.16%, PCR 99.3%; FY26 provisions a net write-back.', 'The tailwind has been banked; it cannot repeat.'],
      ['Credit growth', 'Partly', `Advances +${Q1.advGrowth}% YoY in Q1FY27, but management guides 12-13% business growth; deposits +${Q1.depGrowth}%.`, 'Growth is limited by deposits, not capital.'],
      ['Falling policy rates', 'Hurts IDBI', 'Yield on advances −65bp YoY; NIM 3.61% (core 3.34%).', 'Margins drift down until deposits reprice.'],
      ['Bond-market rally', 'Reached IDBI (FY26)', '₹2,795 cr of gains on investments in FY26; ₹168 cr in Q1FY27.', 'One-off; we assume much less.'],
      ['Strategic interest in Indian banks', 'Reaches IDBI', 'Fairfax and Emirates NBD bid; ENBD bought 60% of RBL Bank in 2026.', 'Sets a value anchor, but only if the sale closes.'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Q1FY27 and Q4FY26 presentations; PTI (25-Sep-2026); GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind, PEERS };
