// BDL report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./BDL.ctx');
const { C, D, A, n0, n1, rup, sd, A26, A25, b, SG } = X;
const IND = D.industry, RPO = SG.rpo;

const business = {
  id: 'business', nav: 'What BDL does', kicker: 'The business', title: 'What BDL does: builds the missiles DRDO designs, and a few that foreign makers license',
  blocks: [
    { p: `Bharat Dynamics is a state-owned company under the Ministry of Defence, set up in 1970 in Hyderabad to make India's first anti-tank missile. Today it produces surface-to-air missiles (Akash, MRSAM, and in future QRSAM), the Astra air-to-air missile, anti-tank missiles (licensed Milan 2T, Konkurs-M and Invar, the DRDO Nag and its helicopter version Helina/Dhruvastra), light and heavy torpedoes (including Varunastra and the first production-grade wire-guided heavyweight torpedo), launchers, countermeasure dispensers (CMDS) and test equipment. Almost all designs come from DRDO or a foreign licensor; BDL's job is to industrialise them, buy subsystems (radars, seekers, rocket motors) from other companies, integrate, test and deliver. FY26 revenue was ₹${n0(A26.revenue)} cr: the Government of India ${Math.round(A26.govt / 2415 * 100)}%, exports ${Math.round(A26.exports / 2415 * 100)}% and other defence companies (mainly HAL) ${Math.round(A26.others / 2415 * 100)}% of contract revenue.` },
    { exhibit: { type: 'table', title: 'BDL at a glance (FY26)', head: ['', ''], rows: [
      ['Revenue from operations', `₹${n0(A26.revenue)} cr (${n1((A26.revenue / A25.revenue - 1) * 100)}%)`],
      ['Value of production', `₹${n0(A26.valueOfProduction)} cr (made but not all delivered)`],
      ['Order book (31-Mar-2026)', `₹${n0(RPO.total)} cr (${n1(RPO.total / A26.revenue)}x revenue); FY26 inflow ₹${n0(A26.inflow)} cr`],
      ['EBITDA margin (excl. other income) / net profit', `${n1(A.ebitdaMargin[b])}% / ₹${n0(A.pat[b])} cr`],
      ['Cash and deposits / debt', `₹${n0(A.cash[b])} cr / nil`],
      ['R&D spend', `₹${n0(A26.rnd)} cr (8.1% of revenue)`],
      ['People and plants', `${n0(A26.employees)} employees; Hyderabad, Bhanur, Visakhapatnam; new sites at Ibrahimpatnam, Jhansi, Amravati`],
      ['Owner', 'Government of India 74.93%'],
    ], source: 'AR FY26; Jun-2026 investor presentation; Screener.in' } },
    { callout: '**How BDL makes money.** The forces sign a contract (often on nomination, because DRDO developed the missile with BDL as the production agency), pay advances, and BDL books revenue when a batch passes firing trials and is accepted. Pricing is largely cost-plus, so margins depend on mix (exports and mature programmes earn more), on how much of the missile BDL buys in, and on fixed-cost absorption: employee cost is ~₹540 cr a year whatever the volume. The business is low-risk on price and high-risk on timing.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: fifty years as the missile production agency; listed in 2018, split in 2024',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1970', 'Incorporated in Hyderabad; first product the SS11B1 anti-tank missile', 'Licensed production model set from the start'],
      ['1983', 'Integrated Guided Missile Development Programme (DRDO) begins', 'BDL becomes the production agency for Akash, Nag and others'],
      ['FY17-18', 'Peak revenue (₹4,887 cr FY17; ₹4,588 cr FY18, company basis)', 'Not regained since; FY26 was half'],
      ['Mar-2018', 'Listed: government offer for sale; 87.75% held after the IPO', 'Free float ~12%'],
      ['FY21', 'Second government offer for sale; holding 87.75% (Mar-2020) to 74.93% (Mar-2021)', 'Float ~25%'],
      ['FY21', 'Covid year: revenue ₹1,914 cr', 'Low base for FY22\'s +47%'],
      ['FY25', 'Exports ₹1,270 cr (+689%); revenue +41% to ₹3,345 cr; ₹141 cr onerous-contract provision', 'Best year since FY18'],
      ['24-May-2024', 'Each ₹10 share split into two ₹5 shares (36.66 cr shares since)', 'All per-share figures in this report are post-split'],
      ['FY26', 'Revenue −27% to ₹2,442 cr: Akash clearances and Astra seekers delayed; inventory +75%', 'EBITDA margin 9%; EPS ₹11.5'],
      ['Oct-2025 → 2026', 'CMD retired on tenure (1-Oct-2025); Director (Technical) held additional charge; new CMD approved (AGM report, 28-Sep-2026)', 'A year of interim leadership through the delays'],
    ], source: 'AR FY26 (ten-year story, board report); Jun-2026 investor presentation; Screener.in shareholding; Business Today (24-May-2024)' } },
    { callout: '**Per-share history:** BDL listed with 18.33 cr shares of ₹10 and split them 1:2 in May-2024. Screener restates EPS and prices on the 36.66 cr post-split shares (FY24 EPS ₹16.71 = ₹613 cr ÷ 36.66 cr), so the forward P/E history in this report needs no further adjustment. There have been no buybacks or new issues since listing.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: rup(IND.title),
  blocks: [
    { p: rup(IND.p1) },
    { exhibit: { type: 'table', title: 'The demand side in numbers', head: ['Item', 'Value', 'Source'], wide: [1], rows: IND.rows.map(r => r.map(rup)), source: 'As listed' } },
    { p: rup(IND.p2) },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach BDL? Into the order book, yes; into the P&L, not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches BDL?', 'Evidence', 'So what'], wide: [2, 3], rows: IND.tailwind.map(r => r.map(rup)), source: 'GAM Research from the sources in this report' } },
    { callout: '**Verdict:** the defence budget and the air-defence priority reach BDL as orders and advances; they have not yet reached revenue. Since the 2023-24 re-rating the stock has traded on the orders. The next two years test whether BDL can deliver them: the company\'s own schedule implies ~₹4,650 cr of revenue in FY27 and ~₹5,600 cr in FY28 from the existing book alone.' },
  ],
};

module.exports = { business, history, industry, tailwind };
