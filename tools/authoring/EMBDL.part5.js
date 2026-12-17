// Embassy Developments report, part B-5: ownership, governance, forecasts, street view.
const X = require('./EMBDL.ctx');
const { C, D, AS, A, F, n0, n1, n2, price, sh, tpAt, now, mult } = X;
const O = D.ownership, W = C.warrants2026, fx = s => s.replace(/Rs(?=[0-9])/g, '₹'), L = A.sales.length - 1;
const pledgedAll = O.jun26.promoters * O.pledgedPctOfPromoter / 100;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Embassy Developments (30 June 2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.named.slice(0, 4).map(([n, p]) => [n, `${n2(p)}%`, 'Embassy group']), { hl: true, cells: ['**Promoter and promoter group**', `**${O.jun26.promoters}%**`, `${O.pledgedPctOfPromoter}% of these shares are pledged (${O.pledgedPctOfPromoterMar26}% in March 2026)`] },
    ...O.named.slice(4).map(([n, p]) => [n, `${n1(p)}%`, /Blackstone/.test(n) ? 'Also lends the company ₹700 cr at 18%' : '']),
    ['Foreign institutions and foreign direct investors (total)', `${O.jun26.fii}%`, 'Includes Blackstone, Florence, Baillie Gifford and Vanguard above'], ['Domestic institutions', `${O.jun26.dii}%`, 'Quant Mutual Fund is most of it'], ['Public and others', `${n1(O.jun26.public + O.jun26.others)}%`, `${n0(O.jun26.holders)} shareholders`],
  ], source: 'Q1FY27 investor update (top five investors); shareholding pattern at 30-Jun-2026 via Trendlyne and Screener.in' } },
  { p: `**The pledge is the number to watch.** About ${n1(pledgedAll)}% of all the company's shares are promoter shares pledged to lenders (our arithmetic from the figures above). The share price fell from about ₹130 in January 2025 to ₹42 in March 2026. A promoter with pledged shares and a falling price may have to add collateral or cash. We found no report of lenders selling pledged shares. An investor on the Q1FY27 call raised the pledge; management did not address it in its answer.` },
  { p: `**The promoters are also putting money in.** They paid ₹111.51 a share in 2024-25, and in August 2026 the board approved a further ${n2(W.n / 1e7)} crore warrants to a promoter company at the same ₹111.51, against a regulatory floor of ₹${W.floorPrice} and a market price near ₹60. The ₹${n0(W.amount)} cr will repay the promoter's own loan to the company. In effect this turns a 16% loan into equity at almost twice the market price, which is good for other shareholders. It was put to a vote on 8 September 2026; the warrants had not been allotted by 30 September, so our share count and debt do not include them.` },
  { callout: '**Blackstone is both a 10.6% shareholder and an 18% lender.** Management said in May 2026 that neither it nor Blackstone wanted to convert the loan into shares at the then price because it would dilute too much; in August it said talks on conversion were under way. The terms of any conversion will matter to the value of each share.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: committed owners, heavy pledging, and a long list of dealings with the group',
  blocks: [
    { p: `Jitendra Virwani, founder of the Embassy group, is non-executive chairman. His son Aditya Virwani is managing director. Sachin Shah is chief executive and Rajesh Kaimal chief financial officer; all took their posts in February 2025. At the September 2026 AGM shareholders were also asked to approve the appointment of Neel Virwani, another family member, to an office of profit. The company had ${C.employees.n} permanent employees at March 2026. The managing director was paid ₹10.7 cr in FY26, the chief executive ₹5.9 cr and the chief financial officer ₹4.7 cr, in a year of an ₹872 cr loss.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Promoter commitment', 'Bought at ₹111.51 in 2024-25; ₹363 cr more proposed at ₹111.51 in August 2026, about 80% above the floor price, with conversion promised within six months', 'GREEN'],
      ['Promoter pledge', `${O.pledgedPctOfPromoter}% of the promoter holding pledged at June 2026 (${O.pledgedPctOfPromoterMar26}% in March)`, 'RED'],
      ['Related-party dealings', 'FY26: land bought from a promoter company for ₹97 cr; ₹29 cr of interest earned on an advance to the same company; construction, maintenance and security services bought from group firms (about ₹40 cr in total); guarantee fees of ₹4 cr and interest of ₹58 cr on inter-corporate deposits from related parties. In 2025: ₹559 cr of North Bengaluru assets bought from the promoter group at a stated 10% discount to two valuations, with the promoters not voting', 'AMBER'],
      ['Sales to connected buyers', 'FY26 related-party note lists apartment sales of ₹134 cr to Kanj Realty Ventures LLP and ₹42 cr to Mrs Gayatri Sachin Shah. The note does not say how each is related; we draw no conclusion', 'AMBER'],
      ['Insolvency petition (closed)', 'Canara Bank\'s petition, alleging the company had guaranteed loans to Sinnar Thermal Power, was admitted by NCLT on 9-Dec-2025 and set aside by NCLAT on 4-May-2026. NCLAT held that no deed of guarantee as alleged had been issued (company\'s account of the order)', 'AMBER'],
      ['KIADB land (open)', 'KIADB ordered resumption of 78 acres at Kadugodi on 16-Mar-2026, alleging breaches of the lease-cum-sale agreement. Court orders have gone both ways; the matter is open and the subsidiary keeps possession under an undertaking that no coercive action will be taken', 'AMBER'],
      ['Nashik SEZ land (open)', 'MIDC issued termination and eviction notices in 2023; eviction is stayed by the courts', 'AMBER'],
      ['SEBI notice (open, about former owners)', 'A show-cause notice of 1-Nov-2023 alleges diversion of company funds for the personal interest of the erstwhile (Indiabulls) promoters. Settlement applications were dismissed; the matter is before SEBI for adjudication. The company says the notice itself treats it as the victim', 'AMBER'],
      ['Board and audit', 'Independent directors on the board; unmodified audit opinion; auditor is a small firm', 'AMBER'],
      ['Disclosure', 'Quarterly investor updates and calls with detailed project tables; legal matters disclosed promptly. But the surplus tables change format and the land bank has no stated value', 'GREEN'],
    ], source: 'FY26 annual report (corporate governance report pp.103-105; related-party note pp.314-315; AGM notice); investor updates; Q4FY26 and Q1FY27 calls' } },
    { callout: '**Verdict: AMBER.** The new owners have put in real money at prices far above today\'s, and disclosure is better than at most small developers. Against that: two-thirds of the promoter stake is pledged, the company deals with more than twenty group entities, a relative is being added to the payroll, and three legal matters are still open. Two of them (Nashik and the SEBI notice) come from the Indiabulls years; the KIADB order alleges breaches of lease terms by an Embassy-side subsidiary, which the company contests.' },
  ],
};

const blk = k => AS.segments.find(s => s.key === k);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: losses of ₹{{F.pat.0|num}} cr, ₹{{F.pat.1|num}} cr and ₹{{F.pat.2|num}} cr in FY27-29E',
  blocks: [
    { p: 'We found no broker estimates, so there is no consensus to compare with. Our profit forecasts do not set the target, which rests on project cash flows. They feed the P/B cross-check and tell an investor what the reported numbers will look like.' },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Line', 'FY27E / FY28E / FY29E', 'Why'], wide: [2], rows: [
      ['**Property revenue booked**', blk('prop').growth.map(g => (g > 0 ? '+' : '') + g + '%').join(' / '), fx(blk('prop')._why)], ['**Gross margin on it**', blk('prop').marginPct.map(g => g + '%').join(' / '), fx(blk('prop')._marginWhy)], ['**Other operating revenue**', blk('other').growth.map(g => '+' + g + '%').join(' / '), fx(blk('other')._why)],
      ['**Employee and other expenses**', AS.unallocated.map(v => '₹' + v + ' cr').join(' / '), fx(AS._unallocWhy)], ['**Other income**', AS.otherIncome.map(v => '₹' + v + ' cr').join(' / '), fx(AS._otherIncomeWhy)], ['**Interest charged to profit**', AS.interest.map(v => '₹' + v + ' cr').join(' / '), fx(AS._interestWhy)],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit before other income', 'ebitda'], ['Other income', 'otherIncome'], ['Interest', 'interest'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit / (loss)**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n1}}`)], ['Book value per share (₹)', n0(A.bvps[L]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)],
    ], source: 'Screener.in; GAM estimates' } },
    { p: `**What management guides to is not in this table.** Its FY27 targets are operating ones: ₹6,000 cr of pre-sales, ₹3,000 cr of collections and ₹19,400 cr of launches. We use them in the valuation only through the project surplus. If collections reach ₹3,000 cr, construction spend stays near 55-70% of collections and overheads and cash interest take about ₹1,100 cr, the business would be close to cash break-even in FY27 before any debt repayment. That is our arithmetic, not guidance.` },
    { callout: '**What our model cannot show.** The engine has no way to forecast a developer\'s inventory, customer advances or project debt, so we publish no cash-flow or net-debt forecast from it. Forecast book value simply deducts our forecast losses; it would be ₹363 cr higher if the promoter warrants are converted.' },
  ],
};

const S = D.street;
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: 'The street: one unnamed target of ₹166, and no research we could read',
  blocks: [
    { p: fx(S.coverage) + ' ' + fx(S.method) },
    { exhibit: { type: 'table', title: 'What we checked', head: ['Source', 'What we found'], wide: [1], rows: S.checked.map(([u, w]) => [u.replace(/^https?:\/\//, '').replace(/\/.*$/, ''), fx(w)]), source: 'Only material dated on or before 30-Sep-2026 is used' } },
    { exhibit: { type: 'table', title: 'How brokers value other developers', head: ['Stock', 'Broker', 'Date', 'Rating and target', 'Method'], wide: [4], rows: S.peerMethodNotes.map(p => [p.stock, p.broker, p.date.split('-').reverse().join('-'), `${p.rating}, ₹${n0(p.target)}`, p.method]), source: 'Press and aggregator summaries of the broker notes (DSIJ, Business Today); we did not read the original notes' } },
    { p: `**What ₹166 would need.** On our NAV of ₹${n0(now.navPs)} a share, a price of ₹166 is ${n1(166 / now.navPs)} times NAV. Even on management's own cost estimate and a 10.6% discount rate, with no tax, our arithmetic gives about ₹${n0(X.navOf({ ...X.cur, shares: sh, px: price }, { oh: 5.3, r: 10.6, tax: 0 }).navPs)} a share. To reach ₹166 one must also put several thousand crore on the land bank or assume the debt converts to equity at a much higher price. We cannot tell which the unnamed analyst did.` },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      '**Bear:** the company burns cash, pays 14-18% on its debt and has promised its lenders and buyers an 81-floor tower that completes in FY35. One bad year for luxury housing would leave it with rising debt and pledged promoter shares.',
      `**Bear:** strip out goodwill and the stock is not below book: tangible book is about ₹${n0((X.bookNow - X.goodwill) / sh)} a share against a price of ₹${n0(price)}.`,
      '**Bear:** every number that makes the stock look cheap (GDV, surplus, land bank) is a management estimate.',
      `**Bull:** project surplus of ₹30,294 cr is almost four times the market value; even after our costs, tax and a 13.5% discount rate the projects are worth ₹${n0(now.gross)} cr against net debt of ₹${n0(now.debt)} cr.`,
      '**Bull:** the promoters keep buying at ₹111.51, almost twice the market price, and nothing is counted for 3,251 acres of land or the Knowledge Park offices.',
      '**Bull:** a refinancing in 2027 at a normal developer\'s rate would cut the interest bill sharply and bring forward the day reported losses end.',
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
