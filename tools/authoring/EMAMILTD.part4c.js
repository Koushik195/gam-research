// Emami report, part 4c: ownership (promoter group, pledge history, the group's other businesses) and the management and
// governance scorecard.
const X = require('./EMAMILTD.ctx');
const { C, D, n0, n1, rup, price, SHARES, mcap } = X;
const MG = C.management, OWN = D.ownership, PRM = C.promoters, GRP = C.group, DVD = C.dividends;
const pledgeValue = PRM.pledgedShares / 1e7 * price; // ₹ crore at the 30-Sep close

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group held ${OWN.promoters}%: the two family holding companies, Suraj Finvest (${PRM.entities[0][1]}%) and Diwakar Finvest (${PRM.entities[1][1]}%), Priti A. Sureka (${PRM.entities[2][1]}%), Pan Emami Cosmed (${PRM.entities[3][1]}%), Emami Paper Mills (${PRM.entities[4][1]}%) and about 60 family members. **${PRM.pledgePctOfPromoter}% of the promoter holding is pledged**: ${n1(PRM.pledgedShares / 1e7)} cr shares, ${PRM.pledgePctOfEquity}% of the company, worth ~₹${n0(pledgeValue)} cr at the 30-Sep close. Domestic funds own ${OWN.diis}% (mutual funds ${OWN.mutualFunds}%: Nippon India ${OWN.holders[2][1]}%, DSP ${OWN.holders[3][1]}%, HDFC ${OWN.holders[5][1]}%, SBI ${OWN.holders[7][1]}%, Franklin ${OWN.holders[8][1]}%), foreign investors ${OWN.fiis}% and the public ${OWN.public}% (${n0(OWN.shareholders)} holders). ${rup(OWN.trend)}` },
  ...base.blocks,
  { h: 'The promoter group, its pledge and its other businesses' },
  { p: `${rup(PRM.note)}` },
  { p: `${rup(GRP.businesses)} ${rup(GRP.risk)}` },
  { exhibit: { type: 'table', title: 'Promoter holding and pledge', head: ['', 'Mar-18', 'Mar-19', 'Mar-20', 'Mar-24', 'Sep-24', 'Mar-25', 'Mar-26', 'Jun-26'], rows: [
    ['Promoter holding (% of equity)', '72.74', '62.74', '52.74', '54.84', '54.84', '54.84', '54.84', '54.84'],
    ['Pledged (% of promoter holding)', 'n.a.', 'n.a.', 'n.a.', '13.09', '8.15', '13.39', '16.43', '16.23'],
    ['Pledged (% of equity)', 'n.a.', 'n.a.', 'n.a.', n1(13.09 * 0.5484), n1(8.15 * 0.5484), n1(13.39 * 0.5484), n1(16.43 * 0.5484), n1(16.23 * 0.5484)],
  ], source: 'BSE shareholding patterns via Screener.in and Trendlyne. n.a. = not sourced from an exchange filing (see data gaps); the promoters sold 20% of the company in 2019 to repay group debt' } },
  { callout: `**Why it matters.** A pledge is a loan to the promoters secured on Emami shares; if the share price falls far enough the lender can ask for more shares or sell. The stock has fallen 54% from its 2024 peak and the pledge has doubled as a share of the promoter holding over the same period, which is what one would expect if the same borrowing needs more cover. At ${PRM.pledgePctOfEquity}% of the equity it is not at a level that threatens control (the families hold ${OWN.promoters}%), and it is far below the levels that led the families to sell a fifth of the company in 2019. But it is the wrong direction, it is the main reason governance is not GREEN, and it is one reason the stock trades at a discount to peers. We watch the quarterly shareholding pattern.` },
] });

const SCORE = [
  ['Board independence', 'Sixteen directors at Mar-26: a non-executive chairman (promoter), the MD and four other executive directors (all promoter family), two non-executive directors and eight independents; three women directors', 'AMBER'],
  ['Management', 'Two founding families run the company; five family members in executive roles. Professionals head finance, sales, healthcare, international and (since May-2026) the start-ups', 'AMBER'],
  ['Pay', `Five promoter whole-time directors drew ₹33.3 cr in FY26 (4.3% of net profit), half of it commission`, 'AMBER'],
  ['Promoter pledge and group', `${PRM.pledgePctOfPromoter}% of the promoter holding pledged (8% in Sep-24); the group has leveraged businesses outside Emami; Emami owns ₹45 cr of Emami Paper Mills shares`, 'AMBER'],
  ['Related parties', 'Small flows: ₹11.8 cr to Emami Foundation (CSR), ₹11.8 cr sponsorship of Emami East Bengal FC, rent and sales with group companies, a ₹21 cr loan to associate Axiom Foods', 'AMBER'],
  ['Capital allocation', `Dividends ₹2,024 cr and buybacks ₹663 cr over FY21-25; but ₹521 cr on two start-ups in 2026, an impairment on Axiom just before buying the rest, and no buyback at a 54% drawdown`, 'AMBER'],
  ['Accounting and audit', 'S.R. Batliboi (EY network), clean opinion; key audit matters are the MAT credit and the carrying value of goodwill and associates. Adjusted profit is clearly defined', 'GREEN'],
  ['Disclosure', 'Quarterly calls with promoter directors; but brand-wise growth was replaced by four broad categories in Q1FY27, start-up losses are not given quarterly, and market shares are not given in the documents we read', 'AMBER'],
];
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a family-run company with clean accounts; the pledge, the group and the deal-making are the questions',
  blocks: [
    { p: `${rup(MG.promoterDirectors)} ${rup(MG.professionals)}` },
    { p: `${rup(MG.auditor)} ${rup(MG.pay)} ${rup(MG.relatedParty)}` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: SCORE, source: rup(MG.src) + '; BSE shareholding via Trendlyne' } },
    { callout: `**Our read:** the listed company's own books are clean: no borrowing to speak of, a Big-Four-network auditor, modest related-party flows, and ₹${n0(DVD.declaredFy26Cr)} cr a year returned to shareholders. The governance discount comes from outside the books: a controlling group with other, more leveraged businesses and ${PRM.pledgePctOfPromoter}% of its Emami shares pledged, and from inside the boardroom: five family executives, and a new habit of buying loss-making start-ups with the old brands' cash. None of this is a red flag on its own. Together it is why we score governance AMBER and would not pay a premium multiple.` },
  ],
};

module.exports = { ownership, governance, _s: SHARES, _m: mcap };
